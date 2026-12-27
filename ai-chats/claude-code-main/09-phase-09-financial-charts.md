# Claude Code main conversation: phase 09 financial charts

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 9. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 410. User

*2026-12-25 15:32:04 IST · saved record 1094*

<!-- copy line=1094 part=0 field="text" bytes=3701 fenced=1 -->
```text


<pasted_content id="99dc">
## Phase 9 — Financial Charts and Visual Storytelling

Implement the financial charts for Tarangini Packaging Private Limited.

The objective is not merely to display graphs. The charts should help a first-time reader understand the company's financial journey accurately, including growth, decline, profitability and missing financial periods.

### 1. Inspect before implementing

Review:
- The original filings JSON.
- The existing calculation engine.
- Financial normalization rules.
- The company story and timeline from Phase 8.
- The approved design system and UX architecture.
- The current application screenshots.

Reuse the existing calculation engine. Do not introduce a second calculation system or hardcode financial figures.

### 2. Financial visualizations

Implement the most useful visualizations:

**Revenue history**
- Show annual revenue across available financial years.
- Format values consistently in the appropriate units.
- Make missing financial years visibly distinct from zero revenue.
- Do not connect chart lines across missing periods in a misleading way.

**Profit and loss history**
- Show profit and loss clearly.
- Support negative values.
- Make losses visually distinguishable without relying on colour alone.

**Profitability**
- Show profit margin where the required values are available.
- Handle zero or missing revenue safely.
- Never calculate or display misleading percentages.

**Year-over-year changes**
- Show revenue and profit changes only when comparable periods exist.
- Explain the calculation basis.
- Avoid presenting misleading growth percentages when the comparison is invalid.

### 3. Chart interactions

Where useful, implement:
- Tooltips with exact values and financial years.
- Clickable data points.
- Clear year labels.
- Accessible chart summaries.
- Useful annotations for significant changes.
- A way to inspect the underlying source filing.

Every displayed figure must be traceable to the relevant source record.

### 4. Important dataset considerations

Pay particular attention to:

- The missing FY 2020–21.
- The revised FY 2021–22 accounts.
- The significant difference between FY 2022–23 and FY 2023–24.
- The subsequent FY 2024–25 figures.
- The mixed original reporting units.

Do not assume a large change is an error. Show what the data establishes and distinguish it from questions that require verification.

### 5. Design requirements

- Follow the approved FileSure-inspired design system.
- Maintain a clear visual hierarchy.
- Keep charts readable on desktop and mobile.
- Avoid generic dashboard styling.
- Avoid unnecessary gradients, decorative chart elements and excessive animation.
- Use consistent typography, spacing, labels and number formatting.
- Make missing and revised data understandable without overwhelming the reader.

### 6. Testing

Add tests for:
- Missing financial years.
- Zero revenue.
- Negative profit.
- Large financial values.
- Mixed reporting units.
- Revised financial statements.
- Invalid or unavailable values.
- Year-over-year calculations.
- Chart data continuity across missing periods.

Run typecheck, lint, unit tests and build. Inspect the actual charts in the browser at desktop and mobile widths.

### 7. Completion report

Report:
- Charts implemented.
- How each chart gets its data.
- How missing and revised periods are represented.
- How figures link back to source filings.
- Files created or modified.
- Tests run and actual results.
- Screenshots or browser observations.
- Known limitations.

Update `PROJECT_PROGRESS.md`.

**STOP after Phase 9 and wait for my approval. Do not start Phase 10.**
</pasted_content id="99dc">

```

---

### 411. Claude

*2026-12-25 15:32:27 IST · saved record 1098 · model claude-sonnet-5-6*

<!-- noreasoning line=1098 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 412. Claude

*2026-12-25 15:32:27 IST · saved record 1099 · model claude-sonnet-5-6*

<!-- copy line=1099 part=0 field="text" bytes=189 fenced=0 -->
Starting Phase 9. It reaches the year panel's margin calculation (R3 from the audit), so I'll fix that as part of this work. R1, R2 and R4 stay as they are unless the charts force a change.

---

### 413. Claude

*2026-12-25 15:32:29 IST · saved record 1100 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0135]`

`command`:

<!-- copy line=1100 part=0 field="input:command" bytes=577 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -n 72,200p scripts/qa/check-story.mjs; cat src/components/ui/Badge.tsx src/components/ui/Card.tsx; cat tests/unit/builders.ts; sed -n 1,60p tests/unit/narrative.test.ts; sed -n 105,160p tests/unit/narrative.test.ts; grep -n '"unit"' data/raw/filings.json | head; python -c "
import json;d=json.load(open('data/raw/filings.json',encoding='utf-8'))
for f in d['filings']:
  if f['form']=='Accounts': print(f['id'],f['financial_year'],f['unit'],f['revenue'],f['profit'],f.get('note',''))"; grep -n "revenue\|profit\|loss\|flag\b" src/styles/tokens.css
```

<!-- copy line=1100 part=0 field="input-rest" bytes=76 fenced=1 -->
```json
{
 "description": "Read browser checks, test helpers and accounts records"
}
```

---

### 414. Tool result

*2026-12-25 15:32:30 IST · saved record 1106*

Tool: **Bash** · call `[TOOL CALL 0135]`

<!-- copy line=1106 part=0.0 field="result" bytes=13348 fenced=1 -->
```text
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

await page.locator('#money').getByRole('button', { name: /S1266/ }).click()
await page.locator('#money').getByRole('link', { name: 'Show in all filings' }).first().click()
await page.waitForTimeout(200)
const focused = await page.evaluate(() => ({ text: document.activeElement?.textContent ?? '', expanded: document.activeElement?.getAttribute('aria-expanded') }))
report(focused.text.includes('S1266') && focused.expanded === 'true', 'a source link clears the filter, opens and focuses the record')

await ready(page, `${url}#filing-S1081`)
await page.waitForTimeout(200)
report((await page.locator('#filings button[aria-expanded="true"]').count()) === 2, 'a shared link to S1081 opens both rows')

await page.getByRole('link', { name: 'See what needs checking' }).click()
await page.waitForTimeout(200)
report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs checking" moves focus to the section')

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
report((await phone.locator('#money h3').textContent()) === '2018-19', 'phone: tapping a chart column selects the year')

// Failure state: block the chart code and expect the table instead.
const broken = await browser.newPage()
await broken.route('**/Charts-*.js', (route) => route.abort())
await broken.goto(url, { waitUntil: 'networkidle' })
report(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'chart failure falls back to the table')

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
import { CircleCheck, CircleDashed, CircleHelp, FilePenLine, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

const tones = {
  neutral: 'bg-surface-strong text-body',
  brand: 'bg-action-soft text-action',
  success: 'bg-success-soft text-success',
  error: 'bg-error-soft text-error',
  check: 'bg-check-soft text-check',
}

export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
  return (
    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 text-xs font-medium whitespace-nowrap', tones[tone])}>
      {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
      {children}
    </span>
  )
}

/* Data status has fixed words, icons and colours, so it reads the same everywhere and never by colour alone. */
const statuses = {
  confirmed: { tone: 'error', icon: TriangleAlert, label: 'Confirmed inconsistency' },
  check: { tone: 'check', icon: CircleHelp, label: 'Needs checking' },
  revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
  missing: { tone: 'neutral', icon: CircleDashed, label: 'Not in the data' },
  asFiled: { tone: 'success', icon: CircleCheck, label: 'No issue found' },
} as const

export type DataStatus = keyof typeof statuses

export function StatusBadge({ status }: { status: DataStatus }) {
  const { tone, icon, label } = statuses[status]
  return (
    <Badge tone={tone} icon={icon}>
      {label}
    </Badge>
  )
}
import type { HTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

/*
 * panel:  a self-contained object (chart, filing record). The only card with a shadow.
 * aside:  supporting material, set back on a tinted surface.
 * check:  something a person needs to verify.
 */
const variants = {
  panel: 'rounded-card border border-line bg-page shadow-card',
  aside: 'rounded-card bg-surface',
  check: 'rounded-field border border-check-line bg-check-soft',
}

export function Card({ variant = 'panel', className, ...props }: HTMLAttributes<HTMLDivElement> & { variant?: keyof typeof variants }) {
  return <div className={cx('min-w-0 p-4 md:p-6', variants[variant], className)} {...props} />
}
/* Small invented filings for testing rules the real file does not exercise. Never shown on the page. */
let next = 0
const id = () => `T${++next}`

export const accounts = (year: string, revenue: unknown, profit: unknown, extra: Record<string, unknown> = {}) => ({
  id: id(), form: 'Accounts', filed: `${Number(year.slice(0, 4)) + 1}-10-30`, financial_year: year, unit: 'rupees', revenue, profit, ...extra,
})
export const filing = (form: string, filed: string, extra: Record<string, unknown> = {}) => ({ id: id(), form, filed, financial_year: null, ...extra })
export const dataset = (...filings: unknown[]) => ({ company: 'Test Co', note: 'test data', filings })
import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { buildStory } from '../../src/services/narrative/story'
import type { Story } from '../../src/services/narrative/types'
import { accounts, dataset, filing } from './builders'

const build = (input: unknown) => buildStory(buildFinancialSummary(input))
const story = build(raw)
const events = (s: Story) => s.chapters.flatMap((c) => c.events)
const flat = (value: unknown) => JSON.stringify(value).replaceAll('\u00a0', ' ').replaceAll('\\u00a0', ' ')
/** Only the text a reader could see: every string, not the empty fields. */
const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : typeof value === 'object' && value ? Object.values(value).flatMap(strings) : [])
const words = (s: Story) => strings([s.opening, s.chapters, s.issues, s.notes, s.closing, s.headline, s.years.map((y) => y.sentence)]).join('\n').replaceAll('\u00a0', ' ')

describe('ordering', () => {
  it('runs oldest first', () => {
    const dates = events(story).map((e) => e.date)
    expect(dates).toEqual([...dates].sort())
    expect(dates[0]).toBe('2016-07-11')
  })

  it('places a year’s results, then its revision and annual return, at the year’s end', () => {
    expect(events(story).filter((e) => e.date === '2022-03-31').map((e) => e.kind)).toEqual(['results', 'revision'])
    expect(events(story).filter((e) => e.date === '2023-03-31').map((e) => e.kind)).toEqual(['results', 'shareholders'])
  })

  it('keeps the loan filings in filed order, repayment first', () => {
    expect(events(story).filter((e) => e.kind === 'loan').map((e) => [e.date, e.category])).toEqual([
      ['2019-06-30', 'concern'],
      ['2020-01-20', 'concern'],
    ])
  })

  it('does not depend on the order of the file', () => {
    const reversed = build({ ...raw, filings: [...raw.filings].reverse() })
    const shape = (s: Story) => s.chapters.map((c) => [c.title, c.events.map((e) => [e.date, e.kind, e.title])])
    expect(shape(reversed)).toEqual(shape(story))
  })

  it('gives every event its own key, inside exactly one chapter', () => {
    const keys = events(story).map((e) => e.key)
    expect(new Set(keys).size).toBe(keys.length)
  })
})

describe('grounding', () => {
  it('cites at least one real filing for every event', () => {
    const ids = new Set(raw.filings.map((f) => f.id))
    for (const event of events(story)) {
      expect(event.sources.length, event.title).toBeGreaterThan(0)
      expect(event.sources.filter((id) => !ids.has(id))).toEqual([])
    }
  })

  it('leaves no filing out of the timeline', () => {
    const cited = new Set(events(story).flatMap((e) => e.sources))
    expect([...new Set(raw.filings.map((f) => f.id))].filter((id) => !cited.has(id))).toEqual([])
  })

    expect(story.closing.checkFirst).toHaveLength(3)
  })

  it('marks what needs checking', () => {
    expect(events(story).filter((e) => e.category === 'concern').map((e) => e.kind)).toEqual(['loan', 'loan', 'gap', 'revision', 'results'])
    expect([...story.filingNotes.values()].filter((n) => n === 'Listed twice')).toHaveLength(2)
  })
})

describe('other shapes of data', () => {
  it('copes with an empty file', () => {
    const empty = build(dataset())
    expect([empty.chapters, empty.opening, empty.latest]).toEqual([[], [], null])
    expect(empty.headline).toMatchObject({ direction: null, records: 'No gaps or conflicts were found.' })
  })

  it('copes with one year and no incorporation filing', () => {
    const one = build(dataset(accounts('2020-21', 100, -5)))
    expect(events(one).map((e) => e.title)).toEqual(['First accounts: a loss'])
    expect(one.closing.reading).toEqual(['The filings do not say why revenue or profit changed.'])
  })

  it('says a fall is a fall', () => {
    const falling = build(dataset(accounts('2020-21', 1000, 10), accounts('2021-22', 500, -10)))
    expect(falling.headline.direction).toContain('Revenue down 50.0% in a year')
    expect(falling.headline.rising).toBe(false)
    expect(falling.closing.reading[0]).toContain('does less business')
    expect(events(falling).at(-1)!.title).toBe('A loss-making year')
  })

  it('describes board changes that happen alone', () => {
    const board = build(
      dataset(
        filing('Incorporation', '2016-05-01', { directors: ['A'], capital_inr: 1 }),
        filing('Director joined', '2018-01-01', { name: 'B' }),
        filing('Director left', '2019-01-01', { name: 'A' }),
      ),
    )
    expect(events(board).map((e) => [e.title, e.what])).toEqual([
      ['The company is registered', 'It began with one director, A, and capital of ₹1.'],
      ['A director joins', 'B joined.'],
      ['A director leaves', 'A left.'],
    ])
  })
})
21:   "unit": "rupees",
37:   "unit": "lakhs",
61:   "unit": "lakhs",
70:   "unit": "lakhs",
87:   "unit": "lakhs",
110:   "unit": "lakhs",
119:   "unit": "lakhs",
137:   "unit": "crores",
153:   "unit": "lakhs",
162:   "unit": "lakhs",
S1014 2016-17 rupees 1840000 -310000 
S1042 2017-18 lakhs 96.4 4.1 
S1081 2018-19 lakhs 214.7 18.2 
S1081 2018-19 lakhs 214.7 18.2 
S1129 2019-20 lakhs 198.3 -22.6 
S1166 2021-22 lakhs 402.9 31.5 
S1171 2021-22 lakhs 412.9 29.8 Revised
S1204 2022-23 crores 6.38 0.54 
S1239 2023-24 lakhs 8.91 0.77 
S1266 2024-25 lakhs 1124.6 102.3 
73:  --color-revenue: var(--chart-blue);
74:  --color-profit: var(--chart-green);
75:  --color-loss: var(--chart-red);
76:  --color-flag: var(--chart-amber);
177:  --color-revenue: var(--color-revenue);
178:  --color-profit: var(--color-profit);
179:  --color-loss: var(--color-loss);
180:  --color-flag: var(--color-flag);
```

---

### 415. Claude

*2026-12-25 15:32:56 IST · saved record 1109 · model claude-sonnet-5-6*

<!-- noreasoning line=1109 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 416. Claude

*2026-12-25 15:32:56 IST · saved record 1110 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1110 part=0 field="thinking" bytes=205 fenced=1 -->
```text
The calculation engine already gives growth, margin and status, so I'm only adding the rupee change in profit there. The year panel will stop computing margin itself, and I'm writing the data side first.


```

---

### 417. Claude

*2026-12-25 15:34:01 IST · saved record 1111 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0136]`

`command`:

<!-- copy line=1111 part=0 field="input:command" bytes=33006 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > /tmp/p9.py <<'EOF'
from pathlib import Path
def edit(path, old, new, count=1):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert s.count(old)==count,(path,old,s.count(old)); p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')

y='src/services/financial/years.ts'
edit(y,"  profitChange: ProfitChange\n  confidence","  profitChange: ProfitChange\n  /** Rupee change in profit, under the same conditions as profitChange. */\n  profitDelta: number | null\n  confidence")
edit(y,"      profitChange: status === 'reported' && previous?.status === 'reported' ? profitChange(previous.profit, profit) : null,",
"""      profitChange: comparable ? profitChange(previous.profit, profit) : null,
      profitDelta: comparable && previous.profit !== null && profit !== null ? profit - previous.profit : null,""")
edit(y,"    years.push({\n      ...base,","    const comparable = status === 'reported' && previous?.status === 'reported'\n    years.push({\n      ...base,")

t='src/services/narrative/types.ts'
edit(t,"  sentence: string\n  /** The figures first filed","""  sentence: string
  /** Profit as a share of revenue, from the engine. null comes with the reason. */
  margin: number | null
  marginNote: string | null
  /** The numbers and unit exactly as filed. */
  asFiled: { unit: string; revenue: unknown; profit: unknown } | null
  /** The figures first filed""")
edit(t,"export type Story = {\n  years: YearView[]","""/** One year set against the year before. Each side is either a change or the reason there is none. */
export type ChangeRow = {
  year: string
  filing: string | null
  previousFiling: string | null
  revenue: string | null
  revenueBlocked: string | null
  profit: string | null
}

export type ChartStory = {
  summaries: { revenue: string; profit: string; margin: string }
  /** What the charts cannot show by shape alone. */
  readingNotes: Array<{ text: string; sources: string[] }>
  unitsNote: string
  changes: ChangeRow[]
}

export type Story = {
  years: YearView[]
  charts: ChartStory""")

n='src/services/narrative/years.ts'
edit(n,"      sentence: yearSentence(summary, year),\n","""      sentence: yearSentence(summary, year),
      margin: year.margin.ratio,
      marginNote: year.margin.reason && marginNotes[year.margin.reason],
      asFiled: year.source?.unit ? { unit: year.source.unit, revenue: year.source.raw.revenue, profit: year.source.raw.profit } : null,
""")
edit(n,"export function yearViews","""const marginNotes = {
  missing: 'No margin: a figure is not available.',
  'zero-revenue': 'No margin: revenue is zero.',
  'negative-revenue': 'No margin: revenue is negative.',
}

export function yearViews""")

s='src/services/narrative/story.ts'
edit(s,"import { buildChapters } from './chapters'","import { buildChapters } from './chapters'\nimport { buildChartStory } from './charts'")
edit(s,"  return {\n    years,\n","  return {\n    years,\n    charts: buildChartStory(summary, years),\n")

Path('src/services/narrative/charts.ts').write_text("""/* The words around the charts, and the series they plot. All figures come from the engine. */
import type { FinancialSummary } from '../financial/summary'
import type { YearRecord } from '../financial/years'
import type { ChangeRow, ChartStory, YearView } from './types'
import { list, money, percent } from './words'

/**
 * One point for every financial year, absent ones included. A year without a value stays null,
 * which the charts draw as an empty slot and a break in the line, never as zero.
 */
export const chartSeries = (years: readonly YearView[], measure: 'revenue' | 'profit' | 'margin') =>
  years.map((y) => ({ year: y.year, value: y[measure], flagged: y.status === 'check', revised: y.status === 'revised' }))

export const signedPercent = (ratio: number) => `${ratio < 0 ? '−' : ''}${percent(ratio)}`

type Valued = { year: string; value: number; flagged: boolean }

function extremes(series: ReturnType<typeof chartSeries>) {
  const valued = series.filter((p): p is typeof p & Valued => p.value !== null)
  if (!valued.length) return null
  const sorted = [...valued].sort((a, b) => a.value - b.value)
  return { valued, low: sorted[0]!, high: sorted.at(-1)! }
}

const caution = (p: Valued) => (p.flagged ? ' (needs checking)' : '')
const at = (p: Valued, text = money(p.value)) => `${text} in ${p.year}${caution(p)}`

function summaries(summary: FinancialSummary, years: readonly YearView[]): ChartStory['summaries'] {
  const gaps = summary.missingYears.length ? ` No accounts for ${list(summary.missingYears)}.` : ''
  const revenue = extremes(chartSeries(years, 'revenue'))
  const profit = extremes(chartSeries(years, 'profit'))
  const margin = extremes(chartSeries(years, 'margin'))
  const losses = profit?.valued.filter((p) => p.value < 0) ?? []
  const flagged = margin?.valued.filter((p) => p.flagged).map((p) => p.year) ?? []

  return {
    revenue: revenue ? `Highest ${at(revenue.high)}, lowest ${at(revenue.low)}.${gaps}` : 'No revenue figures.',
    profit: profit
      ? `${losses.length ? `Losses in ${list(losses.map((p) => p.year))}, the largest ${money(-profit.low.value)}.` : 'No losses.'}${profit.high.value > 0 ? ` Largest profit ${at(profit.high)}.` : ''}${gaps}`
      : 'No profit figures.',
    margin: margin
      ? `From ${at(margin.low, signedPercent(margin.low.value))} to ${at(margin.high, signedPercent(margin.high.value))}.${flagged.length ? ` ${list(flagged)} comes from figures that need checking.` : ''}${gaps}`
      : 'No year has the figures needed for a margin.',
  }
}

function changeRow(year: YearRecord, previous: YearRecord): ChangeRow {
  const { growth, profitChange, profitDelta } = year
  const flagged = [previous, year].filter((y) => y.status === 'flagged').map((y) => y.year)
  const blocked = {
    'first-year': 'No year before it',
    'missing-value': `No usable accounts for ${year.year}`,
    'previous-missing': `No usable accounts for ${previous.year}`,
    'previous-unresolved': `${previous.year} has competing accounts`,
    'zero-or-negative-base': 'Revenue is zero or negative',
    flagged: `${list(flagged)} needs checking`,
  }
  const amount = profitDelta === null ? '' : money(Math.abs(profitDelta))
  const profitWords = {
    'turned-to-profit': `Loss to profit, up ${amount}`,
    'turned-to-loss': `Profit to loss, down ${amount}`,
    higher: `Up ${amount}`,
    lower: `Down ${amount}`,
    unchanged: 'No change',
  }
  return {
    year: year.year,
    filing: year.source?.id ?? null,
    previousFiling: previous.source?.id ?? null,
    revenue: growth.available
      ? `${growth.change > 0 ? 'Up' : growth.change < 0 ? 'Down' : 'No change,'} ${percent(growth.change)}${growth.caveats.includes('from-partial-year') ? ', from a shorter first year' : ''}`
      : null,
    revenueBlocked: growth.available ? null : blocked[growth.reason],
    profit: profitChange && profitWords[profitChange],
  }
}

function readingNotes(summary: FinancialSummary): ChartStory['readingNotes'] {
  const { years } = summary
  const usable = (y: YearRecord) => y.status === 'reported' && y.revenue !== null
  return years.flatMap((year, i) => {
    if (year.status === 'flagged') {
      const around = [years.slice(0, i).findLast(usable), years.slice(i + 1).find(usable)].filter((y) => !!y)
      return [{
        text: `${year.year} revenue is filed as ${money(year.revenue!)}, against ${list(around.map((y) => `${money(y.revenue!)} in ${y.year}`))}. The data cannot show whether business changed that sharply or the figure or unit is wrong.`,
        sources: [year, ...around].flatMap((y) => (y.source ? [y.source.id] : [])),
      }]
    }
    if (year.status === 'missing') return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: [] }]
    if (year.revised && year.source && year.history.length) {
      return [{ text: `${year.year} shows the revised accounts. The first version is kept.`, sources: [year.source.id, ...year.history.map((f) => f.id)] }]
    }
    return []
  })
}

export function buildChartStory(summary: FinancialSummary, years: readonly YearView[]): ChartStory {
  const units = [...new Set(years.flatMap((y) => (y.asFiled ? [y.asFiled.unit] : [])))]
  return {
    summaries: summaries(summary, years),
    readingNotes: readingNotes(summary),
    unitsNote: units.length > 1 ? `Accounts were filed in ${list(units)}. All are converted to the same scale here.` : units.length ? `Accounts were filed in ${units[0]}.` : '',
    changes: summary.years.slice(1).map((year, i) => changeRow(year, summary.years[i]!)),
  }
}
""",encoding='utf-8',newline='\n')

edit('src/lib/format.ts',"export function formatDate(","""const percentage = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })

/** 0.091 -> "9.1%", with a true minus sign. */
export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`

export function formatDate(""")

# ---- components
b='src/components/chart/YearBars.tsx'
edit(b,"export type BarDatum = { year: string; value: number | null; flagged?: boolean }","export type BarDatum = {\n  year: string\n  value: number | null\n  flagged?: boolean\n  revised?: boolean\n  /** Extra tooltip lines: exact value, how it was filed, which filing. */\n  detail?: string[]\n}")
edit(b,"function YearColumns(","export function YearColumns(")
edit(b,"  standalone?: boolean\n}","  standalone?: boolean\n  /** One sentence saying what the chart shows, for readers who cannot take it in by eye. */\n  summary?: string\n}")
edit(b,"syncId, standalone = true }: Props) {","syncId, standalone = true, summary }: Props) {")
edit(b,"  const plotted = data.map(","  const chosen = data.find((point) => point.year === selected)\n  const plotted = data.map(")
edit(b,"""    const { value, flagged } = payload as BarDatum""","""    const { value, flagged, revised } = payload as BarDatum""")
edit(b,"""    return (
      <g>
        <Rectangle x={x} y={barTop} width={width} height={size} fill={fill} radius={value < 0 ? [0, 0, r, r] : [r, r, 0, 0]} />""","""    // A loss is hollow as well as red and below zero, so it never depends on colour.
    const paint = value < 0 && !flagged ? { fill: 'var(--color-page)', stroke: chart.loss, strokeWidth: 2 } : { fill }
    return (
      <g>
        <Rectangle x={x} y={barTop} width={width} height={size} {...paint} radius={value < 0 ? [0, 0, r, r] : [r, r, 0, 0]} />
        {revised && !flagged && (
          <g aria-hidden="true">
            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-action-soft)" stroke="var(--color-action)" strokeWidth={1.5} />
            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-action)">
              R
            </text>
          </g>
        )}""")
edit(b,"""        <span className="t-caption">₹ crore, years ending March</span>
      </figcaption>""","""        <span className="t-caption">₹ crore, years ending March</span>
      </figcaption>
      {summary && <p className="t-small mt-1">{summary}</p>}
      {/* Answers a tap straight away, wherever the year panel happens to be. */}
      {chosen && (
        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
          {chosen.year}: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
        </p>
      )}""")
edit(b,"margin={{ top: 8,","margin={{ top: 22,")
edit(b,"tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={40} />","tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width=\"auto\" />")
edit(b,"const axisLabel = (crore: number) => String(crore).replace('-', '−')","const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })\nconst axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')")
edit(b,"""                    <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>""","""                    <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
                    {point.detail?.map((line) => (
                      <p key={line} className="t-num text-muted">
                        {line}
                      </p>
                    ))}""")

Path('src/components/chart/MarginLine.tsx').write_text("""import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
import { formatPercent } from '../../lib/format'
import { chart } from './chartTheme'
import { YearColumns, type BarDatum } from './YearBars'

type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }

const canHover = () => window.matchMedia('(hover: hover)').matches

/* Profit divided by revenue, one point a year. The line stops at a year with no value. */
export function MarginLine({ data, title, summary, selected, onSelect, syncId }: Props) {
  const plotted = data.map((point) => ({ ...point, percent: point.value === null ? null : point.value * 100 }))
  const chosen = data.find((point) => point.year === selected)

  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need checking.
  const dot = ({ cx, cy, payload }: DotItemDotProps) => {
    const { year, value, flagged } = payload as BarDatum
    if (value === null || cx === undefined || cy === undefined) return <g key={year} />
    if (flagged) {
      return (
        <g key={year}>
          <circle cx={cx} cy={cy} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
            ?
          </text>
        </g>
      )
    }
    return <circle key={year} cx={cx} cy={cy} r={4.5} fill={value < 0 ? 'var(--color-page)' : chart.profit} stroke={value < 0 ? chart.loss : chart.profit} strokeWidth={2} />
  }

  return (
    <figure className="min-w-0">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="t-subtitle">{title}</span>
        <span className="t-caption">Profit as % of revenue</span>
      </figcaption>
      <p className="t-small mt-1">{summary}</p>
      {chosen && (
        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
          {chosen.year}: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
        </p>
      )}
      <div className="mt-3 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
            <CartesianGrid vertical={false} stroke={chart.grid} />
            <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
            {/* A band scale puts each point in the middle of the same column as the bars. */}
            <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
            <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width="auto" />
            {data
              .filter((point) => point.value === null)
              .map((point) => (
                <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
              ))}
            <ReferenceLine y={0} stroke="var(--color-line-input)" />
            {canHover() && (
              <Tooltip
                content={({ active, payload, label }) => {
                  const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
                  if (!active || !point) return null
                  return (
                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
                      <p className="text-muted">Year {point.year}</p>
                      <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
                      {point.detail?.map((line) => (
                        <p key={line} className="t-num text-muted">
                          {line}
                        </p>
                      ))}
                    </div>
                  )
                }}
              />
            )}
            <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
            <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}
""",encoding='utf-8',newline='\n')

Path('src/components/story/Charts.tsx').write_text("""import { story } from '../../data/story'
import { formatInrExact } from '../../lib/format'
import { chartSeries } from '../../services/narrative/charts'
import type { YearView } from '../../services/narrative/types'
import { MarginLine } from '../chart/MarginLine'
import { YearBars } from '../chart/YearBars'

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

const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))

/** Loaded on demand: the charting library is the largest part of the page. */
export default function Charts({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
  const { summaries } = story.charts
  const shared = { selected, onSelect, syncId: 'years' }
  return (
    <div className="space-y-8">
      <YearBars title="Revenue" tone="revenue" data={data('revenue')} summary={summaries.revenue} standalone={false} {...shared} />
      <YearBars title="Profit or loss" tone="profit" data={data('profit')} summary={summaries.profit} standalone={false} {...shared} />
      <MarginLine title="Profit margin" data={data('margin')} summary={summaries.margin} {...shared} />
    </div>
  )
}
""",encoding='utf-8',newline='\n')

Path('src/components/story/Changes.tsx').write_text("""import { story } from '../../data/story'

const Filing = ({ id }: { id: string }) => (
  <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
    {id}
  </a>
)

/* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
export function Changes() {
  return (
    <div className="mt-10">
      <h3 className="t-subtitle">Change from the year before</h3>
      <p className="t-small mt-1 max-w-(--width-reading)">
        Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
      </p>
      <table className="t-small mt-3 w-full border-collapse">
        <thead>
          <tr className="border-b border-line-input text-left text-muted">
            <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
            <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
            <th scope="col" className="py-2 font-medium">Profit</th>
          </tr>
        </thead>
        <tbody>
          {story.charts.changes.map((row) => (
            <tr key={row.year} className="border-b border-line align-top">
              <th scope="row" className="py-2 pr-3 text-left font-normal">
                <span className="t-num block whitespace-nowrap">{row.year}</span>
                <span className="flex flex-wrap gap-x-2 text-muted">
                  {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
                </span>
              </th>
              {row.revenue === null && row.profit === null ? (
                <td colSpan={2} className="py-2 text-muted">Not compared. {row.revenueBlocked}.</td>
              ) : (
                <>
                  <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? <span className="text-muted">Not compared. {row.revenueBlocked}.</span>}</td>
                  <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
""",encoding='utf-8',newline='\n')

m='src/components/story/Money.tsx'
edit(m,"import { ChartBoundary } from './ChartBoundary'","import { KeepYears } from '../ui/KeepYears'\nimport { SourceList } from '../ui/SourceRef'\nimport { Changes } from './Changes'\nimport { ChartBoundary } from './ChartBoundary'")
edit(m,'{[0, 1].map((i) => (','{[0, 1, 2].map((i) => (')
p=Path(m); s=p.read_text(encoding='utf-8')
start=s.index('      <div className="grid items-start'); end=s.index('      <details className="mt-6">')
s=s[:start]+"""      {story.charts.readingNotes.length > 0 && (
        <div className="mb-8 max-w-(--width-reading)">
          <h3 className="t-subtitle">Before reading the charts</h3>
          <ul className="mt-2 space-y-3">
            {story.charts.readingNotes.map((note) => (
              <li key={note.text}>
                <p className="t-small mb-2">
                  <KeepYears text={note.text} />
                </p>
                <SourceList ids={note.sources} showDate={false} />
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8">
        <div className="min-w-0 space-y-6">
          <YearPicker value={selected} onChange={onSelect} />
          <p className="t-caption">
            {story.charts.unitsNote} On the charts, “?” needs checking, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
          </p>
          <ChartBoundary>
            <Suspense fallback={<ChartPlaceholder />}>
              <Charts selected={selected} onSelect={onSelect} />
            </Suspense>
          </ChartBoundary>
        </div>
        <div className="lg:sticky lg:top-4" data-panel>
          <YearPanel year={year} />
        </div>
      </div>
      <Changes />
"""+s[end:]
p.write_text(s,encoding='utf-8',newline='\n')

yp='src/components/story/YearPanel.tsx'
edit(yp,"import { formatInrExact, formatInrShort }","import { formatInrExact, formatInrShort, formatPercent }")
edit(yp,"  const margin = revenue && profit !== null ? (profit / revenue) * 100 : null\n","  const { margin, marginNote, asFiled } = year\n  const filedAs = (value: unknown) => asFiled && <dd className=\"t-caption t-num\">Filed as {String(value)} {asFiled.unit}</dd>\n")
edit(yp,"""            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
""","""            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
            {filedAs(asFiled?.revenue)}
""")
edit(yp,"""{formatInrShort(Math.abs(profit))}</dd>
""","""{formatInrShort(Math.abs(profit))}</dd>
            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
            {filedAs(asFiled?.profit)}
""")
edit(yp,"""          {margin !== null && (
            <div>
              <dt className="t-small text-muted">Profit margin (calculated)</dt>
              <dd className="t-subtitle t-num">{margin.toFixed(1).replace('-', '−')}%</dd>
            </div>
          )}""","""          <div>
            <dt className="t-small text-muted">Profit margin (calculated)</dt>
            <dd className={margin === null ? 't-small' : 't-subtitle t-num'}>{margin === null ? marginNote : formatPercent(margin)}</dd>
          </div>""")

f='src/components/story/FiguresTable.tsx'
edit(f,"['Year', 'Revenue', 'Profit or loss', 'Filing', 'Note']","['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note']")
edit(f,"i === 1 || i === 2 ?","i >= 1 && i <= 3 ?")
edit(f,"{money(year.profit)}</td>\n","{money(year.profit)}</td>\n              <td className=\"t-num py-2 pr-3 text-right text-ink\">{year.margin === null ? '—' : formatPercent(year.margin)}</td>\n")
edit(f,"import { formatInrShort }","import { formatInrShort, formatPercent }")

edit('scripts/qa/check-story.mjs',"page.locator('#money h3')","page.locator('#money [data-panel] h3')")
edit('scripts/qa/check-story.mjs',"phone.locator('#money h3')","phone.locator('#money [data-panel] h3')")
edit('scripts/qa/check-story.mjs',"// Failure state:","""// Charts: three of them, the gap drawn as a gap, and a selection echoed beside each.
await ready(page)
report((await page.locator('#money figure').count()) === 3, 'three charts are drawn')
report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).match(/M/g).length === 2, 'the margin line breaks at the missing year')
report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).length > 0, 'the margin line is drawn')
await page.getByRole('radio', { name: /FY20/ }).check()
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

// Failure state:""")

Path('tests/unit/charts.test.ts').write_text("""import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { formatPercent } from '../../src/lib/format'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { chartSeries } from '../../src/services/narrative/charts'
import { buildStory } from '../../src/services/narrative/story'
import { accounts, dataset } from './builders'

const build = (input: unknown) => buildStory(buildFinancialSummary(input))
const plain = (value: unknown) => JSON.stringify(value).replaceAll('\\u00a0', ' ')
const story = build(raw)
const year = (s: typeof story, name: string) => s.years.find((y) => y.year === name)!
const change = (s: typeof story, name: string) => s.charts.changes.find((c) => c.year === name)!

describe('the real series', () => {
  it('has a slot for every year, with the missing one empty rather than zero', () => {
    for (const measure of ['revenue', 'profit', 'margin'] as const) {
      const series = chartSeries(story.years, measure)
      expect(series.map((p) => p.year)).toEqual(['2016-17', '2017-18', '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25'])
      expect(series.filter((p) => p.value === null).map((p) => p.year)).toEqual(['2020-21'])
    }
  })

  it('converts mixed units to rupees and keeps the number as filed', () => {
    expect([year(story, '2016-17').revenue, year(story, '2022-23').revenue, year(story, '2024-25').revenue]).toEqual([1_840_000, 63_800_000, 112_460_000])
    expect(year(story, '2022-23').asFiled).toEqual({ unit: 'crores', revenue: 6.38, profit: 0.54 })
    expect(story.charts.unitsNote).toContain('rupees, lakhs and crores')
  })

  it('plots the revised accounts and keeps the first version', () => {
    expect(chartSeries(story.years, 'revenue').find((p) => p.revised)).toMatchObject({ year: '2021-22', value: 41_290_000 })
    expect(plain(story.charts.readingNotes)).toContain('"S1171","S1166"')
  })

  it('takes margin from the engine', () => {
    expect(formatPercent(year(story, '2019-20').margin!)).toBe('−11.4%')
    expect(formatPercent(year(story, '2024-25').margin!)).toBe('9.1%')
    expect(year(story, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: a figure is not available.' })
  })

  it('gives year-on-year change only between comparable years', () => {
    expect(plain(change(story, '2022-23').revenue)).toBe('"Up 54.5%"')
    expect(change(story, '2017-18').revenue).toContain('from a shorter first year')
    expect(change(story, '2020-21')).toMatchObject({ revenue: null, profit: null, revenueBlocked: 'No usable accounts for 2020-21' })
    expect(change(story, '2021-22')).toMatchObject({ revenue: null, profit: null, revenueBlocked: 'No usable accounts for 2020-21' })
    for (const name of ['2023-24', '2024-25']) expect(change(story, name)).toMatchObject({ revenue: null, profit: null, revenueBlocked: '2023-24 needs checking' })
  })

  it('states profit change in rupees, with the direction in words', () => {
    expect(plain(change(story, '2017-18').profit)).toBe('"Loss to profit, up ₹7.2 lakh"')
    expect(plain(change(story, '2019-20').profit)).toBe('"Profit to loss, down ₹40.8 lakh"')
  })

  it('every change and note points at real filings', () => {
    const ids = new Set(raw.filings.map((f) => f.id))
    const cited = [...story.charts.changes.flatMap((c) => [c.filing, c.previousFiling]), ...story.charts.readingNotes.flatMap((n) => n.sources)]
    expect(cited.filter((id) => id !== null && !ids.has(id))).toEqual([])
  })
})

describe('awkward data', () => {
  it('keeps zero revenue as zero, with no margin and no growth from it', () => {
    const s = build(dataset(accounts('2020-21', 0, -10), accounts('2021-22', 100, 5)))
    expect(chartSeries(s.years, 'revenue')[0]!.value).toBe(0)
    expect(year(s, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: revenue is zero.' })
    expect(change(s, '2021-22')).toMatchObject({ revenue: null, revenueBlocked: 'Revenue is zero or negative' })
    expect(change(s, '2021-22').profit).toContain('Loss to profit')
  })

  it('gives no margin for negative revenue', () => {
    const s = build(dataset(accounts('2020-21', -100, -10)))
    expect(year(s, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: revenue is negative.' })
  })

  it('keeps a loss negative', () => {
    const s = build(dataset(accounts('2020-21', 100, -250)))
    expect(chartSeries(s.years, 'profit')[0]!.value).toBe(-250)
    expect(formatPercent(year(s, '2020-21').margin!)).toBe('−250.0%')
  })

  it('handles very large values exactly', () => {
    const s = build(dataset(accounts('2020-21', 250_000, 1, { unit: 'crores' })))
    expect(year(s, '2020-21').revenue).toBe(2_500_000_000_000)
    expect(plain(s.charts.summaries.revenue)).toContain('₹2,50,000 crore')
  })

  it('treats an unusable value as unavailable', () => {
    const s = build(dataset(accounts('2020-21', 100, 10), accounts('2021-22', 'n/a', 5), accounts('2022-23', 300, 10)))
    expect(chartSeries(s.years, 'revenue').map((p) => p.value)).toEqual([100, null, 300])
    expect(change(s, '2022-23').revenue).toBeNull()
  })

  it('copes with no accounts at all', () => {
    const s = build(dataset())
    expect(s.charts.changes).toEqual([])
    expect(s.charts.summaries.margin).toBe('No year has the figures needed for a margin.')
  })
})
""",encoding='utf-8',newline='\n')
EOF
python /tmp/p9.py && npm run typecheck 2>&1 | tail -20; npm run lint 2>&1 | tail -10; npx vitest run 2>&1 | tail -30
```

<!-- copy line=1111 part=0 field="input-rest" bytes=92 fenced=1 -->
```json
{
 "description": "Apply Phase 9 chart code and tests, then run typecheck, lint and tests"
}
```

---

### 418. Tool result

*2026-12-25 15:34:22 IST · saved record 1117*

Tool: **Bash** · call `[TOOL CALL 0136]`

<!-- copy line=1117 part=0.0 field="result" bytes=279 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .


 RUN  v5.1.2 [PROJECT FOLDER]


 Test Files  7 passed (7)
      Tests  120 passed (120)
   Start at  15:34:21
   Duration  862ms (import 41%, transform 38%, tests 15%, worker 6%)
```

---

### 419. Claude

*2026-12-25 15:34:24 IST · saved record 1120 · model claude-sonnet-5-6*

<!-- noreasoning line=1120 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 420. Claude

*2026-12-25 15:34:24 IST · saved record 1121 · model claude-sonnet-5-6*

<!-- copy line=1121 part=0 field="text" bytes=93 fenced=0 -->
Typecheck, lint and 120 tests pass. Next, the build, then the browser checks and screenshots.

---

### 421. Claude

*2026-12-25 15:34:25 IST · saved record 1122 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0137]`

<!-- copy line=1122 part=0 field="input-rest" bytes=157 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && npm run build 2>&1 | grep -E \"app-|YearBars|Charts-|built|rror\"",
 "description": "Build the production bundle"
}
```

---

### 422. Claude

*2026-12-25 15:34:25 IST · saved record 1123 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0138]`

<!-- copy line=1123 part=0 field="input-rest" bytes=167 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Serve the built page on port 4173",
 "run_in_background": true
}
```

---

### 423. Tool result

*2026-12-25 15:34:35 IST · saved record 1125*

Tool: **Bash** · call `[TOOL CALL 0137]`

<!-- copy line=1125 part=0.0 field="result" bytes=404 fenced=1 -->
```text
dist/assets/app-Drcc2_Lv.css                                     35.61 kB │ gzip:   8.03 kB
dist/assets/Charts-CWZ12STK.js                                   26.30 kB │ gzip:   8.10 kB
dist/assets/app-B_anXgtT.js                                     268.85 kB │ gzip:  85.64 kB
dist/assets/YearBars-BWRsXEyb.js                                429.09 kB │ gzip: 120.92 kB
[32m✓ built in 1.78s[39m
```

---

### 424. Tool result

*2026-12-25 15:34:35 IST · saved record 1126*

Tool: **Bash** · call `[TOOL CALL 0138]`

<!-- copy line=1126 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: biweaqix3. Output is being written to: [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\biweaqix3.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 425. Claude

*2026-12-25 15:34:39 IST · saved record 1129 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0139]`

`command`:

<!-- copy line=1129 part=0 field="input:command" bytes=1030 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && S="[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p9"; mkdir -p "$S"
node scripts/qa/check-story.mjs 2>&1; node scripts/qa/check-preview.mjs 2>&1 | tail -6
cat > scripts/qa/_shot.mjs <<'EOF'
import { chromium } from 'playwright-core'
const out = process.argv[2]
const browser = await chromium.launch({ channel: 'msedge' })
for (const width of [390, 1280]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.locator('#money .recharts-surface').nth(2).waitFor()
  await page.locator('#money').screenshot({ path: `${out}/money-${width}.png` })
  if (width === 1280) {
    await page.locator('#money rect[data-year="2023-24"]').first().hover()
    await page.locator('#money figure').first().screenshot({ path: `${out}/tooltip.png` })
  }
  await page.close()
}
await browser.close()
EOF
node scripts/qa/_shot.mjs "$S"; rm scripts/qa/_shot.mjs; ls "$S"
```

<!-- copy line=1129 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "description": "Run browser checks and capture chart screenshots"
}
```

---

### 426. Tool result

*2026-12-25 15:36:17 IST · saved record 1130*

Tool: **Bash** · call `[TOOL CALL 0139]`

<!-- copy line=1130 part=0.0 field="result" bytes=3425 fenced=1 -->
```text
ok   360px: no horizontal scroll (0px)
ok   360px: the opening answer is on the first screen (384 of 740)
ok   360px: axe (no violations)
ok   360px: no horizontal scroll with everything open (0px)
ok   360px: touch targets at least 44px high []
ok   360px: console clean 
ok   390px: no horizontal scroll (0px)
ok   390px: the opening answer is on the first screen (293 of 844)
ok   390px: axe (no violations)
ok   390px: no horizontal scroll with everything open (0px)
ok   390px: touch targets at least 44px high []
ok   390px: console clean 
ok   768px: no horizontal scroll (0px)
ok   768px: the opening answer is on the first screen (320 of 1024)
ok   768px: axe (no violations)
ok   768px: no horizontal scroll with everything open (0px)
ok   768px: touch targets at least 44px high []
ok   768px: console clean 
ok   1024px: no horizontal scroll (0px)
ok   1024px: the opening answer is on the first screen (320 of 768)
ok   1024px: axe (no violations)
ok   1024px: no horizontal scroll with everything open (0px)
ok   1024px: console clean 
ok   1280px: no horizontal scroll (0px)
ok   1280px: the opening answer is on the first screen (320 of 720)
ok   1280px: axe (no violations)
ok   1280px: no horizontal scroll with everything open (0px)
ok   1280px: console clean 
ok   1920px: no horizontal scroll (0px)
ok   1920px: the opening answer is on the first screen (320 of 1080)
ok   1920px: axe (no violations)
ok   1920px: no horizontal scroll with everything open (0px)
ok   1920px: console clean 
ok   latest year selected by default
ok   year button selects a year
ok   selected year is kept in the address
ok   arrow keys move between years
ok   clicking anywhere in a chart column selects the year
ok   missing year shows no figures, not zeros
ok   an unknown year in the address is ignored
ok   filter shows the 10 account records
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

locator.click: Error: strict mode violation: locator('#money').getByRole('button', { name: /S1266/ }) resolved to 2 elements:
    1) <button type="button" aria-expanded="false" aria-controls="_r_7_" class="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11">…</button> aka locator('#money').getByRole('button', { name: 'Source filing S1266', exact: true })
    2) <button type="button" aria-expanded="false" aria-controls="_r_8_" class="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11">…</button> aka locator('#money').getByRole('button', { name: 'Source filing S1266 filed 30 Oct' })

Call log:
[2m  - waiting for locator('#money').getByRole('button', { name: /S1266/ })[22m

    at [PROJECT FOLDER]\scripts\qa\check-story.mjs:93:69 {
  log: [
    "  - waiting for locator('#money').getByRole('button', { name: /S1266/ })"
  ]
}

Node.js v24.19.0
ok   1920px: axe (no violations)
ok   keyboard: Enter opens a source reference
ok   keyboard: arrow keys change the number format
ok   exact figure shown after switching
ok   chart tooltip appears on hover
6 problem(s)
money-1280.png
money-390.png
tooltip.png
```

---

### 427. Claude

*2026-12-25 15:36:19 IST · saved record 1138 · model claude-sonnet-5-6*

<!-- noreasoning line=1138 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 428. Claude

*2026-12-25 15:36:19 IST · saved record 1139 · model claude-sonnet-5-6*

<!-- copy line=1139 part=0 field="text" bytes=185 fenced=0 -->
The first story-page failure is in the check script: the new notes add a second S1266 button, so its selector is ambiguous. The preview page reports 6 problems, which I need to look at.

---

### 429. Claude

*2026-12-25 15:36:20 IST · saved record 1140 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0140]`

`command`:

<!-- copy line=1140 part=0 field="input:command" bytes=510 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -i "s/page.locator('#money').getByRole('button', { name: \/S1266\/ })/page.locator('#money [data-panel]').getByRole('button', { name: \/S1266\/ })/; s/page.locator('#money').getByRole('link', { name: 'Show in all filings' })/page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' })/" scripts/qa/check-story.mjs; node scripts/qa/check-story.mjs 2>&1 | grep -v "^ok"; echo ---preview; node scripts/qa/check-preview.mjs 2>&1 | grep -v "^ok" | cut -c1-600
```

<!-- copy line=1140 part=0 field="input-rest" bytes=92 fenced=1 -->
```json
{
 "description": "Fix the check selector and rerun both browser checks, showing failures"
}
```

---

### 430. Claude

*2026-12-25 15:36:21 IST · saved record 1141 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0141]`

<!-- copy line=1141 part=0 field="input-rest" bytes=137 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p9\\money-1280.png"
}
```

---

### 431. Claude

*2026-12-25 15:36:21 IST · saved record 1142 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0142]`

<!-- copy line=1142 part=0 field="input-rest" bytes=136 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p9\\money-390.png"
}
```

---

### 432. Tool result

*2026-12-25 15:38:01 IST · saved record 1143*

Tool: **Bash** · call `[TOOL CALL 0140]`

<!-- copy line=1143 part=0.0 field="result" bytes=254 fenced=1 -->
```text
all checks passed
---preview
FAIL 360px: no clipped axis labels
FAIL 390px: no clipped axis labels
FAIL 768px: no clipped axis labels
FAIL 1024px: no clipped axis labels
FAIL 1280px: no clipped axis labels
FAIL 1920px: no clipped axis labels
6 problem(s)
```

---

### 433. Tool result

*2026-12-25 15:38:01 IST · saved record 1144*

Tool: **Read** · call `[TOOL CALL 0141]`

<!-- image line=1144 part=0.0 file=main-record-01144-0-0.png sha256=d9f2e5073f40eeb1151d6c8362da8dcbf55a660c4675da97411c73f26b423f53 -->
![Screenshot seen by Claude, record 1144](../assets/screenshots/main-record-01144-0-0.png)

---

### 434. Tool result

*2026-12-25 15:38:01 IST · saved record 1145*

Tool: **Read** · call `[TOOL CALL 0142]`

<!-- image line=1145 part=0.0 file=main-record-01145-0-0.png sha256=6380e55814488554d4157937cdaec70a949be7f15760e5a545b4ea24ac791f8a -->
![Screenshot seen by Claude, record 1145](../assets/screenshots/main-record-01145-0-0.png)

---

### 435. Automatic note (not typed by the user)

*2026-12-25 15:38:01 IST · saved record 1146*

<!-- copy line=1146 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 390x2922, displayed at 344x2576. Multiply coordinates by 1.13 to map to original image.]
```

---

### 436. Claude

*2026-12-25 15:38:05 IST · saved record 1154 · model claude-sonnet-5-6*

<!-- noreasoning line=1154 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 437. Claude

*2026-12-25 15:38:05 IST · saved record 1155 · model claude-sonnet-5-6*

<!-- copy line=1155 part=0 field="text" bytes=141 fenced=0 -->
The charts render correctly at both widths. Now the preview page's clipped-label failure: it appears since I changed the axis to size itself.

---

### 438. Claude

*2026-12-25 15:38:07 IST · saved record 1156 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0143]`

`command`:

<!-- copy line=1156 part=0 field="input:command" bytes=994 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -n -B14 -A4 "clipped axis" scripts/qa/check-preview.mjs
cat > scripts/qa/_p.mjs <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const url of ['design-system.html', '']) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  await page.goto(`http://localhost:4173/${url}`, { waitUntil: 'networkidle' })
  await page.locator('.recharts-surface').nth(1).waitFor()
  await page.waitForTimeout(500)
  console.log(url || 'story', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.recharts-surface text')].filter((t) => { const a = t.getBoundingClientRect(), b = t.closest('svg').getBoundingClientRect(); return a.left < b.left - 0.5 || a.right > b.right + 0.5 }).map((t) => [t.textContent, Math.round((t.closest('svg').getBoundingClientRect().left - t.getBoundingClientRect().left) * 10) / 10]))))
}
await browser.close()
EOF
node scripts/qa/_p.mjs
```

<!-- copy line=1156 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Inspect the failing check and measure which axis labels overflow"
}
```

---

### 439. Claude

*2026-12-25 15:38:08 IST · saved record 1157 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0144]`

<!-- copy line=1157 part=0 field="input-rest" bytes=134 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p9\\tooltip.png"
}
```

---

### 440. Tool result

*2026-12-25 15:38:13 IST · saved record 1158*

Tool: **Bash** · call `[TOOL CALL 0143]`

<!-- copy line=1158 part=0.0 field="result" bytes=1257 fenced=1 -->
```text
20-  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
21-  page.on('pageerror', (e) => logs.push(e.message))
22-  await page.goto(url, { waitUntil: 'networkidle' })
23-  await page.locator('.recharts-surface').first().waitFor()
24-
25-  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
26-  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
27-  report(overflow <= 0, `${width}px: no horizontal scroll (${overflow}px)`)
28-
29-  const axis = (await page.locator('.recharts-yAxis-tick-labels').allTextContents()).join(' ')
30-  report(axis.includes('−'), `${width}px: profit axis keeps its minus sign`)
31-  const clipped = await page.locator('.recharts-yAxis-tick-labels text').evaluateAll(
32-    (labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length,
33-  )
34:  report(clipped === 0, `${width}px: no clipped axis labels`)
35-
36-  // Open every disclosure so axe sees the hidden content too.
37-  const closed = page.locator('button[aria-expanded="false"]')
38-  while (await closed.count()) await closed.first().click()
design-system.html [["20",2.4]]
story []
```

---

### 441. Tool result

*2026-12-25 15:38:14 IST · saved record 1159*

Tool: **Read** · call `[TOOL CALL 0144]`

<!-- image line=1159 part=0.0 file=main-record-01159-0-0.png sha256=290e92ae932901d8c6c966b0299e726654afef313529a701a771e5bd78130b04 -->
![Screenshot seen by Claude, record 1159](../assets/screenshots/main-record-01159-0-0.png)

---

### 442. Claude

*2026-12-25 15:38:20 IST · saved record 1167 · model claude-sonnet-5-6*

<!-- noreasoning line=1167 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 443. Claude

*2026-12-25 15:38:20 IST · saved record 1168 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1168 part=0 field="thinking" bytes=207 fenced=1 -->
```text
The preview page's axis label "20" is clipped by 2.4px because the chart library sizes the axis too narrow. I'm sizing the axis from the data instead, then adding the same clipping check to the story page.


```

---

### 444. Claude

*2026-12-25 15:38:25 IST · saved record 1169 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0145]`

`command`:

<!-- copy line=1169 part=0 field="input:command" bytes=2205 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > /tmp/w.py <<'EOF'
from pathlib import Path
def edit(path, old, new):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert s.count(old)==1,(path,old); p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
b='src/components/chart/YearBars.tsx'
edit(b,"const shortYear = ","""/*
 * Room for the longest axis label, worked out from the data. Twice the largest value allows for
 * the rounded-up top tick and a minus sign. Recharts' own "auto" width clipped labels.
 */
export const axisWidth = (values: Array<number | null>, suffix = '') => {
  const largest = Math.ceil(Math.max(0, ...values.map((v) => Math.abs(v ?? 0))) * 2)
  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
}
const shortYear = """)
edit(b,'axisLine={false} width="auto" />','axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />')
m='src/components/chart/MarginLine.tsx'
edit(m,"import { YearColumns, type BarDatum }","import { axisWidth, YearColumns, type BarDatum }")
edit(m,'axisLine={false} width="auto" />',"axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />")
edit('scripts/qa/check-story.mjs',"report(logs.length === 0, `${width}px: console clean","""const clipped = await page.locator('#money .recharts-yAxis-tick-labels text').evaluateAll((labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length)
  report(clipped === 0, `${width}px: no clipped axis labels`)
  report(logs.length === 0, `${width}px: console clean""")
EOF
python /tmp/w.py
# axisNumber must be declared before axisWidth uses it
grep -n "axisNumber\|axisWidth" src/components/chart/YearBars.tsx
npm run typecheck 2>&1 | tail -4; npm run lint 2>&1 | tail -4; npx vitest run 2>&1 | tail -6; npm run build 2>&1 | grep -E "built|rror"
echo "--- story"; node scripts/qa/check-story.mjs > /tmp/s.txt 2>&1; grep -c "^ok" /tmp/s.txt; grep -v "^ok" /tmp/s.txt
echo "--- preview"; node scripts/qa/check-preview.mjs > /tmp/pv.txt 2>&1; grep -c "^ok" /tmp/pv.txt; grep -v "^ok" /tmp/pv.txt
node scripts/qa/_p.mjs; rm scripts/qa/_p.mjs; python scripts/audit/verify.py | tail -1
```

<!-- copy line=1169 part=0 field="input-rest" bytes=71 fenced=1 -->
```json
{
 "description": "Size chart axes from data, then rerun every check"
}
```

---

### 445. Tool result

*2026-12-25 15:40:25 IST · saved record 1170*

Tool: **Bash** · call `[TOOL CALL 0145]`

<!-- copy line=1170 part=0.0 field="result" bytes=1361 fenced=1 -->
```text
19:export const axisWidth = (values: Array<number | null>, suffix = '') => {
21:  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
25:const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
26:const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')
140:            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />

> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .


 Test Files  7 passed (7)
      Tests  120 passed (120)
   Start at  15:38:44
   Duration  818ms (import 55%, tests 20%, transform 17%, worker 9%)

[32m✓ built in 1.87s[39m
--- story
68
all checks passed
--- preview
Command did not complete within its 120s timeout and was moved to the background (ID: bks9qjxi6). Output is being written to: [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bks9qjxi6.output. You will be notified when it completes. It is running now: do not start a second copy while it runs. To check interim output, use Read on that file path.
Session cwd remains [PROJECT FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 446. Claude

*2026-12-25 15:40:28 IST · saved record 1172 · model claude-sonnet-5-6*

<!-- noreasoning line=1172 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 447. Claude

*2026-12-25 15:40:28 IST · saved record 1173 · model claude-sonnet-5-6*

<!-- copy line=1173 part=0 field="text" bytes=81 fenced=0 -->
The preview check is taking much longer than usual. Looking at its output so far.

---

### 448. Claude

*2026-12-25 15:40:28 IST · saved record 1174 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0146]`

`file_path`:

<!-- copy line=1174 part=0 field="input:file_path" bytes=122 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bks9qjxi6.output
```

<!-- copy line=1174 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 449. Tool result

*2026-12-25 15:40:28 IST · saved record 1175*

Tool: **Read** · call `[TOOL CALL 0146]`

<!-- copy line=1175 part=0.0 field="result" bytes=898 fenced=1 -->
```text
1	19:export const axisWidth = (values: Array<number | null>, suffix = '') => {
2	21:  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
3	25:const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
4	26:const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')
5	140:            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
6	
7	> filesure-company-story@0.1.0 typecheck
8	> tsc -b
9	
10	
11	> filesure-company-story@0.1.0 lint
12	> eslint .
13	
14	
15	 Test Files  7 passed (7)
16	      Tests  120 passed (120)
17	   Start at  15:38:44
18	   Duration  818ms (import 55%, tests 20%, transform 17%, worker 9%)
19	
20	[32m✓ built in 1.87s[39m
21	--- story
22	68
23	all checks passed
24	--- preview
25	
```

---

### 450. Claude

*2026-12-25 15:40:28 IST · saved record 1176 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0147]`

<!-- copy line=1176 part=0 field="input-rest" bytes=114 fenced=1 -->
```json
{
 "command": "cat /tmp/pv.txt | cut -c1-300 | tail -30",
 "description": "Show the preview check output so far"
}
```

---

### 451. Tool result

*2026-12-25 15:40:29 IST · saved record 1182*

Tool: **Bash** · call `[TOOL CALL 0147]`

<!-- copy line=1182 part=0.0 field="result" bytes=1127 fenced=1 -->
```text
ok   360px: profit axis keeps its minus sign
ok   360px: no clipped axis labels
ok   360px: axe (no violations)
ok   360px: touch targets at least 44px high []
ok   390px: console clean 
ok   390px: no horizontal scroll (0px)
ok   390px: profit axis keeps its minus sign
ok   390px: no clipped axis labels
ok   390px: axe (no violations)
ok   390px: touch targets at least 44px high []
ok   768px: console clean 
ok   768px: no horizontal scroll (0px)
ok   768px: profit axis keeps its minus sign
ok   768px: no clipped axis labels
ok   768px: axe (no violations)
ok   768px: touch targets at least 44px high []
ok   1024px: console clean 
ok   1024px: no horizontal scroll (0px)
ok   1024px: profit axis keeps its minus sign
ok   1024px: no clipped axis labels
ok   1024px: axe (no violations)
ok   1280px: console clean 
ok   1280px: no horizontal scroll (0px)
ok   1280px: profit axis keeps its minus sign
ok   1280px: no clipped axis labels
ok   1280px: axe (no violations)
ok   1920px: console clean 
ok   1920px: no horizontal scroll (0px)
ok   1920px: profit axis keeps its minus sign
ok   1920px: no clipped axis labels
```

---

### 452. Claude

*2026-12-25 15:40:32 IST · saved record 1188 · model claude-sonnet-5-6*

<!-- noreasoning line=1188 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 453. Claude

*2026-12-25 15:40:32 IST · saved record 1189 · model claude-sonnet-5-6*

<!-- copy line=1189 part=0 field="text" bytes=138 fenced=0 -->
The clipping check now passes at all six widths; the script is still finishing its later steps. Meanwhile I'll update the project records.

---

### 454. Claude

*2026-12-25 15:40:39 IST · saved record 1190 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0148]`

`command`:

<!-- copy line=1190 part=0 field="input:command" bytes=2509 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > /tmp/d.py <<'EOF'
from pathlib import Path
def edit(path, old, new):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert s.count(old)==1,(path,old); p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
P='PROJECT_PROGRESS.md'
edit(P,'Completed retrospectively after Phase 8; awaiting approval','Completed retrospectively after Phase 8; approved (Phase 9 issued)')
edit(P,'| 9-15 | Titles not yet provided | Not started |','| 9 | Financial charts and visual storytelling | Delivered; awaiting approval |\n| 10-15 | Titles not yet provided | Not started |')
edit(P,'## Phase 3 output','''## Phase 9 output

- Money section: revenue, profit or loss and profit margin charts, notes to read first, change-from-the-year-before table
- src/services/narrative/charts.ts, src/components/chart/MarginLine.tsx, src/components/story/Changes.tsx
- Engine: added profitDelta. The year panel now shows the engine's margin (audit risk R3 fixed)
- Panel and tooltips show exact rupees, the number as filed and the filing
- tests/unit/charts.test.ts; chart checks added to scripts/qa/check-story.mjs
- Open: audit risks R1, R2, R4, R5

## Phase 3 output''')
edit(P,'## Testing results\n','''## Testing results

Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
''')
A='docs/TECHNICAL_ARCHITECTURE.md'
edit(A,'One breach of the last row: `YearPanel` calculates the profit margin itself (risk R3).','The year panel once calculated margin itself (risk R3); since Phase 9 it shows the engine’s value.')
edit(A,'| Unit (107) |','| Unit (120) |')
import re
p=Path(A); s=p.read_text(encoding='utf-8'); s,n=re.subn(r'\| R3 \|[^\n]*\n','| R3 | Fixed in Phase 9: the year panel shows the engine’s margin | | |\n',s); assert n==1; p.write_text(s,encoding='utf-8',newline='\n')
D='docs/DATA_FLOW.md'
edit(D,'│     ├ yearViews          chart, table, year panel','│     ├ yearViews          chart, table, year panel\n│     ├ buildChartStory    chart summaries, notes, year-on-year rows')
edit(D,'| Margin in the year panel | recalculated in `YearPanel.tsx` (risk R3) |','| Rupee change in profit | `financial/years.ts` |')
edit(D,'| Revenue and profit | `story.years`, ','| Revenue and profit | `story.years`, `story.charts`, ')
EOF
python /tmp/d.py && echo done
```

<!-- copy line=1190 part=0 field="input-rest" bytes=76 fenced=1 -->
```json
{
 "description": "Update progress and architecture documents for Phase 9"
}
```

---

### 455. Tool result

*2026-12-25 15:40:40 IST · saved record 1191*

Tool: **Bash** · call `[TOOL CALL 0148]`

<!-- copy line=1191 part=0.0 field="result" bytes=4 fenced=1 -->
```text
done
```

---

### 456. Automatic notification, delivered while Claude was working

*2026-12-25 15:40:38 IST · saved record 1192*

<!-- copy line=1192 part=0 field="queued" bytes=404 fenced=1 -->
```text
<task-notification>
<task-id>bks9qjxi6</task-id>
<tool-use-id>[TOOL CALL 0145]</tool-use-id>
<output-file>[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bks9qjxi6.output</output-file>
<status>completed</status>
<summary>Background command "Size chart axes from data, then rerun every check" completed (exit code 0)</summary>
</task-notification>
```

---

### 457. Claude

*2026-12-25 15:40:42 IST · saved record 1203 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0149]`

`file_path`:

<!-- copy line=1203 part=0 field="input:file_path" bytes=122 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bks9qjxi6.output
```

<!-- copy line=1203 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 458. Tool result

*2026-12-25 15:40:42 IST · saved record 1204*

Tool: **Read** · call `[TOOL CALL 0149]`

<!-- copy line=1204 part=0.0 field="result" bytes=1013 fenced=1 -->
```text
1	19:export const axisWidth = (values: Array<number | null>, suffix = '') => {
2	21:  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
3	25:const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
4	26:const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')
5	140:            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
6	
7	> filesure-company-story@0.1.0 typecheck
8	> tsc -b
9	
10	
11	> filesure-company-story@0.1.0 lint
12	> eslint .
13	
14	
15	 Test Files  7 passed (7)
16	      Tests  120 passed (120)
17	   Start at  15:38:44
18	   Duration  818ms (import 55%, tests 20%, transform 17%, worker 9%)
19	
20	[32m✓ built in 1.87s[39m
21	--- story
22	68
23	all checks passed
24	--- preview
25	37
26	all checks passed
27	design-system.html []
28	story []
29	74/74 checks passed
30	
31	[exited with code 0]
32	
```

---

### 459. Claude

*2026-12-25 15:40:43 IST · saved record 1205 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0150]`

<!-- copy line=1205 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "command": "cat /tmp/pv.txt | grep -v \"^ok\" | cut -c1-500; grep -c \"^ok\" /tmp/pv.txt",
 "description": "Show preview check failures and pass count"
}
```

---

### 460. Tool result

*2026-12-25 15:40:44 IST · saved record 1206*

Tool: **Bash** · call `[TOOL CALL 0150]`

<!-- copy line=1206 part=0.0 field="result" bytes=20 fenced=1 -->
```text
all checks passed
37
```

---

### 461. Claude

*2026-12-25 15:40:46 IST · saved record 1210 · model claude-sonnet-5-6*

<!-- noreasoning line=1210 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 462. Claude

*2026-12-25 15:40:46 IST · saved record 1211 · model claude-sonnet-5-6*

Tool call: **ToolSearch** · call `[TOOL CALL 0151]`

<!-- copy line=1211 part=0 field="input-rest" bytes=31 fenced=1 -->
```json
{
 "query": "select:TaskStop"
}
```

---

### 463. Tool result

*2026-12-25 15:40:46 IST · saved record 1212*

Tool: **ToolSearch** · call `[TOOL CALL 0151]`

<!-- copy line=1212 part=0.0 field="json" bytes=55 fenced=1 -->
```json
{
 "type": "tool_reference",
 "tool_name": "TaskStop"
}
```

---

### 464. Claude

*2026-12-25 15:40:47 IST · saved record 1216 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL CALL 0152]`

<!-- copy line=1216 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "biweaqix3"
}
```

---

### 465. Tool result

*2026-12-25 15:40:47 IST · saved record 1217*

Tool: **TaskStop** · call `[TOOL CALL 0152]`

<!-- copy line=1217 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: biweaqix3 (cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"biweaqix3","task_type":"local_bash","command":"cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 466. Claude

*2026-12-25 15:40:54 IST · saved record 1219 · model claude-sonnet-5-6*

<!-- noreasoning line=1219 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 467. Claude

*2026-12-25 15:40:57 IST · saved record 1220 · model claude-sonnet-5-6*

<!-- copy line=1220 part=0 field="text" bytes=3406 fenced=0 -->
Written for: you, reviewing Phase 9.

**Phase 9 is built and all checks pass.** I've stopped here; Phase 10 isn't started.

**Charts and where their data comes from**

All figures come from the existing calculation engine; none are typed into the page.

| View | What it shows | Source |
|---|---|---|
| Revenue | Bars for each year | Yearly accounts, converted to rupees and plotted in crore |
| Profit or loss | Bars above and below zero; losses are hollow as well as red | Same accounts |
| Profit margin | A new line chart | The engine's margin, left blank when revenue is missing, zero or negative |
| Change from the year before | A table, since several years can't be compared | The engine's growth result, or the reason there isn't one |

Each chart has a one-sentence summary and shows the chosen year's value, so a tap on a phone gets an immediate answer.

**Missing, revised and doubtful years**
- **2020-21:** an empty "n/a" slot, and the margin line breaks there.
- **2021-22:** marked "R", with links to both the revised and first filings.
- **2023-24:** shown as filed and marked "?". A note sets it beside 2022-23 and 2024-25 and says the data can't show whether business changed or the figure is wrong.
- **Change table:** no percentage is given into or out of 2023-24, or across the missing year.
- **Mixed units:** the year panel and bar chart tooltips show the number as filed, such as "8.91 lakhs".

**Tracing a figure:** clicking or choosing a year shows exact rupees, the filed number and its source filing. Desktop tooltips name the filing, and the change table links to each one.

**Checks run**

| Check | Result |
|---|---|
| Typecheck and lint | Clean |
| Unit tests | 120 passed, including your listed cases |
| Build | Succeeded; chart code is about 129 kB gzipped, loaded separately |
| Browser checks in Edge, 360 to 1920px | All passed (story and preview pages) |
| Dataset audit verifier | 74/74 |

Browser checks caught an axis label cut off on the design preview page, which I fixed by sizing the axis from the data.

**What I saw:** the charts read cleanly at 390 and 1280px, with the gap and markers visible. Screenshots are in `[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p9` (`money-1280.png`, `money-390.png`, `tooltip.png`), taken just before the axis fix.

**Files:** the main new ones are [charts.ts](../../src/services/narrative/charts.ts), [MarginLine.tsx](../../src/components/chart/MarginLine.tsx), [Changes.tsx](../../src/components/story/Changes.tsx) and [charts.test.ts](../../tests/unit/charts.test.ts). I also changed the existing chart, year panel and money section, and updated [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md) and the two architecture documents.

**Known limitations**
- Small early years and 2023-24 are barely visible as bars; the markers, panel and tables carry their values.
- Phones have no tooltips, and the year panel sits below all three charts.
- The margin line runs through 2023-24, marked "?", because margin compares two figures from the same filing.
- Not tested in Firefox, Safari, on real devices, with a screen reader or in print.

**From the audit:** I fixed the margin problem (R3) because it was part of this phase. The other data-handling risks (R1, R2, R4) are still open, and the folder still isn't a git repository. I'd suggest dealing with those before Phase 10.
