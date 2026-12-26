// Automated accessibility checks on the built page, in the installed Microsoft Edge: axe, contrast,
// structure, names and states, keyboard use, reduced motion and forced colours.
// These do not replace a screen reader. Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-accessibility.mjs
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}

const load = async (width = 1280, height = 800, query = '') => {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 1024, isMobile: width < 700, reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(url + query, { waitUntil: 'networkidle' })
  await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
  await page.evaluate(() => document.fonts.ready)
  return page
}
const openAll = async (page) => {
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
  const collapsed = page.locator('button[aria-expanded="false"]:visible')
  while (await collapsed.count()) await collapsed.first().click()
}
const close = (page) => page.context().close()

// 1. axe, WCAG 2.0 to 2.2 A and AA plus its best practices.
for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1280, 800]]) {
  const page = await load(width, height)
  for (const state of ['as loaded', 'all open']) {
    if (state === 'all open') await openAll(page)
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
    report(!violations.length, `${width}px ${state}: axe ${violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].target}`).join('; ') || 'no violations'}`)
  }
  await close(page)
}

// 2. Contrast from computed colours. axe cannot judge text that an invisible tap area overlaps.
for (const year of ['2024-25', '2020-21', '2023-24']) {
  const page = await load(1280, 800, `?year=${year}`)
  await openAll(page)
  const { checked, low } = await page.evaluate(() => {
    const parts = (colour) => (colour.match(/[\d.]+/g) ?? []).map(Number)
    const light = (rgb) =>
      rgb.slice(0, 3).reduce((sum, value, i) => {
        const c = value / 255
        return sum + (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][i]
      }, 0)
    const behind = (el) => {
      for (; el; el = el.parentElement) {
        const colour = parts(getComputedStyle(el).backgroundColor)
        if (colour.length && (colour[3] ?? 1) > 0) return colour
      }
      return [255, 255, 255]
    }
    let checked = 0
    const low = []
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('.sr-only, noscript') || el.tagName === 'title' || !el.getClientRects().length) continue
      if (![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())) continue
      const style = getComputedStyle(el)
      // Chart text can sit on the tint of the chosen year, the darkest thing behind it.
      const inChart = el instanceof SVGElement
      const [a, b] = [light(parts(inChart ? style.fill : style.color)), light(inChart ? [246, 239, 248] : behind(el))].sort((x, y) => y - x)
      const ratio = (a + 0.05) / (b + 0.05)
      const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && Number(style.fontWeight) >= 700)
      checked++
      if (ratio < (large ? 3 : 4.5)) low.push(`${ratio.toFixed(2)} "${el.textContent.trim().slice(0, 30)}"`)
    }
    return { checked, low: low.slice(0, 4) }
  })
  report(!low.length, `${year} selected, all open: ${checked} pieces of text meet AA contrast ${low.join('; ')}`)
  await close(page)
}

// 3. Structure.
{
  const page = await load()
  await openAll(page)
  const found = await page.evaluate(() => {
    const levels = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter((h) => h.checkVisibility()).map((h) => Number(h.tagName[1]))
    return {
      lang: document.documentElement.lang,
      levels,
      landmarks: ['header', 'main', 'footer'].map((tag) => document.querySelectorAll(tag).length),
      unnamedNav: [...document.querySelectorAll('nav')].filter((n) => !n.getAttribute('aria-label')).length,
      unnamedTables: [...document.querySelectorAll('table')].filter((t) => t.checkVisibility() && !t.caption && !t.getAttribute('aria-labelledby')).length,
      bareLinks: [...document.querySelectorAll('li a[href]')]
        .filter((a) => a.checkVisibility() && a.closest('li').textContent.trim() !== a.textContent.trim() && /#(finding|row)-/.test(a.getAttribute('href')))
        .filter((a) => !getComputedStyle(a).textDecorationLine.includes('underline')).length,
    }
  })
  report(found.lang === 'en', 'the page declares its language')
  report(found.levels.filter((l) => l === 1).length === 1 && found.levels.every((level, i) => !i || level <= found.levels[i - 1] + 1), `one h1 and no skipped heading level (${found.levels.length} headings)`)
  report(found.landmarks.join() === '1,1,1' && !found.unnamedNav, 'one header, main and footer; every nav is named')
  report(!found.unnamedTables, 'every table has a name')
  report(!found.bareLinks, 'links that share a line with other text are underlined')
  await close(page)
}

// 4. Names, states and announcements.
{
  const page = await load()
  const radios = page.getByRole('radio')
  report((await radios.count()) === 9, 'nine year radio buttons')
  // The browser puts a space between the visible label and the hidden text that follows it.
  for (const name of [/^FY25 ?, 2024-25$/, /^FY24 ?, 2023-24 needs verification$/, /^FY21 ?, 2020-21 no accounts$/]) {
    report((await page.getByRole('radio', { name }).count()) === 1, `a year is named in full (${name.source})`)
  }
  for (const title of ['Revenue', 'Profit or loss', 'Profit margin']) {
    report((await page.getByRole('img', { name: new RegExp(`^${title} chart`) }).count()) === 1, `the ${title.toLowerCase()} chart is one named image`)
  }
  const live = page.locator('#money [aria-live="polite"]')
  await page.locator('input[value="2023-24"]').check()
  report((await live.textContent()).includes('needs verification'), 'choosing a doubtful year announces that it needs verification')
  await page.locator('input[value="2021-22"]').check()
  report((await live.textContent()).includes('revised accounts'), 'choosing the revised year announces that it is revised')
  // The charts redraw a moment after the year panel, so wait for them before reading.
  await page.locator('#money [data-readout]', { hasText: '2021-22' }).nth(2).waitFor({ timeout: 5000 }).catch(() => {})
  report((await page.locator('#money [data-readout]').allTextContents()).every((text) => text.includes('revised')), 'each chart says in words that the year is revised')

  const source = page.locator('#money [data-panel]').getByRole('button', { name: /^Source filing S1171/ })
  report((await source.getAttribute('aria-expanded')) === 'false', 'a source reference says it is closed')
  await source.press('Enter')
  report((await source.getAttribute('aria-expanded')) === 'true', 'Enter opens it')
  await source.press('Space')
  report((await source.getAttribute('aria-expanded')) === 'false', 'Space closes it')

  const row = page.getByRole('button', { name: /^Filed 30 Oct 2025 Accounts Year 2024-25 Filing S1266/ })
  report((await row.count()) === 1, 'a filing row reads as date, form, year and ID')
  await row.press('Enter')
  report((await row.getAttribute('aria-expanded')) === 'true', 'Enter opens a filing row')

  const finding = page.locator('#checks li[id^="finding-"] summary').first()
  await finding.press('Space')
  report(await finding.evaluate((s) => s.parentElement.open), 'Space opens a finding')
  report((await page.getByRole('button', { name: 'Open all entries' }).count()) === 1, 'the timeline buttons say what they open')
  await close(page)
}

// 5. Keyboard: everything reachable, in reading order, visibly focused and on screen.
for (const [width, height, opened] of [[1280, 800, false], [1280, 800, true], [390, 844, false], [320, 256, false]]) {
  const page = await load(width, height)
  if (opened) await openAll(page)
  await page.evaluate(() => {
    window.__seen = []
    // Start the tab order from the top of the page, wherever the last click was.
    document.body.tabIndex = -1
    document.body.focus()
    document.body.removeAttribute('tabindex')
    window.scrollTo(0, 0)
  })
  const wrong = []
  for (let i = 0; i < 900; i++) {
    await page.keyboard.press('Tab')
    const step = await page.evaluate(() => {
      const el = document.activeElement
      if (!el || el === document.body || window.__seen.includes(el)) return null
      const previous = window.__seen.at(-1)
      window.__seen.push(el)
      const box = el.type === 'radio' ? el.closest('label') : el
      const r = box.getBoundingClientRect()
      const hit = document.elementFromPoint(r.left + Math.min(r.width / 2, 20), r.top + Math.min(r.height / 2, 10))
      return {
        name: el.textContent.trim().slice(0, 30),
        backwards: !!previous && !(previous.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING),
        'no focus ring': getComputedStyle(box).outlineStyle === 'none',
        'off screen': r.bottom <= 0 || r.top >= innerHeight,
        covered: !!hit && !box.contains(hit) && !hit.contains(box),
      }
    })
    if (!step) break
    wrong.push(...Object.entries(step).filter(([key, value]) => key !== 'name' && value).map(([key]) => `${key}: ${step.name}`))
  }
  const { reached, missed } = await page.evaluate(() => ({
    reached: window.__seen.length,
    missed: [...document.querySelectorAll('a[href], button, summary, select, input, [tabindex="0"]')]
      .filter((el) => el.checkVisibility() && !el.closest('noscript') && !(el.type === 'radio' && !el.checked))
      .filter((el) => el.tagName === 'SUMMARY' || !el.closest('details:not([open])'))
      .filter((el) => !window.__seen.includes(el))
      .map((el) => el.textContent.trim().slice(0, 30)),
  }))
  const label = `${width}x${height} ${opened ? 'all open' : 'as loaded'}`
  report(!missed.length, `${label}: Tab reaches all ${reached} controls ${missed.slice(0, 3).join('; ')}`)
  report(!wrong.length, `${label}: in reading order, ringed, on screen and uncovered ${wrong.slice(0, 3).join('; ')}`)
  await close(page)
}
{
  const page = await load()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  report(await page.evaluate(() => !!document.activeElement.closest('main')), 'the skip link moves the keyboard into the page')

  await page.locator('#money .recharts-surface').first().scrollIntoViewIfNeeded()
  const bars = await page.locator('#money .recharts-surface').first().boundingBox()
  await page.mouse.move(bars.x + bars.width * 0.9, bars.y + bars.height * 0.6)
  const tooltips = () => page.locator('#money .recharts-tooltip-wrapper').evaluateAll((list) => list.filter((el) => getComputedStyle(el).visibility === 'visible' && el.textContent).length)
  const shown = await tooltips()
  await page.keyboard.press('Escape')
  report(shown > 0 && (await tooltips()) === 0, 'Escape dismisses the chart tooltip')
  await close(page)
}

// 6. Motion and forced colours.
{
  const page = await load()
  await page.locator('#event-results-2023-24 summary').click()
  const duration = await page.locator('#event-results-2023-24 .reveal').evaluate((el) => parseFloat(getComputedStyle(el).animationDuration))
  report(duration <= 0.001, `reduced motion: opening is instant (${duration}s)`)
  await page.emulateMedia({ forcedColors: 'active' })
  const [chosen, other] = await page.evaluate(() => ['2024-25', '2019-20'].map((y) => parseFloat(getComputedStyle(document.querySelector(`input[value="${y}"]`).closest('label')).borderTopWidth)))
  report(chosen > other, `forced colours: the chosen year still stands out (${chosen}px against ${other}px border)`)
  await close(page)
}

// 7. Charts: each is one named image. Its drawing is hidden, so Recharts' layers are not announced as
// unnamed groups, and a click on a column does not move keyboard focus into the chart.
{
  const page = await load()
  const cdp = await page.context().newCDPSession(page)
  const nodes = (await cdp.send('Accessibility.getFullAXTree')).nodes.filter((n) => !n.ignored)
  // Native <details> disclosures are exposed as unnamed groups; each has a named summary. Anything else is a layer.
  const unnamed = []
  for (const n of nodes.filter((n) => n.role?.value === 'group' && !(n.name?.value ?? '').trim())) {
    const { node } = await cdp.send('DOM.describeNode', { backendNodeId: n.backendDOMNodeId })
    if (node.nodeName !== 'DETAILS') unnamed.push(node.nodeName)
  }
  report(unnamed.length === 0, `no unnamed group other than a native disclosure (${unnamed.length} found)`)
  const charts = nodes.filter((n) => ['image', 'img'].includes(n.role?.value) && /chart by financial year/.test(n.name?.value ?? '')).length
  report(charts === 3, `each chart is one named image (${charts} of 3)`)
  await page.locator('#money rect[data-year="2022-23"]').first().click()
  const inChart = await page.evaluate(() => !!document.activeElement?.closest('#money figure'))
  report(!inChart, 'a click on a chart column leaves focus off the chart')
  await close(page)
}

// 8. The change table is a scrolling region, named and reachable by keyboard, only when it overflows.
for (const [width, height, standard] of [[1280, 800, 16], [390, 844, 16], [390, 844, 32]]) {
  const page = await load(width, height)
  if (standard !== 16) await (await page.context().newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard, fixed: Math.round((standard * 13) / 16) } })
  await page.waitForTimeout(300)
  const box = page.locator('table[aria-labelledby="changes-title"]').locator('xpath=..')
  const label = `${width}px, text ${(standard / 16) * 100}%`
  if (await box.evaluate((el) => el.scrollWidth > el.clientWidth)) {
    report((await box.getAttribute('role')) === 'region' && (await box.getAttribute('tabindex')) === '0', `${label}: the overflowing change table is a focusable region`)
    await box.focus()
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(300)
    report((await box.evaluate((el) => el.scrollLeft)) > 0, `${label}: arrow keys scroll it`)
  } else {
    report((await box.getAttribute('role')) === null, `${label}: a change table that fits is not a region`)
  }
  await close(page)
}

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
