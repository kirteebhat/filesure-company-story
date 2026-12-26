// Browser checks for the company story page, using the installed Microsoft Edge.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-story.mjs [screenshotDir]
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const shots = process.argv[2]
const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}
const watch = (page) => {
  const logs = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
  page.on('pageerror', (e) => logs.push(e.message))
  return logs
}
const ready = async (page, target = url) => {
  await page.goto(target, { waitUntil: 'networkidle' })
  await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(1).waitFor()
}

for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 720, false], [1920, 1080, false]]) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const logs = watch(page)
  await ready(page)
  if (shots) {
    await page.screenshot({ path: `${shots}/story-fold-${width}.png` })
    await page.screenshot({ path: `${shots}/story-${width}.png`, fullPage: true })
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  report(overflow <= 0, `${width}px: no horizontal scroll (${overflow}px)`)
  const answerTop = await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)
  report(answerTop < height, `${width}px: the opening answer is on the first screen (${Math.round(answerTop)} of ${height})`)

  // Open everything, then check accessibility and target sizes on the fullest version of the page.
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
  const closed = page.locator('button[aria-expanded="false"]:visible')
  while (await closed.count()) await closed.first().click()
  const axe = await new AxeBuilder({ page }).analyze()
  report(axe.violations.length === 0, `${width}px: axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].target}`).join('; ') || 'no violations'})`)
  const overflowOpen = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  report(overflowOpen <= 0, `${width}px: no horizontal scroll with everything open (${overflowOpen}px)`)

  if (touch) {
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('button, summary, select, fieldset label, a')]
        .filter((el) => el.offsetParent && !el.closest('noscript') && !el.className.toString().includes('sr-only'))
        // Links inside a sentence or a table cell of text are exempt from the target-size rule.
        .filter((el) => !(el.tagName === 'A' && el.closest('td.font-mono')))
        .map((el) => {
          const after = el.classList.contains('hit-area') ? parseFloat(getComputedStyle(el, '::after').height) || 0 : 0
          return { text: (el.textContent || el.tagName).trim().slice(0, 30), height: Math.max(el.getBoundingClientRect().height, after) }
        })
        .filter((x) => x.height < 43.5),
    )
    report(small.length === 0, `${width}px: touch targets at least 44px high ${JSON.stringify(small.slice(0, 5))}`)
  }
  const clipped = await page.locator('#money .recharts-yAxis-tick-labels text').evaluateAll((labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length)
  report(clipped === 0, `${width}px: no clipped axis labels`)
  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
  await context.close()
}

// Interactions, by pointer and keyboard.
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const logs = watch(page)
await ready(page)
const panel = page.locator('#money [data-panel] h3')
report((await panel.textContent()) === '2024-25', 'latest year selected by default')

await page.getByRole('radio', { name: /FY24/ }).check()
report((await panel.textContent()) === '2023-24', 'year button selects a year')
report(page.url().includes('year=2023-24'), 'selected year is kept in the address')
await page.keyboard.press('ArrowLeft')
report((await panel.textContent()) === '2022-23', 'arrow keys move between years')

// Near the top of the column, well above the bar itself.
await page.locator('#money rect[data-year="2019-20"]').first().click({ position: { x: 8, y: 12 } })
report((await panel.textContent()) === '2019-20', 'clicking anywhere in a chart column selects the year')

await page.getByRole('radio', { name: /FY21/ }).check()
report(await page.locator('#money').getByText('No figures').isVisible(), 'missing year shows no figures, not zeros')

await ready(page, `${url}?year=banana`)
report((await panel.textContent()) === '2024-25', 'an unknown year in the address is ignored')

await page.getByLabel('Filing type').selectOption('Accounts')
report(await page.getByText('Showing 10 of 19 records').isVisible(), 'filter shows the 10 account records')

await page.locator('#money [data-panel]').getByRole('button', { name: /S1266/ }).click()
await page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' }).first().click()
await page.waitForTimeout(200)
const focused = await page.evaluate(() => ({ text: document.activeElement?.textContent ?? '', expanded: document.activeElement?.getAttribute('aria-expanded') }))
report(focused.text.includes('S1266') && focused.expanded === 'true', 'a source link clears the filter, opens and focuses the record')

await ready(page, `${url}#filing-S1081`)
await page.waitForTimeout(200)
report((await page.locator('#filings button[aria-expanded="true"]').count()) === 2, 'a shared link to S1081 opens both rows')

await page.getByRole('link', { name: 'See what needs verification' }).click()
await page.waitForTimeout(200)
report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs verification" moves focus to the section')

await ready(page)
await page.keyboard.press('Tab')
report(await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'), 'first Tab reaches the skip link')
report(logs.length === 0, `interactions: console clean ${logs.join(' | ')}`)

// Timeline: order, keyboard expand, open and close all, and year links.
await ready(page)
const titles = await page.locator('#events ol > li summary .font-semibold').allTextContents()
report(titles[0] === 'The company is registered' && titles.at(-1) === 'Highest revenue on record' && titles.length === 17, `timeline runs from registration to the latest year (${titles.length} entries)`)
const firstEntry = page.locator('#events summary').first()
await firstEntry.focus()
await page.keyboard.press('Enter')
report(await page.locator('#events details').first().evaluate((d) => d.open), 'keyboard: Enter opens a timeline entry')
await page.keyboard.press('Space')
report(await page.locator('#events details').first().evaluate((d) => !d.open), 'keyboard: Space closes it again')
await page.getByRole('button', { name: 'Open all' }).click()
report((await page.locator('#events details[open]').count()) === 17, '"Open all" opens every entry')
await page.getByRole('button', { name: 'Close all' }).click()
report((await page.locator('#events details[open]').count()) === 0, '"Close all" closes every entry')
const missingLinks = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter((id) => !id.startsWith('filing-') && !document.getElementById(id)))
report(missingLinks.length === 0, `every in-page link has a target ${missingLinks.join()}`)

// A first tap on a phone, with no hover before it, must select the year.
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
await ready(phone)
await phone.locator('#money rect[data-year="2018-19"]').first().tap()
report((await phone.locator('#money [data-panel] h3').textContent()) === '2018-19', 'phone: tapping a chart column selects the year')

// Charts: three of them, the gap drawn as a gap, and a selection echoed beside each.
await ready(page)
report((await page.locator('#money figure').count()) === 3, 'three charts are drawn')
report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).match(/M/g).length === 2, 'the margin line breaks at the missing year')
report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).length > 0, 'the margin line is drawn')
await page.getByRole('radio', { name: /FY20/ }).check()
// The charts redraw a moment after the year panel, so wait for them before reading.
await page.locator('#money [data-readout]', { hasText: '2019-20' }).nth(2).waitFor({ timeout: 5000 }).catch(() => {})
const readouts = await page.locator('#money [data-readout]').allTextContents()
report(readouts.length === 3 && readouts[1].includes('loss of') && readouts[2].includes('−'), `the chosen year reads out on each chart (${readouts.join(' | ')})`)
await page.locator('#money rect[data-year="2023-24"]').nth(2).click({ position: { x: 8, y: 12 } })
report((await panel.textContent()) === '2023-24', 'clicking the margin chart selects the year')
report(await page.locator('#money [data-panel]').getByText('Filed as 8.91 lakhs').isVisible(), 'the panel shows the number as filed')
await page.locator('#money rect[data-year="2022-23"]').first().hover()
report(await page.locator('#money').getByText('Filing S1204').first().isVisible(), 'the tooltip names the source filing')
await page.locator('#money table a[href="#filing-S1129"]').first().click()
await page.waitForTimeout(200)
report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1129') ?? false), 'a filing link in the change table opens that record')

// Data checks and traceability: finding → record → finding, and figure → record → figure.
await ready(page)
const checks = page.locator('#checks li[id^="finding-"]')
report((await checks.count()) === 10, `ten findings are listed (${await checks.count()})`)
report((await page.locator('#checks h3 + p').count()) === 3, 'findings are grouped under three classifications')
const openState = (selector) => page.locator(selector).evaluate((el) => el.querySelector('details').open)
const scale = '[id^="finding-scale-outlier"]'
await page.locator(`${scale} summary`).click()
await page.locator(`${scale} button`, { hasText: 'S1239' }).click()
await page.locator(scale).getByRole('link', { name: 'Show in all filings' }).first().click()
await page.waitForTimeout(200)
report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1239') && document.activeElement.getAttribute('aria-expanded') === 'true'), 'finding → source record opens it')
const recordText = await page.locator('#filings [id^="record-"]').filter({ hasText: 'Findings about this record' }).first().innerText()
report(recordText.includes('As filed') && recordText.includes('Read by this page') && recordText.includes('Used on this page'), 'an opened record shows filed values, read values and where it is used')
await page.locator('#filings [id^="record-"] a[href^="#finding-scale-outlier"]').first().click()
await page.waitForTimeout(200)
report((await openState(scale)) && (await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-scale-outlier'))), 'record → finding opens and focuses it')
await page.locator(scale).getByRole('link', { name: /See 2023.24 in the charts/ }).click()
await page.waitForTimeout(200)
report((await panel.textContent()) === '2023-24', 'finding → chart selects the year')

await ready(page, `${url}#filing-S1171`)
await page.waitForTimeout(200)
await page.locator('#filings [id^="record-"] a[href^="#row-"]').first().click()
await page.waitForTimeout(200)
report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1166') ?? false), 'revised accounts link to the original record')
await page.locator('#filings [id^="record-"] a[href^="#event-"]').first().click()
await page.waitForTimeout(200)
report((await page.locator('#events details[open]').count()) === 1, 'record → timeline entry opens it')
report(!(await page.locator('#checks').innerText()).includes('₹0'), 'no missing value is shown as ₹0 in the findings')

if (shots) {
  for (const width of [1280, 390]) {
    const view = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    await ready(view)
    await view.locator('#checks').screenshot({ path: `${shots}/checks-${width}.png` })
    await view.locator(`${scale} summary`).click()
    await view.locator(scale).screenshot({ path: `${shots}/finding-${width}.png` })
    await view.goto(`${url}#filing-S1171`)
    await view.waitForTimeout(300)
    await view.locator('#filings [id^="record-"]').filter({ hasText: 'Findings about this record' }).first().screenshot({ path: `${shots}/record-${width}.png` })
    await view.close()
  }
}

// Failure state: block the chart code and expect the table instead.
const broken = await browser.newPage()
await broken.route('**/Charts-*.js', (route) => route.abort())
await broken.goto(url, { waitUntil: 'networkidle' })
report(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'chart failure falls back to the table')

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
