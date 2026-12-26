// Whole journeys through the integrated page, on a desktop and a phone, in the installed Microsoft Edge.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-journeys.mjs [screenshotDir]
import { AxeBuilder } from '@axe-core/playwright'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const shots = process.argv[2]
const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}

async function journeys(name, options) {
  const context = await browser.newContext({ ...options, reducedMotion: 'reduce' })
  const phone = !!options.hasTouch
  const logs = []
  const open = async (target = url) => {
    const page = await context.newPage()
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
    page.on('pageerror', (e) => logs.push(e.message))
    await page.goto(target, { waitUntil: 'networkidle' })
    // The chart area is scrolled into view so its code loads on a phone, then the reader's place (including a #hash target) is restored.
    const place = await page.evaluate(() => window.scrollY)
    await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
    await page.evaluate((y) => window.scrollTo(0, y), place)
    return page
  }
  const check = (ok, message) => report(ok, `${name}: ${message}`)
  const press = (locator) => (phone ? locator.tap() : locator.click())
  const settle = (page) => page.waitForTimeout(350)
  const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY))
  const panel = (page) => page.locator('#money [data-panel] h3').textContent()
  const focusedText = (page) => page.evaluate(() => document.activeElement?.textContent ?? '')
  const onScreen = (locator) => locator.first().evaluate((el) => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0)
  const openRecords = (page) => page.locator('#filings button[aria-expanded="true"]')
  const record = (page) => page.locator('#filings [id^="record-"]:visible').first()
  const finding = (page, code) => page.locator(`li[id^="finding-${code}"]`)
  const has = (text, ...parts) => parts.every((part) => text.replaceAll('\u00a0', ' ').includes(part))
  /** The classification heading a finding is listed under. */
  const groupOf = (page, code) => finding(page, code).evaluate((li) => li.closest('ul').parentElement.querySelector('h3').textContent)
  /** What a source reference shows once opened, or '' while it is closed. */
  const sourcePanel = async (page, button) => {
    const target = page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)
    return (await target.isVisible()) ? target.innerText() : ''
  }
  const noSideScroll = async (page, where) => check((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `no horizontal scroll (${where})`)

  // 1. A first visit: who, how it is doing, and what to be careful about. Phones are checked in `openings`.
  let page = await open()
  if (!phone) {
    for (const [what, locator] of [
      ['the company name', page.locator('h1')],
      ['the latest result', page.getByText(/^In 2024-25 it made/)],
      ['the direction', page.getByText(/^Revenue up 76\.3%/)],
      ['what needs verification', page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })],
    ]) check(await onScreen(locator), `first screen shows ${what}`)
  }
  const order = await page.locator('main section[id]').evaluateAll((list) => list.map((s) => s.id).filter((id) => ['money', 'events', 'checks', 'filings', 'method', 'summing-up'].includes(id)))
  check(order.join() === 'money,events,checks,filings,method,summing-up', `sections are in reading order (${order.join(' > ')})`)
  if (shots) {
    await page.screenshot({ path: `${shots}/${name}-first-screen.png` })
    await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true })
  }

  // 2. Chart to source filing, and back again.
  await press(page.locator('#money rect[data-year="2022-23"]').first())
  await settle(page)
  check((await panel(page)) === '2022-23', 'a chart column selects its year')
  const figures = await page.locator('#money [data-panel]').innerText()
  check(has(figures, '₹6,38,00,000', '₹54,00,000'), 'the panel shows revenue and profit in rupees')
  check(has(figures, 'Filed as 6.38 crores', 'Filed as 0.54 crores'), 'and the numbers and unit as filed')
  if (!phone) {
    await page.locator('#money rect[data-year="2022-23"]').nth(2).hover()
    const tip = await page.locator('#money figure').nth(2).innerText()
    check(has(tip, '₹54,00,000 of ₹6,38,00,000', 'Filing S1204'), 'the margin tooltip shows what was divided, and the filing')
  }
  const sourceButton = page.locator('#money [data-panel]').getByRole('button', { name: /S1204/ })
  await press(sourceButton)
  check(has(await sourcePanel(page, sourceButton), '"crores"', '6.38', 'Revenue ₹6,38,00,000, profit ₹54,00,000'), 'the source opens with filed and converted values')
  const show = page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' })
  await show.scrollIntoViewIfNeeded()
  let before = await scrollY(page)
  await press(show)
  await settle(page)
  check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'the source link opens and focuses the filing')
  await page.goBack()
  await settle(page)
  check(Math.abs((await scrollY(page)) - before) < 5 && (await panel(page)) === '2022-23', `Back returns to the chart and year (${before} → ${await scrollY(page)})`)
  check((await focusedText(page)).includes('Show in all filings'), 'Back returns the keyboard to the link that was followed')
  await press(show)
  await settle(page)
  const detail = await record(page).innerText()
  check(has(detail, 'As filed', '"crores"', 'Read by this page', '29 Oct 2023', '₹6,38,00,000'), 'the record shows original fields beside what was read from them')
  await page.locator('input[value="2018-19"]').check()
  await press(record(page).getByRole('link', { name: 'Revenue and profit for 2022-23' }))
  await settle(page)
  check((await panel(page)) === '2022-23' && (await onScreen(page.locator('#money-title'))), 'the record leads back to its year in the charts')
  const events = page.locator('#money [data-panel]').getByRole('link', { name: /events? this year/ })
  await press(events)
  await settle(page)
  check(await onScreen(page.locator('#events-2022-23')), '"events this year" leads to the timeline')
  await press(openRecords(page).first())
  check((await openRecords(page).count()) === 0, 'an opened record can be closed again')
  await page.close()

  // 3. The missing year.
  page = await open()
  await page.locator('input[value="2020-21"]').check()
  check(await page.locator('#money [data-panel]').getByText('No figures').isVisible(), 'the missing year has no figures, not zeros')
  const gap = finding(page, 'missing-year')
  await press(gap.locator('summary'))
  check((await gap.innerText()).includes('never shown as zero'), 'its finding says it is not zero')
  await press(gap.getByRole('link', { name: /See 2020.21 in the charts/ }))
  await settle(page)
  check((await panel(page)) === '2020-21', 'the finding leads back to the year')
  check((await groupOf(page, 'missing-year')) === 'Missing information', 'it is classified as missing information')
  const map = page.locator('#checks table:visible')
  // Eight years of accounts and three annual returns; every other cell must not be a link.
  check((await map.locator('a').count()) === 11, 'the record map links only the cells that have a filing')
  await press(map.locator('a[href="#filing-S1129"]'))
  await settle(page)
  check((await focusedText(page)).includes('S1129'), 'a record map cell opens its filing')
  await noSideScroll(page, 'missing year')
  await page.close()

  // 4. The revised accounts.
  page = await open()
  await page.locator('input[value="2021-22"]').check()
  await press(page.locator('#money [data-panel] summary'))
  const changed = await page.locator('#money [data-panel] details').innerText()
  check(has(changed, 'First filed: revenue ₹4,02,90,000, profit ₹31,50,000', 'Revised: revenue ₹4,12,90,000, profit ₹29,80,000', 'S1166'), 'the year shows both sets of figures and the original filing')
  check((await groupOf(page, 'revised-accounts')) === 'Confirmed in the records', 'the revision is classified as confirmed')
  await press(finding(page, 'revised-accounts').locator('summary'))
  await press(finding(page, 'revised-accounts').getByRole('button', { name: /S1171/ }))
  await press(finding(page, 'revised-accounts').getByRole('link', { name: 'Show in all filings' }).first())
  await settle(page)
  check((await record(page).innerText()).includes('Replaces S1166'), 'the revised filing says what it replaces')
  await press(record(page).locator('a[href^="#row-"]').first())
  await settle(page)
  check((await focusedText(page)).includes('S1166') && (await openRecords(page).count()) === 2, 'and links to the original, which says it was replaced')
  await page.close()

  // 5. The unusual year, from the timeline.
  page = await open()
  const entry = page.locator('#event-results-2023-24')
  await press(entry.locator('summary'))
  check((await entry.innerText()).includes('Why it matters'), 'the timeline entry explains why it matters')
  const supporting = entry.getByRole('button', { name: /S1239/ })
  check((await sourcePanel(page, supporting)) === '', 'the supporting filing starts closed')
  await press(supporting)
  check(has(await sourcePanel(page, supporting), '"lakhs"', '8.91', 'Revenue ₹8,91,000, profit ₹77,000'), 'it opens in place with its filed value and unit')
  const link = entry.getByRole('link', { name: 'Show in all filings' })
  await link.scrollIntoViewIfNeeded()
  before = await scrollY(page)
  await press(link)
  await settle(page)
  await page.goBack()
  await settle(page)
  check(Math.abs((await scrollY(page)) - before) < 5 && (await entry.evaluate((d) => d.open)), 'Back returns to the open timeline entry')
  await press(finding(page, 'scale-outlier').locator('summary'))
  check((await finding(page, 'scale-outlier').innerText()).includes('does not prove'), 'the finding leaves the cause open')
  check((await groupOf(page, 'scale-outlier')) === 'Needs verification', 'it is classified as needing verification')
  await noSideScroll(page, 'unusual year')
  await page.close()

  // 6 and 7. The loan finding, to a filing, to the finding again.
  page = await open()
  const loan = finding(page, 'loan-order')
  await press(loan.locator('summary'))
  check((await loan.innerText()).includes('two separate loans'), 'the loan finding offers both explanations')
  check((await groupOf(page, 'loan-order')) === 'Needs verification', 'it is classified as needing verification, not confirmed')
  check((await loan.getByRole('button', { name: /S1190|S1102/ }).count()) === 2, 'and cites both affected records')
  await press(loan.getByRole('button', { name: /S1190/ }))
  const toFiling = loan.getByRole('link', { name: 'Show in all filings' }).first()
  await toFiling.scrollIntoViewIfNeeded()
  before = await scrollY(page)
  await press(toFiling)
  await settle(page)
  check((await record(page).innerText()).includes('Loan repaid before it was registered'), 'the filing names the finding')
  await page.goBack()
  await settle(page)
  check(Math.abs((await scrollY(page)) - before) < 5 && (await loan.locator('details').evaluate((d) => d.open)), 'Back returns to the open finding')
  await press(toFiling)
  await settle(page)
  await press(record(page).locator('a[href^="#finding-loan"]'))
  await settle(page)
  check(await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-loan-order') ?? false), 'the filing links back to the finding')
  await page.close()

  // A repeated filing: each row says which one is counted.
  page = await open(`${url}#filing-S1081`)
  await settle(page)
  const repeats = await page.locator('#filings [id^="record-"]:visible').allInnerTexts()
  check(repeats.length === 2 && repeats.filter((t) => t.includes('Counted once')).length === 1 && repeats.filter((t) => t.includes('The other one is counted')).length === 1, 'a repeated filing is explained on both rows')
  const fromRecord = page.locator('#filings [id^="record-"]:visible a[href^="#event-"]').first()
  await press(fromRecord)
  await settle(page)
  check((await page.locator('#events details[open]').count()) === 1, 'a record leads back to the timeline entry that used it')
  await press(page.locator('#summing-up').getByRole('link', { name: 'See the detail' }))
  await settle(page)
  check(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See the detail" in the summing up leads to the findings')
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
  check((await page.locator('details:not([open])').count()) === 0, 'printing opens every folded section')
  await page.close()

  // The address and the figures agree after Back and Forward.
  page = await open(`${url}?year=2018-19`)
  await press(page.locator('#money table a[href="#filing-S1129"]').first())
  await settle(page)
  await page.locator('input[value="2022-23"]').check()
  await page.goBack()
  await settle(page)
  check((await panel(page)) === '2018-19' && page.url().endsWith('?year=2018-19'), 'Back restores the year in the address')
  await page.goForward()
  await settle(page)
  check((await panel(page)) === '2022-23' && page.url().includes('year=2022-23'), 'Forward restores it again')
  await page.close()

  // Direct links, as someone would share them.
  for (const [hash, target] of [
    ['#checks', '#checks-title'],
    ['#money', '#money-title'],
    ['#finding-scale-outlier-17', '#finding-scale-outlier-17 details[open]'],
    ['#event-results-2023-24', '#event-results-2023-24[open]'],
    ['#events-2019-20', '#events-2019-20'],
    ['#filing-S1171', '#filings button[aria-expanded="true"]'],
    ['#summing-up', '#summing-up-title'],
  ]) {
    page = await open(url + hash)
    await page.waitForTimeout(600)
    check((await page.locator(target).count()) > 0 && (await onScreen(page.locator(target))), `direct link ${hash} arrives`)
    await page.close()
  }

  // Ctrl, Shift and middle clicks open a new tab and leave this one where it was.
  if (!phone) {
    for (const how of ['Control', 'Shift', 'middle']) {
      page = await open()
      await press(finding(page, 'missing-year').locator('summary'))
      const toCharts = finding(page, 'missing-year').getByRole('link', { name: /See 2020.21 in the charts/ })
      const startYear = await panel(page)
      const popup = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)
      await toCharts.click(how === 'middle' ? { button: 'middle' } : { modifiers: [how] })
      const opened = await popup
      await settle(page)
      check((await panel(page)) === startYear && !new URL(page.url()).searchParams.has('year'), `${how}-click leaves this tab on ${startYear}`)
      check(opened !== null, `${how}-click opens a new tab`)
      if (opened) {
        await opened.waitForLoadState('networkidle')
        const shown = await opened.locator('#money [data-panel] h3').first().textContent({ timeout: 10000 }).catch(() => '')
        check(shown === '2020-21', `and that tab shows 2020-21 (${shown})`)
        await opened.close()
      }
      await page.close()
    }
  }

  // 9. Information that is not there.
  page = await open(`${url}#filing-S9999`)
  await settle(page)
  check((await page.locator('#filings [role="alert"]').innerText()).includes('no filing “S9999”'), 'a link to a filing that does not exist says so')
  check(await onScreen(page.locator('#filings [role="alert"]')), 'and takes the reader to the list')
  await page.close()

  // A filter chosen before an unknown link must not hide records under a message that says all are listed.
  page = await open(`${url}#filing-S9999`)
  await settle(page)
  await page.getByLabel('Filing type').selectOption({ index: 1 })
  check((await page.locator('#filings [role="alert"]').count()) === 0, 'choosing a filing type clears the "no filing" message')
  await page.evaluate(() => (location.hash = '#filing-S9998'))
  await settle(page)
  const [shownCount, totalCount] = (await page.locator('#filings p[role="status"]').first().innerText()).match(/\d+/g).map(Number)
  check((await page.getByLabel('Filing type').inputValue()) === 'All types' && shownCount === totalCount, `another unknown link lists every record again (${shownCount} of ${totalCount})`)
  await page.close()

  // Browsers encode some characters in an address; the record must still be found.
  page = await open(`${url}#filing-S%31204`)
  await settle(page)
  check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'an encoded filing address opens its record')
  await page.close()

  // A very long ID in the address must wrap, not widen the page.
  page = await open(`${url}#filing-${'S'.repeat(200)}`)
  await settle(page)
  await noSideScroll(page, 'a 200-character filing ID in the address')
  check((await page.locator('#filings [role="alert"]').count()) === 1, 'and it is still reported as not in the data')
  await page.close()

  const broken = await context.newPage()
  await broken.route('**/Charts-*.js', (route) => route.abort())
  await broken.goto(url, { waitUntil: 'networkidle' })
  await broken.locator('[data-charts-gate]').scrollIntoViewIfNeeded()
  await broken.getByText('The chart could not load. Here are the figures.').waitFor({ timeout: 15000 }).catch(() => {})
  check(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'a chart that cannot load leaves a table')
  await broken.close()

  // 8. The whole page, everything open.
  page = await open()
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
  const closed = page.locator('button[aria-expanded="false"]:visible')
  while (await closed.count()) await closed.first().click()
  await noSideScroll(page, 'everything open')
  const axe = await new AxeBuilder({ page }).analyze()
  check(axe.violations.length === 0, `axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}`).join(', ') || 'no violations'})`)

  check(logs.length === 0, `console clean ${logs.join(' | ')}`)
  await context.close()
}

/* Heights are those of common phones at each width. */
async function openings() {
  for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const sentence = page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })
    const box = await sentence.evaluate((el) => ({ bottom: Math.round(el.getBoundingClientRect().bottom), cut: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 }))
    report((await sentence.count()) === 1 && !box.cut && box.bottom <= height, `${width}x${height}: the whole missing-data sentence is on the first screen (ends at ${box.bottom})`)
    const link = page.getByRole('link', { name: 'See what needs verification' })
    report((await link.count()) === 1 && (await link.evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: so is its link`)
    report((await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: and the latest result`)
    report((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${width}x${height}: no horizontal scroll`)
    if (shots) await page.screenshot({ path: `${shots}/opening-${width}.png` })
    await page.close()
  }
}

await openings()

// The development preview must not be part of the built site. The local server answers any unknown address with the story page.
const unknown = await (await browser.newContext()).newPage()
await unknown.goto(`${url}design-system.html`, { waitUntil: 'networkidle' })
report(!existsSync('dist/design-system.html') && (await unknown.title()).startsWith('Tarangini') && (await unknown.getByRole('radio', { name: 'Exact' }).count()) === 0, 'the design-system preview is not in the production build')
await unknown.context().close()

await journeys('desktop', { viewport: { width: 1280, height: 800 } })
await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
