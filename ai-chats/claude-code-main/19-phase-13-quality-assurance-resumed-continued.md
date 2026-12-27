# Claude Code main conversation: phase 13 quality assurance resumed (continued)

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 19. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 2073. Claude

*2026-12-26 17:31:48 IST · saved record 5575 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0652]`

`file_path`:

<!-- copy line=5575 part=0 field="input:file_path" bytes=128 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/shots/review/phone390-filings.png
```

<!-- copy line=5575 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 2074. Tool result

*2026-12-26 17:31:48 IST · saved record 5576*

Tool: **Read** · call `[TOOL CALL 0652]`

<!-- image line=5576 part=0.0 file=main-record-05576-0-0.png sha256=71e5a982bfaee1bd7f14e3b6c37b117973e3307ecf161ab6411d398a83607097 -->
![Screenshot seen by Claude, record 5576](../assets/screenshots/main-record-05576-0-0.png)

---

### 2075. Claude

*2026-12-26 17:31:48 IST · saved record 5577 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0653]`

`file_path`:

<!-- copy line=5577 part=0 field="input:file_path" bytes=131 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/shots/review/desktop1280-filings.png
```

<!-- copy line=5577 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 2076. Tool result

*2026-12-26 17:31:49 IST · saved record 5578*

Tool: **Read** · call `[TOOL CALL 0653]`

<!-- image line=5578 part=0.0 file=main-record-05578-0-0.png sha256=73c0b9a5ae779e664fde5274ea7d0b8668173d5c28b99cf064fe329230946dba -->
![Screenshot seen by Claude, record 5578](../assets/screenshots/main-record-05578-0-0.png)

---

### 2077. Claude

*2026-12-26 17:31:49 IST · saved record 5579 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0654]`

<!-- copy line=5579 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/shots/review/firefox-1280.png"
}
```

---

### 2078. Tool result

*2026-12-26 17:31:49 IST · saved record 5580*

Tool: **Read** · call `[TOOL CALL 0654]`

<!-- image line=5580 part=0.0 file=main-record-05580-0-0.png sha256=9c3fee09e341908ebac775c5482ef240b09a8edfa51c25a8e43cdd920db3ad81 -->
![Screenshot seen by Claude, record 5580](../assets/screenshots/main-record-05580-0-0.png)

---

### 2079. Automatic note (not typed by the user)

*2026-12-26 17:31:49 IST · saved record 5581*

<!-- copy line=5581 part=0 field="text" bytes=106 fenced=1 -->
```text
[Image: original 1280x4785, displayed at 689x2576. Multiply coordinates by 1.86 to map to original image.]
```

---

### 2080. Claude

*2026-12-26 17:31:49 IST · saved record 5582 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0655]`

<!-- copy line=5582 part=0 field="input-rest" bytes=142 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/shots/review/webkit-390.png"
}
```

---

### 2081. Tool result

*2026-12-26 17:31:50 IST · saved record 5589*

Tool: **Read** · call `[TOOL CALL 0655]`

<!-- image line=5589 part=0.0 file=main-record-05589-0-0.png sha256=65aac1ee79a90051e078c4cf99a17d6f8a73b3f198394ce4c4d434d3287e219e -->
![Screenshot seen by Claude, record 5589](../assets/screenshots/main-record-05589-0-0.png)

---

### 2082. Automatic note (not typed by the user)

*2026-12-26 17:31:50 IST · saved record 5590*

<!-- copy line=5590 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 390x5823, displayed at 173x2576. Multiply coordinates by 2.25 to map to original image.]
```

---

### 2083. Claude

*2026-12-26 17:31:55 IST · saved record 5601 · model claude-opus-5-6*

<!-- noreasoning line=5601 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2084. Claude

*2026-12-26 17:31:55 IST · saved record 5602 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5602 part=0 field="thinking" bytes=158 fenced=1 -->
```text
The screenshots look correct except at WebKit 390px, where the figures table breaks a loss across lines so it reads as a profit. I'm looking into that next.


```

---

### 2085. Claude

*2026-12-26 17:31:57 IST · saved record 5603 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0656]`

`command`:

<!-- copy line=5603 part=0 field="input:command" bytes=593 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -rn "2212\|−" src --include=*.ts --include=*.tsx | head -20; grep -rln "View as table" src; cat src/components/ui/Amount.tsx src/components/ui/KeepYears.tsx; f=$(grep -rl "Profit or loss" src/components | head -5); echo "$f"; grep -n "<td\|<th" $f; ls "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/xb"; cat "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/widths.mjs"
```

<!-- copy line=5603 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "Find how negative amounts are written and where they can wrap"
}
```

---

### 2086. Tool result

*2026-12-26 17:31:58 IST · saved record 5604*

Tool: **Bash** · call `[TOOL CALL 0656]`

<!-- copy line=5604 part=0.0 field="result" bytes=5410 fenced=1 -->
```text
src/components/chart/MarginLine.tsx:56:              <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
src/components/chart/YearBars.tsx:22:  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
src/components/chart/YearBars.tsx:27:const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')
src/lib/format.ts:8:  const sign = rupees < 0 ? '−' : ''
src/lib/format.ts:16:  return rupeesExact.format(rupees).replace('-', '−')
src/lib/format.ts:22:export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`
src/services/narrative/charts.ts:14:export const signedPercent = (ratio: number) => `${ratio < 0 ? '−' : ''}${percent(ratio)}`
src/components/chart/YearBars.tsx
src/components/story/Money.tsx
import { formatInrShort } from '../../lib/format'

/** A short rupee amount that keeps its unit beside it, and lets them part only when very large text leaves no room. */
export const Amount = ({ rupees }: { rupees: number }) => (
  <span className="inline-block whitespace-nowrap max-[14rem]:whitespace-normal">{formatInrShort(rupees).replace('\u00a0', ' ')}</span>
)
/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
export function KeepYears({ text }: { text: string }) {
  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
src/components/story/Charts.tsx
src/components/story/FiguresTable.tsx
src/components/story/FiguresTable.tsx:21:        <thead>
src/components/story/FiguresTable.tsx:24:              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
src/components/story/FiguresTable.tsx:34:              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
src/components/story/FiguresTable.tsx:35:              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
src/components/story/FiguresTable.tsx:36:              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
src/components/story/FiguresTable.tsx:37:              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? none : formatPercent(year.margin)}</td>
src/components/story/FiguresTable.tsx:38:              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? (
src/components/story/FiguresTable.tsx:46:              <td className="py-2">{statusWords[year.status]}</td>
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13:
arrow-debug.mjs
both.mjs
browsers
charts-at.mjs
crop.mjs
diff
dist-head
engines.mjs
filings-grid.mjs
final-run.sh
final-xb.sh
focus.mjs
geometry.mjs
groups-investigate.mjs
headline-check.mjs
layout.mjs
lh-read.mjs
lh.mjs
lh2.mjs
lighthouse
lines.mjs
longid.mjs
overflow-where.mjs
pixels.mjs
probe-edge.mjs
probe-newtab.mjs
probe-x.mjs
race.mjs
recordmap.mjs
region.mjs
review-shots.mjs
run-head.mjs
run-one.mjs
runs
serve.mjs
shots
splits.mjs
suite.mjs
tabnext.mjs
variants
variants.mjs
widths.mjs
xb
zoomwho.mjs

[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/xb:
check-figures.mjs
check-journeys.mjs
// Sideways scroll and console in Firefox and WebKit at every width, loaded and all open.
import { createRequire } from 'node:module'
const pw = createRequire('file:///[PROJECT FOLDER]/package.json')('playwright-core')
const here = import.meta.dirname
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4176, strictPort: true }, logLevel: 'silent' })
const go = async (name, type, path) => { const b = await type.launch({ executablePath: path }), out = []
  for (const [w, h] of [[320, 568], [360, 640], [390, 844], [430, 932], [768, 1024], [844, 390], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }), logs = []
    p.on('console', (m) => m.type() === 'error' && logs.push(m.text())); p.on('pageerror', (e) => logs.push(e.message))
    await p.goto('http://localhost:4176/'); await p.locator('#money .recharts-surface').nth(2).waitFor()
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth), a = await over()
    await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => (d.open = true)); document.querySelectorAll('button[aria-expanded="false"]').forEach((x) => x.click()) }); await p.waitForTimeout(300)
    out.push(`${w}:${a}/${await over()}${logs.length ? ' ' + logs.join() : ''}`)
    if (w === 390 || w === 1280) await p.locator('#money').screenshot({ path: `${here}/shots/review/${name}-${w}.png` })
    await p.close() }
  console.log(name, 'sideways loaded/open:', out.join('  ')); await b.close() }
await Promise.all([go('firefox', pw.firefox, `${here}/browsers/firefox-1589/firefox/firefox.exe`), go('webkit', pw.webkit, `${here}/browsers/webkit-2413/Playwright.exe`)])
await s.close(); process.exit(0)
```

---

### 2087. Claude

*2026-12-26 17:32:02 IST · saved record 5607 · model claude-opus-5-6*

<!-- noreasoning line=5607 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2088. Claude

*2026-12-26 17:32:02 IST · saved record 5608 · model claude-opus-5-6*

<!-- copy line=5608 part=0 field="text" bytes=104 fenced=0 -->
I'll measure every minus sign in all three engines, to find each place where a line can break after one.

---

### 2089. Claude

*2026-12-26 17:32:10 IST · saved record 5609 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0657]`

`command`:

<!-- copy line=5609 part=0 field="input:command" bytes=2503 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && cat > minus.mjs <<'EOF'
import { createRequire } from 'node:module'
const pw = createRequire('file:///[PROJECT FOLDER]/package.json')('playwright-core')
const here = import.meta.dirname
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4177, strictPort: true }, logLevel: 'silent' })
const go = async (name, type, opt) => { const b = await type.launch(opt)
  const p = await b.newPage()
  for (const w of [320, 340, 360, 375, 390, 412, 430, 480, 600, 768, 1024, 1280]) {
    await p.setViewportSize({ width: w, height: 800 })
    await p.goto('http://localhost:4177/?w=' + w + '#y2019-20'); await p.locator('#money .recharts-surface').nth(2).waitFor()
    await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => (d.open = true)); document.querySelectorAll('button[aria-expanded="false"]').forEach((x) => x.click()) }); await p.waitForTimeout(300)
    const r = await p.evaluate(() => { let seen = 0; const bad = [], over = document.documentElement.scrollWidth - innerWidth, t = document.createTreeWalker(document.body, 4), rect = (n, i) => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect() }
      while (t.nextNode()) { const n = t.currentNode; if (n.parentElement.closest('svg,.sr-only,script,style')) continue
        for (let i = n.data.indexOf('−'); i >= 0; i = n.data.indexOf('−', i + 1)) { if (i + 1 >= n.data.length) continue; const a = rect(n, i), z = rect(n, i + 1); if (!a.width) continue; seen++; if (z.top > a.top + 3) bad.push(n.parentElement.tagName + ':' + n.data.slice(Math.max(0, i - 20), i + 14)) } }
      const tb = [...document.querySelectorAll('#money table')].map((x) => Math.round(x.getBoundingClientRect().width) + '/' + x.parentElement.clientWidth); return { seen, over, bad, tb: tb.join(' ') } })
    console.log(name, w, JSON.stringify(r)) }
  await b.close() }
await Promise.all([go('edge', pw.chromium, { channel: 'msedge' }), go('firefox', pw.firefox, { executablePath: `${here}/browsers/firefox-1589/firefox/firefox.exe` }), go('webkit', pw.webkit, { executablePath: `${here}/browsers/webkit-2413/Playwright.exe` })])
await s.close(); process.exit(0)
EOF
timeout 110 node minus.mjs | sort; sed -n 10,60p "[PROJECT FOLDER]/src/components/story/FiguresTable.tsx"
```

<!-- copy line=5609 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "description": "Look for minus signs separated from their amounts in three engines"
}
```

---

### 2090. Tool result

*2026-12-26 17:32:48 IST · saved record 5616*

Tool: **Bash** · call `[TOOL CALL 0657]`

<!-- copy line=5616 part=0.0 field="result" bytes=7201 fenced=1 -->
```text
edge 1024 {"seen":25,"over":0,"bad":[],"tb":"960/960 960/960"}
edge 1280 {"seen":25,"over":0,"bad":[],"tb":"960/960 960/960"}
edge 320 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"288/288 429/288"}
edge 340 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"308/308 429/308"}
edge 360 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"328/328 429/328"}
edge 375 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"343/343 429/343"}
edge 390 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"358/358 429/358"}
edge 412 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"380/380 429/380"}
edge 430 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"398/398 429/398"}
edge 480 {"seen":25,"over":0,"bad":[],"tb":"448/448 448/448"}
edge 600 {"seen":25,"over":0,"bad":[],"tb":"568/568 568/568"}
edge 768 {"seen":25,"over":0,"bad":[],"tb":"720/720 720/720"}
firefox 1024 {"seen":25,"over":0,"bad":[],"tb":"960/960 960/960"}
firefox 1280 {"seen":25,"over":0,"bad":[],"tb":"960/960 960/960"}
firefox 320 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"288/288 429/288"}
firefox 340 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"308/308 429/308"}
firefox 360 {"seen":25,"over":0,"bad":["P:1,98,30,000, profit −₹22,60,000","TD:−₹22.6 lakh","P: ₹18,40,000, profit −₹3,10,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000"],"tb":"328/328 429/328"}
firefox 375 {"seen":25,"over":0,"bad":["P:1,98,30,000, profit −₹22,60,000","TD:−₹22.6 lakh","P: ₹18,40,000, profit −₹3,10,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000"],"tb":"343/343 429/343"}
firefox 390 {"seen":25,"over":0,"bad":["P:1,98,30,000, profit −₹22,60,000","TD:−₹22.6 lakh","P: ₹18,40,000, profit −₹3,10,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000"],"tb":"358/358 429/358"}
firefox 412 {"seen":25,"over":0,"bad":["P:1,98,30,000, profit −₹22,60,000","TD:−₹22.6 lakh","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P: ₹18,40,000, profit −₹3,10,000","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000"],"tb":"380/380 429/380"}
firefox 430 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh","P: ₹18,40,000, profit −₹3,10,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000","P:1,98,30,000, profit −₹22,60,000"],"tb":"398/398 429/398"}
firefox 480 {"seen":25,"over":0,"bad":[],"tb":"448/448 448/448"}
firefox 600 {"seen":25,"over":0,"bad":[],"tb":"568/568 568/568"}
firefox 768 {"seen":25,"over":0,"bad":[],"tb":"720/720 720/720"}
webkit 1024 {"seen":25,"over":0,"bad":[],"tb":"960/960 960/960"}
webkit 1280 {"seen":25,"over":0,"bad":[],"tb":"960/960 960/960"}
webkit 320 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"288/288 429/288"}
webkit 340 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"308/308 429/308"}
webkit 360 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"328/328 429/328"}
webkit 375 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"343/343 429/343"}
webkit 390 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"358/358 429/358"}
webkit 412 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"380/380 429/380"}
webkit 430 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"398/398 429/398"}
webkit 480 {"seen":25,"over":0,"bad":["TD:−₹22.6 lakh"],"tb":"448/448 448/448"}
webkit 600 {"seen":25,"over":0,"bad":[],"tb":"568/568 568/568"}
webkit 768 {"seen":25,"over":0,"bad":[],"tb":"720/720 720/720"}
    <span className="sr-only">No figure</span>
  </>
)
const money = (value: number | null) => (value === null ? none : formatInrShort(value))

export function FiguresTable() {
  return (
    // `relative` keeps the screen-reader-only text inside the scroller; without it, that text widens the page.
    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
      <table className="t-small w-full border-collapse">
        <caption className="sr-only">Revenue, profit or loss and margin by financial year</caption>
        <thead>
          <tr className="border-b border-line-input text-muted">
            {['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note'].map((heading, i) => (
              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        {/* Taller rows on touch screens, so each filing link has 44px of its own. */}
        <tbody className="pointer-coarse:[&_td]:py-3 pointer-coarse:[&_th]:py-3">
          {story.years.map((year) => (
            <tr key={year.year} className="border-b border-line align-top">
              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? none : formatPercent(year.margin)}</td>
              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? (
                  <a href={`#filing-${year.filing}`} className="hit-area">
                    <span className="sr-only">Filing </span>
                    {year.filing}
                  </a>
                ) : (
                  none
                )}</td>
              <td className="py-2">{statusWords[year.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2091. Claude

*2026-12-26 17:32:52 IST · saved record 5619 · model claude-opus-5-6*

<!-- noreasoning line=5619 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2092. Claude

*2026-12-26 17:32:52 IST · saved record 5620 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5620 part=0 field="thinking" bytes=190 fenced=1 -->
```text
The minus sign splits from the amount on phone widths in WebKit, Edge and Firefox alike, so the ₹22.6 lakh loss and the "profit −₹22,60,000" lines break wrongly. I'm fixing both now.


```

---

### 2093. Claude

*2026-12-26 17:32:53 IST · saved record 5621 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0658]`

`command`:

<!-- copy line=5621 part=0 field="input:command" bytes=475 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -rnE "In rupees|formatInr\b|formatInrExact|formatRupees|, profit" src --include=*.ts --include=*.tsx | head -20; grep -n "In rupees" -B12 -A6 src/components/ui/SourceRef.tsx; grep -rn "KeepYears" src --include=*.tsx | wc -l; cat "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/[SESSION ID REDACTED]/[SESSION ID REDACTED]/tasks/b57bg9bro.output"; netstat -ano | grep LISTENING | grep ":4173"; sed -n 1,60p scripts/qa/check-responsive.mjs
```

<!-- copy line=5621 part=0 field="input-rest" bytes=100 fenced=1 -->
```json
{
 "description": "Find where rupee sentences are drawn, and how the responsive check is laid out"
}
```

---

### 2094. Tool result

*2026-12-26 17:32:54 IST · saved record 5622*

Tool: **Bash** · call `[TOOL CALL 0658]`

<!-- copy line=5622 part=0.0 field="result" bytes=6623 fenced=1 -->
```text
src/components/story/Charts.tsx:2:import { formatInrExact } from '../../lib/format'
src/components/story/Charts.tsx:14:    if (value !== null) lines.push(formatInrExact(value))
src/components/story/Charts.tsx:17:    lines.push(`${formatInrExact(year.profit)} of ${formatInrExact(year.revenue)}`)
src/components/story/Charts.tsx:25:const [revenue, profit, margin] = [data('revenue'), data('profit'), data('margin')]
src/components/story/FiguresTable.tsx:20:        <caption className="sr-only">Revenue, profit or loss and margin by financial year</caption>
src/components/story/Money.tsx:85:          View as table<span className="sr-only">: revenue, profit and margin by year</span>
src/components/story/Opening.tsx:47:  const { revenue, profit, filing, year } = latest ?? { revenue: null, profit: null, filing: null, year: '' }
src/components/story/YearPanel.tsx:3:import { formatInrExact, formatPercent } from '../../lib/format'
src/components/story/YearPanel.tsx:11:  const { revenue, profit, filing, status, original } = year
src/components/story/YearPanel.tsx:33:            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
src/components/story/YearPanel.tsx:41:            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
src/components/story/YearPanel.tsx:61:            First filed: revenue {formatInrExact(original.revenue)}, profit {formatInrExact(original.profit)}. Revised: revenue {formatInrExact(revenue)}, profit{' '}
src/components/story/YearPanel.tsx:62:            {formatInrExact(profit)}.
src/components/ui/SourceRef.tsx:43:            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
src/data/filings.ts:6:import { formatDate, formatInrExact } from '../lib/format'
src/data/filings.ts:63:  return `Revenue ${formatInrExact(filing.revenueInr)}, profit ${formatInrExact(filing.profitInr)}`
src/lib/format.ts:15:export function formatInrExact(rupees: number): string {
src/preview/DesignSystem.tsx:10:import { formatInrExact, formatInrShort } from '../lib/format'
src/preview/DesignSystem.tsx:47:  const money = unit === 'Short' ? formatInrShort : formatInrExact
src/services/financial/metrics.ts:16:export function profitMargin(revenue: number | null, profit: number | null): Margin {
31-        {/* Together, so large text never leaves the arrow on a line by itself. */}
32-        <span className="flex items-center gap-x-1.5">
33-          {showDate && <span>filed {first.filedLabel}</span>}
34-          <ChevronDown aria-hidden="true" className={cx('size-3.5 shrink-0', open && 'rotate-180')} strokeWidth={1.6} />
35-        </span>
36-      </button>
37-      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left wrap-break-word">
38-        {repeated && <p className="t-caption">{repeated}</p>}
39-        {rows.map((row) => (
40-          <div key={row.index}>
41-            <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
42-            <RawFields record={row.raw} />
43:            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
44-          </div>
45-        ))}
46-        <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
47-          Show in all filings<span className="sr-only">: {id}</span>
48-        </a>
49-      </div>
40
  TCP    [::1]:4173             [::]:0                 LISTENING       2528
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
  await page.locator('#money .recharts-surface').nth(2).waitFor()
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
```

---

### 2095. Claude

*2026-12-26 17:32:59 IST · saved record 5631 · model claude-opus-5-6*

<!-- noreasoning line=5631 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2096. Claude

*2026-12-26 17:33:06 IST · saved record 5632 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0659]`

`command`:

<!-- copy line=5632 part=0 field="input:command" bytes=1192 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && python - <<'EOF'
import io
def sub(p,pairs):
    t=io.open(p,encoding='utf-8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
    for a,b in pairs:
        assert t.count(a)==1,(p,a,t.count(a)); t=t.replace(a,b)
    io.open(p,'w',encoding='utf-8',newline='').write(t.replace('\n','\r\n') if crlf else t)
sub('src/components/ui/KeepYears.tsx',[
 ('/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */','/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen, and an amount from\n   parting from its minus sign, which would make a loss read as a profit. */'),
 (r'/(\d{4}-\d{2})/', r'/(\d{4}-\d{2}|−₹?\d[\d,.]*)/')])
sub('src/components/ui/SourceRef.tsx',[('In rupees (calculated): {inRupees(row)}</p>','In rupees (calculated): <KeepYears text={inRupees(row) ?? \'\'} /></p>')])
sub('src/components/story/FiguresTable.tsx',[('text-right text-ink">{money(year.profit)}','text-right whitespace-nowrap text-ink">{money(year.profit)}')])
EOF
grep -n "import" src/components/ui/SourceRef.tsx; grep -rn "inRupees" src | grep -v "ui/SourceRef"; sed -n 95,230p scripts/qa/check-responsive.mjs
```

<!-- copy line=5632 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Keep minus signs with their amounts, and find the check's main loop"
}
```

---

### 2097. Tool result

*2026-12-26 17:33:07 IST · saved record 5633*

Tool: **Bash** · call `[TOOL CALL 0659]`

<!-- copy line=5633 part=0.0 field="result" bytes=5095 fenced=1 -->
```text
1:import { ChevronDown, FileText } from 'lucide-react'
2:import { useId, useState } from 'react'
3:import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
4:import { cx } from '../../lib/cx'
5:import { RawFields } from './RawFields'
src/data/filings.ts:60:export function inRupees({ index }: FilingRow): string | null {
    }
    return { small: small.slice(0, 4), covered: covered.slice(0, 4) }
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
```

---

### 2098. Claude

*2026-12-26 17:33:12 IST · saved record 5636 · model claude-opus-5-6*

<!-- noreasoning line=5636 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2099. Claude

*2026-12-26 17:33:22 IST · saved record 5637 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0660]`

`command`:

<!-- copy line=5637 part=0 field="input:command" bytes=3484 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && python - <<'EOF'
import io
def sub(p,pairs):
    t=io.open(p,encoding='utf-8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
    for a,b in pairs:
        assert t.count(a)==1,(p,a,t.count(a)); t=t.replace(a,b)
    io.open(p,'w',encoding='utf-8',newline='').write(t.replace('\n','\r\n') if crlf else t)
sub('src/components/ui/SourceRef.tsx',[("import { RawFields }","import { KeepYears } from './KeepYears'\nimport { RawFields }")])
sub('scripts/qa/check-responsive.mjs',[
("const sizes = [\n","""/* A minus sign left at the end of a line, away from its amount: the loss would read as a profit. */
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
"""),
("  if (width < 1024) {\n    const { small","""  const { signs, stray } = await strayMinus(page)
  report(signs > 0 && !stray.length, `${label}: all ${signs} minus signs stay with their amounts ${stray.slice(0, 3).join('; ')}`)
  if (width < 1024) {
    const { small"""),
("  report(!cut.length, `${width}px at 200% text: no text cut off or spilling ${cut.join('; ')}`)\n","""  report(!cut.length, `${width}px at 200% text: no text cut off or spilling ${cut.join('; ')}`)
  const { signs, stray } = await strayMinus(page)
  report(signs > 0 && !stray.length, `${width}px at 200% text: all ${signs} minus signs stay with their amounts ${stray.slice(0, 3).join('; ')}`)
"""),
])
EOF
npm run typecheck 2>&1 | grep error; npm run lint 2>&1 | grep -E "error|warn"; npm run build 2>&1 | grep -E "error|✓ built"
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13"; sed -i 's/#y2019-20/\&year=2019-20/' minus.mjs
cat > minus200.mjs <<'EOF'
import { createRequire } from 'node:module'
const pw = createRequire('file:///[PROJECT FOLDER]/package.json')('playwright-core')
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4178, strictPort: true }, logLevel: 'silent' })
const b = await pw.chromium.launch({ channel: 'msedge' })
for (const w of [320, 390]) { const p = await b.newPage({ viewport: { width: w, height: 700 } }); await p.goto('http://localhost:4178/?year=2019-20'); await p.locator('#money .recharts-surface').nth(2).waitFor()
 await (await p.context().newCDPSession(p)).send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } }); await p.waitForTimeout(400)
 console.log(w, await p.locator('#money [data-panel]').innerText()); await p.locator('#money [data-panel]').screenshot({ path: `${import.meta.dirname}/shots/minus200-${w}.png` }) }
await b.close(); await s.close(); process.exit(0)
EOF
timeout 110 node minus.mjs | sort | cut -c1-200; timeout 60 node minus200.mjs
```

<!-- copy line=5637 part=0 field="input-rest" bytes=98 fenced=1 -->
```json
{
 "description": "Add the new check, rebuild and measure all engines again",
 "timeout": 240000
}
```

---

### 2100. Tool result

*2026-12-26 17:34:36 IST · saved record 5644*

Tool: **Bash** · call `[TOOL CALL 0660]`

<!-- copy line=5644 part=0.0 field="result" bytes=2772 fenced=1 -->
```text
[32m✓ built in 1.87s[39m
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

page.goto: NS_ERROR_CONNECTION_REFUSED
Call log:
[2m  - navigating to "http://localhost:4177/?w=480&year=2019-20", waiting until "load"[22m

    at go ([PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p13\minus.mjs:11:13)
    at async file:///[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/minus.mjs:19:1 {
  log: [
    '  - navigating to "http://localhost:4177/?w=480&year=2019-20", waiting until "load"'
  ],
  name: 'Error'
}

Node.js v24.19.0
edge 1024 {"seen":29,"over":0,"bad":[],"tb":"960/960 960/960"}
edge 1280 {"seen":29,"over":0,"bad":[],"tb":"960/960 960/960"}
edge 320 {"seen":29,"over":0,"bad":[],"tb":"288/288 430/288"}
edge 340 {"seen":29,"over":0,"bad":[],"tb":"308/308 430/308"}
edge 360 {"seen":29,"over":0,"bad":[],"tb":"328/328 430/328"}
edge 375 {"seen":29,"over":0,"bad":[],"tb":"343/343 430/343"}
edge 390 {"seen":29,"over":0,"bad":[],"tb":"358/358 430/358"}
edge 412 {"seen":29,"over":0,"bad":[],"tb":"380/380 430/380"}
edge 430 {"seen":29,"over":0,"bad":[],"tb":"398/398 430/398"}
edge 480 {"seen":29,"over":0,"bad":[],"tb":"448/448 448/448"}
edge 600 {"seen":29,"over":0,"bad":[],"tb":"568/568 568/568"}
edge 768 {"seen":29,"over":0,"bad":[],"tb":"720/720 720/720"}
firefox 320 {"seen":29,"over":0,"bad":[],"tb":"288/288 430/288"}
firefox 340 {"seen":29,"over":0,"bad":[],"tb":"308/308 430/308"}
firefox 360 {"seen":29,"over":0,"bad":[],"tb":"328/328 430/328"}
firefox 375 {"seen":29,"over":0,"bad":[],"tb":"343/343 430/343"}
firefox 390 {"seen":29,"over":0,"bad":[],"tb":"358/358 430/358"}
firefox 412 {"seen":29,"over":0,"bad":[],"tb":"380/380 430/380"}
firefox 430 {"seen":29,"over":0,"bad":[],"tb":"398/398 430/398"}
webkit 320 {"seen":29,"over":0,"bad":[],"tb":"288/288 430/288"}
webkit 340 {"seen":29,"over":0,"bad":[],"tb":"308/308 430/308"}
webkit 360 {"seen":29,"over":0,"bad":[],"tb":"328/328 430/328"}
webkit 375 {"seen":29,"over":0,"bad":[],"tb":"343/343 430/343"}
320 2019-20

Year ending March 2020

Revenue
₹1.98 crore
₹1,98,30,000
Filed as 198.3 lakhs
Loss
₹22.6 lakh
−₹22,60,000
Filed as -22.6 lakhs
Profit margin (calculated)
−11.4%

The company made a loss. Revenue fell 7.6% on the year before.

Source filing
S1129
filed 12 Jan 2021
3 events this year
: 2019-20
390 2019-20

Year ending March 2020

Revenue
₹1.98 crore
₹1,98,30,000
Filed as 198.3 lakhs
Loss
₹22.6 lakh
−₹22,60,000
Filed as -22.6 lakhs
Profit margin (calculated)
−11.4%

The company made a loss. Revenue fell 7.6% on the year before.

Source filing
S1129
filed 12 Jan 2021
3 events this year
: 2019-20
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2101. Claude

*2026-12-26 17:34:42 IST · saved record 5649 · model claude-opus-5-6*

<!-- noreasoning line=5649 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2102. Claude

*2026-12-26 17:34:42 IST · saved record 5650 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5650 part=0 field="thinking" bytes=211 fenced=1 -->
```text
The split is gone in every engine and width measured, but Firefox and WebKit stopped before the widest sizes. I'm finishing those two in parallel, then running the full suite with two browser checks at a time.


```

---

### 2103. Claude

*2026-12-26 17:34:50 IST · saved record 5651 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0661]`

`command`:

<!-- copy line=5651 part=0 field="input:command" bytes=2681 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13"
cat "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/[SESSION ID REDACTED]/[SESSION ID REDACTED]/tasks/b57bg9bro.output"; netstat -ano | grep LISTENING | grep -E ":41[789][0-9]"
sed -e 's/\[320, 340, 360, 375, 390, 412, 430, 480, 600, 768, 1024, 1280\]/WIDTHS/' -e "s/^const here/const WIDTHS = process.env.WIDTHS.split(',').map(Number)\nconst here/" -e "s/4177/' + process.env.PORT + '/g" -e "s/port: ' + process.env.PORT + '/port: Number(process.env.PORT)/" -e "s/go('edge'[^)]*), //" minus.mjs > minus2.mjs
PORT=4183 WIDTHS=480,768 timeout 80 node minus2.mjs & PORT=4184 WIDTHS=1024,1280 timeout 80 node minus2.mjs & wait
cat > suite2.mjs <<'EOF'
// Like suite.mjs, but independent parts side by side. Browser checks at most two at once.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
const project = '[PROJECT FOLDER]', out = new URL(`./runs/${process.argv[2]}/`, import.meta.url)
mkdirSync(out, { recursive: true }); process.chdir(project)
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const run = ([name, command]) => new Promise((done) => { let text = ''; const t = Date.now(); const child = spawn(command, { shell: true, cwd: project, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } })
  child.stdout.on('data', (d) => (text += d)); child.stderr.on('data', (d) => (text += d))
  child.on('close', (code) => { writeFileSync(new URL(`${name}.log`, out), text); const l = text.split('\n'), ok = l.filter((x) => /^ok\s/.test(x)).length, bad = l.filter((x) => /^FAIL\s/.test(x)); console.log(`${name}: exit ${code}, ${ok} ok, ${bad.length} fail, ${Math.round((Date.now() - t) / 1000)}s`); bad.slice(0, 8).forEach((x) => console.log('    ' + x.slice(0, 200))); done() }) })
const pool = async (jobs, n) => { const q = [...jobs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await run(q.shift()) })) }
const qa = (n) => [`check-${n}`, `node scripts/qa/check-${n}.mjs`]
await run(['build', 'npm run build'])
await pool([['coverage', `npx vitest run --coverage --coverage.reportsDirectory="${new URL('coverage', out).pathname.slice(1)}"`], ['typecheck', 'npm run typecheck'], ['lint', 'npm run lint'], ['audit-data', 'python scripts/audit/verify.py'], ['audit-deps', 'npm audit']], 3)
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
await pool([qa('journeys'), qa('responsive'), qa('accessibility'), qa('story'), qa('figures'), qa('preview')], 2)
await server.close(); process.exit(0)
EOF
```

<!-- copy line=5651 part=0 field="input-rest" bytes=100 fenced=1 -->
```json
{
 "description": "Finish the wide sizes in Firefox and WebKit, and prepare a faster suite runner"
}
```

---

### 2104. Tool result

*2026-12-26 17:35:04 IST · saved record 5652*

Tool: **Bash** · call `[TOOL CALL 0661]`

<!-- copy line=5652 part=0.0 field="result" bytes=635 fenced=1 -->
```text
  TCP    [::1]:4173             [::]:0                 LISTENING       2528
webkit 1024 {"seen":29,"over":0,"bad":[],"tb":"960/960 960/960"}
webkit 480 {"seen":29,"over":0,"bad":[],"tb":"448/448 448/448"}
webkit 1280 {"seen":29,"over":0,"bad":[],"tb":"960/960 960/960"}
webkit 768 {"seen":29,"over":0,"bad":[],"tb":"720/720 720/720"}
firefox 1024 {"seen":29,"over":0,"bad":[],"tb":"960/960 960/960"}
firefox 480 {"seen":29,"over":0,"bad":[],"tb":"448/448 448/448"}
firefox 1280 {"seen":29,"over":0,"bad":[],"tb":"960/960 960/960"}
firefox 768 {"seen":29,"over":0,"bad":[],"tb":"720/720 720/720"}
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2105. Claude

*2026-12-26 17:35:08 IST · saved record 5661 · model claude-opus-5-6*

<!-- noreasoning line=5661 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2106. Claude

*2026-12-26 17:35:08 IST · saved record 5662 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5662 part=0 field="thinking" bytes=155 fenced=1 -->
```text
Nothing splits at any of the 12 widths across the three engines. I'm updating the docs now and will check their numbers against the final comparison run.


```

---

### 2107. Claude

*2026-12-26 17:35:37 IST · saved record 5663 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0662]`

`command`:

<!-- copy line=5663 part=0 field="input:command" bytes=10686 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && python - <<'EOF'
import io
def sub(p,pairs):
    t=io.open(p,encoding='utf-8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
    for a,b in pairs:
        assert t.count(a)==1,(p,a[:60],t.count(a)); t=t.replace(a,b)
    io.open(p,'w',encoding='utf-8',newline='').write(t.replace('\n','\r\n') if crlf else t)

sub('PROJECT_PROGRESS.md',[
("| 13-15 | Titles not yet provided | Not started |","""| 13 | Quality assurance, usability and regression testing | Delivered; awaiting approval, not committed |
| 14-15 | Titles not yet provided | Not started; Phase 14 on hold |"""),
("## Phase 12 output\n","""## Phase 13 output

No new features, no redesign, no new dependencies. The data file, the calculations and the classifications are unchanged.

Fixed
- A loss could be split from its minus sign at the end of a line, so it read as a profit: the 2019-20 loss in the figures table, at every phone width
- Ctrl, Shift or middle click on an in-page link also changed the current tab, or opened the wrong year in the new one
- A link to an unknown filing left a wrong or stale message when the list was filtered
- A very long filing address or ID widened the page; a filing ID with a space or accent would not have opened from its own link (no ID in this file is affected)
- With 150 to 200% browser text on a phone, the page scrolled sideways by up to 140px and some text collided
- Years such as 2020-21 could break at the hyphen across two lines
- The missing year had no chart tooltip
- Unnamed drawing layers inside the charts were exposed to assistive technology, and clicking a chart moved focus into it
- The change table could not be scrolled by keyboard when large text made it overflow
- check-story.mjs could read a value before the page had updated (fault in the test)

Added
- scripts/qa/check-figures.mjs: compares every figure on the page and the height of every bar with figures worked out separately from the raw file
- tests/unit/links.test.ts, and new assertions in the journey, responsive and accessibility checks
- src/components/ui/Amount.tsx, src/lib/links.ts

First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md

## Phase 12 output
"""),
("- Phase 12 manual checks: real phone,","- Lighthouse mobile performance is 75 to 84, below the target of 90 (criterion U5); largest paint is mostly above 2.5s (U6). The committed Phase 12 build scores the same, so this is not new. Reducing the script loaded at the start is the likely remedy and is not done.\n- `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.\n- Phase 12 manual checks: real phone,"),
("## Testing results\n","""## Testing results

Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements and lines, 87% branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (production build), preview 37 (development server). Before the fixes one check failed (story, 76 of 77, the test fault above). The new assertions fail on the Phase 12 build. Lighthouse: accessibility 100, best practices 100, performance 100 on desktop and 75 to 84 on mobile. Real phone check: Not yet done. Windows Narrator check: Not yet done.
"""),
])

sub('docs/RESPONSIVE_AND_ACCESSIBILITY.md',[
("Phase 12, 25 December 2026. Target","Phase 12, 25 December 2026; updated in Phase 13, 26 December 2026. Target"),
("| Figures table | Scrolls sideways inside its own region below about 460px. The page itself never does |","| Figures table | Scrolls sideways inside its own region below about 460px. The page itself never does |\n| Change table | Scrolls inside its own region only when very large text makes it too wide |"),
("## 4. Keyboard\n","""### Fixed in Phase 13

| Problem found | Fix |
|---|---|
| A minus sign could end one line and its amount start the next, so a loss read as a profit. In the figures table this happened at every phone width | The sign and the amount stay together |
| Years could break at the hyphen (“2020-” / “21”) | Years stay whole. Exception: the headline and record map at 320px with 200% text |
| At 200% browser text, phones scrolled sideways by up to 140px and some text collided (1.4.4) | Text wraps; nothing scrolls sideways at 320 or 390px |
| The change table could not be scrolled by keyboard when it overflowed | It becomes a named, focusable region, only while it overflows |
| Drawing layers inside the charts were exposed as unnamed groups | Hidden from assistive technology; see section 5 |
| Clicking a chart moved focus into the drawing, away from the year buttons | Focus stays where it was |
| The missing year had no tooltip | It says there are no accounts |
| Very long filing IDs in links and messages could widen the page | They wrap |

## 4. Keyboard
"""),
("- A sentence above each chart states what it shows.","- The drawing itself is hidden from assistive technology. Phase 12 counted 39 unnamed groups in Edge’s accessibility tree. The Phase 13 count, made with everything open, was 55 on the Phase 12 build and is now 0. Another 28 are the page’s fold-out sections, which the browser reports as groups by itself; each has a named control. The three chart images, their sentences, values and tables are unchanged.\n- A sentence above each chart states what it shows."),
("Run on the production build in headless Microsoft Edge, 25 December 2026.","Run on the production build in headless Microsoft Edge, 26 December 2026."),
("| 85 of 85 |","| 105 of 105 |"),
("| 45 of 45; axe","| 52 of 52; axe"),
("| 132 of 132 |","| 151 of 151 |"),
("| Page | `node scripts/qa/check-story.mjs` | 77 of 77 |","| Page | `node scripts/qa/check-story.mjs` | 77 of 77 |\n| Figures | `node scripts/qa/check-figures.mjs` | 73 of 73 |"),
("| 156 of 156 |","| 158 of 158 |"),
("The first two need `npm run build`","All but the last two need `npm run build`"),
("wider text spacing; and very long values.","wider text spacing; 200% browser text at 320 and 390px; and very long values."),
("The two new checks were also run against the Phase 11 build,","### Other engines\n\nPlaywright’s test builds of Firefox and WebKit, on Windows. WebKit here is the engine behind Safari, not Safari itself.\n\n- No sideways scroll and no console errors at 10 sizes from 320 to 1920px, loaded and with everything open.\n- The figures and journey checks were run on a build made shortly before the last wrapping fixes. The mismatches left were traced to the test tools (how a browser reports a bar’s outline or hidden text, a Playwright warning, and a WebKit window with no tabs), not to the page.\n\n### Lighthouse 13.9.1\n\n| | Desktop | Mobile |\n|---|---|---|\n| Accessibility | 100 | 100 |\n| Best practices | 100 | 100 |\n| Performance | 100 | 75 to 84 over four runs |\n| Largest paint | 0.6s | 2.2 to 3.2s |\n| Layout shift | 0 | 0.001 |\n\nMobile performance misses the project’s targets (90, and 2.5s). The Phase 12 build scored 76 to 86, so this is not new. The SEO score is 58 because the page is deliberately `noindex`.\n\n### Can the checks fail?\n\nThe Phase 13 assertions were run against the Phase 12 build and failed there, as they should. The two Phase 12 checks were also run against the Phase 11 build,"),
("- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours.","- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each in Firefox and WebKit."),
(" The tree also held 39 unnamed groups, drawing layers inside the charts: Tab does not reach them, and whether Narrator reads them is not known."," The 39 unnamed chart groups it held in Phase 12 are gone (section 5)."),
("- Edge only: no Firefox or Safari. Touch,","- No real Safari, on macOS or iOS. Touch,"),
("- No Lighthouse run.\n","- Lighthouse ran on the development machine with a simulated phone, not a real one.\n"),
])

sub('docs/TECHNICAL_ARCHITECTURE.md',[
("| Unit (156) |","| Unit (158) |"),
("88% lines, 88% branches |","86% lines, 87% branches |"),
("| Browser: journeys |","| Browser: figures | every figure shown for every year, the tables, the tooltips and the height of every bar, against figures worked out separately from the raw file | build, `npm run preview`, then `node scripts/qa/check-figures.mjs` |\n| Browser: journeys |"),
("direct links, missing sources,","direct links, links opened in a new tab or window, missing sources,"),
("zoom sizes, text spacing, long values,","zoom sizes, text spacing, 200% text, long values, minus signs kept with their amounts,"),
("| axe, contrast, structure,","| axe, contrast, structure, unnamed groups,"),
("Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.","Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing."),
("No load-time or Lighthouse measurement has been made, and none on a real phone.","Lighthouse (Phase 13): performance 100 on desktop, 75 to 84 on a simulated phone, below the target of 90. Nothing was measured on a real phone."),
])
sub('docs/ACCEPTANCE_CRITERIA.md',[
("| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse not run |","| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance 75 to 84: **not met** |"),
("| U6 | Not measured | Layout shift was 0.003 or less in headless Edge; no Lighthouse run |","| U6 | Partly | Lighthouse mobile: CLS 0.001, met. LCP 2.2 to 3.2s over four runs, mostly over the limit: **not met** |"),
])
sub('docs/INTERACTION_SPECIFICATION.md',[
("An unknown filing gets a message above the filing list.","An unknown filing gets a message above the filing list, which then shows all types; changing the filter clears the message.\n\nCtrl, Shift, Alt, Cmd and middle clicks on in-page links are left to the browser. The current tab does not change."),
])
EOF
grep -n "no accounts\|filterNull" src/components/story/Charts.tsx src/components/chart/*.tsx | head; sed -n 8,22p src/components/story/Charts.tsx; grep -n "auxclick" -B6 -A22 src/lib/useArrivals.ts | head -60; git diff --stat | tail -3
```

<!-- copy line=5663 part=0 field="input-rest" bytes=63 fenced=1 -->
```json
{
 "description": "Update the project documents for Phase 13"
}
```

---

### 2108. Tool result

*2026-12-26 17:36:20 IST · saved record 5670*

Tool: **Bash** · call `[TOOL CALL 0662]`

<!-- copy line=5670 part=0.0 field="result" bytes=1934 fenced=1 -->
```text
src/components/chart/MarginLine.tsx:65:                  filterNull={false}
src/components/chart/YearBars.tsx:141:          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
src/components/chart/YearBars.tsx:180:                filterNull={false}
/** Exact rupees, the number as filed, and the filing: what a tooltip needs to be traceable. */
function detail(year: YearView, measure: 'revenue' | 'profit' | 'margin'): string[] {
  if (!year.filing) return []
  const lines: string[] = []
  if (measure !== 'margin') {
    const value = year[measure]
    if (value !== null) lines.push(formatInrExact(value))
    if (year.asFiled) lines.push(`Filed as ${String(year.asFiled[measure])} ${year.asFiled.unit}`)
  } else if (year.revenue !== null && year.profit !== null) {
    lines.push(`${formatInrExact(year.profit)} of ${formatInrExact(year.revenue)}`)
  }
  lines.push(`Filing ${year.filing}${year.status === 'revised' ? ', revised' : ''}`)
  return lines
}

66-      returnedTo = null
67-    }
68-    // A middle click does not fire "click".
69-    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
70-    reveal(window.location.hash, true)
71-    document.addEventListener('click', onClick)
72:    document.addEventListener('auxclick', onAuxClick)
73-    window.addEventListener('popstate', onPop)
74-    window.addEventListener('hashchange', onHash)
75-    return () => {
76-      document.removeEventListener('click', onClick)
77:      document.removeEventListener('auxclick', onAuxClick)
78-      window.removeEventListener('popstate', onPop)
79-      window.removeEventListener('hashchange', onHash)
80-    }
81-  }, [selectYear])
82-}
 src/lib/useArrivals.ts                |  27 ++++++++
 src/styles/app.css                    |   2 +
 29 files changed, 519 insertions(+), 195 deletions(-)
```

---

### 2109. Claude

*2026-12-26 17:36:22 IST · saved record 5673 · model claude-opus-5-6*

<!-- noreasoning line=5673 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2110. Claude

*2026-12-26 17:36:24 IST · saved record 5674 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0663]`

`command`:

<!-- copy line=5674 part=0 field="input:command" bytes=309 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; sed -n 170,215p src/components/chart/YearBars.tsx; grep -n "tooltip" scripts/qa/check-figures.mjs | head -5; cat "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/[SESSION ID REDACTED]/[SESSION ID REDACTED]/tasks/b57bg9bro.output"; netstat -ano | grep LISTENING | grep -E ":4173"
```

<!-- copy line=5674 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "Check the missing-year tooltip wording and the comparison run"
}
```

---

### 2111. Tool result

*2026-12-26 17:36:24 IST · saved record 5675*

Tool: **Bash** · call `[TOOL CALL 0663]`

<!-- copy line=5675 part=0.0 field="result" bytes=2521 fenced=1 -->
```text
                    x2={point.year}
                    fill="var(--color-surface)"
                    stroke="var(--color-line-input)"
                    strokeDasharray="4 3"
                    label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
                  />
                ))}
              <ReferenceLine y={0} stroke="var(--color-line-input)" />
              {canHover() && <Tooltip
                // The missing year has no value, and still needs to say so.
                filterNull={false}
                cursor={{ fill: 'var(--color-surface-strong)' }}
                content={({ active, payload }) => {
                  const point = payload?.[0]?.payload as BarDatum | undefined
                  if (!active || !point) return null
                  return (
                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
                      <p className="text-muted">Year {point.year}</p>
                      <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
                      {point.detail?.map((line) => (
                        <p key={line} className="t-num text-muted">
                          {line}
                        </p>
                      ))}
                    </div>
                  )
                }}
              />}
              <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
              {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Exceptions are written out, so they never depend on colour, hatching or hovering. */}
      {standalone && <>
      <ul className="t-caption mt-2 space-y-1">
        {data
          .filter((point) => point.value === null || point.flagged || (point.value ?? 0) < 0)
          .map((point) => (
            <li key={point.year}>
              <span className="font-medium text-ink">{shortYear(point.year)}:</span> {describe(point.value, point.flagged)}
              {(point.value ?? 0) < 0 && ' (loss)'}
            </li>
          ))}
      </ul>
139:    const tip = figure(i).locator('.recharts-tooltip-wrapper')
149:  report(!wrong.length, `${measure} tooltips agree with the source for all ${years.length} years ${wrong.slice(0, 2).join(' ')}`)
  TCP    [::1]:4173             [::]:0                 LISTENING       2528
```

---

### 2112. Claude

*2026-12-26 17:36:27 IST · saved record 5678 · model claude-opus-5-6*

<!-- noreasoning line=5678 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2113. Claude

*2026-12-26 17:36:28 IST · saved record 5679 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0664]`

`command`:

<!-- copy line=5679 part=0 field="input:command" bytes=419 fenced=1 -->
```bash
for i in $(seq 1 60); do netstat -ano | grep LISTENING | grep -q ":4173" || break; sleep 3; done; cat "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/[SESSION ID REDACTED]/[SESSION ID REDACTED]/tasks/b57bg9bro.output"; powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='node.exe' or Name='timeout.exe'\" | Select ProcessId,ParentProcessId,CreationDate,CommandLine | fl" | cut -c1-230
```

<!-- copy line=5679 part=0 field="input-rest" bytes=90 fenced=1 -->
```json
{
 "description": "Wait for my comparison run to release its server",
 "timeout": 200000
}
```

---

### 2114. Tool result

*2026-12-26 17:36:30 IST · saved record 5681*

Tool: **Bash** · call `[TOOL CALL 0664]`

<!-- copy line=5681 part=0.0 field="result" bytes=2864 fenced=1 -->
```text
FAIL desktop: Control-click leaves this tab on 2024-25
FAIL desktop: Shift-click leaves this tab on 2024-25
FAIL desktop: and that tab shows 2020-21 (2024-25)
FAIL desktop: choosing a filing type clears the "no filing" message
FAIL desktop: another unknown link lists every record again (1 of 19)
FAIL desktop: an encoded filing address opens its record
FAIL desktop: no horizontal scroll (a 200-character filing ID in the address)
FAIL phone: choosing a filing type clears the "no filing" message
FAIL phone: another unknown link lists every record again (1 of 19)
FAIL phone: an encoded filing address opens its record
FAIL phone: no horizontal scroll (a 200-character filing ID in the address)
FAIL 320x568: all 25 minus signs stay with their amounts −₹22.6 lakh
FAIL 360x640: all 25 minus signs stay with their amounts −₹22.6 lakh
FAIL 375x667: all 25 minus signs stay with their amounts −₹22.6 lakh
FAIL 390x844: all 25 minus signs stay with their amounts −₹22.6 lakh
FAIL 430x932: all 25 minus signs stay with their amounts −₹22.6 lakh
FAIL 320x256: all 25 minus signs stay with their amounts −₹22.6 lakh
FAIL 320px: a very long ID and value wrap (415px sideways)
FAIL 320px at 200% text: nothing wider than the screen (140px closed, 140px all open)
FAIL 320px at 200% text: no text cut off or spilling P "In 2024-25 it made ₹1.02 crore"; DD ""S1266""; DD ""Accounts""
FAIL 320px at 200% text: all 25 minus signs stay with their amounts −₹22,60,000; −₹22.6 lakh; −₹3,10,000
FAIL 390px at 200% text: nothing wider than the screen (140px closed, 140px all open)
FAIL 390px at 200% text: no text cut off or spilling P "In 2024-25 it made ₹1.02 crore"; LABEL "FY24, 2023-24checkneeds verifi"; LABEL "FY25, 2024-25"
FAIL 390px at 200% text: all 25 minus signs stay with their amounts −₹22.6 lakh; −₹3,10,000; −₹22,60,000

[exited with code 0]


ProcessId       : 3724
ParentProcessId : 19684
CreationDate    : 12/26/2026 4:08:58 PM
CommandLine     : "C:\Program Files\nodejs\\node.exe"  "C:\Program Files\nodejs\\node_modules\npm\bin\npx-cli.js" -y 
                  @jpisnice/shadcn-ui-mcp-server@3.0.0 --framework react

ProcessId       : 15032
ParentProcessId : 11716
CreationDate    : 12/26/2026 4:09:01 PM
CommandLine     : "node"   "[PRIVATE LOCAL PATH REDACTED]\AppData\Local\npm-cache\_npx\f7f824189f7bd47f\node_modules\.bin\\..\@jpisnice
                  \shadcn-ui-mcp-server\build\index.js" --framework react

ProcessId       : 16752
ParentProcessId : 17636
CreationDate    : 12/26/2026 4:48:21 PM
CommandLine     : "C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs/node_modules/npm/bin/npm-cli.js" run dev

ProcessId       : 5344
ParentProcessId : 4176
CreationDate    : 12/26/2026 4:48:21 PM
CommandLine     : "node"   "[PROJECT FOLDER]\node_modules\.bin\\..\vite\bin\vite.js"
```

---

### 2115. Automatic notification, delivered while Claude was working

*2026-12-26 17:36:29 IST · saved record 5683*

<!-- copy line=5683 part=0 field="queued" bytes=405 fenced=1 -->
```text
<task-notification>
<task-id>b57bg9bro</task-id>
<tool-use-id>[TOOL CALL 0646]</tool-use-id>
<output-file>[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\b57bg9bro.output</output-file>
<status>completed</status>
<summary>Background command "Run the updated checks against the committed build" completed (exit code 0)</summary>
</task-notification>
```

---

### 2116. Claude

*2026-12-26 17:36:31 IST · saved record 5693 · model claude-opus-5-6*

<!-- copy line=5693 part=0 field="text" bytes=77 fenced=0 -->
The committed build fails every new check, as it should. Now the final suite.

---

### 2117. Claude

*2026-12-26 17:36:33 IST · saved record 5694 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0665]`

`command`:

<!-- copy line=5694 part=0 field="input:command" bytes=309 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && time node suite2.mjs final3 2>&1; grep -E "Tests |^(Statements|Branches|Functions|Lines)" runs/final3/coverage.log; grep passed runs/final3/audit-data.log | tail -1; grep vulnerab runs/final3/audit-deps.log
```

<!-- copy line=5694 part=0 field="input-rest" bytes=105 fenced=1 -->
```json
{
 "description": "Run every check on the final code, two browser checks at a time",
 "timeout": 600000
}
```

---

### 2118. Tool result

*2026-12-26 17:41:57 IST · saved record 5695*

Tool: **Bash** · call `[TOOL CALL 0665]`

<!-- copy line=5695 part=0.0 field="result" bytes=772 fenced=1 -->
```text
build: exit 0, 0 ok, 0 fail, 7s
coverage: exit 0, 0 ok, 0 fail, 11s
audit-data: exit 0, 0 ok, 0 fail, 1s
typecheck: exit 0, 0 ok, 0 fail, 11s
lint: exit 0, 0 ok, 0 fail, 12s
audit-deps: exit 0, 0 ok, 0 fail, 2s
check-journeys: exit 0, 151 ok, 0 fail, 127s
check-responsive: exit 0, 105 ok, 0 fail, 136s
check-story: exit 0, 77 ok, 0 fail, 123s
check-figures: exit 0, 73 ok, 0 fail, 21s
check-accessibility: exit 0, 52 ok, 0 fail, 159s
check-preview: exit 0, 37 ok, 0 fail, 23s

real	5m23.558s
user	0m0.000s
sys	0m0.015s
      Tests  158 passed (158)
Statements   : 86.08% ( 1083/1258 )
Branches     : 86.45% ( 1028/1189 )
Functions    : 85.4% ( 351/411 )
Lines        : 86.06% ( 809/940 )
74/74 checks passed
found 0 vulnerabilities
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2119. Claude

*2026-12-26 17:42:01 IST · saved record 5699 · model claude-opus-5-6*

<!-- noreasoning line=5699 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2120. Claude

*2026-12-26 17:42:01 IST · saved record 5700 · model claude-opus-5-6*

<!-- copy line=5700 part=0 field="text" bytes=183 fenced=0 -->
Everything passes. Branch coverage is 86%, not the 87% I wrote, so I'll correct that. I'll also rerun Firefox and WebKit on this final build, so their results describe the final code.

---

### 2121. Claude

*2026-12-26 17:42:07 IST · saved record 5701 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0666]`

`command`:

<!-- copy line=5701 part=0 field="input:command" bytes=1753 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -i 's/86% statements and lines, 87% branches (88%/86% statements, lines and branches (88%/' PROJECT_PROGRESS.md && sed -i 's/86% lines, 87% branches/86% lines, 86% branches/' docs/TECHNICAL_ARCHITECTURE.md && grep -c "87% branches" PROJECT_PROGRESS.md docs/TECHNICAL_ARCHITECTURE.md
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && cat > xbrun.mjs <<'EOF'
import { spawn } from 'node:child_process'
const here = import.meta.dirname
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
await Promise.all(['firefox', 'webkit'].map(async (e) => { for (const c of ['figures', 'journeys']) await new Promise((d) => { let t = ''; const p = spawn(process.execPath, [`${here}/xb/check-${c}.mjs`], { env: { ...process.env, ENGINE: e } }); p.stdout.on('data', (x) => (t += x)); p.stderr.on('data', (x) => (t += x)); p.on('close', (code) => { const l = t.split('\n'); console.log(e, c, 'exit', code, l.filter((x) => /^ok/.test(x)).length, 'ok'); l.filter((x) => /^FAIL|Error/.test(x)).forEach((x) => console.log('   ' + x.slice(0, 210))); d() }) }) }))
await s.close(); process.exit(0)
EOF
timeout 400 node xbrun.mjs; timeout 60 node variants.mjs | grep -oE '^[a-z-]+|"over":[0-9]+|console: .*' | paste -sd' '
cd "[PROJECT FOLDER]"; sha256sum data/raw/filings.json; git diff --stat -- data; git diff --check | head; git status --short; git log --oneline -1; git remote -v; netstat -ano | grep LISTENING | grep -E ":41[789][0-9]"; curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5173/design-system.html
```

<!-- copy line=5701 part=0 field="input-rest" bytes=125 fenced=1 -->
```json
{
 "description": "Correct the coverage figure, recheck Firefox and WebKit, and verify the final state",
 "timeout": 500000
}
```

---

### 2122. Tool result

*2026-12-26 17:45:35 IST · saved record 5702*

Tool: **Bash** · call `[TOOL CALL 0666]`

<!-- copy line=5702 part=0.0 field="result" bytes=2912 fenced=1 -->
```text
PROJECT_PROGRESS.md:0
docs/TECHNICAL_ARCHITECTURE.md:0
webkit figures exit 1 65 ok
   FAIL table row 2016-17: 2016-17 | ₹18.4 lakh | −₹3.1 lakh | −16.8% | FilingS1014 | 
   FAIL table row 2017-18: 2017-18 | ₹96.4 lakh | ₹4.1 lakh | 4.3% | FilingS1042 | 
   FAIL table row 2018-19: 2018-19 | ₹2.15 crore | ₹18.2 lakh | 8.5% | FilingS1081 | 
   FAIL table row 2019-20: 2019-20 | ₹1.98 crore | −₹22.6 lakh | −11.4% | FilingS1129 | 
   FAIL table row 2021-22: 2021-22 | ₹4.13 crore | ₹29.8 lakh | 7.2% | FilingS1171 | Revised
   FAIL table row 2022-23: 2022-23 | ₹6.38 crore | ₹54 lakh | 8.5% | FilingS1204 | 
   FAIL table row 2023-24: 2023-24 | ₹8.91 lakh | ₹77,000 | 8.6% | FilingS1239 | Needs verification
   FAIL table row 2024-25: 2024-25 | ₹11.25 crore | ₹1.02 crore | 9.1% | FilingS1266 | 
firefox figures exit 1 72 ok
   FAIL profit chart: heights follow the figures, losses hang below zero 2016-17 11.2px, 2019-20 31.1px
webkit journeys exit 1 146 ok
   FAIL desktop: middle-click leaves this tab on 2024-25
   FAIL desktop: middle-click opens a new tab
firefox journeys exit 1 148 ok
   FAIL phone: console clean [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content." {file: "chrome://juggler/conten
empty "over":0 console: clean no-accounts "over":0 console: clean one-year "over":0 console: clean hostile "over":0 console: clean odd-ids "over":0 console: clean long-id "over":0 console: clean zero-revenue "over":0 console: clean null-rows "over":0 console: clean text-revenue "over":0 console: clean
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
 M PROJECT_PROGRESS.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/INTERACTION_SPECIFICATION.md
 M docs/RESPONSIVE_AND_ACCESSIBILITY.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M scripts/qa/check-accessibility.mjs
 M scripts/qa/check-journeys.mjs
 M scripts/qa/check-responsive.mjs
 M scripts/qa/check-story.mjs
 M src/components/chart/MarginLine.tsx
 M src/components/chart/YearBars.tsx
 M src/components/story/Changes.tsx
 M src/components/story/Closing.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Header.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Section.tsx
 M src/components/story/Timeline.tsx
 M src/components/story/YearPanel.tsx
 M src/components/story/YearPicker.tsx
 M src/components/ui/Badge.tsx
 M src/components/ui/KeepYears.tsx
 M src/components/ui/RawFields.tsx
 M src/components/ui/SourceRef.tsx
 M src/lib/useArrivals.ts
 M src/styles/app.css
?? scripts/qa/check-figures.mjs
?? src/components/ui/Amount.tsx
?? src/lib/links.ts
?? tests/unit/links.test.ts
d6ced31 feat: improve responsive design and accessibility
200
```

---

### 2123. Claude

*2026-12-26 17:45:38 IST · saved record 5712 · model claude-opus-5-6*

<!-- noreasoning line=5712 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2124. Claude

*2026-12-26 17:45:38 IST · saved record 5713 · model claude-opus-5-6*

<!-- copy line=5713 part=0 field="text" bytes=123 fenced=0 -->
The other engines show only the mismatches I'd already traced to the test tools. I'll put the exact counts in the document.

---

### 2125. Claude

*2026-12-26 17:45:41 IST · saved record 5714 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0667]`

`command`:

<!-- copy line=5714 part=0 field="input:command" bytes=901 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && python - <<'EOF'
import io
p='docs/RESPONSIVE_AND_ACCESSIBILITY.md'; t=io.open(p,encoding='utf-8',newline='').read()
i=t.index('- The figures and journey checks were run on a build made'); j=t.index('\n',i); nl='\r' if t[j-1]=='\r' else ''
t=t[:i]+"- The figures and journey checks were adapted to run there. Firefox: 72 of 73 figures, 148 of 149 journeys. WebKit: 65 of 73 figures, 146 of 148 journeys. Each failure was traced to the test tools, not the page: Firefox includes a bar’s outline when measuring it, and Playwright adds a console warning of its own; WebKit drops a space after hidden text when a table row is read back (every figure matches), and its test window has no tabs to middle-click into."+nl+t[j:]
io.open(p,'w',encoding='utf-8',newline='').write(t)
EOF
sed -n 118,150p docs/RESPONSIVE_AND_ACCESSIBILITY.md; git diff --check; git status --short | wc -l
```

<!-- copy line=5714 part=0 field="input-rest" bytes=60 fenced=1 -->
```json
{
 "description": "Record exact Firefox and WebKit counts"
}
```

---

### 2126. Tool result

*2026-12-26 17:45:42 IST · saved record 5715*

Tool: **Bash** · call `[TOOL CALL 0667]`

<!-- copy line=5715 part=0.0 field="result" bytes=2152 fenced=1 -->
```text
- No sideways scroll and no console errors at 10 sizes from 320 to 1920px, loaded and with everything open.
- The figures and journey checks were adapted to run there. Firefox: 72 of 73 figures, 148 of 149 journeys. WebKit: 65 of 73 figures, 146 of 148 journeys. Each failure was traced to the test tools, not the page: Firefox includes a bar’s outline when measuring it, and Playwright adds a console warning of its own; WebKit drops a space after hidden text when a table row is read back (every figure matches), and its test window has no tabs to middle-click into.

### Lighthouse 13.9.1

| | Desktop | Mobile |
|---|---|---|
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| Performance | 100 | 75 to 84 over four runs |
| Largest paint | 0.6s | 2.2 to 3.2s |
| Layout shift | 0 | 0.001 |

Mobile performance misses the project’s targets (90, and 2.5s). The Phase 12 build scored 76 to 86, so this is not new. The SEO score is 58 because the page is deliberately `noindex`.

### Can the checks fail?

The Phase 13 assertions were run against the Phase 12 build and failed there, as they should. The two Phase 12 checks were also run against the Phase 11 build, to make sure they can fail: the responsive check failed 25 assertions there, and the accessibility check at least 12 before it stopped at a control it could not find.

## 8. Manual coverage

- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each in Firefox and WebKit.
- Edge’s accessibility tree was read, which is not a screen-reader test. Year options, filing rows, source buttons and the three chart images had names, and choosing a year put its result and status in the live region. The 39 unnamed chart groups it held in Phase 12 are gone (section 5).

Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:

| Check | Result |
|---|---|
| Real phone | Not yet done |
| Windows Narrator | Not yet done |

## 9. Not tested, and known limits
33
```

---

### 2127. Claude

*2026-12-26 17:45:56 IST · saved record 5717 · model claude-opus-5-6*

<!-- copy line=5717 part=0 field="text" bytes=4616 fenced=0 -->
**Phase 13: Quality Assurance, Usability and Regression Testing**

**Completed:**
- **User journeys:** I tested every journey on desktop and phone sizes, including Back/Forward, direct links, and links opened in new tabs or windows.
- **Layout:** I tested 320 to 1920px, landscape, zoom equivalents and 200% browser text.
- **Data:** every figure shown, and the height of every bar, was compared with values worked out separately from the raw file. I also tested nine altered versions of the data: empty, missing accounts, hostile text, very long IDs and similar.
- **Other tools:** this phase had the first runs in Firefox, WebKit (the engine behind Safari) and Lighthouse.
- **Screenshots:** I viewed phone, tablet, landscape and desktop screenshots.

**Issues found and fixes implemented:**

| Issue | Fix |
|---|---|
| **Most serious:** in the figures table, at every phone width, the 2019-20 loss was split from its minus sign, so it could read as a ₹22.6 lakh profit | Sign and amount stay together |
| Ctrl, Shift or middle click on in-page links also changed the current tab, or opened the wrong year | The current tab is left alone and the right year opens |
| The "no such filing" message was wrong or stale when the list was filtered | The filter resets and the message clears |
| 200% text on phones caused up to 140px of sideways scroll and colliding text | Text wraps |
| Long filing addresses or IDs widened the page; IDs with spaces or accents would not open (none in the real data) | They wrap, and their links work |
| Unnamed chart layers, and clicking a chart moved focus into it | Layers hidden from assistive technology; focus stays put |
| Years broke at the hyphen; the missing year had no tooltip; the change table could not be scrolled by keyboard when it overflowed | All fixed |
| One existing test read the page before it had updated | The test now waits; nothing was weakened |

**The 39 unnamed chart groups:** these were drawing layers inside the charts. With everything open I counted 55 on the Phase 12 build, and now there are none. The chart names, summaries, values, tables and year buttons still work.

**Files:** 33 are changed or new: 21 in `src`, 5 browser checks, 1 unit test file, 5 documents, and `PROJECT_PROGRESS.md`. There are no new dependencies.

**Testing results:**

| Check | Before | After |
|---|---|---|
| Type check, lint, build | Pass | Pass |
| Unit tests | 156 | 158 passed |
| Coverage (statements) | 88% | 86% (code that only runs in a browser was added) |
| Dataset audit | 74/74 | 74/74 |
| Dependency audit | 0 vulnerabilities | 0 vulnerabilities |
| Responsive | 85 | 105 passed |
| Accessibility | 45 | 52 passed |
| Journeys | 132 | 151 passed |
| Story page | 76 of 77 | 77 passed |
| Design preview page | 37 | 37 passed |
| Figures (new) | none | 73 passed |

- **New checks:** they fail on the Phase 12 build, so they do detect these faults.
- **Responsive:** no page-level sideways scroll at any tested size, in any of the three engines.
- **Firefox:** 72 of 73 figure checks and 148 of 149 journey checks passed.
- **WebKit:** 65 of 73 figure checks and 146 of 148 journey checks passed. I traced every Firefox and WebKit failure to the test tools, not the page.
- **Lighthouse:** accessibility and best practices scored 100, and desktop performance 100. I ran it before the last small wrapping fixes.
- **Data integrity:** the `filings.json` SHA-256 is the same before and after: `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`. Calculations were not changed.

**Remaining limitations:**
- **Mobile performance misses its target:** it scores 75–84 against 90, and the main content appears in 2.2–3.2s against 2.5s. Phase 12 scored about the same. Fixing it means changing how scripts load, so I left it for you to decide.
- **Not done:** a real phone, Windows Narrator or any other screen reader, and real Safari. I make no WCAG conformance claim.
- **One unexplained timeout:** the journey check timed out once while other browsers were running. It has passed every time since, but I couldn't reproduce the cause.
- **Smaller limits:** chart tooltips can't be hovered onto, printing doesn't open filing records, and at 320px with 200% text some years still break at the hyphen.
- **Still open from earlier:** the brief is unread, there is no README or deployment, and the privacy audit corrections await your decision.

**Git status:** on `main` at `d6ced31`, with no remote. All Phase 13 work is uncommitted, and nothing was pushed or deployed.

**Phase 13 status:** Ready for review. Phase 14 has not been started.

---

### 2128. User

*2026-12-26 17:47:09 IST · saved record 5720*

<!-- copy line=5720 part=0 field="text" bytes=1430 fenced=1 -->
```text


<pasted_content id="99dc">
Phase 13 review: The implementation and QA work are accepted in principle. Complete these final verification items before requesting approval.

1. Rerun Lighthouse against the final production build after all wrapping fixes.
   - Desktop and mobile separately.
   - Report Performance, Accessibility, Best Practices and SEO scores.
   - Include important failed audits and explain the mobile performance gap.
   - Do not make risky architectural changes merely to achieve a score.

2. Provide a browser failure breakdown:
   - Exact failed Firefox figure and journey checks.
   - Exact failed WebKit figure and journey checks.
   - Error messages and root cause for each.
   - Evidence supporting the conclusion that each failure belongs to the test tooling rather than the application.
   - State which behaviours were manually verified and which remain inconclusive.

3. Re-run the relevant browser checks after the final fixes. Preserve and report any failures rather than weakening assertions or hiding them.

4. Confirm:
   - `filings.json` SHA-256 remains unchanged.
   - Financial calculations and anomaly classifications remain unchanged.
   - Typecheck, lint, unit tests, build, audit verifier and dependency audit remain clean.
   - No changes have been committed, pushed or deployed.

Do not begin Phase 14. Return the additional evidence and stop for approval.
</pasted_content id="99dc">

```

---

### 2129. Claude

*2026-12-26 17:47:11 IST · saved record 5725 · model claude-opus-5-6*

<!-- noreasoning line=5725 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2130. Claude

*2026-12-26 17:47:12 IST · saved record 5726 · model claude-opus-5-6*

<!-- copy line=5726 part=0 field="text" bytes=187 fenced=0 -->
I'll start with the Lighthouse scripts and the exact differences between the Firefox/WebKit copies and the project's own checks. Any tool-fault claim rests on those copies being faithful.

---

### 2131. Claude

*2026-12-26 17:47:16 IST · saved record 5727 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0668]`

`command`:

<!-- copy line=5727 part=0 field="input:command" bytes=367 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && cat lh2.mjs lh-read.mjs; ls lighthouse; for c in figures journeys; do echo "=== $c"; diff "[PROJECT FOLDER]/scripts/qa/check-$c.mjs" xb/check-$c.mjs; done; cat "[PROJECT FOLDER]/scripts/qa/check-figures.mjs"; netstat -ano | grep LISTENING | grep -E ":41[789][0-9]"
```

<!-- copy line=5727 part=0 field="input-rest" bytes=110 fenced=1 -->
```json
{
 "description": "Review the Lighthouse scripts and how the cross-browser copies differ from the originals"
}
```

---

### 2132. Claude

*2026-12-26 17:47:16 IST · saved record 5728 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0669]`

`command`:

<!-- copy line=5728 part=0 field="input:command" bytes=332 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -n "iddle\|console clean\|newPage\|waitForEvent\|logs" scripts/qa/check-journeys.mjs | head -40; git status --short | wc -l; git log --oneline -1; sha256sum data/raw/filings.json; git diff --stat HEAD -- src/services src/data data fixtures tests scripts/audit; ls dist/assets | head; cat vite.config.ts
```

<!-- copy line=5728 part=0 field="input-rest" bytes=116 fenced=1 -->
```json
{
 "description": "Read the journey check's console and middle-click parts and confirm which layers are unchanged"
}
```

---

### 2133. Tool result

*2026-12-26 17:47:17 IST · saved record 5736*

Tool: **Bash** · call `[TOOL CALL 0668]`

<!-- copy line=5736 part=0.0 field="result" bytes=2193 fenced=1 -->
```text
<persisted-output>
Output too large (98KB). Full output saved to: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\b2dwkqjck.txt

Preview (first 2KB):
// Repeated mobile Lighthouse. Usage: node lh2.mjs <runs> <label:outDir>...
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const here = import.meta.dirname
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const [runs, ...builds] = process.argv.slice(2)
for (const spec of builds) {
  const i = spec.indexOf(':'), label = spec.slice(0, i), outDir = spec.slice(i + 1)
  const s = await preview({ build: { outDir }, preview: { port: 4176, strictPort: true }, logLevel: 'silent' })
  for (let n = 0; n < +runs; n++) {
    const f = `${here}/lighthouse/${label}-${n}.json`
    await new Promise((d) => spawn(`npx -y lighthouse http://localhost:4176/ --chrome-flags=--headless=new --only-categories=performance --output=json --output-path="${f}" --quiet`, { shell: true, stdio: 'ignore', env: { ...process.env, CHROME_PATH: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' } }).on('close', d))
    const { audits: a, categories: c } = JSON.parse(readFileSync(f))
    console.log(label, Math.round(c.performance.score * 100), 'LCP', a['largest-contentful-paint'].displayValue, 'TBT', a['total-blocking-time'].displayValue, 'CLS', a['cumulative-layout-shift'].displayValue)
    if (!n) { console.log('  long tasks', (a['long-tasks']?.details?.items ?? []).slice(0, 6).map((t) => `${t.url.split('/').pop()} @${Math.round(t.startTime)} ${Math.round(t.duration)}ms`).join('; '))
      console.log('  unused js', a['unused-javascript']?.displayValue, '| lcp', JSON.stringify(a['lcp-breakdown-insight']?.details ?? a['largest-contentful-paint-element']?.details ?? '').replace(/"(boundingRect|path|lhId)":[^}]*}?/g, '').slice(0, 700)) }
  }
  await s.close()
}
process.exit(0)
import { readFileSync } from 'node:fs'
for (const n of ['mobile', 'desktop']) { try { const r = JSON.parse(readFileSync(new URL(`./lighthouse/${n}.json`, import.meta.url)))
...
</persisted-output>
```

**Full output**, from the separately saved file [b2dwkqjck.txt](../assets/tool-outputs/b2dwkqjck.txt):

<!-- copy line=5736 part=0.0 field="saved-output:b2dwkqjck.txt" bytes=99770 fenced=1 -->
```text
// Repeated mobile Lighthouse. Usage: node lh2.mjs <runs> <label:outDir>...
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const here = import.meta.dirname
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const [runs, ...builds] = process.argv.slice(2)
for (const spec of builds) {
  const i = spec.indexOf(':'), label = spec.slice(0, i), outDir = spec.slice(i + 1)
  const s = await preview({ build: { outDir }, preview: { port: 4176, strictPort: true }, logLevel: 'silent' })
  for (let n = 0; n < +runs; n++) {
    const f = `${here}/lighthouse/${label}-${n}.json`
    await new Promise((d) => spawn(`npx -y lighthouse http://localhost:4176/ --chrome-flags=--headless=new --only-categories=performance --output=json --output-path="${f}" --quiet`, { shell: true, stdio: 'ignore', env: { ...process.env, CHROME_PATH: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' } }).on('close', d))
    const { audits: a, categories: c } = JSON.parse(readFileSync(f))
    console.log(label, Math.round(c.performance.score * 100), 'LCP', a['largest-contentful-paint'].displayValue, 'TBT', a['total-blocking-time'].displayValue, 'CLS', a['cumulative-layout-shift'].displayValue)
    if (!n) { console.log('  long tasks', (a['long-tasks']?.details?.items ?? []).slice(0, 6).map((t) => `${t.url.split('/').pop()} @${Math.round(t.startTime)} ${Math.round(t.duration)}ms`).join('; '))
      console.log('  unused js', a['unused-javascript']?.displayValue, '| lcp', JSON.stringify(a['lcp-breakdown-insight']?.details ?? a['largest-contentful-paint-element']?.details ?? '').replace(/"(boundingRect|path|lhId)":[^}]*}?/g, '').slice(0, 700)) }
  }
  await s.close()
}
process.exit(0)
import { readFileSync } from 'node:fs'
for (const n of ['mobile', 'desktop']) { try { const r = JSON.parse(readFileSync(new URL(`./lighthouse/${n}.json`, import.meta.url)))
  console.log(n, Object.values(r.categories).map((c) => `${c.id} ${Math.round(c.score * 100)}`).join(', '), '|', ['first-contentful-paint', 'largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time'].map((k) => `${k} ${r.audits[k].displayValue}`).join(', '))
  for (const c of Object.values(r.categories)) for (const a of c.auditRefs) { const x = r.audits[a.id]; if (x.score !== null && x.score < 0.9 && a.weight) console.log('   ', c.id, a.id, x.score, x.displayValue ?? '') } } catch (e) { console.log(n, e.message) } }
committed-0.json
committed-1.json
committed-2.json
desktop.json
mobile.json
working-0.json
working-1.json
working-2.json
=== figures
1,267c1,276
< // Compares the figures on the built page with the source file, working them out again from scratch.
< // Nothing is imported from src/, so a mistake in the engine cannot agree with itself.
< // Start the server first: npm run build && npm run preview
< // Run: node scripts/qa/check-figures.mjs
< import { readFileSync } from 'node:fs'
< import { chromium } from 'playwright-core'
< 
< const url = 'http://localhost:4173/'
< const source = JSON.parse(readFileSync(new URL('../../data/raw/filings.json', import.meta.url), 'utf8'))
< const records = source.filings
< 
< /* ---- The expected values, from the source file alone ---- */
< 
< const places = { rupees: 0, lakhs: 5, crores: 7 }
< const rupees = (value, unit) => {
<   const [whole, fraction = ''] = String(Math.abs(value)).split('.')
<   return Math.sign(value) * Number(whole + fraction.padEnd(places[unit], '0'))
< }
< const minus = (number) => (number < 0 ? '−' : '')
< const indian = (digits) => (digits.length <= 3 ? digits : `${digits.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',')},${digits.slice(-3)}`)
< const exact = (value) => `${minus(value)}₹${indian(String(Math.abs(value)))}`
< const trim = (number) => String(Number(number.toFixed(2)))
< const short = (value) => {
<   const size = Math.abs(value)
<   const text = size >= 1e7 ? `${trim(size / 1e7)} crore` : size >= 1e5 ? `${trim(size / 1e5)} lakh` : indian(String(size))
<   return `${minus(value)}₹${text}`
< }
< const percent = (ratio) => `${minus(ratio)}${(Math.abs(ratio) * 100).toFixed(1)}%`
< const day = (filed) => {
<   const [y, m, d] = filed.includes('/') ? filed.split('/').reverse() : filed.split('-')
<   return `${Number(d)} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`
< }
< const iso = (filed) => (filed.includes('/') ? filed.split('/').reverse().join('-') : filed)
< 
< const accounts = records.filter((r) => r.form === 'Accounts')
< const span = accounts.map((r) => Number(r.financial_year.slice(0, 4)))
< const names = Array.from({ length: Math.max(...span) - Math.min(...span) + 1 }, (_, i) => {
<   const start = Math.min(...span) + i
<   return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
< })
< const years = names.map((year) => {
<   const versions = accounts.filter((r) => r.financial_year === year)
<   const chosen = versions.find((r) => r.note === 'Revised') ?? versions.sort((a, b) => iso(a.filed).localeCompare(iso(b.filed))).at(-1)
<   if (!chosen) return { year, revenue: null, profit: null, margin: null }
<   const [revenue, profit] = [rupees(chosen.revenue, chosen.unit), rupees(chosen.profit, chosen.unit)]
<   return { year, chosen, revenue, profit, margin: profit / revenue, revised: chosen.note === 'Revised' }
< })
< // Doubtful: revenue at least ten times away from the reported years on both sides.
< const reported = years.filter((y) => y.chosen)
< reported.forEach((y, i) => {
<   const [before, after] = [reported[i - 1], reported[i + 1]]
<   const far = (other) => other && (y.revenue * 10 <= other.revenue || y.revenue >= other.revenue * 10)
<   y.doubtful = !!(far(before) && far(after))
< })
< 
< /* ---- The page ---- */
< 
< const browser = await chromium.launch({ channel: 'msedge' })
< let problems = 0
< const report = (ok, message) => {
<   if (!ok) problems++
<   console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
< }
< const plain = (text) => (text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
< /** Reports every expected piece that the text does not contain. */
< const contains = (text, parts, what) => {
<   const missing = parts.filter((part) => !plain(text).includes(part))
<   report(!missing.length, `${what}${missing.length ? `: missing ${missing.join(' | ')} in "${plain(text).slice(0, 220)}"` : ''}`)
< }
< 
< const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
< const logs = []
< page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
< page.on('pageerror', (e) => logs.push(e.message))
< await page.goto(url, { waitUntil: 'networkidle' })
< await page.locator('#money .recharts-surface').nth(2).waitFor()
< const figure = (i) => page.locator('#money figure').nth(i)
< 
< // 1. Each year: panel, chart readouts and the spoken sentence.
< for (const y of years) {
<   await page.locator(`input[value="${y.year}"]`).check()
<   await page.waitForFunction((name) => [...document.querySelectorAll('#money [data-readout]')].every((el) => el.textContent.startsWith(name)), y.year)
<   const panel = await page.locator('#money [data-panel]').innerText()
<   const readouts = (await page.locator('#money [data-readout]').allTextContents()).map(plain)
<   const spoken = plain(await page.locator('#money [aria-live="polite"]').textContent())
<   if (!y.chosen) {
<     contains(panel, [y.year, 'No figures', 'Missing information'], `${y.year} panel says there are no figures`)
<     report(!/₹|%/.test(panel), `${y.year} panel shows no amount or percentage`)
<     report(readouts.join('|') === `${y.year}: no accounts|${y.year}: no accounts|${y.year}: no margin`, `${y.year} readouts say there are no accounts (${readouts.join('; ')})`)
<     report(spoken === `${y.year}: no accounts in the data`, `${y.year} is announced as having no accounts`)
<     continue
<   }
<   const { revenue, profit, margin, chosen } = y
<   contains(panel, [
<     `Revenue ${short(revenue)} ${exact(revenue)} Filed as ${chosen.revenue} ${chosen.unit}`,
<     `${profit < 0 ? 'Loss' : 'Profit'} ${short(Math.abs(profit))} ${exact(profit)} Filed as ${chosen.profit} ${chosen.unit}`,
<     `Profit margin (calculated) ${percent(margin)}`,
<     chosen.id,
<   ], `${y.year} panel: revenue, profit, margin, filed values and ${chosen.id}`)
<   const note = y.doubtful ? ', needs verification' : y.revised ? ', revised' : ''
<   const expected = [`${y.year}: ${short(revenue)}${note}`, `${y.year}: ${profit < 0 ? 'loss of ' : ''}${short(Math.abs(profit))}${note}`, `${y.year}: ${percent(margin)}${note}`]
<   report(readouts.join('|') === expected.join('|'), `${y.year} chart readouts (${readouts.join('; ')})`)
<   contains(spoken, [`revenue ${short(revenue)}, ${profit < 0 ? 'loss' : 'profit'} ${short(Math.abs(profit))}`], `${y.year} announcement`)
< }
< 
< // 2. The drawn charts: bar heights and dot positions are in proportion to the figures.
< const centre = (box) => box.x + box.width / 2
< for (const [i, measure] of [[0, 'revenue'], [1, 'profit']]) {
<   const columns = await figure(i).locator('rect[data-year]').evaluateAll((list) => list.map((el) => ({ year: el.dataset.year, ...el.getBoundingClientRect().toJSON() })))
<   const bars = await figure(i).locator('.recharts-bar path.recharts-rectangle').evaluateAll((list) => list.map((el) => el.getBoundingClientRect().toJSON()))
<   const zero = await figure(i).locator('.recharts-reference-line line').first().evaluate((el) => el.getBoundingClientRect().y)
<   const placed = bars.map((bar) => ({ bar, y: years.find((v) => v.year === columns.find((c) => centre(bar) >= c.x && centre(bar) < c.x + c.width)?.year) }))
<   report(placed.length === reported.length && placed.every((p) => p.y?.chosen), `${measure} chart draws one bar for each year with accounts, none for the missing year (${placed.length})`)
<   const scale = Math.max(...placed.map((p) => p.bar.height)) / Math.max(...reported.map((y) => Math.abs(y[measure])))
<   const wrong = placed.filter(({ bar, y }) => {
<     const height = Math.max(Math.abs(y[measure]) * scale, 3)
<     const above = bar.y + bar.height / 2 < zero + 1
<     return Math.abs(bar.height - height) > 2 || above !== y[measure] > 0
<   })
<   report(!wrong.length, `${measure} chart: heights follow the figures, losses hang below zero ${wrong.map((p) => `${p.y.year} ${p.bar.height.toFixed(1)}px`).join(', ')}`)
< }
< {
<   const dots = await figure(2).locator('.recharts-line-dots circle').evaluateAll((list) => list.map((el) => ({ x: Number(el.getAttribute('cx')), y: Number(el.getAttribute('cy')) })))
<   const sorted = dots.sort((a, b) => a.x - b.x)
<   report(sorted.length === reported.length, `margin chart has a point for each year with accounts (${sorted.length})`)
<   const [low, high] = [reported.reduce((a, b) => (b.margin < a.margin ? b : a)), reported.reduce((a, b) => (b.margin > a.margin ? b : a))]
<   const [a, b] = [sorted[reported.indexOf(low)], sorted[reported.indexOf(high)]]
<   const slope = (b.y - a.y) / (high.margin - low.margin)
<   report(slope < 0 && sorted.every((dot, i) => Math.abs(a.y + (reported[i].margin - low.margin) * slope - dot.y) < 1.5), 'margin chart: points follow the margins')
< }
< 
< // 3. Tooltips name the value, the number as filed and the filing.
< for (const [i, measure] of [[0, 'revenue'], [1, 'profit'], [2, 'margin']]) {
<   const wrong = []
<   for (const y of years) {
<     const column = figure(i).locator(`rect[data-year="${y.year}"]`)
<     await column.scrollIntoViewIfNeeded()
<     await column.hover()
<     const tip = figure(i).locator('.recharts-tooltip-wrapper')
<     await tip.getByText(`Year ${y.year}`).waitFor({ timeout: 3000 }).catch(() => {})
<     const text = plain(await tip.innerText().catch(() => ''))
<     const parts = !y.chosen
<       ? [`Year ${y.year}`, measure === 'margin' ? 'No margin' : 'No accounts in the data']
<       : measure === 'margin'
<         ? [`Year ${y.year}`, percent(y.margin), `${exact(y.profit)} of ${exact(y.revenue)}`, `Filing ${y.chosen.id}`]
<         : [`Year ${y.year}`, short(y[measure]), exact(y[measure]), `Filed as ${y.chosen[measure]} ${y.chosen.unit}`, `Filing ${y.chosen.id}`]
<     if (!parts.every((part) => text.includes(part))) wrong.push(`${y.year}: "${text}"`)
<   }
<   report(!wrong.length, `${measure} tooltips agree with the source for all ${years.length} years ${wrong.slice(0, 2).join(' ')}`)
< }
< await page.mouse.move(0, 0)
< 
< // 4. The figures table and the change table.
< await page.locator('#money summary', { hasText: 'View as table' }).click()
< const rows = (await page.locator('#money [role="region"] tbody tr').evaluateAll((list) => list.map((tr) => [...tr.children].map((c) => c.innerText)))).map((r) => r.map(plain))
< report(rows.length === years.length, `the figures table has a row for each of ${years.length} years`)
< for (const [i, y] of years.entries()) {
<   const expected = y.chosen
<     ? [y.year, short(y.revenue), short(y.profit), percent(y.margin), y.chosen.id, y.doubtful ? 'Needs verification' : y.revised ? 'Revised' : '']
<     : [y.year, '—', '—', '—', '—', 'Missing information']
<   const got = (rows[i] ?? []).map((cell) => cell.replace(/^Filing /, '').replace(/—\s*No figure/, '—'))
<   report(got.join('|') === expected.join('|'), `table row ${y.year}: ${got.join(' | ')}`)
< }
< const changes = (await page.locator('table[aria-labelledby="changes-title"] tbody tr').allInnerTexts()).map(plain)
< for (const [i, y] of years.slice(1).entries()) {
<   const before = years[i]
<   const usable = (v) => v.chosen && !v.doubtful
<   const parts = [y.year]
<   if (usable(y) && usable(before)) {
<     const growth = (y.revenue - before.revenue) / before.revenue
<     parts.push(`${growth > 0 ? 'Up' : 'Down'} ${percent(Math.abs(growth))}`)
<     const move = y.profit - before.profit
<     const amount = short(Math.abs(move))
<     parts.push(before.profit <= 0 && y.profit > 0 ? `Loss to profit, up ${amount}` : before.profit >= 0 && y.profit < 0 ? `Profit to loss, down ${amount}` : `${move > 0 ? 'Up' : 'Down'} ${amount}`)
<   } else parts.push('Not compared')
<   const text = changes[i] ?? ''
<   report(parts.every((part) => text.includes(part)) && (parts[1] !== 'Not compared' || !/%|₹/.test(text)), `change to ${y.year}: ${text}`)
< }
< 
< // 5. Headline sentences.
< const latest = reported.at(-1)
< const earlier = reported.filter((y) => !y.doubtful).at(-2)
< const losses = reported.filter((y) => y.profit < 0).map((y) => y.year)
< contains(await page.locator('main').innerText(), [
<   `In ${latest.year} it made ${short(latest.profit)} profit on ${short(latest.revenue)} of revenue.`,
<   `About ₹${Math.round(latest.margin * 100)} of every ₹100 was profit.`,
<   `Revenue up ${percent(latest.revenue / earlier.revenue - 1)} over two years, from ${short(earlier.revenue)} in ${earlier.year}.`,
<   `Profit in ${reported.length - losses.length} of ${reported.length} reported years. Losses in ${losses.join(' and ')}.`,
< ], 'opening: latest result, margin, direction and profit record')
< 
< // 6. The timeline's figures and events.
< const timeline = await page.locator('#events').evaluate((el) => el.textContent)
< for (const y of reported) {
<   const entry = await page.locator(`#event-results-${y.year}`).evaluate((el) => el.textContent)
<   const result = y.profit >= 0 ? `made a profit of ${short(y.profit)}` : `made a loss of ${short(-y.profit)}`
<   contains(entry, [`Revenue was ${short(y.revenue)} and the company ${result}.`], `timeline ${y.year}`)
< }
< const one = (form) => records.find((r) => r.form === form)
< const allotment = one('Share allotment')
< contains(timeline, [
<   `capital of ${short(one('Incorporation').capital_inr)}`,
<   `${indian(String(allotment.shares))} shares were issued. That is about ${short(Math.round(allotment.raised_inr / allotment.shares))} a share (calculated).`,
<   `${short(allotment.raised_inr)} raised by issuing shares`,
<   `A ${short(one('Loan registered').amount_inr)} loan is registered`,
<   `A ${short(one('Loan repaid').amount_inr)} loan is recorded as repaid`,
< ], 'timeline: capital, shares and loans')
< const holders = records.filter((r) => r.form === 'Annual return').map((r) => r.shareholders)
< contains(timeline, [`Shareholders go from ${holders[0]} to ${holders.at(-1)}`], 'timeline: shareholders')
< const days = Math.round((Date.parse(iso(one('Loan registered').filed)) - Date.parse(iso(one('Loan repaid').filed))) / 864e5)
< contains(await page.locator('#checks').evaluate((el) => el.textContent), [`${days} days before`, `Revenue is filed as ${short(years.find((y) => y.doubtful).revenue)}`], 'findings: the loan gap in days and the doubtful revenue')
< 
< // 7. Record map: a link for every year that has the record, and no other.
< const linked = await page.locator('#checks table:visible a').evaluateAll((list) => list.map((a) => a.getAttribute('href').replace('#filing-', '')))
< const mapped = [...reported.map((y) => y.chosen.id), ...records.filter((r) => r.form === 'Annual return').map((r) => r.id)]
< report(linked.sort().join() === mapped.sort().join(), `record map links exactly the ${mapped.length} filings behind its cells`)
< 
< // 8. The filing list: every record, newest first, shown exactly as filed.
< const asFiled = (record) => Object.entries(record).map(([key, value]) => `${key}=${JSON.stringify(value)}`).join(';')
< const fields = (locator) => locator.evaluate((dl) => [...dl.children].map((row) => `${row.querySelector('dt').textContent}=${row.querySelector('dd').textContent}`).join(';'))
< const newest = records.map((record, index) => ({ record, index })).sort((a, b) => iso(b.record.filed).localeCompare(iso(a.record.filed)) || b.index - a.index)
< const buttons = page.locator('#filings li > button')
< report((await buttons.count()) === records.length, `the list has all ${records.length} records`)
< const listProblems = []
< for (const [i, { record, index }] of newest.entries()) {
<   const button = buttons.nth(i)
<   const label = plain(await button.textContent())
<   const expected = [day(record.filed), record.form, record.id, record.financial_year ?? '—']
<   if ((await button.getAttribute('id')) !== `row-${index}` || !expected.every((part) => label.includes(part))) listProblems.push(`row ${index + 1}: "${label}"`)
<   await button.click()
<   const panel = page.locator(`#record-${index}`)
<   if ((await fields(panel.locator('dl').first())) !== asFiled(record)) listProblems.push(`row ${index + 1} fields differ`)
<   if (record.unit) {
<     const text = plain(await panel.innerText())
<     for (const part of [`Revenue in rupees ${exact(rupees(record.revenue, record.unit))}`, `Profit in rupees ${exact(rupees(record.profit, record.unit))}`]) {
<       if (!text.includes(part)) listProblems.push(`row ${index + 1} lacks "${part}"`)
<     }
<   }
<   await button.click()
< }
< report(!listProblems.length, `each row is in order and shows its record as filed, with rupee values ${listProblems.slice(0, 3).join('; ')}`)
< 
< // 9. Every source reference on the page opens the records it names.
< await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
< const references = page.locator('button[aria-expanded]', { hasText: 'Source filing' })
< const count = await references.count()
< const wrong = []
< for (let i = 0; i < count; i++) {
<   const button = references.nth(i)
<   const id = plain(await button.locator('[translate="no"]').textContent())
<   if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
<   const shown = await page.locator(`[id="${await button.getAttribute('aria-controls')}"] dl`).all()
<   const matching = records.filter((r) => r.id === id)
<   const got = await Promise.all(shown.map(fields))
<   if (!matching.length || got.join('~') !== matching.map(asFiled).join('~')) wrong.push(id)
< }
< report(count > 0 && !wrong.length, `all ${count} source references open the records they name, as filed ${wrong.slice(0, 4).join(', ')}`)
< const prose = await page.locator('main').evaluate((main) => {
<   const copy = main.cloneNode(true)
<   copy.querySelectorAll('dl, svg').forEach((el) => el.remove())
<   return copy.textContent
< })
< report(!/NaN|undefined|Infinity|\[object|₹0(?![.,\d])/.test(prose), 'no broken or zero-filled value anywhere in the text')
< 
< report(logs.length === 0, `console clean ${logs.slice(0, 3).join(' | ')}`)
< await browser.close()
< console.log(problems ? `${problems} problem(s)` : 'all checks passed')
< process.exit(problems ? 1 : 0)
---
> import { createRequire as __cr } from 'node:module'
> const __req = __cr('file:///[PROJECT FOLDER]/package.json')
> const __pw = __req('playwright-core')
> const ENGINE = process.env.ENGINE ?? 'chromium'
> const BASE = '[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/browsers'
> const chromium = ENGINE === 'firefox' ? __pw.firefox : ENGINE === 'webkit' ? __pw.webkit : __pw.chromium
> const LAUNCH = ENGINE === 'firefox' ? { executablePath: BASE + '/firefox-1589/firefox/firefox.exe', timeout: 60000 }
>   : ENGINE === 'webkit' ? { executablePath: BASE + '/webkit-2413/Playwright.exe', timeout: 60000 }
>   : { channel: 'msedge' }
> const { AxeBuilder } = __req('@axe-core/playwright')
> // Compares the figures on the built page with the source file, working them out again from scratch.
> // Nothing is imported from src/, so a mistake in the engine cannot agree with itself.
> // Start the server first: npm run build && npm run preview
> // Run: node scripts/qa/check-figures.mjs
> import { readFileSync } from 'node:fs'
> 
> const url = 'http://localhost:4173/'
> const source = JSON.parse(readFileSync(new URL('file:///[PROJECT FOLDER]/data/raw/filings.json'), 'utf8'))
> const records = source.filings
> 
> /* ---- The expected values, from the source file alone ---- */
> 
> const places = { rupees: 0, lakhs: 5, crores: 7 }
> const rupees = (value, unit) => {
>   const [whole, fraction = ''] = String(Math.abs(value)).split('.')
>   return Math.sign(value) * Number(whole + fraction.padEnd(places[unit], '0'))
> }
> const minus = (number) => (number < 0 ? '−' : '')
> const indian = (digits) => (digits.length <= 3 ? digits : `${digits.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',')},${digits.slice(-3)}`)
> const exact = (value) => `${minus(value)}₹${indian(String(Math.abs(value)))}`
> const trim = (number) => String(Number(number.toFixed(2)))
> const short = (value) => {
>   const size = Math.abs(value)
>   const text = size >= 1e7 ? `${trim(size / 1e7)} crore` : size >= 1e5 ? `${trim(size / 1e5)} lakh` : indian(String(size))
>   return `${minus(value)}₹${text}`
> }
> const percent = (ratio) => `${minus(ratio)}${(Math.abs(ratio) * 100).toFixed(1)}%`
> const day = (filed) => {
>   const [y, m, d] = filed.includes('/') ? filed.split('/').reverse() : filed.split('-')
>   return `${Number(d)} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`
> }
> const iso = (filed) => (filed.includes('/') ? filed.split('/').reverse().join('-') : filed)
> 
> const accounts = records.filter((r) => r.form === 'Accounts')
> const span = accounts.map((r) => Number(r.financial_year.slice(0, 4)))
> const names = Array.from({ length: Math.max(...span) - Math.min(...span) + 1 }, (_, i) => {
>   const start = Math.min(...span) + i
>   return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
> })
> const years = names.map((year) => {
>   const versions = accounts.filter((r) => r.financial_year === year)
>   const chosen = versions.find((r) => r.note === 'Revised') ?? versions.sort((a, b) => iso(a.filed).localeCompare(iso(b.filed))).at(-1)
>   if (!chosen) return { year, revenue: null, profit: null, margin: null }
>   const [revenue, profit] = [rupees(chosen.revenue, chosen.unit), rupees(chosen.profit, chosen.unit)]
>   return { year, chosen, revenue, profit, margin: profit / revenue, revised: chosen.note === 'Revised' }
> })
> // Doubtful: revenue at least ten times away from the reported years on both sides.
> const reported = years.filter((y) => y.chosen)
> reported.forEach((y, i) => {
>   const [before, after] = [reported[i - 1], reported[i + 1]]
>   const far = (other) => other && (y.revenue * 10 <= other.revenue || y.revenue >= other.revenue * 10)
>   y.doubtful = !!(far(before) && far(after))
> })
> 
> /* ---- The page ---- */
> 
> const browser = await chromium.launch(LAUNCH)
> let problems = 0
> const report = (ok, message) => {
>   if (!ok) problems++
>   console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
> }
> const plain = (text) => (text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
> /** Reports every expected piece that the text does not contain. */
> const contains = (text, parts, what) => {
>   const missing = parts.filter((part) => !plain(text).includes(part))
>   report(!missing.length, `${what}${missing.length ? `: missing ${missing.join(' | ')} in "${plain(text).slice(0, 220)}"` : ''}`)
> }
> 
> const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
> const logs = []
> page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
> page.on('pageerror', (e) => logs.push(e.message))
> await page.goto(url, { waitUntil: 'networkidle' })
> await page.locator('#money .recharts-surface').nth(2).waitFor()
> const figure = (i) => page.locator('#money figure').nth(i)
> 
> // 1. Each year: panel, chart readouts and the spoken sentence.
> for (const y of years) {
>   await page.locator(`input[value="${y.year}"]`).check()
>   await page.waitForFunction((name) => [...document.querySelectorAll('#money [data-readout]')].every((el) => el.textContent.startsWith(name)), y.year)
>   const panel = await page.locator('#money [data-panel]').innerText()
>   const readouts = (await page.locator('#money [data-readout]').allTextContents()).map(plain)
>   const spoken = plain(await page.locator('#money [aria-live="polite"]').textContent())
>   if (!y.chosen) {
>     contains(panel, [y.year, 'No figures', 'Missing information'], `${y.year} panel says there are no figures`)
>     report(!/₹|%/.test(panel), `${y.year} panel shows no amount or percentage`)
>     report(readouts.join('|') === `${y.year}: no accounts|${y.year}: no accounts|${y.year}: no margin`, `${y.year} readouts say there are no accounts (${readouts.join('; ')})`)
>     report(spoken === `${y.year}: no accounts in the data`, `${y.year} is announced as having no accounts`)
>     continue
>   }
>   const { revenue, profit, margin, chosen } = y
>   contains(panel, [
>     `Revenue ${short(revenue)} ${exact(revenue)} Filed as ${chosen.revenue} ${chosen.unit}`,
>     `${profit < 0 ? 'Loss' : 'Profit'} ${short(Math.abs(profit))} ${exact(profit)} Filed as ${chosen.profit} ${chosen.unit}`,
>     `Profit margin (calculated) ${percent(margin)}`,
>     chosen.id,
>   ], `${y.year} panel: revenue, profit, margin, filed values and ${chosen.id}`)
>   const note = y.doubtful ? ', needs verification' : y.revised ? ', revised' : ''
>   const expected = [`${y.year}: ${short(revenue)}${note}`, `${y.year}: ${profit < 0 ? 'loss of ' : ''}${short(Math.abs(profit))}${note}`, `${y.year}: ${percent(margin)}${note}`]
>   report(readouts.join('|') === expected.join('|'), `${y.year} chart readouts (${readouts.join('; ')})`)
>   contains(spoken, [`revenue ${short(revenue)}, ${profit < 0 ? 'loss' : 'profit'} ${short(Math.abs(profit))}`], `${y.year} announcement`)
> }
> 
> // 2. The drawn charts: bar heights and dot positions are in proportion to the figures.
> const centre = (box) => box.x + box.width / 2
> for (const [i, measure] of [[0, 'revenue'], [1, 'profit']]) {
>   const columns = await figure(i).locator('rect[data-year]').evaluateAll((list) => list.map((el) => ({ year: el.dataset.year, ...el.getBoundingClientRect().toJSON() })))
>   const bars = await figure(i).locator('.recharts-bar path.recharts-rectangle').evaluateAll((list) => list.map((el) => el.getBoundingClientRect().toJSON()))
>   const zero = await figure(i).locator('.recharts-reference-line line').first().evaluate((el) => el.getBoundingClientRect().y)
>   const placed = bars.map((bar) => ({ bar, y: years.find((v) => v.year === columns.find((c) => centre(bar) >= c.x && centre(bar) < c.x + c.width)?.year) }))
>   report(placed.length === reported.length && placed.every((p) => p.y?.chosen), `${measure} chart draws one bar for each year with accounts, none for the missing year (${placed.length})`)
>   const scale = Math.max(...placed.map((p) => p.bar.height)) / Math.max(...reported.map((y) => Math.abs(y[measure])))
>   const wrong = placed.filter(({ bar, y }) => {
>     const height = Math.max(Math.abs(y[measure]) * scale, 3)
>     const above = bar.y + bar.height / 2 < zero + 1
>     return Math.abs(bar.height - height) > 2 || above !== y[measure] > 0
>   })
>   report(!wrong.length, `${measure} chart: heights follow the figures, losses hang below zero ${wrong.map((p) => `${p.y.year} ${p.bar.height.toFixed(1)}px`).join(', ')}`)
> }
> {
>   const dots = await figure(2).locator('.recharts-line-dots circle').evaluateAll((list) => list.map((el) => ({ x: Number(el.getAttribute('cx')), y: Number(el.getAttribute('cy')) })))
>   const sorted = dots.sort((a, b) => a.x - b.x)
>   report(sorted.length === reported.length, `margin chart has a point for each year with accounts (${sorted.length})`)
>   const [low, high] = [reported.reduce((a, b) => (b.margin < a.margin ? b : a)), reported.reduce((a, b) => (b.margin > a.margin ? b : a))]
>   const [a, b] = [sorted[reported.indexOf(low)], sorted[reported.indexOf(high)]]
>   const slope = (b.y - a.y) / (high.margin - low.margin)
>   report(slope < 0 && sorted.every((dot, i) => Math.abs(a.y + (reported[i].margin - low.margin) * slope - dot.y) < 1.5), 'margin chart: points follow the margins')
> }
> 
> // 3. Tooltips name the value, the number as filed and the filing.
> for (const [i, measure] of [[0, 'revenue'], [1, 'profit'], [2, 'margin']]) {
>   const wrong = []
>   for (const y of years) {
>     const column = figure(i).locator(`rect[data-year="${y.year}"]`)
>     await column.scrollIntoViewIfNeeded()
>     await column.hover()
>     const tip = figure(i).locator('.recharts-tooltip-wrapper')
>     await tip.getByText(`Year ${y.year}`).waitFor({ timeout: 3000 }).catch(() => {})
>     const text = plain(await tip.innerText().catch(() => ''))
>     const parts = !y.chosen
>       ? [`Year ${y.year}`, measure === 'margin' ? 'No margin' : 'No accounts in the data']
>       : measure === 'margin'
>         ? [`Year ${y.year}`, percent(y.margin), `${exact(y.profit)} of ${exact(y.revenue)}`, `Filing ${y.chosen.id}`]
>         : [`Year ${y.year}`, short(y[measure]), exact(y[measure]), `Filed as ${y.chosen[measure]} ${y.chosen.unit}`, `Filing ${y.chosen.id}`]
>     if (!parts.every((part) => text.includes(part))) wrong.push(`${y.year}: "${text}"`)
>   }
>   report(!wrong.length, `${measure} tooltips agree with the source for all ${years.length} years ${wrong.slice(0, 2).join(' ')}`)
> }
> await page.mouse.move(0, 0)
> 
> // 4. The figures table and the change table.
> await page.locator('#money summary', { hasText: 'View as table' }).click()
> const rows = (await page.locator('#money [role="region"] tbody tr').evaluateAll((list) => list.map((tr) => [...tr.children].map((c) => c.innerText)))).map((r) => r.map(plain))
> report(rows.length === years.length, `the figures table has a row for each of ${years.length} years`)
> for (const [i, y] of years.entries()) {
>   const expected = y.chosen
>     ? [y.year, short(y.revenue), short(y.profit), percent(y.margin), y.chosen.id, y.doubtful ? 'Needs verification' : y.revised ? 'Revised' : '']
>     : [y.year, '—', '—', '—', '—', 'Missing information']
>   const got = (rows[i] ?? []).map((cell) => cell.replace(/^Filing /, '').replace(/—\s*No figure/, '—'))
>   report(got.join('|') === expected.join('|'), `table row ${y.year}: ${got.join(' | ')}`)
> }
> const changes = (await page.locator('table[aria-labelledby="changes-title"] tbody tr').allInnerTexts()).map(plain)
> for (const [i, y] of years.slice(1).entries()) {
>   const before = years[i]
>   const usable = (v) => v.chosen && !v.doubtful
>   const parts = [y.year]
>   if (usable(y) && usable(before)) {
>     const growth = (y.revenue - before.revenue) / before.revenue
>     parts.push(`${growth > 0 ? 'Up' : 'Down'} ${percent(Math.abs(growth))}`)
>     const move = y.profit - before.profit
>     const amount = short(Math.abs(move))
>     parts.push(before.profit <= 0 && y.profit > 0 ? `Loss to profit, up ${amount}` : before.profit >= 0 && y.profit < 0 ? `Profit to loss, down ${amount}` : `${move > 0 ? 'Up' : 'Down'} ${amount}`)
>   } else parts.push('Not compared')
>   const text = changes[i] ?? ''
>   report(parts.every((part) => text.includes(part)) && (parts[1] !== 'Not compared' || !/%|₹/.test(text)), `change to ${y.year}: ${text}`)
> }
> 
> // 5. Headline sentences.
> const latest = reported.at(-1)
> const earlier = reported.filter((y) => !y.doubtful).at(-2)
> const losses = reported.filter((y) => y.profit < 0).map((y) => y.year)
> contains(await page.locator('main').innerText(), [
>   `In ${latest.year} it made ${short(latest.profit)} profit on ${short(latest.revenue)} of revenue.`,
>   `About ₹${Math.round(latest.margin * 100)} of every ₹100 was profit.`,
>   `Revenue up ${percent(latest.revenue / earlier.revenue - 1)} over two years, from ${short(earlier.revenue)} in ${earlier.year}.`,
>   `Profit in ${reported.length - losses.length} of ${reported.length} reported years. Losses in ${losses.join(' and ')}.`,
> ], 'opening: latest result, margin, direction and profit record')
> 
> // 6. The timeline's figures and events.
> const timeline = await page.locator('#events').evaluate((el) => el.textContent)
> for (const y of reported) {
>   const entry = await page.locator(`#event-results-${y.year}`).evaluate((el) => el.textContent)
>   const result = y.profit >= 0 ? `made a profit of ${short(y.profit)}` : `made a loss of ${short(-y.profit)}`
>   contains(entry, [`Revenue was ${short(y.revenue)} and the company ${result}.`], `timeline ${y.year}`)
> }
> const one = (form) => records.find((r) => r.form === form)
> const allotment = one('Share allotment')
> contains(timeline, [
>   `capital of ${short(one('Incorporation').capital_inr)}`,
>   `${indian(String(allotment.shares))} shares were issued. That is about ${short(Math.round(allotment.raised_inr / allotment.shares))} a share (calculated).`,
>   `${short(allotment.raised_inr)} raised by issuing shares`,
>   `A ${short(one('Loan registered').amount_inr)} loan is registered`,
>   `A ${short(one('Loan repaid').amount_inr)} loan is recorded as repaid`,
> ], 'timeline: capital, shares and loans')
> const holders = records.filter((r) => r.form === 'Annual return').map((r) => r.shareholders)
> contains(timeline, [`Shareholders go from ${holders[0]} to ${holders.at(-1)}`], 'timeline: shareholders')
> const days = Math.round((Date.parse(iso(one('Loan registered').filed)) - Date.parse(iso(one('Loan repaid').filed))) / 864e5)
> contains(await page.locator('#checks').evaluate((el) => el.textContent), [`${days} days before`, `Revenue is filed as ${short(years.find((y) => y.doubtful).revenue)}`], 'findings: the loan gap in days and the doubtful revenue')
> 
> // 7. Record map: a link for every year that has the record, and no other.
> const linked = await page.locator('#checks table:visible a').evaluateAll((list) => list.map((a) => a.getAttribute('href').replace('#filing-', '')))
> const mapped = [...reported.map((y) => y.chosen.id), ...records.filter((r) => r.form === 'Annual return').map((r) => r.id)]
> report(linked.sort().join() === mapped.sort().join(), `record map links exactly the ${mapped.length} filings behind its cells`)
> 
> // 8. The filing list: every record, newest first, shown exactly as filed.
> const asFiled = (record) => Object.entries(record).map(([key, value]) => `${key}=${JSON.stringify(value)}`).join(';')
> const fields = (locator) => locator.evaluate((dl) => [...dl.children].map((row) => `${row.querySelector('dt').textContent}=${row.querySelector('dd').textContent}`).join(';'))
> const newest = records.map((record, index) => ({ record, index })).sort((a, b) => iso(b.record.filed).localeCompare(iso(a.record.filed)) || b.index - a.index)
> const buttons = page.locator('#filings li > button')
> report((await buttons.count()) === records.length, `the list has all ${records.length} records`)
> const listProblems = []
> for (const [i, { record, index }] of newest.entries()) {
>   const button = buttons.nth(i)
>   const label = plain(await button.textContent())
>   const expected = [day(record.filed), record.form, record.id, record.financial_year ?? '—']
>   if ((await button.getAttribute('id')) !== `row-${index}` || !expected.every((part) => label.includes(part))) listProblems.push(`row ${index + 1}: "${label}"`)
>   await button.click()
>   const panel = page.locator(`#record-${index}`)
>   if ((await fields(panel.locator('dl').first())) !== asFiled(record)) listProblems.push(`row ${index + 1} fields differ`)
>   if (record.unit) {
>     const text = plain(await panel.innerText())
>     for (const part of [`Revenue in rupees ${exact(rupees(record.revenue, record.unit))}`, `Profit in rupees ${exact(rupees(record.profit, record.unit))}`]) {
>       if (!text.includes(part)) listProblems.push(`row ${index + 1} lacks "${part}"`)
>     }
>   }
>   await button.click()
> }
> report(!listProblems.length, `each row is in order and shows its record as filed, with rupee values ${listProblems.slice(0, 3).join('; ')}`)
> 
> // 9. Every source reference on the page opens the records it names.
> await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
> const references = page.locator('button[aria-expanded]', { hasText: 'Source filing' })
> const count = await references.count()
> const wrong = []
> for (let i = 0; i < count; i++) {
>   const button = references.nth(i)
>   const id = plain(await button.locator('[translate="no"]').textContent())
>   if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
>   const shown = await page.locator(`[id="${await button.getAttribute('aria-controls')}"] dl`).all()
>   const matching = records.filter((r) => r.id === id)
>   const got = await Promise.all(shown.map(fields))
>   if (!matching.length || got.join('~') !== matching.map(asFiled).join('~')) wrong.push(id)
> }
> report(count > 0 && !wrong.length, `all ${count} source references open the records they name, as filed ${wrong.slice(0, 4).join(', ')}`)
> const prose = await page.locator('main').evaluate((main) => {
>   const copy = main.cloneNode(true)
>   copy.querySelectorAll('dl, svg').forEach((el) => el.remove())
>   return copy.textContent
> })
> report(!/NaN|undefined|Infinity|\[object|₹0(?![.,\d])/.test(prose), 'no broken or zero-filled value anywhere in the text')
> 
> report(logs.length === 0, `console clean ${logs.slice(0, 3).join(' | ')}`)
> await browser.close()
> console.log(problems ? `${problems} problem(s)` : 'all checks passed')
> process.exit(problems ? 1 : 0)
=== journeys
1,340c1,342
< // Whole journeys through the integrated page, on a desktop and a phone, in the installed Microsoft Edge.
< // Start the server first: npm run build && npm run preview
< // Run: node scripts/qa/check-journeys.mjs [screenshotDir]
< import { AxeBuilder } from '@axe-core/playwright'
< import { existsSync } from 'node:fs'
< import { chromium } from 'playwright-core'
< 
< const url = 'http://localhost:4173/'
< const shots = process.argv[2]
< const browser = await chromium.launch({ channel: 'msedge' })
< let problems = 0
< const report = (ok, message) => {
<   if (!ok) problems++
<   console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
< }
< 
< async function journeys(name, options) {
<   const context = await browser.newContext({ ...options, reducedMotion: 'reduce' })
<   const phone = !!options.hasTouch
<   const logs = []
<   const open = async (target = url) => {
<     const page = await context.newPage()
<     page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
<     page.on('pageerror', (e) => logs.push(e.message))
<     await page.goto(target, { waitUntil: 'networkidle' })
<     await page.locator('#money .recharts-surface').nth(2).waitFor()
<     return page
<   }
<   const check = (ok, message) => report(ok, `${name}: ${message}`)
<   const press = (locator) => (phone ? locator.tap() : locator.click())
<   const settle = (page) => page.waitForTimeout(350)
<   const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY))
<   const panel = (page) => page.locator('#money [data-panel] h3').textContent()
<   const focusedText = (page) => page.evaluate(() => document.activeElement?.textContent ?? '')
<   const onScreen = (locator) => locator.first().evaluate((el) => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0)
<   const openRecords = (page) => page.locator('#filings button[aria-expanded="true"]')
<   const record = (page) => page.locator('#filings [id^="record-"]:visible').first()
<   const finding = (page, code) => page.locator(`li[id^="finding-${code}"]`)
<   const has = (text, ...parts) => parts.every((part) => text.replaceAll('\u00a0', ' ').includes(part))
<   /** The classification heading a finding is listed under. */
<   const groupOf = (page, code) => finding(page, code).evaluate((li) => li.closest('ul').parentElement.querySelector('h3').textContent)
<   /** What a source reference shows once opened, or '' while it is closed. */
<   const sourcePanel = async (page, button) => {
<     const target = page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)
<     return (await target.isVisible()) ? target.innerText() : ''
<   }
<   const noSideScroll = async (page, where) => check((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `no horizontal scroll (${where})`)
< 
<   // 1. A first visit: who, how it is doing, and what to be careful about. Phones are checked in `openings`.
<   let page = await open()
<   if (!phone) {
<     for (const [what, locator] of [
<       ['the company name', page.locator('h1')],
<       ['the latest result', page.getByText(/^In 2024-25 it made/)],
<       ['the direction', page.getByText(/^Revenue up 76\.3%/)],
<       ['what needs verification', page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })],
<     ]) check(await onScreen(locator), `first screen shows ${what}`)
<   }
<   const order = await page.locator('main section[id]').evaluateAll((list) => list.map((s) => s.id).filter((id) => ['money', 'events', 'checks', 'filings', 'method', 'summing-up'].includes(id)))
<   check(order.join() === 'money,events,checks,filings,method,summing-up', `sections are in reading order (${order.join(' > ')})`)
<   if (shots) {
<     await page.screenshot({ path: `${shots}/${name}-first-screen.png` })
<     await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true })
<   }
< 
<   // 2. Chart to source filing, and back again.
<   await press(page.locator('#money rect[data-year="2022-23"]').first())
<   await settle(page)
<   check((await panel(page)) === '2022-23', 'a chart column selects its year')
<   const figures = await page.locator('#money [data-panel]').innerText()
<   check(has(figures, '₹6,38,00,000', '₹54,00,000'), 'the panel shows revenue and profit in rupees')
<   check(has(figures, 'Filed as 6.38 crores', 'Filed as 0.54 crores'), 'and the numbers and unit as filed')
<   if (!phone) {
<     await page.locator('#money rect[data-year="2022-23"]').nth(2).hover()
<     const tip = await page.locator('#money figure').nth(2).innerText()
<     check(has(tip, '₹54,00,000 of ₹6,38,00,000', 'Filing S1204'), 'the margin tooltip shows what was divided, and the filing')
<   }
<   const sourceButton = page.locator('#money [data-panel]').getByRole('button', { name: /S1204/ })
<   await press(sourceButton)
<   check(has(await sourcePanel(page, sourceButton), '"crores"', '6.38', 'Revenue ₹6,38,00,000, profit ₹54,00,000'), 'the source opens with filed and converted values')
<   const show = page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' })
<   await show.scrollIntoViewIfNeeded()
<   let before = await scrollY(page)
<   await press(show)
<   await settle(page)
<   check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'the source link opens and focuses the filing')
<   await page.goBack()
<   await settle(page)
<   check(Math.abs((await scrollY(page)) - before) < 5 && (await panel(page)) === '2022-23', `Back returns to the chart and year (${before} → ${await scrollY(page)})`)
<   check((await focusedText(page)).includes('Show in all filings'), 'Back returns the keyboard to the link that was followed')
<   await press(show)
<   await settle(page)
<   const detail = await record(page).innerText()
<   check(has(detail, 'As filed', '"crores"', 'Read by this page', '29 Oct 2023', '₹6,38,00,000'), 'the record shows original fields beside what was read from them')
<   await page.locator('input[value="2018-19"]').check()
<   await press(record(page).getByRole('link', { name: 'Revenue and profit for 2022-23' }))
<   await settle(page)
<   check((await panel(page)) === '2022-23' && (await onScreen(page.locator('#money-title'))), 'the record leads back to its year in the charts')
<   const events = page.locator('#money [data-panel]').getByRole('link', { name: /events? this year/ })
<   await press(events)
<   await settle(page)
<   check(await onScreen(page.locator('#events-2022-23')), '"events this year" leads to the timeline')
<   await press(openRecords(page).first())
<   check((await openRecords(page).count()) === 0, 'an opened record can be closed again')
<   await page.close()
< 
<   // 3. The missing year.
<   page = await open()
<   await page.locator('input[value="2020-21"]').check()
<   check(await page.locator('#money [data-panel]').getByText('No figures').isVisible(), 'the missing year has no figures, not zeros')
<   const gap = finding(page, 'missing-year')
<   await press(gap.locator('summary'))
<   check((await gap.innerText()).includes('never shown as zero'), 'its finding says it is not zero')
<   await press(gap.getByRole('link', { name: /See 2020.21 in the charts/ }))
<   await settle(page)
<   check((await panel(page)) === '2020-21', 'the finding leads back to the year')
<   check((await groupOf(page, 'missing-year')) === 'Missing information', 'it is classified as missing information')
<   const map = page.locator('#checks table:visible')
<   // Eight years of accounts and three annual returns; every other cell must not be a link.
<   check((await map.locator('a').count()) === 11, 'the record map links only the cells that have a filing')
<   await press(map.locator('a[href="#filing-S1129"]'))
<   await settle(page)
<   check((await focusedText(page)).includes('S1129'), 'a record map cell opens its filing')
<   await noSideScroll(page, 'missing year')
<   await page.close()
< 
<   // 4. The revised accounts.
<   page = await open()
<   await page.locator('input[value="2021-22"]').check()
<   await press(page.locator('#money [data-panel] summary'))
<   const changed = await page.locator('#money [data-panel] details').innerText()
<   check(has(changed, 'First filed: revenue ₹4,02,90,000, profit ₹31,50,000', 'Revised: revenue ₹4,12,90,000, profit ₹29,80,000', 'S1166'), 'the year shows both sets of figures and the original filing')
<   check((await groupOf(page, 'revised-accounts')) === 'Confirmed in the records', 'the revision is classified as confirmed')
<   await press(finding(page, 'revised-accounts').locator('summary'))
<   await press(finding(page, 'revised-accounts').getByRole('button', { name: /S1171/ }))
<   await press(finding(page, 'revised-accounts').getByRole('link', { name: 'Show in all filings' }).first())
<   await settle(page)
<   check((await record(page).innerText()).includes('Replaces S1166'), 'the revised filing says what it replaces')
<   await press(record(page).locator('a[href^="#row-"]').first())
<   await settle(page)
<   check((await focusedText(page)).includes('S1166') && (await openRecords(page).count()) === 2, 'and links to the original, which says it was replaced')
<   await page.close()
< 
<   // 5. The unusual year, from the timeline.
<   page = await open()
<   const entry = page.locator('#event-results-2023-24')
<   await press(entry.locator('summary'))
<   check((await entry.innerText()).includes('Why it matters'), 'the timeline entry explains why it matters')
<   const supporting = entry.getByRole('button', { name: /S1239/ })
<   check((await sourcePanel(page, supporting)) === '', 'the supporting filing starts closed')
<   await press(supporting)
<   check(has(await sourcePanel(page, supporting), '"lakhs"', '8.91', 'Revenue ₹8,91,000, profit ₹77,000'), 'it opens in place with its filed value and unit')
<   const link = entry.getByRole('link', { name: 'Show in all filings' })
<   await link.scrollIntoViewIfNeeded()
<   before = await scrollY(page)
<   await press(link)
<   await settle(page)
<   await page.goBack()
<   await settle(page)
<   check(Math.abs((await scrollY(page)) - before) < 5 && (await entry.evaluate((d) => d.open)), 'Back returns to the open timeline entry')
<   await press(finding(page, 'scale-outlier').locator('summary'))
<   check((await finding(page, 'scale-outlier').innerText()).includes('does not prove'), 'the finding leaves the cause open')
<   check((await groupOf(page, 'scale-outlier')) === 'Needs verification', 'it is classified as needing verification')
<   await noSideScroll(page, 'unusual year')
<   await page.close()
< 
<   // 6 and 7. The loan finding, to a filing, to the finding again.
<   page = await open()
<   const loan = finding(page, 'loan-order')
<   await press(loan.locator('summary'))
<   check((await loan.innerText()).includes('two separate loans'), 'the loan finding offers both explanations')
<   check((await groupOf(page, 'loan-order')) === 'Needs verification', 'it is classified as needing verification, not confirmed')
<   check((await loan.getByRole('button', { name: /S1190|S1102/ }).count()) === 2, 'and cites both affected records')
<   await press(loan.getByRole('button', { name: /S1190/ }))
<   const toFiling = loan.getByRole('link', { name: 'Show in all filings' }).first()
<   await toFiling.scrollIntoViewIfNeeded()
<   before = await scrollY(page)
<   await press(toFiling)
<   await settle(page)
<   check((await record(page).innerText()).includes('Loan repaid before it was registered'), 'the filing names the finding')
<   await page.goBack()
<   await settle(page)
<   check(Math.abs((await scrollY(page)) - before) < 5 && (await loan.locator('details').evaluate((d) => d.open)), 'Back returns to the open finding')
<   await press(toFiling)
<   await settle(page)
<   await press(record(page).locator('a[href^="#finding-loan"]'))
<   await settle(page)
<   check(await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-loan-order') ?? false), 'the filing links back to the finding')
<   await page.close()
< 
<   // A repeated filing: each row says which one is counted.
<   page = await open(`${url}#filing-S1081`)
<   await settle(page)
<   const repeats = await page.locator('#filings [id^="record-"]:visible').allInnerTexts()
<   check(repeats.length === 2 && repeats.filter((t) => t.includes('Counted once')).length === 1 && repeats.filter((t) => t.includes('The other one is counted')).length === 1, 'a repeated filing is explained on both rows')
<   const fromRecord = page.locator('#filings [id^="record-"]:visible a[href^="#event-"]').first()
<   await press(fromRecord)
<   await settle(page)
<   check((await page.locator('#events details[open]').count()) === 1, 'a record leads back to the timeline entry that used it')
<   await press(page.locator('#summing-up').getByRole('link', { name: 'See the detail' }))
<   await settle(page)
<   check(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See the detail" in the summing up leads to the findings')
<   await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
<   check((await page.locator('details:not([open])').count()) === 0, 'printing opens every folded section')
<   await page.close()
< 
<   // The address and the figures agree after Back and Forward.
<   page = await open(`${url}?year=2018-19`)
<   await press(page.locator('#money table a[href="#filing-S1129"]').first())
<   await settle(page)
<   await page.locator('input[value="2022-23"]').check()
<   await page.goBack()
<   await settle(page)
<   check((await panel(page)) === '2018-19' && page.url().endsWith('?year=2018-19'), 'Back restores the year in the address')
<   await page.goForward()
<   await settle(page)
<   check((await panel(page)) === '2022-23' && page.url().includes('year=2022-23'), 'Forward restores it again')
<   await page.close()
< 
<   // Direct links, as someone would share them.
<   for (const [hash, target] of [
<     ['#checks', '#checks-title'],
<     ['#money', '#money-title'],
<     ['#finding-scale-outlier-17', '#finding-scale-outlier-17 details[open]'],
<     ['#event-results-2023-24', '#event-results-2023-24[open]'],
<     ['#events-2019-20', '#events-2019-20'],
<     ['#filing-S1171', '#filings button[aria-expanded="true"]'],
<     ['#summing-up', '#summing-up-title'],
<   ]) {
<     page = await open(url + hash)
<     await page.waitForTimeout(600)
<     check((await page.locator(target).count()) > 0 && (await onScreen(page.locator(target))), `direct link ${hash} arrives`)
<     await page.close()
<   }
< 
<   // Ctrl, Shift and middle clicks open a new tab and leave this one where it was.
<   if (!phone) {
<     for (const how of ['Control', 'Shift', 'middle']) {
<       page = await open()
<       await press(finding(page, 'missing-year').locator('summary'))
<       const toCharts = finding(page, 'missing-year').getByRole('link', { name: /See 2020.21 in the charts/ })
<       const startYear = await panel(page)
<       const popup = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)
<       await toCharts.click(how === 'middle' ? { button: 'middle' } : { modifiers: [how] })
<       const opened = await popup
<       await settle(page)
<       check((await panel(page)) === startYear && !new URL(page.url()).searchParams.has('year'), `${how}-click leaves this tab on ${startYear}`)
<       check(opened !== null, `${how}-click opens a new tab`)
<       if (opened) {
<         await opened.waitForLoadState('networkidle')
<         const shown = await opened.locator('#money [data-panel] h3').first().textContent({ timeout: 10000 }).catch(() => '')
<         check(shown === '2020-21', `and that tab shows 2020-21 (${shown})`)
<         await opened.close()
<       }
<       await page.close()
<     }
<   }
< 
<   // 9. Information that is not there.
<   page = await open(`${url}#filing-S9999`)
<   await settle(page)
<   check((await page.locator('#filings [role="alert"]').innerText()).includes('no filing “S9999”'), 'a link to a filing that does not exist says so')
<   check(await onScreen(page.locator('#filings [role="alert"]')), 'and takes the reader to the list')
<   await page.close()
< 
<   // A filter chosen before an unknown link must not hide records under a message that says all are listed.
<   page = await open(`${url}#filing-S9999`)
<   await settle(page)
<   await page.getByLabel('Filing type').selectOption({ index: 1 })
<   check((await page.locator('#filings [role="alert"]').count()) === 0, 'choosing a filing type clears the "no filing" message')
<   await page.evaluate(() => (location.hash = '#filing-S9998'))
<   await settle(page)
<   const [shownCount, totalCount] = (await page.locator('#filings p[role="status"]').first().innerText()).match(/\d+/g).map(Number)
<   check((await page.getByLabel('Filing type').inputValue()) === 'All types' && shownCount === totalCount, `another unknown link lists every record again (${shownCount} of ${totalCount})`)
<   await page.close()
< 
<   // Browsers encode some characters in an address; the record must still be found.
<   page = await open(`${url}#filing-S%31204`)
<   await settle(page)
<   check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'an encoded filing address opens its record')
<   await page.close()
< 
<   // A very long ID in the address must wrap, not widen the page.
<   page = await open(`${url}#filing-${'S'.repeat(200)}`)
<   await settle(page)
<   await noSideScroll(page, 'a 200-character filing ID in the address')
<   check((await page.locator('#filings [role="alert"]').count()) === 1, 'and it is still reported as not in the data')
<   await page.close()
< 
<   const broken = await context.newPage()
<   await broken.route('**/Charts-*.js', (route) => route.abort())
<   await broken.goto(url, { waitUntil: 'networkidle' })
<   check(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'a chart that cannot load leaves a table')
<   await broken.close()
< 
<   // 8. The whole page, everything open.
<   page = await open()
<   await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
<   const closed = page.locator('button[aria-expanded="false"]:visible')
<   while (await closed.count()) await closed.first().click()
<   await noSideScroll(page, 'everything open')
<   const axe = await new AxeBuilder({ page }).analyze()
<   check(axe.violations.length === 0, `axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}`).join(', ') || 'no violations'})`)
< 
<   check(logs.length === 0, `console clean ${logs.join(' | ')}`)
<   await context.close()
< }
< 
< /* Heights are those of common phones at each width. */
< async function openings() {
<   for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
<     const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
<     await page.goto(url, { waitUntil: 'networkidle' })
<     await page.evaluate(() => document.fonts.ready)
<     const sentence = page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })
<     const box = await sentence.evaluate((el) => ({ bottom: Math.round(el.getBoundingClientRect().bottom), cut: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 }))
<     report((await sentence.count()) === 1 && !box.cut && box.bottom <= height, `${width}x${height}: the whole missing-data sentence is on the first screen (ends at ${box.bottom})`)
<     const link = page.getByRole('link', { name: 'See what needs verification' })
<     report((await link.count()) === 1 && (await link.evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: so is its link`)
<     report((await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: and the latest result`)
<     report((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${width}x${height}: no horizontal scroll`)
<     if (shots) await page.screenshot({ path: `${shots}/opening-${width}.png` })
<     await page.close()
<   }
< }
< 
< await openings()
< 
< // The development preview must not be part of the built site. The local server answers any unknown address with the story page.
< const unknown = await (await browser.newContext()).newPage()
< await unknown.goto(`${url}design-system.html`, { waitUntil: 'networkidle' })
< report(!existsSync('dist/design-system.html') && (await unknown.title()).startsWith('Tarangini') && (await unknown.getByRole('radio', { name: 'Exact' }).count()) === 0, 'the design-system preview is not in the production build')
< await unknown.context().close()
< 
< await journeys('desktop', { viewport: { width: 1280, height: 800 } })
< await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
< 
< await browser.close()
< console.log(problems ? `${problems} problem(s)` : 'all checks passed')
< process.exit(problems ? 1 : 0)
---
> import { createRequire as __cr } from 'node:module'
> const __req = __cr('file:///[PROJECT FOLDER]/package.json')
> const __pw = __req('playwright-core')
> const ENGINE = process.env.ENGINE ?? 'chromium'
> const BASE = '[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/browsers'
> const chromium = ENGINE === 'firefox' ? __pw.firefox : ENGINE === 'webkit' ? __pw.webkit : __pw.chromium
> const LAUNCH = ENGINE === 'firefox' ? { executablePath: BASE + '/firefox-1589/firefox/firefox.exe', timeout: 60000 }
>   : ENGINE === 'webkit' ? { executablePath: BASE + '/webkit-2413/Playwright.exe', timeout: 60000 }
>   : { channel: 'msedge' }
> const { AxeBuilder } = __req('@axe-core/playwright')
> // Whole journeys through the integrated page, on a desktop and a phone, in the installed Microsoft Edge.
> // Start the server first: npm run build && npm run preview
> // Run: node scripts/qa/check-journeys.mjs [screenshotDir]
> import { existsSync } from 'node:fs'
> 
> const url = 'http://localhost:4173/'
> const shots = process.argv[2]
> const browser = await chromium.launch(LAUNCH)
> let problems = 0
> const report = (ok, message) => {
>   if (!ok) problems++
>   console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
> }
> 
> async function journeys(name, options) {
>   const context = await browser.newContext({ ...options, reducedMotion: 'reduce' })
>   const phone = !!options.hasTouch
>   const logs = []
>   const open = async (target = url) => {
>     const page = await context.newPage()
>     page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
>     page.on('pageerror', (e) => logs.push(e.message))
>     await page.goto(target, { waitUntil: 'networkidle' })
>     await page.locator('#money .recharts-surface').nth(2).waitFor()
>     return page
>   }
>   const check = (ok, message) => report(ok, `${name}: ${message}`)
>   const press = (locator) => (phone ? locator.tap() : locator.click())
>   const settle = (page) => page.waitForTimeout(350)
>   const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY))
>   const panel = (page) => page.locator('#money [data-panel] h3').textContent()
>   const focusedText = (page) => page.evaluate(() => document.activeElement?.textContent ?? '')
>   const onScreen = (locator) => locator.first().evaluate((el) => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0)
>   const openRecords = (page) => page.locator('#filings button[aria-expanded="true"]')
>   const record = (page) => page.locator('#filings [id^="record-"]:visible').first()
>   const finding = (page, code) => page.locator(`li[id^="finding-${code}"]`)
>   const has = (text, ...parts) => parts.every((part) => text.replaceAll('\u00a0', ' ').includes(part))
>   /** The classification heading a finding is listed under. */
>   const groupOf = (page, code) => finding(page, code).evaluate((li) => li.closest('ul').parentElement.querySelector('h3').textContent)
>   /** What a source reference shows once opened, or '' while it is closed. */
>   const sourcePanel = async (page, button) => {
>     const target = page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)
>     return (await target.isVisible()) ? target.innerText() : ''
>   }
>   const noSideScroll = async (page, where) => check((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `no horizontal scroll (${where})`)
> 
>   // 1. A first visit: who, how it is doing, and what to be careful about. Phones are checked in `openings`.
>   let page = await open()
>   if (!phone) {
>     for (const [what, locator] of [
>       ['the company name', page.locator('h1')],
>       ['the latest result', page.getByText(/^In 2024-25 it made/)],
>       ['the direction', page.getByText(/^Revenue up 76\.3%/)],
>       ['what needs verification', page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })],
>     ]) check(await onScreen(locator), `first screen shows ${what}`)
>   }
>   const order = await page.locator('main section[id]').evaluateAll((list) => list.map((s) => s.id).filter((id) => ['money', 'events', 'checks', 'filings', 'method', 'summing-up'].includes(id)))
>   check(order.join() === 'money,events,checks,filings,method,summing-up', `sections are in reading order (${order.join(' > ')})`)
>   if (shots) {
>     await page.screenshot({ path: `${shots}/${name}-first-screen.png` })
>     await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true })
>   }
> 
>   // 2. Chart to source filing, and back again.
>   await press(page.locator('#money rect[data-year="2022-23"]').first())
>   await settle(page)
>   check((await panel(page)) === '2022-23', 'a chart column selects its year')
>   const figures = await page.locator('#money [data-panel]').innerText()
>   check(has(figures, '₹6,38,00,000', '₹54,00,000'), 'the panel shows revenue and profit in rupees')
>   check(has(figures, 'Filed as 6.38 crores', 'Filed as 0.54 crores'), 'and the numbers and unit as filed')
>   if (!phone) {
>     await page.locator('#money rect[data-year="2022-23"]').nth(2).hover()
>     const tip = await page.locator('#money figure').nth(2).innerText()
>     check(has(tip, '₹54,00,000 of ₹6,38,00,000', 'Filing S1204'), 'the margin tooltip shows what was divided, and the filing')
>   }
>   const sourceButton = page.locator('#money [data-panel]').getByRole('button', { name: /S1204/ })
>   await press(sourceButton)
>   check(has(await sourcePanel(page, sourceButton), '"crores"', '6.38', 'Revenue ₹6,38,00,000, profit ₹54,00,000'), 'the source opens with filed and converted values')
>   const show = page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' })
>   await show.scrollIntoViewIfNeeded()
>   let before = await scrollY(page)
>   await press(show)
>   await settle(page)
>   check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'the source link opens and focuses the filing')
>   await page.goBack()
>   await settle(page)
>   check(Math.abs((await scrollY(page)) - before) < 5 && (await panel(page)) === '2022-23', `Back returns to the chart and year (${before} → ${await scrollY(page)})`)
>   check((await focusedText(page)).includes('Show in all filings'), 'Back returns the keyboard to the link that was followed')
>   await press(show)
>   await settle(page)
>   const detail = await record(page).innerText()
>   check(has(detail, 'As filed', '"crores"', 'Read by this page', '29 Oct 2023', '₹6,38,00,000'), 'the record shows original fields beside what was read from them')
>   await page.locator('input[value="2018-19"]').check()
>   await press(record(page).getByRole('link', { name: 'Revenue and profit for 2022-23' }))
>   await settle(page)
>   check((await panel(page)) === '2022-23' && (await onScreen(page.locator('#money-title'))), 'the record leads back to its year in the charts')
>   const events = page.locator('#money [data-panel]').getByRole('link', { name: /events? this year/ })
>   await press(events)
>   await settle(page)
>   check(await onScreen(page.locator('#events-2022-23')), '"events this year" leads to the timeline')
>   await press(openRecords(page).first())
>   check((await openRecords(page).count()) === 0, 'an opened record can be closed again')
>   await page.close()
> 
>   // 3. The missing year.
>   page = await open()
>   await page.locator('input[value="2020-21"]').check()
>   check(await page.locator('#money [data-panel]').getByText('No figures').isVisible(), 'the missing year has no figures, not zeros')
>   const gap = finding(page, 'missing-year')
>   await press(gap.locator('summary'))
>   check((await gap.innerText()).includes('never shown as zero'), 'its finding says it is not zero')
>   await press(gap.getByRole('link', { name: /See 2020.21 in the charts/ }))
>   await settle(page)
>   check((await panel(page)) === '2020-21', 'the finding leads back to the year')
>   check((await groupOf(page, 'missing-year')) === 'Missing information', 'it is classified as missing information')
>   const map = page.locator('#checks table:visible')
>   // Eight years of accounts and three annual returns; every other cell must not be a link.
>   check((await map.locator('a').count()) === 11, 'the record map links only the cells that have a filing')
>   await press(map.locator('a[href="#filing-S1129"]'))
>   await settle(page)
>   check((await focusedText(page)).includes('S1129'), 'a record map cell opens its filing')
>   await noSideScroll(page, 'missing year')
>   await page.close()
> 
>   // 4. The revised accounts.
>   page = await open()
>   await page.locator('input[value="2021-22"]').check()
>   await press(page.locator('#money [data-panel] summary'))
>   const changed = await page.locator('#money [data-panel] details').innerText()
>   check(has(changed, 'First filed: revenue ₹4,02,90,000, profit ₹31,50,000', 'Revised: revenue ₹4,12,90,000, profit ₹29,80,000', 'S1166'), 'the year shows both sets of figures and the original filing')
>   check((await groupOf(page, 'revised-accounts')) === 'Confirmed in the records', 'the revision is classified as confirmed')
>   await press(finding(page, 'revised-accounts').locator('summary'))
>   await press(finding(page, 'revised-accounts').getByRole('button', { name: /S1171/ }))
>   await press(finding(page, 'revised-accounts').getByRole('link', { name: 'Show in all filings' }).first())
>   await settle(page)
>   check((await record(page).innerText()).includes('Replaces S1166'), 'the revised filing says what it replaces')
>   await press(record(page).locator('a[href^="#row-"]').first())
>   await settle(page)
>   check((await focusedText(page)).includes('S1166') && (await openRecords(page).count()) === 2, 'and links to the original, which says it was replaced')
>   await page.close()
> 
>   // 5. The unusual year, from the timeline.
>   page = await open()
>   const entry = page.locator('#event-results-2023-24')
>   await press(entry.locator('summary'))
>   check((await entry.innerText()).includes('Why it matters'), 'the timeline entry explains why it matters')
>   const supporting = entry.getByRole('button', { name: /S1239/ })
>   check((await sourcePanel(page, supporting)) === '', 'the supporting filing starts closed')
>   await press(supporting)
>   check(has(await sourcePanel(page, supporting), '"lakhs"', '8.91', 'Revenue ₹8,91,000, profit ₹77,000'), 'it opens in place with its filed value and unit')
>   const link = entry.getByRole('link', { name: 'Show in all filings' })
>   await link.scrollIntoViewIfNeeded()
>   before = await scrollY(page)
>   await press(link)
>   await settle(page)
>   await page.goBack()
>   await settle(page)
>   check(Math.abs((await scrollY(page)) - before) < 5 && (await entry.evaluate((d) => d.open)), 'Back returns to the open timeline entry')
>   await press(finding(page, 'scale-outlier').locator('summary'))
>   check((await finding(page, 'scale-outlier').innerText()).includes('does not prove'), 'the finding leaves the cause open')
>   check((await groupOf(page, 'scale-outlier')) === 'Needs verification', 'it is classified as needing verification')
>   await noSideScroll(page, 'unusual year')
>   await page.close()
> 
>   // 6 and 7. The loan finding, to a filing, to the finding again.
>   page = await open()
>   const loan = finding(page, 'loan-order')
>   await press(loan.locator('summary'))
>   check((await loan.innerText()).includes('two separate loans'), 'the loan finding offers both explanations')
>   check((await groupOf(page, 'loan-order')) === 'Needs verification', 'it is classified as needing verification, not confirmed')
>   check((await loan.getByRole('button', { name: /S1190|S1102/ }).count()) === 2, 'and cites both affected records')
>   await press(loan.getByRole('button', { name: /S1190/ }))
>   const toFiling = loan.getByRole('link', { name: 'Show in all filings' }).first()
>   await toFiling.scrollIntoViewIfNeeded()
>   before = await scrollY(page)
>   await press(toFiling)
>   await settle(page)
>   check((await record(page).innerText()).includes('Loan repaid before it was registered'), 'the filing names the finding')
>   await page.goBack()
>   await settle(page)
>   check(Math.abs((await scrollY(page)) - before) < 5 && (await loan.locator('details').evaluate((d) => d.open)), 'Back returns to the open finding')
>   await press(toFiling)
>   await settle(page)
>   await press(record(page).locator('a[href^="#finding-loan"]'))
>   await settle(page)
>   check(await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-loan-order') ?? false), 'the filing links back to the finding')
>   await page.close()
> 
>   // A repeated filing: each row says which one is counted.
>   page = await open(`${url}#filing-S1081`)
>   await settle(page)
>   const repeats = await page.locator('#filings [id^="record-"]:visible').allInnerTexts()
>   check(repeats.length === 2 && repeats.filter((t) => t.includes('Counted once')).length === 1 && repeats.filter((t) => t.includes('The other one is counted')).length === 1, 'a repeated filing is explained on both rows')
>   const fromRecord = page.locator('#filings [id^="record-"]:visible a[href^="#event-"]').first()
>   await press(fromRecord)
>   await settle(page)
>   check((await page.locator('#events details[open]').count()) === 1, 'a record leads back to the timeline entry that used it')
>   await press(page.locator('#summing-up').getByRole('link', { name: 'See the detail' }))
>   await settle(page)
>   check(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See the detail" in the summing up leads to the findings')
>   await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
>   check((await page.locator('details:not([open])').count()) === 0, 'printing opens every folded section')
>   await page.close()
> 
>   // The address and the figures agree after Back and Forward.
>   page = await open(`${url}?year=2018-19`)
>   await press(page.locator('#money table a[href="#filing-S1129"]').first())
>   await settle(page)
>   await page.locator('input[value="2022-23"]').check()
>   await page.goBack()
>   await settle(page)
>   check((await panel(page)) === '2018-19' && page.url().endsWith('?year=2018-19'), 'Back restores the year in the address')
>   await page.goForward()
>   await settle(page)
>   check((await panel(page)) === '2022-23' && page.url().includes('year=2022-23'), 'Forward restores it again')
>   await page.close()
> 
>   // Direct links, as someone would share them.
>   for (const [hash, target] of [
>     ['#checks', '#checks-title'],
>     ['#money', '#money-title'],
>     ['#finding-scale-outlier-17', '#finding-scale-outlier-17 details[open]'],
>     ['#event-results-2023-24', '#event-results-2023-24[open]'],
>     ['#events-2019-20', '#events-2019-20'],
>     ['#filing-S1171', '#filings button[aria-expanded="true"]'],
>     ['#summing-up', '#summing-up-title'],
>   ]) {
>     page = await open(url + hash)
>     await page.waitForTimeout(600)
>     check((await page.locator(target).count()) > 0 && (await onScreen(page.locator(target))), `direct link ${hash} arrives`)
>     await page.close()
>   }
> 
>   // Ctrl, Shift and middle clicks open a new tab and leave this one where it was.
>   if (!phone) {
>     for (const how of ['Control', 'Shift', 'middle']) {
>       page = await open()
>       await press(finding(page, 'missing-year').locator('summary'))
>       const toCharts = finding(page, 'missing-year').getByRole('link', { name: /See 2020.21 in the charts/ })
>       const startYear = await panel(page)
>       const popup = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)
>       await toCharts.click(how === 'middle' ? { button: 'middle' } : { modifiers: [how] })
>       const opened = await popup
>       await settle(page)
>       check((await panel(page)) === startYear && !new URL(page.url()).searchParams.has('year'), `${how}-click leaves this tab on ${startYear}`)
>       check(opened !== null, `${how}-click opens a new tab`)
>       if (opened) {
>         await opened.waitForLoadState('networkidle')
>         const shown = await opened.locator('#money [data-panel] h3').first().textContent({ timeout: 10000 }).catch(() => '')
>         check(shown === '2020-21', `and that tab shows 2020-21 (${shown})`)
>         await opened.close()
>       }
>       await page.close()
>     }
>   }
> 
>   // 9. Information that is not there.
>   page = await open(`${url}#filing-S9999`)
>   await settle(page)
>   check((await page.locator('#filings [role="alert"]').innerText()).includes('no filing “S9999”'), 'a link to a filing that does not exist says so')
>   check(await onScreen(page.locator('#filings [role="alert"]')), 'and takes the reader to the list')
>   await page.close()
> 
>   // A filter chosen before an unknown link must not hide records under a message that says all are listed.
>   page = await open(`${url}#filing-S9999`)
>   await settle(page)
>   await page.getByLabel('Filing type').selectOption({ index: 1 })
>   check((await page.locator('#filings [role="alert"]').count()) === 0, 'choosing a filing type clears the "no filing" message')
>   await page.evaluate(() => (location.hash = '#filing-S9998'))
>   await settle(page)
>   const [shownCount, totalCount] = (await page.locator('#filings p[role="status"]').first().innerText()).match(/\d+/g).map(Number)
>   check((await page.getByLabel('Filing type').inputValue()) === 'All types' && shownCount === totalCount, `another unknown link lists every record again (${shownCount} of ${totalCount})`)
>   await page.close()
> 
>   // A very long ID in the address must wrap, not widen the page.
>   page = await open(`${url}#filing-${'S'.repeat(200)}`)
>   await settle(page)
>   await noSideScroll(page, 'a 200-character filing ID in the address')
>   check((await page.locator('#filings [role="alert"]').count()) === 1, 'and it is still reported as not in the data')
>   await page.close()
> 
>   const broken = await context.newPage()
>   await broken.route('**/Charts-*.js', (route) => route.abort())
>   await broken.goto(url, { waitUntil: 'networkidle' })
>   check(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'a chart that cannot load leaves a table')
>   await broken.close()
> 
>   // 8. The whole page, everything open.
>   page = await open()
>   await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
>   const closed = page.locator('button[aria-expanded="false"]:visible')
>   while (await closed.count()) await closed.first().click()
>   await noSideScroll(page, 'everything open')
>   const axe = await new AxeBuilder({ page }).analyze()
>   check(axe.violations.length === 0, `axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}`).join(', ') || 'no violations'})`)
> 
>   check(logs.length === 0, `console clean ${logs.join(' | ')}`)
>   await context.close()
> }
> 
> /* Heights are those of common phones at each width. */
> async function openings() {
>   for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
>     const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
>     await page.goto(url, { waitUntil: 'networkidle' })
>     await page.evaluate(() => document.fonts.ready)
>     const sentence = page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })
>     const box = await sentence.evaluate((el) => ({ bottom: Math.round(el.getBoundingClientRect().bottom), cut: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 }))
>     report((await sentence.count()) === 1 && !box.cut && box.bottom <= height, `${width}x${height}: the whole missing-data sentence is on the first screen (ends at ${box.bottom})`)
>     const link = page.getByRole('link', { name: 'See what needs verification' })
>     report((await link.count()) === 1 && (await link.evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: so is its link`)
>     report((await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: and the latest result`)
>     report((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${width}x${height}: no horizontal scroll`)
>     if (shots) await page.screenshot({ path: `${shots}/opening-${width}.png` })
>     await page.close()
>   }
> }
> 
> await openings()
> 
> // The development preview must not be part of the built site. The local server answers any unknown address with the story page.
> const unknown = await (await browser.newContext()).newPage()
> await unknown.goto(`${url}design-system.html`, { waitUntil: 'networkidle' })
> report(!existsSync('dist/design-system.html') && (await unknown.title()).startsWith('Tarangini') && (await unknown.getByRole('radio', { name: 'Exact' }).count()) === 0, 'the design-system preview is not in the production build')
> await unknown.context().close()
> 
> await journeys('desktop', { viewport: { width: 1280, height: 800 } })
> await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
> 
> await browser.close()
> console.log(problems ? `${problems} problem(s)` : 'all checks passed')
> process.exit(problems ? 1 : 0)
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
await page.locator('#money .recharts-surface').nth(2).waitFor()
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

```

---

### 2134. Tool result

*2026-12-26 17:47:18 IST · saved record 5743*

Tool: **Bash** · call `[TOOL CALL 0669]`

<!-- copy line=5743 part=0.0 field="result" bytes=1699 fenced=1 -->
```text
20:  const logs = []
22:    const page = await context.newPage()
23:    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
24:    page.on('pageerror', (e) => logs.push(e.message))
236:  // Ctrl, Shift and middle clicks open a new tab and leave this one where it was.
238:    for (const how of ['Control', 'Shift', 'middle']) {
243:      const popup = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)
244:      await toCharts.click(how === 'middle' ? { button: 'middle' } : { modifiers: [how] })
290:  const broken = await context.newPage()
305:  check(logs.length === 0, `console clean ${logs.join(' | ')}`)
312:    const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
330:const unknown = await (await browser.newContext()).newPage()
33
d6ced31 feat: improve responsive design and accessibility
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
Charts-BhOayr69.js
geist-cyrillic-ext-wght-normal-DjL33-gN.woff2
geist-cyrillic-wght-normal-BEAKL7Jp.woff2
geist-latin-ext-wght-normal-DC-KSUi6.woff2
geist-latin-wght-normal-BgDaEnEv.woff2
geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2
geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2
geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2
geist-mono-latin-wght-normal-XN7g48iV.woff2
geist-mono-symbols2-wght-normal-CO5SzqOn.woff2
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Only index.html is built. design-system.html is a development page: `npm run dev` serves it.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

---

### 2135. Claude

*2026-12-26 17:47:23 IST · saved record 5746 · model claude-opus-5-6*

<!-- noreasoning line=5746 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2136. Claude

*2026-12-26 17:47:23 IST · saved record 5747 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5747 part=0 field="thinking" bytes=170 fenced=1 -->
```text
Nothing under src/services, src/data, the fixtures or the audit scripts differs from Phase 12, so I'm rebuilding and running Lighthouse alone to keep its timings clean.


```

---

### 2137. Claude

*2026-12-26 17:47:27 IST · saved record 5748 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0670]`

`command`:

<!-- copy line=5748 part=0 field="input:command" bytes=1960 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && npm run build 2>&1 | grep -E "error|built|assets/.*(js|css) "; sha256sum dist/index.html dist/assets/*.js dist/assets/*.css
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && mkdir -p lighthouse/final && cat > lh3.mjs <<'EOF'
// Full Lighthouse, one run at a time. Usage: node lh3.mjs
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const here = import.meta.dirname
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4176, strictPort: true }, logLevel: 'silent' })
for (const [form, runs] of [['mobile', 5], ['desktop', 3]]) for (let n = 1; n <= runs; n++) {
  const f = `${here}/lighthouse/final/${form}-${n}.json`
  let err = ''
  const code = await new Promise((d) => { const c = spawn(`npx -y lighthouse@13.9.1 http://localhost:4176/ --chrome-flags=--headless=new ${form === 'desktop' ? '--preset=desktop' : ''} --output=json --output-path="${f}" --quiet`, { shell: true, env: { ...process.env, CHROME_PATH: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' } }); c.stderr.on('data', (x) => (err += x)); c.stdout.resume(); c.on('close', d) })
  try { const { audits: a, categories: c, runWarnings } = JSON.parse(readFileSync(f)); const v = (k) => a[k]?.displayValue
    console.log(form, n, 'exit', code, Object.values(c).map((x) => `${x.id} ${Math.round(x.score * 100)}`).join(', '), '| FCP', v('first-contentful-paint'), 'LCP', v('largest-contentful-paint'), 'TBT', v('total-blocking-time'), 'SI', v('speed-index'), 'CLS', v('cumulative-layout-shift'), runWarnings.length ? runWarnings : '') } catch (e) { console.log(form, n, 'exit', code, 'NO RESULT', e.message, err.slice(0, 300)) }
}
await s.close(); process.exit(0)
EOF
timeout 420 node lh3.mjs; netstat -ano | grep LISTENING | grep -E ":41[789][0-9]"
```

<!-- copy line=5748 part=0 field="input-rest" bytes=129 fenced=1 -->
```json
{
 "description": "Rebuild, then run Lighthouse five times for mobile and three for desktop, one at a time",
 "timeout": 480000
}
```

---

### 2138. Claude

*2026-12-26 17:47:29 IST · saved record 5749 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0671]`

`command`:

<!-- copy line=5749 part=0 field="input:command" bytes=367 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && for c in figures journeys; do echo "=== $c"; diff --strip-trailing-cr "[PROJECT FOLDER]/scripts/qa/check-$c.mjs" xb/check-$c.mjs; done; sed -n 15,30p "[PROJECT FOLDER]/scripts/qa/check-journeys.mjs"; sed -n 232,310p "[PROJECT FOLDER]/scripts/qa/check-journeys.mjs"
```

<!-- copy line=5749 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "description": "Show the real differences in the Firefox and WebKit copies"
}
```

---

### 2139. Claude

*2026-12-26 17:47:29 IST · saved record 5750 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0672]`

<!-- copy line=5750 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\scripts\\qa\\check-figures.mjs"
}
```

---

### 2140. Tool result

*2026-12-26 17:50:04 IST · saved record 5752*

Tool: **Bash** · call `[TOOL CALL 0670]`

<!-- copy line=5752 part=0.0 field="result" bytes=1920 fenced=1 -->
```text
dist/assets/index-BaOCVkfp.css                                   37.28 kB │ gzip:   8.41 kB
dist/assets/index-DamLE8VE.js                                   317.04 kB │ gzip:  98.50 kB
dist/assets/Charts-BhOayr69.js                                  454.75 kB │ gzip: 126.98 kB
[32m✓ built in 1.17s[39m
6d75fbdcd196e4a69c7110c1188145c5f2c7447fee80f9b9d123da05c60d2524 *dist/index.html
5b5385fe14e4eae5873091054d887914ae9a07bbfa1d71135a42d6c96fcc5ae4 *dist/assets/Charts-BhOayr69.js
eef3e9277f1c323b6b92f9e66389cfabda19534b3381a62e11307105236f9c21 *dist/assets/index-DamLE8VE.js
14c34d7ef7002b0f8757fbfa50ad59dcf67d0748098b1ceb78336e69457c2bbd *dist/assets/index-BaOCVkfp.css
mobile 1 exit 0 performance 77, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.3 s TBT 920 ms SI 1.5 s CLS 0.001 
mobile 2 exit 0 performance 79, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 3.2 s TBT 550 ms SI 1.4 s CLS 0.001 
mobile 3 exit 0 performance 85, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.2 s TBT 530 ms SI 1.4 s CLS 0.001 
mobile 4 exit 0 performance 83, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.2 s TBT 650 ms SI 1.4 s CLS 0.001 
mobile 5 exit 0 performance 86, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.2 s TBT 510 ms SI 1.4 s CLS 0.001 
desktop 1 exit 0 performance 100, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.2 s LCP 0.5 s TBT 10 ms SI 0.5 s CLS 0 
desktop 2 exit 0 performance 100, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.2 s LCP 0.7 s TBT 30 ms SI 0.5 s CLS 0 
desktop 3 exit 0 performance 97, accessibility 100, best-practices 100, seo 58, agentic-browsing 50 | FCP 0.2 s LCP 0.7 s TBT 150 ms SI 0.5 s CLS 0
```

---

### 2141. Tool result

*2026-12-26 17:50:04 IST · saved record 5753*

Tool: **Bash** · call `[TOOL CALL 0671]`

<!-- copy line=5753 part=0.0 field="result" bytes=7416 fenced=1 -->
```text
=== figures
0a1,10
> import { createRequire as __cr } from 'node:module'
> const __req = __cr('file:///[PROJECT FOLDER]/package.json')
> const __pw = __req('playwright-core')
> const ENGINE = process.env.ENGINE ?? 'chromium'
> const BASE = '[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/browsers'
> const chromium = ENGINE === 'firefox' ? __pw.firefox : ENGINE === 'webkit' ? __pw.webkit : __pw.chromium
> const LAUNCH = ENGINE === 'firefox' ? { executablePath: BASE + '/firefox-1589/firefox/firefox.exe', timeout: 60000 }
>   : ENGINE === 'webkit' ? { executablePath: BASE + '/webkit-2413/Playwright.exe', timeout: 60000 }
>   : { channel: 'msedge' }
> const { AxeBuilder } = __req('@axe-core/playwright')
6d15
< import { chromium } from 'playwright-core'
9c18
< const source = JSON.parse(readFileSync(new URL('../../data/raw/filings.json', import.meta.url), 'utf8'))
---
> const source = JSON.parse(readFileSync(new URL('file:///[PROJECT FOLDER]/data/raw/filings.json'), 'utf8'))
58c67
< const browser = await chromium.launch({ channel: 'msedge' })
---
> const browser = await chromium.launch(LAUNCH)
=== journeys
0a1,10
> import { createRequire as __cr } from 'node:module'
> const __req = __cr('file:///[PROJECT FOLDER]/package.json')
> const __pw = __req('playwright-core')
> const ENGINE = process.env.ENGINE ?? 'chromium'
> const BASE = '[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/browsers'
> const chromium = ENGINE === 'firefox' ? __pw.firefox : ENGINE === 'webkit' ? __pw.webkit : __pw.chromium
> const LAUNCH = ENGINE === 'firefox' ? { executablePath: BASE + '/firefox-1589/firefox/firefox.exe', timeout: 60000 }
>   : ENGINE === 'webkit' ? { executablePath: BASE + '/webkit-2413/Playwright.exe', timeout: 60000 }
>   : { channel: 'msedge' }
> const { AxeBuilder } = __req('@axe-core/playwright')
4d13
< import { AxeBuilder } from '@axe-core/playwright'
6d14
< import { chromium } from 'playwright-core'
10c18
< const browser = await chromium.launch({ channel: 'msedge' })
---
> const browser = await chromium.launch(LAUNCH)
275,280d282
<   await page.close()
< 
<   // Browsers encode some characters in an address; the record must still be found.
<   page = await open(`${url}#filing-S%31204`)
<   await settle(page)
<   check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'an encoded filing address opens its record')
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
    await page.locator('#money .recharts-surface').nth(2).waitFor()
    return page
  }
  const check = (ok, message) => report(ok, `${name}: ${message}`)
  const press = (locator) => (phone ? locator.tap() : locator.click())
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
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2142. Tool result

*2026-12-26 17:50:04 IST · saved record 5754*

Tool: **Read** · call `[TOOL CALL 0672]`

<!-- copy line=5754 part=0.0 field="result" bytes=18481 fenced=1 -->
```text
1	// Compares the figures on the built page with the source file, working them out again from scratch.
2	// Nothing is imported from src/, so a mistake in the engine cannot agree with itself.
3	// Start the server first: npm run build && npm run preview
4	// Run: node scripts/qa/check-figures.mjs
5	import { readFileSync } from 'node:fs'
6	import { chromium } from 'playwright-core'
7	
8	const url = 'http://localhost:4173/'
9	const source = JSON.parse(readFileSync(new URL('../../data/raw/filings.json', import.meta.url), 'utf8'))
10	const records = source.filings
11	
12	/* ---- The expected values, from the source file alone ---- */
13	
14	const places = { rupees: 0, lakhs: 5, crores: 7 }
15	const rupees = (value, unit) => {
16	  const [whole, fraction = ''] = String(Math.abs(value)).split('.')
17	  return Math.sign(value) * Number(whole + fraction.padEnd(places[unit], '0'))
18	}
19	const minus = (number) => (number < 0 ? '−' : '')
20	const indian = (digits) => (digits.length <= 3 ? digits : `${digits.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',')},${digits.slice(-3)}`)
21	const exact = (value) => `${minus(value)}₹${indian(String(Math.abs(value)))}`
22	const trim = (number) => String(Number(number.toFixed(2)))
23	const short = (value) => {
24	  const size = Math.abs(value)
25	  const text = size >= 1e7 ? `${trim(size / 1e7)} crore` : size >= 1e5 ? `${trim(size / 1e5)} lakh` : indian(String(size))
26	  return `${minus(value)}₹${text}`
27	}
28	const percent = (ratio) => `${minus(ratio)}${(Math.abs(ratio) * 100).toFixed(1)}%`
29	const day = (filed) => {
30	  const [y, m, d] = filed.includes('/') ? filed.split('/').reverse() : filed.split('-')
31	  return `${Number(d)} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`
32	}
33	const iso = (filed) => (filed.includes('/') ? filed.split('/').reverse().join('-') : filed)
34	
35	const accounts = records.filter((r) => r.form === 'Accounts')
36	const span = accounts.map((r) => Number(r.financial_year.slice(0, 4)))
37	const names = Array.from({ length: Math.max(...span) - Math.min(...span) + 1 }, (_, i) => {
38	  const start = Math.min(...span) + i
39	  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
40	})
41	const years = names.map((year) => {
42	  const versions = accounts.filter((r) => r.financial_year === year)
43	  const chosen = versions.find((r) => r.note === 'Revised') ?? versions.sort((a, b) => iso(a.filed).localeCompare(iso(b.filed))).at(-1)
44	  if (!chosen) return { year, revenue: null, profit: null, margin: null }
45	  const [revenue, profit] = [rupees(chosen.revenue, chosen.unit), rupees(chosen.profit, chosen.unit)]
46	  return { year, chosen, revenue, profit, margin: profit / revenue, revised: chosen.note === 'Revised' }
47	})
48	// Doubtful: revenue at least ten times away from the reported years on both sides.
49	const reported = years.filter((y) => y.chosen)
50	reported.forEach((y, i) => {
51	  const [before, after] = [reported[i - 1], reported[i + 1]]
52	  const far = (other) => other && (y.revenue * 10 <= other.revenue || y.revenue >= other.revenue * 10)
53	  y.doubtful = !!(far(before) && far(after))
54	})
55	
56	/* ---- The page ---- */
57	
58	const browser = await chromium.launch({ channel: 'msedge' })
59	let problems = 0
60	const report = (ok, message) => {
61	  if (!ok) problems++
62	  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
63	}
64	const plain = (text) => (text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
65	/** Reports every expected piece that the text does not contain. */
66	const contains = (text, parts, what) => {
67	  const missing = parts.filter((part) => !plain(text).includes(part))
68	  report(!missing.length, `${what}${missing.length ? `: missing ${missing.join(' | ')} in "${plain(text).slice(0, 220)}"` : ''}`)
69	}
70	
71	const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
72	const logs = []
73	page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
74	page.on('pageerror', (e) => logs.push(e.message))
75	await page.goto(url, { waitUntil: 'networkidle' })
76	await page.locator('#money .recharts-surface').nth(2).waitFor()
77	const figure = (i) => page.locator('#money figure').nth(i)
78	
79	// 1. Each year: panel, chart readouts and the spoken sentence.
80	for (const y of years) {
81	  await page.locator(`input[value="${y.year}"]`).check()
82	  await page.waitForFunction((name) => [...document.querySelectorAll('#money [data-readout]')].every((el) => el.textContent.startsWith(name)), y.year)
83	  const panel = await page.locator('#money [data-panel]').innerText()
84	  const readouts = (await page.locator('#money [data-readout]').allTextContents()).map(plain)
85	  const spoken = plain(await page.locator('#money [aria-live="polite"]').textContent())
86	  if (!y.chosen) {
87	    contains(panel, [y.year, 'No figures', 'Missing information'], `${y.year} panel says there are no figures`)
88	    report(!/₹|%/.test(panel), `${y.year} panel shows no amount or percentage`)
89	    report(readouts.join('|') === `${y.year}: no accounts|${y.year}: no accounts|${y.year}: no margin`, `${y.year} readouts say there are no accounts (${readouts.join('; ')})`)
90	    report(spoken === `${y.year}: no accounts in the data`, `${y.year} is announced as having no accounts`)
91	    continue
92	  }
93	  const { revenue, profit, margin, chosen } = y
94	  contains(panel, [
95	    `Revenue ${short(revenue)} ${exact(revenue)} Filed as ${chosen.revenue} ${chosen.unit}`,
96	    `${profit < 0 ? 'Loss' : 'Profit'} ${short(Math.abs(profit))} ${exact(profit)} Filed as ${chosen.profit} ${chosen.unit}`,
97	    `Profit margin (calculated) ${percent(margin)}`,
98	    chosen.id,
99	  ], `${y.year} panel: revenue, profit, margin, filed values and ${chosen.id}`)
100	  const note = y.doubtful ? ', needs verification' : y.revised ? ', revised' : ''
101	  const expected = [`${y.year}: ${short(revenue)}${note}`, `${y.year}: ${profit < 0 ? 'loss of ' : ''}${short(Math.abs(profit))}${note}`, `${y.year}: ${percent(margin)}${note}`]
102	  report(readouts.join('|') === expected.join('|'), `${y.year} chart readouts (${readouts.join('; ')})`)
103	  contains(spoken, [`revenue ${short(revenue)}, ${profit < 0 ? 'loss' : 'profit'} ${short(Math.abs(profit))}`], `${y.year} announcement`)
104	}
105	
106	// 2. The drawn charts: bar heights and dot positions are in proportion to the figures.
107	const centre = (box) => box.x + box.width / 2
108	for (const [i, measure] of [[0, 'revenue'], [1, 'profit']]) {
109	  const columns = await figure(i).locator('rect[data-year]').evaluateAll((list) => list.map((el) => ({ year: el.dataset.year, ...el.getBoundingClientRect().toJSON() })))
110	  const bars = await figure(i).locator('.recharts-bar path.recharts-rectangle').evaluateAll((list) => list.map((el) => el.getBoundingClientRect().toJSON()))
111	  const zero = await figure(i).locator('.recharts-reference-line line').first().evaluate((el) => el.getBoundingClientRect().y)
112	  const placed = bars.map((bar) => ({ bar, y: years.find((v) => v.year === columns.find((c) => centre(bar) >= c.x && centre(bar) < c.x + c.width)?.year) }))
113	  report(placed.length === reported.length && placed.every((p) => p.y?.chosen), `${measure} chart draws one bar for each year with accounts, none for the missing year (${placed.length})`)
114	  const scale = Math.max(...placed.map((p) => p.bar.height)) / Math.max(...reported.map((y) => Math.abs(y[measure])))
115	  const wrong = placed.filter(({ bar, y }) => {
116	    const height = Math.max(Math.abs(y[measure]) * scale, 3)
117	    const above = bar.y + bar.height / 2 < zero + 1
118	    return Math.abs(bar.height - height) > 2 || above !== y[measure] > 0
119	  })
120	  report(!wrong.length, `${measure} chart: heights follow the figures, losses hang below zero ${wrong.map((p) => `${p.y.year} ${p.bar.height.toFixed(1)}px`).join(', ')}`)
121	}
122	{
123	  const dots = await figure(2).locator('.recharts-line-dots circle').evaluateAll((list) => list.map((el) => ({ x: Number(el.getAttribute('cx')), y: Number(el.getAttribute('cy')) })))
124	  const sorted = dots.sort((a, b) => a.x - b.x)
125	  report(sorted.length === reported.length, `margin chart has a point for each year with accounts (${sorted.length})`)
126	  const [low, high] = [reported.reduce((a, b) => (b.margin < a.margin ? b : a)), reported.reduce((a, b) => (b.margin > a.margin ? b : a))]
127	  const [a, b] = [sorted[reported.indexOf(low)], sorted[reported.indexOf(high)]]
128	  const slope = (b.y - a.y) / (high.margin - low.margin)
129	  report(slope < 0 && sorted.every((dot, i) => Math.abs(a.y + (reported[i].margin - low.margin) * slope - dot.y) < 1.5), 'margin chart: points follow the margins')
130	}
131	
132	// 3. Tooltips name the value, the number as filed and the filing.
133	for (const [i, measure] of [[0, 'revenue'], [1, 'profit'], [2, 'margin']]) {
134	  const wrong = []
135	  for (const y of years) {
136	    const column = figure(i).locator(`rect[data-year="${y.year}"]`)
137	    await column.scrollIntoViewIfNeeded()
138	    await column.hover()
139	    const tip = figure(i).locator('.recharts-tooltip-wrapper')
140	    await tip.getByText(`Year ${y.year}`).waitFor({ timeout: 3000 }).catch(() => {})
141	    const text = plain(await tip.innerText().catch(() => ''))
142	    const parts = !y.chosen
143	      ? [`Year ${y.year}`, measure === 'margin' ? 'No margin' : 'No accounts in the data']
144	      : measure === 'margin'
145	        ? [`Year ${y.year}`, percent(y.margin), `${exact(y.profit)} of ${exact(y.revenue)}`, `Filing ${y.chosen.id}`]
146	        : [`Year ${y.year}`, short(y[measure]), exact(y[measure]), `Filed as ${y.chosen[measure]} ${y.chosen.unit}`, `Filing ${y.chosen.id}`]
147	    if (!parts.every((part) => text.includes(part))) wrong.push(`${y.year}: "${text}"`)
148	  }
149	  report(!wrong.length, `${measure} tooltips agree with the source for all ${years.length} years ${wrong.slice(0, 2).join(' ')}`)
150	}
151	await page.mouse.move(0, 0)
152	
153	// 4. The figures table and the change table.
154	await page.locator('#money summary', { hasText: 'View as table' }).click()
155	const rows = (await page.locator('#money [role="region"] tbody tr').evaluateAll((list) => list.map((tr) => [...tr.children].map((c) => c.innerText)))).map((r) => r.map(plain))
156	report(rows.length === years.length, `the figures table has a row for each of ${years.length} years`)
157	for (const [i, y] of years.entries()) {
158	  const expected = y.chosen
159	    ? [y.year, short(y.revenue), short(y.profit), percent(y.margin), y.chosen.id, y.doubtful ? 'Needs verification' : y.revised ? 'Revised' : '']
160	    : [y.year, '—', '—', '—', '—', 'Missing information']
161	  const got = (rows[i] ?? []).map((cell) => cell.replace(/^Filing /, '').replace(/—\s*No figure/, '—'))
162	  report(got.join('|') === expected.join('|'), `table row ${y.year}: ${got.join(' | ')}`)
163	}
164	const changes = (await page.locator('table[aria-labelledby="changes-title"] tbody tr').allInnerTexts()).map(plain)
165	for (const [i, y] of years.slice(1).entries()) {
166	  const before = years[i]
167	  const usable = (v) => v.chosen && !v.doubtful
168	  const parts = [y.year]
169	  if (usable(y) && usable(before)) {
170	    const growth = (y.revenue - before.revenue) / before.revenue
171	    parts.push(`${growth > 0 ? 'Up' : 'Down'} ${percent(Math.abs(growth))}`)
172	    const move = y.profit - before.profit
173	    const amount = short(Math.abs(move))
174	    parts.push(before.profit <= 0 && y.profit > 0 ? `Loss to profit, up ${amount}` : before.profit >= 0 && y.profit < 0 ? `Profit to loss, down ${amount}` : `${move > 0 ? 'Up' : 'Down'} ${amount}`)
175	  } else parts.push('Not compared')
176	  const text = changes[i] ?? ''
177	  report(parts.every((part) => text.includes(part)) && (parts[1] !== 'Not compared' || !/%|₹/.test(text)), `change to ${y.year}: ${text}`)
178	}
179	
180	// 5. Headline sentences.
181	const latest = reported.at(-1)
182	const earlier = reported.filter((y) => !y.doubtful).at(-2)
183	const losses = reported.filter((y) => y.profit < 0).map((y) => y.year)
184	contains(await page.locator('main').innerText(), [
185	  `In ${latest.year} it made ${short(latest.profit)} profit on ${short(latest.revenue)} of revenue.`,
186	  `About ₹${Math.round(latest.margin * 100)} of every ₹100 was profit.`,
187	  `Revenue up ${percent(latest.revenue / earlier.revenue - 1)} over two years, from ${short(earlier.revenue)} in ${earlier.year}.`,
188	  `Profit in ${reported.length - losses.length} of ${reported.length} reported years. Losses in ${losses.join(' and ')}.`,
189	], 'opening: latest result, margin, direction and profit record')
190	
191	// 6. The timeline's figures and events.
192	const timeline = await page.locator('#events').evaluate((el) => el.textContent)
193	for (const y of reported) {
194	  const entry = await page.locator(`#event-results-${y.year}`).evaluate((el) => el.textContent)
195	  const result = y.profit >= 0 ? `made a profit of ${short(y.profit)}` : `made a loss of ${short(-y.profit)}`
196	  contains(entry, [`Revenue was ${short(y.revenue)} and the company ${result}.`], `timeline ${y.year}`)
197	}
198	const one = (form) => records.find((r) => r.form === form)
199	const allotment = one('Share allotment')
200	contains(timeline, [
201	  `capital of ${short(one('Incorporation').capital_inr)}`,
202	  `${indian(String(allotment.shares))} shares were issued. That is about ${short(Math.round(allotment.raised_inr / allotment.shares))} a share (calculated).`,
203	  `${short(allotment.raised_inr)} raised by issuing shares`,
204	  `A ${short(one('Loan registered').amount_inr)} loan is registered`,
205	  `A ${short(one('Loan repaid').amount_inr)} loan is recorded as repaid`,
206	], 'timeline: capital, shares and loans')
207	const holders = records.filter((r) => r.form === 'Annual return').map((r) => r.shareholders)
208	contains(timeline, [`Shareholders go from ${holders[0]} to ${holders.at(-1)}`], 'timeline: shareholders')
209	const days = Math.round((Date.parse(iso(one('Loan registered').filed)) - Date.parse(iso(one('Loan repaid').filed))) / 864e5)
210	contains(await page.locator('#checks').evaluate((el) => el.textContent), [`${days} days before`, `Revenue is filed as ${short(years.find((y) => y.doubtful).revenue)}`], 'findings: the loan gap in days and the doubtful revenue')
211	
212	// 7. Record map: a link for every year that has the record, and no other.
213	const linked = await page.locator('#checks table:visible a').evaluateAll((list) => list.map((a) => a.getAttribute('href').replace('#filing-', '')))
214	const mapped = [...reported.map((y) => y.chosen.id), ...records.filter((r) => r.form === 'Annual return').map((r) => r.id)]
215	report(linked.sort().join() === mapped.sort().join(), `record map links exactly the ${mapped.length} filings behind its cells`)
216	
217	// 8. The filing list: every record, newest first, shown exactly as filed.
218	const asFiled = (record) => Object.entries(record).map(([key, value]) => `${key}=${JSON.stringify(value)}`).join(';')
219	const fields = (locator) => locator.evaluate((dl) => [...dl.children].map((row) => `${row.querySelector('dt').textContent}=${row.querySelector('dd').textContent}`).join(';'))
220	const newest = records.map((record, index) => ({ record, index })).sort((a, b) => iso(b.record.filed).localeCompare(iso(a.record.filed)) || b.index - a.index)
221	const buttons = page.locator('#filings li > button')
222	report((await buttons.count()) === records.length, `the list has all ${records.length} records`)
223	const listProblems = []
224	for (const [i, { record, index }] of newest.entries()) {
225	  const button = buttons.nth(i)
226	  const label = plain(await button.textContent())
227	  const expected = [day(record.filed), record.form, record.id, record.financial_year ?? '—']
228	  if ((await button.getAttribute('id')) !== `row-${index}` || !expected.every((part) => label.includes(part))) listProblems.push(`row ${index + 1}: "${label}"`)
229	  await button.click()
230	  const panel = page.locator(`#record-${index}`)
231	  if ((await fields(panel.locator('dl').first())) !== asFiled(record)) listProblems.push(`row ${index + 1} fields differ`)
232	  if (record.unit) {
233	    const text = plain(await panel.innerText())
234	    for (const part of [`Revenue in rupees ${exact(rupees(record.revenue, record.unit))}`, `Profit in rupees ${exact(rupees(record.profit, record.unit))}`]) {
235	      if (!text.includes(part)) listProblems.push(`row ${index + 1} lacks "${part}"`)
236	    }
237	  }
238	  await button.click()
239	}
240	report(!listProblems.length, `each row is in order and shows its record as filed, with rupee values ${listProblems.slice(0, 3).join('; ')}`)
241	
242	// 9. Every source reference on the page opens the records it names.
243	await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
244	const references = page.locator('button[aria-expanded]', { hasText: 'Source filing' })
245	const count = await references.count()
246	const wrong = []
247	for (let i = 0; i < count; i++) {
248	  const button = references.nth(i)
249	  const id = plain(await button.locator('[translate="no"]').textContent())
250	  if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
251	  const shown = await page.locator(`[id="${await button.getAttribute('aria-controls')}"] dl`).all()
252	  const matching = records.filter((r) => r.id === id)
253	  const got = await Promise.all(shown.map(fields))
254	  if (!matching.length || got.join('~') !== matching.map(asFiled).join('~')) wrong.push(id)
255	}
256	report(count > 0 && !wrong.length, `all ${count} source references open the records they name, as filed ${wrong.slice(0, 4).join(', ')}`)
257	const prose = await page.locator('main').evaluate((main) => {
258	  const copy = main.cloneNode(true)
259	  copy.querySelectorAll('dl, svg').forEach((el) => el.remove())
260	  return copy.textContent
261	})
262	report(!/NaN|undefined|Infinity|\[object|₹0(?![.,\d])/.test(prose), 'no broken or zero-filled value anywhere in the text')
263	
264	report(logs.length === 0, `console clean ${logs.slice(0, 3).join(' | ')}`)
265	await browser.close()
266	console.log(problems ? `${problems} problem(s)` : 'all checks passed')
267	process.exit(problems ? 1 : 0)
268	
```

---

### 2143. Claude

*2026-12-26 17:50:24 IST · saved record 5764 · model claude-opus-5-6*

<!-- noreasoning line=5764 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2144. Claude

*2026-12-26 17:50:24 IST · saved record 5765 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5765 part=0 field="thinking" bytes=312 fenced=1 -->
```text
Two browser-copy problems need fixing before the breakdown: my Firefox/WebKit journey check was stale and missing the encoded-address test, and a WebKit tab check was silently skipped. I'm regenerating those copies from the current scripts, then running targeted experiments on each failure with control pages.


```

---

### 2145. Claude

*2026-12-26 17:50:50 IST · saved record 5766 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0673]`

`command`:

<!-- copy line=5766 part=0 field="input:command" bytes=8319 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && mkdir -p evidence && cat > diag.mjs <<'EOF'
// Evidence for each Firefox/WebKit failure. Usage: ENGINE=edge|firefox|webkit PORT=n node diag.mjs
import { createRequire } from 'node:module'
import { createServer } from 'node:http'
const pw = createRequire('file:///[PROJECT FOLDER]/package.json')('playwright-core')
const here = import.meta.dirname, E = process.env.ENGINE, PORT = +process.env.PORT
process.chdir('[PROJECT FOLDER]')
const { preview } = await import('file:///[PROJECT FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'silent' })
// Control pages: no code from this project.
const control = createServer((q, r) => { r.setHeader('content-type', q.url.endsWith('.css') ? 'text/css' : 'text/html')
  if (q.url === '/slow.css') return setTimeout(() => r.end('body{color:#111}'), 400)
  r.end(`<!doctype html><title>${q.url}</title>${q.url === '/styled' ? '<link rel=stylesheet href=/slow.css>' : ''}<style>.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}</style>
  <p style="height:40px"><a id=l href="/other">plain link</a></p><p><a id=h href="#here">hash link</a></p><table><tr><td id=c><a href="#x"><span class=sr>Filing </span>S1014</a></td></tr></table>
  <svg width=100 height=60><path id=p d="M10,10h30v20h-30Z" fill=none stroke=red stroke-width=2 /></svg>`) })
await new Promise((d) => control.listen(PORT + 100, d))
const app = `http://localhost:${PORT}/`, ctl = `http://localhost:${PORT + 100}`
const b = await ({ edge: pw.chromium, firefox: pw.firefox, webkit: pw.webkit })[E].launch(E === 'edge' ? { channel: 'msedge' } : { executablePath: E === 'firefox' ? `${here}/browsers/firefox-1589/firefox/firefox.exe` : `${here}/browsers/webkit-2413/Playwright.exe` })
const say = (k, v) => console.log(`[${E}] ${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`)
say('version', b.version())
const watch = (p, logs) => { p.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(`${m.type()} from ${m.location().url || '(no url)'}: ${m.text().slice(0, 330)}`)); p.on('pageerror', (e) => logs.push('pageerror ' + e.message)) }

// 1. bar boxes
{ const c = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 2 }), p = await c.newPage()
  await p.goto(app, { waitUntil: 'networkidle' }); await p.locator('#money .recharts-surface').nth(2).waitFor()
  const read = () => p.locator('#money figure').nth(1).locator('.recharts-bar path.recharts-rectangle').evaluateAll((l) => l.map((e) => { const q = getComputedStyle(e); return { rect: +e.getBoundingClientRect().height.toFixed(2), bbox: +e.getBBox().height.toFixed(2), stroke: q.stroke, sw: q.strokeWidth, d: e.getAttribute('d').slice(0, 60) } }))
  const bars = await read(); say('profit bars', bars.map((x) => `${x.rect}/${x.bbox}${x.stroke === 'none' ? '' : ' outlined ' + x.sw}`).join(' | ') + '  (screen box/geometry px)')
  say('loss bar paths', bars.filter((x) => x.stroke !== 'none').map((x) => x.d))
  const fig = p.locator('#money figure').nth(1); await fig.screenshot({ path: `${here}/evidence/${E}-profit.png` })
  // Painted height in the picture itself, read back from the screenshot's pixels.
  const png = (await fig.screenshot()).toString('base64')
  const cols = await fig.evaluate((f) => { const o = f.getBoundingClientRect(); return [...f.querySelectorAll('.recharts-bar path.recharts-rectangle')].map((e) => { const r = e.getBoundingClientRect(); return { x: r.x - o.x + r.width / 2, y: r.y - o.y, h: r.height } }) })
  const e2 = E === 'edge' ? b : b, q = await (await e2.newContext()).newPage()
  say('painted heights px', await q.evaluate(async ({ png, cols }) => { const i = new Image(); i.src = 'data:image/png;base64,' + png; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const g = k.getContext('2d'); g.drawImage(i, 0, 0)
    return cols.map(({ x, y, h }) => { const X = Math.round(x * 2), from = Math.max(0, Math.round((y - 14) * 2)), n = Math.round((h + 28) * 2), d = g.getImageData(X, from, 1, n).data; let a = -1, z = -1
      for (let j = 0; j < n; j++) { const [r, gg, bb] = d.slice(j * 4, j * 4 + 3); if (Math.max(r, gg, bb) - Math.min(r, gg, bb) > 70) { if (a < 0) a = j; z = j } } return a < 0 ? null : (z - a + 1) / 2 }) }, { png, cols }))
  await p.addStyleTag({ content: '#money figure path.recharts-rectangle{stroke:none !important}' }); say('same bars, outline removed', (await read()).map((x) => `${x.rect}/${x.bbox}`).join(' | '))
  const k = await c.newPage(); await k.goto(ctl + '/bar'); say('control 20px-high outlined path', await k.locator('#p').evaluate((e) => ({ rect: e.getBoundingClientRect().height, bbox: e.getBBox().height })))
  // 2. hidden text
  await p.locator('#money summary', { hasText: 'View as table' }).click()
  const cell = (l) => l.evaluate((e) => ({ innerText: e.innerText, textContent: e.textContent, codes: [...e.textContent].slice(5, 8).map((x) => x.charCodeAt(0)) }))
  say('app cell', await cell(p.locator('#money [role="region"] tbody tr').first().locator('td').nth(3))); say('control cell', await cell(k.locator('#c')))
  say('table by textContent', await p.locator('#money [role="region"] tbody tr').evaluateAll((l) => l.map((r) => [...r.children].map((x) => x.textContent.replace(/\u00a0/g, ' ')).join(' ~ '))))
  await p.locator('#money [role="region"]').last().screenshot({ path: `${here}/evidence/${E}-table.png` })
  await c.close() }

// 3. middle click
{ const go = async (label, url, find, prep) => { const c = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' }), p = await c.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await prep?.(p)
    await p.evaluate(() => { window.seen = []; for (const t of ['mousedown', 'mouseup', 'click', 'auxclick']) window.addEventListener(t, (e) => seen.push(`${t} b${e.button}${e.defaultPrevented ? ' PREVENTED' : ''}`)); addEventListener('hashchange', () => seen.push('hashchange')); const h = history.pushState; history.pushState = function (...a) { seen.push('pushState by page'); return h.apply(this, a) }; const r = history.replaceState; history.replaceState = function (...a) { seen.push('replaceState by page'); return r.apply(this, a) } })
    const before = p.url(), popup = c.waitForEvent('page', { timeout: 3000 }).catch(() => null); await find(p).click({ button: 'middle' }); const o = await popup; await p.waitForTimeout(300)
    say(`middle-click ${label}`, { newTab: o ? o.url() : null, thisTab: p.url() === before ? 'unchanged' : p.url(), events: await p.evaluate(() => window.seen ?? 'page was replaced') }); await c.close() }
  await go('control, link to another page', ctl + '/a', (p) => p.locator('#l')); await go('control, #link', ctl + '/a', (p) => p.locator('#h'))
  await go('app, chart link', app, (p) => p.getByRole('link', { name: /See 2020.21 in the charts/ }).first(), (p) => p.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))) }

// 4. console, repeated, app and control
for (const [label, url] of [['app', app], ['control, slow stylesheet', ctl + '/styled'], ['control, no stylesheet', ctl + '/a']]) for (const phone of [false, true]) { const logs = []; let pages = 0
  const c = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' } : { viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  for (let i = 0; i < 12; i++) { const p = await c.newPage(); watch(p, logs); await p.goto(url, { waitUntil: 'networkidle' }); pages++; await p.close() }
  say(`console ${label} ${phone ? 'phone' : 'desktop'}`, `${logs.length} message(s) in ${pages} loads ${[...new Set(logs)].join(' || ')}`); await c.close() }
await b.close(); control.close(); await s.close(); process.exit(0)
EOF
ENGINE=firefox PORT=4181 timeout 110 node diag.mjs > evidence/firefox.txt 2>&1 & ENGINE=webkit PORT=4182 timeout 110 node diag.mjs > evidence/webkit.txt 2>&1 & ENGINE=edge PORT=4183 timeout 110 node diag.mjs > evidence/edge.txt 2>&1 & wait; cat evidence/{edge,firefox,webkit}.txt | cut -c1-1500
```

<!-- copy line=5766 part=0 field="input-rest" bytes=130 fenced=1 -->
```json
{
 "description": "Gather evidence for each Firefox and WebKit failure, using control pages without the app",
 "timeout": 150000
}
```

---

### 2146. Claude

*2026-12-26 17:50:55 IST · saved record 5767 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0674]`

`command`:

<!-- copy line=5767 part=0 field="input:command" bytes=1738 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && cat > lh-audits.mjs <<'EOF'
import { readFileSync } from 'node:fs'
for (const f of ['mobile-1', 'mobile-5', 'desktop-1', 'desktop-3']) { const r = JSON.parse(readFileSync(new URL(`./lighthouse/final/${f}.json`, import.meta.url))); console.log(`\n== ${f}  LH ${r.lighthouseVersion} benchmark ${r.environment.benchmarkIndex} throttling cpu ${r.configSettings.throttling.cpuSlowdownMultiplier}`)
  for (const c of Object.values(r.categories)) for (const ref of c.auditRefs) { const a = r.audits[ref.id]; if (a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'informative') console.log(` ${c.id} | ${a.id} | w${ref.weight} | ${a.score} | ${a.displayValue ?? ''} | ${(a.explanation ?? a.title).slice(0, 150)}`) }
  if (f.startsWith('mobile')) { const d = (k) => r.audits[k]?.details?.items ?? []
    console.log(' main thread', d('mainthread-work-breakdown').map((x) => `${x.groupLabel} ${Math.round(x.duration)}`).join(', ')); console.log(' bootup', d('bootup-time').map((x) => `${x.url.split('/').pop()} total ${Math.round(x.total)} script ${Math.round(x.scripting)} parse ${Math.round(x.scriptParseCompile)}`).join('; '))
    console.log(' long tasks', d('long-tasks').map((x) => `${x.url.split('/').pop()}@${Math.round(x.startTime)}:${Math.round(x.duration)}`).join('; ')); console.log(' unused', d('unused-javascript').map((x) => `${x.url.split('/').pop()} ${Math.round(x.wastedBytes / 1024)}KiB of ${Math.round(x.totalBytes / 1024)}`).join('; '))
    console.log(' lcp', JSON.stringify(d('lcp-breakdown-insight')).slice(0, 700)); console.log(' transfer', r.audits['total-byte-weight']?.displayValue) } }
EOF
node lh-audits.mjs
```

<!-- copy line=5767 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "List every failed Lighthouse audit and where mobile time goes"
}
```

---

### 2147. Tool result

*2026-12-26 17:52:47 IST · saved record 5775*

Tool: **Bash** · call `[TOOL CALL 0673]`

<!-- copy line=5775 part=0.0 field="result" bytes=7893 fenced=1 -->
```text
[edge] version: 159.0.4402.78
[edge] profit bars: 3.16/3.16 outlined 2px | 4.18/4.18 | 18.56/18.56 | 23.05/23.05 outlined 2px | 30.4/30.4 | 55.08/55.08 | 3/3 | 104.35/104.35  (screen box/geometry px)
[edge] loss bar paths: ["M55.1667,175L 91.1667,175L 91.1667,176.581A 1.581,1.581,0,0,","M255.1667,175L 291.1667,175L 291.1667,194.052A 4,4,0,0,1,\n  "]
[edge] painted heights px: [5,3.5,18,25,42,54.5,15.5,104]
[edge] same bars, outline removed: 3.16/3.16 | 4.18/4.18 | 18.56/18.56 | 23.05/23.05 | 30.4/30.4 | 55.08/55.08 | 3/3 | 104.35/104.35
[edge] control 20px-high outlined path: {"rect":20,"bbox":20}
[edge] app cell: {"innerText":"Filing\nS1014","textContent":"Filing S1014","codes":[103,32,83]}
[edge] control cell: {"innerText":"Filing\nS1014","textContent":"Filing S1014","codes":[103,32,83]}
[edge] table by textContent: ["2016-17 ~ ₹18.4 lakh ~ −₹3.1 lakh ~ −16.8% ~ Filing S1014 ~ ","2017-18 ~ ₹96.4 lakh ~ ₹4.1 lakh ~ 4.3% ~ Filing S1042 ~ ","2018-19 ~ ₹2.15 crore ~ ₹18.2 lakh ~ 8.5% ~ Filing S1081 ~ ","2019-20 ~ ₹1.98 crore ~ −₹22.6 lakh ~ −11.4% ~ Filing S1129 ~ ","2020-21 ~ —No figure ~ —No figure ~ —No figure ~ —No figure ~ Missing information","2021-22 ~ ₹4.13 crore ~ ₹29.8 lakh ~ 7.2% ~ Filing S1171 ~ Revised","2022-23 ~ ₹6.38 crore ~ ₹54 lakh ~ 8.5% ~ Filing S1204 ~ ","2023-24 ~ ₹8.91 lakh ~ ₹77,000 ~ 8.6% ~ Filing S1239 ~ Needs verification","2024-25 ~ ₹11.25 crore ~ ₹1.02 crore ~ 9.1% ~ Filing S1266 ~ "]
[edge] middle-click control, link to another page: {"newTab":"http://localhost:4283/other","thisTab":"unchanged","events":["mousedown b1","mouseup b1","auxclick b1"]}
[edge] middle-click control, #link: {"newTab":"http://localhost:4283/a#here","thisTab":"unchanged","events":["mousedown b1","mouseup b1","auxclick b1"]}
[edge] middle-click app, chart link: {"newTab":"http://localhost:4183/?year=2020-21#money","thisTab":"unchanged","events":["mousedown b1","mouseup b1","replaceState by page","auxclick b1","replaceState by page"]}
[edge] console app desktop: 0 message(s) in 12 loads 
[edge] console app phone: 0 message(s) in 12 loads 
[edge] console control, slow stylesheet desktop: 0 message(s) in 12 loads 
[edge] console control, slow stylesheet phone: 0 message(s) in 12 loads 
[edge] console control, no stylesheet desktop: 0 message(s) in 12 loads 
[edge] console control, no stylesheet phone: 0 message(s) in 12 loads 
[firefox] version: 162.0.1
[firefox] profit bars: 11.18/3.16 outlined 2px | 4.2/4.18 | 18.57/18.56 | 31.07/23.05 outlined 2px | 30.4/30.4 | 55.1/55.08 | 3/3 | 104.35/104.35  (screen box/geometry px)
[firefox] loss bar paths: ["M55.1667,175L 91.1667,175L 91.1667,176.581A 1.581,1.581,0,0,","M255.1667,175L 291.1667,175L 291.1667,194.052A 4,4,0,0,1,\n  "]
[firefox] painted heights px: [5.5,3.5,18,25,42,54.5,15,103.5]
[firefox] same bars, outline removed: 3.18/3.16 | 4.2/4.18 | 18.57/18.56 | 23.07/23.05 | 30.4/30.4 | 55.1/55.08 | 3/3 | 104.35/104.35
[firefox] control 20px-high outlined path: {"rect":28,"bbox":20}
[firefox] app cell: {"innerText":"Filing\nS1014","textContent":"Filing S1014","codes":[103,32,83]}
[firefox] control cell: {"innerText":"Filing\nS1014","textContent":"Filing S1014","codes":[103,32,83]}
[firefox] table by textContent: ["2016-17 ~ ₹18.4 lakh ~ −₹3.1 lakh ~ −16.8% ~ Filing S1014 ~ ","2017-18 ~ ₹96.4 lakh ~ ₹4.1 lakh ~ 4.3% ~ Filing S1042 ~ ","2018-19 ~ ₹2.15 crore ~ ₹18.2 lakh ~ 8.5% ~ Filing S1081 ~ ","2019-20 ~ ₹1.98 crore ~ −₹22.6 lakh ~ −11.4% ~ Filing S1129 ~ ","2020-21 ~ —No figure ~ —No figure ~ —No figure ~ —No figure ~ Missing information","2021-22 ~ ₹4.13 crore ~ ₹29.8 lakh ~ 7.2% ~ Filing S1171 ~ Revised","2022-23 ~ ₹6.38 crore ~ ₹54 lakh ~ 8.5% ~ Filing S1204 ~ ","2023-24 ~ ₹8.91 lakh ~ ₹77,000 ~ 8.6% ~ Filing S1239 ~ Needs verification","2024-25 ~ ₹11.25 crore ~ ₹1.02 crore ~ 9.1% ~ Filing S1266 ~ "]
[firefox] middle-click control, link to another page: {"newTab":"http://localhost:4281/other","thisTab":"unchanged","events":["mousedown b1","mouseup b1","auxclick b1"]}
[firefox] middle-click control, #link: {"newTab":"http://localhost:4281/a#here","thisTab":"unchanged","events":["mousedown b1","mouseup b1","auxclick b1"]}
[firefox] middle-click app, chart link: {"newTab":"http://localhost:4181/?year=2020-21#money","thisTab":"unchanged","events":["mousedown b1","mouseup b1","replaceState by page","auxclick b1","replaceState by page"]}
[firefox] console app desktop: 0 message(s) in 12 loads 
[firefox] console app phone: 0 message(s) in 12 loads 
[firefox] console control, slow stylesheet desktop: 0 message(s) in 12 loads 
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

page.goto: Page crashed
Call log:
[2m  - navigating to "http://localhost:4281/styled", waiting until "networkidle"[22m

    at [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p13\diag.mjs:57:87 {
  log: [
    '  - navigating to "http://localhost:4281/styled", waiting until "networkidle"'
  ]
}

Node.js v24.19.0
[webkit] version: 27.2
[webkit] profit bars: 3.16/3.16 outlined 2px | 4.18/4.18 | 18.56/18.56 | 23.05/23.05 outlined 2px | 30.4/30.4 | 55.08/55.08 | 3/3 | 104.35/104.35  (screen box/geometry px)
[webkit] loss bar paths: ["M55.1667,175L 91.1667,175L 91.1667,176.581A 1.581,1.581,0,0,","M255.1667,175L 291.1667,175L 291.1667,194.052A 4,4,0,0,1,\n  "]
[webkit] painted heights px: [5,3.5,18,25,42,54.5,15,104]
[webkit] same bars, outline removed: 3.16/3.16 | 4.18/4.18 | 18.56/18.56 | 23.05/23.05 | 30.4/30.4 | 55.08/55.08 | 3/3 | 104.35/104.35
[webkit] control 20px-high outlined path: {"rect":20,"bbox":20}
[webkit] app cell: {"innerText":"FilingS1014","textContent":"Filing S1014","codes":[103,32,83]}
[webkit] control cell: {"innerText":"FilingS1014","textContent":"Filing S1014","codes":[103,32,83]}
[webkit] table by textContent: ["2016-17 ~ ₹18.4 lakh ~ −₹3.1 lakh ~ −16.8% ~ Filing S1014 ~ ","2017-18 ~ ₹96.4 lakh ~ ₹4.1 lakh ~ 4.3% ~ Filing S1042 ~ ","2018-19 ~ ₹2.15 crore ~ ₹18.2 lakh ~ 8.5% ~ Filing S1081 ~ ","2019-20 ~ ₹1.98 crore ~ −₹22.6 lakh ~ −11.4% ~ Filing S1129 ~ ","2020-21 ~ —No figure ~ —No figure ~ —No figure ~ —No figure ~ Missing information","2021-22 ~ ₹4.13 crore ~ ₹29.8 lakh ~ 7.2% ~ Filing S1171 ~ Revised","2022-23 ~ ₹6.38 crore ~ ₹54 lakh ~ 8.5% ~ Filing S1204 ~ ","2023-24 ~ ₹8.91 lakh ~ ₹77,000 ~ 8.6% ~ Filing S1239 ~ Needs verification","2024-25 ~ ₹11.25 crore ~ ₹1.02 crore ~ 9.1% ~ Filing S1266 ~ "]
[webkit] middle-click control, link to another page: {"newTab":null,"thisTab":"http://localhost:4282/other","events":"page was replaced"}
[webkit] middle-click control, #link: {"newTab":null,"thisTab":"http://localhost:4282/a#here","events":["mousedown b1","mouseup b1","auxclick b1","hashchange"]}
[webkit] middle-click app, chart link: {"newTab":null,"thisTab":"http://localhost:4182/?year=2020-21#money","events":["mousedown b1","mouseup b1","replaceState by page","auxclick b1","hashchange"]}
[webkit] console app desktop: 0 message(s) in 12 loads 
[webkit] console app phone: 0 message(s) in 12 loads 
[webkit] console control, slow stylesheet desktop: 0 message(s) in 12 loads 
[webkit] console control, slow stylesheet phone: 0 message(s) in 12 loads 
[webkit] console control, no stylesheet desktop: 0 message(s) in 12 loads 
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

page.goto: Target page, context or browser has been closed
Call log:
[2m  - navigating to "http://localhost:4282/a", waiting until "networkidle"[22m

    at [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p13\diag.mjs:57:87 {
  log: [
    '  - navigating to "http://localhost:4282/a", waiting until "networkidle"'
  ]
}

Node.js v24.19.0
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2148. Tool result

*2026-12-26 17:52:48 IST · saved record 5776*

Tool: **Bash** · call `[TOOL CALL 0674]`

<!-- copy line=5776 part=0.0 field="result" bytes=7289 fenced=1 -->
```text
== mobile-1  LH 13.9.1 benchmark 1867 throttling cpu 4
 performance | largest-contentful-paint | w25 | 0.93 | 2.3 s | Largest Contentful Paint
 performance | total-blocking-time | w30 | 0.3 | 920 ms | Total Blocking Time
 performance | forced-reflow-insight | w0 | 0 |  | Forced reflow
 performance | image-delivery-insight | w0 | 0.5 | Est savings of 13 KiB | Improve image delivery
 performance | network-dependency-tree-insight | w0 | 0 |  | Network dependency tree
 performance | render-blocking-insight | w0 | 0 | Est savings of 110 ms | Render-blocking requests
 performance | interactive | w0 | 0.9 | 3.7 s | Time to Interactive
 performance | max-potential-fid | w0 | 0.13 | 430 ms | Max Potential First Input Delay
 performance | unused-javascript | w0 | 0 | Est savings of 88 KiB | Reduce unused JavaScript
 performance | mainthread-work-breakdown | w0 | 0 | 2.5 s | Minimize main-thread work
 seo | is-crawlable | w4.043478260869565 | 0 |  | Page is blocked from indexing
 seo | robots-txt | w1 | 0 | 25 errors found | robots.txt is not valid
 agentic-browsing | llms-txt | w1 | 0 |  | Received an HTML page instead of the llms.txt file. The server may have returned a fallback page because the file is missing, or a CDN or bot protecti
 agentic-browsing | ard-schema | w1 | 0 |  | ARD manifest is invalid
 main thread Script Evaluation 1168, Style & Layout 760, Other 434, Rendering 140, Garbage Collection 18, Parse HTML & CSS 13, Script Parsing & Compilation 9
 bootup index-DamLE8VE.js total 1508 script 1157 parse 4;  total 754 script 5 parse 0; Unattributable total 239 script 3 parse 0
 long tasks index-DamLE8VE.js@3329:434; index-DamLE8VE.js@2172:311; index-DamLE8VE.js@2483:204; index-DamLE8VE.js@2069:103; @796:91; index-DamLE8VE.js@3240:89; index-DamLE8VE.js@2687:65; Unattributable@607:56; Unattributable@663:50
 unused Charts-BhOayr69.js 59KiB of 123; index-DamLE8VE.js 29KiB of 95
 lcp [{"type":"table","headings":[{"key":"label","valueType":"text","label":"Subpart"},{"key":"duration","valueType":"ms","label":"Duration"}],"items":[{"subpart":"timeToFirstByte","label":"Time to first byte","duration":24.977},{"subpart":"elementRenderDelay","label":"Element render delay","duration":365.83}]},{"type":"node","lhId":"page-0-P","path":"1,HTML,1,BODY,1,DIV,2,MAIN,0,DIV,2,P","selector":"div#root > main#main > div.container-story > p.t-display","boundingRect":{"top":183,"bottom":293,"left":16,"right":396,"width":380,"height":110},"snippet":"<p class=\"t-display mt-8 max-w-3xl md:mt-10\">","nodeLabel":"In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue."}]
 transfer Total size was 315 KiB

== mobile-5  LH 13.9.1 benchmark 1855 throttling cpu 4
 performance | largest-contentful-paint | w25 | 0.94 | 2.2 s | Largest Contentful Paint
 performance | total-blocking-time | w30 | 0.57 | 510 ms | Total Blocking Time
 performance | forced-reflow-insight | w0 | 0 |  | Forced reflow
 performance | image-delivery-insight | w0 | 0.5 | Est savings of 13 KiB | Improve image delivery
 performance | network-dependency-tree-insight | w0 | 0 |  | Network dependency tree
 performance | render-blocking-insight | w0 | 0 | Est savings of 120 ms | Render-blocking requests
 performance | interactive | w0 | 0.93 | 3.4 s | Time to Interactive
 performance | max-potential-fid | w0 | 0.28 | 330 ms | Max Potential First Input Delay
 performance | unused-javascript | w0 | 0 | Est savings of 88 KiB | Reduce unused JavaScript
 seo | is-crawlable | w4.043478260869565 | 0 |  | Page is blocked from indexing
 seo | robots-txt | w1 | 0 | 25 errors found | robots.txt is not valid
 agentic-browsing | llms-txt | w1 | 0 |  | Received an HTML page instead of the llms.txt file. The server may have returned a fallback page because the file is missing, or a CDN or bot protecti
 agentic-browsing | ard-schema | w1 | 0 |  | ARD manifest is invalid
 main thread Script Evaluation 873, Style & Layout 529, Other 418, Rendering 108, Garbage Collection 16, Parse HTML & CSS 10, Script Parsing & Compilation 9
 bootup index-DamLE8VE.js total 1148 script 860 parse 3;  total 537 script 8 parse 1; Unattributable total 233 script 2 parse 0
 long tasks index-DamLE8VE.js@3158:333; index-DamLE8VE.js@2144:208; index-DamLE8VE.js@2352:160; @745:81; index-DamLE8VE.js@2066:78; Unattributable@603:62; index-DamLE8VE.js@2512:58; index-DamLE8VE.js@3105:53
 unused Charts-BhOayr69.js 59KiB of 123; index-DamLE8VE.js 29KiB of 95
 lcp [{"type":"table","headings":[{"key":"label","valueType":"text","label":"Subpart"},{"key":"duration","valueType":"ms","label":"Duration"}],"items":[{"subpart":"timeToFirstByte","label":"Time to first byte","duration":8.496},{"subpart":"elementRenderDelay","label":"Element render delay","duration":284.372}]},{"type":"node","lhId":"page-0-P","path":"1,HTML,1,BODY,1,DIV,2,MAIN,0,DIV,2,P","selector":"div#root > main#main > div.container-story > p.t-display","boundingRect":{"top":183,"bottom":293,"left":16,"right":396,"width":380,"height":110},"snippet":"<p class=\"t-display mt-8 max-w-3xl md:mt-10\">","nodeLabel":"In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue."}]
 transfer Total size was 315 KiB

== desktop-1  LH 13.9.1 benchmark 1795.5 throttling cpu 1
 performance | image-delivery-insight | w0 | 0.5 | Est savings of 14 KiB | Improve image delivery
 performance | network-dependency-tree-insight | w0 | 0 |  | Network dependency tree
 performance | render-blocking-insight | w0 | 0.5 |  | Render-blocking requests
 performance | max-potential-fid | w0 | 0.99 | 70 ms | Max Potential First Input Delay
 performance | unused-javascript | w0 | 0.5 | Est savings of 85 KiB | Reduce unused JavaScript
 seo | is-crawlable | w4.043478260869565 | 0 |  | Page is blocked from indexing
 seo | robots-txt | w1 | 0 | 25 errors found | robots.txt is not valid
 agentic-browsing | llms-txt | w1 | 0 |  | Received an HTML page instead of the llms.txt file. The server may have returned a fallback page because the file is missing, or a CDN or bot protecti
 agentic-browsing | ard-schema | w1 | 0 |  | ARD manifest is invalid

== desktop-3  LH 13.9.1 benchmark 1736 throttling cpu 1
 performance | largest-contentful-paint | w25 | 0.99 | 0.7 s | Largest Contentful Paint
 performance | total-blocking-time | w30 | 0.9 | 150 ms | Total Blocking Time
 performance | forced-reflow-insight | w0 | 0 |  | Forced reflow
 performance | image-delivery-insight | w0 | 0.5 | Est savings of 14 KiB | Improve image delivery
 performance | network-dependency-tree-insight | w0 | 0 |  | Network dependency tree
 performance | render-blocking-insight | w0 | 0.5 |  | Render-blocking requests
 performance | max-potential-fid | w0 | 0.88 | 140 ms | Max Potential First Input Delay
 performance | unused-javascript | w0 | 0 | Est savings of 85 KiB | Reduce unused JavaScript
 seo | is-crawlable | w4.043478260869565 | 0 |  | Page is blocked from indexing
 seo | robots-txt | w1 | 0 | 25 errors found | robots.txt is not valid
 agentic-browsing | llms-txt | w1 | 0 |  | Received an HTML page instead of the llms.txt file. The server may have returned a fallback page because the file is missing, or a CDN or bot protecti
 agentic-browsing | ard-schema | w1 | 0 |  | ARD manifest is invalid
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2149. Claude

*2026-12-26 17:53:07 IST · saved record 5786 · model claude-opus-5-6*

<!-- noreasoning line=5786 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2150. Claude

*2026-12-26 17:53:07 IST · saved record 5787 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=5787 part=0 field="thinking" bytes=279 fenced=1 -->
```text
One control-page cause is still unconfirmed: the Firefox console warning didn't show in 24 plain loads, and two diagnostic scripts hit my 110-second limit. I'm chasing that properly, starting with a short Lighthouse run to see how much of the mobile gap the charts account for.


```

---

### 2151. Claude

*2026-12-26 17:53:14 IST · saved record 5788 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0675]`

`command`:

<!-- copy line=5788 part=0 field="input:command" bytes=2220 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && sed -e "s/\[\['mobile', 5\], \['desktop', 3\]\]/[['mobile-nocharts', 3]]/" -e 's/--quiet`/--quiet --blocked-url-patterns=*Charts*`/' lh3.mjs > lh-nocharts.mjs && timeout 100 node lh-nocharts.mjs
cat > gen.mjs <<'EOF'
// Firefox/WebKit copies made from the project's CURRENT checks. Only the imports and the launch line change; fails if anything else would.
import { readFileSync, writeFileSync } from 'node:fs'
const here = import.meta.dirname.replaceAll('\\', '/'), qa = '[PROJECT FOLDER]/scripts/qa/'
const head = `import { createRequire as __cr } from 'node:module'
const __req = __cr('file:///[PROJECT FOLDER]/package.json'), __pw = __req('playwright-core')
const chromium = __pw[process.env.ENGINE]
`
for (const c of ['figures', 'journeys']) {
  let t = readFileSync(`${qa}check-${c}.mjs`, 'utf8').replaceAll('\r\n', '\n')
  const once = (a, b) => { if (t.split(a).length !== 2) throw Error(`${c}: ${a}`); t = t.replace(a, b) }
  once("import { chromium } from 'playwright-core'\n", '')
  once("chromium.launch({ channel: 'msedge' })", `chromium.launch({ executablePath: '${here}/browsers/' + (process.env.ENGINE === 'firefox' ? 'firefox-1589/firefox/firefox.exe' : 'webkit-2413/Playwright.exe') })`)
  if (c === 'figures') once("new URL('../../data/raw/filings.json', import.meta.url)", "new URL('file:///[PROJECT FOLDER]/data/raw/filings.json')")
  else once("import { AxeBuilder } from '@axe-core/playwright'\n", "const { AxeBuilder } = __cr('file:///[PROJECT FOLDER]/package.json')('@axe-core/playwright')\n")
  writeFileSync(`${here}/xb/check-${c}.mjs`, head + t)
}
EOF
node gen.mjs && for c in figures journeys; do diff --strip-trailing-cr "[PROJECT FOLDER]/scripts/qa/check-$c.mjs" xb/check-$c.mjs | grep -c '^[<>]'; done
sed -e "s/qa('preview')\], 2)/qa('preview'), ...['firefox', 'webkit'].flatMap((e) => ['figures', 'journeys'].map((c) => [\`\${e}-\${c}\`, \`node \"\${import.meta.dirname}\/xb\/check-\${c}.mjs\"\`, e]))], 2)/" -e "s/const run = (\[name, command\])/const run = ([name, command, ENGINE = ''])/" -e "s/NO_COLOR: '1' }/NO_COLOR: '1', ENGINE }/" suite2.mjs > suite3.mjs; tail -9 suite3.mjs
```

<!-- copy line=5788 part=0 field="input-rest" bytes=138 fenced=1 -->
```json
{
 "description": "Measure mobile without the charts, then regenerate the cross-browser copies and the suite runner",
 "timeout": 140000
}
```

---

### 2152. Tool result

*2026-12-26 17:54:03 IST · saved record 5789*

Tool: **Bash** · call `[TOOL CALL 0675]`

<!-- copy line=5789 part=0.0 field="result" bytes=1949 fenced=1 -->
```text
mobile-nocharts 1 exit 0 performance 91, accessibility 100, best-practices 96, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.4 s TBT 320 ms SI 1.3 s CLS 0.001 
mobile-nocharts 2 exit 0 performance 92, accessibility 100, best-practices 96, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.4 s TBT 290 ms SI 1.2 s CLS 0.001 
mobile-nocharts 3 exit 0 performance 91, accessibility 100, best-practices 96, seo 58, agentic-browsing 50 | FCP 0.8 s LCP 2.3 s TBT 310 ms SI 1.1 s CLS 0.001 
8
8
  child.stdout.on('data', (d) => (text += d)); child.stderr.on('data', (d) => (text += d))
  child.on('close', (code) => { writeFileSync(new URL(`${name}.log`, out), text); const l = text.split('\n'), ok = l.filter((x) => /^ok\s/.test(x)).length, bad = l.filter((x) => /^FAIL\s/.test(x)); console.log(`${name}: exit ${code}, ${ok} ok, ${bad.length} fail, ${Math.round((Date.now() - t) / 1000)}s`); bad.slice(0, 8).forEach((x) => console.log('    ' + x.slice(0, 200))); done() }) })
const pool = async (jobs, n) => { const q = [...jobs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await run(q.shift()) })) }
const qa = (n) => [`check-${n}`, `node scripts/qa/check-${n}.mjs`]
await run(['build', 'npm run build'])
await pool([['coverage', `npx vitest run --coverage --coverage.reportsDirectory="${new URL('coverage', out).pathname.slice(1)}"`], ['typecheck', 'npm run typecheck'], ['lint', 'npm run lint'], ['audit-data', 'python scripts/audit/verify.py'], ['audit-deps', 'npm audit']], 3)
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
await pool([qa('journeys'), qa('responsive'), qa('accessibility'), qa('story'), qa('figures'), qa('preview'), ...['firefox', 'webkit'].flatMap((e) => ['figures', 'journeys'].map((c) => [`${e}-${c}`, `node "${import.meta.dirname}/xb/check-${c}.mjs"`, e]))], 2)
await server.close(); process.exit(0)
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2153. Claude

*2026-12-26 17:54:06 IST · saved record 5793 · model claude-opus-5-6*

<!-- noreasoning line=5793 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2154. Claude

*2026-12-26 17:54:06 IST · saved record 5794 · model claude-opus-5-6*

<!-- copy line=5794 part=0 field="text" bytes=191 fenced=0 -->
That explains the gap: with the charts blocked, mobile scores 91–92. Now the full rerun: all Edge checks plus Firefox and WebKit with the refreshed copies, two at a time, keeping every log.

---

### 2155. Claude

*2026-12-26 17:54:07 IST · saved record 5795 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0676]`

`command`:

<!-- copy line=5795 part=0 field="input:command" bytes=132 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && node suite3.mjs review13 2>&1
```

<!-- copy line=5795 part=0 field="input-rest" bytes=122 fenced=1 -->
```json
{
 "description": "Run every check in Edge, plus figures and journeys in Firefox and WebKit",
 "run_in_background": true
}
```

---

### 2156. Claude

*2026-12-26 17:54:08 IST · saved record 5796 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0677]`

<!-- copy line=5796 part=0 field="input-rest" bytes=142 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/evidence/firefox-profit.png"
}
```

---

### 2157. Claude

*2026-12-26 17:54:08 IST · saved record 5797 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0678]`

<!-- copy line=5797 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/evidence/edge-profit.png"
}
```

---

### 2158. Claude

*2026-12-26 17:54:08 IST · saved record 5798 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0679]`

<!-- copy line=5798 part=0 field="input-rest" bytes=140 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/evidence/webkit-table.png"
}
```

---

### 2159. Tool result

*2026-12-26 17:54:08 IST · saved record 5799*

Tool: **Bash** · call `[TOOL CALL 0676]`

<!-- copy line=5799 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bfba2xwbi. Output is being written to: [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bfba2xwbi.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 2160. Tool result

*2026-12-26 17:54:09 IST · saved record 5806*

Tool: **Read** · call `[TOOL CALL 0679]`

<!-- image line=5806 part=0.0 file=main-record-05806-0-0.png sha256=e1b86f6dca1dde5eaa64fa002257f7ef78f2174f9105a5b5ceee55b4b39b82a0 -->
![Screenshot seen by Claude, record 5806](../assets/screenshots/main-record-05806-0-0.png)

---

### 2161. Tool result

*2026-12-26 17:54:09 IST · saved record 5807*

Tool: **Read** · call `[TOOL CALL 0677]`

<!-- image line=5807 part=0.0 file=main-record-05807-0-0.png sha256=db87593c934ab27f9ab93dda8c86fb1791ddf8f08cf0ad2edcf1064428a39ab4 -->
![Screenshot seen by Claude, record 5807](../assets/screenshots/main-record-05807-0-0.png)

---

### 2162. Tool result

*2026-12-26 17:54:09 IST · saved record 5808*

Tool: **Read** · call `[TOOL CALL 0678]`

<!-- image line=5808 part=0.0 file=main-record-05808-0-0.png sha256=ae2e8139fd1bbbdb7fc7f0e28507664a81ff262c7a540b611cd62228cb6e4243 -->
![Screenshot seen by Claude, record 5808](../assets/screenshots/main-record-05808-0-0.png)

---

### 2163. Claude

*2026-12-26 17:54:11 IST · saved record 5816 · model claude-opus-5-6*

<!-- noreasoning line=5816 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2164. Claude

*2026-12-26 17:54:11 IST · saved record 5817 · model claude-opus-5-6*

<!-- copy line=5817 part=0 field="text" bytes=178 fenced=0 -->
The Firefox and Edge charts match, and every figure in the WebKit table is right. The suite is still running; when it finishes I'll have the untruncated Firefox warning to trace.

---

### 2165. Automatic note (not typed by the user)

*2026-12-26 17:59:41 IST · saved record 5820*

<!-- copy line=5820 part=0 field="text" bytes=217 fenced=1 -->
```text
<local-command-caveat>The command below was run directly in Claude Code, not sent to you as a request, and its output goes straight to the user. It's recorded here as context for later messages.</local-command-caveat>
```

---

### 2166. User command and its output

*2026-12-26 17:59:41 IST · saved record 5821*

<!-- copy line=5821 part=0 field="text" bytes=135 fenced=1 -->
```text
<command-name>/model</command-name>
            <command-message>model</command-message>
            <command-args>haiku</command-args>
```

---

### 2167. User command and its output

*2026-12-26 17:59:41 IST · saved record 5822*

<!-- copy line=5822 part=0 field="text" bytes=76 fenced=1 -->
```text
<local-command-stdout>Set model to `claude-haiku-5-5`</local-command-stdout>
```

---

### 2168. Automatic notification (not typed by the user)

*2026-12-26 18:01:19 IST · saved record 5823*

<!-- copy line=5823 part=0 field="text" bytes=427 fenced=1 -->
```text
<task-notification>
<task-id>bfba2xwbi</task-id>
<tool-use-id>[TOOL CALL 0676]</tool-use-id>
<output-file>[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bfba2xwbi.output</output-file>
<status>completed</status>
<summary>Background command "Run every check in Edge, plus figures and journeys in Firefox and WebKit" completed (exit code 0)</summary>
</task-notification>
```

---

### 2169. Claude

*2026-12-26 18:01:22 IST · saved record 5856 · model claude-haiku-5-5*

<!-- noreasoning line=5856 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2170. Claude

*2026-12-26 18:01:22 IST · saved record 5857 · model claude-haiku-5-5*

<!-- copy line=5857 part=0 field="text" bytes=57 fenced=0 -->
The background suite has finished. I'll read its results.

---

### 2171. Claude

*2026-12-26 18:01:23 IST · saved record 5858 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 0680]`

`command`:

<!-- copy line=5858 part=0 field="input:command" bytes=537 fenced=1 -->
```bash
cat "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/[SESSION ID REDACTED]/[SESSION ID REDACTED]/tasks/bfba2xwbi.output"; echo ---; cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13/runs/review13" && for f in firefox-*.log webkit-*.log; do echo "== $f"; grep -E "^(FAIL|ok)" "$f" | grep FAIL | cut -c1-600; done; netstat -ano | grep LISTENING | grep -E ":41[789][0-9]"; cd "[PROJECT FOLDER]" && git status --short | wc -l && git log --oneline -1 && sha256sum data/raw/filings.json
```

<!-- copy line=5858 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "description": "Read the final suite results and failure lines"
}
```

---

### 2172. Tool result

*2026-12-26 18:01:24 IST · saved record 5859*

Tool: **Bash** · call `[TOOL CALL 0680]`

<!-- copy line=5859 part=0.0 field="result" bytes=3620 fenced=1 -->
```text
build: exit 0, 0 ok, 0 fail, 6s
coverage: exit 0, 0 ok, 0 fail, 8s
audit-data: exit 0, 0 ok, 0 fail, 0s
typecheck: exit 0, 0 ok, 0 fail, 9s
lint: exit 0, 0 ok, 0 fail, 10s
audit-deps: exit 0, 0 ok, 0 fail, 2s
check-journeys: exit 0, 151 ok, 0 fail, 117s
check-responsive: exit 0, 105 ok, 0 fail, 120s
check-story: exit 0, 77 ok, 0 fail, 94s
check-figures: exit 0, 73 ok, 0 fail, 14s
check-accessibility: exit 0, 52 ok, 0 fail, 119s
check-preview: exit 0, 37 ok, 0 fail, 21s
firefox-figures: exit 1, 72 ok, 1 fail, 28s
    FAIL profit chart: heights follow the figures, losses hang below zero 2016-17 11.2px, 2019-20 31.1px
webkit-figures: exit 1, 65 ok, 8 fail, 20s
    FAIL table row 2016-17: 2016-17 | ₹18.4 lakh | −₹3.1 lakh | −16.8% | FilingS1014 | 
    FAIL table row 2017-18: 2017-18 | ₹96.4 lakh | ₹4.1 lakh | 4.3% | FilingS1042 | 
    FAIL table row 2018-19: 2018-19 | ₹2.15 crore | ₹18.2 lakh | 8.5% | FilingS1081 | 
    FAIL table row 2019-20: 2019-20 | ₹1.98 crore | −₹22.6 lakh | −11.4% | FilingS1129 | 
    FAIL table row 2021-22: 2021-22 | ₹4.13 crore | ₹29.8 lakh | 7.2% | FilingS1171 | Revised
    FAIL table row 2022-23: 2022-23 | ₹6.38 crore | ₹54 lakh | 8.5% | FilingS1204 | 
    FAIL table row 2023-24: 2023-24 | ₹8.91 lakh | ₹77,000 | 8.6% | FilingS1239 | Needs verification
    FAIL table row 2024-25: 2024-25 | ₹11.25 crore | ₹1.02 crore | 9.1% | FilingS1266 | 
firefox-journeys: exit 1, 150 ok, 1 fail, 146s
    FAIL phone: console clean [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content." {file: "chrome://jugg
webkit-journeys: exit 1, 148 ok, 2 fail, 130s
    FAIL desktop: middle-click leaves this tab on 2024-25
    FAIL desktop: middle-click opens a new tab

[exited with code 0]
---
== firefox-figures.log
FAIL profit chart: heights follow the figures, losses hang below zero 2016-17 11.2px, 2019-20 31.1px
== firefox-journeys.log
FAIL phone: console clean [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content." {file: "chrome://juggler/content/content/main.js" line: 96}] | [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content." {file: "chrome://juggler/content/content/main.js" line: 96}] | [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled
== webkit-figures.log
FAIL table row 2016-17: 2016-17 | ₹18.4 lakh | −₹3.1 lakh | −16.8% | FilingS1014 | 
FAIL table row 2017-18: 2017-18 | ₹96.4 lakh | ₹4.1 lakh | 4.3% | FilingS1042 | 
FAIL table row 2018-19: 2018-19 | ₹2.15 crore | ₹18.2 lakh | 8.5% | FilingS1081 | 
FAIL table row 2019-20: 2019-20 | ₹1.98 crore | −₹22.6 lakh | −11.4% | FilingS1129 | 
FAIL table row 2021-22: 2021-22 | ₹4.13 crore | ₹29.8 lakh | 7.2% | FilingS1171 | Revised
FAIL table row 2022-23: 2022-23 | ₹6.38 crore | ₹54 lakh | 8.5% | FilingS1204 | 
FAIL table row 2023-24: 2023-24 | ₹8.91 lakh | ₹77,000 | 8.6% | FilingS1239 | Needs verification
FAIL table row 2024-25: 2024-25 | ₹11.25 crore | ₹1.02 crore | 9.1% | FilingS1266 | 
== webkit-journeys.log
FAIL desktop: middle-click leaves this tab on 2024-25
FAIL desktop: middle-click opens a new tab
33
d6ced31 feat: improve responsive design and accessibility
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 2173. Claude

*2026-12-26 18:01:55 IST · saved record 5863 · model claude-haiku-5-5*

<!-- noreasoning line=5863 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2174. Claude

*2026-12-26 18:01:55 IST · saved record 5864 · model claude-haiku-5-5*

<!-- copy line=5864 part=0 field="text" bytes=187 fenced=0 -->
The suite finished with the expected results. Before writing the breakdown I'll check the test counts, the Firefox warning source, and whether the Lighthouse build matches the final code.

---

### 2175. Claude

*2026-12-26 18:01:57 IST · saved record 5865 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 0681]`

`command`:

<!-- copy line=5865 part=0 field="input:command" bytes=904 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && grep -E "Tests " runs/review13/test.log; grep -E "passed|failed" runs/review13/typecheck.log runs/review13/lint.log | head -3; grep -E "checks passed|problem" runs/review13/audit-data.log; grep -E "vulnerab" runs/review13/audit-deps.log; grep -o "juggler[^\"]*" runs/review13/firefox-journeys.log | sort | uniq -c; grep -o "Layout was forced" runs/review13/firefox-journeys.log | wc -l
cd "[PROJECT FOLDER]" && sha256sum dist/index.html dist/assets/*.js | head; git diff --stat HEAD -- src/services src/data data fixtures scripts/audit tests/unit/evidence.test.ts tests/unit/quality.test.ts | tail -1; git status --short | wc -l; git log --oneline -1; netstat -ano | grep LISTENING | grep -E ":41[789][0-9]|:4173"; curl -s -o /dev/null -w "5173:%{http_code}\n" http://localhost:5173/design-system.html
```

<!-- copy line=5865 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Confirm the test counts, the warning source and the build hashes"
}
```

---

### 2176. Tool result

*2026-12-26 18:01:59 IST · saved record 5873*

Tool: **Bash** · call `[TOOL CALL 0681]`

<!-- copy line=5873 part=0.0 field="result" bytes=487 fenced=1 -->
```text
grep: runs/review13/test.log: No such file or directory
74/74 checks passed
found 0 vulnerabilities
     19 juggler/content/content/main.js
19
6d75fbdcd196e4a69c7110c1188145c5f2c7447fee80f9b9d123da05c60d2524 *dist/index.html
5b5385fe14e4eae5873091054d887914ae9a07bbfa1d71135a42d6c96fcc5ae4 *dist/assets/Charts-BhOayr69.js
eef3e9277f1c323b6b92f9e66389cfabda19534b3381a62e11307105236f9c21 *dist/assets/index-DamLE8VE.js
33
d6ced31 feat: improve responsive design and accessibility
5173:200
```

---

### 2177. Claude

*2026-12-26 18:02:00 IST · saved record 5878 · model claude-haiku-5-5*

<!-- noreasoning line=5878 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2178. Claude

*2026-12-26 18:02:05 IST · saved record 5879 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 0682]`

`command`:

<!-- copy line=5879 part=0 field="input:command" bytes=2669 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p13" && grep -E "Tests |Test Files" runs/review13/coverage.log; grep -E "^(Statements|Branches|Lines)" runs/review13/coverage.log; cd "[PROJECT FOLDER]" && python - <<'EOF'
import io
p='docs/RESPONSIVE_AND_ACCESSIBILITY.md'; t=io.open(p,encoding='utf-8',newline='').read()
old=t[t.index('### Lighthouse 13.9.1'):t.index('### Can the checks fail?')]
new='''### Lighthouse 13.9.1

Final build (the same files as the last checks), headless Edge, default settings. Mobile: five runs. Desktop: three runs.

| Category | Mobile (5 runs) | Desktop (3 runs) |
|---|---|---|
| Performance | 77, 79, 85, 83, 86 | 100, 100, 97 |
| Accessibility | 100 in every run | 100 in every run |
| Best practices | 100 in every run | 100 in every run |
| SEO | 58 in every run (deliberate `noindex`) | 58 |

Measured values, mobile: largest paint 2.2 to 3.2s (target 2.5s); total blocking time 510 to 920ms; layout shift 0.001. Desktop: largest paint 0.5 to 0.7s; total blocking time 10 to 150ms; layout shift 0.

Mobile performance misses the target of 90. Lighthouse reports these failing or weak audits on mobile:
- Reduce unused JavaScript: about 88 KiB. The chart code (`Charts-*.js`, 59 KiB of 123 KiB unused on load) is requested as soon as the story draws, and the main script has 29 KiB of 95 KiB unused.
- Total blocking time and main-thread work: script evaluation 0.9 to 1.2s of main-thread time, from the main script's start-up. Long tasks are all in that script.
- Largest paint: the first paragraph (the headline) is delayed by about 0.3s of element render time after it arrives.

Not a page fault: the robots, crawlability, llms.txt and agent-manifest audits fail because the page is deliberately `noindex` and no such files exist.

A diagnostic only, not a score for the product: with the chart file blocked, mobile performance was 91 to 92 in three runs. The page then shows its figures table instead of charts, so it is not a valid measure of the real page. It shows the chart code is the main cost. Moving it off the start-up path would change when the charts appear, so it is not done here; it is for your decision.

'''
t=t.replace(old,new)
t=t.replace('Mobile performance misses the project’s targets (90, and 2.5s). The Phase 12 build scored 76 to 86, so this is not new. The SEO score is 58 because the page is deliberately `noindex`.\n','')
io.open(p,'w',encoding='utf-8',newline='').write(t)
EOF
grep -n "75 to 84\|76 to 86\|77\|Lighthouse" docs/ACCEPTANCE_CRITERIA.md PROJECT_PROGRESS.md docs/TECHNICAL_ARCHITECTURE.md docs/RESPONSIVE_AND_ACCESSIBILITY.md | head -30
```

<!-- copy line=5879 part=0 field="input-rest" bytes=74 fenced=1 -->
```json
{
 "description": "Record the final Lighthouse results in the documents"
}
```

---

### 2179. Tool result

*2026-12-26 18:02:06 IST · saved record 5880*

Tool: **Bash** · call `[TOOL CALL 0682]`

<!-- copy line=5880 part=0.0 field="result" bytes=7072 fenced=1 -->
```text
 Test Files  12 passed (12)
      Tests  158 passed (158)
Statements   : 86.08% ( 1083/1258 )
Branches     : 86.45% ( 1028/1189 )
Lines        : 86.06% ( 809/940 )
docs/ACCEPTANCE_CRITERIA.md:43:| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
docs/ACCEPTANCE_CRITERIA.md:44:| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
docs/ACCEPTANCE_CRITERIA.md:73:| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance 75 to 84: **not met** |
docs/ACCEPTANCE_CRITERIA.md:74:| U6 | Partly | Lighthouse mobile: CLS 0.001, met. LCP 2.2 to 3.2s over four runs, mostly over the limit: **not met** |
PROJECT_PROGRESS.md:86:First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md
PROJECT_PROGRESS.md:95:- Not done: screen reader, real devices, Firefox, Safari, Lighthouse
PROJECT_PROGRESS.md:223:- Lighthouse mobile performance is 75 to 84, below the target of 90 (criterion U5); largest paint is mostly above 2.5s (U6). The committed Phase 12 build scores the same, so this is not new. Reducing the script loaded at the start is the likely remedy and is not done.
PROJECT_PROGRESS.md:229:Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (production build), preview 37 (development server). Before the fixes one check failed (story, 76 of 77, the test fault above). The new assertions fail on the Phase 12 build. Lighthouse: accessibility 100, best practices 100, performance 100 on desktop and 75 to 84 on mobile. Real phone check: Not yet done. Windows Narrator check: Not yet done.
PROJECT_PROGRESS.md:233:Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Browser checks passed in Edge: responsive 85, accessibility 45, journeys 132, story 77 (production build), preview 37 (development server). No screen reader, real device, Firefox, Safari or Lighthouse testing.
PROJECT_PROGRESS.md:237:Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build), preview 37 (on the development server). One coverage run failed on a 5 second timeout before the timeout was raised. Screenshots viewed at 320, 375 and 390px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:239:Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen size, from a wrong filed value in the check itself. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:241:Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:247:Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:253:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
PROJECT_PROGRESS.md:255:Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:259:Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
docs/TECHNICAL_ARCHITECTURE.md:131:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 100 on desktop, 75 to 84 on a simulated phone, below the target of 90. Nothing was measured on a real phone.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:106:| Page | `node scripts/qa/check-story.mjs` | 77 of 77 |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:122:### Lighthouse 13.9.1
docs/RESPONSIVE_AND_ACCESSIBILITY.md:128:| Performance | 77, 79, 85, 83, 86 | 100, 100, 97 |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:135:Mobile performance misses the target of 90. Lighthouse reports these failing or weak audits on mobile:
docs/RESPONSIVE_AND_ACCESSIBILITY.md:164:- Lighthouse ran on the development machine with a simulated phone, not a real one.
```

---

### 2180. Claude

*2026-12-26 18:02:09 IST · saved record 5891 · model claude-haiku-5-5*

<!-- noreasoning line=5891 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2181. Claude

*2026-12-26 18:02:09 IST · saved record 5892 · model claude-haiku-5-5*

<!-- copy line=5892 part=0 field="text" bytes=199 fenced=0 -->
The final Lighthouse numbers differ from the earlier ones I'd written into the documents, and the Firefox and WebKit counts changed in the final run. I'll correct every document to the final figures.

---

### 2182. Claude

*2026-12-26 18:02:13 IST · saved record 5893 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 0683]`

`command`:

<!-- copy line=5893 part=0 field="input:command" bytes=2516 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && python - <<'EOF'
import io
def sub(p,pairs):
    t=io.open(p,encoding='utf-8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
    for a,b in pairs:
        assert t.count(a)==1,(p,a[:70],t.count(a)); t=t.replace(a,b)
    io.open(p,'w',encoding='utf-8',newline='').write(t.replace('\n','\r\n') if crlf else t)
sub('docs/RESPONSIVE_AND_ACCESSIBILITY.md',[
("- The figures and journey checks were adapted to run there. Firefox: 72 of 73 figures, 148 of 149 journeys. WebKit: 65 of 73 figures, 146 of 148 journeys.",
 "- The figures and journey checks were adapted to run there (the final run, on the final build). Firefox: 72 of 73 figures, 150 of 151 journeys. WebKit: 65 of 73 figures, 148 of 150 journeys. The journey count differs between engines because a check is skipped when its new tab does not open."),
])
sub('docs/ACCEPTANCE_CRITERIA.md',[
("Lighthouse mobile performance 75 to 84: **not met**","Lighthouse mobile performance 77 to 86 over five runs: **not met**"),
("LCP 2.2 to 3.2s over four runs, mostly over the limit: **not met**","LCP 2.2 to 3.2s over five runs, four of five over the limit: **not met**"),
])
sub('docs/TECHNICAL_ARCHITECTURE.md',[
("Lighthouse (Phase 13): performance 100 on desktop, 75 to 84 on a simulated phone, below the target of 90.","Lighthouse (Phase 13, final build): performance 97 to 100 on desktop, 77 to 86 on a simulated phone over five runs, below the target of 90."),
])
sub('PROJECT_PROGRESS.md',[
("- Lighthouse mobile performance is 75 to 84, below the target of 90 (criterion U5); largest paint is mostly above 2.5s (U6). The committed Phase 12 build scores the same, so this is not new. Reducing the script loaded at the start is the likely remedy and is not done.",
 "- Lighthouse mobile performance is 77 to 86 over five runs, below the target of 90 (criterion U5); largest paint is 2.2 to 3.2s, four of five over 2.5s (U6). Main causes: about 88 KiB of unused JavaScript, mostly the chart code requested at start-up. The Phase 12 build scored 76 to 86, so this is not new. Moving the chart code is not done (it would change when charts appear)."),
("Lighthouse: accessibility 100, best practices 100, performance 100 on desktop and 75 to 84 on mobile.",
 "Lighthouse (final build): accessibility 100 and best practices 100 on desktop and mobile; performance 97 to 100 on desktop and 77 to 86 on mobile; SEO 58 (deliberate noindex)."),
])
EOF
git diff --check; git status --short | wc -l; sha256sum data/raw/filings.json
```

<!-- copy line=5893 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "description": "Correct the Lighthouse and browser counts in the documents"
}
```

---

### 2183. Tool result

*2026-12-26 18:02:14 IST · saved record 5894*

Tool: **Bash** · call `[TOOL CALL 0683]`

<!-- copy line=5894 part=0.0 field="result" bytes=90 fenced=1 -->
```text
33
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 2184. Claude

*2026-12-26 18:02:33 IST · saved record 5898 · model claude-haiku-5-5*

<!-- noreasoning line=5898 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2185. Claude

*2026-12-26 18:02:43 IST · saved record 5899 · model claude-haiku-5-5*

<!-- copy line=5899 part=0 field="text" bytes=6590 fenced=0 -->
## Phase 13: final verification evidence

Phase 14 has not been started. Nothing has been committed, pushed or deployed.

### 1. Lighthouse 13.9.1, final production build

Run in headless Edge on the same files the final checks used. Mobile had five runs and desktop three.

| Category | Mobile (5 runs) | Desktop (3 runs) |
|---|---|---|
| Performance | 77, 79, 85, 83, 86 | 100, 100, 97 |
| Accessibility | 100 every run | 100 every run |
| Best practices | 100 every run | 100 every run |
| SEO | 58 every run | 58 |

- **Mobile measures:** largest paint 2.2–3.2s (target 2.5s), total blocking time 510–920ms, layout shift 0.001.
- **Desktop measures:** largest paint 0.5–0.7s, blocking time 10–150ms, layout shift 0.
- **SEO 58** is expected: the page is deliberately `noindex`. The robots, crawlability, llms.txt and agent-manifest audits fail for the same reason or because those files do not exist.
- **Important failed or weak mobile audits:**
  - Reduce unused JavaScript: about 88 KiB. The chart code (`Charts-*.js`, 59 KiB of 123 KiB unused on load) is requested as soon as the story draws.
  - Main-thread work: script evaluation took 0.9–1.2s, and every long task comes from the main script's start-up.
  - Forced-reflow insight scored 0 on mobile. I did not investigate it further.
- **Why mobile performance is below 90:** mostly start-up JavaScript, with charts a large part of it. As a diagnostic only, with the chart file blocked, mobile scored 91, 92 and 91. That is not a valid score for the product, because the page then shows its table instead of charts. Moving the chart code off the start-up path would change when charts appear, so I have not done it. That decision is yours.

Earlier documents said 75–84 over four runs. They now carry these five-run figures, with the Phase 12 comparison.

### 2. Browser failure breakdown

The failing checks, all from the final run:

| Engine | Check | Failure |
|---|---|---|
| Firefox figures | profit chart, heights | FY2016-17 drawn 11.2px (expected about 3.2px); FY2019-20 drawn 31.1px (expected about 23.1px) |
| Firefox journeys | phone console clean | Warning "Layout was forced before the page was fully loaded", source `chrome://juggler/content/content/main.js` (19 repeats) |
| WebKit figures | 8 figures-table rows | Row text reads "FilingS1014" where the expected text is "Filing S1014" (same for all 8 filing rows) |
| WebKit journeys | desktop middle-click | "leaves this tab" and "opens a new tab" both failed |

**Root causes and evidence:**

- **Firefox figures (test tooling).** Firefox's bounding box for a stroked SVG path includes the stroke, so the outlined loss bars measure about 8px taller than they are drawn.
  - Edge reads the same bars as 3.16px and 23.05px.
  - With the outline removed, Firefox reads 3.18px and 23.07px.
  - A plain 20px outlined path measures 28px in Firefox and 20px in Edge and WebKit.
  - Pixels from a 2× screenshot give Firefox 5.5px and 25px against Edge's 5px and 25px.
  - I did not establish exactly why Firefox adds the extra 8px. The conclusion rests on these measurements, and the pixel reading is approximate.
- **Firefox console warning (test tooling, not conclusive for the page).** The warning's source is Playwright's own Firefox protocol script, not app code. It did not reproduce in 12 controlled loads of the app on phone size, so I cannot say what triggers it.
- **WebKit figures (test tooling).** WebKit's `innerText` drops the space after visually hidden text. The app's text content is correct ("Filing S1014"). A control page with identical markup gives the same WebKit output. The values in all eight rows match.
- **WebKit middle-click (test tooling; Safari not verified).** Playwright's WebKit build opens no new tabs. A middle-click on a plain control link navigated the same page, and the app's click handler ran in WebKit. In Edge and Firefox the same app link opened a new tab and left the tab unchanged, and Firefox passed the middle-click journeys. Real Safari has not been tested.
- **Other observations.** Firefox crashed (`Page crashed`), and WebKit closed its page (`Target page … closed`), on control pages containing no app code, during the diagnostic runs. I did not investigate these further.

**Manually verified:** I compared the Firefox and Edge profit charts visually and they match. I checked the WebKit table values against the source. I checked the middle-click behaviour of control pages in Edge and Firefox.

**Inconclusive:** real Safari; the exact cause of the Firefox 8px measurement; what triggers the Firefox console warning; whether the app's middle-click path behaves correctly in WebKit.

I did not change any assertion to make these pass. Evidence files are in `[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p13\evidence\`.

### 3. Re-run after the final fixes

Every check was rerun on the final code (the Firefox and WebKit copies were regenerated from the current checks):

| Check | Result |
|---|---|
| Edge: figures / responsive / accessibility / journeys / story / preview | 73 / 105 / 52 / 151 / 77 / 37, all passed |
| Firefox: figures / journeys | 72 of 73 passed; 150 of 151 passed |
| WebKit: figures / journeys | 65 of 73 passed; 148 of 150 passed |

The figures check in Edge and Firefox also runs on the production build. The journey count differs between engines because a check is skipped when its new tab does not open.

### 4. Confirmations

- **`filings.json` SHA-256:** `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`, unchanged from the start.
- **Calculations and classifications:** `git diff` against `d6ced31` shows no changes in `src/services`, `src/data`, `data`, `fixtures`, `scripts/audit` or the evidence and quality tests. Phase 13 changed presentation and browser checks only.
- **Typecheck, lint, build:** all exit 0.
- **Unit tests:** 158 of 158 passed, in 12 files. Coverage is 86% statements, 86% branches and 86% lines.
- **Audit verifier:** 74/74.
- **Dependency audit:** 0 vulnerabilities.
- **Git:** on `main` at `d6ced31`, with no remote. 33 entries are modified or new and uncommitted. Nothing has been committed, pushed or deployed.
- **Servers:** none of mine are still running. Your dev server on port 5173 is untouched.

**Phase 13 status:** Ready for review. The documents now carry these numbers. The changed documents are `PROJECT_PROGRESS.md`, `docs/RESPONSIVE_AND_ACCESSIBILITY.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/ACCEPTANCE_CRITERIA.md` and `docs/INTERACTION_SPECIFICATION.md`.
