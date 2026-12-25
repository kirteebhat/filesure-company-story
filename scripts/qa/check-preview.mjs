// Browser checks for the design-system preview, using the installed Microsoft Edge.
// The preview is not part of the production build, so this runs against the dev server.
// Start it first: npm run dev
// Run: node scripts/qa/check-preview.mjs [screenshotDir]
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright-core'

const url = 'http://localhost:5173/design-system.html'
const shots = process.argv[2]
const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}

for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 800, false], [1920, 1080, false]]) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const logs = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
  page.on('pageerror', (e) => logs.push(e.message))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.locator('.recharts-surface').first().waitFor()

  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  report(overflow <= 0, `${width}px: no horizontal scroll (${overflow}px)`)

  const axis = (await page.locator('.recharts-yAxis-tick-labels').allTextContents()).join(' ')
  report(axis.includes('−'), `${width}px: profit axis keeps its minus sign`)
  const clipped = await page.locator('.recharts-yAxis-tick-labels text').evaluateAll(
    (labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length,
  )
  report(clipped === 0, `${width}px: no clipped axis labels`)

  // Open every disclosure so axe sees the hidden content too.
  const closed = page.locator('button[aria-expanded="false"]')
  while (await closed.count()) await closed.first().click()
  for (const summary of await page.locator('summary').all()) await summary.click()
  const axe = await new AxeBuilder({ page }).analyze()
  report(axe.violations.length === 0, `${width}px: axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].target}`).join('; ') || 'no violations'})`)

  if (touch) {
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('button, summary, select, input:not([type=radio]), fieldset label')]
        .filter((el) => el.offsetParent)
        .map((el) => {
          const after = getComputedStyle(el, '::after')
          const height = Math.max(el.getBoundingClientRect().height, el.classList.contains('hit-area') ? parseFloat(after.height) || 0 : 0)
          return { text: (el.textContent || el.getAttribute('name') || el.tagName).trim().slice(0, 30), height }
        })
        .filter((x) => x.height < 43.5),
    )
    report(small.length === 0, `${width}px: touch targets at least 44px high ${JSON.stringify(small.slice(0, 4))}`)
  }
  if (shots) await page.screenshot({ path: `${shots}/preview-${width}.png`, fullPage: true })
  await context.close()
}

// Keyboard: the source reference must open with Enter and the number format must change with arrow keys.
const page = await browser.newPage()
await page.goto(url, { waitUntil: 'networkidle' })
const ref = page.getByRole('button', { name: /S1266/ })
await ref.focus()
await page.keyboard.press('Enter')
report((await ref.getAttribute('aria-expanded')) === 'true', 'keyboard: Enter opens a source reference')
await page.getByRole('radio', { name: 'Short' }).focus()
await page.keyboard.press('ArrowRight')
report(await page.getByRole('radio', { name: 'Exact' }).isChecked(), 'keyboard: arrow keys change the number format')
report(await page.getByText('₹11,24,60,000').first().isVisible(), 'exact figure shown after switching')
await page.locator('.recharts-surface').first().hover({ position: { x: 200, y: 100 } })
report(await page.getByText(/^Year 20/).first().isVisible(), 'chart tooltip appears on hover')

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
