// Compares the figures on the built page with the source file, working them out again from scratch.
// Nothing is imported from src/, so a mistake in the engine cannot agree with itself.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-figures.mjs
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const source = JSON.parse(readFileSync(new URL('../../data/raw/filings.json', import.meta.url), 'utf8'))
const records = source.filings

/* ---- The expected values, from the source file alone ---- */

const places = { rupees: 0, lakhs: 5, crores: 7 }
const rupees = (value, unit) => {
  const [whole, fraction = ''] = String(Math.abs(value)).split('.')
  return Math.sign(value) * Number(whole + fraction.padEnd(places[unit], '0'))
}
const minus = (number) => (number < 0 ? '−' : '')
const indian = (digits) => (digits.length <= 3 ? digits : `${digits.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',')},${digits.slice(-3)}`)
const exact = (value) => `${minus(value)}₹${indian(String(Math.abs(value)))}`
const trim = (number) => String(Number(number.toFixed(2)))
const short = (value) => {
  const size = Math.abs(value)
  const text = size >= 1e7 ? `${trim(size / 1e7)} crore` : size >= 1e5 ? `${trim(size / 1e5)} lakh` : indian(String(size))
  return `${minus(value)}₹${text}`
}
const percent = (ratio) => `${minus(ratio)}${(Math.abs(ratio) * 100).toFixed(1)}%`
const day = (filed) => {
  const [y, m, d] = filed.includes('/') ? filed.split('/').reverse() : filed.split('-')
  return `${Number(d)} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`
}
const iso = (filed) => (filed.includes('/') ? filed.split('/').reverse().join('-') : filed)

const accounts = records.filter((r) => r.form === 'Accounts')
const span = accounts.map((r) => Number(r.financial_year.slice(0, 4)))
const names = Array.from({ length: Math.max(...span) - Math.min(...span) + 1 }, (_, i) => {
  const start = Math.min(...span) + i
  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
})
const years = names.map((year) => {
  const versions = accounts.filter((r) => r.financial_year === year)
  const chosen = versions.find((r) => r.note === 'Revised') ?? versions.sort((a, b) => iso(a.filed).localeCompare(iso(b.filed))).at(-1)
  if (!chosen) return { year, revenue: null, profit: null, margin: null }
  const [revenue, profit] = [rupees(chosen.revenue, chosen.unit), rupees(chosen.profit, chosen.unit)]
  return { year, chosen, revenue, profit, margin: profit / revenue, revised: chosen.note === 'Revised' }
})
// Doubtful: revenue at least ten times away from the reported years on both sides.
const reported = years.filter((y) => y.chosen)
reported.forEach((y, i) => {
  const [before, after] = [reported[i - 1], reported[i + 1]]
  const far = (other) => other && (y.revenue * 10 <= other.revenue || y.revenue >= other.revenue * 10)
  y.doubtful = !!(far(before) && far(after))
})

/* ---- The page ---- */

const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}
const plain = (text) => (text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
/** Reports every expected piece that the text does not contain. */
const contains = (text, parts, what) => {
  const missing = parts.filter((part) => !plain(text).includes(part))
  report(!missing.length, `${what}${missing.length ? `: missing ${missing.join(' | ')} in "${plain(text).slice(0, 220)}"` : ''}`)
}

const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
const logs = []
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
page.on('pageerror', (e) => logs.push(e.message))
await page.goto(url, { waitUntil: 'networkidle' })
await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
const figure = (i) => page.locator('#money figure').nth(i)

// 1. Each year: panel, chart readouts and the spoken sentence.
for (const y of years) {
  await page.locator(`input[value="${y.year}"]`).check()
  await page.waitForFunction((name) => [...document.querySelectorAll('#money [data-readout]')].every((el) => el.textContent.startsWith(name)), y.year)
  const panel = await page.locator('#money [data-panel]').innerText()
  const readouts = (await page.locator('#money [data-readout]').allTextContents()).map(plain)
  const spoken = plain(await page.locator('#money [aria-live="polite"]').textContent())
  if (!y.chosen) {
    contains(panel, [y.year, 'No figures', 'Missing information'], `${y.year} panel says there are no figures`)
    report(!/₹|%/.test(panel), `${y.year} panel shows no amount or percentage`)
    report(readouts.join('|') === `${y.year}: no accounts|${y.year}: no accounts|${y.year}: no margin`, `${y.year} readouts say there are no accounts (${readouts.join('; ')})`)
    report(spoken === `${y.year}: no accounts in the data`, `${y.year} is announced as having no accounts`)
    continue
  }
  const { revenue, profit, margin, chosen } = y
  contains(panel, [
    `Revenue ${short(revenue)} ${exact(revenue)} Filed as ${chosen.revenue} ${chosen.unit}`,
    `${profit < 0 ? 'Loss' : 'Profit'} ${short(Math.abs(profit))} ${exact(profit)} Filed as ${chosen.profit} ${chosen.unit}`,
    `Profit margin (calculated) ${percent(margin)}`,
    chosen.id,
  ], `${y.year} panel: revenue, profit, margin, filed values and ${chosen.id}`)
  const note = y.doubtful ? ', needs verification' : y.revised ? ', revised' : ''
  const expected = [`${y.year}: ${short(revenue)}${note}`, `${y.year}: ${profit < 0 ? 'loss of ' : ''}${short(Math.abs(profit))}${note}`, `${y.year}: ${percent(margin)}${note}`]
  report(readouts.join('|') === expected.join('|'), `${y.year} chart readouts (${readouts.join('; ')})`)
  contains(spoken, [`revenue ${short(revenue)}, ${profit < 0 ? 'loss' : 'profit'} ${short(Math.abs(profit))}`], `${y.year} announcement`)
}

// 2. The drawn charts: bar heights and dot positions are in proportion to the figures.
const centre = (box) => box.x + box.width / 2
for (const [i, measure] of [[0, 'revenue'], [1, 'profit']]) {
  const columns = await figure(i).locator('rect[data-year]').evaluateAll((list) => list.map((el) => ({ year: el.dataset.year, ...el.getBoundingClientRect().toJSON() })))
  const bars = await figure(i).locator('.recharts-bar path.recharts-rectangle').evaluateAll((list) => list.map((el) => el.getBoundingClientRect().toJSON()))
  const zero = await figure(i).locator('.recharts-reference-line line').first().evaluate((el) => el.getBoundingClientRect().y)
  const placed = bars.map((bar) => ({ bar, y: years.find((v) => v.year === columns.find((c) => centre(bar) >= c.x && centre(bar) < c.x + c.width)?.year) }))
  report(placed.length === reported.length && placed.every((p) => p.y?.chosen), `${measure} chart draws one bar for each year with accounts, none for the missing year (${placed.length})`)
  const scale = Math.max(...placed.map((p) => p.bar.height)) / Math.max(...reported.map((y) => Math.abs(y[measure])))
  const wrong = placed.filter(({ bar, y }) => {
    const height = Math.max(Math.abs(y[measure]) * scale, 3)
    const above = bar.y + bar.height / 2 < zero + 1
    return Math.abs(bar.height - height) > 2 || above !== y[measure] > 0
  })
  report(!wrong.length, `${measure} chart: heights follow the figures, losses hang below zero ${wrong.map((p) => `${p.y.year} ${p.bar.height.toFixed(1)}px`).join(', ')}`)
}
{
  const dots = await figure(2).locator('.recharts-line-dots circle').evaluateAll((list) => list.map((el) => ({ x: Number(el.getAttribute('cx')), y: Number(el.getAttribute('cy')) })))
  const sorted = dots.sort((a, b) => a.x - b.x)
  report(sorted.length === reported.length, `margin chart has a point for each year with accounts (${sorted.length})`)
  const [low, high] = [reported.reduce((a, b) => (b.margin < a.margin ? b : a)), reported.reduce((a, b) => (b.margin > a.margin ? b : a))]
  const [a, b] = [sorted[reported.indexOf(low)], sorted[reported.indexOf(high)]]
  const slope = (b.y - a.y) / (high.margin - low.margin)
  report(slope < 0 && sorted.every((dot, i) => Math.abs(a.y + (reported[i].margin - low.margin) * slope - dot.y) < 1.5), 'margin chart: points follow the margins')
}

// 3. Tooltips name the value, the number as filed and the filing.
for (const [i, measure] of [[0, 'revenue'], [1, 'profit'], [2, 'margin']]) {
  const wrong = []
  for (const y of years) {
    const column = figure(i).locator(`rect[data-year="${y.year}"]`)
    await column.scrollIntoViewIfNeeded()
    await column.hover()
    const tip = figure(i).locator('.recharts-tooltip-wrapper')
    await tip.getByText(`Year ${y.year}`).waitFor({ timeout: 3000 }).catch(() => {})
    const text = plain(await tip.innerText().catch(() => ''))
    const parts = !y.chosen
      ? [`Year ${y.year}`, measure === 'margin' ? 'No margin' : 'No accounts in the data']
      : measure === 'margin'
        ? [`Year ${y.year}`, percent(y.margin), `${exact(y.profit)} of ${exact(y.revenue)}`, `Filing ${y.chosen.id}`]
        : [`Year ${y.year}`, short(y[measure]), exact(y[measure]), `Filed as ${y.chosen[measure]} ${y.chosen.unit}`, `Filing ${y.chosen.id}`]
    if (!parts.every((part) => text.includes(part))) wrong.push(`${y.year}: "${text}"`)
  }
  report(!wrong.length, `${measure} tooltips agree with the source for all ${years.length} years ${wrong.slice(0, 2).join(' ')}`)
}
await page.mouse.move(0, 0)

// 4. The figures table and the change table.
await page.locator('#money summary', { hasText: 'View as table' }).click()
const rows = (await page.locator('#money [role="region"] tbody tr').evaluateAll((list) => list.map((tr) => [...tr.children].map((c) => c.innerText)))).map((r) => r.map(plain))
report(rows.length === years.length, `the figures table has a row for each of ${years.length} years`)
for (const [i, y] of years.entries()) {
  const expected = y.chosen
    ? [y.year, short(y.revenue), short(y.profit), percent(y.margin), y.chosen.id, y.doubtful ? 'Needs verification' : y.revised ? 'Revised' : '']
    : [y.year, '—', '—', '—', '—', 'Missing information']
  const got = (rows[i] ?? []).map((cell) => cell.replace(/^Filing /, '').replace(/—\s*No figure/, '—'))
  report(got.join('|') === expected.join('|'), `table row ${y.year}: ${got.join(' | ')}`)
}
const changes = (await page.locator('table[aria-labelledby="changes-title"] tbody tr').allInnerTexts()).map(plain)
for (const [i, y] of years.slice(1).entries()) {
  const before = years[i]
  const usable = (v) => v.chosen && !v.doubtful
  const parts = [y.year]
  if (usable(y) && usable(before)) {
    const growth = (y.revenue - before.revenue) / before.revenue
    parts.push(`${growth > 0 ? 'Up' : 'Down'} ${percent(Math.abs(growth))}`)
    const move = y.profit - before.profit
    const amount = short(Math.abs(move))
    parts.push(before.profit <= 0 && y.profit > 0 ? `Loss to profit, up ${amount}` : before.profit >= 0 && y.profit < 0 ? `Profit to loss, down ${amount}` : `${move > 0 ? 'Up' : 'Down'} ${amount}`)
  } else parts.push('Not compared')
  const text = changes[i] ?? ''
  report(parts.every((part) => text.includes(part)) && (parts[1] !== 'Not compared' || !/%|₹/.test(text)), `change to ${y.year}: ${text}`)
}

// 5. Headline sentences.
const latest = reported.at(-1)
const earlier = reported.filter((y) => !y.doubtful).at(-2)
const losses = reported.filter((y) => y.profit < 0).map((y) => y.year)
contains(await page.locator('main').innerText(), [
  `In ${latest.year} it made ${short(latest.profit)} profit on ${short(latest.revenue)} of revenue.`,
  `About ₹${Math.round(latest.margin * 100)} of every ₹100 was profit.`,
  `Revenue up ${percent(latest.revenue / earlier.revenue - 1)} over two years, from ${short(earlier.revenue)} in ${earlier.year}.`,
  `Profit in ${reported.length - losses.length} of ${reported.length} reported years. Losses in ${losses.join(' and ')}.`,
], 'opening: latest result, margin, direction and profit record')

// 6. The timeline's figures and events.
const timeline = await page.locator('#events').evaluate((el) => el.textContent)
for (const y of reported) {
  const entry = await page.locator(`#event-results-${y.year}`).evaluate((el) => el.textContent)
  const result = y.profit >= 0 ? `made a profit of ${short(y.profit)}` : `made a loss of ${short(-y.profit)}`
  contains(entry, [`Revenue was ${short(y.revenue)} and the company ${result}.`], `timeline ${y.year}`)
}
const one = (form) => records.find((r) => r.form === form)
const allotment = one('Share allotment')
contains(timeline, [
  `capital of ${short(one('Incorporation').capital_inr)}`,
  `${indian(String(allotment.shares))} shares were issued. That is about ${short(Math.round(allotment.raised_inr / allotment.shares))} a share (calculated).`,
  `${short(allotment.raised_inr)} raised by issuing shares`,
  `A ${short(one('Loan registered').amount_inr)} loan is registered`,
  `A ${short(one('Loan repaid').amount_inr)} loan is recorded as repaid`,
], 'timeline: capital, shares and loans')
const holders = records.filter((r) => r.form === 'Annual return').map((r) => r.shareholders)
contains(timeline, [`Shareholders go from ${holders[0]} to ${holders.at(-1)}`], 'timeline: shareholders')
const days = Math.round((Date.parse(iso(one('Loan registered').filed)) - Date.parse(iso(one('Loan repaid').filed))) / 864e5)
contains(await page.locator('#checks').evaluate((el) => el.textContent), [`${days} days before`, `Revenue is filed as ${short(years.find((y) => y.doubtful).revenue)}`], 'findings: the loan gap in days and the doubtful revenue')

// 7. Record map: a link for every year that has the record, and no other.
const linked = await page.locator('#checks table:visible a').evaluateAll((list) => list.map((a) => a.getAttribute('href').replace('#filing-', '')))
const mapped = [...reported.map((y) => y.chosen.id), ...records.filter((r) => r.form === 'Annual return').map((r) => r.id)]
report(linked.sort().join() === mapped.sort().join(), `record map links exactly the ${mapped.length} filings behind its cells`)

// 8. The filing list: every record, newest first, shown exactly as filed.
const asFiled = (record) => Object.entries(record).map(([key, value]) => `${key}=${JSON.stringify(value)}`).join(';')
const fields = (locator) => locator.evaluate((dl) => [...dl.children].map((row) => `${row.querySelector('dt').textContent}=${row.querySelector('dd').textContent}`).join(';'))
const newest = records.map((record, index) => ({ record, index })).sort((a, b) => iso(b.record.filed).localeCompare(iso(a.record.filed)) || b.index - a.index)
const buttons = page.locator('#filings li > button')
report((await buttons.count()) === records.length, `the list has all ${records.length} records`)
const listProblems = []
for (const [i, { record, index }] of newest.entries()) {
  const button = buttons.nth(i)
  const label = plain(await button.textContent())
  const expected = [day(record.filed), record.form, record.id, record.financial_year ?? '—']
  if ((await button.getAttribute('id')) !== `row-${index}` || !expected.every((part) => label.includes(part))) listProblems.push(`row ${index + 1}: "${label}"`)
  await button.click()
  const panel = page.locator(`#record-${index}`)
  if ((await fields(panel.locator('dl').first())) !== asFiled(record)) listProblems.push(`row ${index + 1} fields differ`)
  if (record.unit) {
    const text = plain(await panel.innerText())
    for (const part of [`Revenue in rupees ${exact(rupees(record.revenue, record.unit))}`, `Profit in rupees ${exact(rupees(record.profit, record.unit))}`]) {
      if (!text.includes(part)) listProblems.push(`row ${index + 1} lacks "${part}"`)
    }
  }
  await button.click()
}
report(!listProblems.length, `each row is in order and shows its record as filed, with rupee values ${listProblems.slice(0, 3).join('; ')}`)

// 9. Every source reference on the page opens the records it names.
await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
const references = page.locator('button[aria-expanded]', { hasText: 'Source filing' })
const count = await references.count()
const wrong = []
for (let i = 0; i < count; i++) {
  const button = references.nth(i)
  const id = plain(await button.locator('[translate="no"]').textContent())
  if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
  const shown = await page.locator(`[id="${await button.getAttribute('aria-controls')}"] dl`).all()
  const matching = records.filter((r) => r.id === id)
  const got = await Promise.all(shown.map(fields))
  if (!matching.length || got.join('~') !== matching.map(asFiled).join('~')) wrong.push(id)
}
report(count > 0 && !wrong.length, `all ${count} source references open the records they name, as filed ${wrong.slice(0, 4).join(', ')}`)
const prose = await page.locator('main').evaluate((main) => {
  const copy = main.cloneNode(true)
  copy.querySelectorAll('dl, svg').forEach((el) => el.remove())
  return copy.textContent
})
report(!/NaN|undefined|Infinity|\[object|₹0(?![.,\d])/.test(prose), 'no broken or zero-filled value anywhere in the text')

report(logs.length === 0, `console clean ${logs.slice(0, 3).join(' | ')}`)
await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
