// Layout at every agreed width, in the installed Microsoft Edge: nothing wider than the screen, nothing
// clipped or overlapping, tap areas big enough and not on top of each other.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-responsive.mjs [screenshotDir]
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const shots = process.argv[2]
const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}

const load = async (width, height, query = '') => {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 1024, isMobile: width < 700, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const logs = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
  page.on('pageerror', (e) => logs.push(e.message))
  await page.goto(url + query, { waitUntil: 'networkidle' })
  await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
  await page.evaluate(() => document.fonts.ready)
  return { page, logs, context }
}
const openAll = async (page) => {
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
  const collapsed = page.locator('button[aria-expanded="false"]:visible')
  while (await collapsed.count()) await collapsed.first().click()
}
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

/* Elements past the right edge, outside the one region that is meant to scroll (the figures table). */
const pastEdge = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .filter((el) => !el.closest('.overflow-x-auto, .sr-only, svg') && el.getBoundingClientRect().width && el.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5)
      .slice(0, 3)
      .map((el) => `${el.tagName} "${el.textContent.trim().slice(0, 30)}"`),
  )

/* Text that is cut off, or that is wider than the box it was given. Tap areas are invisible, so ignored. */
const cutOrSpilling = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .filter((el) => !el.closest('.sr-only, svg, noscript, .overflow-x-auto') && !el.classList.contains('hit-area') && el.getClientRects().length && getComputedStyle(el).display !== 'inline')
      .filter((el) => {
        const style = getComputedStyle(el)
        const hides = style.overflow === 'hidden' || style.textOverflow === 'ellipsis'
        if (hides) return el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1
        return /^(P|DD|DT|LI|H1|H2|H3|SPAN|BUTTON|SUMMARY|LABEL)$/.test(el.tagName) && style.overflowY !== 'auto' && el.scrollWidth > el.clientWidth + 2
      })
      .slice(0, 3)
      .map((el) => `${el.tagName} "${el.textContent.trim().slice(0, 30)}"`),
  )

/* Chart labels and markers that run into each other or out of the drawing. */
const chartCollisions = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('#money .recharts-surface')].flatMap((svg, chart) => {
      const frame = svg.getBoundingClientRect()
      const texts = [...svg.querySelectorAll('text')].map((t) => ({ t: t.textContent, b: t.getBoundingClientRect() })).filter((x) => x.b.width)
      return texts.flatMap(({ t, b }, i) => [
        ...(b.left < frame.left - 0.5 || b.right > frame.right + 0.5 ? [`chart ${chart + 1}: "${t}" cut off`] : []),
        ...texts
          .slice(i + 1)
          .filter((other) => Math.min(b.right, other.b.right) - Math.max(b.left, other.b.left) > 1 && Math.min(b.bottom, other.b.bottom) - Math.max(b.top, other.b.top) > 1)
          .map((other) => `chart ${chart + 1}: "${t}" over "${other.t}"`),
      ])
    }),
  )

/* On touch screens: each control is 44px both ways, counting its invisible tap area, and a tap on it reaches it. */
const tapTargets = (page) =>
  page.evaluate(() => {
    const small = []
    const covered = []
    for (const el of document.querySelectorAll('a[href], button, summary, select, fieldset label')) {
      if (!el.checkVisibility() || el.closest('noscript, .sr-only')) continue
      el.scrollIntoView({ block: 'center', behavior: 'instant' })
      const box = el.getBoundingClientRect()
      if (box.width <= 1) continue
      const area = el.classList.contains('hit-area') ? getComputedStyle(el, '::after') : null
      const width = Math.max(box.width, parseFloat(area?.width) || 0)
      const height = Math.max(box.height, parseFloat(area?.height) || 0)
      const name = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 30)
      if (width < 43.5 || height < 43.5) small.push(`${name} ${Math.round(width)}x${Math.round(height)}`)
      for (const rect of el.getClientRects()) {
        const stolen = [0.15, 0.5, 0.85]
          .map((at) => document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height * at))
          .find((hit) => hit && hit !== el && !el.contains(hit))
        if (stolen) covered.push(`"${name}" is covered by "${stolen.textContent.trim().slice(0, 30)}"`)
      }
    }
    return { small: small.slice(0, 4), covered: covered.slice(0, 4) }
  })

/* A minus sign left at the end of a line, away from its amount: the loss would read as a profit. */
const strayMinus = (page) =>
  page.evaluate(() => {
    const stray = []
    let signs = 0
    const box = (node, at) => {
      const range = document.createRange()
      range.setStart(node, at)
      range.setEnd(node, at + 1)
      return range.getBoundingClientRect()
    }
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (texts.nextNode()) {
      const node = texts.currentNode
      for (const { index } of node.data.matchAll(/−(?=.)/g)) {
        if (node.parentElement.closest('svg, .sr-only') || !box(node, index).width) continue
        signs++
        if (box(node, index + 1).top > box(node, index).top + 3) stray.push(node.data.slice(index, index + 12))
      }
    }
    return { signs, stray }
  })

const sizes = [
  [320, 568], [360, 640], [375, 667], [390, 844], [430, 932], [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 1080],
  // Phones on their side, then what 1280×1024 becomes at 200% and 400% browser zoom.
  [667, 375], [844, 390], [640, 512], [320, 256],
]
for (const [width, height] of sizes) {
  const label = `${width}x${height}`
  const { page, logs, context } = await load(width, height)
  if (shots) await page.screenshot({ path: `${shots}/fold-${label}.png` })
  const closed = await sideways(page)
  await openAll(page)
  const [open, past, cut, chart] = [await sideways(page), await pastEdge(page), await cutOrSpilling(page), await chartCollisions(page)]
  report(closed <= 0 && open <= 0 && !past.length, `${label}: nothing wider than the screen, closed (${closed}px) or all open (${open}px) ${past.join('; ')}`)
  report(!cut.length, `${label}: no text cut off or spilling ${cut.join('; ')}`)
  report(!chart.length, `${label}: chart labels clear of each other ${chart.slice(0, 3).join('; ')}`)
  const { signs, stray } = await strayMinus(page)
  report(signs > 0 && !stray.length, `${label}: all ${signs} minus signs stay with their amounts ${stray.slice(0, 3).join('; ')}`)
  if (width < 1024) {
    const { small, covered } = await tapTargets(page)
    report(!small.length, `${label}: tap targets 44px both ways ${small.join('; ')}`)
    report(!covered.length, `${label}: no tap target covered by another ${covered.join('; ')}`)
  }
  report(!logs.length, `${label}: console clean ${logs.join(' | ')}`)
  if (shots) await page.screenshot({ path: `${shots}/open-${label}.png`, fullPage: true })
  await context.close()
}

// WCAG 1.4.12: a reader's own spacing must not cut off or overlap anything.
for (const [width, height] of [[320, 568], [1280, 800]]) {
  const { page, context } = await load(width, height)
  await openAll(page)
  await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' })
  const [over, cut] = [await sideways(page), await cutOrSpilling(page)]
  report(over <= 0 && !cut.length, `${width}px with wider text spacing: nothing lost (${over}px sideways) ${cut.join('; ')}`)
  await context.close()
}

// A filing ID or value far longer than any in this file must wrap, not widen the page.
{
  const { page, context } = await load(320, 568)
  await openAll(page)
  await page.evaluate(() => {
    const long = 'S1234567890123456789012345678901234567890'
    document.querySelector('#filings button[aria-expanded] span[translate="no"]').textContent = long
    document.querySelector('#filings dd').textContent = long + long
    document.querySelector('#money [data-panel] button span[translate="no"]').textContent = long + long
  })
  const over = await sideways(page)
  report(over <= 0, `320px: a very long ID and value wrap (${over}px sideways)`)
  await context.close()
}

// Very large browser text (200%) must not widen a phone's page, whether closed or open.
for (const [width, height] of [[320, 568], [390, 844]]) {
  const { page, context } = await load(width, height)
  await (await context.newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } })
  await page.waitForTimeout(300)
  const closed = await sideways(page)
  await openAll(page)
  const [open, cut] = [await sideways(page), await cutOrSpilling(page)]
  report(closed <= 0 && open <= 0, `${width}px at 200% text: nothing wider than the screen (${closed}px closed, ${open}px all open)`)
  report(!cut.length, `${width}px at 200% text: no text cut off or spilling ${cut.join('; ')}`)
  const { signs, stray } = await strayMinus(page)
  report(signs > 0 && !stray.length, `${width}px at 200% text: all ${signs} minus signs stay with their amounts ${stray.slice(0, 3).join('; ')}`)
  await context.close()
}

// The pinned year panel never leaves part of itself off a short screen.
for (const [width, height] of [[1024, 600], [1280, 600], [1280, 720]]) {
  const { page, context } = await load(width, height, '?year=2021-22')
  const panel = page.locator('#money [data-panel]')
  await panel.locator('summary').click()
  await panel.locator('button[aria-expanded="false"]:visible').last().click()
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#money [data-panel]').parentElement.getBoundingClientRect().top + window.scrollY + 150))
  const box = await panel.boundingBox()
  report(box.y >= 0 && box.y + box.height <= height, `${width}x${height}: the open year panel fits the screen (${Math.round(box.y)} to ${Math.round(box.y + box.height)})`)
  const last = panel.locator('a, button, summary').filter({ visible: true }).last()
  await last.focus()
  const at = await last.boundingBox()
  report(at.y >= 0 && at.y + at.height <= height, `${width}x${height}: its last control is on screen when focused`)
  await context.close()
}

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
