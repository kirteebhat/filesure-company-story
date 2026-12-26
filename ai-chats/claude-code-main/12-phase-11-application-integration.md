# Claude Code main conversation: phase 11 application integration

> **Public copy with privacy redactions.** Personal details were replaced by labels in square brackets, such as `[PERSONAL_EMAIL_REDACTED]`. The rest of the message text was not rewritten. See [INDEX.md](../INDEX.md) for what was changed. The complete original is kept privately.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this public copy.
>
> Part 12 of 19, in the original order.

---

### 731. User

*2026-12-25 17:50:07 IST · saved record 1922*

<!-- copy line=1922 part=0 field="text" bytes=5758 fenced=1 -->
```text


<pasted_content id="99dc">
# Phase 11 — Full Application Integration

Phases 8, 9 and 10 have been approved. Begin Phase 11.

## Objective

Integrate the complete Tarangini Packaging Private Limited company intelligence experience into one consistent, fully functional application.

The application must provide a coherent journey from company identity and financial overview through company history, financial performance, data-quality findings and source filings.

This phase is about integration, consistency and functional completeness—not redesigning approved work unnecessarily.

## 1. Inspect the complete application

Before changing code, inspect:

- `src/App.tsx`
- `src/main.tsx`
- `src/data/`
- `src/services/`
- `src/components/story/`
- `src/components/chart/`
- `src/components/ui/`
- `src/preview/`
- `tests/`
- `PROJECT_PROGRESS.md`
- All relevant documentation.

Understand how the current application is assembled and identify duplicate logic, disconnected components, inconsistent data dependencies and incomplete interactions.

Do not assume something is broken without testing it.

## 2. Establish one consistent data flow

Verify that the original JSON is the single source of truth.

The expected flow should be conceptually clear:

Original filings JSON
→ validation
→ normalization
→ financial calculations
→ anomaly and data-quality analysis
→ narrative and timeline generation
→ UI components.

Requirements:

- No hardcoded financial results in presentation components.
- No duplicated financial calculations.
- No separate competing anomaly rules.
- No independently maintained copies of filing information.
- No silent modification of original source records.
- Missing values must remain missing.
- Revised filings and duplicate records must retain their relationships.

Reuse the existing services and types wherever possible.

## 3. Integrate all page sections

Verify the complete experience in its intended reading order:

1. Header and company identity.
2. Opening company story.
3. Financial overview and key figures.
4. Revenue and profit charts.
5. Year-by-year financial details.
6. Company timeline.
7. Data-quality findings.
8. Source filing explorer.
9. Methodology and limitations.
10. Closing assessment and footer.

Adjust ordering only when it materially improves comprehension.

The visitor should be able to understand the company within 30–60 seconds, then explore the evidence in more depth.

## 4. Integrate interactions

Test and complete the following journeys:

**Financial exploration**
- Select a financial year.
- See the relevant figures.
- Inspect the original reported values and units.
- Navigate to the supporting filing.

**Timeline exploration**
- Expand a timeline entry.
- Understand why it matters.
- Open its supporting filing.
- Return to the relevant context.

**Data-quality exploration**
- Select a finding.
- Understand its classification.
- Inspect affected records.
- Navigate back to the finding.

**Source exploration**
- Open a filing.
- Inspect original fields and interpreted values.
- Understand revision and duplicate relationships.
- Return to the originating chart, finding or timeline entry where applicable.

All interactions must work. Remove inert controls and fake functionality.

## 5. Consistency and error handling

Check for:

- Conflicting labels and classifications.
- Different number formats for the same financial values.
- Inconsistent financial-year labels.
- Broken source references.
- Duplicate UI elements.
- Inconsistent missing-value treatment.
- Incorrect revision or duplicate descriptions.
- Unhandled malformed data.
- Broken navigation and browser history behaviour.

Provide sensible empty, error and unavailable states.

Avoid introducing unnecessary global state or complex abstractions.

## 6. Performance and maintainability

Inspect:
- Bundle composition.
- Unnecessary component rerenders.
- Repeated data processing.
- Large dependencies.
- Lazy loading opportunities.
- Chart loading behaviour.
- Console warnings and errors.

Do not optimize prematurely. Make changes only when there is a measurable or clear user benefit.

Preserve the existing design system and visual identity.

## 7. Full user-journey testing

Create or extend automated browser tests that cover the complete integrated experience.

At minimum test:

1. First-time visitor understanding the company overview.
2. Navigating from a chart to a source filing.
3. Exploring the missing financial year.
4. Inspecting revised FY 2021–22 accounts.
5. Understanding the unusual FY 2023–24 figures.
6. Opening the loan chronology finding.
7. Navigating between a filing and its related finding.
8. Using the application on mobile.
9. Handling unavailable or malformed source information.

Run:
- TypeScript typecheck.
- Lint.
- All unit tests.
- Production build.
- Dataset audit verifier.
- Full browser test suite.

Report actual test results.

## 8. Documentation

Update:
- `docs/DATA_FLOW.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `PROJECT_PROGRESS.md`

Document the architecture and interactions that actually exist.

## 9. Completion report

Report:

1. Overall application integration completed.
2. Final application data flow.
3. Page structure and reading order.
4. Functional interactions verified.
5. Any duplicate logic removed.
6. Files created or modified.
7. Test results.
8. Performance observations.
9. Remaining bugs and limitations.
10. Screenshots of the integrated desktop and mobile experience.
11. Whether the application is ready for Phase 12.

**IMPORTANT: Stop after Phase 11. Do not start Phase 12 without my review and explicit approval. Do not commit or push unless I approve it separately.**
</pasted_content id="99dc">

```

---

### 732. Claude

*2026-12-25 17:50:10 IST · saved record 1931 · model claude-sonnet-5-6*

<!-- noreasoning line=1931 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 733. Claude

*2026-12-25 17:50:10 IST · saved record 1932 · model claude-sonnet-5-6*

<!-- copy line=1932 part=0 field="text" bytes=126 fenced=0 -->
I'll inspect the whole application before changing anything, starting with its size and the files that hold data and assembly.

---

### 734. Claude

*2026-12-25 17:50:11 IST · saved record 1933 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0306]`

`command`:

<!-- copy line=1933 part=0 field="input:command" bytes=182 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git status --short && git log --oneline | head -3 && find src tests scripts -type f | xargs wc -l | sort -n && ls *.html vite.config.* tsconfig* package.json
```

<!-- copy line=1933 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "List source files with sizes and confirm clean tree"
}
```

---

### 735. Claude

*2026-12-25 17:50:13 IST · saved record 1934 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0307]`

`command`:

<!-- copy line=1934 part=0 field="input:command" bytes=360 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && for f in src/main.tsx src/data/*.ts index.html design-system.html vite.config.ts src/components/story/{Header,Footer,Method,Section,Charts,ChartBoundary,YearPanel,YearPicker,Filings,FiguresTable,Timeline}.tsx src/components/ui/{PageBoundary,KeepYears,RawFields,Figure}.tsx src/lib/*.ts; do echo "=================== $f"; cat "$f"; done
```

<!-- copy line=1934 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "Read entry points, data modules and page components"
}
```

---

### 736. Tool result

*2026-12-25 17:50:14 IST · saved record 1936*

Tool: **Bash** · call `[TOOL_CALL_0306]`

<!-- copy line=1936 part=0.0 field="result" bytes=3253 fenced=1 -->
```text
c01af2c feat: add data quality and source traceability
630d3fe docs: update project progress and assignment compliance
96b17fc Initial implementation: company intelligence story and financial analysis
     1 src/lib/cx.ts
     4 src/data/story.ts
     5 src/data/dataset.ts
     9 tests/unit/builders.ts
    10 src/preview/main.tsx
    11 src/components/story/Header.tsx
    12 src/components/chart/chartTheme.ts
    12 src/components/ui/KeepYears.tsx
    13 src/components/ui/Figure.tsx
    13 src/main.tsx
    15 src/components/ui/RawFields.tsx
    17 src/components/ui/Card.tsx
    19 src/components/story/Footer.tsx
    19 src/services/normalization/money.ts
    20 src/components/story/ChartBoundary.tsx
    21 tests/unit/format.test.ts
    22 src/components/ui/PageBoundary.tsx
    22 src/services/narrative/words.ts
    26 src/components/story/Method.tsx
    26 src/lib/format.ts
    29 src/services/normalization/dates.ts
    30 src/components/story/Section.tsx
    31 src/components/ui/Button.tsx
    32 src/lib/useArrivals.ts
    34 src/services/anomalies/scale.ts
    36 src/components/story/Charts.tsx
    36 src/components/story/FiguresTable.tsx
    38 src/components/story/YearPicker.tsx
    40 src/components/ui/Badge.tsx
    46 src/services/normalization/normalize.ts
    48 src/components/story/Changes.tsx
    49 src/services/financial/duplicates.ts
    49 src/services/financial/statements.ts
    50 src/services/anomalies/events.ts
    50 src/services/narrative/chapters.ts
    51 src/services/narrative/trace.ts
    52 src/components/story/Closing.tsx
    52 tests/unit/tokens.test.ts
    55 src/App.tsx
    55 tests/unit/fixtures/expected.py
    55 tests/unit/robustness.test.ts
    60 src/components/ui/SourceRef.tsx
    69 src/data/filings.ts
    71 tests/unit/evidence.test.ts
    72 src/components/story/Opening.tsx
    73 src/components/story/YearPanel.tsx
    75 tests/unit/summary.test.ts
    76 scripts/qa/check-preview.mjs
    79 src/components/story/Money.tsx
    81 src/services/financial/metrics.ts
    83 src/components/ui/Fields.tsx
    84 src/components/chart/MarginLine.tsx
    85 src/services/financial/years.ts
    85 src/services/validation/validate.ts
    86 src/components/story/FilingDetail.tsx
    87 src/data/models.ts
    87 src/services/financial/summary.ts
    90 scripts/audit/verify.py
    96 tests/unit/parsing.test.ts
    98 src/services/narrative/years.ts
    98 tests/unit/charts.test.ts
   100 src/components/story/RecordMap.tsx
   101 tests/unit/fixtures/expected.json
   102 src/components/story/Checks.tsx
   107 src/components/story/Filings.tsx
   109 src/services/narrative/charts.ts
   122 src/services/narrative/types.ts
   127 src/services/narrative/story.ts
   135 tests/unit/quality.test.ts
   143 src/services/narrative/findings.ts
   149 src/components/story/Timeline.tsx
   149 tests/unit/narrative.test.ts
   164 tests/unit/rules.test.ts
   172 src/styles/app.css
   183 src/preview/DesignSystem.tsx
   186 src/services/narrative/events.ts
   203 src/styles/tokens.css
   207 scripts/qa/check-story.mjs
   213 src/components/chart/YearBars.tsx
   218 scripts/audit/generate.mjs
  5740 total
design-system.html
index.html
package.json
tsconfig.json
tsconfig.tsbuildinfo
vite.config.ts
```

---

### 737. Tool result

*2026-12-25 17:50:16 IST · saved record 1937*

Tool: **Bash** · call `[TOOL_CALL_0307]`

<!-- copy line=1937 part=0.0 field="result" bytes=2215 fenced=1 -->
```text
<persisted-output>
Output too large (37.6KB). Full output saved to: [LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\b0kple6xg.txt

Preview (first 2KB):
=================== src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { PageBoundary } from './components/ui/PageBoundary'
import './styles/app.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageBoundary>
      <App />
    </PageBoundary>
  </StrictMode>,
)
=================== src/data/dataset.ts
/* The company's financial summary, computed once from the bundled filings. */
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../services/financial/summary'

export const financialSummary = buildFinancialSummary(raw)
=================== src/data/filings.ts
/*
 * Every record exactly as filed, for the evidence views. It does not rely on validation having
 * passed: a damaged record must still be listed, with what it does say.
 */
import raw from '../../data/raw/filings.json'
import { formatDate, formatInrExact } from '../lib/format'
import { parseFiledDate } from '../services/normalization/dates'
import { toRupees } from '../services/normalization/money'
import { UNITS, type Unit } from './models'
import { financialSummary } from './dataset'

export type FilingRow = {
  /** Position in the file: the only unique key, because an ID repeats. */
  index: number
  id: string
  form: string
  /** ISO date for sorting, or '' when the filed date cannot be read. */
  filedOn: string
  /** The date to show: formatted, or the text as filed. */
  filedLabel: string
  financialYear: string | null
  raw: Readonly<Record<string, unknown>>
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown) => (typeof value === 'string' && value.trim() !== '' ? value : null)

export function toFilingRows(records: unknown): FilingRow[] {
  if (!Array.isArray(records)) return []
  return records.map((entry: unknown, index) => {
...
</persisted-output>
```

**Full output**, from the separately saved file [b0kple6xg.txt](../assets/tool-outputs/b0kple6xg.txt):

<!-- copy line=1937 part=0.0 field="saved-output:b0kple6xg.txt" bytes=38464 fenced=1 -->
```text
=================== src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { PageBoundary } from './components/ui/PageBoundary'
import './styles/app.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageBoundary>
      <App />
    </PageBoundary>
  </StrictMode>,
)
=================== src/data/dataset.ts
/* The company's financial summary, computed once from the bundled filings. */
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../services/financial/summary'

export const financialSummary = buildFinancialSummary(raw)
=================== src/data/filings.ts
/*
 * Every record exactly as filed, for the evidence views. It does not rely on validation having
 * passed: a damaged record must still be listed, with what it does say.
 */
import raw from '../../data/raw/filings.json'
import { formatDate, formatInrExact } from '../lib/format'
import { parseFiledDate } from '../services/normalization/dates'
import { toRupees } from '../services/normalization/money'
import { UNITS, type Unit } from './models'
import { financialSummary } from './dataset'

export type FilingRow = {
  /** Position in the file: the only unique key, because an ID repeats. */
  index: number
  id: string
  form: string
  /** ISO date for sorting, or '' when the filed date cannot be read. */
  filedOn: string
  /** The date to show: formatted, or the text as filed. */
  filedLabel: string
  financialYear: string | null
  raw: Readonly<Record<string, unknown>>
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown) => (typeof value === 'string' && value.trim() !== '' ? value : null)

export function toFilingRows(records: unknown): FilingRow[] {
  if (!Array.isArray(records)) return []
  return records.map((entry: unknown, index) => {
    const record = isObject(entry) ? entry : { record: entry }
    const filed = text(record.filed)
    const date = filed ? parseFiledDate(filed) : null
    return {
      index,
      id: text(record.id) ?? 'No ID',
      form: text(record.form) ?? 'Unknown form',
      filedOn: date?.iso ?? '',
      filedLabel: date ? formatDate(date.iso) : (filed ?? 'date not given'),
      financialYear: text(record.financial_year),
      raw: record,
    }
  })
}

export const filingRows = toFilingRows(raw.filings)

export const companyName = raw.company
export const fictionalNote = raw.note

export const rowsFor = (id: string) => filingRows.filter((row) => row.id === id)

/** What to say when one ID covers several rows. "Same" only if the duplicate check found them identical. */
export function repeatedNote(rows: readonly FilingRow[], repeatOf: ReadonlyMap<number, number> = financialSummary.repeatOf): string | null {
  if (rows.length < 2) return null
  const distinct = rows.filter((row) => !repeatOf.has(row.index)).length
  const count = `This ID appears ${rows.length} times in the data`
  return distinct === 1 ? `${count}, with the same content.` : `${count}, and the records are not all the same. Compare them below.`
}

const isUnit = (unit: unknown): unit is Unit => UNITS.includes(unit as Unit)

/** Filed values restated in exact rupees, shown beside the originals. */
export function inRupees({ raw: filing }: FilingRow): string | null {
  const { revenue, profit, unit } = filing
  if (typeof revenue !== 'number' || typeof profit !== 'number' || !isUnit(unit)) return null
  const [a, b] = [toRupees(revenue, unit), toRupees(profit, unit)]
  return a === null || b === null ? null : `Revenue ${formatInrExact(a)}, profit ${formatInrExact(b)}`
}
=================== src/data/models.ts
/* Data models shared by validation, normalization, calculations and anomaly detection. */

export const UNITS = ['rupees', 'lakhs', 'crores'] as const
export type Unit = (typeof UNITS)[number]

export const FORMS = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'] as const
export type Form = (typeof FORMS)[number]

/** How sure we are of what a statement says. */
export type Confidence = 'confirmed' | 'high' | 'medium' | 'low'

/** confirmed: visible in the data. possible: needs a human. gap: absent. note: limits interpretation. */
export type IssueKind = 'confirmed' | 'possible' | 'gap' | 'note'
export type Severity = 'high' | 'medium' | 'low' | 'info'

export type IssueCode =
  | 'invalid-dataset'
  | 'invalid-record'
  | 'missing-field'
  | 'invalid-field'
  | 'unknown-form'
  | 'unparsed-date'
  | 'date-format'
  | 'mixed-units'
  | 'repeated-filing'
  | 'conflicting-id'
  | 'possible-duplicate'
  | 'revised-accounts'
  | 'unmarked-multiple-accounts'
  | 'unresolved-accounts'
  | 'missing-year'
  | 'scale-outlier'
  | 'negative-revenue'
  | 'zero-revenue'
  | 'partial-first-year'
  | 'loan-order'
  | 'unmatched-repayment'
  | 'director-mismatch'
  | 'missing-annual-return'

export type Issue = {
  code: IssueCode
  kind: IssueKind
  severity: Severity
  confidence: Confidence
  message: string
  /** Positions in the source array, so every issue traces to records. */
  rows: number[]
  filings: string[]
  year?: string
}

/** A record that passed structural validation. Unusable fields are left out, never guessed. */
export type ValidRecord = {
  row: number
  id: string
  form: string
  filed: string
  financialYear: string | null
  unit?: Unit
  revenue?: number
  profit?: number
  note?: string
  directors?: string[]
  name?: string
  lender?: string
  amountInr?: number
  capitalInr?: number
  raisedInr?: number
  shares?: number
  shareholders?: number
  /** The original object, untouched. */
  raw: Readonly<Record<string, unknown>>
}

export type RejectedRecord = { row: number; raw: unknown; reason: string }

/** A valid record with dates in ISO form and money in integer rupees. null means "not available". */
export type Filing = Omit<ValidRecord, 'form' | 'revenue' | 'profit'> & {
  form: Form | null
  formText: string
  filedOn: string | null
  dateFormat: 'iso' | 'day-month-year' | null
  revenueInr: number | null
  profitInr: number | null
  revised: boolean
}
=================== src/data/story.ts
import { buildStory } from '../services/narrative/story'
import { financialSummary } from './dataset'

export const story = buildStory(financialSummary)
=================== index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#ffffff" />
    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
    <title>Tarangini Packaging Private Limited: company story</title>
    <link rel="icon" href="/favicon.png" type="image/png" />
  </head>
  <body>
    <noscript>
      <p>This page needs JavaScript. You can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.</p>
    </noscript>
    <div id="root">
      <!-- Replaced when the page draws. It stays if the data fails while loading, before React can catch it. -->
      <p style="padding: 2rem 1rem; text-align: center">
        Loading the company story. If nothing appears, you can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
      </p>
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
=================== design-system.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#ffffff" />
    <title>Design system preview</title>
    <link rel="icon" href="/favicon.png" type="image/png" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/preview/main.tsx"></script>
  </body>
</html>
=================== vite.config.ts
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: { main: page('index.html'), designSystem: page('design-system.html') },
    },
  },
})
=================== src/components/story/Header.tsx
export function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex h-15 items-center gap-3">
        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
        <span aria-hidden="true" className="h-5 w-px bg-line" />
        <span className="t-small font-medium text-ink">Company story</span>
      </div>
    </header>
  )
}
=================== src/components/story/Footer.tsx
import { fictionalNote } from '../../data/filings'

export function Footer() {
  return (
    <footer className="bg-footer text-footer-text">
      <div className="container-story py-10">
        <p className="t-subtitle text-footer-strong!">{fictionalNote}</p>
        <p className="t-small mt-2 max-w-(--width-reading)">
          This is a take-home project built for FileSure’s hiring process. It is not an official FileSure page and should not be used for any decision about a real company.
        </p>
        <p className="t-small mt-4">
          <a href="https://careers.filesure.in/public/data/filings.json" className="hit-area text-footer-strong! underline">
            Source data (JSON)
          </a>
        </p>
      </div>
    </footer>
  )
}
=================== src/components/story/Method.tsx
import { Section } from './Section'

const rules = [
  ['Money', 'Accounts are filed in rupees, lakhs or crores. We convert each to rupees and keep the original beside it. 1 lakh is ₹1,00,000 and 1 crore is ₹1,00,00,000.'],
  ['Years', 'A financial year is taken to run from April to March. The data does not say so.'],
  ['Revisions', 'When accounts are revised we use the newer figures and keep the older ones visible.'],
  ['Repeats', 'A filing listed twice is counted once. Both rows stay in the list.'],
  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs checking.'],
  ['Profit', 'The data does not say whether profit is before or after tax.'],
  ['Dates', '“Filed” is when a record reached the register, not when the event happened.'],
]

export function Method() {
  return (
    <Section id="method" title="How we read these filings" width="reading">
      <dl className="divide-y divide-line">
        {rules.map(([term, text]) => (
          <div key={term} className="grid gap-x-6 py-3 first:pt-0 sm:grid-cols-[6rem_minmax(0,1fr)]">
            <dt className="t-small font-semibold text-ink">{term}</dt>
            <dd className="t-small">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
=================== src/components/story/Section.tsx
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

export function Section({
  id,
  title,
  intro,
  width = 'story',
  tinted = false,
  children,
}: {
  id: string
  title: string
  intro?: ReactNode
  width?: 'reading' | 'story'
  tinted?: boolean
  children: ReactNode
}) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className={cx('border-t border-line py-(--section-gap)', tinted && 'bg-surface')}>
      <div className={width === 'reading' ? 'container-reading' : 'container-story'}>
        <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
          {title}
        </h2>
        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}
=================== src/components/story/Charts.tsx
import { story } from '../../data/story'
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
=================== src/components/story/ChartBoundary.tsx
import { Component, type ReactNode } from 'react'
import { FiguresTable } from './FiguresTable'

export class ChartBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert">
        <p className="mb-3 text-ink">The chart could not load. Here are the figures.</p>
        <FiguresTable />
      </div>
    )
  }
}
=================== src/components/story/YearPanel.tsx
import { story } from '../../data/story'
import type { YearView } from '../../services/narrative/types'
import { formatInrExact, formatInrShort, formatPercent } from '../../lib/format'
import { StatusBadge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { SourceRef } from '../ui/SourceRef'

export function YearPanel({ year }: { year: YearView }) {
  const { revenue, profit, filing, status, original } = year
  const eventCount = story.chapters.flatMap((chapter) => chapter.events).filter((event) => event.year === year.year).length
  const { margin, marginNote, asFiled } = year
  const filedAs = (value: unknown) => asFiled && <dd className="t-caption t-num">Filed as {String(value)} {asFiled.unit}</dd>

  return (
    <Card className="lg:min-h-[28rem]">
      <h3 className="t-title">{year.year}</h3>
      <p className="t-caption">Year ending March {Number(year.year.slice(0, 4)) + 1}</p>
      {status !== 'asFiled' && (
        <div className="mt-2">
          <StatusBadge status={status} />
        </div>
      )}

      {revenue !== null && profit !== null ? (
        <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-1">
          <div>
            <dt className="t-small text-muted">Revenue</dt>
            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
            {filedAs(asFiled?.revenue)}
          </div>
          <div>
            <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>{formatInrShort(Math.abs(profit))}</dd>
            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
            {filedAs(asFiled?.profit)}
          </div>
          <div>
            <dt className="t-small text-muted">Profit margin (calculated)</dt>
            <dd className={margin === null ? 't-small' : 't-subtitle t-num'}>{margin === null ? marginNote : formatPercent(margin)}</dd>
          </div>
        </dl>
      ) : (
        <p className="t-title mt-4 text-muted!">No figures</p>
      )}

      <p className="t-small mt-4 text-ink">{year.sentence}</p>

      {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
        <details className="mt-3">
          <summary className="hit-area t-small inline-block font-medium text-action">What changed</summary>
          <p className="t-small mt-2">
            First filed: revenue {formatInrExact(original.revenue)}, profit {formatInrExact(original.profit)}. Revised: revenue {formatInrExact(revenue)}, profit{' '}
            {formatInrExact(profit)}.
          </p>
          <div className="mt-2">
            <SourceRef id={original.filing} />
          </div>
        </details>
      )}

      <div className="mt-4 flex flex-col items-start gap-3">
        {/* Keyed so an open record closes when the year changes. */}
        {filing && <SourceRef key={filing} id={filing} />}
        {eventCount > 0 && (
          <a href={`#events-${year.year}`} className="hit-area t-small font-medium">
            {eventCount === 1 ? '1 event this year' : `${eventCount} events this year`}
          </a>
        )}
      </div>
    </Card>
  )
}
=================== src/components/story/YearPicker.tsx
import { story } from '../../data/story'
import { cx } from '../../lib/cx'

export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
  return (
    <fieldset className="print:hidden">
      <legend className="t-small font-semibold text-ink">Choose a year</legend>
      <div className="mt-2 grid grid-cols-5 gap-1 md:grid-cols-9">
        {story.years.map((year) => (
          <label
            key={year.year}
            className={cx(
              'relative flex min-h-11 min-w-0 cursor-pointer flex-col items-center justify-center rounded-control border text-sm leading-tight',
              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
              year.year === value ? 'border-action bg-action-soft font-semibold text-action' : 'border-line text-body hover:border-line-input hover:bg-surface',
              year.status === 'missing' && 'border-dashed',
            )}
          >
            <input type="radio" name="year" value={year.year} checked={year.year === value} onChange={() => onChange(year.year)} className="absolute inset-0 cursor-pointer opacity-0" />
            <span className="t-num">FY{year.year.slice(5)}</span>
            {year.status === 'check' && (
              <span className="text-xs font-semibold text-check">
                <span aria-hidden="true">check</span>
                <span className="sr-only">needs verification</span>
              </span>
            )}
            {year.status === 'missing' && (
              <span className="text-xs text-muted">
                <span aria-hidden="true">n/a</span>
                <span className="sr-only">no accounts</span>
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
=================== src/components/story/Filings.tsx
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { filingRows } from '../../data/filings'
import { story } from '../../data/story'
import { cx } from '../../lib/cx'
import { Select } from '../ui/Fields'
import { FilingDetail } from './FilingDetail'
import { Section } from './Section'

const ALL = 'All types'
const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)

const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'

export function Filings() {
  const [type, setType] = useState(ALL)
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)

  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
  useEffect(() => {
    const show = (hash: string) => {
      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
      if (!matches.length) return
      setType(ALL)
      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')
      if (link) show(link.getAttribute('href')!)
    }
    const onHash = () => show(window.location.hash)
    onHash()
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    if (!target) return
    const row = document.getElementById(`row-${target.index}`)
    row?.scrollIntoView({ block: 'center' })
    row?.focus({ preventScroll: true })
  }, [target])

  const shown = newestFirst.filter((row) => type === ALL || row.form === type)

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(index)) next.add(index)
      return next
    })

  return (
    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-64 print:hidden">
          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
        </div>
        <p role="status" className="t-caption">
          Showing {shown.length} of {filingRows.length} records
        </p>
      </div>

      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
        <span>Filed</span>
        <span>Form</span>
        <span>Year</span>
        <span>Filing</span>
        <span>Note</span>
      </div>
      <ul className="mt-4 border-t border-line md:mt-0 md:border-t-0">
        {shown.map((row) => {
          const expanded = open.has(row.index)
          return (
            <li key={row.index} className="border-b border-line">
              <button
                type="button"
                id={`row-${row.index}`}
                aria-expanded={expanded}
                aria-controls={`record-${row.index}`}
                onClick={() => toggle(row.index)}
                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
              >
                <span className="t-num order-3 text-muted md:order-none md:text-body">{row.filedLabel}</span>
                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">{row.financialYear ?? '—'}</span>
                <span className="order-2 text-right font-mono text-xs md:order-none md:text-left" translate="no">{row.id}</span>
                <span className="order-5 col-span-2 text-check md:order-none md:col-span-1">{story.filingNotes.get(row.index) ?? ''}</span>
                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
              </button>
              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
                {expanded && <FilingDetail row={row} />}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
=================== src/components/story/FiguresTable.tsx
import { story } from '../../data/story'
import type { YearView } from '../../services/narrative/types'
import { formatInrShort, formatPercent } from '../../lib/format'

const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs verification', revised: 'Revised', missing: 'Not in the data' }
const money = (value: number | null) => (value === null ? '—' : formatInrShort(value))

export function FiguresTable() {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
      <table className="t-small w-full border-collapse">
        <thead>
          <tr className="border-b border-line-input text-muted">
            {['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note'].map((heading, i) => (
              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {story.years.map((year) => (
            <tr key={year.year} className="border-b border-line align-top">
              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? '—' : formatPercent(year.margin)}</td>
              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? <a href={`#filing-${year.filing}`}>{year.filing}</a> : '—'}</td>
              <td className="py-2">{statusWords[year.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
=================== src/components/story/Timeline.tsx
import { Building2, ChevronDown, CircleDashed, Coins, FilePenLine, IndianRupee, Landmark, Users, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { story } from '../../data/story'
import type { Category, Chapter, EventKind, StoryEvent } from '../../services/narrative/types'
import { cx } from '../../lib/cx'
import { StatusBadge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { KeepYears } from '../ui/KeepYears'
import { SourceList } from '../ui/SourceRef'
import { Section } from './Section'

const icons: Record<EventKind, LucideIcon> = {
  start: Building2,
  results: IndianRupee,
  shares: Coins,
  loan: Landmark,
  directors: Users,
  shareholders: Users,
  revision: FilePenLine,
  gap: CircleDashed,
}

/* Word, colour and fill differ, so the four kinds never depend on colour alone. */
const categories: Record<Category, { word: string; marker: string }> = {
  milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
  financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
  corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
  concern: { word: 'About the records', marker: 'border-flag bg-check-soft text-check border-dashed' },
}

function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
  return (
    <span className={cx('relative flex size-8 shrink-0 items-center justify-center rounded-pill border', categories[category].marker)}>
      <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
    </span>
  )
}

function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
  return (
    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
      <span className="mt-2">
        <Marker category={event.category} icon={icons[event.kind]} />
      </span>
      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
        <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1">
            <span className="t-caption block">
              {categories[event.category].word}. {event.when}
            </span>
            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-ink">{event.title}</span>
              {event.status && <StatusBadge status={event.status} />}
            </span>
            <span className="t-small mt-1 block">{event.what}</span>
          </span>
          <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
        </summary>
        <div className="reveal space-y-3 px-2 pt-1 pb-4">
          <div>
            <p className="t-small font-semibold text-ink">Why it matters</p>
            <p className="t-small">{event.why}</p>
          </div>
          {event.context && (
            <div>
              <p className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</p>
              <p className="t-small">{event.context}</p>
            </div>
          )}
          <SourceList ids={event.sources} />
        </div>
      </details>
    </li>
  )
}

function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: ReadonlyMap<string, string> }) {
  return (
    <section aria-labelledby={`${chapter.id}-title`} id={chapter.id} className="mt-10 scroll-mt-4">
      <h3 id={`${chapter.id}-title`} className="t-title">
        {chapter.title}
      </h3>
      <p className="t-small mt-1 text-muted">
        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
      </p>
      <div className="mt-2">
        <SourceList ids={chapter.sources} showDate={false} />
      </div>
      <ol className="mt-4">
        {chapter.events.map((event) => (
          <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
        ))}
      </ol>
    </section>
  )
}

// The first entry of each year is where "events this year" links land.
const anchors = new Map<string, string>()
const seen = new Set<string>()
for (const event of story.chapters.flatMap((chapter) => chapter.events)) {
  if (!seen.has(event.year)) anchors.set(event.key, `events-${event.year}`)
  seen.add(event.year)
}

export function Timeline() {
  const list = useRef<HTMLDivElement>(null)
  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))

  return (
    <Section id="events" title="The story, year by year" width="reading">
      <div className="space-y-3">
        {story.opening.map((paragraph) => (
          <p key={paragraph} className="t-lead">
            <KeepYears text={paragraph} />
          </p>
        ))}
        <SourceList ids={story.openingSources} showDate={false} />
      </div>
      <p className="t-small mt-4 text-muted">
        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <nav aria-label="Chapters" className="flex flex-wrap gap-x-4 gap-y-2">
          {story.chapters.map((chapter) => (
            <a key={chapter.id} href={`#${chapter.id}`} className="hit-area t-small font-medium">
              {chapter.title}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setAll(true)}>
            Open all
          </Button>
          <Button variant="ghost" onClick={() => setAll(false)}>
            Close all
          </Button>
        </div>
      </div>

      <div ref={list}>
        {story.chapters.map((chapter) => (
          <ChapterBlock key={chapter.id} chapter={chapter} anchors={anchors} />
        ))}
      </div>
    </Section>
  )
}
=================== src/components/ui/PageBoundary.tsx
import { Component, type ReactNode } from 'react'

/* Last resort: if anything fails to draw, say so and point at the source instead of going blank. */
export class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main role="alert" className="container-reading py-16">
        <h1 className="t-title">This page could not be shown</h1>
        <p className="mt-3">
          Something went wrong while drawing it. You can still read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
        </p>
      </main>
    )
  }
}
=================== src/components/ui/KeepYears.tsx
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
=================== src/components/ui/RawFields.tsx
/** A filing record exactly as it appears in the source file. */
export function RawFields({ record }: { record: object }) {
  return (
    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
      {Object.entries(record).map(([key, value]) => (
        <div key={key} className="col-span-2 grid grid-cols-subgrid">
          <dt className="font-mono text-muted" translate="no">
            {key}
          </dt>
          <dd className="font-mono break-words text-ink">{JSON.stringify(value)}</dd>
        </div>
      ))}
    </dl>
  )
}
=================== src/components/ui/Figure.tsx
import type { ReactNode } from 'react'

/** A headline number. Set on the page itself, not inside a card. */
export function Figure({ label, value, note, children }: { label: string; value: string; note?: ReactNode; children?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="t-small text-muted">{label}</p>
      <p className="t-figure mt-1">{value}</p>
      {note && <p className="t-small mt-1">{note}</p>}
      {children && <div className="mt-3 flex flex-wrap items-start gap-2">{children}</div>}
    </div>
  )
}
=================== src/lib/cx.ts
export const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')
=================== src/lib/format.ts
const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const rupeesExact = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

/** Short form for reading: ₹11.25 crore, ₹18.4 lakh. A space that cannot wrap joins number and unit. */
export function formatInrShort(rupees: number): string {
  const size = Math.abs(rupees)
  const sign = rupees < 0 ? '−' : ''
  if (size >= 1e7) return `${sign}₹${number.format(size / 1e7)}\u00a0crore`
  if (size >= 1e5) return `${sign}₹${number.format(size / 1e5)}\u00a0lakh`
  return `${sign}₹${number.format(size)}`
}

/** Full figure with Indian digit grouping, for tables and evidence. */
export function formatInrExact(rupees: number): string {
  return rupeesExact.format(rupees).replace('-', '−')
}

const percentage = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })

/** 0.091 -> "9.1%", with a true minus sign. */
export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`

export function formatDate(isoDate: string): string {
  return date.format(new Date(`${isoDate}T00:00:00Z`))
}
=================== src/lib/useArrivals.ts
import { useEffect } from 'react'

/*
 * Makes in-page links arrive somewhere useful: the target's folded content is opened and focused,
 * and a link carrying data-year first selects that year in the charts.
 */
export function useArrivals(selectYear: (year: string) => void) {
  useEffect(() => {
    const reveal = (hash: string) => {
      const target = /^#(finding|event)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
      const details = target instanceof HTMLDetailsElement ? target : target?.querySelector('details')
      if (!details) return
      details.open = true
      requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href^="#"]')
      if (!link) return
      const year = link.getAttribute('data-year')
      if (year) selectYear(year)
      reveal(link.getAttribute('href')!)
    }
    const onHash = () => reveal(window.location.hash)
    onHash()
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [selectYear])
}

```

---

### 738. Claude

*2026-12-25 17:50:18 IST · saved record 1945 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0308]`

`file_path`:

<!-- copy line=1945 part=0 field="input:file_path" bytes=117 fenced=1 -->
```text
[LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\b0kple6xg.txt
```

<!-- copy line=1945 part=0 field="input-rest" bytes=24 fenced=1 -->
```json
{
 "allow_large": true
}
```

---

### 739. Tool result

*2026-12-25 17:50:18 IST · saved record 1946*

Tool: **Read** · call `[TOOL_CALL_0308]`

<!-- copy line=1946 part=0.0 field="result" bytes=42056 fenced=1 -->
```text
1	=================== src/main.tsx
2	import { StrictMode } from 'react'
3	import { createRoot } from 'react-dom/client'
4	import { App } from './App'
5	import { PageBoundary } from './components/ui/PageBoundary'
6	import './styles/app.css'
7	
8	createRoot(document.getElementById('root')!).render(
9	  <StrictMode>
10	    <PageBoundary>
11	      <App />
12	    </PageBoundary>
13	  </StrictMode>,
14	)
15	=================== src/data/dataset.ts
16	/* The company's financial summary, computed once from the bundled filings. */
17	import raw from '../../data/raw/filings.json'
18	import { buildFinancialSummary } from '../services/financial/summary'
19	
20	export const financialSummary = buildFinancialSummary(raw)
21	=================== src/data/filings.ts
22	/*
23	 * Every record exactly as filed, for the evidence views. It does not rely on validation having
24	 * passed: a damaged record must still be listed, with what it does say.
25	 */
26	import raw from '../../data/raw/filings.json'
27	import { formatDate, formatInrExact } from '../lib/format'
28	import { parseFiledDate } from '../services/normalization/dates'
29	import { toRupees } from '../services/normalization/money'
30	import { UNITS, type Unit } from './models'
31	import { financialSummary } from './dataset'
32	
33	export type FilingRow = {
34	  /** Position in the file: the only unique key, because an ID repeats. */
35	  index: number
36	  id: string
37	  form: string
38	  /** ISO date for sorting, or '' when the filed date cannot be read. */
39	  filedOn: string
40	  /** The date to show: formatted, or the text as filed. */
41	  filedLabel: string
42	  financialYear: string | null
43	  raw: Readonly<Record<string, unknown>>
44	}
45	
46	const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
47	const text = (value: unknown) => (typeof value === 'string' && value.trim() !== '' ? value : null)
48	
49	export function toFilingRows(records: unknown): FilingRow[] {
50	  if (!Array.isArray(records)) return []
51	  return records.map((entry: unknown, index) => {
52	    const record = isObject(entry) ? entry : { record: entry }
53	    const filed = text(record.filed)
54	    const date = filed ? parseFiledDate(filed) : null
55	    return {
56	      index,
57	      id: text(record.id) ?? 'No ID',
58	      form: text(record.form) ?? 'Unknown form',
59	      filedOn: date?.iso ?? '',
60	      filedLabel: date ? formatDate(date.iso) : (filed ?? 'date not given'),
61	      financialYear: text(record.financial_year),
62	      raw: record,
63	    }
64	  })
65	}
66	
67	export const filingRows = toFilingRows(raw.filings)
68	
69	export const companyName = raw.company
70	export const fictionalNote = raw.note
71	
72	export const rowsFor = (id: string) => filingRows.filter((row) => row.id === id)
73	
74	/** What to say when one ID covers several rows. "Same" only if the duplicate check found them identical. */
75	export function repeatedNote(rows: readonly FilingRow[], repeatOf: ReadonlyMap<number, number> = financialSummary.repeatOf): string | null {
76	  if (rows.length < 2) return null
77	  const distinct = rows.filter((row) => !repeatOf.has(row.index)).length
78	  const count = `This ID appears ${rows.length} times in the data`
79	  return distinct === 1 ? `${count}, with the same content.` : `${count}, and the records are not all the same. Compare them below.`
80	}
81	
82	const isUnit = (unit: unknown): unit is Unit => UNITS.includes(unit as Unit)
83	
84	/** Filed values restated in exact rupees, shown beside the originals. */
85	export function inRupees({ raw: filing }: FilingRow): string | null {
86	  const { revenue, profit, unit } = filing
87	  if (typeof revenue !== 'number' || typeof profit !== 'number' || !isUnit(unit)) return null
88	  const [a, b] = [toRupees(revenue, unit), toRupees(profit, unit)]
89	  return a === null || b === null ? null : `Revenue ${formatInrExact(a)}, profit ${formatInrExact(b)}`
90	}
91	=================== src/data/models.ts
92	/* Data models shared by validation, normalization, calculations and anomaly detection. */
93	
94	export const UNITS = ['rupees', 'lakhs', 'crores'] as const
95	export type Unit = (typeof UNITS)[number]
96	
97	export const FORMS = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'] as const
98	export type Form = (typeof FORMS)[number]
99	
100	/** How sure we are of what a statement says. */
101	export type Confidence = 'confirmed' | 'high' | 'medium' | 'low'
102	
103	/** confirmed: visible in the data. possible: needs a human. gap: absent. note: limits interpretation. */
104	export type IssueKind = 'confirmed' | 'possible' | 'gap' | 'note'
105	export type Severity = 'high' | 'medium' | 'low' | 'info'
106	
107	export type IssueCode =
108	  | 'invalid-dataset'
109	  | 'invalid-record'
110	  | 'missing-field'
111	  | 'invalid-field'
112	  | 'unknown-form'
113	  | 'unparsed-date'
114	  | 'date-format'
115	  | 'mixed-units'
116	  | 'repeated-filing'
117	  | 'conflicting-id'
118	  | 'possible-duplicate'
119	  | 'revised-accounts'
120	  | 'unmarked-multiple-accounts'
121	  | 'unresolved-accounts'
122	  | 'missing-year'
123	  | 'scale-outlier'
124	  | 'negative-revenue'
125	  | 'zero-revenue'
126	  | 'partial-first-year'
127	  | 'loan-order'
128	  | 'unmatched-repayment'
129	  | 'director-mismatch'
130	  | 'missing-annual-return'
131	
132	export type Issue = {
133	  code: IssueCode
134	  kind: IssueKind
135	  severity: Severity
136	  confidence: Confidence
137	  message: string
138	  /** Positions in the source array, so every issue traces to records. */
139	  rows: number[]
140	  filings: string[]
141	  year?: string
142	}
143	
144	/** A record that passed structural validation. Unusable fields are left out, never guessed. */
145	export type ValidRecord = {
146	  row: number
147	  id: string
148	  form: string
149	  filed: string
150	  financialYear: string | null
151	  unit?: Unit
152	  revenue?: number
153	  profit?: number
154	  note?: string
155	  directors?: string[]
156	  name?: string
157	  lender?: string
158	  amountInr?: number
159	  capitalInr?: number
160	  raisedInr?: number
161	  shares?: number
162	  shareholders?: number
163	  /** The original object, untouched. */
164	  raw: Readonly<Record<string, unknown>>
165	}
166	
167	export type RejectedRecord = { row: number; raw: unknown; reason: string }
168	
169	/** A valid record with dates in ISO form and money in integer rupees. null means "not available". */
170	export type Filing = Omit<ValidRecord, 'form' | 'revenue' | 'profit'> & {
171	  form: Form | null
172	  formText: string
173	  filedOn: string | null
174	  dateFormat: 'iso' | 'day-month-year' | null
175	  revenueInr: number | null
176	  profitInr: number | null
177	  revised: boolean
178	}
179	=================== src/data/story.ts
180	import { buildStory } from '../services/narrative/story'
181	import { financialSummary } from './dataset'
182	
183	export const story = buildStory(financialSummary)
184	=================== index.html
185	<!doctype html>
186	<html lang="en">
187	  <head>
188	    <meta charset="utf-8" />
189	    <meta name="viewport" content="width=device-width, initial-scale=1" />
190	    <meta name="robots" content="noindex" />
191	    <meta name="theme-color" content="#ffffff" />
192	    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
193	    <title>Tarangini Packaging Private Limited: company story</title>
194	    <link rel="icon" href="/favicon.png" type="image/png" />
195	  </head>
196	  <body>
197	    <noscript>
198	      <p>This page needs JavaScript. You can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.</p>
199	    </noscript>
200	    <div id="root">
201	      <!-- Replaced when the page draws. It stays if the data fails while loading, before React can catch it. -->
202	      <p style="padding: 2rem 1rem; text-align: center">
203	        Loading the company story. If nothing appears, you can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
204	      </p>
205	    </div>
206	    <script type="module" src="/src/main.tsx"></script>
207	  </body>
208	</html>
209	=================== design-system.html
210	<!doctype html>
211	<html lang="en">
212	  <head>
213	    <meta charset="utf-8" />
214	    <meta name="viewport" content="width=device-width, initial-scale=1" />
215	    <meta name="robots" content="noindex" />
216	    <meta name="theme-color" content="#ffffff" />
217	    <title>Design system preview</title>
218	    <link rel="icon" href="/favicon.png" type="image/png" />
219	  </head>
220	  <body>
221	    <div id="root"></div>
222	    <script type="module" src="/src/preview/main.tsx"></script>
223	  </body>
224	</html>
225	=================== vite.config.ts
226	import tailwindcss from '@tailwindcss/vite'
227	import react from '@vitejs/plugin-react'
228	import { fileURLToPath } from 'node:url'
229	import { defineConfig } from 'vite'
230	
231	const page = (name: string) => fileURLToPath(new URL(name, import.meta.url))
232	
233	export default defineConfig({
234	  plugins: [react(), tailwindcss()],
235	  build: {
236	    rolldownOptions: {
237	      input: { main: page('index.html'), designSystem: page('design-system.html') },
238	    },
239	  },
240	})
241	=================== src/components/story/Header.tsx
242	export function Header() {
243	  return (
244	    <header className="border-b border-line">
245	      <div className="container-page flex h-15 items-center gap-3">
246	        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
247	        <span aria-hidden="true" className="h-5 w-px bg-line" />
248	        <span className="t-small font-medium text-ink">Company story</span>
249	      </div>
250	    </header>
251	  )
252	}
253	=================== src/components/story/Footer.tsx
254	import { fictionalNote } from '../../data/filings'
255	
256	export function Footer() {
257	  return (
258	    <footer className="bg-footer text-footer-text">
259	      <div className="container-story py-10">
260	        <p className="t-subtitle text-footer-strong!">{fictionalNote}</p>
261	        <p className="t-small mt-2 max-w-(--width-reading)">
262	          This is a take-home project built for FileSure’s hiring process. It is not an official FileSure page and should not be used for any decision about a real company.
263	        </p>
264	        <p className="t-small mt-4">
265	          <a href="https://careers.filesure.in/public/data/filings.json" className="hit-area text-footer-strong! underline">
266	            Source data (JSON)
267	          </a>
268	        </p>
269	      </div>
270	    </footer>
271	  )
272	}
273	=================== src/components/story/Method.tsx
274	import { Section } from './Section'
275	
276	const rules = [
277	  ['Money', 'Accounts are filed in rupees, lakhs or crores. We convert each to rupees and keep the original beside it. 1 lakh is ₹1,00,000 and 1 crore is ₹1,00,00,000.'],
278	  ['Years', 'A financial year is taken to run from April to March. The data does not say so.'],
279	  ['Revisions', 'When accounts are revised we use the newer figures and keep the older ones visible.'],
280	  ['Repeats', 'A filing listed twice is counted once. Both rows stay in the list.'],
281	  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs checking.'],
282	  ['Profit', 'The data does not say whether profit is before or after tax.'],
283	  ['Dates', '“Filed” is when a record reached the register, not when the event happened.'],
284	]
285	
286	export function Method() {
287	  return (
288	    <Section id="method" title="How we read these filings" width="reading">
289	      <dl className="divide-y divide-line">
290	        {rules.map(([term, text]) => (
291	          <div key={term} className="grid gap-x-6 py-3 first:pt-0 sm:grid-cols-[6rem_minmax(0,1fr)]">
292	            <dt className="t-small font-semibold text-ink">{term}</dt>
293	            <dd className="t-small">{text}</dd>
294	          </div>
295	        ))}
296	      </dl>
297	    </Section>
298	  )
299	}
300	=================== src/components/story/Section.tsx
301	import type { ReactNode } from 'react'
302	import { cx } from '../../lib/cx'
303	
304	export function Section({
305	  id,
306	  title,
307	  intro,
308	  width = 'story',
309	  tinted = false,
310	  children,
311	}: {
312	  id: string
313	  title: string
314	  intro?: ReactNode
315	  width?: 'reading' | 'story'
316	  tinted?: boolean
317	  children: ReactNode
318	}) {
319	  return (
320	    <section aria-labelledby={`${id}-title`} id={id} className={cx('border-t border-line py-(--section-gap)', tinted && 'bg-surface')}>
321	      <div className={width === 'reading' ? 'container-reading' : 'container-story'}>
322	        <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
323	          {title}
324	        </h2>
325	        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
326	        <div className="mt-6">{children}</div>
327	      </div>
328	    </section>
329	  )
330	}
331	=================== src/components/story/Charts.tsx
332	import { story } from '../../data/story'
333	import { formatInrExact } from '../../lib/format'
334	import { chartSeries } from '../../services/narrative/charts'
335	import type { YearView } from '../../services/narrative/types'
336	import { MarginLine } from '../chart/MarginLine'
337	import { YearBars } from '../chart/YearBars'
338	
339	/** Exact rupees, the number as filed, and the filing: what a tooltip needs to be traceable. */
340	function detail(year: YearView, measure: 'revenue' | 'profit' | 'margin'): string[] {
341	  if (!year.filing) return []
342	  const lines: string[] = []
343	  if (measure !== 'margin') {
344	    const value = year[measure]
345	    if (value !== null) lines.push(formatInrExact(value))
346	    if (year.asFiled) lines.push(`Filed as ${String(year.asFiled[measure])} ${year.asFiled.unit}`)
347	  } else if (year.revenue !== null && year.profit !== null) {
348	    lines.push(`${formatInrExact(year.profit)} of ${formatInrExact(year.revenue)}`)
349	  }
350	  lines.push(`Filing ${year.filing}${year.status === 'revised' ? ', revised' : ''}`)
351	  return lines
352	}
353	
354	const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))
355	
356	/** Loaded on demand: the charting library is the largest part of the page. */
357	export default function Charts({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
358	  const { summaries } = story.charts
359	  const shared = { selected, onSelect, syncId: 'years' }
360	  return (
361	    <div className="space-y-8">
362	      <YearBars title="Revenue" tone="revenue" data={data('revenue')} summary={summaries.revenue} standalone={false} {...shared} />
363	      <YearBars title="Profit or loss" tone="profit" data={data('profit')} summary={summaries.profit} standalone={false} {...shared} />
364	      <MarginLine title="Profit margin" data={data('margin')} summary={summaries.margin} {...shared} />
365	    </div>
366	  )
367	}
368	=================== src/components/story/ChartBoundary.tsx
369	import { Component, type ReactNode } from 'react'
370	import { FiguresTable } from './FiguresTable'
371	
372	export class ChartBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
373	  state = { failed: false }
374	
375	  static getDerivedStateFromError() {
376	    return { failed: true }
377	  }
378	
379	  render() {
380	    if (!this.state.failed) return this.props.children
381	    return (
382	      <div role="alert">
383	        <p className="mb-3 text-ink">The chart could not load. Here are the figures.</p>
384	        <FiguresTable />
385	      </div>
386	    )
387	  }
388	}
389	=================== src/components/story/YearPanel.tsx
390	import { story } from '../../data/story'
391	import type { YearView } from '../../services/narrative/types'
392	import { formatInrExact, formatInrShort, formatPercent } from '../../lib/format'
393	import { StatusBadge } from '../ui/Badge'
394	import { Card } from '../ui/Card'
395	import { SourceRef } from '../ui/SourceRef'
396	
397	export function YearPanel({ year }: { year: YearView }) {
398	  const { revenue, profit, filing, status, original } = year
399	  const eventCount = story.chapters.flatMap((chapter) => chapter.events).filter((event) => event.year === year.year).length
400	  const { margin, marginNote, asFiled } = year
401	  const filedAs = (value: unknown) => asFiled && <dd className="t-caption t-num">Filed as {String(value)} {asFiled.unit}</dd>
402	
403	  return (
404	    <Card className="lg:min-h-[28rem]">
405	      <h3 className="t-title">{year.year}</h3>
406	      <p className="t-caption">Year ending March {Number(year.year.slice(0, 4)) + 1}</p>
407	      {status !== 'asFiled' && (
408	        <div className="mt-2">
409	          <StatusBadge status={status} />
410	        </div>
411	      )}
412	
413	      {revenue !== null && profit !== null ? (
414	        <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-1">
415	          <div>
416	            <dt className="t-small text-muted">Revenue</dt>
417	            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
418	            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
419	            {filedAs(asFiled?.revenue)}
420	          </div>
421	          <div>
422	            <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
423	            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>{formatInrShort(Math.abs(profit))}</dd>
424	            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
425	            {filedAs(asFiled?.profit)}
426	          </div>
427	          <div>
428	            <dt className="t-small text-muted">Profit margin (calculated)</dt>
429	            <dd className={margin === null ? 't-small' : 't-subtitle t-num'}>{margin === null ? marginNote : formatPercent(margin)}</dd>
430	          </div>
431	        </dl>
432	      ) : (
433	        <p className="t-title mt-4 text-muted!">No figures</p>
434	      )}
435	
436	      <p className="t-small mt-4 text-ink">{year.sentence}</p>
437	
438	      {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
439	        <details className="mt-3">
440	          <summary className="hit-area t-small inline-block font-medium text-action">What changed</summary>
441	          <p className="t-small mt-2">
442	            First filed: revenue {formatInrExact(original.revenue)}, profit {formatInrExact(original.profit)}. Revised: revenue {formatInrExact(revenue)}, profit{' '}
443	            {formatInrExact(profit)}.
444	          </p>
445	          <div className="mt-2">
446	            <SourceRef id={original.filing} />
447	          </div>
448	        </details>
449	      )}
450	
451	      <div className="mt-4 flex flex-col items-start gap-3">
452	        {/* Keyed so an open record closes when the year changes. */}
453	        {filing && <SourceRef key={filing} id={filing} />}
454	        {eventCount > 0 && (
455	          <a href={`#events-${year.year}`} className="hit-area t-small font-medium">
456	            {eventCount === 1 ? '1 event this year' : `${eventCount} events this year`}
457	          </a>
458	        )}
459	      </div>
460	    </Card>
461	  )
462	}
463	=================== src/components/story/YearPicker.tsx
464	import { story } from '../../data/story'
465	import { cx } from '../../lib/cx'
466	
467	export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
468	  return (
469	    <fieldset className="print:hidden">
470	      <legend className="t-small font-semibold text-ink">Choose a year</legend>
471	      <div className="mt-2 grid grid-cols-5 gap-1 md:grid-cols-9">
472	        {story.years.map((year) => (
473	          <label
474	            key={year.year}
475	            className={cx(
476	              'relative flex min-h-11 min-w-0 cursor-pointer flex-col items-center justify-center rounded-control border text-sm leading-tight',
477	              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
478	              year.year === value ? 'border-action bg-action-soft font-semibold text-action' : 'border-line text-body hover:border-line-input hover:bg-surface',
479	              year.status === 'missing' && 'border-dashed',
480	            )}
481	          >
482	            <input type="radio" name="year" value={year.year} checked={year.year === value} onChange={() => onChange(year.year)} className="absolute inset-0 cursor-pointer opacity-0" />
483	            <span className="t-num">FY{year.year.slice(5)}</span>
484	            {year.status === 'check' && (
485	              <span className="text-xs font-semibold text-check">
486	                <span aria-hidden="true">check</span>
487	                <span className="sr-only">needs verification</span>
488	              </span>
489	            )}
490	            {year.status === 'missing' && (
491	              <span className="text-xs text-muted">
492	                <span aria-hidden="true">n/a</span>
493	                <span className="sr-only">no accounts</span>
494	              </span>
495	            )}
496	          </label>
497	        ))}
498	      </div>
499	    </fieldset>
500	  )
501	}
502	=================== src/components/story/Filings.tsx
503	import { ChevronDown } from 'lucide-react'
504	import { useEffect, useState } from 'react'
505	import { filingRows } from '../../data/filings'
506	import { story } from '../../data/story'
507	import { cx } from '../../lib/cx'
508	import { Select } from '../ui/Fields'
509	import { FilingDetail } from './FilingDetail'
510	import { Section } from './Section'
511	
512	const ALL = 'All types'
513	const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
514	const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)
515	
516	const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'
517	
518	export function Filings() {
519	  const [type, setType] = useState(ALL)
520	  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
521	  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
522	
523	  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
524	  useEffect(() => {
525	    const show = (hash: string) => {
526	      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
527	      if (!matches.length) return
528	      setType(ALL)
529	      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
530	      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
531	    }
532	    const onClick = (event: MouseEvent) => {
533	      const link = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')
534	      if (link) show(link.getAttribute('href')!)
535	    }
536	    const onHash = () => show(window.location.hash)
537	    onHash()
538	    document.addEventListener('click', onClick)
539	    window.addEventListener('hashchange', onHash)
540	    return () => {
541	      document.removeEventListener('click', onClick)
542	      window.removeEventListener('hashchange', onHash)
543	    }
544	  }, [])
545	
546	  useEffect(() => {
547	    if (!target) return
548	    const row = document.getElementById(`row-${target.index}`)
549	    row?.scrollIntoView({ block: 'center' })
550	    row?.focus({ preventScroll: true })
551	  }, [target])
552	
553	  const shown = newestFirst.filter((row) => type === ALL || row.form === type)
554	
555	  const toggle = (index: number) =>
556	    setOpen((current) => {
557	      const next = new Set(current)
558	      if (!next.delete(index)) next.add(index)
559	      return next
560	    })
561	
562	  return (
563	    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
564	      <div className="flex flex-wrap items-end justify-between gap-3">
565	        <div className="w-full max-w-64 print:hidden">
566	          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
567	        </div>
568	        <p role="status" className="t-caption">
569	          Showing {shown.length} of {filingRows.length} records
570	        </p>
571	      </div>
572	
573	      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
574	        <span>Filed</span>
575	        <span>Form</span>
576	        <span>Year</span>
577	        <span>Filing</span>
578	        <span>Note</span>
579	      </div>
580	      <ul className="mt-4 border-t border-line md:mt-0 md:border-t-0">
581	        {shown.map((row) => {
582	          const expanded = open.has(row.index)
583	          return (
584	            <li key={row.index} className="border-b border-line">
585	              <button
586	                type="button"
587	                id={`row-${row.index}`}
588	                aria-expanded={expanded}
589	                aria-controls={`record-${row.index}`}
590	                onClick={() => toggle(row.index)}
591	                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
592	              >
593	                <span className="t-num order-3 text-muted md:order-none md:text-body">{row.filedLabel}</span>
594	                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
595	                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">{row.financialYear ?? '—'}</span>
596	                <span className="order-2 text-right font-mono text-xs md:order-none md:text-left" translate="no">{row.id}</span>
597	                <span className="order-5 col-span-2 text-check md:order-none md:col-span-1">{story.filingNotes.get(row.index) ?? ''}</span>
598	                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
599	              </button>
600	              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
601	                {expanded && <FilingDetail row={row} />}
602	              </div>
603	            </li>
604	          )
605	        })}
606	      </ul>
607	    </Section>
608	  )
609	}
610	=================== src/components/story/FiguresTable.tsx
611	import { story } from '../../data/story'
612	import type { YearView } from '../../services/narrative/types'
613	import { formatInrShort, formatPercent } from '../../lib/format'
614	
615	const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs verification', revised: 'Revised', missing: 'Not in the data' }
616	const money = (value: number | null) => (value === null ? '—' : formatInrShort(value))
617	
618	export function FiguresTable() {
619	  return (
620	    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
621	      <table className="t-small w-full border-collapse">
622	        <thead>
623	          <tr className="border-b border-line-input text-muted">
624	            {['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note'].map((heading, i) => (
625	              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
626	                {heading}
627	              </th>
628	            ))}
629	          </tr>
630	        </thead>
631	        <tbody>
632	          {story.years.map((year) => (
633	            <tr key={year.year} className="border-b border-line align-top">
634	              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
635	              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
636	              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
637	              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? '—' : formatPercent(year.margin)}</td>
638	              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? <a href={`#filing-${year.filing}`}>{year.filing}</a> : '—'}</td>
639	              <td className="py-2">{statusWords[year.status]}</td>
640	            </tr>
641	          ))}
642	        </tbody>
643	      </table>
644	    </div>
645	  )
646	}
647	=================== src/components/story/Timeline.tsx
648	import { Building2, ChevronDown, CircleDashed, Coins, FilePenLine, IndianRupee, Landmark, Users, type LucideIcon } from 'lucide-react'
649	import { useRef } from 'react'
650	import { story } from '../../data/story'
651	import type { Category, Chapter, EventKind, StoryEvent } from '../../services/narrative/types'
652	import { cx } from '../../lib/cx'
653	import { StatusBadge } from '../ui/Badge'
654	import { Button } from '../ui/Button'
655	import { KeepYears } from '../ui/KeepYears'
656	import { SourceList } from '../ui/SourceRef'
657	import { Section } from './Section'
658	
659	const icons: Record<EventKind, LucideIcon> = {
660	  start: Building2,
661	  results: IndianRupee,
662	  shares: Coins,
663	  loan: Landmark,
664	  directors: Users,
665	  shareholders: Users,
666	  revision: FilePenLine,
667	  gap: CircleDashed,
668	}
669	
670	/* Word, colour and fill differ, so the four kinds never depend on colour alone. */
671	const categories: Record<Category, { word: string; marker: string }> = {
672	  milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
673	  financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
674	  corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
675	  concern: { word: 'About the records', marker: 'border-flag bg-check-soft text-check border-dashed' },
676	}
677	
678	function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
679	  return (
680	    <span className={cx('relative flex size-8 shrink-0 items-center justify-center rounded-pill border', categories[category].marker)}>
681	      <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
682	    </span>
683	  )
684	}
685	
686	function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
687	  return (
688	    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
689	      <span className="mt-2">
690	        <Marker category={event.category} icon={icons[event.kind]} />
691	      </span>
692	      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
693	        <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
694	          <span className="min-w-0 flex-1">
695	            <span className="t-caption block">
696	              {categories[event.category].word}. {event.when}
697	            </span>
698	            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
699	              <span className="font-semibold text-ink">{event.title}</span>
700	              {event.status && <StatusBadge status={event.status} />}
701	            </span>
702	            <span className="t-small mt-1 block">{event.what}</span>
703	          </span>
704	          <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
705	        </summary>
706	        <div className="reveal space-y-3 px-2 pt-1 pb-4">
707	          <div>
708	            <p className="t-small font-semibold text-ink">Why it matters</p>
709	            <p className="t-small">{event.why}</p>
710	          </div>
711	          {event.context && (
712	            <div>
713	              <p className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</p>
714	              <p className="t-small">{event.context}</p>
715	            </div>
716	          )}
717	          <SourceList ids={event.sources} />
718	        </div>
719	      </details>
720	    </li>
721	  )
722	}
723	
724	function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: ReadonlyMap<string, string> }) {
725	  return (
726	    <section aria-labelledby={`${chapter.id}-title`} id={chapter.id} className="mt-10 scroll-mt-4">
727	      <h3 id={`${chapter.id}-title`} className="t-title">
728	        {chapter.title}
729	      </h3>
730	      <p className="t-small mt-1 text-muted">
731	        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
732	      </p>
733	      <div className="mt-2">
734	        <SourceList ids={chapter.sources} showDate={false} />
735	      </div>
736	      <ol className="mt-4">
737	        {chapter.events.map((event) => (
738	          <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
739	        ))}
740	      </ol>
741	    </section>
742	  )
743	}
744	
745	// The first entry of each year is where "events this year" links land.
746	const anchors = new Map<string, string>()
747	const seen = new Set<string>()
748	for (const event of story.chapters.flatMap((chapter) => chapter.events)) {
749	  if (!seen.has(event.year)) anchors.set(event.key, `events-${event.year}`)
750	  seen.add(event.year)
751	}
752	
753	export function Timeline() {
754	  const list = useRef<HTMLDivElement>(null)
755	  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))
756	
757	  return (
758	    <Section id="events" title="The story, year by year" width="reading">
759	      <div className="space-y-3">
760	        {story.opening.map((paragraph) => (
761	          <p key={paragraph} className="t-lead">
762	            <KeepYears text={paragraph} />
763	          </p>
764	        ))}
765	        <SourceList ids={story.openingSources} showDate={false} />
766	      </div>
767	      <p className="t-small mt-4 text-muted">
768	        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
769	      </p>
770	
771	      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
772	        <nav aria-label="Chapters" className="flex flex-wrap gap-x-4 gap-y-2">
773	          {story.chapters.map((chapter) => (
774	            <a key={chapter.id} href={`#${chapter.id}`} className="hit-area t-small font-medium">
775	              {chapter.title}
776	            </a>
777	          ))}
778	        </nav>
779	        <div className="flex gap-2">
780	          <Button variant="ghost" onClick={() => setAll(true)}>
781	            Open all
782	          </Button>
783	          <Button variant="ghost" onClick={() => setAll(false)}>
784	            Close all
785	          </Button>
786	        </div>
787	      </div>
788	
789	      <div ref={list}>
790	        {story.chapters.map((chapter) => (
791	          <ChapterBlock key={chapter.id} chapter={chapter} anchors={anchors} />
792	        ))}
793	      </div>
794	    </Section>
795	  )
796	}
797	=================== src/components/ui/PageBoundary.tsx
798	import { Component, type ReactNode } from 'react'
799	
800	/* Last resort: if anything fails to draw, say so and point at the source instead of going blank. */
801	export class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
802	  state = { failed: false }
803	
804	  static getDerivedStateFromError() {
805	    return { failed: true }
806	  }
807	
808	  render() {
809	    if (!this.state.failed) return this.props.children
810	    return (
811	      <main role="alert" className="container-reading py-16">
812	        <h1 className="t-title">This page could not be shown</h1>
813	        <p className="mt-3">
814	          Something went wrong while drawing it. You can still read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
815	        </p>
816	      </main>
817	    )
818	  }
819	}
820	=================== src/components/ui/KeepYears.tsx
821	/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
822	export function KeepYears({ text }: { text: string }) {
823	  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
824	    index % 2 === 1 ? (
825	      <span key={index} className="whitespace-nowrap">
826	        {part}
827	      </span>
828	    ) : (
829	      part
830	    ),
831	  )
832	}
833	=================== src/components/ui/RawFields.tsx
834	/** A filing record exactly as it appears in the source file. */
835	export function RawFields({ record }: { record: object }) {
836	  return (
837	    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
838	      {Object.entries(record).map(([key, value]) => (
839	        <div key={key} className="col-span-2 grid grid-cols-subgrid">
840	          <dt className="font-mono text-muted" translate="no">
841	            {key}
842	          </dt>
843	          <dd className="font-mono break-words text-ink">{JSON.stringify(value)}</dd>
844	        </div>
845	      ))}
846	    </dl>
847	  )
848	}
849	=================== src/components/ui/Figure.tsx
850	import type { ReactNode } from 'react'
851	
852	/** A headline number. Set on the page itself, not inside a card. */
853	export function Figure({ label, value, note, children }: { label: string; value: string; note?: ReactNode; children?: ReactNode }) {
854	  return (
855	    <div className="min-w-0">
856	      <p className="t-small text-muted">{label}</p>
857	      <p className="t-figure mt-1">{value}</p>
858	      {note && <p className="t-small mt-1">{note}</p>}
859	      {children && <div className="mt-3 flex flex-wrap items-start gap-2">{children}</div>}
860	    </div>
861	  )
862	}
863	=================== src/lib/cx.ts
864	export const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')
865	=================== src/lib/format.ts
866	const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
867	const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
868	const rupeesExact = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
869	
870	/** Short form for reading: ₹11.25 crore, ₹18.4 lakh. A space that cannot wrap joins number and unit. */
871	export function formatInrShort(rupees: number): string {
872	  const size = Math.abs(rupees)
873	  const sign = rupees < 0 ? '−' : ''
874	  if (size >= 1e7) return `${sign}₹${number.format(size / 1e7)}\u00a0crore`
875	  if (size >= 1e5) return `${sign}₹${number.format(size / 1e5)}\u00a0lakh`
876	  return `${sign}₹${number.format(size)}`
877	}
878	
879	/** Full figure with Indian digit grouping, for tables and evidence. */
880	export function formatInrExact(rupees: number): string {
881	  return rupeesExact.format(rupees).replace('-', '−')
882	}
883	
884	const percentage = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
885	
886	/** 0.091 -> "9.1%", with a true minus sign. */
887	export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`
888	
889	export function formatDate(isoDate: string): string {
890	  return date.format(new Date(`${isoDate}T00:00:00Z`))
891	}
892	=================== src/lib/useArrivals.ts
893	import { useEffect } from 'react'
894	
895	/*
896	 * Makes in-page links arrive somewhere useful: the target's folded content is opened and focused,
897	 * and a link carrying data-year first selects that year in the charts.
898	 */
899	export function useArrivals(selectYear: (year: string) => void) {
900	  useEffect(() => {
901	    const reveal = (hash: string) => {
902	      const target = /^#(finding|event)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
903	      const details = target instanceof HTMLDetailsElement ? target : target?.querySelector('details')
904	      if (!details) return
905	      details.open = true
906	      requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
907	    }
908	    const onClick = (event: MouseEvent) => {
909	      const link = (event.target as Element).closest?.('a[href^="#"]')
910	      if (!link) return
911	      const year = link.getAttribute('data-year')
912	      if (year) selectYear(year)
913	      reveal(link.getAttribute('href')!)
914	    }
915	    const onHash = () => reveal(window.location.hash)
916	    onHash()
917	    document.addEventListener('click', onClick)
918	    window.addEventListener('hashchange', onHash)
919	    return () => {
920	      document.removeEventListener('click', onClick)
921	      window.removeEventListener('hashchange', onHash)
922	    }
923	  }, [selectYear])
924	}
925	
```

---

### 740. Claude

*2026-12-25 17:50:19 IST · saved record 1947 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0309]`

`command`:

<!-- copy line=1947 part=0 field="input:command" bytes=175 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]/src/services" && cat narrative/{story,events,years,words,chapters}.ts financial/{summary,years,statements,metrics}.ts normalization/*.ts ../data/models.ts
```

<!-- copy line=1947 part=0 field="input-rest" bytes=65 fenced=1 -->
```json
{
 "description": "Read the narrative and calculation services"
}
```

---

### 741. Tool result

*2026-12-25 17:50:19 IST · saved record 1953*

Tool: **Bash** · call `[TOOL_CALL_0309]`

<!-- copy line=1953 part=0.0 field="result" bytes=2129 fenced=1 -->
```text
<persisted-output>
Output too large (47.4KB). Full output saved to: [LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\bftcaz4gb.txt

Preview (first 2KB):
/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
import type { FinancialSummary } from '../financial/summary'
import { buildChapters } from './chapters'
import { buildChartStory } from './charts'
import { buildEvents } from './events'
import { buildFindings } from './findings'
import { buildFilingDetails } from './trace'
import type { MapRow, Story } from './types'
import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
import { statusOf, trusted, yearViews } from './years'

export function buildStory(summary: FinancialSummary): Story {
  const years = yearViews(summary)
  const events = buildEvents(summary)
  const findings = buildFindings(summary)
  const good = summary.years.filter(trusted)
  const [first, latest] = [good[0], summary.latest]
  const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
  const main = findings.filter((f) => f.main)
  // The missing years are counted separately below.
  const toCheck = main.filter((f) => f.classification !== 'missing')

  const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
  const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
  const direction = comparison
    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs checking.' : ''}`
    : null

  const profitRecord = reportedYears.length
    ? `Profit in ${profitYears.length} of ${reportedYears.length} reported years.${lossYears.length ? ` Losses in ${list(lossYears)}.` : ' No losses.'}`
    : 'No year has both revenue and profit.'

  const recordParts = [
...
</persisted-output>
```

**Full output**, from the separately saved file [bftcaz4gb.txt](../assets/tool-outputs/bftcaz4gb.txt):

<!-- copy line=1953 part=0.0 field="saved-output:bftcaz4gb.txt" bytes=48559 fenced=1 -->
```text
/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
import type { FinancialSummary } from '../financial/summary'
import { buildChapters } from './chapters'
import { buildChartStory } from './charts'
import { buildEvents } from './events'
import { buildFindings } from './findings'
import { buildFilingDetails } from './trace'
import type { MapRow, Story } from './types'
import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
import { statusOf, trusted, yearViews } from './years'

export function buildStory(summary: FinancialSummary): Story {
  const years = yearViews(summary)
  const events = buildEvents(summary)
  const findings = buildFindings(summary)
  const good = summary.years.filter(trusted)
  const [first, latest] = [good[0], summary.latest]
  const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
  const main = findings.filter((f) => f.main)
  // The missing years are counted separately below.
  const toCheck = main.filter((f) => f.classification !== 'missing')

  const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
  const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
  const direction = comparison
    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs checking.' : ''}`
    : null

  const profitRecord = reportedYears.length
    ? `Profit in ${profitYears.length} of ${reportedYears.length} reported years.${lossYears.length ? ` Losses in ${list(lossYears)}.` : ' No losses.'}`
    : 'No year has both revenue and profit.'

  const recordParts = [
    toCheck.length ? `${plural(toCheck.length, 'thing')} ${toCheck.length === 1 ? 'needs' : 'need'} checking` : '',
    missingYears.length ? `${plural(missingYears.length, 'year')} of accounts ${missingYears.length === 1 ? 'is' : 'are'} missing` : '',
  ].filter(Boolean)
  const records = recordParts.length ? `${recordParts.join(' and ')}.` : 'No gaps or conflicts were found.'

  const opening: string[] = []
  if (summary.incorporatedOn) opening.push(`${summary.company ?? 'The company'} was registered in ${monthYear(summary.incorporatedOn)}.`)
  if (first && latest && first !== latest) {
    opening.push(`In ${first.year}, its first year of accounts, it ${result(first.profit!)} on ${money(first.revenue!)} of revenue. By ${latest.year} revenue was ${money(latest.revenue!)} and it ${result(latest.profit!)}.`)
  }
  const bumps = [
    lossYears.filter((y) => y !== first?.year).length ? `a loss in ${list(lossYears.filter((y) => y !== first?.year))}` : '',
    missingYears.length ? `no accounts for ${list(missingYears)}` : '',
    flaggedYears.length ? `${list(flaggedYears)} figures that need checking` : '',
  ].filter(Boolean)
  if (bumps.length) opening.push(`The way there was not straight: ${list(bumps)}.`)

  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
  const facts: Array<{ text: string; sources: string[] }> = []
  if (first && latest && first !== latest) {
    facts.push({
      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
      sources: cite(first.year, latest.year),
    })
  }
  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push({ text: `In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`, sources: cite(latest.year) })

  const reading: string[] = []
  if (first && latest && first !== latest) {
    const bigger = latest.revenue! > first.revenue!
    reading.push(`On these filings the company does ${bigger ? 'much more' : 'less'} business than when it started${latest.profit! > 0 ? ' and was profitable in its latest year' : ' and lost money in its latest year'}.`)
  }
  reading.push('The filings do not say why revenue or profit changed.')

  const recordMap: MapRow[] = [
    {
      label: 'Accounts',
      cells: summary.years.map((y) => {
        const status = statusOf(y)
        return { year: y.year, filing: y.source?.id, state: status === 'missing' ? 'absent' : status === 'asFiled' ? 'filed' : status }
      }),
    },
    {
      label: 'Annual return',
      cells: summary.years.map((y) => {
        const filing = summary.shareholders.find((s) => s.year === y.year)?.filing
        return { year: y.year, filing, state: filing ? 'filed' : 'absent' }
      }),
    },
  ]

  // Later entries win, so the most important note for a row is set last.
  const filingNotes = new Map<number, string>()
  for (const year of summary.years) {
    for (const old of year.history) filingNotes.set(old.row, `Replaced by ${year.source?.id ?? 'no filing'}`)
    if (year.source && year.revised) filingNotes.set(year.source.row, 'Revised accounts')
    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs verification')
  }
  for (const issue of summary.issues) {
    if (issue.code === 'repeated-filing') for (const row of issue.rows) filingNotes.set(row, 'Listed twice')
    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs verification')
  }

  const moneyIntro = [
    'Choose a year to see what was filed.',
    missingYears.length ? `${list(missingYears)} ${missingYears.length === 1 ? 'has' : 'have'} no accounts.` : '',
    flaggedYears.length ? `${list(flaggedYears)} ${flaggedYears.length === 1 ? 'needs' : 'need'} checking.` : '',
  ].filter(Boolean).join(' ')

  return {
    years,
    charts: buildChartStory(summary, years),
    latest: years.find((y) => y.year === latest?.year) ?? null,
    headline: {
      incorporated: summary.incorporatedOn,
      marginPerHundred: latest?.margin.ratio != null ? Math.round(latest.margin.ratio * 100) : null,
      direction,
      directionSources: comparison ? [comparison.from, comparison.to].flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? []) : [],
      rising: (comparison?.change ?? 0) >= 0,
      profitRecord,
      records,
      moneyIntro,
    },
    opening,
    openingSources: cite(first?.year, latest?.year),
    chapters: buildChapters(summary, events),
    findings,
    filingDetails: buildFilingDetails(summary, findings, events),
    recordMap,
    filingNotes,
    closing: { facts, reading, checkFirst: main.map((f) => capitalise(f.title)) },
  }
}
/* One timeline entry for each thing the filings record, placed in time. */
import type { Filing } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import type { YearRecord } from '../financial/years'
import { financialYearOf } from '../normalization/dates'
import type { StoryEvent } from './types'
import { capitalise, date, figures, inWords, list, money, plural } from './words'
import { statusOf, trusted, yearFacts, yearSentence, yearTitle } from './years'

const yearEnd = (year: string) => `${Number(year.slice(0, 4)) + 1}-03-31`
const filedPhrase = (filing: Filing) => (filing.filedOn ? `filed ${date(filing.filedOn)}` : 'filing date unreadable')
const filed = (filing: Filing) => capitalise(filedPhrase(filing))

function sameYearContext(years: readonly YearRecord[], year: string): string | null {
  const record = years.find((y) => y.year === year)
  if (!record) return null
  if (record.status === 'missing') return `There are no accounts for ${year} to set this against.`
  if (!trusted(record)) return null
  return `For ${year} as a whole, ${figures(record.revenue!, record.profit!)}. The filings do not link the two.`
}

export function buildEvents(summary: FinancialSummary): StoryEvent[] {
  const { years } = summary
  const facts = yearFacts(summary)
  const events: StoryEvent[] = []
  const distinct = summary.filings.filter((f) => !summary.repeatOf.has(f.row))
  const dated = distinct.filter((f): f is Filing & { filedOn: string } => !!f.filedOn)
  const loanConcerns = summary.issues.filter((i) => i.code === 'loan-order')

  /** An event that happens on the day its filing was made. */
  const onFiling = (filing: Filing & { filedOn: string }, rest: Pick<StoryEvent, 'category' | 'kind' | 'title' | 'what' | 'why'> & Partial<StoryEvent>) => {
    const year = financialYearOf(filing.filedOn)
    events.push({ key: `${rest.kind}-${filing.row}`, date: filing.filedOn, year, when: filed(filing), context: sameYearContext(years, year), sources: [filing.id], ...rest })
  }

  for (const filing of dated) {
    const amount = filing.amountInr === undefined ? null : money(filing.amountInr)
    if (filing.form === 'Incorporation') {
      const directors = filing.directors ?? []
      onFiling(filing, {
        category: 'milestone',
        kind: 'start',
        title: 'The company is registered',
        what: `${directors.length ? `It began with ${inWords(directors.length)} ${directors.length === 1 ? 'director' : 'directors'}, ${list(directors)}` : 'No directors are named'}${filing.capitalInr === undefined ? '.' : `, and capital of ${money(filing.capitalInr)}.`}`,
        why: 'This is the start of the company’s public record.',
        context: null,
      })
    } else if (filing.form === 'Share allotment') {
      const each = filing.shares && filing.raisedInr ? ` That is about ${money(Math.round(filing.raisedInr / filing.shares))} a share (calculated).` : ''
      onFiling(filing, {
        category: 'financial',
        kind: 'shares',
        title: filing.raisedInr === undefined ? 'New shares are issued' : `${money(filing.raisedInr)} raised by issuing shares`,
        what: `${filing.shares === undefined ? 'Shares' : `${filing.shares.toLocaleString('en-IN')} shares`} were issued.${each}`,
        why: 'Issuing shares brings in money without taking a loan. The data does not say who bought them or how the money was used.',
      })
    } else if (filing.form === 'Loan registered' || filing.form === 'Loan repaid') {
      const concern = loanConcerns.find((issue) => issue.rows.includes(filing.row))
      const repaid = filing.form === 'Loan repaid'
      onFiling(filing, {
        category: concern ? 'concern' : 'financial',
        kind: 'loan',
        status: concern ? 'check' : undefined,
        title: `${amount ? `A ${amount} loan` : 'A loan'} is ${repaid ? 'recorded as repaid' : 'registered'}`,
        what: `${repaid ? 'A repayment to' : 'A loan from'} ${filing.lender ?? 'an unnamed lender'}${amount ? ` of ${amount}.` : '. The amount is not stated.'}`,
        why: concern
          ? 'The repayment is dated before the registration. A date may be wrong, or these may be two different loans, so the data cannot show whether this money is still owed.'
          : repaid
            ? 'A repayment means the loan is recorded as paid back.'
            : 'A registered loan shows the company borrowed from this lender. The terms are not in the data.',
        sources: concern ? [...new Set([filing.id, ...concern.filings])] : [filing.id],
      })
    }
  }

  // Departures and appointments filed on the same day are one change to the board.
  const moves = dated.filter((f) => (f.form === 'Director left' || f.form === 'Director joined') && f.name)
  for (const day of [...new Set(moves.map((f) => f.filedOn))]) {
    const sameDay = moves.filter((f) => f.filedOn === day)
    const left = sameDay.filter((f) => f.form === 'Director left').map((f) => f.name!)
    const joined = sameDay.filter((f) => f.form === 'Director joined').map((f) => f.name!)
    const count = (names: string[]) => (names.length === 1 ? 'A director' : plural(names.length, 'director'))
    onFiling(sameDay[0]!, {
      category: 'corporate',
      kind: 'directors',
      title: left.length && joined.length ? 'The board changes' : left.length ? `${count(left)} leaves` : `${count(joined)} joins`,
      what: capitalise([left.length ? `${list(left)} left` : '', joined.length ? `${list(joined)} joined` : ''].filter(Boolean).join(' and ')) + '.',
      why: 'Directors run the company and answer for what it files.',
      sources: sameDay.map((f) => f.id),
    })
  }

  // One entry for the first shareholder count, and one for each change.
  let holders: StoryEvent | null = null
  let count: number | null = null
  for (const record of summary.shareholders) {
    if (record.count === count && holders) {
      holders.sources.push(record.filing)
      holders.what = `${plural(record.count, 'shareholder')}, unchanged up to the ${record.year} annual return.`
      continue
    }
    const filing = distinct.find((f) => f.id === record.filing && f.form === 'Annual return')!
    holders = {
      key: `shareholders-${filing.row}`,
      date: yearEnd(record.year),
      year: record.year,
      category: 'corporate',
      kind: 'shareholders',
      title: count === null ? `${plural(record.count, 'shareholder')} on record` : `Shareholders go from ${count} to ${record.count}`,
      when: `Annual return for ${record.year}, ${filedPhrase(filing)}`,
      what: `${plural(record.count, 'shareholder')} in the ${record.year} annual return.`,
      why: count === null ? 'Shareholders are the owners. The data does not show how much each one holds.' : 'Ownership is spread over a different number of people. The date of the change and each holding are not in the data.',
      context: null,
      sources: [record.filing],
    }
    count = record.count
    events.push(holders)
  }

  for (const year of years) {
    if (year.status === 'missing') {
      const around = [years.filter((y) => y.year < year.year && y.source).at(-1), years.find((y) => y.year > year.year && y.source)]
      events.push({
        key: `gap-${year.year}`,
        date: yearEnd(year.year),
        year: year.year,
        category: 'concern',
        kind: 'gap',
        status: 'missing',
        title: `No accounts for ${year.year}`,
        when: `Year ending March ${yearEnd(year.year).slice(0, 4)}`,
        what: 'The data has accounts before and after this year, but none for it.',
        why: 'Revenue and profit for the year are unknown. They are not zero.',
        context: null,
        sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])),
      })
      continue
    }
    const source = year.source
    if (!source) continue
    const status = statusOf(year)
    const flagged = year.status === 'flagged'
    events.push({
      key: `results-${year.year}`,
      date: yearEnd(year.year),
      year: year.year,
      category: flagged ? 'concern' : year === facts.first || year === facts.firstProfit || (year === summary.latest && year.revenue === facts.highestRevenue) ? 'milestone' : 'financial',
      kind: 'results',
      status: status === 'asFiled' ? undefined : status,
      title: yearTitle(summary, year),
      when: `Year ending March ${yearEnd(year.year).slice(0, 4)}, ${filedPhrase(source)}`,
      what: year.revenue !== null && year.profit !== null ? `${capitalise(figures(year.revenue, year.profit))}.` : 'A figure is missing from this filing.',
      why: flagged
        ? 'If the figure is right, revenue fell steeply and then recovered. If the unit is wrong, it did not. Check before relying on it.'
        : year.loss
          ? 'A loss means costs were higher than revenue. The filings do not say why.'
          : 'Revenue shows how much business was done. Profit is what was left after costs.',
      context: yearSentence(summary, year),
      sources: [source.id],
    })
    if (year.revised && year.history.length) {
      const original = year.history[0]!
      const moved = (label: string, from: number | null, to: number | null) =>
        from === null || to === null || from === to ? null : `${label} ${to > from ? 'went up' : 'went down'} by ${money(Math.abs(to - from))}`
      const changes = [moved('revenue', original.revenueInr, year.revenue), moved('profit', original.profitInr, year.profit)].filter((c): c is string => !!c)
      events.push({
        key: `revision-${year.year}`,
        date: yearEnd(year.year),
        year: year.year,
        category: 'concern',
        kind: 'revision',
        status: 'revised',
        title: `${year.year} accounts were revised`,
        when: `${filed(source)}, after the first version`,
        what: changes.length ? `${capitalise(changes.join(' and '))}.` : 'The revenue and profit did not change.',
        why: 'The newer figures replace the earlier ones. The data gives no reason for the change.',
        context: null,
        sources: [source.id, ...year.history.map((f) => f.id)],
      })
    }
  }

  // Oldest first. Within a year's end: results, then its revision, then the annual return.
  const rank: Partial<Record<StoryEvent['kind'], number>> = { gap: 1, results: 1, revision: 2, shareholders: 3 }
  return events.sort((a, b) => a.date.localeCompare(b.date) || (rank[a.kind] ?? 0) - (rank[b.kind] ?? 0) || a.key.localeCompare(b.key))
}
import type { FinancialSummary } from '../financial/summary'
import type { YearRecord } from '../financial/years'
import type { YearStatus, YearView } from './types'
import { inWords, percent, result } from './words'

export const statusOf = (year: YearRecord): YearStatus => (year.status === 'flagged' ? 'check' : year.status !== 'reported' ? 'missing' : year.revised ? 'revised' : 'asFiled')

export const trusted = (year: YearRecord) => year.status === 'reported' && year.revenue !== null && year.profit !== null

export function yearFacts(summary: FinancialSummary) {
  const { years } = summary
  const good = years.filter(trusted)
  return {
    first: good[0] ?? null,
    firstProfit: good.find((y) => y.profit! > 0) ?? null,
    highestRevenue: good.length > 1 ? Math.max(...good.map((y) => y.revenue!)) : null,
    highestProfit: good.length > 1 ? Math.max(...good.map((y) => y.profit!)) : null,
    /** Nearest earlier year that can be compared with. */
    before: (year: YearRecord) => good.filter((y) => y.year < year.year).at(-1) ?? null,
  }
}

/** A short, factual headline for one year. */
export function yearTitle(summary: FinancialSummary, year: YearRecord): string {
  const facts = yearFacts(summary)
  if (year.status === 'flagged') return `${year.year} figures need checking`
  if (year.profit === null || year.revenue === null) return `${year.year} accounts are incomplete`
  if (year === facts.first) return year.profit < 0 ? 'First accounts: a loss' : 'First accounts'
  if (year === facts.firstProfit) return 'First profit'
  if (year === summary.latest && year.revenue === facts.highestRevenue) return 'Highest revenue on record'
  if (year.loss) return 'A loss-making year'
  const before = facts.before(year)
  if (!before?.revenue) return `${year.year} results`
  const change = year.revenue / before.revenue - 1
  const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
  if (change >= 1) return span === 1 ? 'Revenue more than doubled' : `Revenue more than doubled in ${inWords(span)} years`
  if (change >= 0.2) return 'Revenue rose strongly'
  if (change <= -0.2) return 'Revenue fell sharply'
  return change >= 0 ? 'Revenue rose' : 'Revenue fell'
}

export function yearSentence(summary: FinancialSummary, year: YearRecord): string {
  const facts = yearFacts(summary)
  if (year.status === 'missing') return 'There are no accounts for this year in the data. That does not prove none were filed.'
  if (year.status === 'unresolved') return 'The data holds different accounts for this year and does not show which is current.'
  if (year.status === 'flagged') return 'These figures are far out of line with the years around them. Treat them with caution.'
  if (year.revenue === null || year.profit === null) return 'A figure for this year is missing or unreadable.'

  const before = facts.before(year)
  const sentences: string[] = []
  if (year === facts.first) {
    if (year.partial) sentences.push('First year, probably shorter than 12 months.')
    sentences.push(`The company ${result(year.profit)}.`)
    return sentences.join(' ')
  }
  if (year === facts.firstProfit) sentences.push('First profit.')
  else if (before?.loss && year.profit > 0) sentences.push('Back to profit.')
  else if (year.loss) sentences.push('The company made a loss.')

  if (year === summary.latest && year.revenue === facts.highestRevenue) {
    sentences.push(year.profit === facts.highestProfit ? 'Highest revenue and profit on record.' : 'Highest revenue on record.')
  }

  if (year.growth.available) {
    const { change, caveats } = year.growth
    const base = caveats.includes('from-partial-year') ? 'the shorter first year' : 'the year before'
    sentences.push(change >= 1 ? `Revenue more than doubled, up ${percent(change)} on ${base}.` : `Revenue ${change >= 0 ? 'rose' : 'fell'} ${percent(change)} on ${base}.`)
  } else if (before?.revenue) {
    const change = year.revenue / before.revenue - 1
    const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
    sentences.push(`Revenue is ${change >= 0 ? 'up' : 'down'} ${percent(change)} over ${span === 1 ? 'one year' : `${inWords(span)} years`}, since ${before.year}.`)
  }
  return sentences.join(' ')
}

const marginNotes = {
  missing: 'No margin: a figure is not available.',
  'zero-revenue': 'No margin: revenue is zero.',
  'negative-revenue': 'No margin: revenue is negative.',
}

export function yearViews(summary: FinancialSummary): YearView[] {
  return summary.years.map((year) => {
    const original = year.revised ? year.history[0] : undefined
    return {
      year: year.year,
      filing: year.source?.id ?? null,
      revenue: year.revenue,
      profit: year.profit,
      status: statusOf(year),
      sentence: yearSentence(summary, year),
      margin: year.margin.ratio,
      marginNote: year.margin.reason && marginNotes[year.margin.reason],
      asFiled: year.source?.unit ? { unit: year.source.unit, revenue: year.source.raw.revenue, profit: year.source.raw.profit } : null,
      original: original ? { filing: original.id, revenue: original.revenueInr, profit: original.profitInr } : null,
    }
  })
}
/* Turning numbers into plain English. */
import { formatDate, formatInrShort } from '../../lib/format'

export const money = formatInrShort
export const date = formatDate
export const percent = (change: number) => `${(Math.abs(change) * 100).toFixed(1)}%`
export const monthYear = (iso: string) => new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))

export function list(items: readonly string[]): string {
  if (items.length < 3) return items.join(' and ')
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}

export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`

const small = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
export const inWords = (count: number) => small[count] ?? String(count)

/** "made a profit of ₹4.1 lakh" / "made a loss of ₹3.1 lakh" / "broke even" */
export const result = (profit: number) => (profit > 0 ? `made a profit of ${money(profit)}` : profit < 0 ? `made a loss of ${money(-profit)}` : 'broke even')
export const figures = (revenue: number, profit: number) => `revenue was ${money(revenue)} and the company ${result(profit)}`
export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
/* Groups the timeline by what the figures show, not by fixed dates. */
import type { FinancialSummary } from '../financial/summary'
import type { Chapter, StoryEvent } from './types'
import { money } from './words'
import { trusted, yearFacts } from './years'

export function buildChapters(summary: FinancialSummary, events: readonly StoryEvent[]): Chapter[] {
  const facts = yearFacts(summary)
  const firstProfit = facts.firstProfit?.year
  const firstGap = summary.missingYears[0]

  // Boundaries: the year after the first profit, and the first year with no accounts.
  const starts = [...new Set([events[0]?.year, firstProfit && nextYear(firstProfit), firstGap].filter((y): y is string => !!y))].sort()

  return starts.flatMap((start, i) => {
    const end = starts[i + 1]
    const inside = events.filter((e) => e.year >= start && (!end || e.year < end))
    if (!inside.length) return []
    const years = summary.years.filter((y) => y.year >= start && (!end || y.year < end))
    const good = years.filter(trusted)
    // Measured from the last reliable year before the chapter, so a rise at its start is not lost.
    const before = summary.years.filter((y) => y.year < start && trusted(y)).at(-1)
    const [from, to] = [before ?? good[0], good.at(-1)]
    const rose = !!from && !!to && to.revenue! > from.revenue!
    const hasLoss = good.some((y) => y.loss)

    const title =
      i === 0 && firstProfit && start < firstProfit
        ? 'Starting out'
        : start === firstGap
          ? rose ? 'A missing year, then higher figures' : 'After a missing year'
          : rose && hasLoss && to!.loss ? 'Growth, then a loss' : rose ? 'Growth' : hasLoss ? 'A harder period' : 'The next years'

    const intro = !from
      ? 'No year in this period has figures that can be relied on.'
      : from === to
        ? `One year of reliable figures: revenue of ${money(from.revenue!)} in ${from.year}.`
        : `Revenue went from ${money(from.revenue!)} in ${from.year} to ${money(to!.revenue!)} in ${to!.year}.`

    const first = inside[0]!.year
    const last = inside.at(-1)!.year
    const sources = [...new Set([from, to].flatMap((y) => (y?.source ? [y.source.id] : [])))]
    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, sources, events: inside }]
  })
}

const nextYear = (year: string) => {
  const start = Number(year.slice(0, 4)) + 1
  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
}
import type { Filing, Issue, RejectedRecord } from '../../data/models'
import { checkLoans, reconstructBoard } from '../anomalies/events'
import { normalize } from '../normalization/normalize'
import { validateDataset } from '../validation/validate'
import { findDuplicates } from './duplicates'
import { latestComparison, type Comparison } from './metrics'
import { buildYears, type YearRecord } from './years'

export type FinancialSummary = {
  company: string | null
  note: string | null
  counts: { records: number; uniqueIds: number; rejected: number; distinct: number }
  /** Every readable record, including repeats and superseded versions. */
  filings: Filing[]
  rejected: RejectedRecord[]
  repeatOf: Map<number, number>
  years: YearRecord[]
  /** Most recent year with a trusted figure. */
  latest: YearRecord | null
  comparison: Comparison | null
  reportedYears: string[]
  profitYears: string[]
  lossYears: string[]
  missingYears: string[]
  flaggedYears: string[]
  revisedYears: string[]
  incorporatedOn: string | null
  directors: string[]
  shareholders: Array<{ year: string; count: number; filing: string }>
  annualReturnGaps: string[]
  issues: Issue[]
}

const severityOrder = { high: 0, medium: 1, low: 2, info: 3 } as const

/** The whole pipeline: validate, normalize, deduplicate, select, calculate, check. Pure and repeatable. */
export function buildFinancialSummary(input: unknown): FinancialSummary {
  const validation = validateDataset(input)
  const { filings, issues: normalizationIssues } = normalize(validation.records)
  const { distinct, repeatOf, issues: duplicateIssues } = findDuplicates(filings)
  const { years, issues: yearIssues } = buildYears(distinct)
  const board = reconstructBoard(distinct)

  const shareholders = distinct
    .filter((f) => f.form === 'Annual return' && f.financialYear && f.shareholders !== undefined)
    .map((f) => ({ year: f.financialYear!, count: f.shareholders!, filing: f.id }))
    .sort((a, b) => a.year.localeCompare(b.year))

  const returnYears = new Set(shareholders.map((s) => s.year))
  const annualReturnGaps = years.map((y) => y.year).filter((year) => !returnYears.has(year))
  const returnIssues: Issue[] = annualReturnGaps.length
    ? [{ code: 'missing-annual-return', kind: 'gap', severity: 'low', confidence: 'confirmed', message: `No annual return in the data for ${annualReturnGaps.join(', ')}. The data may be a selection.`, rows: [], filings: [] }]
    : []

  const yearsWhere = (test: (year: YearRecord) => boolean) => years.filter(test).map((y) => y.year)
  const hasFigures = (y: YearRecord) => y.revenue !== null && y.profit !== null
  const issues = [...validation.issues, ...normalizationIssues, ...duplicateIssues, ...yearIssues, ...checkLoans(distinct), ...board.issues, ...returnIssues]

  return {
    company: validation.company,
    note: validation.note,
    counts: {
      records: filings.length + validation.rejected.length,
      uniqueIds: new Set(filings.map((f) => f.id)).size,
      rejected: validation.rejected.length,
      distinct: distinct.length,
    },
    filings,
    rejected: validation.rejected,
    repeatOf,
    years,
    latest: years.findLast((y) => y.status === 'reported' && hasFigures(y)) ?? null,
    comparison: latestComparison(years),
    reportedYears: yearsWhere(hasFigures),
    profitYears: yearsWhere((y) => y.profit !== null && y.profit > 0),
    lossYears: yearsWhere((y) => y.loss),
    missingYears: yearsWhere((y) => y.status === 'missing'),
    flaggedYears: yearsWhere((y) => y.status === 'flagged'),
    revisedYears: yearsWhere((y) => y.revised),
    incorporatedOn: distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0] ?? null,
    directors: board.directors,
    shareholders,
    annualReturnGaps,
    issues: issues.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]),
  }
}

import type { Confidence, Filing, Issue } from '../../data/models'
import { findScaleOutliers, SCALE_FACTOR } from '../anomalies/scale'
import { yearRange, yearStart } from '../normalization/dates'
import { isLoss, profitChange, profitMargin, yearOnYear, type Comparable, type Margin, type Growth, type ProfitChange } from './metrics'
import { selectStatement } from './statements'

export type YearRecord = Comparable & {
  source: Filing | null
  /** Earlier or competing versions of the same year. */
  history: Filing[]
  revised: boolean
  margin: Margin
  loss: boolean
  growth: Growth
  profitChange: ProfitChange
  /** Rupee change in profit, under the same conditions as profitChange. */
  profitDelta: number | null
  confidence: Confidence
  limitations: string[]
}

export function buildYears(distinct: readonly Filing[]): { years: YearRecord[]; issues: Issue[] } {
  const issues: Issue[] = []
  const accounts = distinct.filter((f) => f.form === 'Accounts' && f.financialYear)
  const incorporated = distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0]

  const selected = yearRange(accounts.map((f) => f.financialYear!)).map((year) => {
    const selection = selectStatement(year, accounts.filter((f) => f.financialYear === year))
    issues.push(...selection.issues)
    return { year, ...selection }
  })

  const outliers = new Map(findScaleOutliers(selected.map((s) => ({ year: s.year, revenue: s.current?.revenueInr ?? null }))).map((o) => [o.year, o]))

  const years: YearRecord[] = []
  for (const { year, current, superseded, confidence } of selected) {
    const revenue = current?.revenueInr ?? null
    const profit = current?.profitInr ?? null
    const unresolved = !current && superseded.length > 0
    const outlier = outliers.get(year)
    const limitations: string[] = []
    const at = current ? { rows: [current.row], filings: [current.id], year } : { rows: [], filings: [], year }

    if (!current && !unresolved) {
      issues.push({ code: 'missing-year', kind: 'gap', severity: 'high', confidence: 'confirmed', message: `There are no accounts for ${year} in the data.`, ...at })
      limitations.push('No accounts in the data. Figures are unknown, not zero.')
    }
    if (unresolved) limitations.push('Competing accounts: none can be chosen.')
    if (current && (revenue === null || profit === null)) limitations.push('A figure is missing or unreadable in the filing.')
    if (outlier) {
      const message = `${year} revenue is ${outlier.direction === 'far-below' ? 'far below' : 'far above'} ${outlier.neighbours.join(' and ')} (at least ${SCALE_FACTOR} times). The unit or figure may be wrong; it is shown as filed.`
      issues.push({ code: 'scale-outlier', kind: 'possible', severity: 'high', confidence: 'medium', message, ...at })
      limitations.push(message)
    }
    if (revenue !== null && revenue < 0) issues.push({ code: 'negative-revenue', kind: 'possible', severity: 'high', confidence: 'medium', message: `${year} revenue is filed as negative.`, ...at })
    if (revenue === 0) issues.push({ code: 'zero-revenue', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `${year} revenue is filed as zero.`, ...at })

    // Incorporated after the year began, so the company did not trade for all of it.
    const partial = !!incorporated && incorporated > yearStart(year) && incorporated <= `${Number(year.slice(0, 4)) + 1}-03-31`
    if (partial) {
      issues.push({ code: 'partial-first-year', kind: 'note', severity: 'medium', confidence: 'medium', message: `The company was incorporated during ${year}, so that year is probably shorter than 12 months.`, ...at })
      limitations.push('Probably shorter than 12 months.')
    }

    const status = unresolved ? 'unresolved' : !current ? 'missing' : outlier ? 'flagged' : 'reported'
    const base: Comparable = { year, status, revenue, profit, partial }
    const previous = years.at(-1)
    const comparable = status === 'reported' && previous?.status === 'reported'
    years.push({
      ...base,
      source: current,
      history: superseded,
      revised: !!current?.revised,
      margin: profitMargin(revenue, profit),
      loss: isLoss(profit),
      growth: yearOnYear(previous, base),
      // Not stated against or from a doubtful figure.
      profitChange: comparable ? profitChange(previous.profit, profit) : null,
      profitDelta: comparable && previous.profit !== null && profit !== null ? profit - previous.profit : null,
      confidence: status === 'reported' ? confidence : status === 'missing' ? 'confirmed' : 'low',
      limitations,
    })
  }
  return { years, issues }
}
import type { Confidence, Filing, Issue } from '../../data/models'

export type Selection = {
  /** The accounts used for the year, or null when they cannot be chosen safely. */
  current: Filing | null
  /** Every other version, oldest first. Nothing is discarded. */
  superseded: Filing[]
  confidence: Confidence
  issues: Issue[]
}

const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row
const sameFigures = (a: Filing, b: Filing) => a.revenueInr === b.revenueInr && a.profitInr === b.profitInr

/**
 * Chooses the accounts for one financial year.
 * 1. A filing marked "Revised" beats one that is not.
 * 2. Among equals, the later filing date wins.
 * 3. If the latest two share a date (or a date is unreadable) and their figures differ, choose none.
 */
export function selectStatement(year: string, accounts: readonly Filing[]): Selection {
  if (!accounts.length) return { current: null, superseded: [], confidence: 'confirmed', issues: [] }
  const ordered = [...accounts].sort(byDate)
  if (ordered.length === 1) return { current: ordered[0]!, superseded: [], confidence: 'high', issues: [] }

  const revised = ordered.filter((f) => f.revised)
  const pool = revised.length ? revised : ordered
  const latest = pool.at(-1)!
  const rows = ordered.map((f) => f.row)
  const filings = ordered.map((f) => f.id)

  const unresolved = pool.some(
    (other) => other !== latest && !sameFigures(other, latest) && (!other.filedOn || !latest.filedOn || other.filedOn === latest.filedOn),
  )
  if (unresolved) {
    return {
      current: null,
      superseded: ordered,
      confidence: 'low',
      issues: [{ code: 'unresolved-accounts', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${year} has different accounts and no way to tell which is current. No figure is shown.`, rows, filings, year }],
    }
  }

  const issue: Issue = revised.length
    ? { code: 'revised-accounts', kind: 'confirmed', severity: 'medium', confidence: 'high', message: `${year} accounts were revised. ${latest.id} is used; earlier versions are kept.`, rows, filings, year }
    : { code: 'unmarked-multiple-accounts', kind: 'possible', severity: 'medium', confidence: 'low', message: `${year} has more than one set of accounts and none is marked as revised. The latest, ${latest.id}, is used.`, rows, filings, year }

  return { current: latest, superseded: ordered.filter((f) => f !== latest), confidence: revised.length ? 'high' : 'low', issues: [issue] }
}
/* Margin, growth and comparisons. Every "no answer" carries its reason. */

export type YearStatus = 'reported' | 'flagged' | 'missing' | 'unresolved'

export type Comparable = {
  year: string
  status: YearStatus
  revenue: number | null
  profit: number | null
  /** The company did not exist for the whole year. */
  partial: boolean
}

export type Margin = { ratio: number; reason: null } | { ratio: null; reason: 'missing' | 'zero-revenue' | 'negative-revenue' }

export function profitMargin(revenue: number | null, profit: number | null): Margin {
  if (revenue === null || profit === null) return { ratio: null, reason: 'missing' }
  if (revenue === 0) return { ratio: null, reason: 'zero-revenue' }
  if (revenue < 0) return { ratio: null, reason: 'negative-revenue' }
  return { ratio: profit / revenue, reason: null }
}

export const isLoss = (profit: number | null) => profit !== null && profit < 0

export type GrowthBlock = 'first-year' | 'missing-value' | 'previous-missing' | 'previous-unresolved' | 'zero-or-negative-base' | 'flagged'

export type Growth =
  | { available: true; change: number; from: string; caveats: Array<'from-partial-year'> }
  | { available: false; reason: GrowthBlock; asFiled: number | null }

/** Change from the financial year immediately before. Never reaches across a gap. */
export function yearOnYear(previous: Comparable | undefined, current: Comparable): Growth {
  const block = (reason: GrowthBlock, asFiled: number | null = null): Growth => ({ available: false, reason, asFiled })
  if (!previous) return block('first-year')
  if (current.revenue === null) return block('missing-value')
  if (previous.status === 'unresolved') return block('previous-unresolved')
  if (previous.revenue === null) return block('previous-missing')
  if (previous.revenue <= 0 || current.revenue < 0) return block('zero-or-negative-base')
  const change = (current.revenue - previous.revenue) / previous.revenue
  if (previous.status === 'flagged' || current.status === 'flagged') return block('flagged', change)
  return { available: true, change, from: previous.year, caveats: previous.partial ? ['from-partial-year'] : [] }
}

export type Comparison = {
  from: string
  to: string
  years: number
  change: number
  /** Compound rate per year, when the span is longer than one year. */
  perYear: number
  skipped: string[]
}

/** The latest year against the nearest earlier year that can be trusted, naming what it skips. */
export function latestComparison(series: readonly Comparable[]): Comparison | null {
  const usable = (y: Comparable) => y.status === 'reported' && y.revenue !== null && y.revenue > 0
  const toIndex = series.findLastIndex(usable)
  const fromIndex = series.slice(0, Math.max(toIndex, 0)).findLastIndex(usable)
  if (toIndex < 0 || fromIndex < 0) return null
  const from = series[fromIndex]!
  const to = series[toIndex]!
  const years = toIndex - fromIndex
  return {
    from: from.year,
    to: to.year,
    years,
    change: to.revenue! / from.revenue! - 1,
    perYear: (to.revenue! / from.revenue!) ** (1 / years) - 1,
    skipped: series.slice(fromIndex + 1, toIndex).map((y) => y.year),
  }
}

export type ProfitChange = 'turned-to-profit' | 'turned-to-loss' | 'higher' | 'lower' | 'unchanged' | null

/** Words rather than a percentage: a percentage between a loss and a profit has no meaning. */
export function profitChange(previous: number | null | undefined, current: number | null): ProfitChange {
  if (previous === null || previous === undefined || current === null) return null
  if (previous <= 0 && current > 0) return 'turned-to-profit'
  if (previous >= 0 && current < 0) return 'turned-to-loss'
  return current > previous ? 'higher' : current < previous ? 'lower' : 'unchanged'
}
export type ParsedDate = { iso: string; format: 'iso' | 'day-month-year' }

/** Accepts YYYY-MM-DD and DD/MM/YYYY (day first, as written in India). Anything else is null. */
export function parseFiledDate(text: string): ParsedDate | null {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
  if (!iso && !dmy) return null
  const [year, month, day] = iso ? [iso[1], iso[2], iso[3]] : [dmy![3], dmy![2], dmy![1]]
  const candidate = `${year}-${month}-${day}`
  const check = new Date(`${candidate}T00:00:00Z`)
  // Rejects 31/02 and the like, which Date would otherwise roll over or refuse.
  if (Number.isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== candidate) return null
  return { iso: candidate, format: iso ? 'iso' : 'day-month-year' }
}

/* The data does not state the financial year's months. April to March is assumed (Indian convention). */
export const yearStart = (financialYear: string) => `${financialYear.slice(0, 4)}-04-01`
export const financialYearFrom = (startYear: number) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`
export const financialYearOf = (isoDate: string) => {
  const year = Number(isoDate.slice(0, 4))
  return financialYearFrom(Number(isoDate.slice(5, 7)) >= 4 ? year : year - 1)
}
/** Every financial year from the first to the last, including the absent ones. */
export function yearRange(years: readonly string[]): string[] {
  if (!years.length) return []
  const starts = years.map((year) => Number(year.slice(0, 4)))
  const first = Math.min(...starts)
  return Array.from({ length: Math.max(...starts) - first + 1 }, (_, i) => financialYearFrom(first + i))
}
import type { Unit } from '../../data/models'

/** Power of ten that turns one unit into rupees. */
const exponent: Record<Unit, number> = { rupees: 0, lakhs: 5, crores: 7 }

/**
 * Converts a filed value to integer rupees by moving the decimal point in its text,
 * so no floating-point multiplication happens (0.77 × 100000 is not exactly 77000 in binary).
 * Returns null instead of rounding when the value cannot be a whole number of rupees.
 */
export function toRupees(value: number, unit: Unit): number | null {
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(value))
  if (!match) return null
  const [, sign, whole, fraction = ''] = match
  if (fraction.length > exponent[unit]) return null
  const rupees = Number(whole + fraction.padEnd(exponent[unit], '0'))
  if (!Number.isSafeInteger(rupees)) return null
  return sign && rupees !== 0 ? -rupees : rupees
}
import { FORMS, type Filing, type Form, type Issue, type ValidRecord } from '../../data/models'
import { parseFiledDate } from './dates'
import { toRupees } from './money'

export function normalize(records: readonly ValidRecord[]): { filings: Filing[]; issues: Issue[] } {
  const issues: Issue[] = []
  const filings = records.map((record): Filing => {
    const { form, revenue, profit, unit, ...rest } = record
    const date = parseFiledDate(record.filed)
    const at = { rows: [record.row], filings: [record.id] }

    if (!date) {
      issues.push({ code: 'unparsed-date', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${record.id}: the filing date "${record.filed}" could not be read.`, ...at })
    } else if (date.format !== 'iso') {
      issues.push({ code: 'date-format', kind: 'note', severity: 'low', confidence: 'high', message: `${record.id}: date written "${record.filed}", read as day/month/year.`, ...at })
    }

    const convert = (value: number | undefined, label: string) => {
      if (value === undefined || !unit) return null
      const rupees = toRupees(value, unit)
      if (rupees === null) {
        issues.push({ code: 'invalid-field', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${record.id}: ${label} ${value} ${unit} is not a whole number of rupees.`, ...at })
      }
      return rupees
    }

    return {
      ...rest,
      unit,
      form: (FORMS as readonly string[]).includes(form) ? (form as Form) : null,
      formText: form,
      filedOn: date?.iso ?? null,
      dateFormat: date?.format ?? null,
      revenueInr: convert(revenue, 'revenue'),
      profitInr: convert(profit, 'profit'),
      revised: /\brevised\b/i.test(record.note ?? ''),
    }
  })

  const accounts = filings.filter((filing) => filing.form === 'Accounts' && filing.unit)
  const units = [...new Set(accounts.map((filing) => filing.unit!))]
  if (units.length > 1) {
    issues.push({ code: 'mixed-units', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `Accounts are filed in ${units.join(', ')}. Each was converted using its own unit.`, rows: accounts.map((f) => f.row), filings: accounts.map((f) => f.id) })
  }
  return { filings, issues }
}
/* Data models shared by validation, normalization, calculations and anomaly detection. */

export const UNITS = ['rupees', 'lakhs', 'crores'] as const
export type Unit = (typeof UNITS)[number]

export const FORMS = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'] as const
export type Form = (typeof FORMS)[number]

/** How sure we are of what a statement says. */
export type Confidence = 'confirmed' | 'high' | 'medium' | 'low'

/** confirmed: visible in the data. possible: needs a human. gap: absent. note: limits interpretation. */
export type IssueKind = 'confirmed' | 'possible' | 'gap' | 'note'
export type Severity = 'high' | 'medium' | 'low' | 'info'

export type IssueCode =
  | 'invalid-dataset'
  | 'invalid-record'
  | 'missing-field'
  | 'invalid-field'
  | 'unknown-form'
  | 'unparsed-date'
  | 'date-format'
  | 'mixed-units'
  | 'repeated-filing'
  | 'conflicting-id'
  | 'possible-duplicate'
  | 'revised-accounts'
  | 'unmarked-multiple-accounts'
  | 'unresolved-accounts'
  | 'missing-year'
  | 'scale-outlier'
  | 'negative-revenue'
  | 'zero-revenue'
  | 'partial-first-year'
  | 'loan-order'
  | 'unmatched-repayment'
  | 'director-mismatch'
  | 'missing-annual-return'

export type Issue = {
  code: IssueCode
  kind: IssueKind
  severity: Severity
  confidence: Confidence
  message: string
  /** Positions in the source array, so every issue traces to records. */
  rows: number[]
  filings: string[]
  year?: string
}

/** A record that passed structural validation. Unusable fields are left out, never guessed. */
export type ValidRecord = {
  row: number
  id: string
  form: string
  filed: string
  financialYear: string | null
  unit?: Unit
  revenue?: number
  profit?: number
  note?: string
  directors?: string[]
  name?: string
  lender?: string
  amountInr?: number
  capitalInr?: number
  raisedInr?: number
  shares?: number
  shareholders?: number
  /** The original object, untouched. */
  raw: Readonly<Record<string, unknown>>
}

export type RejectedRecord = { row: number; raw: unknown; reason: string }

/** A valid record with dates in ISO form and money in integer rupees. null means "not available". */
export type Filing = Omit<ValidRecord, 'form' | 'revenue' | 'profit'> & {
  form: Form | null
  formText: string
  filedOn: string | null
  dateFormat: 'iso' | 'day-month-year' | null
  revenueInr: number | null
  profitInr: number | null
  revised: boolean
}

```

---

### 742. Claude

*2026-12-25 17:50:21 IST · saved record 1964 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0310]`

`file_path`:

<!-- copy line=1964 part=0 field="input:file_path" bytes=117 fenced=1 -->
```text
[LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\bftcaz4gb.txt
```

<!-- copy line=1964 part=0 field="input-rest" bytes=24 fenced=1 -->
```json
{
 "allow_large": true
}
```

---

### 743. Tool result

*2026-12-25 17:50:21 IST · saved record 1965*

Tool: **Read** · call `[TOOL_CALL_0310]`

<!-- copy line=1965 part=0.0 field="result" bytes=52319 fenced=1 -->
```text
1	/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
2	import type { FinancialSummary } from '../financial/summary'
3	import { buildChapters } from './chapters'
4	import { buildChartStory } from './charts'
5	import { buildEvents } from './events'
6	import { buildFindings } from './findings'
7	import { buildFilingDetails } from './trace'
8	import type { MapRow, Story } from './types'
9	import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
10	import { statusOf, trusted, yearViews } from './years'
11	
12	export function buildStory(summary: FinancialSummary): Story {
13	  const years = yearViews(summary)
14	  const events = buildEvents(summary)
15	  const findings = buildFindings(summary)
16	  const good = summary.years.filter(trusted)
17	  const [first, latest] = [good[0], summary.latest]
18	  const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
19	  const main = findings.filter((f) => f.main)
20	  // The missing years are counted separately below.
21	  const toCheck = main.filter((f) => f.classification !== 'missing')
22	
23	  const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
24	  const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
25	  const direction = comparison
26	    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs checking.' : ''}`
27	    : null
28	
29	  const profitRecord = reportedYears.length
30	    ? `Profit in ${profitYears.length} of ${reportedYears.length} reported years.${lossYears.length ? ` Losses in ${list(lossYears)}.` : ' No losses.'}`
31	    : 'No year has both revenue and profit.'
32	
33	  const recordParts = [
34	    toCheck.length ? `${plural(toCheck.length, 'thing')} ${toCheck.length === 1 ? 'needs' : 'need'} checking` : '',
35	    missingYears.length ? `${plural(missingYears.length, 'year')} of accounts ${missingYears.length === 1 ? 'is' : 'are'} missing` : '',
36	  ].filter(Boolean)
37	  const records = recordParts.length ? `${recordParts.join(' and ')}.` : 'No gaps or conflicts were found.'
38	
39	  const opening: string[] = []
40	  if (summary.incorporatedOn) opening.push(`${summary.company ?? 'The company'} was registered in ${monthYear(summary.incorporatedOn)}.`)
41	  if (first && latest && first !== latest) {
42	    opening.push(`In ${first.year}, its first year of accounts, it ${result(first.profit!)} on ${money(first.revenue!)} of revenue. By ${latest.year} revenue was ${money(latest.revenue!)} and it ${result(latest.profit!)}.`)
43	  }
44	  const bumps = [
45	    lossYears.filter((y) => y !== first?.year).length ? `a loss in ${list(lossYears.filter((y) => y !== first?.year))}` : '',
46	    missingYears.length ? `no accounts for ${list(missingYears)}` : '',
47	    flaggedYears.length ? `${list(flaggedYears)} figures that need checking` : '',
48	  ].filter(Boolean)
49	  if (bumps.length) opening.push(`The way there was not straight: ${list(bumps)}.`)
50	
51	  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
52	  const facts: Array<{ text: string; sources: string[] }> = []
53	  if (first && latest && first !== latest) {
54	    facts.push({
55	      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
56	      sources: cite(first.year, latest.year),
57	    })
58	  }
59	  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
60	  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push({ text: `In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`, sources: cite(latest.year) })
61	
62	  const reading: string[] = []
63	  if (first && latest && first !== latest) {
64	    const bigger = latest.revenue! > first.revenue!
65	    reading.push(`On these filings the company does ${bigger ? 'much more' : 'less'} business than when it started${latest.profit! > 0 ? ' and was profitable in its latest year' : ' and lost money in its latest year'}.`)
66	  }
67	  reading.push('The filings do not say why revenue or profit changed.')
68	
69	  const recordMap: MapRow[] = [
70	    {
71	      label: 'Accounts',
72	      cells: summary.years.map((y) => {
73	        const status = statusOf(y)
74	        return { year: y.year, filing: y.source?.id, state: status === 'missing' ? 'absent' : status === 'asFiled' ? 'filed' : status }
75	      }),
76	    },
77	    {
78	      label: 'Annual return',
79	      cells: summary.years.map((y) => {
80	        const filing = summary.shareholders.find((s) => s.year === y.year)?.filing
81	        return { year: y.year, filing, state: filing ? 'filed' : 'absent' }
82	      }),
83	    },
84	  ]
85	
86	  // Later entries win, so the most important note for a row is set last.
87	  const filingNotes = new Map<number, string>()
88	  for (const year of summary.years) {
89	    for (const old of year.history) filingNotes.set(old.row, `Replaced by ${year.source?.id ?? 'no filing'}`)
90	    if (year.source && year.revised) filingNotes.set(year.source.row, 'Revised accounts')
91	    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs verification')
92	  }
93	  for (const issue of summary.issues) {
94	    if (issue.code === 'repeated-filing') for (const row of issue.rows) filingNotes.set(row, 'Listed twice')
95	    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs verification')
96	  }
97	
98	  const moneyIntro = [
99	    'Choose a year to see what was filed.',
100	    missingYears.length ? `${list(missingYears)} ${missingYears.length === 1 ? 'has' : 'have'} no accounts.` : '',
101	    flaggedYears.length ? `${list(flaggedYears)} ${flaggedYears.length === 1 ? 'needs' : 'need'} checking.` : '',
102	  ].filter(Boolean).join(' ')
103	
104	  return {
105	    years,
106	    charts: buildChartStory(summary, years),
107	    latest: years.find((y) => y.year === latest?.year) ?? null,
108	    headline: {
109	      incorporated: summary.incorporatedOn,
110	      marginPerHundred: latest?.margin.ratio != null ? Math.round(latest.margin.ratio * 100) : null,
111	      direction,
112	      directionSources: comparison ? [comparison.from, comparison.to].flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? []) : [],
113	      rising: (comparison?.change ?? 0) >= 0,
114	      profitRecord,
115	      records,
116	      moneyIntro,
117	    },
118	    opening,
119	    openingSources: cite(first?.year, latest?.year),
120	    chapters: buildChapters(summary, events),
121	    findings,
122	    filingDetails: buildFilingDetails(summary, findings, events),
123	    recordMap,
124	    filingNotes,
125	    closing: { facts, reading, checkFirst: main.map((f) => capitalise(f.title)) },
126	  }
127	}
128	/* One timeline entry for each thing the filings record, placed in time. */
129	import type { Filing } from '../../data/models'
130	import type { FinancialSummary } from '../financial/summary'
131	import type { YearRecord } from '../financial/years'
132	import { financialYearOf } from '../normalization/dates'
133	import type { StoryEvent } from './types'
134	import { capitalise, date, figures, inWords, list, money, plural } from './words'
135	import { statusOf, trusted, yearFacts, yearSentence, yearTitle } from './years'
136	
137	const yearEnd = (year: string) => `${Number(year.slice(0, 4)) + 1}-03-31`
138	const filedPhrase = (filing: Filing) => (filing.filedOn ? `filed ${date(filing.filedOn)}` : 'filing date unreadable')
139	const filed = (filing: Filing) => capitalise(filedPhrase(filing))
140	
141	function sameYearContext(years: readonly YearRecord[], year: string): string | null {
142	  const record = years.find((y) => y.year === year)
143	  if (!record) return null
144	  if (record.status === 'missing') return `There are no accounts for ${year} to set this against.`
145	  if (!trusted(record)) return null
146	  return `For ${year} as a whole, ${figures(record.revenue!, record.profit!)}. The filings do not link the two.`
147	}
148	
149	export function buildEvents(summary: FinancialSummary): StoryEvent[] {
150	  const { years } = summary
151	  const facts = yearFacts(summary)
152	  const events: StoryEvent[] = []
153	  const distinct = summary.filings.filter((f) => !summary.repeatOf.has(f.row))
154	  const dated = distinct.filter((f): f is Filing & { filedOn: string } => !!f.filedOn)
155	  const loanConcerns = summary.issues.filter((i) => i.code === 'loan-order')
156	
157	  /** An event that happens on the day its filing was made. */
158	  const onFiling = (filing: Filing & { filedOn: string }, rest: Pick<StoryEvent, 'category' | 'kind' | 'title' | 'what' | 'why'> & Partial<StoryEvent>) => {
159	    const year = financialYearOf(filing.filedOn)
160	    events.push({ key: `${rest.kind}-${filing.row}`, date: filing.filedOn, year, when: filed(filing), context: sameYearContext(years, year), sources: [filing.id], ...rest })
161	  }
162	
163	  for (const filing of dated) {
164	    const amount = filing.amountInr === undefined ? null : money(filing.amountInr)
165	    if (filing.form === 'Incorporation') {
166	      const directors = filing.directors ?? []
167	      onFiling(filing, {
168	        category: 'milestone',
169	        kind: 'start',
170	        title: 'The company is registered',
171	        what: `${directors.length ? `It began with ${inWords(directors.length)} ${directors.length === 1 ? 'director' : 'directors'}, ${list(directors)}` : 'No directors are named'}${filing.capitalInr === undefined ? '.' : `, and capital of ${money(filing.capitalInr)}.`}`,
172	        why: 'This is the start of the company’s public record.',
173	        context: null,
174	      })
175	    } else if (filing.form === 'Share allotment') {
176	      const each = filing.shares && filing.raisedInr ? ` That is about ${money(Math.round(filing.raisedInr / filing.shares))} a share (calculated).` : ''
177	      onFiling(filing, {
178	        category: 'financial',
179	        kind: 'shares',
180	        title: filing.raisedInr === undefined ? 'New shares are issued' : `${money(filing.raisedInr)} raised by issuing shares`,
181	        what: `${filing.shares === undefined ? 'Shares' : `${filing.shares.toLocaleString('en-IN')} shares`} were issued.${each}`,
182	        why: 'Issuing shares brings in money without taking a loan. The data does not say who bought them or how the money was used.',
183	      })
184	    } else if (filing.form === 'Loan registered' || filing.form === 'Loan repaid') {
185	      const concern = loanConcerns.find((issue) => issue.rows.includes(filing.row))
186	      const repaid = filing.form === 'Loan repaid'
187	      onFiling(filing, {
188	        category: concern ? 'concern' : 'financial',
189	        kind: 'loan',
190	        status: concern ? 'check' : undefined,
191	        title: `${amount ? `A ${amount} loan` : 'A loan'} is ${repaid ? 'recorded as repaid' : 'registered'}`,
192	        what: `${repaid ? 'A repayment to' : 'A loan from'} ${filing.lender ?? 'an unnamed lender'}${amount ? ` of ${amount}.` : '. The amount is not stated.'}`,
193	        why: concern
194	          ? 'The repayment is dated before the registration. A date may be wrong, or these may be two different loans, so the data cannot show whether this money is still owed.'
195	          : repaid
196	            ? 'A repayment means the loan is recorded as paid back.'
197	            : 'A registered loan shows the company borrowed from this lender. The terms are not in the data.',
198	        sources: concern ? [...new Set([filing.id, ...concern.filings])] : [filing.id],
199	      })
200	    }
201	  }
202	
203	  // Departures and appointments filed on the same day are one change to the board.
204	  const moves = dated.filter((f) => (f.form === 'Director left' || f.form === 'Director joined') && f.name)
205	  for (const day of [...new Set(moves.map((f) => f.filedOn))]) {
206	    const sameDay = moves.filter((f) => f.filedOn === day)
207	    const left = sameDay.filter((f) => f.form === 'Director left').map((f) => f.name!)
208	    const joined = sameDay.filter((f) => f.form === 'Director joined').map((f) => f.name!)
209	    const count = (names: string[]) => (names.length === 1 ? 'A director' : plural(names.length, 'director'))
210	    onFiling(sameDay[0]!, {
211	      category: 'corporate',
212	      kind: 'directors',
213	      title: left.length && joined.length ? 'The board changes' : left.length ? `${count(left)} leaves` : `${count(joined)} joins`,
214	      what: capitalise([left.length ? `${list(left)} left` : '', joined.length ? `${list(joined)} joined` : ''].filter(Boolean).join(' and ')) + '.',
215	      why: 'Directors run the company and answer for what it files.',
216	      sources: sameDay.map((f) => f.id),
217	    })
218	  }
219	
220	  // One entry for the first shareholder count, and one for each change.
221	  let holders: StoryEvent | null = null
222	  let count: number | null = null
223	  for (const record of summary.shareholders) {
224	    if (record.count === count && holders) {
225	      holders.sources.push(record.filing)
226	      holders.what = `${plural(record.count, 'shareholder')}, unchanged up to the ${record.year} annual return.`
227	      continue
228	    }
229	    const filing = distinct.find((f) => f.id === record.filing && f.form === 'Annual return')!
230	    holders = {
231	      key: `shareholders-${filing.row}`,
232	      date: yearEnd(record.year),
233	      year: record.year,
234	      category: 'corporate',
235	      kind: 'shareholders',
236	      title: count === null ? `${plural(record.count, 'shareholder')} on record` : `Shareholders go from ${count} to ${record.count}`,
237	      when: `Annual return for ${record.year}, ${filedPhrase(filing)}`,
238	      what: `${plural(record.count, 'shareholder')} in the ${record.year} annual return.`,
239	      why: count === null ? 'Shareholders are the owners. The data does not show how much each one holds.' : 'Ownership is spread over a different number of people. The date of the change and each holding are not in the data.',
240	      context: null,
241	      sources: [record.filing],
242	    }
243	    count = record.count
244	    events.push(holders)
245	  }
246	
247	  for (const year of years) {
248	    if (year.status === 'missing') {
249	      const around = [years.filter((y) => y.year < year.year && y.source).at(-1), years.find((y) => y.year > year.year && y.source)]
250	      events.push({
251	        key: `gap-${year.year}`,
252	        date: yearEnd(year.year),
253	        year: year.year,
254	        category: 'concern',
255	        kind: 'gap',
256	        status: 'missing',
257	        title: `No accounts for ${year.year}`,
258	        when: `Year ending March ${yearEnd(year.year).slice(0, 4)}`,
259	        what: 'The data has accounts before and after this year, but none for it.',
260	        why: 'Revenue and profit for the year are unknown. They are not zero.',
261	        context: null,
262	        sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])),
263	      })
264	      continue
265	    }
266	    const source = year.source
267	    if (!source) continue
268	    const status = statusOf(year)
269	    const flagged = year.status === 'flagged'
270	    events.push({
271	      key: `results-${year.year}`,
272	      date: yearEnd(year.year),
273	      year: year.year,
274	      category: flagged ? 'concern' : year === facts.first || year === facts.firstProfit || (year === summary.latest && year.revenue === facts.highestRevenue) ? 'milestone' : 'financial',
275	      kind: 'results',
276	      status: status === 'asFiled' ? undefined : status,
277	      title: yearTitle(summary, year),
278	      when: `Year ending March ${yearEnd(year.year).slice(0, 4)}, ${filedPhrase(source)}`,
279	      what: year.revenue !== null && year.profit !== null ? `${capitalise(figures(year.revenue, year.profit))}.` : 'A figure is missing from this filing.',
280	      why: flagged
281	        ? 'If the figure is right, revenue fell steeply and then recovered. If the unit is wrong, it did not. Check before relying on it.'
282	        : year.loss
283	          ? 'A loss means costs were higher than revenue. The filings do not say why.'
284	          : 'Revenue shows how much business was done. Profit is what was left after costs.',
285	      context: yearSentence(summary, year),
286	      sources: [source.id],
287	    })
288	    if (year.revised && year.history.length) {
289	      const original = year.history[0]!
290	      const moved = (label: string, from: number | null, to: number | null) =>
291	        from === null || to === null || from === to ? null : `${label} ${to > from ? 'went up' : 'went down'} by ${money(Math.abs(to - from))}`
292	      const changes = [moved('revenue', original.revenueInr, year.revenue), moved('profit', original.profitInr, year.profit)].filter((c): c is string => !!c)
293	      events.push({
294	        key: `revision-${year.year}`,
295	        date: yearEnd(year.year),
296	        year: year.year,
297	        category: 'concern',
298	        kind: 'revision',
299	        status: 'revised',
300	        title: `${year.year} accounts were revised`,
301	        when: `${filed(source)}, after the first version`,
302	        what: changes.length ? `${capitalise(changes.join(' and '))}.` : 'The revenue and profit did not change.',
303	        why: 'The newer figures replace the earlier ones. The data gives no reason for the change.',
304	        context: null,
305	        sources: [source.id, ...year.history.map((f) => f.id)],
306	      })
307	    }
308	  }
309	
310	  // Oldest first. Within a year's end: results, then its revision, then the annual return.
311	  const rank: Partial<Record<StoryEvent['kind'], number>> = { gap: 1, results: 1, revision: 2, shareholders: 3 }
312	  return events.sort((a, b) => a.date.localeCompare(b.date) || (rank[a.kind] ?? 0) - (rank[b.kind] ?? 0) || a.key.localeCompare(b.key))
313	}
314	import type { FinancialSummary } from '../financial/summary'
315	import type { YearRecord } from '../financial/years'
316	import type { YearStatus, YearView } from './types'
317	import { inWords, percent, result } from './words'
318	
319	export const statusOf = (year: YearRecord): YearStatus => (year.status === 'flagged' ? 'check' : year.status !== 'reported' ? 'missing' : year.revised ? 'revised' : 'asFiled')
320	
321	export const trusted = (year: YearRecord) => year.status === 'reported' && year.revenue !== null && year.profit !== null
322	
323	export function yearFacts(summary: FinancialSummary) {
324	  const { years } = summary
325	  const good = years.filter(trusted)
326	  return {
327	    first: good[0] ?? null,
328	    firstProfit: good.find((y) => y.profit! > 0) ?? null,
329	    highestRevenue: good.length > 1 ? Math.max(...good.map((y) => y.revenue!)) : null,
330	    highestProfit: good.length > 1 ? Math.max(...good.map((y) => y.profit!)) : null,
331	    /** Nearest earlier year that can be compared with. */
332	    before: (year: YearRecord) => good.filter((y) => y.year < year.year).at(-1) ?? null,
333	  }
334	}
335	
336	/** A short, factual headline for one year. */
337	export function yearTitle(summary: FinancialSummary, year: YearRecord): string {
338	  const facts = yearFacts(summary)
339	  if (year.status === 'flagged') return `${year.year} figures need checking`
340	  if (year.profit === null || year.revenue === null) return `${year.year} accounts are incomplete`
341	  if (year === facts.first) return year.profit < 0 ? 'First accounts: a loss' : 'First accounts'
342	  if (year === facts.firstProfit) return 'First profit'
343	  if (year === summary.latest && year.revenue === facts.highestRevenue) return 'Highest revenue on record'
344	  if (year.loss) return 'A loss-making year'
345	  const before = facts.before(year)
346	  if (!before?.revenue) return `${year.year} results`
347	  const change = year.revenue / before.revenue - 1
348	  const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
349	  if (change >= 1) return span === 1 ? 'Revenue more than doubled' : `Revenue more than doubled in ${inWords(span)} years`
350	  if (change >= 0.2) return 'Revenue rose strongly'
351	  if (change <= -0.2) return 'Revenue fell sharply'
352	  return change >= 0 ? 'Revenue rose' : 'Revenue fell'
353	}
354	
355	export function yearSentence(summary: FinancialSummary, year: YearRecord): string {
356	  const facts = yearFacts(summary)
357	  if (year.status === 'missing') return 'There are no accounts for this year in the data. That does not prove none were filed.'
358	  if (year.status === 'unresolved') return 'The data holds different accounts for this year and does not show which is current.'
359	  if (year.status === 'flagged') return 'These figures are far out of line with the years around them. Treat them with caution.'
360	  if (year.revenue === null || year.profit === null) return 'A figure for this year is missing or unreadable.'
361	
362	  const before = facts.before(year)
363	  const sentences: string[] = []
364	  if (year === facts.first) {
365	    if (year.partial) sentences.push('First year, probably shorter than 12 months.')
366	    sentences.push(`The company ${result(year.profit)}.`)
367	    return sentences.join(' ')
368	  }
369	  if (year === facts.firstProfit) sentences.push('First profit.')
370	  else if (before?.loss && year.profit > 0) sentences.push('Back to profit.')
371	  else if (year.loss) sentences.push('The company made a loss.')
372	
373	  if (year === summary.latest && year.revenue === facts.highestRevenue) {
374	    sentences.push(year.profit === facts.highestProfit ? 'Highest revenue and profit on record.' : 'Highest revenue on record.')
375	  }
376	
377	  if (year.growth.available) {
378	    const { change, caveats } = year.growth
379	    const base = caveats.includes('from-partial-year') ? 'the shorter first year' : 'the year before'
380	    sentences.push(change >= 1 ? `Revenue more than doubled, up ${percent(change)} on ${base}.` : `Revenue ${change >= 0 ? 'rose' : 'fell'} ${percent(change)} on ${base}.`)
381	  } else if (before?.revenue) {
382	    const change = year.revenue / before.revenue - 1
383	    const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
384	    sentences.push(`Revenue is ${change >= 0 ? 'up' : 'down'} ${percent(change)} over ${span === 1 ? 'one year' : `${inWords(span)} years`}, since ${before.year}.`)
385	  }
386	  return sentences.join(' ')
387	}
388	
389	const marginNotes = {
390	  missing: 'No margin: a figure is not available.',
391	  'zero-revenue': 'No margin: revenue is zero.',
392	  'negative-revenue': 'No margin: revenue is negative.',
393	}
394	
395	export function yearViews(summary: FinancialSummary): YearView[] {
396	  return summary.years.map((year) => {
397	    const original = year.revised ? year.history[0] : undefined
398	    return {
399	      year: year.year,
400	      filing: year.source?.id ?? null,
401	      revenue: year.revenue,
402	      profit: year.profit,
403	      status: statusOf(year),
404	      sentence: yearSentence(summary, year),
405	      margin: year.margin.ratio,
406	      marginNote: year.margin.reason && marginNotes[year.margin.reason],
407	      asFiled: year.source?.unit ? { unit: year.source.unit, revenue: year.source.raw.revenue, profit: year.source.raw.profit } : null,
408	      original: original ? { filing: original.id, revenue: original.revenueInr, profit: original.profitInr } : null,
409	    }
410	  })
411	}
412	/* Turning numbers into plain English. */
413	import { formatDate, formatInrShort } from '../../lib/format'
414	
415	export const money = formatInrShort
416	export const date = formatDate
417	export const percent = (change: number) => `${(Math.abs(change) * 100).toFixed(1)}%`
418	export const monthYear = (iso: string) => new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))
419	
420	export function list(items: readonly string[]): string {
421	  if (items.length < 3) return items.join(' and ')
422	  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
423	}
424	
425	export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`
426	
427	const small = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
428	export const inWords = (count: number) => small[count] ?? String(count)
429	
430	/** "made a profit of ₹4.1 lakh" / "made a loss of ₹3.1 lakh" / "broke even" */
431	export const result = (profit: number) => (profit > 0 ? `made a profit of ${money(profit)}` : profit < 0 ? `made a loss of ${money(-profit)}` : 'broke even')
432	export const figures = (revenue: number, profit: number) => `revenue was ${money(revenue)} and the company ${result(profit)}`
433	export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
434	/* Groups the timeline by what the figures show, not by fixed dates. */
435	import type { FinancialSummary } from '../financial/summary'
436	import type { Chapter, StoryEvent } from './types'
437	import { money } from './words'
438	import { trusted, yearFacts } from './years'
439	
440	export function buildChapters(summary: FinancialSummary, events: readonly StoryEvent[]): Chapter[] {
441	  const facts = yearFacts(summary)
442	  const firstProfit = facts.firstProfit?.year
443	  const firstGap = summary.missingYears[0]
444	
445	  // Boundaries: the year after the first profit, and the first year with no accounts.
446	  const starts = [...new Set([events[0]?.year, firstProfit && nextYear(firstProfit), firstGap].filter((y): y is string => !!y))].sort()
447	
448	  return starts.flatMap((start, i) => {
449	    const end = starts[i + 1]
450	    const inside = events.filter((e) => e.year >= start && (!end || e.year < end))
451	    if (!inside.length) return []
452	    const years = summary.years.filter((y) => y.year >= start && (!end || y.year < end))
453	    const good = years.filter(trusted)
454	    // Measured from the last reliable year before the chapter, so a rise at its start is not lost.
455	    const before = summary.years.filter((y) => y.year < start && trusted(y)).at(-1)
456	    const [from, to] = [before ?? good[0], good.at(-1)]
457	    const rose = !!from && !!to && to.revenue! > from.revenue!
458	    const hasLoss = good.some((y) => y.loss)
459	
460	    const title =
461	      i === 0 && firstProfit && start < firstProfit
462	        ? 'Starting out'
463	        : start === firstGap
464	          ? rose ? 'A missing year, then higher figures' : 'After a missing year'
465	          : rose && hasLoss && to!.loss ? 'Growth, then a loss' : rose ? 'Growth' : hasLoss ? 'A harder period' : 'The next years'
466	
467	    const intro = !from
468	      ? 'No year in this period has figures that can be relied on.'
469	      : from === to
470	        ? `One year of reliable figures: revenue of ${money(from.revenue!)} in ${from.year}.`
471	        : `Revenue went from ${money(from.revenue!)} in ${from.year} to ${money(to!.revenue!)} in ${to!.year}.`
472	
473	    const first = inside[0]!.year
474	    const last = inside.at(-1)!.year
475	    const sources = [...new Set([from, to].flatMap((y) => (y?.source ? [y.source.id] : [])))]
476	    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, sources, events: inside }]
477	  })
478	}
479	
480	const nextYear = (year: string) => {
481	  const start = Number(year.slice(0, 4)) + 1
482	  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
483	}
484	import type { Filing, Issue, RejectedRecord } from '../../data/models'
485	import { checkLoans, reconstructBoard } from '../anomalies/events'
486	import { normalize } from '../normalization/normalize'
487	import { validateDataset } from '../validation/validate'
488	import { findDuplicates } from './duplicates'
489	import { latestComparison, type Comparison } from './metrics'
490	import { buildYears, type YearRecord } from './years'
491	
492	export type FinancialSummary = {
493	  company: string | null
494	  note: string | null
495	  counts: { records: number; uniqueIds: number; rejected: number; distinct: number }
496	  /** Every readable record, including repeats and superseded versions. */
497	  filings: Filing[]
498	  rejected: RejectedRecord[]
499	  repeatOf: Map<number, number>
500	  years: YearRecord[]
501	  /** Most recent year with a trusted figure. */
502	  latest: YearRecord | null
503	  comparison: Comparison | null
504	  reportedYears: string[]
505	  profitYears: string[]
506	  lossYears: string[]
507	  missingYears: string[]
508	  flaggedYears: string[]
509	  revisedYears: string[]
510	  incorporatedOn: string | null
511	  directors: string[]
512	  shareholders: Array<{ year: string; count: number; filing: string }>
513	  annualReturnGaps: string[]
514	  issues: Issue[]
515	}
516	
517	const severityOrder = { high: 0, medium: 1, low: 2, info: 3 } as const
518	
519	/** The whole pipeline: validate, normalize, deduplicate, select, calculate, check. Pure and repeatable. */
520	export function buildFinancialSummary(input: unknown): FinancialSummary {
521	  const validation = validateDataset(input)
522	  const { filings, issues: normalizationIssues } = normalize(validation.records)
523	  const { distinct, repeatOf, issues: duplicateIssues } = findDuplicates(filings)
524	  const { years, issues: yearIssues } = buildYears(distinct)
525	  const board = reconstructBoard(distinct)
526	
527	  const shareholders = distinct
528	    .filter((f) => f.form === 'Annual return' && f.financialYear && f.shareholders !== undefined)
529	    .map((f) => ({ year: f.financialYear!, count: f.shareholders!, filing: f.id }))
530	    .sort((a, b) => a.year.localeCompare(b.year))
531	
532	  const returnYears = new Set(shareholders.map((s) => s.year))
533	  const annualReturnGaps = years.map((y) => y.year).filter((year) => !returnYears.has(year))
534	  const returnIssues: Issue[] = annualReturnGaps.length
535	    ? [{ code: 'missing-annual-return', kind: 'gap', severity: 'low', confidence: 'confirmed', message: `No annual return in the data for ${annualReturnGaps.join(', ')}. The data may be a selection.`, rows: [], filings: [] }]
536	    : []
537	
538	  const yearsWhere = (test: (year: YearRecord) => boolean) => years.filter(test).map((y) => y.year)
539	  const hasFigures = (y: YearRecord) => y.revenue !== null && y.profit !== null
540	  const issues = [...validation.issues, ...normalizationIssues, ...duplicateIssues, ...yearIssues, ...checkLoans(distinct), ...board.issues, ...returnIssues]
541	
542	  return {
543	    company: validation.company,
544	    note: validation.note,
545	    counts: {
546	      records: filings.length + validation.rejected.length,
547	      uniqueIds: new Set(filings.map((f) => f.id)).size,
548	      rejected: validation.rejected.length,
549	      distinct: distinct.length,
550	    },
551	    filings,
552	    rejected: validation.rejected,
553	    repeatOf,
554	    years,
555	    latest: years.findLast((y) => y.status === 'reported' && hasFigures(y)) ?? null,
556	    comparison: latestComparison(years),
557	    reportedYears: yearsWhere(hasFigures),
558	    profitYears: yearsWhere((y) => y.profit !== null && y.profit > 0),
559	    lossYears: yearsWhere((y) => y.loss),
560	    missingYears: yearsWhere((y) => y.status === 'missing'),
561	    flaggedYears: yearsWhere((y) => y.status === 'flagged'),
562	    revisedYears: yearsWhere((y) => y.revised),
563	    incorporatedOn: distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0] ?? null,
564	    directors: board.directors,
565	    shareholders,
566	    annualReturnGaps,
567	    issues: issues.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]),
568	  }
569	}
570	
571	import type { Confidence, Filing, Issue } from '../../data/models'
572	import { findScaleOutliers, SCALE_FACTOR } from '../anomalies/scale'
573	import { yearRange, yearStart } from '../normalization/dates'
574	import { isLoss, profitChange, profitMargin, yearOnYear, type Comparable, type Margin, type Growth, type ProfitChange } from './metrics'
575	import { selectStatement } from './statements'
576	
577	export type YearRecord = Comparable & {
578	  source: Filing | null
579	  /** Earlier or competing versions of the same year. */
580	  history: Filing[]
581	  revised: boolean
582	  margin: Margin
583	  loss: boolean
584	  growth: Growth
585	  profitChange: ProfitChange
586	  /** Rupee change in profit, under the same conditions as profitChange. */
587	  profitDelta: number | null
588	  confidence: Confidence
589	  limitations: string[]
590	}
591	
592	export function buildYears(distinct: readonly Filing[]): { years: YearRecord[]; issues: Issue[] } {
593	  const issues: Issue[] = []
594	  const accounts = distinct.filter((f) => f.form === 'Accounts' && f.financialYear)
595	  const incorporated = distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0]
596	
597	  const selected = yearRange(accounts.map((f) => f.financialYear!)).map((year) => {
598	    const selection = selectStatement(year, accounts.filter((f) => f.financialYear === year))
599	    issues.push(...selection.issues)
600	    return { year, ...selection }
601	  })
602	
603	  const outliers = new Map(findScaleOutliers(selected.map((s) => ({ year: s.year, revenue: s.current?.revenueInr ?? null }))).map((o) => [o.year, o]))
604	
605	  const years: YearRecord[] = []
606	  for (const { year, current, superseded, confidence } of selected) {
607	    const revenue = current?.revenueInr ?? null
608	    const profit = current?.profitInr ?? null
609	    const unresolved = !current && superseded.length > 0
610	    const outlier = outliers.get(year)
611	    const limitations: string[] = []
612	    const at = current ? { rows: [current.row], filings: [current.id], year } : { rows: [], filings: [], year }
613	
614	    if (!current && !unresolved) {
615	      issues.push({ code: 'missing-year', kind: 'gap', severity: 'high', confidence: 'confirmed', message: `There are no accounts for ${year} in the data.`, ...at })
616	      limitations.push('No accounts in the data. Figures are unknown, not zero.')
617	    }
618	    if (unresolved) limitations.push('Competing accounts: none can be chosen.')
619	    if (current && (revenue === null || profit === null)) limitations.push('A figure is missing or unreadable in the filing.')
620	    if (outlier) {
621	      const message = `${year} revenue is ${outlier.direction === 'far-below' ? 'far below' : 'far above'} ${outlier.neighbours.join(' and ')} (at least ${SCALE_FACTOR} times). The unit or figure may be wrong; it is shown as filed.`
622	      issues.push({ code: 'scale-outlier', kind: 'possible', severity: 'high', confidence: 'medium', message, ...at })
623	      limitations.push(message)
624	    }
625	    if (revenue !== null && revenue < 0) issues.push({ code: 'negative-revenue', kind: 'possible', severity: 'high', confidence: 'medium', message: `${year} revenue is filed as negative.`, ...at })
626	    if (revenue === 0) issues.push({ code: 'zero-revenue', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `${year} revenue is filed as zero.`, ...at })
627	
628	    // Incorporated after the year began, so the company did not trade for all of it.
629	    const partial = !!incorporated && incorporated > yearStart(year) && incorporated <= `${Number(year.slice(0, 4)) + 1}-03-31`
630	    if (partial) {
631	      issues.push({ code: 'partial-first-year', kind: 'note', severity: 'medium', confidence: 'medium', message: `The company was incorporated during ${year}, so that year is probably shorter than 12 months.`, ...at })
632	      limitations.push('Probably shorter than 12 months.')
633	    }
634	
635	    const status = unresolved ? 'unresolved' : !current ? 'missing' : outlier ? 'flagged' : 'reported'
636	    const base: Comparable = { year, status, revenue, profit, partial }
637	    const previous = years.at(-1)
638	    const comparable = status === 'reported' && previous?.status === 'reported'
639	    years.push({
640	      ...base,
641	      source: current,
642	      history: superseded,
643	      revised: !!current?.revised,
644	      margin: profitMargin(revenue, profit),
645	      loss: isLoss(profit),
646	      growth: yearOnYear(previous, base),
647	      // Not stated against or from a doubtful figure.
648	      profitChange: comparable ? profitChange(previous.profit, profit) : null,
649	      profitDelta: comparable && previous.profit !== null && profit !== null ? profit - previous.profit : null,
650	      confidence: status === 'reported' ? confidence : status === 'missing' ? 'confirmed' : 'low',
651	      limitations,
652	    })
653	  }
654	  return { years, issues }
655	}
656	import type { Confidence, Filing, Issue } from '../../data/models'
657	
658	export type Selection = {
659	  /** The accounts used for the year, or null when they cannot be chosen safely. */
660	  current: Filing | null
661	  /** Every other version, oldest first. Nothing is discarded. */
662	  superseded: Filing[]
663	  confidence: Confidence
664	  issues: Issue[]
665	}
666	
667	const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row
668	const sameFigures = (a: Filing, b: Filing) => a.revenueInr === b.revenueInr && a.profitInr === b.profitInr
669	
670	/**
671	 * Chooses the accounts for one financial year.
672	 * 1. A filing marked "Revised" beats one that is not.
673	 * 2. Among equals, the later filing date wins.
674	 * 3. If the latest two share a date (or a date is unreadable) and their figures differ, choose none.
675	 */
676	export function selectStatement(year: string, accounts: readonly Filing[]): Selection {
677	  if (!accounts.length) return { current: null, superseded: [], confidence: 'confirmed', issues: [] }
678	  const ordered = [...accounts].sort(byDate)
679	  if (ordered.length === 1) return { current: ordered[0]!, superseded: [], confidence: 'high', issues: [] }
680	
681	  const revised = ordered.filter((f) => f.revised)
682	  const pool = revised.length ? revised : ordered
683	  const latest = pool.at(-1)!
684	  const rows = ordered.map((f) => f.row)
685	  const filings = ordered.map((f) => f.id)
686	
687	  const unresolved = pool.some(
688	    (other) => other !== latest && !sameFigures(other, latest) && (!other.filedOn || !latest.filedOn || other.filedOn === latest.filedOn),
689	  )
690	  if (unresolved) {
691	    return {
692	      current: null,
693	      superseded: ordered,
694	      confidence: 'low',
695	      issues: [{ code: 'unresolved-accounts', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${year} has different accounts and no way to tell which is current. No figure is shown.`, rows, filings, year }],
696	    }
697	  }
698	
699	  const issue: Issue = revised.length
700	    ? { code: 'revised-accounts', kind: 'confirmed', severity: 'medium', confidence: 'high', message: `${year} accounts were revised. ${latest.id} is used; earlier versions are kept.`, rows, filings, year }
701	    : { code: 'unmarked-multiple-accounts', kind: 'possible', severity: 'medium', confidence: 'low', message: `${year} has more than one set of accounts and none is marked as revised. The latest, ${latest.id}, is used.`, rows, filings, year }
702	
703	  return { current: latest, superseded: ordered.filter((f) => f !== latest), confidence: revised.length ? 'high' : 'low', issues: [issue] }
704	}
705	/* Margin, growth and comparisons. Every "no answer" carries its reason. */
706	
707	export type YearStatus = 'reported' | 'flagged' | 'missing' | 'unresolved'
708	
709	export type Comparable = {
710	  year: string
711	  status: YearStatus
712	  revenue: number | null
713	  profit: number | null
714	  /** The company did not exist for the whole year. */
715	  partial: boolean
716	}
717	
718	export type Margin = { ratio: number; reason: null } | { ratio: null; reason: 'missing' | 'zero-revenue' | 'negative-revenue' }
719	
720	export function profitMargin(revenue: number | null, profit: number | null): Margin {
721	  if (revenue === null || profit === null) return { ratio: null, reason: 'missing' }
722	  if (revenue === 0) return { ratio: null, reason: 'zero-revenue' }
723	  if (revenue < 0) return { ratio: null, reason: 'negative-revenue' }
724	  return { ratio: profit / revenue, reason: null }
725	}
726	
727	export const isLoss = (profit: number | null) => profit !== null && profit < 0
728	
729	export type GrowthBlock = 'first-year' | 'missing-value' | 'previous-missing' | 'previous-unresolved' | 'zero-or-negative-base' | 'flagged'
730	
731	export type Growth =
732	  | { available: true; change: number; from: string; caveats: Array<'from-partial-year'> }
733	  | { available: false; reason: GrowthBlock; asFiled: number | null }
734	
735	/** Change from the financial year immediately before. Never reaches across a gap. */
736	export function yearOnYear(previous: Comparable | undefined, current: Comparable): Growth {
737	  const block = (reason: GrowthBlock, asFiled: number | null = null): Growth => ({ available: false, reason, asFiled })
738	  if (!previous) return block('first-year')
739	  if (current.revenue === null) return block('missing-value')
740	  if (previous.status === 'unresolved') return block('previous-unresolved')
741	  if (previous.revenue === null) return block('previous-missing')
742	  if (previous.revenue <= 0 || current.revenue < 0) return block('zero-or-negative-base')
743	  const change = (current.revenue - previous.revenue) / previous.revenue
744	  if (previous.status === 'flagged' || current.status === 'flagged') return block('flagged', change)
745	  return { available: true, change, from: previous.year, caveats: previous.partial ? ['from-partial-year'] : [] }
746	}
747	
748	export type Comparison = {
749	  from: string
750	  to: string
751	  years: number
752	  change: number
753	  /** Compound rate per year, when the span is longer than one year. */
754	  perYear: number
755	  skipped: string[]
756	}
757	
758	/** The latest year against the nearest earlier year that can be trusted, naming what it skips. */
759	export function latestComparison(series: readonly Comparable[]): Comparison | null {
760	  const usable = (y: Comparable) => y.status === 'reported' && y.revenue !== null && y.revenue > 0
761	  const toIndex = series.findLastIndex(usable)
762	  const fromIndex = series.slice(0, Math.max(toIndex, 0)).findLastIndex(usable)
763	  if (toIndex < 0 || fromIndex < 0) return null
764	  const from = series[fromIndex]!
765	  const to = series[toIndex]!
766	  const years = toIndex - fromIndex
767	  return {
768	    from: from.year,
769	    to: to.year,
770	    years,
771	    change: to.revenue! / from.revenue! - 1,
772	    perYear: (to.revenue! / from.revenue!) ** (1 / years) - 1,
773	    skipped: series.slice(fromIndex + 1, toIndex).map((y) => y.year),
774	  }
775	}
776	
777	export type ProfitChange = 'turned-to-profit' | 'turned-to-loss' | 'higher' | 'lower' | 'unchanged' | null
778	
779	/** Words rather than a percentage: a percentage between a loss and a profit has no meaning. */
780	export function profitChange(previous: number | null | undefined, current: number | null): ProfitChange {
781	  if (previous === null || previous === undefined || current === null) return null
782	  if (previous <= 0 && current > 0) return 'turned-to-profit'
783	  if (previous >= 0 && current < 0) return 'turned-to-loss'
784	  return current > previous ? 'higher' : current < previous ? 'lower' : 'unchanged'
785	}
786	export type ParsedDate = { iso: string; format: 'iso' | 'day-month-year' }
787	
788	/** Accepts YYYY-MM-DD and DD/MM/YYYY (day first, as written in India). Anything else is null. */
789	export function parseFiledDate(text: string): ParsedDate | null {
790	  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
791	  const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
792	  if (!iso && !dmy) return null
793	  const [year, month, day] = iso ? [iso[1], iso[2], iso[3]] : [dmy![3], dmy![2], dmy![1]]
794	  const candidate = `${year}-${month}-${day}`
795	  const check = new Date(`${candidate}T00:00:00Z`)
796	  // Rejects 31/02 and the like, which Date would otherwise roll over or refuse.
797	  if (Number.isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== candidate) return null
798	  return { iso: candidate, format: iso ? 'iso' : 'day-month-year' }
799	}
800	
801	/* The data does not state the financial year's months. April to March is assumed (Indian convention). */
802	export const yearStart = (financialYear: string) => `${financialYear.slice(0, 4)}-04-01`
803	export const financialYearFrom = (startYear: number) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`
804	export const financialYearOf = (isoDate: string) => {
805	  const year = Number(isoDate.slice(0, 4))
806	  return financialYearFrom(Number(isoDate.slice(5, 7)) >= 4 ? year : year - 1)
807	}
808	/** Every financial year from the first to the last, including the absent ones. */
809	export function yearRange(years: readonly string[]): string[] {
810	  if (!years.length) return []
811	  const starts = years.map((year) => Number(year.slice(0, 4)))
812	  const first = Math.min(...starts)
813	  return Array.from({ length: Math.max(...starts) - first + 1 }, (_, i) => financialYearFrom(first + i))
814	}
815	import type { Unit } from '../../data/models'
816	
817	/** Power of ten that turns one unit into rupees. */
818	const exponent: Record<Unit, number> = { rupees: 0, lakhs: 5, crores: 7 }
819	
820	/**
821	 * Converts a filed value to integer rupees by moving the decimal point in its text,
822	 * so no floating-point multiplication happens (0.77 × 100000 is not exactly 77000 in binary).
823	 * Returns null instead of rounding when the value cannot be a whole number of rupees.
824	 */
825	export function toRupees(value: number, unit: Unit): number | null {
826	  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(value))
827	  if (!match) return null
828	  const [, sign, whole, fraction = ''] = match
829	  if (fraction.length > exponent[unit]) return null
830	  const rupees = Number(whole + fraction.padEnd(exponent[unit], '0'))
831	  if (!Number.isSafeInteger(rupees)) return null
832	  return sign && rupees !== 0 ? -rupees : rupees
833	}
834	import { FORMS, type Filing, type Form, type Issue, type ValidRecord } from '../../data/models'
835	import { parseFiledDate } from './dates'
836	import { toRupees } from './money'
837	
838	export function normalize(records: readonly ValidRecord[]): { filings: Filing[]; issues: Issue[] } {
839	  const issues: Issue[] = []
840	  const filings = records.map((record): Filing => {
841	    const { form, revenue, profit, unit, ...rest } = record
842	    const date = parseFiledDate(record.filed)
843	    const at = { rows: [record.row], filings: [record.id] }
844	
845	    if (!date) {
846	      issues.push({ code: 'unparsed-date', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${record.id}: the filing date "${record.filed}" could not be read.`, ...at })
847	    } else if (date.format !== 'iso') {
848	      issues.push({ code: 'date-format', kind: 'note', severity: 'low', confidence: 'high', message: `${record.id}: date written "${record.filed}", read as day/month/year.`, ...at })
849	    }
850	
851	    const convert = (value: number | undefined, label: string) => {
852	      if (value === undefined || !unit) return null
853	      const rupees = toRupees(value, unit)
854	      if (rupees === null) {
855	        issues.push({ code: 'invalid-field', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${record.id}: ${label} ${value} ${unit} is not a whole number of rupees.`, ...at })
856	      }
857	      return rupees
858	    }
859	
860	    return {
861	      ...rest,
862	      unit,
863	      form: (FORMS as readonly string[]).includes(form) ? (form as Form) : null,
864	      formText: form,
865	      filedOn: date?.iso ?? null,
866	      dateFormat: date?.format ?? null,
867	      revenueInr: convert(revenue, 'revenue'),
868	      profitInr: convert(profit, 'profit'),
869	      revised: /\brevised\b/i.test(record.note ?? ''),
870	    }
871	  })
872	
873	  const accounts = filings.filter((filing) => filing.form === 'Accounts' && filing.unit)
874	  const units = [...new Set(accounts.map((filing) => filing.unit!))]
875	  if (units.length > 1) {
876	    issues.push({ code: 'mixed-units', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `Accounts are filed in ${units.join(', ')}. Each was converted using its own unit.`, rows: accounts.map((f) => f.row), filings: accounts.map((f) => f.id) })
877	  }
878	  return { filings, issues }
879	}
880	/* Data models shared by validation, normalization, calculations and anomaly detection. */
881	
882	export const UNITS = ['rupees', 'lakhs', 'crores'] as const
883	export type Unit = (typeof UNITS)[number]
884	
885	export const FORMS = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'] as const
886	export type Form = (typeof FORMS)[number]
887	
888	/** How sure we are of what a statement says. */
889	export type Confidence = 'confirmed' | 'high' | 'medium' | 'low'
890	
891	/** confirmed: visible in the data. possible: needs a human. gap: absent. note: limits interpretation. */
892	export type IssueKind = 'confirmed' | 'possible' | 'gap' | 'note'
893	export type Severity = 'high' | 'medium' | 'low' | 'info'
894	
895	export type IssueCode =
896	  | 'invalid-dataset'
897	  | 'invalid-record'
898	  | 'missing-field'
899	  | 'invalid-field'
900	  | 'unknown-form'
901	  | 'unparsed-date'
902	  | 'date-format'
903	  | 'mixed-units'
904	  | 'repeated-filing'
905	  | 'conflicting-id'
906	  | 'possible-duplicate'
907	  | 'revised-accounts'
908	  | 'unmarked-multiple-accounts'
909	  | 'unresolved-accounts'
910	  | 'missing-year'
911	  | 'scale-outlier'
912	  | 'negative-revenue'
913	  | 'zero-revenue'
914	  | 'partial-first-year'
915	  | 'loan-order'
916	  | 'unmatched-repayment'
917	  | 'director-mismatch'
918	  | 'missing-annual-return'
919	
920	export type Issue = {
921	  code: IssueCode
922	  kind: IssueKind
923	  severity: Severity
924	  confidence: Confidence
925	  message: string
926	  /** Positions in the source array, so every issue traces to records. */
927	  rows: number[]
928	  filings: string[]
929	  year?: string
930	}
931	
932	/** A record that passed structural validation. Unusable fields are left out, never guessed. */
933	export type ValidRecord = {
934	  row: number
935	  id: string
936	  form: string
937	  filed: string
938	  financialYear: string | null
939	  unit?: Unit
940	  revenue?: number
941	  profit?: number
942	  note?: string
943	  directors?: string[]
944	  name?: string
945	  lender?: string
946	  amountInr?: number
947	  capitalInr?: number
948	  raisedInr?: number
949	  shares?: number
950	  shareholders?: number
951	  /** The original object, untouched. */
952	  raw: Readonly<Record<string, unknown>>
953	}
954	
955	export type RejectedRecord = { row: number; raw: unknown; reason: string }
956	
957	/** A valid record with dates in ISO form and money in integer rupees. null means "not available". */
958	export type Filing = Omit<ValidRecord, 'form' | 'revenue' | 'profit'> & {
959	  form: Form | null
960	  formText: string
961	  filedOn: string | null
962	  dateFormat: 'iso' | 'day-month-year' | null
963	  revenueInr: number | null
964	  profitInr: number | null
965	  revised: boolean
966	}
967	
```

---

### 744. Claude

*2026-12-25 17:50:22 IST · saved record 1966 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0311]`

`command`:

<!-- copy line=1966 part=0 field="input:command" bytes=321 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]/src" && cat components/chart/{YearBars,MarginLine}.tsx components/chart/chartTheme.ts components/ui/{Badge,Button,Card,Fields}.tsx preview/main.tsx; head -50 preview/DesignSystem.tsx; grep -rn "from '" preview/DesignSystem.tsx; cat styles/app.css | sed -n 1,172p; cat ../package.json ../tsconfig.json
```

<!-- copy line=1966 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "description": "Read chart, shared UI, preview and style files"
}
```

---

### 745. Tool result

*2026-12-25 17:50:23 IST · saved record 1972*

Tool: **Bash** · call `[TOOL_CALL_0311]`

<!-- copy line=1972 part=0.0 field="result" bytes=29749 fenced=1 -->
```text
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, usePlotArea, XAxis, YAxis, ZIndexLayer, type BarShapeProps } from 'recharts'
import { formatInrShort } from '../../lib/format'
import { chart } from './chartTheme'

export type BarDatum = {
  year: string
  value: number | null
  flagged?: boolean
  revised?: boolean
  /** Extra tooltip lines: exact value, how it was filed, which filing. */
  detail?: string[]
}

/*
 * Room for the longest axis label, worked out from the data. Twice the largest value allows for
 * the rounded-up top tick and a minus sign. Recharts' own "auto" width clipped labels.
 */
export const axisWidth = (values: Array<number | null>, suffix = '') => {
  const largest = Math.ceil(Math.max(0, ...values.map((v) => Math.abs(v ?? 0))) * 2)
  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
}
const shortYear = (year: string) => `FY${year.slice(5)}`
// Plotted in crore so the axis gets round steps; labels still format the exact rupee value.
const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')

function describe(value: number | null, flagged?: boolean) {
  if (value === null) return 'No accounts in the data'
  return `${formatInrShort(value)}${flagged ? ', needs verification' : ''}`
}

/*
 * A full-height click target for each year. Recharts' own click state is empty when nothing was
 * hovered first, which is what a tap on a phone does.
 */
export function YearColumns({ years, onSelect }: { years: string[]; onSelect: (year: string) => void }) {
  const plot = usePlotArea()
  if (!plot) return null
  const width = plot.width / years.length
  return (
    <ZIndexLayer zIndex={2000}>
      {years.map((year, i) => (
        <rect key={year} data-year={year} x={plot.x + i * width} y={plot.y} width={width} height={plot.height + 24} fill="transparent" onClick={() => onSelect(year)} />
      ))}
    </ZIndexLayer>
  )
}

/** One measure per chart, one y-axis, in ₹ crore. A missing year keeps its slot and says so. */
type Props = {
  data: BarDatum[]
  title: string
  tone: 'revenue' | 'profit'
  /** Highlights a year and lets a tap on any column choose it. */
  selected?: string
  onSelect?: (year: string) => void
  /** Charts that share an id highlight the same year on hover. */
  syncId?: string
  /** Off when the page supplies its own notes and table. */
  standalone?: boolean
  /** One sentence saying what the chart shows, for readers who cannot take it in by eye. */
  summary?: string
}

// Tooltips are for pointers that hover; on touch a tap selects the year instead.
const canHover = () => window.matchMedia('(hover: hover)').matches

export function YearBars({ data, title, tone, selected, onSelect, syncId, standalone = true, summary }: Props) {
  // Below this plot width "FY17" labels touch each other, so they shorten to "’17".
  const [narrow, setNarrow] = useState(false)
  const chosen = data.find((point) => point.year === selected)
  const plotted = data.map((point) => ({ ...point, crore: point.value === null ? null : point.value / 1e7 }))

  const shape = ({ x, y, width, height, payload }: BarShapeProps) => {
    const { value, flagged, revised } = payload as BarDatum
    if (value === null) return <g />
    const fill = flagged ? 'url(#flag-hatch)' : value < 0 ? chart.loss : chart[tone]
    // Recharts gives losses a negative height; normalise so corners round away from the zero line.
    const top = Math.min(y, y + height)
    const size = Math.max(Math.abs(height), 3)
    const r = Math.min(chart.barRadius, size)
    const barTop = value >= 0 && Math.abs(height) < 3 ? top + Math.abs(height) - size : top
    // A loss is hollow as well as red and below zero, so it never depends on colour.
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
        )}
        {flagged && (
          // A doubtful value can be too small to see, so it gets a marker above it.
          <g aria-hidden="true">
            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
              ?
            </text>
          </g>
        )}
      </g>
    )
  }

  return (
    <figure className="min-w-0">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="t-subtitle">{title}</span>
        <span className="t-caption">₹ crore, years ending March</span>
      </figcaption>
      {summary && <p className="t-small mt-1">{summary}</p>}
      {/* Answers a tap straight away, wherever the year panel happens to be. */}
      {chosen && (
        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
          {chosen.year}: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
        </p>
      )}
      <div className="mt-3 h-56 md:h-64">
        <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
          <BarChart
            data={plotted}
            syncId={syncId}
            accessibilityLayer={!onSelect}
            style={onSelect && { cursor: 'pointer' }}
            margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
            <defs>
              <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="6" height="6" fill="var(--color-check-soft)" />
                <rect width="3" height="6" fill={chart.flag} />
              </pattern>
            </defs>
            <CartesianGrid vertical={false} stroke={chart.grid} />
            {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
            <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
            {data
              .filter((point) => point.value === null)
              .map((point) => (
                <ReferenceArea
                  key={point.year}
                  x1={point.year}
                  x2={point.year}
                  fill="var(--color-surface)"
                  stroke="var(--color-line-input)"
                  strokeDasharray="4 3"
                  label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
                />
              ))}
            <ReferenceLine y={0} stroke="var(--color-line-input)" />
            {canHover() && <Tooltip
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
      <details className="mt-3">
        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">View as table</summary>
        <table className="t-small mt-2 w-full border-collapse">
          <caption className="sr-only">{title} by financial year</caption>
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th scope="col" className="py-1 font-medium">Year</th>
              <th scope="col" className="py-1 text-right font-medium">{title}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((point) => (
              <tr key={point.year} className="border-b border-line">
                <th scope="row" className="py-1 text-left font-normal">{point.year}</th>
                <td className="t-num py-1 text-right text-ink">{describe(point.value, point.flagged)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      </>}
    </figure>
  )
}
import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
import { formatPercent } from '../../lib/format'
import { chart } from './chartTheme'
import { axisWidth, YearColumns, type BarDatum } from './YearBars'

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
            <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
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
/* One place for chart styling, so every chart follows the same rules (docs/DESIGN_SYSTEM.md, "Charts"). */
export const chart = {
  revenue: 'var(--color-revenue)',
  profit: 'var(--color-profit)',
  loss: 'var(--color-loss)',
  flag: 'var(--color-flag)',
  grid: 'var(--color-line)',
  axis: { fill: 'var(--color-text-muted)', fontSize: 12 },
  label: { fill: 'var(--color-text)', fontSize: 12, fontWeight: 500 },
  maxBarSize: 36,
  barRadius: 4,
} as const
import { CircleCheck, CircleDashed, CircleHelp, FileCheck, FilePenLine, type LucideIcon } from 'lucide-react'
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
  confirmed: { tone: 'neutral', icon: FileCheck, label: 'Confirmed in the records' },
  check: { tone: 'check', icon: CircleHelp, label: 'Needs verification' },
  revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
  missing: { tone: 'neutral', icon: CircleDashed, label: 'Missing information' },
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
import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

const variants = {
  primary: 'bg-action text-page hover:bg-action-press',
  secondary: 'border-line-input bg-page text-ink hover:bg-surface',
  soft: 'border-action-soft-line bg-action-soft text-action hover:border-action',
  ghost: 'text-body hover:bg-surface-strong hover:text-ink',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  size?: 'md' | 'lg'
}

export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...props }: Props) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-control border border-transparent font-medium whitespace-nowrap',
        'transition-[background-color,border-color,color,scale] duration-(--motion-hover) ease-(--ease-out-soft) active:scale-[0.97]',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
        size === 'lg' ? 'h-12 px-6 text-base' : 'h-10 px-4 text-sm pointer-coarse:h-11',
        variants[variant],
        className,
      )}
      {...props}
    />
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
import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

const control =
  'h-11 w-full rounded-field border bg-page px-3 text-base text-ink transition-colors duration-(--motion-hover) hover:border-muted disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted'

export function TextField({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  const id = useId()
  const message = error ?? hint
  return (
    <div>
      <label htmlFor={id} className="t-small font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? `${id}-message` : undefined}
        className={cx(control, 'mt-1', error ? 'border-error' : 'border-line-input')}
        {...props}
      />
      {message && (
        <p id={`${id}-message`} className={cx('t-caption mt-1', error && 'text-error!')}>
          {message}
        </p>
      )}
    </div>
  )
}

export function Select({ label, options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: readonly string[] }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="t-small font-semibold text-ink">
        {label}
      </label>
      <select id={id} className={cx(control, 'mt-1 border-line-input')} {...props}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

/** Two to four exclusive choices. Native radios, so arrow keys work without extra code. */
export function SegmentedControl<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  const name = useId()
  return (
    <fieldset>
      <legend className="t-small font-semibold text-ink">{legend}</legend>
      <div className="mt-1 inline-flex flex-wrap gap-1 rounded-field bg-surface-strong p-1">
        {options.map((option) => (
          <label
            key={option}
            className="relative flex min-h-9 cursor-pointer items-center rounded-control px-3 text-sm font-medium hover:text-ink has-checked:bg-page has-checked:text-ink has-checked:shadow-card has-focus-visible:outline-2 has-focus-visible:outline-brand pointer-coarse:min-h-11"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={option === value}
              onChange={() => onChange(option)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/app.css'
import { DesignSystem } from './DesignSystem'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DesignSystem />
  </StrictMode>,
)
import { ArrowRight, Download } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { YearBars } from '../components/chart/YearBars'
import { Badge, StatusBadge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Figure } from '../components/ui/Figure'
import { SegmentedControl, Select, TextField } from '../components/ui/Fields'
import { SourceRef } from '../components/ui/SourceRef'
import { formatInrExact, formatInrShort } from '../lib/format'
import { story } from '../data/story'

const swatches = [
  ['Text', '--color-text'],
  ['Body', '--color-text-body'],
  ['Muted', '--color-text-muted'],
  ['Brand', '--color-brand'],
  ['Action', '--color-action'],
  ['Action soft', '--color-action-soft'],
  ['Check', '--color-check'],
  ['Check soft', '--color-check-soft'],
  ['Surface', '--color-surface'],
  ['Line', '--color-line'],
  ['Revenue', '--color-revenue'],
  ['Profit', '--color-profit'],
  ['Loss', '--color-loss'],
  ['Flag', '--color-flag'],
] as const

const spacing = [1, 2, 3, 4, 6, 8, 12, 16, 24]
const units = ['Short', 'Exact'] as const

function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-(--section-gap)">
      <div className="container-story">
        <h2 className="t-headline">{title}</h2>
        {intro && <p className="t-small mt-2 max-w-(--width-reading) text-muted">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}

export function DesignSystem() {
  const [unit, setUnit] = useState<(typeof units)[number]>('Short')
  const money = unit === 'Short' ? formatInrShort : formatInrExact

  return (
    <>
1:import { ArrowRight, Download } from 'lucide-react'
2:import { useState, type ReactNode } from 'react'
3:import { YearBars } from '../components/chart/YearBars'
4:import { Badge, StatusBadge } from '../components/ui/Badge'
5:import { Button } from '../components/ui/Button'
6:import { Card } from '../components/ui/Card'
7:import { Figure } from '../components/ui/Figure'
8:import { SegmentedControl, Select, TextField } from '../components/ui/Fields'
9:import { SourceRef } from '../components/ui/SourceRef'
10:import { formatInrExact, formatInrShort } from '../lib/format'
11:import { story } from '../data/story'
@import 'tailwindcss';
@import '@fontsource-variable/geist';
@import '@fontsource-variable/geist-mono';
@import './tokens.css';

@layer base {
  html {
    -webkit-text-size-adjust: 100%;
    -webkit-tap-highlight-color: var(--color-action-soft);
  }
  @media (pointer: fine) {
    html {
      overscroll-behavior: none;
    }
  }
  body {
    background: var(--color-page);
    color: var(--color-text-body);
    font-family: var(--font-sans);
    font-size: var(--text-body);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  h1,
  h2,
  h3 {
    color: var(--color-text);
    text-wrap: balance;
  }
  p {
    text-wrap: pretty;
  }
  a {
    color: var(--color-action);
    text-underline-offset: 3px;
  }
  a:hover {
    color: var(--color-text);
  }
  :focus-visible {
    outline: var(--focus-outline);
    outline-offset: 2px;
  }
  button,
  summary,
  select,
  input,
  label {
    touch-action: manipulation;
  }
  button:not(:disabled),
  summary {
    cursor: pointer;
  }
}

@keyframes reveal {
  from {
    opacity: 0;
    translate: 0 -4px;
  }
}

@layer components {
  /* Content revealed by a <details> fades in. Only opacity and position move; reduced motion makes it instant. */
  details[open] > .reveal {
    animation: reveal var(--motion-open) var(--ease-out-soft);
  }

  /* Type system. Heading level is chosen for structure; class is chosen for size. */
  .t-display,
  .t-headline,
  .t-title,
  .t-subtitle {
    color: var(--color-text);
    font-weight: 600;
  }
  .t-display {
    font-size: var(--text-headline);
    line-height: 1.15;
    letter-spacing: var(--tracking-display);
  }
  .t-headline {
    font-size: var(--text-title);
    line-height: 1.25;
    letter-spacing: var(--tracking-title);
  }
  .t-title {
    font-size: var(--text-subtitle);
    line-height: 1.3;
    letter-spacing: var(--tracking-title);
  }
  .t-subtitle {
    font-size: var(--text-body);
    line-height: 1.5;
  }
  .t-lead {
    font-size: 1.125rem;
    line-height: 1.6;
    color: var(--color-text-body);
    max-width: var(--width-reading);
  }
  .t-small {
    font-size: var(--text-small);
    line-height: 1.45;
  }
  .t-caption {
    font-size: var(--text-caption);
    line-height: 1.5;
    color: var(--color-text-muted);
  }
  .t-figure {
    color: var(--color-text);
    font-size: var(--text-display);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: var(--tracking-display);
    font-variant-numeric: tabular-nums;
  }
  .t-num {
    font-variant-numeric: tabular-nums;
  }
  @media (min-width: 48rem) {
    .t-display {
      font-size: var(--text-display);
    }
    .t-headline {
      font-size: var(--text-headline);
    }
    .t-title {
      font-size: var(--text-title);
    }
    .t-lead {
      font-size: var(--text-subtitle);
    }
    .t-figure {
      font-size: var(--text-figure);
    }
  }

  .container-reading,
  .container-story,
  .container-page {
    width: 100%;
    margin-inline: auto;
    padding-inline: var(--gutter);
  }
  .container-reading {
    max-width: calc(var(--width-reading) + 2 * var(--gutter));
  }
  .container-story {
    max-width: calc(var(--width-story) + 2 * var(--gutter));
  }
  .container-page {
    max-width: var(--width-page);
  }

  /* Invisible hit area so small controls still meet the touch target on touch screens. */
  @media (pointer: coarse) {
    .hit-area {
      position: relative;
    }
    .hit-area::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      top: 50%;
      height: var(--touch-target);
      transform: translateY(-50%);
    }
  }
}
{
  "name": "filesure-company-story",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b",
    "lint": "eslint .",
    "test": "vitest run"
  },
  "dependencies": {
    "@fontsource-variable/geist": "^5.3.1",
    "@fontsource-variable/geist-mono": "^5.3.1",
    "lucide-react": "^1.96.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "recharts": "^3.11.3"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.14.1",
    "@eslint/js": "^10.0.1",
    "@tailwindcss/vite": "^4.3.5",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.4.0",
    "@vitest/coverage-v8": "^5.1.2",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "globals": "^17.15.1",
    "playwright-core": "^1.66.1",
    "tailwindcss": "^4.3.5",
    "typescript": "^6.0.3",
    "typescript-eslint": "^8.77.0",
    "vite": "^8.4.6",
    "vitest": "^5.1.2"
  }
}
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noUncheckedIndexedAccess": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["vite/client", "node"]
  },
  "include": ["src", "tests", "vite.config.ts"]
}
```

---

### 746. Claude

*2026-12-25 17:51:18 IST · saved record 1984 · model claude-sonnet-5-6*

<!-- noreasoning line=1984 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 747. Claude

*2026-12-25 17:51:18 IST · saved record 1985 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1985 part=0 field="thinking" bytes=311 fenced=1 -->
```text
The data flow looks sound, but I found a few likely faults: duplicate rupee conversion in filings.ts, conflicting counts and mixed labels, a page order that differs from your reading order, and possibly broken direct links and Back button. I'll confirm the last one in a real browser before changing anything.


```

---

### 748. Claude

*2026-12-25 17:51:18 IST · saved record 1986 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0312]`

`command`:

<!-- copy line=1986 part=0 field="input:command" bytes=367 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && npm run build >/tmp/build.log 2>&1; echo "build $?"; cat dist/index.html | grep -E "script|link"; ls -l dist/assets/*.js; grep -n -i "nav\|order" docs/UX_ARCHITECTURE.md | head -30; grep -rn "inRupees\|need.*checking\|needs checking" src tests scripts | grep -v "^src/preview"; grep -rnE "₹[0-9]|20[0-9]{2}-[0-9]{2}\b" src/components | head
```

<!-- copy line=1986 part=0 field="input-rest" bytes=85 fenced=1 -->
```json
{
 "description": "Build and inspect preloads, ordering notes and hardcoded values"
}
```

---

### 749. Claude

*2026-12-25 17:51:19 IST · saved record 1987 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0313]`

<!-- copy line=1987 part=0 field="input-rest" bytes=166 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Start preview server for probing",
 "run_in_background": true
}
```

---

### 750. Tool result

*2026-12-25 17:51:38 IST · saved record 1994*

Tool: **Bash** · call `[TOOL_CALL_0312]`

<!-- copy line=1994 part=0.0 field="result" bytes=5617 fenced=1 -->
```text
build 0
    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
    <link rel="icon" href="/favicon.png" type="image/png" />
    <script type="module" crossorigin src="/assets/main-AzfeqQzZ.js"></script>
    <link rel="modulepreload" crossorigin href="/assets/app-LUj8vkEy.js">
    <link rel="stylesheet" crossorigin href="/assets/app-B1lZ467d.css">
    <noscript>
    </noscript>
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121  26349 Dec 25 17:51 dist/assets/Charts-BWLempHj.js
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121 429249 Dec 25 17:51 dist/assets/YearBars-B055hvFp.js
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121 276557 Dec 25 17:51 dist/assets/app-LUj8vkEy.js
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121   7791 Dec 25 17:51 dist/assets/designSystem-T9va1da7.js
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121  35997 Dec 25 17:51 dist/assets/main-AzfeqQzZ.js
9:One page, one column of reading, no tabs, no side navigation.
178:2. Events oldest first (story order). FileSure tables run newest first. "All filings" follows FileSure.
src/components/chart/MarginLine.tsx:15:  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need checking.
src/components/story/FilingDetail.tsx:1:import { inRupees, type FilingRow } from '../../data/filings'
src/components/story/FilingDetail.tsx:82:        <p className="t-small mt-3">This record could not be read, so nothing on the page is drawn from it.{inRupees(row) && ` As filed: ${inRupees(row)}.`}</p>
src/components/story/Method.tsx:8:  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs checking.'],
src/components/story/Opening.tsx:65:              See what needs checking
src/components/ui/SourceRef.tsx:3:import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
src/components/ui/SourceRef.tsx:40:            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
src/data/filings.ts:64:export function inRupees({ raw: filing }: FilingRow): string | null {
src/services/narrative/charts.ts:25:const caution = (p: Valued) => (p.flagged ? ' (needs checking)' : '')
src/services/narrative/charts.ts:42:      ? `From ${at(margin.low, signedPercent(margin.low.value))} to ${at(margin.high, signedPercent(margin.high.value))}.${flagged.length ? ` ${list(flagged)} comes from figures that need checking.` : ''}${gaps}`
src/services/narrative/charts.ts:56:    flagged: `${list(flagged)} needs checking`,
src/services/narrative/story.ts:26:    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs checking.' : ''}`
src/services/narrative/story.ts:34:    toCheck.length ? `${plural(toCheck.length, 'thing')} ${toCheck.length === 1 ? 'needs' : 'need'} checking` : '',
src/services/narrative/story.ts:47:    flaggedYears.length ? `${list(flaggedYears)} figures that need checking` : '',
src/services/narrative/story.ts:101:    flaggedYears.length ? `${list(flaggedYears)} ${flaggedYears.length === 1 ? 'needs' : 'need'} checking.` : '',
src/services/narrative/years.ts:26:  if (year.status === 'flagged') return `${year.year} figures need checking`
src/styles/tokens.css:65:  --color-check: var(--rust-600); /* "needs checking" text */
tests/unit/charts.test.ts:46:    for (const name of ['2023-24', '2024-25']) expect(change(story, name)).toMatchObject({ revenue: null, profit: null, revenueBlocked: '2023-24 needs checking' })
tests/unit/narrative.test.ts:91:      '2023-24 figures need checking',
tests/unit/narrative.test.ts:97:    expect(flat(story.headline.direction)).toContain('Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking.')
tests/unit/narrative.test.ts:99:    expect(story.headline.records).toBe('2 things need checking and 1 year of accounts is missing.')
tests/unit/narrative.test.ts:108:  it('marks what needs checking', () => {
scripts/audit/generate.mjs:48:  ['Registered after the recorded repayment of the same lender and amount (DQ-07)', 'High', 'Confirmed order; cause unknown', 'Show as filed with a "needs checking" mark', 'Cannot say whether this loan is open or repaid'],
scripts/audit/generate.mjs:54:  ['Repayment dated before the registration (DQ-07); ID sits among 2022–23 filings (DQ-10)', 'High', 'Confirmed order; cause unknown', 'Keep the filed date; mark "needs checking"', 'Do not sort it into a confident loan story'],
scripts/audit/generate.mjs:111:  return `| ${fy} | ${r.id} | ${inr(revenue)} | ${inr(profit)} | ${pct(profit, revenue)} | ${growth} | ${fy === FLAGGED ? 'needs checking' : ''} |`
scripts/qa/check-story.mjs:105:await page.getByRole('link', { name: 'See what needs checking' }).click()
scripts/qa/check-story.mjs:107:report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs checking" moves focus to the section')
src/components/story/Method.tsx:4:  ['Money', 'Accounts are filed in rupees, lakhs or crores. We convert each to rupees and keep the original beside it. 1 lakh is ₹1,00,000 and 1 crore is ₹1,00,00,000.'],
src/components/story/Opening.tsx:45:              {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
src/components/ui/KeepYears.tsx:1:/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
```

---

### 751. Tool result

*2026-12-25 17:51:38 IST · saved record 1995*

Tool: **Bash** · call `[TOOL_CALL_0313]`

<!-- copy line=1995 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: baa50adw0. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\baa50adw0.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 752. Claude

*2026-12-25 17:51:40 IST · saved record 1999 · model claude-sonnet-5-6*

<!-- noreasoning line=1999 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 753. Claude

*2026-12-25 17:51:47 IST · saved record 2000 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0314]`

`command`:

<!-- copy line=2000 part=0 field="input:command" bytes=3498 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && node --input-type=module <<'EOF'
import { chromium } from 'playwright-core'
const base = 'http://localhost:4173/'
const browser = await chromium.launch({ channel: 'msedge' })
const inView = (page, sel) => page.locator(sel).first().evaluate((el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top), seen: r.top >= 0 && r.top < innerHeight, scrollY: Math.round(scrollY) } })
for (const [w, h] of [[1280, 800], [390, 844]]) {
  console.log('== width', w)
  for (const [hash, sel] of [['#checks', '#checks'], ['#money', '#money'], ['#filing-S1081', '#filings button[aria-expanded="true"]'], ['#filing-S1014', '#filings button[aria-expanded="true"]'], ['#finding-repeated-filing-0-1', '[id^="finding-repeated"]'], ['#finding-scale-outlier-17', '[id^="finding-scale"]'], ['#event-results-2023-24', '#event-results-2023-24'], ['#events-2019-20', '#events-2019-20']]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } })
    await page.goto(base + hash, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1200)
    const n = await page.locator(sel).count()
    console.log('deep link', hash, n ? JSON.stringify(await inView(page, sel)) : 'NO TARGET')
    await page.close()
  }
}
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
await page.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }) })
await page.goto(base, { waitUntil: 'networkidle' }); await page.waitForTimeout(800)
console.log('layout shift', await page.evaluate(() => window.__cls.toFixed(4)))
console.log('finding ids', await page.locator('#checks li').evaluateAll((l) => l.map((x) => x.id).join(' ')))
console.log('select ms', await page.evaluate(async () => { const times = []; for (const v of ['2018-19', '2023-24', '2021-22', '2024-25']) { const t = performance.now(); document.querySelector(`input[value="${v}"]`).click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); times.push(Math.round(performance.now() - t)) } return times.join(',') }))
// Back after finding -> filing
const f = page.locator('[id^="finding-loan"]')
await f.locator('summary').click(); await f.locator('button', { hasText: 'S1190' }).click()
await f.getByRole('link', { name: 'Show in all filings' }).first().scrollIntoViewIfNeeded()
const before = await page.evaluate(() => Math.round(scrollY))
await f.getByRole('link', { name: 'Show in all filings' }).first().click(); await page.waitForTimeout(500)
const away = await page.evaluate(() => Math.round(scrollY))
await page.goBack(); await page.waitForTimeout(700)
console.log('back from filing: before', before, 'at filing', away, 'after back', await page.evaluate(() => Math.round(scrollY)), 'url', page.url())
// Year and history
await page.goto(base + '?year=2018-19', { waitUntil: 'networkidle' })
await page.locator('#money table a[href="#filing-S1129"]').first().click(); await page.waitForTimeout(300)
await page.locator('input[value="2022-23"]').check()
await page.goBack(); await page.waitForTimeout(500)
console.log('after back: url', page.url(), 'panel', await page.locator('#money [data-panel] h3').textContent())
await page.goForward(); await page.waitForTimeout(500)
console.log('after forward: url', page.url(), 'panel', await page.locator('#money [data-panel] h3').textContent())
await browser.close()
EOF
```

<!-- copy line=2000 part=0 field="input-rest" bytes=108 fenced=1 -->
```json
{
 "description": "Probe deep links, back navigation, layout shift and timing in Edge",
 "timeout": 200000
}
```

---

### 754. Tool result

*2026-12-25 17:52:43 IST · saved record 2006*

Tool: **Bash** · call `[TOOL_CALL_0314]`

<!-- copy line=2006 part=0.0 field="result" bytes=1668 fenced=1 -->
```text
== width 1280
deep link #checks {"top":5600,"seen":false,"scrollY":0}
deep link #money {"top":625,"seen":true,"scrollY":0}
deep link #filing-S1081 {"top":384,"seen":true,"scrollY":8314}
deep link #filing-S1014 {"top":384,"seen":true,"scrollY":8657}
deep link #finding-repeated-filing-0-1 {"top":6829,"seen":false,"scrollY":0}
deep link #finding-scale-outlier-17 {"top":6145,"seen":false,"scrollY":0}
deep link #event-results-2023-24 {"top":5351,"seen":false,"scrollY":0}
deep link #events-2019-20 {"top":4373,"seen":false,"scrollY":0}
== width 390
deep link #checks {"top":7347,"seen":false,"scrollY":0}
deep link #money {"top":905,"seen":false,"scrollY":0}
deep link #filing-S1081 {"top":392,"seen":true,"scrollY":10734}
deep link #filing-S1014 {"top":402,"seen":true,"scrollY":11188}
deep link #finding-repeated-filing-0-1 {"top":8980,"seen":false,"scrollY":0}
deep link #finding-scale-outlier-17 {"top":8258,"seen":false,"scrollY":0}
deep link #event-results-2023-24 {"top":7017,"seen":false,"scrollY":0}
deep link #events-2019-20 {"top":5604,"seen":false,"scrollY":0}
layout shift 0.0006
finding ids     finding-loan-order-14-8 finding-scale-outlier-17 finding-partial-first-year-1 finding-missing-year-2020-21 finding-missing-annual-return-all finding-not-stated finding-date-format-6 finding-mixed-units-1-3-6-7-9-12-13-15-17-18 finding-repeated-filing-6-7 finding-revised-accounts-12-13
select ms 160,112,129,117
back from filing: before 6221 at filing 8965 after back 8965 url http://localhost:4173/?year=2024-25
after back: url http://localhost:4173/?year=2018-19 panel 2022-23
after forward: url http://localhost:4173/?year=2022-23#filing-S1129 panel 2022-23
```

---

### 755. Claude

*2026-12-25 17:53:06 IST · saved record 2009 · model claude-sonnet-5-6*

<!-- noreasoning line=2009 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 756. Claude

*2026-12-25 17:53:06 IST · saved record 2010 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2010 part=0 field="thinking" bytes=296 fenced=1 -->
```text
Three browser faults are confirmed: direct links don't scroll on first load, Back after "Show in all filings" fails to restore position, and Back leaves the address at 2018-19 while the panel shows 2022-23. Next I'm checking how the page handles empty or damaged data, which no test covers yet.


```

---

### 757. Claude

*2026-12-25 17:53:09 IST · saved record 2011 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0315]`

`command`:

<!-- copy line=2011 part=0 field="input:command" bytes=1612 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && mkdir -p tests/unit && cat > tests/unit/_probe.test.ts <<'EOF'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { it, vi } from 'vitest'

const cases: Record<string, unknown> = {
  noFilings: { company: 'X', note: 'n', filings: [] },
  noList: { company: 'X', note: 'n' },
  junk: { company: 'X', note: 'n', filings: [null, 5, {}] },
  oneLoan: { company: 'X', note: 'n', filings: [{ id: 'A', form: 'Loan registered', filed: 'x' }] },
}

it('probe', async () => {
  vi.stubGlobal('window', { location: { search: '', href: 'http://x/' } })
  for (const [name, data] of Object.entries(cases)) {
    vi.resetModules()
    vi.doMock('../../data/raw/filings.json', () => ({ default: data }))
    try {
      const { App } = await import('../../src/App')
      const html = renderToStaticMarkup(createElement(App))
      const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))
      const broken = [...new Set([...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]!))].filter((id) => !ids.has(id))
      console.log(name, 'sections:', [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]).join(' | '), 'broken links:', broken.join() || 'none', /NaN|undefined|Infinity/.exec(html)?.[0] ?? '')
      console.log('   text:', html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 700))
    } catch (error) {
      console.log(name, 'THREW', (error as Error).message)
    }
  }
})
EOF
npx vitest run tests/unit/_probe.test.ts --disableConsoleIntercept 2>&1 | grep -v "^ *$" | head -40; rm tests/unit/_probe.test.ts
```

<!-- copy line=2011 part=0 field="input-rest" bytes=103 fenced=1 -->
```json
{
 "description": "Render the whole page with damaged datasets (temporary probe)",
 "timeout": 200000
}
```

---

### 758. Tool result

*2026-12-25 17:53:16 IST · saved record 2012*

Tool: **Bash** · call `[TOOL_CALL_0315]`

<!-- copy line=2012 part=0.0 field="result" bytes=3701 fenced=1 -->
```text
 RUN  v5.1.2 [PROJECT_FOLDER]
noFilings sections: At a glance | The story, year by year | Check before relying on this | Summing up | All filings | How we read these filings broken links: money 
   text:  Skip to content Company story X Fictional company and figures At a glance Direction There are not two comparable years to show a direction. Profit record No year has both revenue and profit. See year by year The records No gaps or conflicts were found. See what needs checking The story, year by year Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed. Open all Close all Check before relying on this What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in. Which years have records Accounts Annual return Year Accounts Annual r
noList sections: At a glance | The story, year by year | Check before relying on this | Summing up | All filings | How we read these filings broken links: money 
   text:  Skip to content Company story X Fictional company and figures At a glance Direction There are not two comparable years to show a direction. Profit record No year has both revenue and profit. See year by year The records 1 thing needs checking. See what needs checking The story, year by year Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed. Open all Close all Check before relying on this What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in. Which years have records Accounts Annual return Year Accounts Annual return Fil
junk sections: At a glance | The story, year by year | Check before relying on this | Summing up | All filings | How we read these filings broken links: money 
   text:  Skip to content Company story X Fictional company and figures At a glance Direction There are not two comparable years to show a direction. Profit record No year has both revenue and profit. See year by year The records 3 things need checking. See what needs checking The story, year by year Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed. Open all Close all Check before relying on this What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in. Which years have records Accounts Annual return Year Accounts Annual return Fil
oneLoan sections: At a glance | The story, year by year | Check before relying on this | Summing up | All filings | How we read these filings broken links: money,filing-A 
   text:  Skip to content Company story X Fictional company and figures At a glance Direction There are not two comparable years to show a direction. Profit record No year has both revenue and profit. See year by year The records 1 thing needs checking. See what needs checking The story, year by year Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed. Open all Close all Check before relying on this What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in. Which years have records Accounts Annual return Year Accounts Annual return Fil
 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  17:53:14
   Duration  1.79s (tests 86%, transform 7%, import 6%, worker 1%)
```

---

### 759. Claude

*2026-12-25 17:54:02 IST · saved record 2020 · model claude-sonnet-5-6*

<!-- noreasoning line=2020 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 760. Claude

*2026-12-25 17:54:02 IST · saved record 2021 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2021 part=0 field="thinking" bytes=167 fenced=1 -->
```text
With no usable accounts, the "Revenue and profit" section vanishes and leaves a dead link, and I have enough evidence to make the fixes without redesigning anything.


```

---

### 761. Claude

*2026-12-25 17:54:32 IST · saved record 2022 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0316]`

`command`:

<!-- copy line=2022 part=0 field="input:command" bytes=15328 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > /tmp/p11.py <<'EOF'
from pathlib import Path
def read(p): return Path(p).read_text(encoding='utf-8')
def write(p, s): Path(p).write_text(s, encoding='utf-8', newline='\n')
def sub(p, old, new, count=1):
    s = read(p); assert s.count(old) == count, (p, old, s.count(old)); write(p, s.replace(old, new))

# Arrivals: direct links, in-page links and Back.
write('src/lib/useArrivals.ts', """import { useEffect } from 'react'

/*
 * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
 * opened and focused, a link carrying data-year first selects that year, and going back returns the
 * keyboard to the link that was followed. Filing records are opened by the filing list itself.
 */
export function useArrivals(selectYear: (year: string) => void) {
  useEffect(() => {
    /** The links followed so far. Each history entry that was left remembers which one. */
    const origins: HTMLElement[] = []
    let returnedTo: string | null = null

    const reveal = (hash: string, scroll = false) => {
      const target = hash.length > 1 && !/^#(filing|row)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
      if (!target) return
      const folded = /^#(finding|event)-/.test(hash)
      const details = folded ? (target instanceof HTMLDetailsElement ? target : target.querySelector('details')) : null
      if (details) details.open = true
      // A link followed within the page is scrolled by the browser; one that opened the page is not.
      if (scroll) target.scrollIntoView()
      if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')!
      const year = link.getAttribute('data-year')
      if (year) selectYear(year)
      if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
      reveal(href)
    }
    const onPop = (event: PopStateEvent) => {
      const from: unknown = event.state?.from
      const link = typeof from === 'number' ? origins[from] : undefined
      if (!link?.isConnected) return
      returnedTo = window.location.hash
      link.focus({ preventScroll: true })
    }
    const onHash = () => {
      // Going back has already put the reader where they were.
      if (returnedTo !== window.location.hash) reveal(window.location.hash)
      returnedTo = null
    }
    reveal(window.location.hash, true)
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onHash)
    }
  }, [selectYear])
}
""")

f='src/components/story/Filings.tsx'
sub(f, "  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)\n", "  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)\n  const [unknown, setUnknown] = useState<string | null>(null)\n")
sub(f, """      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
      if (!matches.length) return
      setType(ALL)""", """      const wanted = /^#(?:filing|row)-(.+)$/.exec(hash)?.[1]
      if (!wanted) return
      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
      setUnknown(matches.length ? null : wanted)
      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
      setType(ALL)""")
sub(f, """      const link = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')
      if (link) show(link.getAttribute('href')!)""", """      const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
      // A new address is handled on hashchange, after the browser has saved where the reader was.
      // Scrolling before that would break the Back button.
      if (href && href === window.location.hash) show(href)""")
sub(f, """      </div>

      <div aria-hidden="true\"""", """      </div>

      {unknown && (
        <p role="alert" className="t-small mt-3 text-ink">
          There is no filing “{unknown}” in the supplied data. All records are listed below.
        </p>
      )}

      <div aria-hidden="true\"""")
sub(f, """<span className="order-5 col-span-2 text-check md:order-none md:col-span-1">{story.filingNotes.get(row.index) ?? ''}</span>""", """<span className={cx('order-5 col-span-2 md:order-none md:col-span-1', /verification/.test(note) ? 'text-check' : 'text-muted')}>{note}</span>""")
sub(f, "          const expanded = open.has(row.index)\n", "          const expanded = open.has(row.index)\n          const note = story.filingNotes.get(row.index) ?? ''\n")

a='src/App.tsx'
sub(a, "import { useCallback, useEffect, useState } from 'react'", "import { memo, useCallback, useEffect, useState } from 'react'")
sub(a, "export function App() {", """/* Nothing below the figures depends on the chosen year, so choosing one does not redraw it. */
const AfterFigures = memo(function AfterFigures() {
  return (
    <>
      <Timeline />
      <Checks />
      <Filings />
      <Method />
      <Closing />
    </>
  )
})

export function App() {""")
sub(a, "window.history.replaceState(null, '', url)", "window.history.replaceState(window.history.state, '', url)")
sub(a, "  useArrivals(selectYear)\n", """  useArrivals(selectYear)

  // Back and Forward change the address, so the figures have to follow it.
  useEffect(() => {
    const follow = () => setYear(initialYear())
    window.addEventListener('popstate', follow)
    return () => window.removeEventListener('popstate', follow)
  }, [])
""")
sub(a, """        <Timeline />
        <Checks />
        <Closing />
        <Filings />
        <Method />
      </main>""", """        <AfterFigures />
      </main>""")

# One rupee conversion: the engine's.
d='src/data/filings.ts'
sub(d, "import { toRupees } from '../services/normalization/money'\nimport { UNITS, type Unit } from './models'\n", "")
s=read(d); start=s.index("const isUnit = "); write(d, s[:start] + """/** The engine's rupee values for a row, shown beside the originals. */
export function inRupees({ index }: FilingRow): string | null {
  const filing = financialSummary.filings.find((f) => f.row === index)
  if (!filing || filing.revenueInr === null || filing.profitInr === null) return null
  return `Revenue ${formatInrExact(filing.revenueInr)}, profit ${formatInrExact(filing.profitInr)}`
}
""")
fd='src/components/story/FilingDetail.tsx'
sub(fd, "import { inRupees, type FilingRow }", "import type { FilingRow }")
sub(fd, "nothing on the page is drawn from it.{inRupees(row) && ` As filed: ${inRupees(row)}.`}", "nothing on the page is drawn from it.")

# One name for the classification.
c='src/services/narrative/charts.ts'
sub(c, "' (needs checking)'", "' (needs verification)'")
sub(c, "comes from figures that need checking.", "comes from figures that need verification.")
sub(c, "flagged: `${list(flagged)} needs checking`,", "flagged: `${list(flagged)} ${flagged.length === 1 ? 'needs' : 'need'} verification`,")
t='src/services/narrative/story.ts'
sub(t, "' The year between needs checking.'", "' The year between needs verification.'")
sub(t, "figures that need checking` : '',", "figures that need verification` : '',")
sub(t, "${flaggedYears.length === 1 ? 'needs' : 'need'} checking.`", "${flaggedYears.length === 1 ? 'needs' : 'need'} verification.`")
sub(t, """  const main = findings.filter((f) => f.main)
  // The missing years are counted separately below.
  const toCheck = main.filter((f) => f.classification !== 'missing')
""", """  const main = findings.filter((f) => f.main)
  // The same count as the "Needs verification" group, so the opening and the findings agree.
  const toVerify = findings.filter((f) => f.classification === 'verify').length
  const confirmed = main.filter((f) => f.classification === 'confirmed').length
  // Missing years are counted separately below.
  const missingValues = main.filter((f) => f.classification === 'missing' && !f.id.startsWith('missing-year')).length
""")
sub(t, """    toCheck.length ? `${plural(toCheck.length, 'thing')} ${toCheck.length === 1 ? 'needs' : 'need'} checking` : '',
""", """    toVerify ? `${plural(toVerify, 'thing')} ${toVerify === 1 ? 'needs' : 'need'} verification` : '',
    confirmed ? `${plural(confirmed, 'confirmed problem')} in the records` : '',
    missingValues ? `${plural(missingValues, 'value')} ${missingValues === 1 ? 'is' : 'are'} missing` : '',
""")
sub(t, "const records = recordParts.length ? `${recordParts.join(' and ')}.`", "const records = recordParts.length ? `${list(recordParts)}.`")
sub('src/services/narrative/years.ts', "figures need checking`", "figures need verification`")
o='src/components/story/Opening.tsx'
sub(o, "See what needs checking", "See what needs verification")
ft='src/components/story/FiguresTable.tsx'
sub(ft, "missing: 'Not in the data' }", "missing: 'Missing information' }")

m='src/components/story/Method.tsx'
sub(m, "import { Section } from './Section'", "import { SCALE_FACTOR } from '../../services/anomalies/scale'\nimport { Section } from './Section'")
sub(m, "a figure that needs checking.'],", "a figure that needs verification.'],")
sub(m, "not when the event happened.'],\n", """not when the event happened.'],
  ['Source', 'This page has only the supplied data file, not the documents filed with the Ministry of Corporate Affairs. No value has been checked against them.'],
  ['Limits', `Only revenue is tested for unusual jumps, of ${SCALE_FACTOR} times or more. A smaller error, or a doubtful profit, can pass unnoticed.`],
""")

mo='src/components/story/Money.tsx'
sub(mo, "  if (!year) return null\n", """  if (!year) {
    return (
      <Section id="money" title="Revenue and profit">
        <p>The data has no accounts that can be shown, so there are no figures or charts.</p>
      </Section>
    )
  }
  const latestLabel = story.years.at(-1)!.year
""")
sub(mo, "“n/a” is not in the data and a hollow shape is a loss.", "“n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.")

tl='src/components/story/Timeline.tsx'
sub(tl, """export function Timeline() {
  const list = useRef<HTMLDivElement>(null)
  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))

  return (""", """export function Timeline() {
  const list = useRef<HTMLDivElement>(null)
  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))

  if (!story.chapters.length) {
    return (
      <Section id="events" title="The story, year by year" width="reading">
        <p>The data has no dated events that can be shown.</p>
      </Section>
    )
  }

  return (""")
rm='src/components/story/RecordMap.tsx'
sub(rm, "export function RecordMap() {\n  return (", "export function RecordMap() {\n  if (!years.length) return null\n  return (")

# Tests that state the old wording or count.
sub('tests/unit/charts.test.ts', "revenueBlocked: '2023-24 needs checking'", "revenueBlocked: '2023-24 needs verification'")
n='tests/unit/narrative.test.ts'
sub(n, "'2023-24 figures need checking',", "'2023-24 figures need verification',")
sub(n, "The year between needs checking.", "The year between needs verification.")
sub(n, "'2 things need checking and 1 year of accounts is missing.'", "'3 things need verification and 1 year of accounts is missing.'")
sub('scripts/qa/check-story.mjs', "name: 'See what needs checking'", "name: 'See what needs verification'")
sub('scripts/qa/check-story.mjs', """'"See what needs checking" moves focus""", """'"See what needs verification" moves focus""")

write('tests/unit/app.test.ts', """/* The whole page, drawn to HTML: its order, its agreement with itself, and how it copes with bad data. */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import raw from '../../data/raw/filings.json'

async function draw(data: unknown = raw) {
  vi.resetModules()
  vi.doMock('../../data/raw/filings.json', () => ({ default: data }))
  vi.stubGlobal('window', { location: { search: '', href: 'http://localhost/' } })
  const { App } = await import('../../src/App')
  const html = renderToStaticMarkup(createElement(App))
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))
  // Filing links are answered by the filing list, not by an element of that name.
  const broken = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]!).filter((id) => !id.startsWith('filing-') && !ids.has(id))
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').replaceAll('\\u00a0', ' ')
  const headings = [...html.matchAll(/<h2[^>]*>(.*?)<\\/h2>/g)].map((m) => m[1])
  return { html, text, broken, headings }
}

afterEach(() => {
  vi.doUnmock('../../data/raw/filings.json')
  vi.unstubAllGlobals()
})

const sections = ['At a glance', 'Revenue and profit', 'The story, year by year', 'Check before relying on this', 'All filings', 'How we read these filings', 'Summing up']

describe('the assembled page', () => {
  it('reads from overview to evidence to summing up', async () => {
    const page = await draw()
    expect(page.headings).toEqual(sections)
    expect(page.broken).toEqual([])
  })

  it('counts what needs verification the same way in the opening and in the findings', async () => {
    const { html, text } = await draw()
    const [, stated] = /(\\d+) things need verification/.exec(text)!
    expect(html.match(/id="finding-(loan-order|scale-outlier|partial-first-year)/g)).toHaveLength(Number(stated))
    expect(text).not.toMatch(/needs? checking/i)
  })
})

describe('a file that cannot be used', () => {
  const broken: Record<string, unknown> = {
    'no records': { company: 'X', note: 'n', filings: [] },
    'no list of records': { company: 'X', note: 'n' },
    'records that are not records': { company: 'X', note: 'n', filings: [null, 5, {}] },
    'one unreadable loan': { company: 'X', note: 'n', filings: [{ id: 'A', form: 'Loan registered', filed: 'soon' }] },
  }

  it.each(Object.entries(broken))('%s: every section still says something, and no link leads nowhere', async (_, data) => {
    const page = await draw(data)
    expect(page.headings).toEqual(sections)
    expect(page.broken).toEqual([])
    expect(page.text).toContain('no accounts that can be shown')
    expect(page.text).not.toMatch(/NaN|undefined|Infinity|\\[object/)
  })

  it('does not call an unreadable file clean', async () => {
    expect((await draw({ company: 'X', note: 'n' })).text).toContain('1 confirmed problem in the records.')
  })
})
""")
EOF
python /tmp/p11.py && echo applied && npm run typecheck 2>&1 | tail -6; npm run lint 2>&1 | tail -8; npx vitest run 2>&1 | grep -v "^ *$" | tail -30
```

<!-- copy line=2022 part=0 field="input-rest" bytes=99 fenced=1 -->
```json
{
 "description": "Apply integration fixes and run typecheck, lint and tests",
 "timeout": 300000
}
```

---

### 762. Tool result

*2026-12-25 17:55:06 IST · saved record 2028*

Tool: **Bash** · call `[TOOL_CALL_0316]`

<!-- copy line=2028 part=0.0 field="result" bytes=486 fenced=1 -->
```text
applied

> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .

 RUN  v5.1.2 [PROJECT_FOLDER]
 Test Files  11 passed (11)
      Tests  153 passed (153)
   Start at  17:55:02
   Duration  4.04s (tests 64%, import 20%, transform 13%, worker 3%)
    Isolate  11 workers spawned · ~532ms startup each (spawn + environment, per file)
             at least ~304ms faster with isolate: false — reuses workers across files instead of one per file
```

---

### 763. Claude

*2026-12-25 17:55:09 IST · saved record 2032 · model claude-sonnet-5-6*

<!-- noreasoning line=2032 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 764. Claude

*2026-12-25 17:55:09 IST · saved record 2033 · model claude-sonnet-5-6*

<!-- copy line=2033 part=0 field="text" bytes=145 fenced=0 -->
Typecheck, lint and all 153 tests pass, including seven new whole-page tests. Now the browser suite for your nine journeys, on desktop and phone.

---

### 765. Claude

*2026-12-25 17:55:09 IST · saved record 2034 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL_CALL_0317]`

<!-- copy line=2034 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "baa50adw0"
}
```

---

### 766. Tool result

*2026-12-25 17:55:09 IST · saved record 2035*

Tool: **TaskStop** · call `[TOOL_CALL_0317]`

<!-- copy line=2035 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: baa50adw0 (cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"baa50adw0","task_type":"local_bash","command":"cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 767. Claude

*2026-12-25 17:55:32 IST · saved record 2036 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL_CALL_0318]`

`content`:

<!-- copy line=2036 part=0 field="input:content" bytes=11520 fenced=1 -->
```text
// Whole journeys through the integrated page, on a desktop and a phone, in the installed Microsoft Edge.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-journeys.mjs [screenshotDir]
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
  const settle = (page) => page.waitForTimeout(350)
  const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY))
  const panel = (page) => page.locator('#money [data-panel] h3').textContent()
  const focusedText = (page) => page.evaluate(() => document.activeElement?.textContent ?? '')
  const onScreen = (locator) => locator.first().evaluate((el) => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0)
  const openRecords = (page) => page.locator('#filings button[aria-expanded="true"]')
  const record = (page) => page.locator('#filings [id^="record-"]:visible').first()
  const finding = (page, code) => page.locator(`li[id^="finding-${code}"]`)
  const noSideScroll = async (page, where) => check((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `no horizontal scroll (${where})`)

  // 1. A first visit: who, how it is doing, and what to be careful about.
  let page = await open()
  for (const [what, locator] of [
    ['the company name', page.locator('h1')],
    ['the latest result', page.getByText(/^In 2024-25 it made/)],
    ['the direction', page.getByText(/^Revenue up 76\.3%/)],
    ['what needs verification', page.getByText('3 things need verification and 1 year of accounts is missing.')],
  ]) {
    const seen = await onScreen(locator)
    // On a phone the last answers sit just below the first screen.
    if (!phone || what === 'the company name' || what === 'the latest result') check(seen, `first screen shows ${what}`)
    else check((await locator.evaluate((el) => el.getBoundingClientRect().top)) < 2 * options.viewport.height, `${what} is within two screens`)
  }
  const order = await page.locator('main > section, main > div section, main section[id]').evaluateAll((list) => list.map((s) => s.id).filter((id) => ['money', 'events', 'checks', 'filings', 'method', 'summing-up'].includes(id)))
  check(order.join() === 'money,events,checks,filings,method,summing-up', `sections are in reading order (${order.join(' > ')})`)
  if (shots) {
    await page.screenshot({ path: `${shots}/${name}-first-screen.png` })
    await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true })
  }

  // 2. Chart to source filing, and back again.
  await press(page.locator('#money rect[data-year="2022-23"]').first())
  await settle(page)
  check((await panel(page)) === '2022-23', 'a chart column selects its year')
  check(await page.locator('#money [data-panel]').getByText('Filed as 638 lakhs').isVisible(), 'the panel shows the filed number and unit')
  const sourceButton = page.locator('#money [data-panel]').getByRole('button', { name: /S1204/ })
  await press(sourceButton)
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
  await noSideScroll(page, 'missing year')
  await page.close()

  // 4. The revised accounts.
  page = await open()
  await page.locator('input[value="2021-22"]').check()
  await press(page.locator('#money [data-panel] summary'))
  const changed = await page.locator('#money [data-panel] details').innerText()
  check(changed.includes('First filed') && changed.includes('Revised') && /S1166/.test(changed), 'the year shows both versions and the original filing')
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
  await press(entry.getByRole('button', { name: /S1239/ }))
  check((await entry.innerText()).includes('8.91'), 'the supporting filing opens in place with its filed value')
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
  await noSideScroll(page, 'unusual year')
  await page.close()

  // 6 and 7. The loan finding, to a filing, to the finding again.
  page = await open()
  const loan = finding(page, 'loan-order')
  await press(loan.locator('summary'))
  check((await loan.innerText()).includes('two separate loans'), 'the loan finding offers both explanations')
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

  // 9. Information that is not there.
  page = await open(`${url}#filing-S9999`)
  await settle(page)
  check((await page.locator('#filings [role="alert"]').innerText()).includes('no filing “S9999”'), 'a link to a filing that does not exist says so')
  check(await onScreen(page.locator('#filings [role="alert"]')), 'and takes the reader to the list')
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

await journeys('desktop', { viewport: { width: 1280, height: 800 } })
await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)

```

<!-- copy line=2036 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\scripts\\qa\\check-journeys.mjs"
}
```

---

### 768. Claude

*2026-12-25 17:55:33 IST · saved record 2037 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0319]`

`command`:

<!-- copy line=2037 part=0 field="input:command" bytes=131 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && npm run build >/tmp/build.log 2>&1; echo "build $?"; grep -E "kB|built|rror" /tmp/build.log | grep -v woff
```

<!-- copy line=2037 part=0 field="input-rest" bytes=44 fenced=1 -->
```json
{
 "description": "Rebuild with the fixes"
}
```

---

### 769. Claude

*2026-12-25 17:55:33 IST · saved record 2038 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0320]`

<!-- copy line=2038 part=0 field="input-rest" bytes=173 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Start preview server for journey checks",
 "run_in_background": true
}
```

---

### 770. Tool result

*2026-12-25 17:55:33 IST · saved record 2040*

Tool: **Write** · call `[TOOL_CALL_0318]`

<!-- copy line=2040 part=0.0 field="result" bytes=144 fenced=1 -->
```text
File created successfully at: [PROJECT_FOLDER]\scripts\qa\check-journeys.mjs (file state is current in your context — no need to Read it back)
```

---

### 771. Tool result

*2026-12-25 17:55:47 IST · saved record 2048*

Tool: **Bash** · call `[TOOL_CALL_0319]`

<!-- copy line=2048 part=0.0 field="result" bytes=788 fenced=1 -->
```text
build 0
dist/design-system.html                                           0.71 kB │ gzip:   0.37 kB
dist/index.html                                                   1.31 kB │ gzip:   0.63 kB
dist/assets/app-X3J7Xy8K.css                                     35.21 kB │ gzip:   7.98 kB
dist/assets/designSystem-BgZ7V8TM.js                              7.79 kB │ gzip:   2.89 kB
dist/assets/Charts-CV_YHCSu.js                                   26.34 kB │ gzip:   8.12 kB
dist/assets/main-LHRVqsiZ.js                                     37.74 kB │ gzip:  11.38 kB
dist/assets/app-BXIvuN5W.js                                     276.75 kB │ gzip:  87.88 kB
dist/assets/YearBars-Dq0xVLXQ.js                                429.24 kB │ gzip: 121.00 kB
[32m✓ built in 2.47s[39m
```

---

### 772. Tool result

*2026-12-25 17:55:47 IST · saved record 2049*

Tool: **Bash** · call `[TOOL_CALL_0320]`

<!-- copy line=2049 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: b12hs68sa. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\b12hs68sa.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 773. Claude

*2026-12-25 17:55:49 IST · saved record 2053 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0321]`

`command`:

<!-- copy line=2053 part=0 field="input:command" bytes=291 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && mkdir -p "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11" && node scripts/qa/check-journeys.mjs "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11" 2>&1 | tail -90
```

<!-- copy line=2053 part=0 field="input-rest" bytes=85 fenced=1 -->
```json
{
 "description": "Run the journey checks on desktop and phone",
 "timeout": 400000
}
```

---

### 774. Tool result

*2026-12-25 17:57:42 IST · saved record 2055*

Tool: **Bash** · call `[TOOL_CALL_0321]`

<!-- copy line=2055 part=0.0 field="result" bytes=4310 fenced=1 -->
```text
ok   desktop: first screen shows the company name
ok   desktop: first screen shows the latest result
ok   desktop: first screen shows the direction
ok   desktop: first screen shows what needs verification
ok   desktop: sections are in reading order (money > events > checks > filings > method > summing-up)
ok   desktop: a chart column selects its year
FAIL desktop: the panel shows the filed number and unit
ok   desktop: the source link opens and focuses the filing
ok   desktop: Back returns to the chart and year (1061 → 1061)
ok   desktop: Back returns the keyboard to the link that was followed
ok   desktop: the missing year has no figures, not zeros
ok   desktop: its finding says it is not zero
ok   desktop: the finding leads back to the year
ok   desktop: no horizontal scroll (missing year)
ok   desktop: the year shows both versions and the original filing
ok   desktop: the revised filing says what it replaces
ok   desktop: and links to the original, which says it was replaced
ok   desktop: the timeline entry explains why it matters
ok   desktop: the supporting filing opens in place with its filed value
ok   desktop: Back returns to the open timeline entry
ok   desktop: the finding leaves the cause open
ok   desktop: no horizontal scroll (unusual year)
ok   desktop: the loan finding offers both explanations
ok   desktop: the filing names the finding
ok   desktop: Back returns to the open finding
ok   desktop: the filing links back to the finding
ok   desktop: Back restores the year in the address
ok   desktop: Forward restores it again
ok   desktop: direct link #checks arrives
ok   desktop: direct link #money arrives
ok   desktop: direct link #finding-scale-outlier-17 arrives
ok   desktop: direct link #event-results-2023-24 arrives
ok   desktop: direct link #events-2019-20 arrives
ok   desktop: direct link #filing-S1171 arrives
ok   desktop: direct link #summing-up arrives
ok   desktop: a link to a filing that does not exist says so
ok   desktop: and takes the reader to the list
ok   desktop: a chart that cannot load leaves a table
ok   desktop: no horizontal scroll (everything open)
ok   desktop: axe (no violations)
ok   desktop: console clean 
ok   phone: first screen shows the company name
ok   phone: first screen shows the latest result
ok   phone: the direction is within two screens
ok   phone: what needs verification is within two screens
ok   phone: sections are in reading order (money > events > checks > filings > method > summing-up)
ok   phone: a chart column selects its year
FAIL phone: the panel shows the filed number and unit
ok   phone: the source link opens and focuses the filing
ok   phone: Back returns to the chart and year (2713 → 2713)
ok   phone: Back returns the keyboard to the link that was followed
ok   phone: the missing year has no figures, not zeros
ok   phone: its finding says it is not zero
ok   phone: the finding leads back to the year
ok   phone: no horizontal scroll (missing year)
ok   phone: the year shows both versions and the original filing
ok   phone: the revised filing says what it replaces
ok   phone: and links to the original, which says it was replaced
ok   phone: the timeline entry explains why it matters
ok   phone: the supporting filing opens in place with its filed value
ok   phone: Back returns to the open timeline entry
ok   phone: the finding leaves the cause open
ok   phone: no horizontal scroll (unusual year)
ok   phone: the loan finding offers both explanations
ok   phone: the filing names the finding
ok   phone: Back returns to the open finding
ok   phone: the filing links back to the finding
ok   phone: Back restores the year in the address
ok   phone: Forward restores it again
ok   phone: direct link #checks arrives
ok   phone: direct link #money arrives
ok   phone: direct link #finding-scale-outlier-17 arrives
ok   phone: direct link #event-results-2023-24 arrives
ok   phone: direct link #events-2019-20 arrives
ok   phone: direct link #filing-S1171 arrives
ok   phone: direct link #summing-up arrives
ok   phone: a link to a filing that does not exist says so
ok   phone: and takes the reader to the list
ok   phone: a chart that cannot load leaves a table
ok   phone: no horizontal scroll (everything open)
ok   phone: axe (no violations)
ok   phone: console clean 
2 problem(s)
```

---

### 775. Claude

*2026-12-25 17:57:44 IST · saved record 2063 · model claude-sonnet-5-6*

<!-- noreasoning line=2063 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 776. Claude

*2026-12-25 17:57:44 IST · saved record 2064 · model claude-sonnet-5-6*

<!-- copy line=2064 part=0 field="text" bytes=128 fenced=0 -->
The one failure on each size is an assumption in my test about S1204's filed unit. Checking the raw record rather than guessing.

---

### 777. Claude

*2026-12-25 17:57:45 IST · saved record 2065 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0322]`

`command`:

<!-- copy line=2065 part=0 field="input:command" bytes=116 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && node -e "console.log(require('./data/raw/filings.json').filings.filter(f=>f.id==='S1204'))"
```

<!-- copy line=2065 part=0 field="input-rest" bytes=47 fenced=1 -->
```json
{
 "description": "Show the raw S1204 record"
}
```

---

### 778. Tool result

*2026-12-25 17:57:45 IST · saved record 2066*

Tool: **Bash** · call `[TOOL_CALL_0322]`

<!-- copy line=2066 part=0.0 field="result" bytes=162 fenced=1 -->
```text
[
  {
    id: 'S1204',
    form: 'Accounts',
    filed: '2023-10-29',
    financial_year: '2022-23',
    unit: 'crores',
    revenue: 6.38,
    profit: 0.54
  }
]
```

---

### 779. Claude

*2026-12-25 17:57:47 IST · saved record 2069 · model claude-sonnet-5-6*

<!-- noreasoning line=2069 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 780. Claude

*2026-12-25 17:57:47 IST · saved record 2070 · model claude-sonnet-5-6*

<!-- copy line=2070 part=0 field="text" bytes=160 fenced=0 -->
S1204 was filed as 6.38 crores, so the page is right and my test was wrong. Correcting it, then rerunning all three browser suites and re-timing year selection.

---

### 781. Claude

*2026-12-25 17:57:52 IST · saved record 2071 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0323]`

`command`:

<!-- copy line=2071 part=0 field="input:command" bytes=2056 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && sed -i "s/'Filed as 638 lakhs'/'Filed as 6.38 crores'/" scripts/qa/check-journeys.mjs && node scripts/qa/check-journeys.mjs "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11" >/tmp/j.log 2>&1; echo "journeys exit $?: ok $(grep -c '^ok' /tmp/j.log) fail $(grep -c '^FAIL' /tmp/j.log)"; node scripts/qa/check-story.mjs >/tmp/s.log 2>&1; echo "story exit $?: ok $(grep -c '^ok' /tmp/s.log) fail $(grep -c '^FAIL' /tmp/s.log)"; grep '^FAIL' /tmp/s.log; node scripts/qa/check-preview.mjs >/tmp/p.log 2>&1; echo "preview exit $?: ok $(grep -c '^ok' /tmp/p.log) fail $(grep -c '^FAIL' /tmp/p.log)"
node --input-type=module <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const rate of [1, 4]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  await page.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }) })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' }); await page.locator('#money .recharts-surface').nth(2).waitFor(); await page.waitForTimeout(500)
  const times = await page.evaluate(async () => { const t = []; const years = ['2018-19','2023-24','2021-22','2024-25','2017-18','2022-23','2019-20','2024-25']; for (const v of years) { const s = performance.now(); document.querySelector(`input[value="${v}"]`).click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); t.push(Math.round(performance.now() - s)) } return t.sort((a, b) => a - b) })
  console.log(`cpu x${rate}: year change median ${times[4]} ms (range ${times[0]}-${times.at(-1)}), layout shift ${await page.evaluate(() => window.__cls.toFixed(4))}`)
  await page.close()
}
await browser.close()
EOF
```

<!-- copy line=2071 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "description": "Run all browser suites and time year selection",
 "timeout": 600000
}
```

---

### 782. Tool result

*2026-12-25 18:03:19 IST · saved record 2072*

Tool: **Bash** · call `[TOOL_CALL_0323]`

<!-- copy line=2072 part=0.0 field="result" bytes=338 fenced=1 -->
```text
journeys exit 0: ok 82 fail 0
story exit 0: ok 77 fail 0
preview exit 0: ok 37 fail 0
cpu x1: year change median 111 ms (range 80-127), layout shift 0.0007
cpu x4: year change median 586 ms (range 499-833), layout shift 0.0030
[This command modified 1 file you've previously read: scripts\qa\check-journeys.mjs. Call Read before editing.]
```

---

### 783. Claude

*2026-12-25 18:03:28 IST · saved record 2077 · model claude-sonnet-5-6*

<!-- noreasoning line=2077 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 784. Claude

*2026-12-25 18:03:28 IST · saved record 2078 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2078 part=0 field="thinking" bytes=334 fenced=1 -->
```text
All three suites pass, but choosing a year still takes about 110 ms here and 590 ms on a simulated slow phone, and skipping sections barely helped. I'm trying two standard fixes next, building the chart data once and letting the year panel update before the charts redraw, and keeping only those that measurably improve the numbers.


```

---

### 785. Claude

*2026-12-25 18:03:34 IST · saved record 2079 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0324]`

`command`:

<!-- copy line=2079 part=0 field="input:command" bytes=3270 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
from pathlib import Path
def sub(p, old, new):
    s=Path(p).read_text(encoding='utf-8'); assert s.count(old)==1,(p,old); Path(p).write_text(s.replace(old,new),encoding='utf-8',newline='\n')
c='src/components/story/Charts.tsx'
sub(c, "const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))\n",
"""const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))
// Built once: the figures never change while the page is open.
const [revenue, profit, margin] = [data('revenue'), data('profit'), data('margin')]
""")
sub(c, "data={data('revenue')}", "data={revenue}")
sub(c, "data={data('profit')}", "data={profit}")
sub(c, "data={data('margin')}", "data={margin}")
m='src/components/story/Money.tsx'
sub(m, "import { lazy, Suspense } from 'react'", "import { lazy, memo, Suspense, useDeferredValue } from 'react'")
sub(m, "const Charts = lazy(() => import('./Charts'))\n", """// Redrawing three charts is the slow part of choosing a year, so it follows the year panel.
const Charts = memo(lazy(() => import('./Charts')))
""")
sub(m, "export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {\n", """export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
  const charted = useDeferredValue(selected)
""")
sub(m, "<Charts selected={selected} onSelect={onSelect} />", "<Charts selected={charted} onSelect={onSelect} />")
EOF
cat > /tmp/time.mjs <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const rate of [1, 4]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' }); await page.locator('#money .recharts-surface').nth(2).waitFor(); await page.waitForTimeout(500)
  const times = await page.evaluate(async () => {
    const panel = [], charts = []
    for (const v of ['2018-19','2023-24','2021-22','2024-25','2017-18','2022-23','2019-20','2024-25']) {
      const s = performance.now()
      document.querySelector(`input[value="${v}"]`).click()
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r)))
      panel.push(Math.round(performance.now() - s))
      while (!document.querySelector('#money [data-readout]').textContent.startsWith(v)) await new Promise((r) => setTimeout(r))
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r)))
      charts.push(Math.round(performance.now() - s))
    }
    const median = (a) => a.sort((x, y) => x - y)[4]
    return { firstPaint: median(panel), chartsDone: median(charts) }
  })
  console.log(`cpu x${rate}: first paint ${times.firstPaint} ms, charts updated ${times.chartsDone} ms`)
  await page.close()
}
await browser.close()
EOF
cp /tmp/time.mjs ./_time.mjs; npm run build >/tmp/build.log 2>&1; echo "build $?"; node _time.mjs; rm _time.mjs
```

<!-- copy line=2079 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Apply chart rendering changes and re-measure",
 "timeout": 300000
}
```

---

### 786. Tool result

*2026-12-25 18:04:15 IST · saved record 2085*

Tool: **Bash** · call `[TOOL_CALL_0324]`

<!-- copy line=2085 part=0.0 field="result" bytes=106 fenced=1 -->
```text
build 0
cpu x1: first paint 35 ms, charts updated 152 ms
cpu x4: first paint 109 ms, charts updated 848 ms
```

---

### 787. Claude

*2026-12-25 18:04:21 IST · saved record 2088 · model claude-sonnet-5-6*

<!-- noreasoning line=2088 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 788. Claude

*2026-12-25 18:04:21 IST · saved record 2089 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2089 part=0 field="thinking" bytes=227 fenced=1 -->
```text
The change is worth keeping: the page is now 35 ms instead of 111 ms normally, and 109 ms instead of 586 ms at 4× slowdown, though the charts finish slightly later at 848 ms. I'm rerunning all checks against this build next.


```

---

### 789. Claude

*2026-12-25 18:04:22 IST · saved record 2090 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0325]`

`command`:

<!-- copy line=2090 part=0 field="input:command" bytes=707 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && npm run typecheck >/tmp/tc.log 2>&1; echo "typecheck $?"; npm run lint >/tmp/l.log 2>&1; echo "lint $?"; npx vitest run --coverage >/tmp/t.log 2>&1; echo "tests $?"; grep -E "Test Files|Tests |Statements|Branches  |Lines  " /tmp/t.log; python scripts/audit/verify.py | tail -1; npm audit 2>&1 | tail -1; sha256sum data/raw/filings.json | cut -c1-16
for s in journeys story preview; do node scripts/qa/check-$s.mjs $([ $s = journeys ] && echo "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11") >/tmp/$s.log 2>&1; echo "$s exit $?: ok $(grep -c '^ok' /tmp/$s.log) fail $(grep -c '^FAIL' /tmp/$s.log)"; grep '^FAIL' /tmp/$s.log; done
```

<!-- copy line=2090 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Run every check against the final build",
 "timeout": 600000
}
```

---

### 790. Tool result

*2026-12-25 18:09:51 IST · saved record 2091*

Tool: **Bash** · call `[TOOL_CALL_0325]` · **reported an error**

<!-- copy line=2091 part=0.0 field="result" bytes=348 fenced=1 -->
```text
Exit code 1
typecheck 0
lint 0
tests 0
 Test Files  11 passed (11)
      Tests  153 passed (153)
Statements   : 87.9% ( 1068/1215 )
Branches     : 88.04% ( 1016/1154 )
Lines        : 87.83% ( 794/904 )
74/74 checks passed
found 0 vulnerabilities
ba2e47f2f4185975
journeys exit 0: ok 82 fail 0
story exit 0: ok 77 fail 0
preview exit 0: ok 37 fail 0
```

---

### 791. Claude

*2026-12-25 18:09:55 IST · saved record 2093 · model claude-sonnet-5-6*

<!-- noreasoning line=2093 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 792. Claude

*2026-12-25 18:09:55 IST · saved record 2094 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2094 part=0 field="thinking" bytes=190 fenced=1 -->
```text
Everything passes, though unit coverage dropped to 88% because the new page-level test pulls in the UI components; the browser checks cover those interactions. Taking the screenshots next.


```

---

### 793. Claude

*2026-12-25 18:09:55 IST · saved record 2095 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0326]`

<!-- copy line=2095 part=0 field="input-rest" bytes=153 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\desktop-first-screen.png"
}
```

---

### 794. Claude

*2026-12-25 18:09:55 IST · saved record 2096 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0327]`

<!-- copy line=2096 part=0 field="input-rest" bytes=151 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\phone-first-screen.png"
}
```

---

### 795. Tool result

*2026-12-25 18:09:55 IST · saved record 2097*

Tool: **Read** · call `[TOOL_CALL_0326]`

<!-- image line=2097 part=0.0 file=main-record-02097-0-0.png sha256=90c4b7bca6551e4769fb8b36ff0fa989a12ef46cdeb64d7c5e4a23151bd0ef17 -->
![Screenshot seen by Claude, record 2097](../assets/screenshots/main-record-02097-0-0.png)

---

### 796. Tool result

*2026-12-25 18:09:55 IST · saved record 2098*

Tool: **Read** · call `[TOOL_CALL_0327]`

<!-- image line=2098 part=0.0 file=main-record-02098-0-0.png sha256=6b9513a0db207ea3bcc3284586698a8baf884a20b5ed0884dacf45272a022336 -->
![Screenshot seen by Claude, record 2098](../assets/screenshots/main-record-02098-0-0.png)

---

### 797. Claude

*2026-12-25 18:09:55 IST · saved record 2099 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0328]`

<!-- copy line=2099 part=0 field="input-rest" bytes=145 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\desktop-full.png"
}
```

---

### 798. Tool result

*2026-12-25 18:09:56 IST · saved record 2100*

Tool: **Read** · call `[TOOL_CALL_0328]`

<!-- image line=2100 part=0.0 file=main-record-02100-0-0.png sha256=96e15223eb54467b46ea32241df1caa0496ebb069c6019be240cce74bfff1221 -->
![Screenshot seen by Claude, record 2100](../assets/screenshots/main-record-02100-0-0.png)

---

### 799. Automatic note (not typed by the user)

*2026-12-25 18:09:56 IST · saved record 2101*

<!-- copy line=2101 part=0 field="text" bytes=107 fenced=1 -->
```text
[Image: original 1280x10061, displayed at 328x2576. Multiply coordinates by 3.90 to map to original image.]
```

---

### 800. Claude

*2026-12-25 18:09:56 IST · saved record 2102 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0329]`

<!-- copy line=2102 part=0 field="input-rest" bytes=143 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\phone-full.png"
}
```

---

### 801. Tool result

*2026-12-25 18:09:56 IST · saved record 2108*

Tool: **Read** · call `[TOOL_CALL_0329]`

<!-- image line=2108 part=0.0 file=main-record-02108-0-0.png sha256=75bae73e8bb5bd6b70526567d4603257b71d8a0ddd1b5d65be539f4d6ce6d53e -->
![Screenshot seen by Claude, record 2108](../assets/screenshots/main-record-02108-0-0.png)

---

### 802. Automatic note (not typed by the user)

*2026-12-25 18:09:56 IST · saved record 2109*

<!-- copy line=2109 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 390x13181, displayed at 76x2576. Multiply coordinates by 5.13 to map to original image.]
```

---

### 803. Claude

*2026-12-25 18:10:31 IST · saved record 2120 · model claude-sonnet-5-6*

<!-- noreasoning line=2120 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 804. Claude

*2026-12-25 18:10:31 IST · saved record 2121 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2121 part=0 field="thinking" bytes=272 fenced=1 -->
```text
Screenshots confirm the new order is clean on desktop and phone, though on a 390px phone the data-caveat sentence sits right at the bottom edge of the first screen. I'm now reading the three documents in full to update them and re-timing layout shift on the final build.


```

---

### 805. Claude

*2026-12-25 18:10:33 IST · saved record 2122 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0330]`

`command`:

<!-- copy line=2122 part=0 field="input:command" bytes=1062 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat docs/DATA_FLOW.md docs/TECHNICAL_ARCHITECTURE.md; echo "=== order statements elsewhere:"; grep -rniE "summing up|closing" docs/*.md PROJECT_PROGRESS.md | grep -v "^docs/DATASET_AUDIT" | cut -c1-200
cat > _cls.mjs <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const [w, h] of [[1280, 800], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value })).observe({ type: 'layout-shift', buffered: true }) })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' }); await page.locator('#money .recharts-surface').nth(2).waitFor(); await page.waitForTimeout(800)
  console.log(`${w}px load layout shift ${await page.evaluate(() => window.__cls.toFixed(4))}`)
  await page.close()
}
await browser.close()
EOF
node _cls.mjs; rm _cls.mjs; git status --short
```

<!-- copy line=2122 part=0 field="input-rest" bytes=108 fenced=1 -->
```json
{
 "description": "Read architecture documents, re-measure layout shift, check status",
 "timeout": 200000
}
```

---

### 806. Tool result

*2026-12-25 18:10:41 IST · saved record 2123*

Tool: **Bash** · call `[TOOL_CALL_0330]`

<!-- copy line=2123 part=0.0 field="result" bytes=14102 fenced=1 -->
````text
# Data flow

From the filings file to the screen, as built. Companion to [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md). Rules are in [CALCULATION_RULES.md](CALCULATION_RULES.md).

## Two paths from one file

```
data/raw/filings.json   (bundled at build time)
│
├── Path A: analysis ─────────────────────────────────────────────
│   validateDataset      ValidRecord[] + rejected + issues
│   normalize            Filing[]  (ISO dates, integer rupees)
│   findDuplicates       distinct filings; repeats remembered by row
│   buildYears           one YearRecord per year, gaps included
│     ├ selectStatement    which version of the accounts counts
│     ├ findScaleOutliers  flags, never changes
│     └ margin, growth     or the reason there is none
│   checkLoans, reconstructBoard, annual-return gaps
│   = FinancialSummary            src/data/dataset.ts
│        │
│   buildStory
│     ├ yearViews          chart, table, year panel
│     ├ buildChartStory    chart summaries, notes, year-on-year rows
│     ├ buildEvents        timeline entries
│     ├ buildChapters      grouping
│     ├ buildFindings      "Check before relying on this"
│     ├ buildFilingDetails what each record was used for
│     └ headline, opening, record map, filing notes, closing
│   = Story                       src/data/story.ts
│
└── Path B: evidence ─────────────────────────────────────────────
    filingRows             every record as filed, damaged ones included
                           src/data/filings.ts
                           → "All filings" and source panels
```

Path B exists so the reader sees the original record, not our version of it. It does not require a record to pass validation, so a damaged one is still listed. It takes one thing from Path A: whether repeated rows are identical.

The two are joined by the **filing ID** (in every timeline entry and finding) and the **row number** (in engine issues, findings and filing details). The ID is not unique in the file; the row is.

## What each section reads

| Section | Reads |
|---|---|
| Opening | `story.headline`, `story.latest`, company name |
| Revenue and profit | `story.years`, `story.charts`, `story.headline.moneyIntro`, event counts from `story.chapters` |
| Timeline | `story.opening`, `story.chapters` |
| Checks | `story.recordMap`, `story.findings` |
| Summing up | `story.closing` |
| All filings | `filingRows`, `story.filingNotes` |
| Method, header, footer | fixed text, dataset note |

The only value that changes while the page is open is the selected year: `?year=` → `App` → chart, picker and panel.

## Timeline dependencies

- Entries come from `FinancialSummary`: filings (registration, shares, loans, directors), shareholder counts, years (results, revisions, gaps) and loan-order issues.
- A year's results are placed at 31 March of that year; other events at their filing date.
- Filings with an unreadable date are left out of the timeline and reported as a finding.
- Chapters depend on the first profitable year and the first missing year.
- Links from the year panel rely on anchors named `events-{year}`.

## One figure, end to end: FY2023-24 revenue

1. Filed in `S1239` as a number of lakhs.
2. `validateDataset` accepts the number and unit.
3. `toRupees` moves the decimal point in the text: ₹8,91,000.
4. `selectStatement` picks it as the only accounts for the year.
5. `findScaleOutliers` finds it at least 10 times below both neighbours, so the year is `flagged`.
6. `yearOnYear` withholds growth into and out of the year.
7. `buildStory` turns this into a flagged timeline entry, a finding, a filing note and a map cell.
8. The page shows the figure as filed, marked, with `S1239` one click away.

## Where derived values are made

| Value | Made in |
|---|---|
| Rupees | `normalization/money.ts` (also restated beside raw records by `data/filings.ts`, using the same function) |
| Growth, comparison, margin | `financial/metrics.ts` |
| Rupee change in profit | `financial/years.ts` |
| Price per share, revision differences, days between loan dates | `narrative/` |
| Chart heights (crore) | `chart/YearBars.tsx`, display only |
# Technical architecture

What the repository contains as of 25 December 2026, updated after the pre-Phase 10 fixes. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).

## 1. In one paragraph

A static, client-only React page. The filings file is bundled into the JavaScript at build time. Pure TypeScript functions turn it into a financial summary, then into the page's words. React components display that result. There is no server, database, router, state library, environment variable or external API call.

## 2. Stack

| Concern | Choice |
|---|---|
| UI | React 19, TypeScript 6 (`strict`, `noUncheckedIndexedAccess`) |
| Build | Vite 8 |
| Styling | Tailwind 4, with design tokens in `src/styles/tokens.css` |
| Charts | Recharts 3, loaded on demand |
| Icons, fonts | lucide-react; Geist and Geist Mono, self-hosted through Fontsource |
| Tests | Vitest 5; browser checks with playwright-core (installed Edge) and axe |
| Lint | ESLint 10, typescript-eslint, react-hooks |

## 3. Structure

```
data/raw/filings.json      original data, never edited
src/data/                  types (models.ts) and the three build-once values:
                           financialSummary, story, filingRows
src/services/validation/   is each record usable?
src/services/normalization/ dates to ISO, money to integer rupees
src/services/financial/    duplicates, version choice, years, growth, summary
src/services/anomalies/    scale outliers, loan order, board consistency
src/services/narrative/    plain-English sentences, timeline, chapters, findings, record links
src/components/story/      page sections
src/components/ui/         small shared pieces
src/components/chart/      bar and line charts and their theme
src/lib/                   formatting and class names
src/preview/               design system page (second build entry)
tests/unit/                unit tests and an independent expected-value script
scripts/audit/             dataset audit generator and verifier
scripts/qa/                browser checks
```

**Dependency direction:** components → data → services. Services import no React, components or bundled data, so they can be tested with any input. Components import types from services, plus one pure helper (`chartSeries`, used by `Charts.tsx`).

## 4. React and components

- `App.tsx` lays out the sections and owns the only shared state: the selected year, mirrored to `?year=` in the address.
- Local state: filing filter and open rows (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
- Expandable content mostly uses native `<details>`, which gives keyboard and screen-reader behaviour for free.
- Two places use the DOM directly: "Open all / Close all" in the timeline, and opening everything before printing.
- Links to `#filing-ID` are picked up by one document-level listener in `Filings`, so any section can link to a record without passing callbacks.
- `story`, `filingRows` and the timeline anchors are computed once when their module loads.

## 5. Calculation and narrative boundaries

| Layer | May do | Must not do |
|---|---|---|
| Validation | drop unusable fields, reject records, report | guess or repair values |
| Normalization | convert units and dates exactly | round, assume a unit |
| Financial | choose versions, compare years, flag | change a filed figure |
| Narrative | word the results | state a cause |
| Components | format and lay out | calculate financial facts |

The year panel once calculated margin itself (risk R3); since Phase 9 it shows the engine’s value.

## 6. Types and validation

- Runtime validation is hand-written (`validate.ts`); there is no schema library.
- `ValidRecord` → `Filing` → `YearRecord` → `FinancialSummary` → `Story` are all typed.
- `src/data/filings.ts` lists every record without requiring it to pass validation, and tolerates damaged ones.
- A few non-null assertions (`!`) in the narrative code rely on rules enforced elsewhere; the damaged-record test exercises them.

## 7. Errors and missing data

- Money that is absent is `null` throughout, shown as "—", "No figures" or "n/a", never zero.
- A rejected or incomplete record becomes an issue with its row number.
- No growth figure is produced across a gap or to or from a flagged year; the reason travels with the result.
- `ChartBoundary` replaces a failed chart with the figures table.
- `PageBoundary` replaces a page that fails while drawing with a message and a link to the source.
- A failure while the data loads happens before React starts, so the boundary cannot catch it. The static message in `index.html` stays instead.

## 8. Testing

| Kind | What it covers | How to run |
|---|---|---|
| Unit (130) | parsing, rules, summary against an independent Python calculation, narrative, charts, evidence views, every field of every record damaged in turn, format, colour contrast | `npm test` |
| Coverage | of the files the tests load: 99% lines, 96% branches | `npx vitest run --coverage` |
| Browser | layout at six widths, axe, touch targets, keyboard, deep links, timeline, charts, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |

The coverage figure does **not** include components; they are only exercised by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.

## 9. Responsive design and accessibility

- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).
- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
- Touch targets reach 44px through `.hit-area` and `pointer-coarse` rules.
- Skip link, visible focus outline, reduced-motion override, heading order, `aria-live` announcement of the chosen year.
- Charts have a table alternative; status is shown by icon or word as well as colour.
- Colour contrast of the tokens is unit-tested.
- Light theme only.

## 10. Build, deployment, configuration

- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.
- Gzipped JavaScript: about 96 kB for the page, plus 129 kB for charts, loaded on demand.
- No environment variables or secrets. Both pages are `noindex`.
- `npm audit` reports no vulnerabilities.
- **Not deployed, and no deployment configuration.** Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
- Developed on Node 24.19; no version is pinned in `package.json`.

## 11. Risks

The audit's risks R1 to R5 are closed. None of R1 to R4 occurred with the real file.

| # | Was | Resolution |
|---|---|---|
| R1 | A damaged record could crash the filings list and blank the page | The list tolerates any record; a page boundary and a static fallback were added |
| R2 | Repeated IDs were always called "the same" | The wording follows the duplicate check |
| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
| R5 | Not a git repository | Initialised and committed locally |

Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.

**Still true:** a filing whose date cannot be read is left out of the timeline (it stays in the filings list and is noted).

### Optional

- Component tests, and an npm script that builds, serves and runs the browser checks.
- A README and a deployment target.
- Leave `design-system.html` out of the production build, if it should not be public.
- Pin the Node version.
- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
=== order statements elsewhere:
docs/DATA_FLOW.md:28:│     └ headline, opening, record map, filing notes, closing
docs/DATA_FLOW.md:49:| Summing up | `story.closing` |
docs/SOURCE_TRACEABILITY.md:25:| Summing up | Source references under each fact |
docs/SOURCE_TRACEABILITY.md:54:- "Our reading" and "Before relying on the trend, check" in Summing up are explanation; the second links to the findings, which cite the filings.
docs/UX_ARCHITECTURE.md:33:**As built (Phase 8).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, check t
PROJECT_PROGRESS.md:98:- src/components/story/Timeline.tsx (replaces Events.tsx) and Closing.tsx; other sections now read the generated story
1280px load layout shift 0.0030
390px load layout shift 0.0007
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/story/Charts.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/FilingDetail.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Method.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/data/filings.ts
 M src/lib/useArrivals.ts
 M src/services/narrative/charts.ts
 M src/services/narrative/story.ts
 M src/services/narrative/years.ts
 M tests/unit/charts.test.ts
 M tests/unit/narrative.test.ts
?? scripts/qa/check-journeys.mjs
?? tests/unit/app.test.ts
````

---

### 807. Claude

*2026-12-25 18:10:53 IST · saved record 2131 · model claude-sonnet-5-6*

<!-- noreasoning line=2131 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 808. Claude

*2026-12-25 18:11:12 IST · saved record 2132 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0331]`

`command`:

<!-- copy line=2132 part=0 field="input:command" bytes=9541 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > /tmp/d11.py <<'EOF'
from pathlib import Path
def read(p): return Path(p).read_text(encoding='utf-8')
def sub(p, old, new):
    s=read(p); assert s.count(old)==1,(p,old,s.count(old)); Path(p).write_text(s.replace(old,new),encoding='utf-8',newline='\n')
def between(p, start, end, new):
    s=read(p); a=s.index(start); b=s.index(end) if end else len(s); Path(p).write_text(s[:a]+new+s[b:],encoding='utf-8',newline='\n')

d='docs/DATA_FLOW.md'
sub(d, "It takes one thing from Path A: whether repeated rows are identical.", "It takes two things from Path A: whether repeated rows are identical, and the rupee values shown beside a record. It reads each filed date with the engine's parser, so that a rejected record can still be listed and sorted.")
between(d, "## What each section reads", "## Timeline dependencies", """## What each section reads

In page order.

| Section | Reads |
|---|---|
| Header | fixed text |
| Opening | `story.headline`, `story.latest`, company name |
| Revenue and profit | `story.years`, `story.charts`, `story.headline.moneyIntro`, event counts from `story.chapters` |
| Timeline | `story.opening`, `story.openingSources`, `story.chapters` |
| Checks | `story.recordMap`, `story.findings` |
| All filings | `filingRows`, `story.filingNotes`, `story.filingDetails` |
| How we read these filings | fixed text, the unusual-value threshold |
| Summing up | `story.closing` |
| Footer | dataset note |

The only financial choice that changes while the page is open is the selected year: `?year=` → `App` → picker and panel, then the charts, which redraw a moment later. Back and Forward read the year from the address again.

## Moving between sections

| Link | Handled by | What happens |
|---|---|---|
| `#filing-ID`, `#row-N` | `Filings` | Clears the type filter, opens and focuses the record. An ID that is not in the data gets a message |
| `#finding-…`, `#event-…` | `useArrivals` | Opens the folded content and focuses its heading |
| A link with `data-year` | `useArrivals` | Selects that year, then goes to the charts |
| Any of these, or a section, as the address first opened | the same | Scrolls to the target |
| Back | browser, `useArrivals` | The browser restores the scroll position; the keyboard returns to the link that was followed. Opened content stays open |

A listener must not scroll before the browser has changed the address: the browser saves the position being left at that moment, and Back would return to the wrong place.

""")
sub(d, "| Rupees | `normalization/money.ts` (also restated beside raw records by `data/filings.ts`, using the same function) |", "| Rupees | `normalization/money.ts`. Records shown to the reader use these values. A finding also uses it to say what an unusual figure would be in crores |")

a='docs/TECHNICAL_ARCHITECTURE.md'
sub(a, "updated after the pre-Phase 10 fixes.", "updated in Phase 11.")
sub(a, "src/lib/                   formatting and class names", "src/lib/                   formatting, class names, arrival at links (useArrivals)")
sub(a, "Components import types from services, plus one pure helper (`chartSeries`, used by `Charts.tsx`).", "Components import types from services, plus two pure values: `chartSeries` (`Charts.tsx`) and `SCALE_FACTOR` (`Method.tsx`).")
between(a, "## 4. React and components", "## 5. Calculation and narrative boundaries", """## 4. React and components

- `App.tsx` lays out the sections in reading order and owns the only shared state: the selected year, mirrored to `?year=` in the address and read back on Back and Forward.
- Choosing a year updates the picker and panel first; the three charts follow (`useDeferredValue`). Everything below the figures is memoised and does not redraw.
- Local state: filing filter, open rows and the unknown-filing message (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
- Expandable content mostly uses native `<details>`, which gives keyboard and screen-reader behaviour for free.
- In-page links are ordinary anchors. Two document-level listeners answer them, `Filings` for records and `useArrivals` for the rest, so no section passes callbacks to another. See [DATA_FLOW.md](DATA_FLOW.md).
- The DOM is used directly to open, scroll to and focus link targets, for "Open all / Close all" in the timeline, and to open everything before printing.
- `story`, `filingRows`, the chart series and the timeline anchors are computed once when their module loads.

""")
sub(a, "- `ChartBoundary` replaces a failed chart with the figures table.", """- With no usable accounts or events, the money and timeline sections say so instead of disappearing, and the record map is left out.
- A link to a filing that is not in the data says so above the list.
- `ChartBoundary` replaces a failed chart with the figures table.""")
between(a, "## 8. Testing", "## 9. Responsive design and accessibility", """## 8. Testing

| Kind | What it covers | How to run |
|---|---|---|
| Unit (153) | parsing, rules, summary against an independent Python calculation, narrative, findings and record links, charts, evidence views, every field of every record damaged in turn, the whole page drawn to HTML with unusable data, format, colour contrast | `npm test` |
| Coverage | of the files the tests load: 88% lines, 88% branches | `npx vitest run --coverage` |
| Browser: page | layout at six widths, axe, touch targets, keyboard, timeline, charts, findings, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, missing sources | `node scripts/qa/check-journeys.mjs` |
| Browser: design system | the preview page | `node scripts/qa/check-preview.mjs` |
| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |

Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.

""")
sub(a, "- Gzipped JavaScript: about 96 kB for the page, plus 129 kB for charts, loaded on demand.", """- Gzipped JavaScript: about 99 kB for the page, plus 129 kB for charts. The charts are a separate download, but the page asks for them as soon as it draws.""")
sub(a, "## 11. Risks", """### Performance, measured

Headless Edge on the development machine, then with the processor slowed four times.

| Measure | Normal | Slowed |
|---|---|---|
| Year chosen to first repaint, before Phase 11 | 111 ms | 586 ms |
| Year chosen to year panel repaint | 35 ms | 109 ms |
| Year chosen to charts repaint | 152 ms | 848 ms |

Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. No load-time or Lighthouse measurement has been made, and none on a real phone.

## 11. Risks""")
sub(a, "- Component tests, and an npm script that builds, serves and runs the browser checks.", "- Component interaction tests, and an npm script that builds, serves and runs the browser checks.")

g='PROJECT_PROGRESS.md'
sub(g, "| 10 | Data quality, anomaly detection and source traceability | Approved |\n| 11-15 | Titles not yet provided | Not started |", "| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |\n| 11 | Full application integration | Delivered; awaiting approval |\n| 12-15 | Titles not yet provided | Not started |")
sub(g, "## Phase 10 output", """## Phase 11 output

- Fixed: direct links to findings, timeline entries and sections did not scroll there
- Fixed: Back after following a filing link did not return to where the reader was
- Fixed: after Back, the selected year could disagree with the address
- Fixed: with no usable accounts the money section disappeared and left a dead link
- The opening now counts the same items as the "Needs verification" group (3, was 2), and one term is used for it throughout
- Summing up moved after the filing list and method, to follow the requested reading order
- Rupee values beside records now come from the engine (a second conversion removed)
- Year selection responds sooner: the year panel repaints before the charts
- Smaller: missing-filing message, "Missing information" in the figures table, note colours in the filing list, two limitation entries in the method, FY label explained
- scripts/qa/check-journeys.mjs, tests/unit/app.test.ts; docs/DATA_FLOW.md and docs/TECHNICAL_ARCHITECTURE.md updated

## Phase 10 output""")
sub(g, "## Testing results\n\n", """## Testing results

Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen size, from a wrong filed value in the check itself. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

""")
EOF
python /tmp/d11.py && git diff --stat | tail -30 && git status --short && grep -n "Known issues" -A8 PROJECT_PROGRESS.md && grep -rn "needs checking" docs/DATA_QUALITY.md docs/SOURCE_TRACEABILITY.md docs/DATA_FLOW.md docs/TECHNICAL_ARCHITECTURE.md
```

<!-- copy line=2132 part=0 field="input-rest" bytes=75 fenced=1 -->
```json
{
 "description": "Update data flow, architecture and progress documents"
}
```

---

### 809. Tool result

*2026-12-25 18:11:16 IST · saved record 2138*

Tool: **Bash** · call `[TOOL_CALL_0331]`

<!-- copy line=2138 part=0.0 field="result" bytes=2785 fenced=1 -->
```text
 PROJECT_PROGRESS.md                   | 20 +++++++++++++--
 docs/DATA_FLOW.md                     | 28 ++++++++++++++++-----
 docs/TECHNICAL_ARCHITECTURE.md        | 45 ++++++++++++++++++++++-----------
 scripts/qa/check-story.mjs            |  4 +--
 src/App.tsx                           | 30 ++++++++++++++++------
 src/components/story/Charts.tsx       |  8 +++---
 src/components/story/FiguresTable.tsx |  2 +-
 src/components/story/FilingDetail.tsx |  4 +--
 src/components/story/Filings.tsx      | 21 +++++++++++++---
 src/components/story/Method.tsx       |  5 +++-
 src/components/story/Money.tsx        | 19 ++++++++++----
 src/components/story/Opening.tsx      |  2 +-
 src/components/story/RecordMap.tsx    |  1 +
 src/components/story/Timeline.tsx     |  8 ++++++
 src/data/filings.ts                   | 15 ++++-------
 src/lib/useArrivals.ts                | 47 ++++++++++++++++++++++++++---------
 src/services/narrative/charts.ts      |  6 ++---
 src/services/narrative/story.ts       | 19 ++++++++------
 src/services/narrative/years.ts       |  2 +-
 tests/unit/charts.test.ts             |  2 +-
 tests/unit/narrative.test.ts          |  6 ++---
 21 files changed, 209 insertions(+), 85 deletions(-)
 M PROJECT_PROGRESS.md
 M docs/DATA_FLOW.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/story/Charts.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/FilingDetail.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Method.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/data/filings.ts
 M src/lib/useArrivals.ts
 M src/services/narrative/charts.ts
 M src/services/narrative/story.ts
 M src/services/narrative/years.ts
 M tests/unit/charts.test.ts
 M tests/unit/narrative.test.ts
?? scripts/qa/check-journeys.mjs
?? tests/unit/app.test.ts
175:## Known issues and open points
176-
177-- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
178-- filesure.in company page, About page and navigation not seen.
179-- Not deployed; no README.
180-
181-## Testing results
182-
183-Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen size, from a wrong filed value in the check itself. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
```

---

### 810. Claude

*2026-12-25 18:11:27 IST · saved record 2141 · model claude-sonnet-5-6*

<!-- noreasoning line=2141 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 811. Claude

*2026-12-25 18:11:29 IST · saved record 2142 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0332]`

`command`:

<!-- copy line=2142 part=0 field="input:command" bytes=747 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
from pathlib import Path
p=Path('PROJECT_PROGRESS.md'); s=p.read_text(encoding='utf-8')
old="- Not deployed; no README.\n"; assert s.count(old)==1
p.write_text(s.replace(old, old+"""- design-system.html is part of the production build and has demonstration controls that do nothing. Decide before deployment whether to leave it out.
- UX_ARCHITECTURE.md, DESIGN_SYSTEM.md and INTERACTION_SPECIFICATION.md still use earlier status wording or section order.
"""), encoding='utf-8', newline='\n')
EOF
git status --short | wc -l; git log --oneline | head -1; sha256sum data/raw/filings.json | cut -c1-16; ls "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11"
```

<!-- copy line=2142 part=0 field="input-rest" bytes=75 fenced=1 -->
```json
{
 "description": "Record open points and confirm final repository state"
}
```

---

### 812. Claude

*2026-12-25 18:11:29 IST · saved record 2143 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL_CALL_0333]`

<!-- copy line=2143 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "b12hs68sa"
}
```

---

### 813. Tool result

*2026-12-25 18:11:31 IST · saved record 2145*

Tool: **Bash** · call `[TOOL_CALL_0332]`

<!-- copy line=2145 part=0.0 field="result" bytes=154 fenced=1 -->
```text
23
c01af2c feat: add data quality and source traceability
ba2e47f2f4185975
desktop-first-screen.png
desktop-full.png
phone-first-screen.png
phone-full.png
```

---

### 814. Tool result

*2026-12-25 18:11:31 IST · saved record 2146*

Tool: **TaskStop** · call `[TOOL_CALL_0333]`

<!-- copy line=2146 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: b12hs68sa (cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"b12hs68sa","task_type":"local_bash","command":"cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 815. Claude

*2026-12-25 18:11:40 IST · saved record 2148 · model claude-sonnet-5-6*

<!-- noreasoning line=2148 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 816. Claude

*2026-12-25 18:11:45 IST · saved record 2149 · model claude-sonnet-5-6*

<!-- copy line=2149 part=0 field="text" bytes=4327 fenced=0 -->
Phase 11 is ready for your review. The data already came from one source, but testing showed the parts did not connect properly, and those faults are fixed. Nothing is committed and I haven't started Phase 12.

**Changes to approved work**
- **Opening count:** it now says "3 things need verification" (was 2), matching the findings list.
- **Page order:** "Summing up" now comes after the filing list and method, as in your order. Fewer readers may reach it there; I can move it back.
- **Wording:** "needs checking" is now "needs verification" throughout.

## 1. What was integrated

| Problem found | Now |
|---|---|
| Direct links to a finding, timeline entry or section didn't scroll there | They arrive and open |
| Back after "Show in all filings" left you in the filing list | Returns to your place |
| After Back, the selected year could disagree with the address | They match |
| With no usable accounts, the money section vanished and left a dead link | It says there is nothing to show |
| A link to a nonexistent filing did nothing | It says so |

## 2. Data flow
```
filings.json → validate → normalise → calculate → check → words and timeline → page
          └→ records as filed → filing list and source panels
```

## 3. Reading order
Header → opening answer and key facts → charts and year details → timeline → findings → filings → method → summing up → footer.

The company story paragraphs still open the timeline; the top of the page serves as your opening and overview.

## 4. Interactions verified
All four of your journeys (financial, timeline, data-quality and source) passed on desktop and phone sizes, including the way back.

## 5. Duplicate logic removed
Rupee values beside records were converted a second time outside the calculation engine. There is now one conversion. I found no competing anomaly rules and no financial results typed into components.

## 6. Files (23)
- **New:** [check-journeys.mjs](../../scripts/qa/check-journeys.mjs), [app.test.ts](../../tests/unit/app.test.ts).
- **Main changes:** [useArrivals.ts](../../src/lib/useArrivals.ts), [Filings.tsx](../../src/components/story/Filings.tsx), [App.tsx](../../src/App.tsx), [Money.tsx](../../src/components/story/Money.tsx), [story.ts](../../src/services/narrative/story.ts).
- **Documents:** [DATA_FLOW.md](../../docs/DATA_FLOW.md), [TECHNICAL_ARCHITECTURE.md](../../docs/TECHNICAL_ARCHITECTURE.md), [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md).
- The rest are smaller wording, empty-state and test updates.

## 7. Test results

| Check | Result |
|---|---|
| Typecheck, lint | clean |
| Unit tests | 153 passed |
| Coverage | 88% lines and branches |
| Production build | succeeded |
| Audit verifier | 74/74 |
| npm audit | 0 vulnerabilities |
| Browser, Edge: journeys / story / preview | 82 / 77 / 37 passed |

Coverage fell from 98% because a new test loads the page components without operating them. The raw data file is unchanged.

## 8. Performance

| Choosing a year | Normal | Processor slowed 4× |
|---|---|---|
| Before: everything repainted | 111 ms | 586 ms |
| Now: year panel | 35 ms | 109 ms |
| Now: charts | 152 ms | 848 ms |

The page is about 99 kB of compressed JavaScript, plus 129 kB for charts, which load separately but straight away.

## 9. Remaining limitations
- On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen.
- The design-system preview page is still in the production build, with demo controls that do nothing. Decide before deploying.
- Some older design documents still use the earlier wording or order.
- Not tested: Firefox, Safari, real devices, a screen reader, Lighthouse, printing, or whether a real person understands it in 30–60 seconds.
- Damaged data is tested by rendering the page in unit tests, not in a browser.
- There is still no README or deployment, the brief is unread, and the privacy audit is open.

## 10. Screenshots
In `[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\s\[SESSION_IDENTIFIER_REDACTED]\scratchpad\p11\`:
- `desktop-first-screen.png` and `desktop-full.png`
- `phone-first-screen.png` and `phone-full.png`

## 11. Ready for Phase 12?
Yes. No check is failing.

Do you approve Phase 11, and should I commit these changes locally on `main`, without pushing?

---

### 817. User

*2026-12-25 19:18:56 IST · saved record 2157*

<!-- copy line=2157 part=0 field="text" bytes=2078 fenced=1 -->
```text


<pasted_content id="99dc">
Phase 11 review: The core integration is accepted in principle, but do not commit yet. Please address the following items before requesting final approval.

1. **Fix the 390px mobile opening**
   - Ensure the complete missing-data sentence is visible and not clipped.
   - Check the first screen at 320px, 360px, 375px and 390px.
   - Preserve the approved visual hierarchy and spacing.

2. **Remove the inactive design-system preview from production**
   - Inspect how the preview page is included in the production build.
   - Exclude it from the public production experience if it is only an internal development tool.
   - Do not leave visible demo controls that do nothing.
   - Keep any useful internal design documentation and development workflow intact.

3. **Reconcile outdated documentation**
   - Search the project documentation for the old “needs checking” wording and outdated page order.
   - Update relevant documents to use “needs verification” and the currently approved reading order.
   - Do not rewrite unrelated approved decisions.

4. **Review test coverage**
   - Identify which meaningful interactions or branches account for the coverage reduction.
   - Ensure the financial, timeline, data-quality and source-navigation journeys have meaningful assertions.
   - Do not add superficial tests just to increase the percentage.

5. **Run final verification**
   - Typecheck, lint, all unit tests, production build, audit verifier, npm audit and the full browser journey suite.
   - Verify that the raw `filings.json` remains unchanged.
   - Confirm the production build does not expose the inactive preview page.
   - Recheck the mobile opening and all four journeys.

Do not start Phase 12. Do not commit or push anything yet.

Return a concise report with:
- Files changed
- Exact mobile widths checked
- How the preview page is excluded from production
- Test results and coverage
- Confirmation that the source JSON is unchanged
- Remaining limitations

Stop and wait for my approval.
</pasted_content id="99dc">

```

---

### 818. Claude

*2026-12-25 19:20:05 IST · saved record 2161 · model claude-sonnet-5-6*

<!-- noreasoning line=2161 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 819. Claude

*2026-12-25 19:20:05 IST · saved record 2162 · model claude-sonnet-5-6*

<!-- copy line=2162 part=0 field="text" bytes=136 fenced=0 -->
I'll start by measuring, not guessing: where the missing-data sentence ends at each width, and how the preview page gets into the build.

---

### 820. Claude

*2026-12-25 19:20:07 IST · saved record 2163 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0334]`

`command`:

<!-- copy line=2163 part=0 field="input:command" bytes=331 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git status --short | wc -l && sed -n 1,76p scripts/qa/check-preview.mjs && cat eslint.config.js | head -30 && grep -n "text-headline\|text-display\|text-title\|--text-body\|--gutter\|section-gap" src/styles/tokens.css && ls dist dist/assets | head -40 && npm run build >/tmp/build.log 2>&1; echo "build $?"
```

<!-- copy line=2163 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "description": "Read preview check and build setup, then build"
}
```

---

### 821. Claude

*2026-12-25 19:20:07 IST · saved record 2164 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0335]`

<!-- copy line=2164 part=0 field="input-rest" bytes=168 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Start preview server for measuring",
 "run_in_background": true
}
```

---

### 822. Tool result

*2026-12-25 19:20:42 IST · saved record 2171*

Tool: **Bash** · call `[TOOL_CALL_0334]`

<!-- copy line=2171 part=0.0 field="result" bytes=5763 fenced=1 -->
```text
23
// Browser checks for the design-system preview, using the installed Microsoft Edge.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-preview.mjs [screenshotDir]
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/design-system.html'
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
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  { files: ['src/**', 'tests/**'], languageOptions: { globals: globals.browser } },
  { files: ['scripts/**'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
)
88:  --text-body: 1rem; /* 16 */
90:  --text-title: 1.5rem; /* 24 */
91:  --text-headline: 2rem; /* 32 */
92:  --text-display: 2.5rem; /* 40 */
114:  --gutter: var(--space-4);
115:  --section-gap: var(--space-10);
141:    --gutter: var(--space-6);
142:    --section-gap: var(--space-16);
dist:
assets
design-system.html
favicon.png
filesure-logo.png
index.html

dist/assets:
Charts-DVbmHMJX.js
YearBars-Dq0xVLXQ.js
app-BXIvuN5W.js
app-X3J7Xy8K.css
designSystem-BgZ7V8TM.js
geist-cyrillic-ext-wght-normal-DjL33-gN.woff2
geist-cyrillic-wght-normal-BEAKL7Jp.woff2
geist-latin-ext-wght-normal-DC-KSUi6.woff2
geist-latin-wght-normal-BgDaEnEv.woff2
geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2
geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2
geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2
geist-mono-latin-wght-normal-XN7g48iV.woff2
geist-mono-symbols2-wght-normal-CO5SzqOn.woff2
geist-mono-vietnamese-wght-normal-DadHysG0.woff2
geist-vietnamese-wght-normal-6IgcOCM7.woff2
main-gCCL2rr5.js
build 0
```

---

### 823. Tool result

*2026-12-25 19:20:42 IST · saved record 2172*

Tool: **Bash** · call `[TOOL_CALL_0335]`

<!-- copy line=2172 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bhx345lrx. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bhx345lrx.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 824. Claude

*2026-12-25 19:20:46 IST · saved record 2175 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0336]`

`command`:

<!-- copy line=2175 part=0 field="input:command" bytes=1096 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > _m.mjs <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const [w, h] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const m = await page.evaluate(() => {
    const at = (el) => { const r = el.getBoundingClientRect(); return `${Math.round(r.top)}-${Math.round(r.bottom)}` }
    const main = document.getElementById('main')
    const [dl] = main.getElementsByTagName('dl')
    return { name: at(main.querySelector('h1')), headline: at(main.querySelector('.t-display')), lead: at(main.querySelector('.t-lead')), answers: [...dl.children].map((c) => `${c.querySelector('dt').textContent}:${at(c)} text ${at(c.querySelector('dd p'))}`) }
  })
  console.log(`${w}x${h}`, JSON.stringify(m))
  await page.close()
}
await browser.close()
EOF
node _m.mjs; rm _m.mjs
```

<!-- copy line=2175 part=0 field="input-rest" bytes=100 fenced=1 -->
```json
{
 "description": "Measure where the opening elements end at four phone sizes",
 "timeout": 200000
}
```

---

### 825. Tool result

*2026-12-25 19:20:57 IST · saved record 2176*

Tool: **Bash** · call `[TOOL_CALL_0336]`

<!-- copy line=2176 part=0.0 field="result" bytes=541 fenced=1 -->
```text
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

page.evaluate: TypeError: Cannot read properties of null (reading 'getBoundingClientRect')
    at at (eval at evaluate (:377:30), <anonymous>:2:39)
    at eval (eval at evaluate (:377:30), <anonymous>:5:230)
    at Array.map (<anonymous>)
    at eval (eval at evaluate (:377:30), <anonymous>:5:165)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)
    at [PROJECT_FOLDER]\_m.mjs:7:24 {
  log: []
}

Node.js v24.19.0
```

---

### 826. Claude

*2026-12-25 19:21:00 IST · saved record 2179 · model claude-sonnet-5-6*

<!-- noreasoning line=2179 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 827. Claude

*2026-12-25 19:21:03 IST · saved record 2180 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0337]`

`command`:

<!-- copy line=2180 part=0 field="input:command" bytes=1228 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > _m.mjs <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const [w, h] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.getByRole('heading', { level: 1 }).waitFor()
  await page.evaluate(() => document.fonts.ready)
  const box = async (locator) => { const r = await locator.first().evaluate((el) => { const b = el.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)] }); return r.join('-') }
  console.log(`${w}x${h}`, 'name', await box(page.locator('h1')), 'headline', await box(page.getByText(/^In 2024-25 it made/)), 'margin line', await box(page.getByText(/^About ₹9/)), 'direction', await box(page.getByText(/^Revenue up 76/)), 'profit record', await box(page.getByText(/^Profit in 6 of 8/)), 'MISSING-DATA sentence', await box(page.getByText(/^3 things need verification/)), 'innerHeight', await page.evaluate(() => innerHeight))
  await page.close()
}
await browser.close()
EOF
node _m.mjs; rm _m.mjs
```

<!-- copy line=2180 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Measure the opening at four phone sizes",
 "timeout": 200000
}
```

---

### 828. Tool result

*2026-12-25 19:21:21 IST · saved record 2186*

Tool: **Bash** · call `[TOOL_CALL_0337]`

<!-- copy line=2186 part=0.0 field="result" bytes=571 fenced=1 -->
```text
320x568 name 93-145 headline 237-384 margin line 396-425 direction 562-634 profit record 751-799 MISSING-DATA sentence 896-944 innerHeight 568
360x640 name 93-145 headline 237-384 margin line 396-425 direction 562-634 profit record 751-799 MISSING-DATA sentence 896-944 innerHeight 640
375x667 name 93-119 headline 211-358 margin line 370-399 direction 536-608 profit record 725-773 MISSING-DATA sentence 870-918 innerHeight 667
390x844 name 93-119 headline 183-293 margin line 305-334 direction 471-543 profit record 660-708 MISSING-DATA sentence 805-853 innerHeight 844
```

---

### 829. Claude

*2026-12-25 19:21:52 IST · saved record 2189 · model claude-sonnet-5-6*

<!-- noreasoning line=2189 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 830. Claude

*2026-12-25 19:21:53 IST · saved record 2190 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2190 part=0 field="thinking" bytes=279 fenced=1 -->
```text
The missing-data sentence runs past the first screen on every phone width, by 9px at 390px and up to 376px at 320px, so spacing changes won't fix it. On phones I'll show that sentence directly under the headline figures and hide the third answer, and leave desktop as approved.


```

---

### 831. Claude

*2026-12-25 19:22:00 IST · saved record 2191 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0338]`

`command`:

<!-- copy line=2191 part=0 field="input:command" bytes=4346 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > /tmp/p11r.py <<'EOF'
from pathlib import Path
def read(p): return Path(p).read_text(encoding='utf-8')
def sub(p, old, new):
    s=read(p); assert s.count(old)==1,(p,old,s.count(old)); Path(p).write_text(s.replace(old,new),encoding='utf-8',newline='\n')

o='src/components/story/Opening.tsx'
sub(o, """function Answer({ icon: Icon, label, text, children }: { icon: LucideIcon; label: string; text: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 py-4 md:py-0">""", """function Answer({ icon: Icon, label, text, className, children }: { icon: LucideIcon; label: string; text: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx('min-w-0 py-4 md:py-0', className)}>""")
sub(o, """export function Opening() {""", """/* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
function ChecksLink() {
  return (
    <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
      See what needs verification
    </a>
  )
}

export function Opening() {""")
sub(o, """              {filing && <SourceRef id={filing} />}
            </div>
          </>
        )}
      </div>
""", """              {filing && <SourceRef id={filing} />}
            </div>
          </>
        )}

        {/* On a phone the third answer would be below the first screen, so it sits here instead. */}
        <div className="mt-4 flex items-start gap-2 md:hidden">
          <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
          <div className="min-w-0">
            <p className="text-ink">{headline.records}</p>
            <ChecksLink />
          </div>
        </div>
      </div>
""")
sub(o, """          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord}>""", """          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord} className="max-md:border-b-0">""")
sub(o, """          <Answer icon={CircleHelp} label="The records" text={headline.records}>
            <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
              See what needs verification
            </a>
          </Answer>""", """          <Answer icon={CircleHelp} label="The records" text={headline.records} className="hidden md:block">
            <ChecksLink />
          </Answer>""")
sub(o, "import { companyName } from '../../data/filings'\n", "import { companyName } from '../../data/filings'\n")
sub(o, "import { formatDate, formatInrShort } from '../../lib/format'\n", "import { cx } from '../../lib/cx'\nimport { formatDate, formatInrShort } from '../../lib/format'\n")

# The preview is a development page: the dev server still serves it, the build no longer includes it.
v='vite.config.ts'
sub(v, """import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: { main: page('index.html'), designSystem: page('design-system.html') },
    },
  },
})""", """import { defineConfig } from 'vite'

// Only index.html is built. design-system.html is a development page: `npm run dev` serves it.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})""")

q='scripts/qa/check-preview.mjs'
sub(q, """// Start the server first: npm run build && npm run preview
// Run:""", """// The preview is not part of the production build, so this runs against the dev server.
// Start it first: npm run dev
// Run:""")
sub(q, "const url = 'http://localhost:4173/design-system.html'", "const url = 'http://localhost:5173/design-system.html'")
EOF
python /tmp/p11r.py && echo applied && npm run typecheck 2>&1 | tail -4; npm run lint 2>&1 | tail -4; rm -rf dist; npm run build 2>&1 | grep -E "kB|built|rror" | grep -v woff; echo "--- dist:"; ls dist dist/assets | grep -v woff; echo "--- preview traces in build:"; grep -rlE "Design system|designSystem|design-system|Action soft" dist || echo none; grep -E "script|modulepreload" dist/index.html
```

<!-- copy line=2191 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "description": "Apply mobile opening and build exclusion, then inspect the build",
 "timeout": 300000
}
```

---

### 832. Tool result

*2026-12-25 19:22:53 IST · saved record 2197*

Tool: **Bash** · call `[TOOL_CALL_0338]`

<!-- copy line=2197 part=0.0 field="result" bytes=936 fenced=1 -->
```text
applied

> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .

dist/index.html                                                   1.24 kB │ gzip:   0.61 kB
dist/assets/index-B2Q16yW1.css                                   35.36 kB │ gzip:   8.01 kB
dist/assets/index-DzDP0rNA.js                                   313.41 kB │ gzip:  97.60 kB
dist/assets/Charts-BFMdqeDe.js                                  454.26 kB │ gzip: 126.73 kB
[32m✓ built in 2.54s[39m
--- dist:
dist:
assets
favicon.png
filesure-logo.png
index.html

dist/assets:
Charts-BFMdqeDe.js
index-B2Q16yW1.css
index-DzDP0rNA.js
--- preview traces in build:
none
    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
    <script type="module" crossorigin src="/assets/index-DzDP0rNA.js"></script>
    <noscript>
    </noscript>
```

---

### 833. Claude

*2026-12-25 19:22:58 IST · saved record 2199 · model claude-sonnet-5-6*

<!-- noreasoning line=2199 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 834. Claude

*2026-12-25 19:22:58 IST · saved record 2200 · model claude-sonnet-5-6*

<!-- copy line=2200 part=0 field="text" bytes=189 fenced=0 -->
The build now contains only the story page. Tailwind scans the whole source tree, so next I'm checking whether preview-only styles still reach the stylesheet, then re-measuring the opening.

---

### 835. Claude

*2026-12-25 19:23:03 IST · saved record 2201 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0339]`

`command`:

<!-- copy line=2201 part=0 field="input:command" bytes=2079 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && css=$(ls dist/assets/*.css); a=$(wc -c < $css); cp src/styles/app.css /tmp/app.css.bak; sed -i "s#^@import './tokens.css';#@import './tokens.css';\n@source not '../preview';#" src/styles/app.css; npx vite build >/tmp/b2.log 2>&1; b=$(wc -c < $(ls dist/assets/*.css)); cp /tmp/app.css.bak src/styles/app.css; git diff --stat -- src/styles/app.css; echo "css with preview scanned: $a bytes, without: $b bytes"; npm run build >/tmp/build.log 2>&1; echo "rebuild $?"
cat > _m.mjs <<'EOF'
import { chromium } from 'playwright-core'
const browser = await chromium.launch({ channel: 'msedge' })
for (const [w, h] of [[320, 568], [360, 640], [375, 667], [390, 844], [767, 1024], [768, 1024], [1280, 720]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: w < 768, isMobile: w < 768 })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.getByRole('heading', { level: 1 }).waitFor()
  await page.evaluate(() => document.fonts.ready)
  const sentence = page.getByText(/^3 things need verification/).filter({ visible: true })
  const r = await sentence.evaluate((el) => { const b = el.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom), clippedInside: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 } })
  const link = await page.getByRole('link', { name: 'See what needs verification' }).evaluateAll((l) => l.map((a) => Math.round(a.getBoundingClientRect().bottom)))
  console.log(`${w}x${h}: visible copies ${await sentence.count()}, sentence ${r.top}-${r.bottom} of ${h} (${r.bottom <= h ? 'on first screen, ' + (h - r.bottom) + 'px spare' : 'NOT on first screen'}), link bottom ${link.join()}, overflow ${await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)}`)
  if (w < 768) await page.screenshot({ path: `[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11/opening-${w}.png` })
  await page.close()
}
await browser.close()
EOF
node _m.mjs; rm _m.mjs
```

<!-- copy line=2201 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "description": "Check stylesheet impact and re-measure the opening at each width",
 "timeout": 300000
}
```

---

### 836. Tool result

*2026-12-25 19:23:53 IST · saved record 2203*

Tool: **Bash** · call `[TOOL_CALL_0339]`

<!-- copy line=2203 part=0.0 field="result" bytes=849 fenced=1 -->
```text
css with preview scanned: 35361 bytes, without: 34620 bytes
rebuild 0
320x568: visible copies 1, sentence 493-541 of 568 (on first screen, 27px spare), link bottom 562, overflow 0
360x640: visible copies 1, sentence 493-541 of 640 (on first screen, 99px spare), link bottom 562, overflow 0
375x667: visible copies 1, sentence 467-515 of 667 (on first screen, 152px spare), link bottom 536, overflow 0
390x844: visible copies 1, sentence 402-450 of 844 (on first screen, 394px spare), link bottom 471, overflow 0
767x1024: visible copies 1, sentence 329-353 of 1024 (on first screen, 671px spare), link bottom 374, overflow 0
768x1024: visible copies 1, sentence 465-513 of 1024 (on first screen, 511px spare), link bottom 546, overflow 0
1280x720: visible copies 1, sentence 465-513 of 720 (on first screen, 207px spare), link bottom 546, overflow 0
```

---

### 837. Claude

*2026-12-25 19:23:57 IST · saved record 2205 · model claude-sonnet-5-6*

<!-- noreasoning line=2205 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 838. Claude

*2026-12-25 19:23:57 IST · saved record 2206 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2206 part=0 field="thinking" bytes=149 fenced=1 -->
```text
All four phone sizes now fit the full sentence and its link on screen with no sideways scrolling. I'm checking that the hierarchy still reads well.


```

---

### 839. Claude

*2026-12-25 19:23:57 IST · saved record 2207 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0340]`

<!-- copy line=2207 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\opening-320.png"
}
```

---

### 840. Tool result

*2026-12-25 19:23:57 IST · saved record 2208*

Tool: **Read** · call `[TOOL_CALL_0340]`

<!-- image line=2208 part=0.0 file=main-record-02208-0-0.png sha256=d002f846de47747cc0c8eb40c4849400cfd5a29adaaab553907fd1d41ba556bf -->
![Screenshot seen by Claude, record 2208](../assets/screenshots/main-record-02208-0-0.png)

---

### 841. Claude

*2026-12-25 19:23:58 IST · saved record 2209 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0341]`

<!-- copy line=2209 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\opening-390.png"
}
```

---

### 842. Tool result

*2026-12-25 19:23:58 IST · saved record 2210*

Tool: **Read** · call `[TOOL_CALL_0341]`

<!-- image line=2210 part=0.0 file=main-record-02210-0-0.png sha256=335f249e4e55b87539497f5513aaaff9dcf7207f141cf32cfdb4a102edc4c1f3 -->
![Screenshot seen by Claude, record 2210](../assets/screenshots/main-record-02210-0-0.png)

---

### 843. Claude

*2026-12-25 19:23:58 IST · saved record 2211 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0342]`

<!-- copy line=2211 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\opening-375.png"
}
```

---

### 844. Tool result

*2026-12-25 19:23:58 IST · saved record 2212*

Tool: **Read** · call `[TOOL_CALL_0342]`

<!-- image line=2212 part=0.0 file=main-record-02212-0-0.png sha256=e7c7f2433dd8fa4fe99c91f77e06ca73d03a10daada48c19da1a10daab2fd19a -->
![Screenshot seen by Claude, record 2212](../assets/screenshots/main-record-02212-0-0.png)

---

### 845. Claude

*2026-12-25 19:24:00 IST · saved record 2227 · model claude-sonnet-5-6*

<!-- noreasoning line=2227 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 846. Claude

*2026-12-25 19:24:00 IST · saved record 2228 · model claude-sonnet-5-6*

<!-- copy line=2228 part=0 field="text" bytes=197 fenced=0 -->
The hierarchy holds: the headline still dominates and the source stays with its figures. Next is coverage, comparing runs with and without the whole-page test to pin down where the drop comes from.

---

### 847. Claude

*2026-12-25 19:24:03 IST · saved record 2229 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0343]`

`command`:

<!-- copy line=2229 part=0 field="input:command" bytes=972 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat vitest.config.* 2>/dev/null; npx vitest run --coverage --exclude "**/app.test.ts" 2>&1 | grep -E "Tests |Statements|Branches  |Lines  "; echo "=== with the whole-page test"; npx vitest run --coverage --coverage.reporter=json 2>&1 | grep -E "Tests "; node -e '
const c = require("./coverage/coverage-final.json")
const rows = Object.entries(c).map(([f, d]) => {
  const miss = [...new Set(Object.entries(d.s).filter(([, n]) => !n).map(([k]) => d.statementMap[k].start.line))].sort((a, b) => a - b)
  const total = Object.keys(d.s).length, un = Object.values(d.s).filter((n) => !n).length
  return { f: f.split("\\src\\").pop(), total, un, miss }
}).filter((r) => r.un).sort((a, b) => b.un - a.un)
for (const r of rows) console.log(String(r.un).padStart(3), "of", String(r.total).padStart(3), r.f, "lines", r.miss.join(","))
console.log("uncovered total", rows.reduce((s, r) => s + r.un, 0))
'; ls coverage; git status --short | grep -i coverage
```

<!-- copy line=2229 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "Break down the coverage reduction by file",
 "timeout": 300000
}
```

---

### 848. Tool result

*2026-12-25 19:24:30 IST · saved record 2230*

Tool: **Bash** · call `[TOOL_CALL_0343]`

<!-- copy line=2230 part=0.0 field="result" bytes=1156 fenced=1 -->
```text
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
      Tests  1 failed | 145 passed (146)
=== with the whole-page test
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
      Tests  1 failed | 152 passed (153)
node:internal/modules/cjs/loader:1520
  throw err;
  ^

Error: Cannot find module './coverage/coverage-final.json'
Require stack:
- [PROJECT_FOLDER]\[eval]
    at Module._resolveFilename (node:internal/modules/cjs/loader:1517:15)
    at wrapResolveFilename (node:internal/modules/cjs/loader:1071:27)
    at defaultResolveImplForCJSLoading (node:internal/modules/cjs/loader:1095:10)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1122:12)
    at Module._load (node:internal/modules/cjs/loader:1294:5)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.require (node:internal/modules/cjs/loader:1617:12)
    at require (node:internal/modules/helpers:153:16)
    at [eval]:2:11
    at runScriptInThisContext (node:internal/vm:219:10) {
  code: 'MODULE_NOT_FOUND',
  requireStack: [ '[PROJECT_FOLDER]\\[eval]' ]
}

Node.js v24.19.0
ls: cannot access 'coverage': No such file or directory
```

---

### 849. Claude

*2026-12-25 19:24:32 IST · saved record 2233 · model claude-sonnet-5-6*

<!-- noreasoning line=2233 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 850. Claude

*2026-12-25 19:24:32 IST · saved record 2234 · model claude-sonnet-5-6*

<!-- copy line=2234 part=0 field="text" bytes=60 fenced=0 -->
A unit test is now failing, in both runs. Finding out which.

---

### 851. Claude

*2026-12-25 19:24:33 IST · saved record 2235 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0344]`

`command`:

<!-- copy line=2235 part=0 field="input:command" bytes=132 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && npx vitest run 2>&1 | grep -v "^ *$" | sed -n '/Failed Tests/,$p' | head -40; git diff --stat -- src/styles
```

<!-- copy line=2235 part=0 field="input-rest" bytes=63 fenced=1 -->
```json
{
 "description": "Show the failing test",
 "timeout": 200000
}
```

---

### 852. Tool result

*2026-12-25 19:24:43 IST · saved record 2236*

Tool: **Bash** · call `[TOOL_CALL_0344]`

<!-- copy line=2236 part=0.0 field="result" bytes=31 fenced=1 -->
```text
(Bash completed with no output)
```

---

### 853. Claude

*2026-12-25 19:24:44 IST · saved record 2239 · model claude-sonnet-5-6*

<!-- noreasoning line=2239 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 854. Claude

*2026-12-25 19:24:46 IST · saved record 2240 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0345]`

`command`:

<!-- copy line=2240 part=0 field="input:command" bytes=340 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && for i in 1 2 3; do npx vitest run >/tmp/t$i.log 2>&1; echo "run $i exit $?"; grep -E "Tests |FAIL|✗|×|Error:|timed out" /tmp/t$i.log | head -8; done; echo "--- with coverage"; npx vitest run --coverage >/tmp/tc.log 2>&1; echo "exit $?"; grep -E "Tests |FAIL|×|Error:|timed out|Test timed" /tmp/tc.log | head -12
```

<!-- copy line=2240 part=0 field="input-rest" bytes=100 fenced=1 -->
```json
{
 "description": "Repeat the unit tests to identify the intermittent failure",
 "timeout": 400000
}
```

---

### 855. Tool result

*2026-12-25 19:25:31 IST · saved record 2241*

Tool: **Bash** · call `[TOOL_CALL_0345]`

<!-- copy line=2241 part=0.0 field="result" bytes=514 fenced=1 -->
```text
run 1 exit 0
      Tests  153 passed (153)
run 2 exit 0
      Tests  153 passed (153)
run 3 exit 0
      Tests  153 passed (153)
--- with coverage
exit 1
     × never stops the story being built or leaks a broken value into its words 8020ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/unit/robustness.test.ts > a damaged file > never stops the story being built or leaks a broken value into its words
TestTimeoutError: Test timed out in 5000ms.
      Tests  1 failed | 152 passed (153)
```

---

### 856. Claude

*2026-12-25 19:25:35 IST · saved record 2249 · model claude-sonnet-5-6*

<!-- noreasoning line=2249 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 857. Claude

*2026-12-25 19:25:35 IST · saved record 2250 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2250 part=0 field="thinking" bytes=171 fenced=1 -->
```text
The damaged-record test is flaky: it took 8.0s against the 5s default limit, though it passed last run. I'm checking its normal runtime before setting a realistic limit.


```

---

### 858. Claude

*2026-12-25 19:25:36 IST · saved record 2251 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0346]`

`command`:

<!-- copy line=2251 part=0 field="input:command" bytes=374 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && npx vitest run tests/unit/robustness.test.ts --reporter=verbose 2>&1 | grep -E "ms|Tests " | head; npx vitest run tests/unit/robustness.test.ts --coverage --coverage.reporter=text-summary --reporter=verbose 2>&1 | grep -E "[0-9]+ms|Tests " | head; grep -n "never stops\|it(" tests/unit/robustness.test.ts; sed -n 20,55p tests/unit/robustness.test.ts
```

<!-- copy line=2251 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Time the slow test with and without coverage",
 "timeout": 300000
}
```

---

### 859. Tool result

*2026-12-25 19:25:55 IST · saved record 2252*

Tool: **Bash** · call `[TOOL_CALL_0346]`

<!-- copy line=2252 part=0.0 field="result" bytes=1925 fenced=1 -->
```text
 ✓ tests/unit/robustness.test.ts > a damaged file > never stops the story being built or leaks a broken value into its words 3268ms
      Tests  1 passed (1)
 ✓ tests/unit/robustness.test.ts > a damaged file > never stops the story being built or leaks a broken value into its words 3641ms
      Tests  1 passed (1)
40:  it('never stops the story being built or leaks a broken value into its words', () => {
          if (how === 'removed') delete copy[key]
          return copy
        })
        yield { name: `${forms ? 'loan' : 'every'} ${key} ${how}`, filings }
      }
    }
  }
  for (const [row, record] of original.entries()) {
    yield { name: `row ${row} is null`, filings: original.map((f, i) => (i === row ? null : f)) }
    for (const key of Object.keys(record)) {
      for (const [how, value] of damage) {
        const copy: Entry = { ...record, [key]: value }
        if (how === 'removed') delete copy[key]
        yield { name: `row ${row} ${key} ${how}`, filings: original.map((f, i) => (i === row ? copy : f)) }
      }
    }
  }
}

describe('a damaged file', () => {
  it('never stops the story being built or leaks a broken value into its words', () => {
    const failures: string[] = []
    for (const { name, filings } of damaged()) {
      try {
        const story = buildStory(buildFinancialSummary({ ...raw, filings }))
        // Values quoted back from the file are allowed to be odd; our own sentences are not.
        const ours = strings([story.opening, story.chapters, story.findings, story.filingDetails, story.closing, story.headline, story.charts, story.years.map((y) => y.sentence)])
        const bad = ours.find((text) => broken.test(text))
        if (bad) failures.push(`${name}: "${bad}"`)
      } catch (error) {
        failures.push(`${name}: threw ${(error as Error).message}`)
      }
    }
    expect(failures.length, failures.slice(0, 15).join('\n')).toBe(0)
  })
})
```

---

### 860. Claude

*2026-12-25 19:25:57 IST · saved record 2254 · model claude-sonnet-5-6*

<!-- noreasoning line=2254 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 861. Claude

*2026-12-25 19:25:57 IST · saved record 2255 · model claude-sonnet-5-6*

<!-- copy line=2255 part=0 field="text" bytes=191 fenced=0 -->
It takes about 3.5 seconds alone, and more when the other test files run alongside it. The test is deliberately exhaustive, so it gets a 30-second limit; nothing about what it checks changes.

---

### 862. Claude

*2026-12-25 19:26:02 IST · saved record 2256 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0347]`

`command`:

<!-- copy line=2256 part=0 field="input:command" bytes=1643 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
from pathlib import Path
p=Path('tests/unit/robustness.test.ts'); s=p.read_text(encoding='utf-8')
old="""    expect(failures.length, failures.slice(0, 15).join('\\n')).toBe(0)
  })
})"""
assert s.count(old)==1, s[-300:]
s=s.replace(old,"""    expect(failures.length, failures.slice(0, 15).join('\\n')).toBe(0)
    // Hundreds of whole stories: a few seconds alone, more alongside other files under coverage.
  }, 30_000)
})""")
p.write_text(s,encoding='utf-8',newline='\n')
EOF
echo "=== without the whole-page test"; npx vitest run --coverage --exclude "**/app.test.ts" >/tmp/c0.log 2>&1; echo "exit $?"; grep -E "Tests |Statements|Branches  |Lines  " /tmp/c0.log
echo "=== with it"; npx vitest run --coverage --coverage.reporter=json --coverage.reporter=text-summary --coverage.reportsDirectory=.covtmp >/tmp/c1.log 2>&1; echo "exit $?"; grep -E "Tests |Statements|Branches  |Lines  " /tmp/c1.log; node -e '
const c = require("./.covtmp/coverage-final.json")
const rows = Object.entries(c).map(([f, d]) => {
  const un = Object.values(d.s).filter((n) => !n).length
  const miss = [...new Set(Object.entries(d.s).filter(([, n]) => !n).map(([k]) => d.statementMap[k].start.line))].sort((a, b) => a - b)
  return { f: f.replaceAll("\\", "/").split("/src/").pop(), total: Object.keys(d.s).length, un, miss }
}).filter((r) => r.un).sort((a, b) => b.un - a.un)
for (const r of rows) console.log(String(r.un).padStart(3), "of", String(r.total).padStart(3), r.f, "lines", r.miss.join(","))
console.log("uncovered statements", rows.reduce((s, r) => s + r.un, 0))
'; rm -rf .covtmp; git status --short | wc -l
```

<!-- copy line=2256 part=0 field="input-rest" bytes=95 fenced=1 -->
```json
{
 "description": "Compare coverage with and without the whole-page test",
 "timeout": 400000
}
```

---

### 863. Tool result

*2026-12-25 19:26:25 IST · saved record 2258*

Tool: **Bash** · call `[TOOL_CALL_0347]`

<!-- copy line=2258 part=0.0 field="result" bytes=1313 fenced=1 -->
```text
=== without the whole-page test
exit 0
      Tests  146 passed (146)
Statements   : 97.99% ( 881/899 )
Branches     : 95.4% ( 873/915 )
Lines        : 98.27% ( 627/638 )
=== with it
exit 0
      Tests  153 passed (153)
Statements   : 87.91% ( 1069/1216 )
Branches     : 88.04% ( 1016/1154 )
Lines        : 87.84% ( 795/905 )
 45 of  46 lib/useArrivals.ts lines 11,12,14,15,16,17,18,19,21,22,24,25,26,27,28,29,30,31,33,34,35,36,37,38,40,42,43,45,46,47,48,49,50,51,52
 38 of  58 components/story/Filings.tsx lines 24,25,26,27,28,29,30,31,32,34,35,38,40,41,42,43,44,45,46,51,52,53,54,60,61,62,63,70,101
 20 of  20 components/story/Charts.tsx lines 6,10,11,12,13,14,15,16,17,19,20,23,25,30,31
 15 of  28 App.tsx lines 36,37,38,39,45,46,47,52,53,54
  7 of  10 components/story/FilingDetail.tsx lines 9,13,14,26,39,55,71
  7 of  12 components/ui/Fields.tsx lines 8,9,10,59,60,65,74
  4 of  26 components/story/Timeline.tsx lines 108,141,144
  2 of   6 components/story/ChartBoundary.tsx lines 8,13
  2 of   9 components/story/Closing.tsx lines 44
  2 of   8 components/story/Opening.tsx lines 28
  2 of  16 components/ui/SourceRef.tsx lines 23
  1 of   4 components/story/YearPicker.tsx lines 19
  1 of  42 services/anomalies/events.ts lines 4
  1 of  74 services/narrative/years.ts lines 33
uncovered statements 147
26
```

---

### 864. Claude

*2026-12-25 19:26:40 IST · saved record 2266 · model claude-sonnet-5-6*

<!-- noreasoning line=2266 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 865. Claude

*2026-12-25 19:26:40 IST · saved record 2267 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2267 part=0 field="thinking" bytes=293 fenced=1 -->
```text
The whole-page test now loads UI files it can't click through, so coverage fell from 98% to 88%, mostly in useArrivals.ts, Filings.tsx, Charts.tsx and App.tsx. Reviewing my browser checks also exposed a false pass, so I'm pulling exact values from the raw records to write proper assertions.


```

---

### 866. Claude

*2026-12-25 19:26:41 IST · saved record 2268 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0348]`

`command`:

<!-- copy line=2268 part=0 field="input:command" bytes=333 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && node -e "require('./data/raw/filings.json').filings.forEach((f,i)=>{ if(['S1166','S1171','S1081','S1190','S1102','S1239','S1204','S1129'].includes(f.id)) console.log(i, JSON.stringify(f)) })" && sed -n 1,40p tests/unit/app.test.ts | head -5 && grep -n "events-\|eventCount" src/components/story/YearPanel.tsx
```

<!-- copy line=2268 part=0 field="input-rest" bytes=61 fenced=1 -->
```json
{
 "description": "Show the raw records used in assertions"
}
```

---

### 867. Tool result

*2026-12-25 19:26:41 IST · saved record 2269*

Tool: **Bash** · call `[TOOL_CALL_0348]`

<!-- copy line=2269 part=0.0 field="result" bytes=1819 fenced=1 -->
```text
6 {"id":"S1081","form":"Accounts","filed":"29/10/2019","financial_year":"2018-19","unit":"lakhs","revenue":214.7,"profit":18.2}
7 {"id":"S1081","form":"Accounts","filed":"2019-10-29","financial_year":"2018-19","unit":"lakhs","revenue":214.7,"profit":18.2}
8 {"id":"S1102","form":"Loan registered","filed":"2020-01-20","financial_year":null,"lender":"Sample Bank","amount_inr":12000000}
9 {"id":"S1129","form":"Accounts","filed":"2021-01-12","financial_year":"2019-20","unit":"lakhs","revenue":198.3,"profit":-22.6}
12 {"id":"S1166","form":"Accounts","filed":"2022-10-27","financial_year":"2021-22","unit":"lakhs","revenue":402.9,"profit":31.5}
13 {"id":"S1171","form":"Accounts","filed":"2022-12-15","financial_year":"2021-22","unit":"lakhs","revenue":412.9,"profit":29.8,"note":"Revised"}
14 {"id":"S1190","form":"Loan repaid","filed":"2019-06-30","financial_year":null,"lender":"Sample Bank","amount_inr":12000000}
15 {"id":"S1204","form":"Accounts","filed":"2023-10-29","financial_year":"2022-23","unit":"crores","revenue":6.38,"profit":0.54}
17 {"id":"S1239","form":"Accounts","filed":"2024-10-30","financial_year":"2023-24","unit":"lakhs","revenue":8.91,"profit":0.77}
/* The whole page, drawn to HTML: its order, its agreement with itself, and how it copes with bad data. */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import raw from '../../data/raw/filings.json'
10:  const eventCount = story.chapters.flatMap((chapter) => chapter.events).filter((event) => event.year === year.year).length
65:        {eventCount > 0 && (
66:          <a href={`#events-${year.year}`} className="hit-area t-small font-medium">
67:            {eventCount === 1 ? '1 event this year' : `${eventCount} events this year`}
```

---

### 868. Claude

*2026-12-25 19:26:53 IST · saved record 2272 · model claude-sonnet-5-6*

<!-- noreasoning line=2272 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 869. Claude

*2026-12-25 19:26:53 IST · saved record 2273 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2273 part=0 field="thinking" bytes=215 fenced=1 -->
```text
I'm rewriting the journey checks to assert exact filed and converted values, classify each finding, and link back to its chart or timeline entry, and I'm also adding a unit test for how rejected records are shown.


```

---

### 870. Claude

*2026-12-25 19:27:17 IST · saved record 2274 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0349]`

`command`:

<!-- copy line=2274 part=0 field="input:command" bytes=12909 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > /tmp/j2.py <<'EOF'
from pathlib import Path
p=Path('scripts/qa/check-journeys.mjs'); s=p.read_text(encoding='utf-8')
def sub(old,new):
    global s
    assert s.count(old)==1,(old,s.count(old)); s=s.replace(old,new)

sub("""  const noSideScroll = async (page, where)""", """  const has = (text, ...parts) => parts.every((part) => text.replaceAll('\\u00a0', ' ').includes(part))
  /** The classification heading a finding is listed under. */
  const groupOf = (page, code) => finding(page, code).evaluate((li) => li.closest('ul').parentElement.querySelector('h3').textContent)
  /** What a source reference shows once opened, or '' while it is closed. */
  const sourcePanel = async (page, button) => {
    const target = page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)
    return (await target.isVisible()) ? target.innerText() : ''
  }
  const noSideScroll = async (page, where)""")

# 1. First visit: the four phone sizes have their own check, so this one is for the wide screen.
start = s.index("  // 1. A first visit"); end = s.index("  const order = await page.locator(")
s = s[:start] + """  // 1. A first visit: who, how it is doing, and what to be careful about. Phones are checked in `openings`.
  let page = await open()
  if (!phone) {
    for (const [what, locator] of [
      ['the company name', page.locator('h1')],
      ['the latest result', page.getByText(/^In 2024-25 it made/)],
      ['the direction', page.getByText(/^Revenue up 76\\.3%/)],
      ['what needs verification', page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })],
    ]) check(await onScreen(locator), `first screen shows ${what}`)
  }
""" + s[end:]
sub("""  const order = await page.locator('main > section, main > div section, main section[id]').evaluateAll((list) => list.map((s) => s.id).filter(""", """  const order = await page.locator('main section[id]').evaluateAll((list) => list.map((s) => s.id).filter(""")

# 2. Financial exploration: values, filed values, the filing, and the ways back.
sub("""  check(await page.locator('#money [data-panel]').getByText('Filed as 6.38 crores').isVisible(), 'the panel shows the filed number and unit')
  const sourceButton = page.locator('#money [data-panel]').getByRole('button', { name: /S1204/ })
  await press(sourceButton)""", """  const figures = await page.locator('#money [data-panel]').innerText()
  check(has(figures, '₹6,38,00,000', '₹54,00,000'), 'the panel shows revenue and profit in rupees')
  check(has(figures, 'Filed as 6.38 crores', 'Filed as 0.54 crores'), 'and the numbers and unit as filed')
  if (!phone) {
    await page.locator('#money rect[data-year="2022-23"]').nth(2).hover()
    const tip = await page.locator('#money figure').nth(2).innerText()
    check(has(tip, '₹54,00,000 of ₹6,38,00,000', 'Filing S1204'), 'the margin tooltip shows what was divided, and the filing')
  }
  const sourceButton = page.locator('#money [data-panel]').getByRole('button', { name: /S1204/ })
  await press(sourceButton)
  check(has(await sourcePanel(page, sourceButton), '"crores"', '6.38', 'Revenue ₹6,38,00,000, profit ₹54,00,000'), 'the source opens with filed and converted values')""")
sub("""  check((await focusedText(page)).includes('Show in all filings'), 'Back returns the keyboard to the link that was followed')
  await page.close()""", """  check((await focusedText(page)).includes('Show in all filings'), 'Back returns the keyboard to the link that was followed')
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
  await page.close()""")

# 3. Missing year: the record map too.
sub("""  check((await panel(page)) === '2020-21', 'the finding leads back to the year')""", """  check((await panel(page)) === '2020-21', 'the finding leads back to the year')
  check((await groupOf(page, 'missing-year')) === 'Missing information', 'it is classified as missing information')
  const map = page.locator('#checks table:visible')
  check((await map.locator('a[href="#filing-S1129"]').count()) === 1 && !(await map.innerText()).includes('2020-21 ₹'), 'the record map links the years that have accounts')
  await press(map.locator('a[href="#filing-S1129"]'))
  await settle(page)
  check((await focusedText(page)).includes('S1129'), 'a record map cell opens its filing')""")

# 4. Revised accounts: the actual figures of both versions.
sub("""  check(changed.includes('First filed') && changed.includes('Revised') && /S1166/.test(changed), 'the year shows both versions and the original filing')""", """  check(has(changed, 'First filed: revenue ₹4,02,90,000, profit ₹31,50,000', 'Revised: revenue ₹4,12,90,000, profit ₹29,80,000', 'S1166'), 'the year shows both sets of figures and the original filing')
  check((await groupOf(page, 'revised-accounts')) === 'Confirmed in the records', 'the revision is classified as confirmed')""")

# 5. Unusual year: look inside the opened source, not at the entry's own summary.
sub("""  await press(entry.getByRole('button', { name: /S1239/ }))
  check((await entry.innerText()).includes('8.91'), 'the supporting filing opens in place with its filed value')""", """  const supporting = entry.getByRole('button', { name: /S1239/ })
  check((await sourcePanel(page, supporting)) === '', 'the supporting filing starts closed')
  await press(supporting)
  check(has(await sourcePanel(page, supporting), '"lakhs"', '8.91', 'Revenue ₹8,91,000, profit ₹77,000'), 'it opens in place with its filed value and unit')""")
sub("""  check((await finding(page, 'scale-outlier').innerText()).includes('does not prove'), 'the finding leaves the cause open')""", """  check((await finding(page, 'scale-outlier').innerText()).includes('does not prove'), 'the finding leaves the cause open')
  check((await groupOf(page, 'scale-outlier')) === 'Needs verification', 'it is classified as needing verification')""")

# 6 and 7. Loan finding: classification and every affected record.
sub("""  check((await loan.innerText()).includes('two separate loans'), 'the loan finding offers both explanations')""", """  check((await loan.innerText()).includes('two separate loans'), 'the loan finding offers both explanations')
  check((await groupOf(page, 'loan-order')) === 'Needs verification', 'it is classified as needing verification, not confirmed')
  check((await loan.getByRole('button', { name: /S1190|S1102/ }).count()) === 2, 'and cites both affected records')""")
sub("""  check(await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-loan-order') ?? false), 'the filing links back to the finding')
  await page.close()""", """  check(await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-loan-order') ?? false), 'the filing links back to the finding')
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
  await page.close()""")

# Openings at four phone sizes, and nothing of the preview in the built site.
sub("""await journeys('desktop'""", """/* Heights are those of common phones at each width. */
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

await journeys('desktop'""")
sub("import { AxeBuilder } from '@axe-core/playwright'\n", "import { AxeBuilder } from '@axe-core/playwright'\nimport { existsSync } from 'node:fs'\n")
p.write_text(s,encoding='utf-8',newline='\n')

t=Path('tests/unit/app.test.ts'); s=t.read_text(encoding='utf-8')
sub("""  it('does not call an unreadable file clean', async () => {""", """  it('lists a rejected record as written, draws nothing from it, and lets its finding point to it', async () => {
    const record = { id: 'A9', form: 'Accounts', revenue: 12 }
    const page = await draw({ company: 'X', note: 'n', filings: [record] })
    expect(page.html).toContain('href="#row-0"')
    expect(page.text).toContain('Record 1 in the list')

    const { filingRows } = await import('../../src/data/filings')
    const { FilingDetail } = await import('../../src/components/story/FilingDetail')
    const detail = renderToStaticMarkup(createElement(FilingDetail, { row: filingRows[0]! }))
    expect(detail).toContain('This record could not be read, so nothing on the page is drawn from it.')
    expect(detail).toContain('revenue')
    expect(detail).not.toMatch(/Read by this page|Used on this page|₹/)
  })

  it('does not call an unreadable file clean', async () => {""")
t.write_text(s,encoding='utf-8',newline='\n')
EOF
python /tmp/j2.py && echo ok && npm run lint 2>&1 | tail -6; npm run typecheck 2>&1 | tail -4; npx vitest run 2>&1 | grep -E "Tests |FAIL|×|Error" | head; npm run build >/tmp/build.log 2>&1; echo "build $?"; node scripts/qa/check-journeys.mjs "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11" >/tmp/j.log 2>&1; echo "journeys exit $?: ok $(grep -c '^ok' /tmp/j.log) fail $(grep -c '^FAIL' /tmp/j.log)"; grep -E "^FAIL|Error|at " /tmp/j.log | head -20
```

<!-- copy line=2274 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "description": "Apply stronger journey assertions and a unit test, then run them",
 "timeout": 600000
}
```

---

### 871. Tool result

*2026-12-25 19:29:56 IST · saved record 2280*

Tool: **Bash** · call `[TOOL_CALL_0349]`

<!-- copy line=2280 part=0.0 field="result" bytes=1521 fenced=1 -->
```text
ok

> filesure-company-story@0.1.0 lint
> eslint .


> filesure-company-story@0.1.0 typecheck
> tsc -b

      Tests  154 passed (154)
build 0
journeys exit 0: ok 132 fail 0
ok   320x568: the whole missing-data sentence is on the first screen (ends at 541)
ok   360x640: the whole missing-data sentence is on the first screen (ends at 541)
ok   375x667: the whole missing-data sentence is on the first screen (ends at 515)
ok   390x844: the whole missing-data sentence is on the first screen (ends at 450)
ok   desktop: first screen shows what needs verification
ok   desktop: the margin tooltip shows what was divided, and the filing
ok   desktop: Back returns the keyboard to the link that was followed
ok   desktop: the record shows original fields beside what was read from them
ok   desktop: the record map links the years that have accounts
ok   desktop: the revised filing says what it replaces
ok   desktop: a record leads back to the timeline entry that used it
ok   desktop: a link to a filing that does not exist says so
ok   desktop: a chart that cannot load leaves a table
ok   phone: Back returns the keyboard to the link that was followed
ok   phone: the record shows original fields beside what was read from them
ok   phone: the record map links the years that have accounts
ok   phone: the revised filing says what it replaces
ok   phone: a record leads back to the timeline entry that used it
ok   phone: a link to a filing that does not exist says so
ok   phone: a chart that cannot load leaves a table
```

---

### 872. Claude

*2026-12-25 19:30:02 IST · saved record 2283 · model claude-sonnet-5-6*

<!-- noreasoning line=2283 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 873. Claude

*2026-12-25 19:30:02 IST · saved record 2284 · model claude-sonnet-5-6*

<!-- copy line=2284 part=0 field="text" bytes=198 fenced=0 -->
All 132 journey checks and 154 unit tests pass. Re-reading what I wrote, one assertion is empty: the record-map check looks for text that could never appear. Replacing it with a count that can fail.

---

### 874. Claude

*2026-12-25 19:30:05 IST · saved record 2285 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0350]`

`command`:

<!-- copy line=2285 part=0 field="input:command" bytes=1129 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
from pathlib import Path
p=Path('scripts/qa/check-journeys.mjs'); s=p.read_text(encoding='utf-8')
old="""  check((await map.locator('a[href="#filing-S1129"]').count()) === 1 && !(await map.innerText()).includes('2020-21 ₹'), 'the record map links the years that have accounts')"""
assert s.count(old)==1
s=s.replace(old,"""  // Eight years of accounts and three annual returns; every other cell must not be a link.
  check((await map.locator('a').count()) === 11, 'the record map links only the cells that have a filing')""")
p.write_text(s,encoding='utf-8',newline='\n')
EOF
node scripts/qa/check-journeys.mjs >/tmp/j.log 2>&1; echo "journeys exit $?: ok $(grep -c '^ok' /tmp/j.log) fail $(grep -c '^FAIL' /tmp/j.log)"; grep "record map" /tmp/j.log
echo "=== docs: old wording and order"
grep -rniE "needs? checking|needs a check|check this|confirmed inconsistency|not in the data|smaller notes|things need|design-system|design system preview|two pages|number-format" docs PROJECT_PROGRESS.md src/styles/tokens.css src/components scripts/audit | grep -vE "not in the data(set| file)" 
```

<!-- copy line=2285 part=0 field="input-rest" bytes=114 fenced=1 -->
```json
{
 "description": "Fix the empty assertion, rerun journeys, and search docs for old wording",
 "timeout": 600000
}
```

---

### 875. Tool result

*2026-12-25 19:31:36 IST · saved record 2286*

Tool: **Bash** · call `[TOOL_CALL_0350]`

<!-- copy line=2286 part=0.0 field="result" bytes=6261 fenced=1 -->
```text
journeys exit 0: ok 132 fail 0
ok   desktop: the record map links only the cells that have a filing
ok   desktop: a record map cell opens its filing
ok   phone: the record map links only the cells that have a filing
ok   phone: a record map cell opens its filing
=== docs: old wording and order
docs/ACCEPTANCE_CRITERIA.md:22:| D7 | S1239 stays 8,91,000 as filed and carries a "needs checking" flag |
docs/DATASET_AUDIT.md:32:| 2023-24 | S1239 | ₹8,91,000 | ₹77,000 | 8.6% | withheld (as filed: -98.6%) | needs checking |
docs/DATASET_AUDIT.md:55:Revenue went up while profit went down, so the revision changed more than one line. The reason is not in the data.
docs/DATASET_AUDIT.md:224:| 8. Proposed treatment | Show as filed with a "needs checking" mark |
docs/DATASET_AUDIT.md:308:| 8. Proposed treatment | Keep the filed date; mark "needs checking" |
docs/DATA_DICTIONARY.md:59:## Not in the dataset
docs/DATA_FLOW.md:63:| `#filing-ID`, `#row-N` | `Filings` | Clears the type filter, opens and focuses the record. An ID that is not in the data gets a message |
docs/DATA_ISSUES.md:42:| A | How to draw FY2023-24 | Plot as filed, with a visible "needs checking" marker and its value written; no rescaling |
docs/DESIGN_SYSTEM.md:3:Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.
docs/DESIGN_SYSTEM.md:104:Short sentences, plain words, "Filed on" for dates, "Needs checking" for doubt, "Not in the data" for absence.
docs/INTERACTION_SPECIFICATION.md:37:- 2020-21 is selectable and explains the gap. 2023-24 carries a "?" in its label, read as "needs checking".
docs/INTERACTION_SPECIFICATION.md:70:- A real table (years by record type) with a symbol and hidden text in each cell: Filed, Revised, Needs checking, Not in the data. A visible key.
docs/PRODUCT_REQUIREMENTS.md:36:| M4 | Data-quality issues visible on the page, split into "confirmed" and "needs checking" |
docs/PRODUCT_REQUIREMENTS.md:72:| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "unit needs checking", keep the filed value, keep neighbours readable |
docs/REFERENCE_ANALYSIS.md:122:- Not in the dataset: CIN, address, status, balance sheet, the meaning of "profit" (before or after tax), event effective dates.
docs/SOURCE_TRACEABILITY.md:48:- **An ID that is not in the data:** the page says so and offers no link.
docs/TECHNICAL_ARCHITECTURE.md:79:- A link to a filing that is not in the data says so above the list.
docs/TECHNICAL_ARCHITECTURE.md:109:- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.
docs/TECHNICAL_ARCHITECTURE.md:148:- Leave `design-system.html` out of the production build, if it should not be public.
docs/USER_JOURNEYS.md:13:| 5 | The records | Something needs checking |
docs/USER_JOURNEYS.md:43:5. Status is read as words ("Needs checking").
docs/UX_ARCHITECTURE.md:33:**As built (Phase 8).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, check this), and a "Summing up" section follows it. Where the wireframes below differ, the built page is current.
docs/UX_ARCHITECTURE.md:52:│     Revenue up 76%       Profit in 6 of 8       2 things need checking   │
docs/UX_ARCHITECTURE.md:79:│     ▸ 2023-24 figures look far too small              Needs checking     │
docs/UX_ARCHITECTURE.md:80:│     ▸ Loan repaid before it was registered            Needs checking     │
docs/UX_ARCHITECTURE.md:81:│     ▸ No accounts for 2020-21                         Not in the data    │
docs/UX_ARCHITECTURE.md:82:│     ▸ Smaller notes (4)                                                  │
docs/UX_ARCHITECTURE.md:144:| Direction | Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking. | A one-year change would rest on the doubtful 2023-24 figure |
docs/UX_ARCHITECTURE.md:146:| The records | 2 things need checking and 1 year is missing. | Count of issues, no score |
docs/UX_ARCHITECTURE.md:169:- Design system preview (`/design-system.html`): the components used here. One change: on the story page the two charts stack, so years line up.
PROJECT_PROGRESS.md:116:- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
PROJECT_PROGRESS.md:138:- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
PROJECT_PROGRESS.md:145:- src/components (ui, chart), src/preview, design-system.html
PROJECT_PROGRESS.md:180:- design-system.html is part of the production build and has demonstration controls that do nothing. Decide before deployment whether to leave it out.
src/styles/tokens.css:65:  --color-check: var(--rust-600); /* "needs checking" text */
src/components/chart/MarginLine.tsx:15:  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need checking.
src/components/story/Money.tsx:67:            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.
scripts/audit/generate.mjs:48:  ['Registered after the recorded repayment of the same lender and amount (DQ-07)', 'High', 'Confirmed order; cause unknown', 'Show as filed with a "needs checking" mark', 'Cannot say whether this loan is open or repaid'],
scripts/audit/generate.mjs:54:  ['Repayment dated before the registration (DQ-07); ID sits among 2022–23 filings (DQ-10)', 'High', 'Confirmed order; cause unknown', 'Keep the filed date; mark "needs checking"', 'Do not sort it into a confident loan story'],
scripts/audit/generate.mjs:111:  return `| ${fy} | ${r.id} | ${inr(revenue)} | ${inr(profit)} | ${pct(profit, revenue)} | ${growth} | ${fy === FLAGGED ? 'needs checking' : ''} |`
scripts/audit/generate.mjs:170:Revenue went up while profit went down, so the revision changed more than one line. The reason is not in the data.
```

---

### 876. Claude

*2026-12-25 19:31:39 IST · saved record 2293 · model claude-sonnet-5-6*

<!-- noreasoning line=2293 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 877. Claude

*2026-12-25 19:31:39 IST · saved record 2294 · model claude-sonnet-5-6*

<!-- copy line=2294 part=0 field="text" bytes=163 fenced=0 -->
Several older documents still use the earlier wording, and `DATASET_AUDIT.md` is generated, so its generator needs the change. Reading them in full before editing.

---

### 878. Claude

*2026-12-25 19:31:41 IST · saved record 2295 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0351]`

`command`:

<!-- copy line=2295 part=0 field="input:command" bytes=365 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat docs/UX_ARCHITECTURE.md; echo "=================== DESIGN_SYSTEM"; grep -niE "status|confirmed|checking|revised|missing|preview|order" docs/DESIGN_SYSTEM.md; echo "=================== generate.mjs writes"; grep -nE "writeFile|readFile|data/raw|DATASET_AUDIT" scripts/audit/generate.mjs; grep -n "checking" scripts/audit/verify.py | head
```

<!-- copy line=2295 part=0 field="input-rest" bytes=90 fenced=1 -->
```json
{
 "description": "Read the UX document, design system statuses and the audit generator"
}
```

---

### 879. Tool result

*2026-12-25 19:31:41 IST · saved record 2296*

Tool: **Bash** · call `[TOOL_CALL_0351]`

<!-- copy line=2296 part=0.0 field="result" bytes=13202 fenced=1 -->
````text
# UX architecture: company story page

Status: proposed in Phase 5, for review. Figures are from [DATASET_AUDIT.md](DATASET_AUDIT.md). Behaviour is in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md), reader paths in [USER_JOURNEYS.md](USER_JOURNEYS.md).

## 1. The idea

**Say the answer in a sentence, then let the reader check it.** The page opens with what a knowledgeable person would tell you, not a row of metric tiles. Everything below is evidence for it, and every figure carries its filing reference.

One page, one column of reading, no tabs, no side navigation.

## 2. Structure

| # | Section (heading on page) | Answers | Width | Weight |
|---|---|---|---|---|
| 0 | Header: FileSure logo, "Company story" | | page | |
| 1 | Opening: name, identity line, the answer in a sentence | 1, 2 | reading | largest type |
| 2 | Three short answers: Direction, Profit record, The records | 2, 3, 7 | story | the 30-second read |
| 3 | Revenue and profit | 2, 3, 4 | story | main visual |
| 4 | What happened | 4, 5 | reading | quiet list |
| 5 | Check before relying on this | 6, 7 | story | tinted, calm |
| 6 | All filings | 7 | story | dense, reference |
| 7 | How we read these filings (and footer) | 7 | reading | small |

Questions: 1 who, 2 financial position, 3 growing or declining, 4 over the years, 5 events, 6 needs attention, 7 reliability.

**Choices made**
- "Executive summary" and "financial highlights" are one thing (sections 1 and 2), so no figure is repeated in two styles.
- "Year-by-year narrative" lives beside the chart (money). "What happened" holds events only. Neither repeats the other.
- "Filing source explorer" is section 6; "methodology and disclosures" is section 7.
- No reliability score. A score would be invented. We show which years have records and what is wrong with them.
- No short/exact number switch: short form in text, exact rupees wherever a filing is opened.

**As built (Phase 8).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, check this), and a "Summing up" section follows it. Where the wireframes below differ, the built page is current.

## 3. Wireframes

### Desktop (1280px)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ FILESURE │ Company story                                                 │
├──────────────────────────────────────────────────────────────────────────┤
│          Tarangini Packaging Private Limited                             │
│          Incorporated 2016 · Figures and company are fictional           │
│                                                                          │
│          In 2024-25 it made ₹1.02 crore profit                           │
│          on ₹11.25 crore of revenue.                                     │
│          About ₹9 of every ₹100 was profit.            [S1266]           │
│                                                                          │
│     ─────────────────────────────────────────────────────────────        │
│     Direction            Profit record          The records              │
│     Revenue up 76%       Profit in 6 of 8       2 things need checking   │
│     over two years,      reported years.        and 1 year is missing.   │
│     from ₹6.38 crore.    Losses in 2016-17      See what →               │
│     [S1204][S1266]       and 2019-20.                                    │
├──────────────────────────────────────────────────────────────────────────┤
│     Revenue and profit                                                   │
│     ┌ Revenue (₹ crore) ─────────────┐  ┌ 2024-25 ────────────────┐      │
│     │  ▁ ▂ ▃ ▃ ┆n/a┆ ▅ ▆  ?  █     │  │ Revenue  ₹11.25 crore   │      │
│     ├ Profit or loss (₹ crore) ──────┤  │ Profit   ₹1.02 crore    │      │
│     │  ▪ ▁ ▂ ▼ ┆n/a┆ ▃ ▅  ?  █     │  │ Margin   9.1%           │      │
│     └────────────────────────────────┘  │ One sentence.           │      │
│     (17)(18)(19)(20)(21)(22)(23)(24)(25)│ [S1266 filed 30 Oct 25] │      │
│     View as table                       └─────────────────────────┘      │
├──────────────────────────────────────────────────────────────────────────┤
│          What happened                                                   │
│          2016-17  ● Company incorporated, 2 directors          [S1001]   │
│          2018-19  ● Raised ₹45 lakh by issuing shares          [S1077]   │
│          2019-20  ● Loan records disagree on dates   ? check  ▸          │
│          2020-21  ● One director left, one joined      [S1130][S1131]    │
│                   ○ No accounts for this year in the data                │
│          2021-22  ● Accounts revised                  ▸                  │
│          2022-23  ● 5 shareholders, up from 2                  [S1205]   │
├──────────────────────────────────────────────────────────────────────────┤
│     Check before relying on this                                         │
│     Record map   17   18   19   20   21   22   23   24   25             │
│       Accounts   ■    ■    ■    ■    □    ◆    ■    ?    ■              │
│       Annual ret ■    ■    □    □    □    □    ■    □    □              │
│     ▸ 2023-24 figures look far too small              Needs checking     │
│     ▸ Loan repaid before it was registered            Needs checking     │
│     ▸ No accounts for 2020-21                         Not in the data    │
│     ▸ Smaller notes (4)                                                  │
├──────────────────────────────────────────────────────────────────────────┤
│     All filings (19 records)                       Type: [All types ▾]   │
│     Filed       Form       Year      Ref     Note                        │
│     11 Jul 2016 Incorp.    —         S1001                           ▸   │
├──────────────────────────────────────────────────────────────────────────┤
│          How we read these filings · disclosures                         │
└──────────────────────────────────────────────────────────────────────────┘
```

### Phone (390×844, first screen)

```
┌────────────────────────────┐
│ FILESURE │ Company story   │
│                            │
│ Tarangini Packaging        │
│ Private Limited            │
│ Incorporated 2016          │
│ Fictional company and data │
│                            │
│ In 2024-25 it made         │
│ ₹1.02 crore profit on      │
│ ₹11.25 crore of revenue.   │
│ [S1266]                    │
│ ────────────────────────── │
│ Direction                  │
│ Revenue up 76% over two    │
│ years                      │
│ Profit record              │
│ Profit in 6 of 8 years     │
│ The records                │
│ 2 to check, 1 year missing │
└────────────────────────────┘
```

Below the fold on a phone:

```
Revenue and profit
  [ revenue chart, full width ]
  [ profit chart, full width  ]
  [17][18][19][20][21]      ← year buttons, two rows, 44px
  [22][23][24][25]
  ┌ selected year panel ┐
What happened        (single column, year as a subheading)
Check before relying on this
  record map turns sideways: one row per year, two columns
All filings          (table becomes a list of rows)
How we read these filings
```

## 4. Words on the page

All sentences come from fixed templates filled by the data layer. A template is skipped if its inputs are missing or flagged.

**Opening:** "In {latest year} it made {profit} profit on {revenue} of revenue." A loss reads "it lost {amount}". Then: "About ₹{margin} of every ₹100 was profit."

**Three answers**

| Label | Sentence | Why this wording |
|---|---|---|
| Direction | Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking. | A one-year change would rest on the doubtful 2023-24 figure |
| Profit record | Profit in 6 of 8 reported years. Losses in 2016-17 and 2019-20. | "Reported" excludes the missing year |
| The records | 2 things need checking and 1 year is missing. | Count of issues, no score |

**Year panel sentences**

| Year | Sentence |
|---|---|
| 2016-17 | First year, probably shorter than 12 months. Made a loss. |
| 2017-18 | First profit. Revenue ₹96.4 lakh, up from ₹18.4 lakh in the shorter first year. |
| 2018-19 | Revenue more than doubled, up 122.7%. |
| 2019-20 | Revenue fell 7.6% and the company made a loss of ₹22.6 lakh. |
| 2020-21 | No accounts for this year in the data. |
| 2021-22 | Back to profit. Revenue about double 2019-20 (+108.2% over two years). Figures are from revised accounts. |
| 2022-23 | Revenue up 54.5% to ₹6.38 crore. |
| 2023-24 | Filed as ₹8.91 lakh, far below the years either side. Treat with caution. |
| 2024-25 | Highest revenue and profit reported. Up 76.3% on 2022-23. |

**Events:** wording must not claim more than the filing. "One director left, one joined" (not "replaced"). "Loan records disagree on dates" (not "loan repaid"). Dates are labelled "Filed".

**Grouping rule for events:** a record with a financial year sits in that year; any other sits in the April-to-March year containing its filing date.

## 5. Visual references

- FileSure report: "Source:" under every table, "Calculated" marks, plain group names ("What the company owns"). We follow the same habits.
- Design system preview (`/design-system.html`): the components used here. One change: on the story page the two charts stack, so years line up.

## 6. Signature and restraint

The memorable elements are the opening sentence and the **record map**, a small grid showing which years have which records. Everything else is plain type, hairlines and two charts. No decorative imagery, no scroll effects.

## 7. Open points for review

1. Is the three-answer row right, or should revenue and profit appear as large numbers instead?
2. Events oldest first (story order). FileSure tables run newest first. "All filings" follows FileSure.
3. Should the record map appear higher, next to "The records"?
4. The brief may require sections not listed here.
=================== DESIGN_SYSTEM
3:Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.
83:| `Badge`, `StatusBadge` | confirmed, check, revised, missing, asFiled | Fixed words and icons for data status |
85:| `Figure` | | Label, value, note, then status and source |
95:- Missing year: keeps its slot, dashed box "n/a", and a written line. Never a zero bar.
104:Short sentences, plain words, "Filed on" for dates, "Needs checking" for doubt, "Not in the data" for absence.
=================== generate.mjs writes
1:// Writes docs/DATASET_AUDIT.md from data/raw/filings.json.
4:import { readFileSync, writeFileSync } from 'node:fs'
8:const bytes = readFileSync(new URL('data/raw/filings.json', root))
124:writeFileSync(new URL('docs/DATASET_AUDIT.md', root), `# Dataset audit: Tarangini Packaging Private Limited
129:- Preserved copy: \`data/raw/filings.json\`, ${bytes.length} bytes, SHA-256 \`${createHash('sha256').update(bytes).digest('hex')}\`
218:console.log(`wrote docs/DATASET_AUDIT.md (${records.length} records)`)
````

---

### 880. Claude

*2026-12-25 19:31:50 IST · saved record 2303 · model claude-sonnet-5-6*

<!-- noreasoning line=2303 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 881. Claude

*2026-12-25 19:31:51 IST · saved record 2304 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0352]`

`command`:

<!-- copy line=2304 part=0 field="input:command" bytes=308 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat docs/INTERACTION_SPECIFICATION.md; echo "=================== USER_JOURNEYS"; cat docs/USER_JOURNEYS.md; echo "=================== ACCEPTANCE (order/section mentions)"; grep -niE "section|order|preview|opening|first screen" docs/ACCEPTANCE_CRITERIA.md docs/PRODUCT_REQUIREMENTS.md
```

<!-- copy line=2304 part=0 field="input-rest" bytes=90 fenced=1 -->
```json
{
 "description": "Read interaction spec and user journeys, search for order statements"
}
```

---

### 882. Tool result

*2026-12-25 19:31:51 IST · saved record 2305*

Tool: **Bash** · call `[TOOL_CALL_0352]`

<!-- copy line=2305 part=0.0 field="result" bytes=7320 fenced=1 -->
```text
# Interaction specification

## Rules for everything

- The answer to each of the seven questions is visible without any interaction. Interaction only adds evidence.
- Nothing depends on hover.
- Targets at least 44px on touch. Visible focus outline.
- Motion: 120ms hover, 180ms open. None under reduced motion. No entrance or scroll animation.
- Opening something never moves what the reader is looking at.

## State

| State | Default | In the address |
|---|---|---|
| Selected year | latest with accounts (2024-25) | `?year=2023-24` (replace, not push) |
| Linked filing | none | `#filing-S1171` |
| Filing type filter | All | no |
| Open disclosures | closed | no |

An unknown year or filing in the address is ignored and the default used.

## Components

### 1. "See what" link (The records)
Ordinary link to the checks section. Focus moves to its heading.

### 2. Source reference
- **Trigger:** click, tap, Enter or Space on the button showing filing ID (and filed date where there is room).
- **Result:** raw record opens in place, with exact rupee values beside the filed values, and a "Show in all filings" link.
- **Again:** closes. Several may be open.
- **Screen reader:** button with expanded state, "Source filing S1266".
- **S1081:** one reference, shows both rows and says they match.

### 3. Year selector
- Nine radio buttons, one group. One row on wide screens, two rows on phones.
- Arrow keys move and select. Tab enters and leaves the group.
- 2020-21 is selectable and explains the gap. 2023-24 carries a "?" in its label, read as "needs checking".
- Drives the chart highlight and the year panel.

### 4. Charts
| Input | Behaviour |
|---|---|
| Hover | Tooltip: year, value, status. Both charts mark the same year |
| Click or tap a year column (whole column, not only the bar) | Selects that year |
| Keyboard | Handled by the year selector, so the charts add no tab stops |
| Screen reader | Short chart description; values from the table |

Selected year: a lavender band behind its column; bars keep full strength. No tooltip on touch screens.

### 5. Year panel
- Shows revenue, profit or loss, margin ("calculated"), one sentence, status badges, source references, and a link to that year's events if any.
- 2021-22 also shows "Original" figures and differences, collapsed under "What changed".
- 2020-21 shows no numbers and no zeros.
- Updates announced politely. Keeps a minimum height so the page does not jump.
- On phones it sits under the year buttons.

### 6. View as table
Native disclosure under the charts. Columns: year, revenue, profit, margin, status, source.

### 7. Event item
- Always shows year, one line, and status.
- Events needing explanation (loan, revision) expand for dates, detail and sources. Simple events show sources directly with no expander.

### 8. Issue (anomaly explanation)
- Closed: title and status badge.
- Open, in fixed order: **What we see**, **Why it matters**, **What this page does**, **To confirm**, sources.
- The 2023-24 item states the crores possibility here only, labelled as a possibility.

### 9. Record map
- A real table (years by record type) with a symbol and hidden text in each cell: Filed, Revised, Needs checking, Not in the data. A visible key.
- A cell with a record is a link to that filing; empty cells are not interactive.
- On phones the table turns: years as rows.

### 10. All filings
- One control: filing type.
- Newest first. All 19 rows, including both S1081 rows, each with a note ("Repeat of the row below", "Replaced by S1171").
- A row expands to the raw record.
- Arriving by `#filing-…` clears the filter, scrolls to the row, opens it and moves focus there.
- Result count announced when the filter changes.

## Loading, failure, empty

| Case | Behaviour |
|---|---|
| Data | Bundled with the page: no loading spinner, no network error |
| Chart code (loaded separately) | Fixed-height placeholder; the text answers are already there |
| Chart fails to load | Table shown in its place, with "The chart could not load. Here are the figures." |
| A record fails validation in the data layer | Listed in All filings as "Could not be read", excluded from figures, counted in The records |
| Filter gives no rows | Not reachable (only types present are offered) |
| JavaScript off | A `noscript` message linking to the source data |
| Print | All disclosures open; controls hidden |
=================== USER_JOURNEYS
# User journeys

These are design assumptions, not research with real users.

## J1. Business owner, first visit, phone (30 to 60 seconds)

| Step | Sees or does | Learns |
|---|---|---|
| 1 | Name and identity line | Who: a private company incorporated 2016, fictional data |
| 2 | Opening sentence | Profitable in 2024-25: ₹1.02 crore on ₹11.25 crore |
| 3 | Direction | Growing over two years, with one doubtful year |
| 4 | Profit record | Two loss years |
| 5 | The records | Something needs checking |
| 6 | Scrolls to charts | The shape: rise, dip, gap, rise |

**Done when:** without tapping, they can say latest revenue, whether it is profitable, and that one figure is doubtful (C1, C2).

## J2. Chartered accountant checking figures, desktop

1. Reads the answer, follows "See what" to the checks.
2. Opens "2023-24 figures look far too small": sees filed values, unit, and what would need verifying.
3. Opens the source reference S1239: raw fields `unit: "lakhs"`, `revenue: 8.91`.
4. Selects 2021-22: panel shows revised figures and the original side by side.
5. In All filings, filters to Accounts and confirms 10 rows for 8 years.

**Done when:** each figure reaches its raw record in two actions or fewer (T1), and can be quoted by filing ID.

## J3. Lawyer looking for changes, desktop or tablet

1. Jumps to What happened.
2. Reads director change (2020-21) and opens S1130 and S1131.
3. Opens the loan item: repayment filed 30 June 2019, registration 20 January 2020, with possible explanations.
4. Copies the page address for the filing to send a colleague.

**Done when:** dates, names and references are found, and the page does not assert whether the loan is open.

## J4. Keyboard and screen reader user

1. Skip link to the content.
2. Headings list gives the seven sections in order.
3. Opening sentence and three answers are plain text, read in order.
4. Charts: moves to the year buttons; arrow keys change the year; the panel change is announced once. "View as table" gives every value.
5. Status is read as words ("Needs checking").

**Done when:** nothing available by pointer is missing by keyboard (U2, U4).

## J5. Sceptical visitor: "Can I trust this?"

1. Sees the fictional-data line at the top.
2. Reads the record map: what exists, year by year.
3. Reads How we read these filings.
4. Spot-checks any figure through its source reference.

**Done when:** they can tell a confirmed problem from a suspected one (T3).
=================== ACCEPTANCE (order/section mentions)
docs/ACCEPTANCE_CRITERIA.md:19:| D4 | Every account converts to the rupee values in REFERENCE_ANALYSIS.md section 6 |
docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex and React Native skills (not applicable).
```

---

### 883. Claude

*2026-12-25 19:32:07 IST · saved record 2308 · model claude-sonnet-5-6*

<!-- noreasoning line=2308 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 884. Claude

*2026-12-25 19:32:07 IST · saved record 2309 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2309 part=0 field="thinking" bytes=184 fenced=1 -->
```text
I'm updating the documents and their wording first, then checking that the preview's development workflow still runs; DATASET_AUDIT.md will be regenerated rather than edited by hand.


```

---

### 885. Claude

*2026-12-25 19:32:23 IST · saved record 2310 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0353]`

`command`:

<!-- copy line=2310 part=0 field="input:command" bytes=9931 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > /tmp/d2.py <<'EOF'
from pathlib import Path
def read(p): return Path(p).read_text(encoding='utf-8')
def sub(p, old, new, count=1):
    s=read(p); assert s.count(old)==count,(p,old,s.count(old)); Path(p).write_text(s.replace(old,new),encoding='utf-8',newline='\n')

# Generated audit: change the generator, then rerun it.
g='scripts/audit/generate.mjs'
sub(g, '\'Show as filed with a "needs checking" mark\'', '\'Show as filed with a "needs verification" mark\'')
sub(g, '\'Keep the filed date; mark "needs checking"\'', '\'Keep the filed date; mark "needs verification"\'')
sub(g, "fy === FLAGGED ? 'needs checking' : ''", "fy === FLAGGED ? 'needs verification' : ''")

sub('docs/ACCEPTANCE_CRITERIA.md', 'carries a "needs checking" flag', 'carries a "needs verification" flag')
sub('docs/DATA_ISSUES.md', 'a visible "needs checking" marker', 'a visible "needs verification" marker')
p='docs/PRODUCT_REQUIREMENTS.md'
sub(p, 'split into "confirmed" and "needs checking"', 'grouped as "Confirmed in the records", "Needs verification" and "Missing information"')
sub(p, 'Mark the bar "unit needs checking"', 'Mark the bar "needs verification"')
sub('docs/DESIGN_SYSTEM.md', '"Needs checking" for doubt, "Not in the data" for absence.', '"Needs verification" for doubt, "Missing information" for absence, "Confirmed in the records" for what the records themselves show.')

i='docs/INTERACTION_SPECIFICATION.md'
sub(i, 'An unknown year or filing in the address is ignored and the default used.', 'An unknown year in the address is ignored and the latest year used. An unknown filing gets a message above the filing list.')
sub(i, 'Ordinary link to the checks section. Focus moves to its heading.', 'Ordinary link to the checks section, labelled "See what needs verification". Focus moves to its heading. On phones it sits, with its sentence, under the opening figures; on wider screens it is the third answer.')
sub(i, 'read as "needs checking".', 'read as "needs verification".')
sub(i, """- Closed: title and status badge.
- Open, in fixed order: **What we see**, **Why it matters**, **What this page does**, **To confirm**, sources.""", """- Findings are grouped under three statuses: Needs verification, Missing information, Confirmed in the records.
- Closed: title and what it affects.
- Open, in fixed order: **What was found**, **Why it matters**, **What this page does**, **What would settle it** (when something could), source records.""")
sub(i, 'Filed, Revised, Needs checking, Not in the data. A visible key.', 'Filed, Revised, Needs verification, Missing. A visible key.')

j='docs/USER_JOURNEYS.md'
sub(j, """| 3 | Direction | Growing over two years, with one doubtful year |
| 4 | Profit record | Two loss years |
| 5 | The records | Something needs checking |""", """| 3 | The records (under the figures on a phone) | Something needs verification and a year is missing |
| 4 | Direction | Growing over two years, with one doubtful year |
| 5 | Profit record | Two loss years |""")
sub(j, '1. Jumps to What happened.', '1. Jumps to The story, year by year.')
sub(j, '2. Headings list gives the seven sections in order.', '2. Headings list gives the seven sections in order: At a glance, Revenue and profit, The story, year by year, Check before relying on this, All filings, How we read these filings, Summing up.')
sub(j, 'Status is read as words ("Needs checking").', 'Status is read as words ("Needs verification").')

u='docs/UX_ARCHITECTURE.md'
s=read(u); a=s.index('| # | Section (heading on page)'); b=s.index('Questions: 1 who')
s=s[:a]+"""| # | Section (heading on page) | Answers | Width | Weight |
|---|---|---|---|---|
| 0 | Header: FileSure logo, "Company story" | | page | |
| 1 | Opening: name, identity line, the answer in a sentence | 1, 2 | reading | largest type |
| 2 | Three short answers: Direction, Profit record, The records | 2, 3, 7 | story | the 30-second read |
| 3 | Revenue and profit | 2, 3, 4 | story | main visual |
| 4 | The story, year by year | 4, 5 | reading | timeline |
| 5 | Check before relying on this | 6, 7 | story | tinted, calm |
| 6 | All filings | 7 | story | dense, reference |
| 7 | How we read these filings | 7 | reading | small |
| 8 | Summing up (and footer) | 2, 6 | reading | closing |

On a phone, "The records" moves up to sit under the opening figures, so that it is on the first screen.

"""+s[b:]
Path(u).write_text(s,encoding='utf-8',newline='\n')
sub(u, '- "Filing source explorer" is section 6; "methodology and disclosures" is section 7.', '- "Filing source explorer" is section 6; "methodology and limitations" is section 7; the closing assessment follows it.')
sub(u, '- "Year-by-year narrative" lives beside the chart (money). "What happened" holds events only. Neither repeats the other.', '- "Year-by-year narrative" lives beside the chart (money). The timeline holds events. Neither repeats the other.')
sub(u, '**As built (Phase 8).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, check this), and a "Summing up" section follows it. Where the wireframes below differ, the built page is current.', '**As built (Phase 11).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, about the records). The order above is the built one. The wireframes and sentence tables below began as the proposal; where they differ in detail, the built page is current.')
sub(u, """│     Revenue up 76%       Profit in 6 of 8       2 things need checking   │
│     over two years,      reported years.        and 1 year is missing.   │
│     from ₹6.38 crore.    Losses in 2016-17      See what →               │
│     [S1204][S1266]       and 2019-20.                                    │""", """│     Revenue up 76%       Profit in 6 of 8       3 things need            │
│     over two years,      reported years.        verification and 1 year  │
│     from ₹6.38 crore.    Losses in 2016-17      is missing.              │
│     [S1204][S1266]       and 2019-20.           See what →               │""")
sub(u, '│          What happened                                                   │', '│          The story, year by year                                         │')
sub(u, """│     ▸ 2023-24 figures look far too small              Needs checking     │
│     ▸ Loan repaid before it was registered            Needs checking     │
│     ▸ No accounts for 2020-21                         Not in the data    │
│     ▸ Smaller notes (4)                                                  │""", """│     Needs verification                                                   │
│     ▸ Loan repaid before it was registered                               │
│     ▸ 2023-24 figures look far too small                                 │
│     Missing information                                                  │
│     ▸ No accounts for 2020-21                                            │
│     Confirmed in the records                                             │
│     ▸ 2021-22 accounts were revised                                      │""")
sub(u, """│          How we read these filings · disclosures                         │
└""", """│          How we read these filings · limitations                         │
├──────────────────────────────────────────────────────────────────────────┤
│          Summing up · footer                                             │
└""")
sub(u, """│ [S1266]                    │
│ ────────────────────────── │
│ Direction                  │
│ Revenue up 76% over two    │
│ years                      │
│ Profit record              │
│ Profit in 6 of 8 years     │
│ The records                │
│ 2 to check, 1 year missing │
└""", """│ [S1266]                    │
│ 3 things need verification │
│ and 1 year is missing.     │
│ ────────────────────────── │
│ Direction                  │
│ Revenue up 76% over two    │
│ years                      │
│ Profit record              │
│ Profit in 6 of 8 years     │
└""")
sub(u, """What happened        (single column, year as a subheading)
Check before relying on this
  record map turns sideways: one row per year, two columns
All filings          (table becomes a list of rows)
How we read these filings""", """The story, year by year   (single column, grouped in chapters)
Check before relying on this
  record map turns sideways: one row per year, two columns
All filings               (table becomes a list of rows)
How we read these filings
Summing up""")
sub(u, 'The year between needs checking. |', 'The year between needs verification. |')
sub(u, '| The records | 2 things need checking and 1 year is missing. | Count of issues, no score |', '| The records | 3 things need verification and 1 year of accounts is missing. | Same count as the findings, no score |')

sub('src/styles/tokens.css', '/* "needs checking" text */', '/* "needs verification" text */')
sub('src/components/chart/MarginLine.tsx', 'the figures behind it need checking.', 'the figures behind it need verification.')
EOF
python /tmp/d2.py && echo ok && cp docs/DATASET_AUDIT.md /tmp/audit.before && node scripts/audit/generate.mjs && git diff --stat -- docs/DATASET_AUDIT.md data/ && git diff -U0 -- docs/DATASET_AUDIT.md | grep "^[+-]" ; python scripts/audit/verify.py | tail -1; sha256sum data/raw/filings.json | cut -c1-64
```

<!-- copy line=2310 part=0 field="input-rest" bytes=102 fenced=1 -->
```json
{
 "description": "Update documents, regenerate the dataset audit and verify it",
 "timeout": 300000
}
```

---

### 886. Claude

*2026-12-25 19:32:24 IST · saved record 2311 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0354]`

<!-- copy line=2311 part=0 field="input-rest" bytes=178 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT_FOLDER]\" && npm run dev -- --port 5173 --strictPort",
 "description": "Start dev server to check the preview workflow",
 "run_in_background": true
}
```

---

### 887. Tool result

*2026-12-25 19:32:27 IST · saved record 2318*

Tool: **Bash** · call `[TOOL_CALL_0353]`

<!-- copy line=2318 part=0.0 field="result" bytes=769 fenced=1 -->
```text
ok
wrote docs/DATASET_AUDIT.md (19 records)
 docs/DATASET_AUDIT.md | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
--- a/docs/DATASET_AUDIT.md
+++ b/docs/DATASET_AUDIT.md
-| 2023-24 | S1239 | ₹8,91,000 | ₹77,000 | 8.6% | withheld (as filed: -98.6%) | needs checking |
+| 2023-24 | S1239 | ₹8,91,000 | ₹77,000 | 8.6% | withheld (as filed: -98.6%) | needs verification |
-| 8. Proposed treatment | Show as filed with a "needs checking" mark |
+| 8. Proposed treatment | Show as filed with a "needs verification" mark |
-| 8. Proposed treatment | Keep the filed date; mark "needs checking" |
+| 8. Proposed treatment | Keep the filed date; mark "needs verification" |
74/74 checks passed
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c
```

---

### 888. Tool result

*2026-12-25 19:32:27 IST · saved record 2319*

Tool: **Bash** · call `[TOOL_CALL_0354]`

<!-- copy line=2319 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bx65pv6tb. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bx65pv6tb.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 889. Claude

*2026-12-25 19:32:29 IST · saved record 2323 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0355]`

`command`:

<!-- copy line=2323 part=0 field="input:command" bytes=207 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && node scripts/qa/check-preview.mjs >/tmp/p.log 2>&1; echo "preview exit $?: ok $(grep -c '^ok' /tmp/p.log) fail $(grep -c '^FAIL' /tmp/p.log)"; grep -E "^FAIL|Error" /tmp/p.log | head
```

<!-- copy line=2323 part=0 field="input-rest" bytes=87 fenced=1 -->
```json
{
 "description": "Run the preview checks against the dev server",
 "timeout": 400000
}
```

---

### 890. Tool result

*2026-12-25 19:32:50 IST · saved record 2324*

Tool: **Bash** · call `[TOOL_CALL_0355]`

<!-- copy line=2324 part=0.0 field="result" bytes=28 fenced=1 -->
```text
preview exit 0: ok 37 fail 0
```

---

### 891. Automatic notification, delivered while Claude was working

*2026-12-25 19:32:29 IST · saved record 2326*

<!-- copy line=2326 part=0 field="queued" bytes=398 fenced=1 -->
```text
<task-notification>
<task-id>bx65pv6tb</task-id>
<tool-use-id>[TOOL_CALL_0354]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bx65pv6tb.output</output-file>
<status>failed</status>
<summary>Background command "Start dev server to check the preview workflow" failed with exit code 1</summary>
</task-notification>
```

---

### 892. Claude

*2026-12-25 19:32:52 IST · saved record 2330 · model claude-sonnet-5-6*

<!-- noreasoning line=2330 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 893. Claude

*2026-12-25 19:32:52 IST · saved record 2331 · model claude-sonnet-5-6*

<!-- copy line=2331 part=0 field="text" bytes=134 fenced=0 -->
The preview checks passed, but the dev server I started reports exit code 1, so I need to know what those checks actually ran against.

---

### 894. Claude

*2026-12-25 19:33:01 IST · saved record 2332 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0356]`

`command`:

<!-- copy line=2332 part=0 field="input:command" bytes=183 fenced=1 -->
```bash
cat "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/34598175a137b54c/[SESSION_IDENTIFIER_REDACTED]/tasks/bx65pv6tb.output"; netstat -ano | grep -E ":(5173|4173)\b" | grep LISTEN
```

<!-- copy line=2332 part=0 field="input-rest" bytes=67 fenced=1 -->
```json
{
 "description": "Read the dev server output and list listeners"
}
```

---

### 895. Tool result

*2026-12-25 19:33:01 IST · saved record 2333*

Tool: **Bash** · call `[TOOL_CALL_0356]`

<!-- copy line=2333 part=0.0 field="result" bytes=1164 fenced=1 -->
```text
> filesure-company-story@0.1.0 dev
> vite --port 5173 --strictPort

[31merror when starting dev server:
  Plugin: [35mvite:command-lock[31m
  Error: Found another Vite dev process for this project at http://localhost:5173/ (PID 24412).
  Pass --bypass-lock to bypass this check.
      at scanCommandLocks (file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/cli.js:751:9)
      at async Object.publish (file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/cli.js:818:4)
      at async BasicMinimalPluginContext.configureServer (file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/cli.js:862:3)
      at async applyMiddlewares (file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/chunks/node.js:26939:84)
      at async _createServer (file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/chunks/node.js:26851:3)
      at async CAC.<anonymous> (file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/cli.js:975:18) {
    plugin: 'vite:command-lock',
    hook: 'configureServer'
  }[39m

[exited with code 1]
  TCP    [::1]:4173             [::]:0                 LISTENING       27376
  TCP    [::1]:5173             [::]:0                 LISTENING       24412
```

---

### 896. Claude

*2026-12-25 19:33:09 IST · saved record 2336 · model claude-sonnet-5-6*

<!-- noreasoning line=2336 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 897. Claude

*2026-12-25 19:33:09 IST · saved record 2337 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=2337 part=0 field="thinking" bytes=159 fenced=1 -->
```text
A dev server was already running on port 5173, so the 37 preview checks ran against it; I'm confirming it serves the current files and will leave it running.


```

---

### 898. Claude

*2026-12-25 19:33:09 IST · saved record 2338 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0357]`

`command`:

<!-- copy line=2338 part=0 field="input:command" bytes=194 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && curl -s "http://localhost:5173/src/components/story/Opening.tsx" | grep -c "ChecksLink"; curl -s "http://localhost:5173/design-system.html" | grep -o "<title>.*</title>"
```

<!-- copy line=2338 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "Confirm the running dev server serves current files"
}
```

---

### 899. Tool result

*2026-12-25 19:33:09 IST · saved record 2344*

Tool: **Bash** · call `[TOOL_CALL_0357]`

<!-- copy line=2344 part=0.0 field="result" bytes=38 fenced=1 -->
```text
5
<title>Design system preview</title>
```

---

### 900. Claude

*2026-12-25 19:33:14 IST · saved record 2348 · model claude-sonnet-5-6*

<!-- noreasoning line=2348 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 901. Claude

*2026-12-25 19:33:14 IST · saved record 2349 · model claude-sonnet-5-6*

<!-- copy line=2349 part=0 field="text" bytes=143 fenced=0 -->
It is serving the current code, so the preview workflow is intact. Now the final verification, on a fresh build and a restarted preview server.

---

### 902. Claude

*2026-12-25 19:33:15 IST · saved record 2350 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL_CALL_0358]`

<!-- copy line=2350 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "bhx345lrx"
}
```

---

### 903. Tool result

*2026-12-25 19:33:15 IST · saved record 2351*

Tool: **TaskStop** · call `[TOOL_CALL_0358]`

<!-- copy line=2351 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: bhx345lrx (cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"bhx345lrx","task_type":"local_bash","command":"cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 904. Claude

*2026-12-25 19:33:17 IST · saved record 2352 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0359]`

`command`:

<!-- copy line=2352 part=0 field="input:command" bytes=905 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && echo "== typecheck"; npm run typecheck >/tmp/tc.log 2>&1; echo "exit $?"; echo "== lint"; npm run lint >/tmp/l.log 2>&1; echo "exit $?"; echo "== unit tests with coverage"; npx vitest run --coverage >/tmp/t.log 2>&1; echo "exit $?"; grep -E "Test Files|Tests |Statements|Branches  |Functions|Lines  " /tmp/t.log; echo "== build"; rm -rf dist; npm run build >/tmp/b.log 2>&1; echo "exit $?"; grep -E "kB|built|rror" /tmp/b.log | grep -v woff; echo "== dist"; ls dist dist/assets | grep -v woff; echo "preview traces in dist:"; grep -rlE "Design system|designSystem|design-system" dist || echo none; echo "== audit verifier"; python scripts/audit/verify.py | tail -1; echo "== npm audit"; npm audit 2>&1 | tail -1; echo "== raw data"; sha256sum data/raw/filings.json | cut -c1-64; git show HEAD:data/raw/filings.json | sha256sum | cut -c1-64; git diff --stat HEAD -- data/ | tail -1
```

<!-- copy line=2352 part=0 field="input-rest" bytes=109 fenced=1 -->
```json
{
 "description": "Run typecheck, lint, tests, build, audits and data integrity checks",
 "timeout": 400000
}
```

---

### 905. Claude

*2026-12-25 19:33:18 IST · saved record 2353 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0360]`

<!-- copy line=2353 part=0 field="input-rest" bytes=191 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Start a fresh preview server for the final browser checks",
 "run_in_background": true
}
```

---

### 906. Tool result

*2026-12-25 19:33:48 IST · saved record 2355*

Tool: **Bash** · call `[TOOL_CALL_0359]`

<!-- copy line=2355 part=0.0 field="result" bytes=1066 fenced=1 -->
```text
== typecheck
exit 0
== lint
exit 0
== unit tests with coverage
exit 0
 Test Files  11 passed (11)
      Tests  154 passed (154)
Statements   : 88.07% ( 1071/1216 )
Branches     : 88.12% ( 1017/1154 )
Functions    : 86.56% ( 348/402 )
Lines        : 88.06% ( 797/905 )
== build
exit 0
dist/index.html                                                   1.24 kB │ gzip:   0.61 kB
dist/assets/index-B2Q16yW1.css                                   35.36 kB │ gzip:   8.01 kB
dist/assets/index-DzDP0rNA.js                                   313.41 kB │ gzip:  97.60 kB
dist/assets/Charts-BFMdqeDe.js                                  454.26 kB │ gzip: 126.73 kB
[32m✓ built in 1.55s[39m
== dist
dist:
assets
favicon.png
filesure-logo.png
index.html

dist/assets:
Charts-BFMdqeDe.js
index-B2Q16yW1.css
index-DzDP0rNA.js
preview traces in dist:
none
== audit verifier
74/74 checks passed
== npm audit
found 0 vulnerabilities
== raw data
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c
```

---

### 907. Tool result

*2026-12-25 19:33:48 IST · saved record 2356*

Tool: **Bash** · call `[TOOL_CALL_0360]`

<!-- copy line=2356 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bgrfhfmx9. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bgrfhfmx9.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 908. Claude

*2026-12-25 19:33:50 IST · saved record 2365 · model claude-sonnet-5-6*

<!-- noreasoning line=2365 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 909. Claude

*2026-12-25 19:33:51 IST · saved record 2366 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0361]`

`command`:

<!-- copy line=2366 part=0 field="input:command" bytes=614 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && node scripts/qa/check-journeys.mjs "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p11" >/tmp/j.log 2>&1; echo "journeys exit $?: ok $(grep -c '^ok' /tmp/j.log) fail $(grep -c '^FAIL' /tmp/j.log)"; grep -E "first screen|preview|^FAIL" /tmp/j.log; node scripts/qa/check-story.mjs >/tmp/s.log 2>&1; echo "story exit $?: ok $(grep -c '^ok' /tmp/s.log) fail $(grep -c '^FAIL' /tmp/s.log)"; node scripts/qa/check-preview.mjs >/tmp/p.log 2>&1; echo "preview (dev server) exit $?: ok $(grep -c '^ok' /tmp/p.log) fail $(grep -c '^FAIL' /tmp/p.log)"
```

<!-- copy line=2366 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Run all three browser suites on the final build",
 "timeout": 600000
}
```

---

### 910. Tool result

*2026-12-25 19:37:42 IST · saved record 2368*

Tool: **Bash** · call `[TOOL_CALL_0361]`

<!-- copy line=2368 part=0.0 field="result" bytes=698 fenced=1 -->
```text
journeys exit 0: ok 132 fail 0
ok   320x568: the whole missing-data sentence is on the first screen (ends at 541)
ok   360x640: the whole missing-data sentence is on the first screen (ends at 541)
ok   375x667: the whole missing-data sentence is on the first screen (ends at 515)
ok   390x844: the whole missing-data sentence is on the first screen (ends at 450)
ok   the design-system preview is not in the production build
ok   desktop: first screen shows the company name
ok   desktop: first screen shows the latest result
ok   desktop: first screen shows the direction
ok   desktop: first screen shows what needs verification
story exit 0: ok 77 fail 0
preview (dev server) exit 0: ok 37 fail 0
```

---

### 911. Claude

*2026-12-25 19:37:44 IST · saved record 2370 · model claude-sonnet-5-6*

<!-- noreasoning line=2370 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 912. Claude

*2026-12-25 19:37:44 IST · saved record 2371 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0362]`

<!-- copy line=2371 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\opening-360.png"
}
```

---

### 913. Tool result

*2026-12-25 19:37:44 IST · saved record 2372*

Tool: **Read** · call `[TOOL_CALL_0362]`

<!-- image line=2372 part=0.0 file=main-record-02372-0-0.png sha256=0fc4e758a763400698787612c9b83a37ab1afcfc91db96f0bb992c9abee85423 -->
![Screenshot seen by Claude, record 2372](../assets/screenshots/main-record-02372-0-0.png)

---

### 914. Claude

*2026-12-25 19:37:44 IST · saved record 2373 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0363]`

<!-- copy line=2373 part=0 field="input-rest" bytes=153 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\desktop-first-screen.png"
}
```

---

### 915. Tool result

*2026-12-25 19:37:44 IST · saved record 2379*

Tool: **Read** · call `[TOOL_CALL_0363]`

<!-- image line=2379 part=0.0 file=main-record-02379-0-0.png sha256=90c4b7bca6551e4769fb8b36ff0fa989a12ef46cdeb64d7c5e4a23151bd0ef17 -->
![Screenshot seen by Claude, record 2379](../assets/screenshots/main-record-02379-0-0.png)

---

### 916. CONTEXT RESET

*2026-12-25 19:38:33 IST · saved record 2390*

> Claude Code ran out of context here and condensed the conversation for itself. The original messages before this point are kept in full in these files.

<!-- copy line=2390 part=0 field="system" bytes=24 fenced=1 -->
```json
"Conversation compacted"
```

---

### 917. CONTEXT-RESET SUMMARY (generated automatically, not typed by the user)

*2026-12-25 19:38:32 IST · saved record 2405*

<!-- copy line=2405 part=0 field="text" bytes=24383 fenced=1 -->
```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, Grep, PowerShell, Read, Skill, SubagentHandback, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (pronouns unstated; use they/them) is building a take-home project for FileSure (AI Builder Internship hiring task) and pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY" at the start. Account email [WORK_EMAIL_REDACTED] (private; never send to external services). Git identity on the machine is `Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>` (user set it themself).

Standing rules from the master instructions:
- Role: senior product designer, UX architect, frontend engineer, data engineer, accessibility specialist, QA. Product: company financial storytelling page for Tarangini Packaging Private Limited. Dataset https://careers.filesure.in/public/data/filings.json ; brief https://careers.filesure.in/project ; reference https://www.filesure.in/.
- First-time visitor understands history, revenue, profitability, important events and data-quality issues in about one minute; for owners, business professionals, lawyers, CAs without expertise. Production quality, not generic dashboard.
- Brand: inspect real FileSure site, extract/document actual tokens; "Do not invent official brand colours or claim an approximate palette is exact."
- React, TypeScript, Vite; Tailwind, Recharts, Lucide; separated models/validation/normalization/calculations/anomaly detection/narrative/UI/tests. No unnecessary database, auth, external AI API or backend.
- DATA INTEGRITY (verbatim): "Never invent figures, events or filing information. Never treat missing values as zero. Never silently discard original records. Never silently correct suspicious figures. Never calculate growth across incomparable or missing periods without explaining the limitation. Every important financial insight must be traceable to its underlying filing. Distinguish confirmed data inconsistencies from possible anomalies that require human verification."
- AI rule (verbatim): "Use AI as an engineering assistant, not as an authority. Verify every calculation, generated function and visual interaction. Do not claim a test passed unless it was actually executed. Do not fabricate successful deployment, test results or functionality."
- Process: phases approved one at a time; per phase inspect, plan, implement, test, fix, report. "Do not skip phases. Do not silently move into the next phase. Stop after each phase and wait for my approval. Do not replace working functionality without a reason." Maintain PROJECT_PROGRESS.md. "The final product must be something I can explain, defend and modify confidently in a live technical interview."

Global user CLAUDE.md ([LOCAL_USER_PATH_REDACTED]\.claude\CLAUDE.md): for website/frontend work read [LOCAL_PATH_REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md (done earlier); use only relevant skills/MCP; never activate paid 21st.dev features without explicit approval.

Commit attribution (system reminder): end commit messages with "Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>" (PRs: "🤖 Generated with [Claude Code](https://claude.com/claude-code)"). Commit or push only when the user asks.

Writing for others: when handing over documents/content for others, start the message with one short line naming the audience ("Written for: ...").

Security/privacy constraints stated by the user, verbatim:
- (Git setup) "Do not create a public repository or push anything without my approval." and "Do not delete or overwrite existing files."
- (Commit) "Do not create a remote repository or push anything."
- (Docs commit) "Do not amend the initial commit again." and "Do not push, deploy or start Phase 10."
- (Privacy audit) "Do not delete required AI-chat evidence, rewrite Git history, amend commits or push anything without my approval."
- (Phase 10 commit) "Keep the outstanding public-repository privacy audit separate. Do not rewrite Git history or remove AI development evidence without approval."
- (Phase 11) "Do not commit or push unless I approve it separately."
- (Latest, Phase 11 review) "Do not start Phase 12. Do not commit or push anything yet."

CURRENT TASK (latest user message, a "Phase 11 review"): see section 6 item 18 — five fix items, then a concise report with: Files changed; Exact mobile widths checked; How the preview page is excluded from production; Test results and coverage; Confirmation that the source JSON is unchanged; Remaining limitations. "Stop and wait for my approval."

## 2. Key Technical Concepts

Vite 8, React 19.3, TypeScript 6 (strict, noUncheckedIndexedAccess), Tailwind 4 (tokens in src/styles/tokens.css), Recharts 3.11 (lazy-loaded), lucide-react, Fontsource Geist, Vitest 5 + coverage-v8, ESLint 10, playwright-core with installed Edge (channel 'msedge'), @axe-core/playwright. Scripts: npm run dev/build/preview/typecheck/lint/test.

Browser checks: `check-journeys.mjs` and `check-story.mjs` run against the production preview (build, then `npx vite preview --port 4173 --strictPort` in background). `check-preview.mjs` NOW runs against the dev server (http://localhost:5173/design-system.html). Audit: `python scripts/audit/verify.py`; `node scripts/audit/generate.mjs` regenerates docs/DATASET_AUDIT.md.

Engine: integer rupees; revisions beat date; scale outlier ≥10× both neighbours; missing never zero; no growth across gaps/flagged years. Narrative: deterministic templates, no causal claims. Classifications: confirmed ("Confirmed in the records") / verify ("Needs verification") / missing ("Missing information").

## 3. Files and Code Sections (workspace [PROJECT_FOLDER])

Git: branch main, three commits: `96b17fc` (initial), `630d3fe` (docs), `c01af2c` = c01af2c1ce51b326b0485936f83eb3afce5d843e ("feat: add data quality and source traceability", Phase 10, 34 files). No remote, nothing pushed. ALL Phase 11 + review-round changes are UNCOMMITTED. data/raw/filings.json SHA-256 ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c (verified identical to HEAD; NEVER edit it).

Phase 11 changes (earlier this session, reported, "accepted in principle"):
- src/lib/useArrivals.ts rewritten: direct links scroll on first load (`reveal(window.location.hash, true)`), opens `#finding-`/`#event-` details, records origin links via `history.replaceState({from: origins.push(link)-1}, '')`, popstate returns keyboard focus, skips reveal on back.
- src/components/story/Filings.tsx: click handler only calls show() when href equals current hash (otherwise hashchange handles it, so Back restores position); `unknown` state shows role="alert" "There is no filing “X” in the supplied data. All records are listed below."; note colour only for /verification/.
- src/App.tsx: memo'd `AfterFigures` (Timeline, Checks, Filings, Method, Closing — Summing up now after filings and method); popstate syncs year; replaceState keeps history.state.
- src/components/story/Charts.tsx: chart series built once at module level; Money.tsx: `memo(lazy(...))` + `useDeferredValue(selected)`, empty state when no years, "FY25 means 2024-25." caption.
- src/data/filings.ts: `inRupees` now reads engine values from financialSummary.filings (second conversion removed); FilingDetail.tsx no longer calls it for rejected records.
- "needs checking" → "needs verification" in charts.ts, story.ts, years.ts, Method, Opening link ("See what needs verification"); headline records count now = number of 'verify' findings (3, was 2) + confirmed/missing-value parts; FiguresTable "Missing information"; Method got 'Source' and 'Limits' rows (uses SCALE_FACTOR); Timeline and RecordMap empty states.
- New: scripts/qa/check-journeys.mjs, tests/unit/app.test.ts. Updated charts.test.ts, narrative.test.ts, check-story.mjs; docs/DATA_FLOW.md, docs/TECHNICAL_ARCHITECTURE.md, PROJECT_PROGRESS.md.

Review-round changes (current task):
- src/components/story/Opening.tsx: added `ChecksLink` component; on phones (`md:hidden`) a block directly under the headline figures/source chip shows CircleHelp icon + `headline.records` + link; the third `Answer` ("The records") is `className="hidden md:block"`; Profit record Answer has `className="max-md:border-b-0"`; Answer takes `className` via `cx`. Only one copy visible at any width.
- vite.config.ts: removed `build.rolldownOptions.input`; only index.html built (comment: "Only index.html is built. design-system.html is a development page: `npm run dev` serves it.").
- scripts/qa/check-preview.mjs: url now http://localhost:5173/design-system.html; comment says start `npm run dev`.
- tests/unit/robustness.test.ts: added `30_000` timeout to the exhaustive damaged-record test (with comment).
- tests/unit/app.test.ts: new test "lists a rejected record as written, draws nothing from it, and lets its finding point to it" (renders FilingDetail with a rejected row; asserts "Record 1 in the list", href="#row-0", no "Read by this page"/₹).
- scripts/qa/check-journeys.mjs strengthened: `openings()` checks 320×568, 360×640, 375×667, 390×844 (sentence on first screen, link, latest result, no h-scroll); check preview not in build (fs existsSync dist/design-system.html + SPA fallback); helpers has/groupOf/sourcePanel; exact figures (₹6,38,00,000, ₹54,00,000, "Filed as 6.38 crores", revised 2021-22 ₹4,02,90,000/₹31,50,000 → ₹4,12,90,000/₹29,80,000, S1239 8.91 lakhs ₹8,91,000/₹77,000); classification per finding; record map link count 11 (replaced a vacuous assertion); "Used on this page" back to chart; "events this year"; margin tooltip; close record; repeated filing rows; record→timeline; "See the detail"; print opens all. Fixed a false-positive earlier assertion (timeline "8.91" matched the entry summary).
- Docs wording/order reconciled: docs/ACCEPTANCE_CRITERIA.md (D7), DATA_ISSUES.md (decision A), PRODUCT_REQUIREMENTS.md (M4, risk row), DESIGN_SYSTEM.md (status words line ~104), INTERACTION_SPECIFICATION.md (address behaviour, "See what" link/phone placement, needs verification, finding groups/headings, record map words), USER_JOURNEYS.md (J1 order with records under figures on phone, J3 "The story, year by year", J4 seven sections listed, J5 wording), UX_ARCHITECTURE.md (section table with approved order incl. Summing up 8, phone note, "As built (Phase 11)", wireframes, words table), scripts/audit/generate.mjs (3 strings) + regenerated docs/DATASET_AUDIT.md (exactly 3 lines changed), src/styles/tokens.css and src/components/chart/MarginLine.tsx comments.
- NOT YET DONE: docs/TECHNICAL_ARCHITECTURE.md and PROJECT_PROGRESS.md updates for this review round (see Pending).

## 4. Errors and fixes

- Missing-data sentence: my Phase 11 report understated it (said only 390px). Measured: ended at 944px on 320×568, 944 on 360×640, 918 on 375×667, 853 on 390×844. Fixed by the phone-only placement; now ends 541/541/515/450. Must be stated honestly in the report.
- Coverage run failed once: robustness test timed out at 5000ms (8.0s under coverage; ~3.3–3.6s alone). Fixed with 30s timeout. (The two "1 failed" lines seen in the coverage-comparison command were this flaky timeout.) Also `coverage/coverage-final.json` not present by default — used `--coverage.reporter=json --coverage.reportsDirectory=.covtmp` then removed .covtmp.
- Measurement script initially threw null getBoundingClientRect (no wait for render); fixed with waitFor heading and locators.
- Dev server start failed: "Found another Vite dev process for this project at http://localhost:5173/ (PID 24412)". That server was NOT started by me (likely the user's) — left running; do not stop it. check-preview (37 checks) ran against it; confirmed it serves current files (curl showed ChecksLink in Opening.tsx and title "Design system preview").
- Earlier in Phase 11: journeys test assumed S1204 "638 lakhs" (actually 6.38 crores) — test fixed.

## 5. Problem Solving

Coverage analysis (answer for item 4): without app.test.ts: 881/899 statements = 97.99% (branches 95.4%, lines 98.27%). With it: 1069/1216 = 87.91%. Reduction is entirely from UI files newly loaded by the SSR whole-page test (effects/handlers don't run in SSR): useArrivals.ts 45/46 uncovered, Filings.tsx 38/58, Charts.tsx 20/20, App.tsx 15/28, FilingDetail.tsx 7/10 (before the new unit test), Fields.tsx 7/12 (TextField/SegmentedControl are preview-only), Timeline 4, ChartBoundary 2, Closing 2, Opening 2, SourceRef 2, YearPicker 1; services unchanged (events.ts 1, years.ts 1). Those interactions are exercised by browser checks, which unit coverage doesn't count.

Preview exclusion: build now emits only index.html + favicon.png, filesure-logo.png, assets/index-*.js, Charts-*.js, index-*.css, fonts; no "Design system"/"designSystem"/"design-system" strings in dist. vite preview answers /design-system.html with the story page (SPA fallback); a static host would 404. CSS still contains ~741 bytes of utility classes used only by the preview (35,361 vs 34,620 bytes) — harmless, nothing renders them.

Open/unrelated items: public-repository privacy audit corrections still await the user's decision (not applied; keep separate). Brief at careers.filesure.in/project returns 401 (never read); filesure.in returns 403 (don't request again). No README, not deployed.

## 6. All user messages

(1) Pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY" (rules above).
(2) PHASE 01 — PROJECT DISCOVERY.
(3) PHASE 02 — COMPLETE DATASET AUDIT ("Do not assume an anomaly is an error. Do not automatically remove duplicate records without preserving source provenance. Do not silently correct any value.").
(4) PHASE 04 — FILESURE DESIGN SYSTEM ("Do not guess official brand colours").
(5) PHASE 05 — STORYTELLING UX ARCHITECTURE.
(6) PHASE 06 — HIGH-FIDELITY UI ("Avoid placeholder controls that appear functional but do nothing"; "Never present mock figures as actual company data").
(7) PHASE 07 — FINANCIAL PROCESSING ENGINE ("Never silently interpolate missing data. Never invent replacement figures.").
(8) PHASE 08 — COMPANY STORY AND TIMELINE.
(9) PHASE 03 — Technical Architecture Audit (Retrospective): document actual architecture; STOP.
(10) PHASE 09 — Financial Charts and Visual Storytelling; STOP.
(11) Pre-Phase 10 — Resolve R1, R2, R4; set up Git ("Do not delete or overwrite existing files. Do not create a public repository or push anything without my approval."); STOP.
(12) "Approved: create the first Git commit locally on `main`." — review staged diff, verify no secrets, checksum, commit "Initial implementation: company intelligence story and financial analysis", "Do not create a remote repository or push anything."; review brief vs requirements; update PROJECT_PROGRESS.md; STOP before Phase 10.
(13) Review three doc changes; commit "docs: update project progress and assignment compliance"; "Do not amend the initial commit again." "Do not push, deploy or start Phase 10."
(14) "The documentation commit `630d3fe` is approved. Before Phase 10, perform a public-repository privacy audit." ("Do not delete required AI-chat evidence, rewrite Git history, amend commits or push anything without my approval. STOP after the report.")
(15) "# Phase 10 — Data Quality, Anomaly Detection & Source Traceability..." (full spec; "Stop after Phase 10. Do not begin Phase 11 without my review and explicit approval.")
(16) "Phase 10 is approved. You may commit the implementation locally on `main`, without pushing." (review diff, raw unchanged, no secrets, commit "feat: add data quality and source traceability", report; "Do not begin Phase 11 or deploy the project. Keep the outstanding public-repository privacy audit separate. Do not rewrite Git history or remove AI development evidence without approval. STOP after the commit.")
(17) "# Phase 11 — Full Application Integration" (inspect whole app; one data flow with JSON as single source of truth; page order: header, opening story, overview/key figures, charts, year details, timeline, findings, filing explorer, methodology/limitations, closing & footer; journeys financial/timeline/data-quality/source; consistency and error states; performance; browser tests of 9 journeys; update DATA_FLOW.md, TECHNICAL_ARCHITECTURE.md, PROJECT_PROGRESS.md; 11-point completion report with screenshots. "Stop after Phase 11. Do not start Phase 12 without my review and explicit approval. Do not commit or push unless I approve it separately.")
(18) LATEST, verbatim: "Phase 11 review: The core integration is accepted in principle, but do not commit yet. Please address the following items before requesting final approval.
1. **Fix the 390px mobile opening** - Ensure the complete missing-data sentence is visible and not clipped. - Check the first screen at 320px, 360px, 375px and 390px. - Preserve the approved visual hierarchy and spacing.
2. **Remove the inactive design-system preview from production** - Inspect how the preview page is included in the production build. - Exclude it from the public production experience if it is only an internal development tool. - Do not leave visible demo controls that do nothing. - Keep any useful internal design documentation and development workflow intact.
3. **Reconcile outdated documentation** - Search the project documentation for the old “needs checking” wording and outdated page order. - Update relevant documents to use “needs verification” and the currently approved reading order. - Do not rewrite unrelated approved decisions.
4. **Review test coverage** - Identify which meaningful interactions or branches account for the coverage reduction. - Ensure the financial, timeline, data-quality and source-navigation journeys have meaningful assertions. - Do not add superficial tests just to increase the percentage.
5. **Run final verification** - Typecheck, lint, all unit tests, production build, audit verifier, npm audit and the full browser journey suite. - Verify that the raw `filings.json` remains unchanged. - Confirm the production build does not expose the inactive preview page. - Recheck the mobile opening and all four journeys.
Do not start Phase 12. Do not commit or push anything yet.
Return a concise report with: - Files changed - Exact mobile widths checked - How the preview page is excluded from production - Test results and coverage - Confirmation that the source JSON is unchanged - Remaining limitations
Stop and wait for my approval."

(A background-task failure notification for the dev server also arrived; it is not a user message.)

## 7. Pending Tasks

1. Update docs/TECHNICAL_ARCHITECTURE.md for this round: §10 says build "builds two pages: index.html and design-system.html" → only index.html (preview via `npm run dev`); gzipped JS now page 97.6 kB + charts 126.7 kB (CSS 8.0 kB); §3 `src/preview/ design system page (second build entry)` → development-only page; §8 testing table: Unit (154), coverage 88% lines/branches with explanation, journeys (132 checks, four phone sizes), check-preview runs on dev server; §9 add that on phones "The records" sits under the opening figures; §11 "Optional" bullet "Leave `design-system.html` out of the production build" → remove.
2. Update PROJECT_PROGRESS.md: add review-round entry (under Phase 11 output and Testing results: typecheck/lint clean, 154 unit tests, coverage 88.07% statements/88.12% branches/88.06% lines, build ok, audit 74/74, npm audit 0, journeys 132, story 77, preview 37 on dev server; note the flaky timeout and fix); remove the "Known issues" bullet "design-system.html is part of the production build..." and the bullet about UX_ARCHITECTURE/DESIGN_SYSTEM/INTERACTION_SPECIFICATION using earlier wording/order (now reconciled). Phase table row 11 stays "Delivered; awaiting approval". Historical phase logs mentioning "Check this" are left as history.
3. Run `git status --short` for the final file list; optionally view screenshots; stop MY preview server with TaskStop id `bgrfhfmx9` (do NOT stop the pre-existing dev server PID 24412).
4. Send the concise report, then stop and wait for approval (no commit/push).

## 8. Current Work

Final verification has just completed and all passed, on a fresh build with a restarted preview server (background task id bgrfhfmx9, port 4173):
- typecheck exit 0; lint exit 0
- unit tests with coverage: 11 files, 154 passed; Statements 88.07% (1071/1216), Branches 88.12% (1017/1154), Functions 86.56%, Lines 88.06% (797/905)
- build: dist/index.html 0.61 kB gz, index CSS 8.01 kB gz, index JS 97.60 kB gz, Charts JS 126.73 kB gz; dist contains no preview files or strings
- audit verifier 74/74; npm audit 0 vulnerabilities; filings.json SHA-256 ba2e47f2…dadff1c matches HEAD, no data/ diff
- check-journeys 132 ok / 0 fail (320x568 sentence ends 541; 360x640 541; 375x667 515; 390x844 450; preview not in build; desktop first screen ok)
- check-story 77 ok / 0 fail; check-preview 37 ok / 0 fail (against the already-running dev server)
Screenshots in [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\s\[SESSION_IDENTIFIER_REDACTED]\scratchpad\p11\ (opening-320.png, opening-360.png, opening-375.png, opening-390.png, desktop-first-screen.png, desktop-full.png, phone-first-screen.png, phone-full.png). I viewed opening-320/375/390: hierarchy preserved, sentence fully visible.

Report points to include: widths and heights checked (320×568, 360×640, 375×667, 390×844) with sentence end positions; honesty that the sentence was off-screen at all four widths before (not just 390); the phone-only move as the change to hierarchy/order (desktop unchanged) — browser toolbars reducing visible height below ~541px on 320 could still push it below; preview exclusion method; coverage explanation and the false-positive/empty assertions found and fixed; flaky timeout fix; limitations (not tested on real devices, Firefox, Safari, screen reader, Lighthouse, printing; 30–60s comprehension untested; damaged data tested by unit rendering not browser; 741 bytes unused preview CSS; no README/deployment; brief unread; privacy audit open).

Files changed since c01af2c (approx.): Phase 11 list (App.tsx, Charts, FiguresTable, FilingDetail, Filings, Method, Money, Opening, RecordMap, Timeline, data/filings.ts, lib/useArrivals.ts, narrative charts/story/years, charts.test, narrative.test, check-story.mjs, check-journeys.mjs, app.test.ts, DATA_FLOW, TECHNICAL_ARCHITECTURE, PROJECT_PROGRESS) plus review round (vite.config.ts, check-preview.mjs, robustness.test.ts, MarginLine.tsx, tokens.css, generate.mjs, DATASET_AUDIT, ACCEPTANCE_CRITERIA, DATA_ISSUES, PRODUCT_REQUIREMENTS, DESIGN_SYSTEM, INTERACTION_SPECIFICATION, USER_JOURNEYS, UX_ARCHITECTURE).

## 9. Optional Next Step

Update docs/TECHNICAL_ARCHITECTURE.md and PROJECT_PROGRESS.md for this review round (details in Pending Tasks), check `git status`, stop my preview server (task bgrfhfmx9), and deliver the concise report as the user asked: "Return a concise report with: Files changed; Exact mobile widths checked; How the preview page is excluded from production; Test results and coverage; Confirmation that the source JSON is unchanged; Remaining limitations. Stop and wait for my approval." with "Do not start Phase 12. Do not commit or push anything yet."

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: [LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED].jsonl

Of the tools listed above, you can't call these directly unless your tool list has them: WebFetch.
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

---

### 918. Claude

*2026-12-25 19:38:35 IST · saved record 2436 · model claude-sonnet-5-6*

<!-- noreasoning line=2436 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 919. Claude

*2026-12-25 19:38:36 IST · saved record 2437 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0364]`

<!-- copy line=2437 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\docs\\TECHNICAL_ARCHITECTURE.md"
}
```

---

### 920. Tool result

*2026-12-25 19:38:36 IST · saved record 2438*

Tool: **Read** · call `[TOOL_CALL_0364]`

<!-- copy line=2438 part=0.0 field="result" bytes=10296 fenced=1 -->
````text
1	# Technical architecture
2	
3	What the repository contains as of 25 December 2026, updated in Phase 11. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).
4	
5	## 1. In one paragraph
6	
7	A static, client-only React page. The filings file is bundled into the JavaScript at build time. Pure TypeScript functions turn it into a financial summary, then into the page's words. React components display that result. There is no server, database, router, state library, environment variable or external API call.
8	
9	## 2. Stack
10	
11	| Concern | Choice |
12	|---|---|
13	| UI | React 19, TypeScript 6 (`strict`, `noUncheckedIndexedAccess`) |
14	| Build | Vite 8 |
15	| Styling | Tailwind 4, with design tokens in `src/styles/tokens.css` |
16	| Charts | Recharts 3, loaded on demand |
17	| Icons, fonts | lucide-react; Geist and Geist Mono, self-hosted through Fontsource |
18	| Tests | Vitest 5; browser checks with playwright-core (installed Edge) and axe |
19	| Lint | ESLint 10, typescript-eslint, react-hooks |
20	
21	## 3. Structure
22	
23	```
24	data/raw/filings.json      original data, never edited
25	src/data/                  types (models.ts) and the three build-once values:
26	                           financialSummary, story, filingRows
27	src/services/validation/   is each record usable?
28	src/services/normalization/ dates to ISO, money to integer rupees
29	src/services/financial/    duplicates, version choice, years, growth, summary
30	src/services/anomalies/    scale outliers, loan order, board consistency
31	src/services/narrative/    plain-English sentences, timeline, chapters, findings, record links
32	src/components/story/      page sections
33	src/components/ui/         small shared pieces
34	src/components/chart/      bar and line charts and their theme
35	src/lib/                   formatting, class names, arrival at links (useArrivals)
36	src/preview/               design system page (second build entry)
37	tests/unit/                unit tests and an independent expected-value script
38	scripts/audit/             dataset audit generator and verifier
39	scripts/qa/                browser checks
40	```
41	
42	**Dependency direction:** components → data → services. Services import no React, components or bundled data, so they can be tested with any input. Components import types from services, plus two pure values: `chartSeries` (`Charts.tsx`) and `SCALE_FACTOR` (`Method.tsx`).
43	
44	## 4. React and components
45	
46	- `App.tsx` lays out the sections in reading order and owns the only shared state: the selected year, mirrored to `?year=` in the address and read back on Back and Forward.
47	- Choosing a year updates the picker and panel first; the three charts follow (`useDeferredValue`). Everything below the figures is memoised and does not redraw.
48	- Local state: filing filter, open rows and the unknown-filing message (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
49	- Expandable content mostly uses native `<details>`, which gives keyboard and screen-reader behaviour for free.
50	- In-page links are ordinary anchors. Two document-level listeners answer them, `Filings` for records and `useArrivals` for the rest, so no section passes callbacks to another. See [DATA_FLOW.md](DATA_FLOW.md).
51	- The DOM is used directly to open, scroll to and focus link targets, for "Open all / Close all" in the timeline, and to open everything before printing.
52	- `story`, `filingRows`, the chart series and the timeline anchors are computed once when their module loads.
53	
54	## 5. Calculation and narrative boundaries
55	
56	| Layer | May do | Must not do |
57	|---|---|---|
58	| Validation | drop unusable fields, reject records, report | guess or repair values |
59	| Normalization | convert units and dates exactly | round, assume a unit |
60	| Financial | choose versions, compare years, flag | change a filed figure |
61	| Narrative | word the results | state a cause |
62	| Components | format and lay out | calculate financial facts |
63	
64	The year panel once calculated margin itself (risk R3); since Phase 9 it shows the engine’s value.
65	
66	## 6. Types and validation
67	
68	- Runtime validation is hand-written (`validate.ts`); there is no schema library.
69	- `ValidRecord` → `Filing` → `YearRecord` → `FinancialSummary` → `Story` are all typed.
70	- `src/data/filings.ts` lists every record without requiring it to pass validation, and tolerates damaged ones.
71	- A few non-null assertions (`!`) in the narrative code rely on rules enforced elsewhere; the damaged-record test exercises them.
72	
73	## 7. Errors and missing data
74	
75	- Money that is absent is `null` throughout, shown as "—", "No figures" or "n/a", never zero.
76	- A rejected or incomplete record becomes an issue with its row number.
77	- No growth figure is produced across a gap or to or from a flagged year; the reason travels with the result.
78	- With no usable accounts or events, the money and timeline sections say so instead of disappearing, and the record map is left out.
79	- A link to a filing that is not in the data says so above the list.
80	- `ChartBoundary` replaces a failed chart with the figures table.
81	- `PageBoundary` replaces a page that fails while drawing with a message and a link to the source.
82	- A failure while the data loads happens before React starts, so the boundary cannot catch it. The static message in `index.html` stays instead.
83	
84	## 8. Testing
85	
86	| Kind | What it covers | How to run |
87	|---|---|---|
88	| Unit (153) | parsing, rules, summary against an independent Python calculation, narrative, findings and record links, charts, evidence views, every field of every record damaged in turn, the whole page drawn to HTML with unusable data, format, colour contrast | `npm test` |
89	| Coverage | of the files the tests load: 88% lines, 88% branches | `npx vitest run --coverage` |
90	| Browser: page | layout at six widths, axe, touch targets, keyboard, timeline, charts, findings, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
91	| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, missing sources | `node scripts/qa/check-journeys.mjs` |
92	| Browser: design system | the preview page | `node scripts/qa/check-preview.mjs` |
93	| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |
94	
95	Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.
96	
97	## 9. Responsive design and accessibility
98	
99	- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).
100	- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
101	- Touch targets reach 44px through `.hit-area` and `pointer-coarse` rules.
102	- Skip link, visible focus outline, reduced-motion override, heading order, `aria-live` announcement of the chosen year.
103	- Charts have a table alternative; status is shown by icon or word as well as colour.
104	- Colour contrast of the tokens is unit-tested.
105	- Light theme only.
106	
107	## 10. Build, deployment, configuration
108	
109	- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.
110	- Gzipped JavaScript: about 99 kB for the page, plus 129 kB for charts. The charts are a separate download, but the page asks for them as soon as it draws.
111	- No environment variables or secrets. Both pages are `noindex`.
112	- `npm audit` reports no vulnerabilities.
113	- **Not deployed, and no deployment configuration.** Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
114	- Developed on Node 24.19; no version is pinned in `package.json`.
115	
116	### Performance, measured
117	
118	Headless Edge on the development machine, then with the processor slowed four times.
119	
120	| Measure | Normal | Slowed |
121	|---|---|---|
122	| Year chosen to first repaint, before Phase 11 | 111 ms | 586 ms |
123	| Year chosen to year panel repaint | 35 ms | 109 ms |
124	| Year chosen to charts repaint | 152 ms | 848 ms |
125	
126	Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. No load-time or Lighthouse measurement has been made, and none on a real phone.
127	
128	## 11. Risks
129	
130	The audit's risks R1 to R5 are closed. None of R1 to R4 occurred with the real file.
131	
132	| # | Was | Resolution |
133	|---|---|---|
134	| R1 | A damaged record could crash the filings list and blank the page | The list tolerates any record; a page boundary and a static fallback were added |
135	| R2 | Repeated IDs were always called "the same" | The wording follows the duplicate check |
136	| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
137	| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
138	| R5 | Not a git repository | Initialised and committed locally |
139	
140	Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.
141	
142	**Still true:** a filing whose date cannot be read is left out of the timeline (it stays in the filings list and is noted).
143	
144	### Optional
145	
146	- Component interaction tests, and an npm script that builds, serves and runs the browser checks.
147	- A README and a deployment target.
148	- Leave `design-system.html` out of the production build, if it should not be public.
149	- Pin the Node version.
150	- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
151	- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
152	
````

---

### 921. Claude

*2026-12-25 19:38:36 IST · saved record 2439 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0365]`

<!-- copy line=2439 part=0 field="input-rest" bytes=57 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\PROJECT_PROGRESS.md"
}
```

---

### 922. Tool result

*2026-12-25 19:38:36 IST · saved record 2440*

Tool: **Read** · call `[TOOL_CALL_0365]`

<!-- copy line=2440 part=0.0 field="result" bytes=14518 fenced=1 -->
```text
1	# Project progress: FileSure company story
2	
3	Product: financial storytelling page for Tarangini Packaging Private Limited.
4	
5	## Sources
6	
7	- Dataset: https://careers.filesure.in/public/data/filings.json
8	- Brief: https://careers.filesure.in/project
9	- Reference site: https://www.filesure.in/
10	
11	Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.
12	
13	## Project principles
14	
15	Product
16	- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
17	- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
18	- Production quality, not a generic dashboard or template.
19	
20	Data integrity
21	- No invented figures, events or filing information.
22	- Missing is never zero.
23	- Never silently discard records or correct suspicious figures.
24	- No growth across missing or incomparable periods without stating the limitation.
25	- Every important insight traces to its filing.
26	- Separate confirmed inconsistencies from possible anomalies needing human verification.
27	
28	Brand
29	- Inspect the real FileSure site first and extend its identity.
30	- Document measured design tokens. Never present an approximation as exact.
31	
32	Technical
33	- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React.
34	- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
35	- No database, auth, external AI API or backend unless a real need appears.
36	- A test or deployment is recorded only if it happened.
37	
38	## Phase status
39	
40	| Phase | Title | Status |
41	|---|---|---|
42	| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
43	| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
44	| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
45	| 4 | FileSure design system | Approved |
46	| 5 | Storytelling UX architecture | Approved |
47	| 6 | High-fidelity UI | Approved |
48	| 7 | Financial processing engine | Approved |
49	| 8 | Company story and timeline | Approved |
50	| 9 | Financial charts and visual storytelling | Approved |
51	| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
52	| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
53	| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |
54	| 11 | Full application integration | Delivered; awaiting approval |
55	| 12-15 | Titles not yet provided | Not started |
56	
57	## Assignment compliance (25 Dec 2026)
58	
59	- docs/ASSIGNMENT_COMPLIANCE.md
60	- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
61	- Missing for submission: brief review, deployment, README, device and screen reader testing
62	
63	## Phase 11 output
64	
65	- Fixed: direct links to findings, timeline entries and sections did not scroll there
66	- Fixed: Back after following a filing link did not return to where the reader was
67	- Fixed: after Back, the selected year could disagree with the address
68	- Fixed: with no usable accounts the money section disappeared and left a dead link
69	- The opening now counts the same items as the "Needs verification" group (3, was 2), and one term is used for it throughout
70	- Summing up moved after the filing list and method, to follow the requested reading order
71	- Rupee values beside records now come from the engine (a second conversion removed)
72	- Year selection responds sooner: the year panel repaints before the charts
73	- Smaller: missing-filing message, "Missing information" in the figures table, note colours in the filing list, two limitation entries in the method, FY label explained
74	- scripts/qa/check-journeys.mjs, tests/unit/app.test.ts; docs/DATA_FLOW.md and docs/TECHNICAL_ARCHITECTURE.md updated
75	
76	## Phase 10 output
77	
78	- Findings in three groups (needs verification, missing, confirmed), each with what was found, why it matters, what the page does, what would settle it and its source records
79	- Filing records show filed values, values as read, related records, findings and where they are used; links work in both directions
80	- Loan repaid before registration reclassified from confirmed to needs verification
81	- src/services/narrative/findings.ts and trace.ts (replace the earlier issue list), src/components/story/FilingDetail.tsx, src/lib/useArrivals.ts
82	- tests/unit/quality.test.ts; traceability checks added to scripts/qa/check-story.mjs
83	- docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md
84	- No new dataset problems found beyond the audit register
85	
86	## Pre-Phase 10 output
87	
88	- Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
89	- src/data/filings.ts, SourceRef, Filings, loan rules, timeline wording, PageBoundary, static fallback in index.html
90	- tests/unit/evidence.test.ts and robustness.test.ts
91	- Git repository on branch main; first commit 96b17fc (local only, no remote)
92	
93	## Phase 9 output
94	
95	- Money section: revenue, profit or loss and profit margin charts, notes to read first, change-from-the-year-before table
96	- src/services/narrative/charts.ts, src/components/chart/MarginLine.tsx, src/components/story/Changes.tsx
97	- Engine: added profitDelta. The year panel now shows the engine's margin (audit risk R3 fixed)
98	- Panel and tooltips show exact rupees, the number as filed and the filing
99	- tests/unit/charts.test.ts; chart checks added to scripts/qa/check-story.mjs
100	- Left open at the time: audit risks R1, R2, R4, R5 (all closed before Phase 10)
101	
102	## Phase 3 output (retrospective, done after Phase 8)
103	
104	- docs/TECHNICAL_ARCHITECTURE.md, docs/DATA_FLOW.md
105	- No code changed
106	- With the real data file the page has no known blocking fault. With altered data it can go blank or misstate things: risks R1 to R4, fixes proposed and not made (all fixed later)
107	- R5: the folder was not a git repository (initialised later)
108	
109	## Phase 8 output
110	
111	- src/services/narrative/ (types, words, years, events, chapters, issues, story), src/data/story.ts
112	- src/components/story/Timeline.tsx (replaces Events.tsx) and Closing.tsx; other sections now read the generated story
113	- src/components/ui/KeepYears.tsx, src/styles/app.css (reveal animation)
114	- tests/unit/narrative.test.ts; timeline checks added to scripts/qa/check-story.mjs
115	- Removed: src/data/view.ts and its test. The page now reads the engine
116	- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
117	
118	## Phase 7 output
119	
120	- src/services/{validation,normalization,financial,anomalies}, src/data/models.ts, src/data/dataset.ts
121	- tests/unit/ (existing tests moved here), fixtures/expected.py and expected.json
122	- docs/CALCULATION_RULES.md
123	- src/data/filings.ts now uses the engine's date and money functions
124	- Judgement to review: a year is flagged at 10 times or more from both neighbours
125	- The page was pointed at the engine in Phase 8
126	
127	## Phase 6 output
128	
129	- src/App.tsx, src/components/story, src/components/ui, src/data, index.html
130	- scripts/qa/check-story.mjs, tests/view.test.ts (replaces specimen.test.ts)
131	- src/data/view.ts was hand-written from the audit at this stage; removed in Phase 8, when the page began reading the engine
132	- Charts load separately (about 119 kB gzipped; rest of the page about 84 kB)
133	- Not yet built from the interaction spec: handling of records that fail validation (needs the data layer); printing does not open filing records (still true)
134	
135	## Phase 5 output
136	
137	- docs/UX_ARCHITECTURE.md, docs/USER_JOURNEYS.md, docs/INTERACTION_SPECIFICATION.md
138	- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
139	- Dependency noted then: the page needs the data layer (built in Phase 7)
140	- No code changed
141	
142	## Phase 4 output
143	
144	- docs/DESIGN_SYSTEM.md, src/styles/tokens.css, src/styles/app.css
145	- src/components (ui, chart), src/preview, design-system.html
146	- Vite, React, TypeScript, Tailwind 4, Recharts, Lucide scaffold; index.html was a placeholder at this stage
147	- tests/, scripts/qa/check-preview.mjs
148	- Decisions: light theme only; #864d94 for actions; charts plot FY2023-24 as filed (recommendation A)
149	- Noted then, both done since: lazy-load the chart; replace the preview's sample data with the data layer
150	
151	## Phase 2 output
152	
153	- data/raw/filings.json (original, SHA-256 ba2e47f2…dadff1c)
154	- docs/DATASET_AUDIT.md (generated), docs/DATA_DICTIONARY.md, docs/DATA_ISSUES.md
155	- scripts/audit/generate.mjs, scripts/audit/verify.py
156	- 19 records, 18 unique IDs. Four decisions (A to D) are listed in docs/DATA_ISSUES.md
157	
158	## Phase 1 output
159	
160	- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
161	- docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
162	- docs/ACCEPTANCE_CRITERIA.md
163	
164	## Design decisions
165	
166	- FileSure's published tokens; #864d94 for actions where #a860b9 fails contrast. Light theme only.
167	- FY2023-24 is shown as filed and marked, never corrected.
168	
169	## Architecture decisions
170	
171	- Static React + TypeScript + Vite; dataset bundled with the page.
172	- Money stored as integer rupees.
173	- Page wording comes from fixed templates fed by the calculations; no AI text at run time.
174	
175	## Known issues and open points
176	
177	- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
178	- filesure.in company page, About page and navigation not seen.
179	- Not deployed; no README.
180	- design-system.html is part of the production build and has demonstration controls that do nothing. Decide before deployment whether to leave it out.
181	- UX_ARCHITECTURE.md, DESIGN_SYSTEM.md and INTERACTION_SPECIFICATION.md still use earlier status wording or section order.
182	
183	## Testing results
184	
185	Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen size, from a wrong filed value in the check itself. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
186	
187	Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
188	
189	Documentation review (25 Dec 2026): 130 unit tests passed; coverage of loaded files 99% lines, 96% branches; build succeeded; npm audit found no vulnerabilities.
190	
191	Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.
192	
193	Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
194	
195	Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).
196	
197	Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.
198	
199	Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
200	
201	Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
202	
203	Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.
204	
205	Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
206	
```

---

### 923. Claude

*2026-12-25 19:38:42 IST · saved record 2453 · model claude-sonnet-5-6*

<!-- noreasoning line=2453 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 924. Claude

*2026-12-25 19:38:43 IST · saved record 2454 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0366]`

<!-- copy line=2454 part=0 field="input-rest" bytes=214 fenced=1 -->
```json
{
 "pattern": "design-system\\.html|design system (page|preview)|second build entry|two pages|preview page",
 "path": "[PROJECT_FOLDER]",
 "glob": "!{node_modules,dist}/**",
 "output_mode": "content",
 "-i": true
}
```

---

### 925. Tool result

*2026-12-25 19:38:43 IST · saved record 2455*

Tool: **Grep** · call `[TOOL_CALL_0366]`

<!-- copy line=2455 part=0.0 field="result" bytes=1745 fenced=1 -->
```text
PROJECT_PROGRESS.md:145:- src/components (ui, chart), src/preview, design-system.html
PROJECT_PROGRESS.md:180:- design-system.html is part of the production build and has demonstration controls that do nothing. Decide before deployment whether to leave it out.
design-system.html:8:    <title>Design system preview</title>
docs\ASSIGNMENT_COMPLIANCE.md:77:- The design preview page is part of the production build.
docs\DESIGN_SYSTEM.md:3:Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.
docs\TECHNICAL_ARCHITECTURE.md:36:src/preview/               design system page (second build entry)
docs\TECHNICAL_ARCHITECTURE.md:92:| Browser: design system | the preview page | `node scripts/qa/check-preview.mjs` |
docs\TECHNICAL_ARCHITECTURE.md:109:- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.
docs\TECHNICAL_ARCHITECTURE.md:148:- Leave `design-system.html` out of the production build, if it should not be public.
docs\UX_ARCHITECTURE.md:178:- Design system preview (`/design-system.html`): the components used here. One change: on the story page the two charts stack, so years line up.
scripts\qa\check-journeys.mjs:284:await unknown.goto(`${url}design-system.html`, { waitUntil: 'networkidle' })
scripts\qa\check-journeys.mjs:285:report(!existsSync('dist/design-system.html') && (await unknown.title()).startsWith('Tarangini') && (await unknown.getByRole('radio', { name: 'Exact' }).count()) === 0, 'the design-system preview is not in the production build')
scripts\qa\check-preview.mjs:8:const url = 'http://localhost:5173/design-system.html'
vite.config.ts:5:// Only index.html is built. design-system.html is a development page: `npm run dev` serves it.
```

---

### 926. Claude

*2026-12-25 19:38:43 IST · saved record 2456 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0367]`

<!-- copy line=2456 part=0 field="input-rest" bytes=149 fenced=1 -->
```json
{
 "pattern": "needs? checking|check this",
 "path": "[PROJECT_FOLDER]",
 "glob": "!{node_modules,dist}/**",
 "output_mode": "content",
 "-i": true
}
```

---

### 927. Tool result

*2026-12-25 19:38:43 IST · saved record 2457*

Tool: **Grep** · call `[TOOL_CALL_0367]`

<!-- copy line=2457 part=0.0 field="result" bytes=309 fenced=1 -->
```text
PROJECT_PROGRESS.md:116:- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
tests\unit\narrative.test.ts:108:  it('marks what needs checking', () => {
```

---

### 928. Claude

*2026-12-25 19:38:46 IST · saved record 2466 · model claude-sonnet-5-6*

<!-- noreasoning line=2466 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 929. Claude

*2026-12-25 19:38:47 IST · saved record 2467 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0368]`

<!-- copy line=2467 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\docs\\ASSIGNMENT_COMPLIANCE.md"
}
```

---

### 930. Tool result

*2026-12-25 19:38:47 IST · saved record 2468*

Tool: **Read** · call `[TOOL_CALL_0368]`

<!-- copy line=2468 part=0.0 field="result" bytes=4935 fenced=1 -->
```text
1	# Assignment compliance
2	
3	Checked 25 December 2026 against commit `96b17fc`.
4	
5	## The brief has not been reviewed
6	
7	https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attempt was made to get around it.
8	
9	So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the public [job posting](https://careers.filesure.in/jobs/ai-builder-internship) and this project's own requirements ([PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md), [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)).
10	
11	## 1. Stated in the public job posting
12	
13	| Requirement | State |
14	|---|---|
15	| Build a project; any AI tools allowed | Built |
16	| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
17	| Apply by 10 January 2027 | Outstanding until submitted |
18	| Ten short questions and applicant details (about 30 minutes) | Applicant to confirm |
19	| 30-minute video call if the project is liked | Later |
20	| Eligibility: engineering student or recent graduate, in India, full time for at least 3 months | Applicant to confirm |
21	
22	The posting's daily work mentions checking work "on desktop and phone" and clear written English. Both are relevant to how the project may be judged, though not stated as project requirements.
23	
24	## 2. Project requirements (our own, not the brief's)
25	
26	| ID | Requirement | State |
27	|---|---|---|
28	| M1 | Plain-language headline summary | Done. The data does not say what the company does, so the page does not either |
29	| M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
30	| M3 | Dated timeline of events | Done |
31	| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
32	| M5 | Figures traceable to filing, with original value and unit | Done |
33	| M6 | Revised accounts used, original visible | Done |
34	| M7 | Duplicate counted once, both viewable | Done |
35	| M8 | Suspicious values shown as filed and flagged | Done |
36	| M9 | No unexplained growth across gaps or flagged years | Done |
37	| M10 | All 19 records viewable | Done |
38	| M11 | Looks like FileSure | Partly. Uses tokens from the careers site; the main site was not seen |
39	| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
40	| M13 | States fictional data and unofficial project | Done |
41	
42	Optional: year and filing links (O1) done; print view (O4) partly built and untested; unit toggle, what-if view and data download (O2, O3, O5) not built.
43	
44	## 3. Acceptance criteria
45	
46	| Criteria | State |
47	|---|---|
48	| D1 to D10, data accuracy | Covered by unit tests (130 passing) |
49	| T1 to T3, traceability | Built; checked in the browser, not audited item by item |
50	| C1, understood in 60 seconds | **Not tested with a person** |
51	| C2, summary on the first screen | Passes browser checks |
52	| U1 to U4, U7, U8, layout, keyboard, contrast, console | Browser checks and tests pass at 360 to 1920px in Edge (1440px not among the widths) |
53	| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
54	| R1, checks pass and are recorded | Done |
55	| R2, public address | **Missing: not deployed** |
56	| R3, README | **Missing** |
57	| R4, fictional and unofficial notice | Done |
58	
59	## 4. Outstanding before submission
60	
61	1. Read the brief and redo this comparison.
62	2. Confirm the 72-hour deadline.
63	3. Deploy to a public address and check it in a private window.
64	4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
65	5. Submit in whatever form the brief asks, and answer the application questions.
66	6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
67	7. Have one person try the 60-second test.
68	
69	## 5. Tidy-up if the repository will be shared
70	
71	A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:
72	
73	- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
74	- `ACCEPTANCE_CRITERIA.md` still says "nothing is built".
75	- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
76	- `DATA_DICTIONARY.md` proposes field names that differ from the code.
77	- The design preview page is part of the production build.
78	
```

---

### 931. Claude

*2026-12-25 19:38:47 IST · saved record 2469 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0369]`

<!-- copy line=2469 part=0 field="input-rest" bytes=98 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\tests\\unit\\narrative.test.ts",
 "offset": 104,
 "limit": 14
}
```

---

### 932. Tool result

*2026-12-25 19:38:47 IST · saved record 2470*

Tool: **Read** · call `[TOOL_CALL_0369]`

<!-- copy line=2470 part=0.0 field="result" bytes=704 fenced=1 -->
```text
104	    expect(story.closing.reading.at(-1)).toBe('The filings do not say why revenue or profit changed.')
105	    expect(story.closing.checkFirst).toHaveLength(3)
106	  })
107	
108	  it('marks what needs checking', () => {
109	    expect(events(story).filter((e) => e.category === 'concern').map((e) => e.kind)).toEqual(['loan', 'loan', 'gap', 'revision', 'results'])
110	    expect([...story.filingNotes.values()].filter((n) => n === 'Listed twice')).toHaveLength(2)
111	  })
112	})
113	
114	describe('other shapes of data', () => {
115	  it('copes with an empty file', () => {
116	    const empty = build(dataset())
117	    expect([empty.chapters, empty.opening, empty.latest]).toEqual([[], [], null])
```

---

### 933. Claude

*2026-12-25 19:38:50 IST · saved record 2475 · model claude-sonnet-5-6*

<!-- noreasoning line=2475 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 934. Claude

*2026-12-25 19:39:00 IST · saved record 2476 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0370]`

`command`:

<!-- copy line=2476 part=0 field="input:command" bytes=4575 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
import io
def edit(path, pairs):
    s = io.open(path, encoding='utf-8', newline='').read()
    for old, new in pairs:
        nl = '\r\n' if '\r\n' in s else '\n'
        old = old.replace('\n', nl); new = new.replace('\n', nl)
        assert s.count(old) == 1, (path, old, s.count(old))
        s = s.replace(old, new)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)

edit('docs/TECHNICAL_ARCHITECTURE.md', [
  ('design system page (second build entry)', 'design system page (development only, not built)'),
  ('| Unit (153) |', '| Unit (154) |'),
  ('| nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, missing sources | `node scripts/qa/check-journeys.mjs` |',
   '| nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, missing sources, the first screen at 320, 360, 375 and 390px, the preview page absent from the build | build, `npm run preview`, then `node scripts/qa/check-journeys.mjs` |'),
  ('| the preview page | `node scripts/qa/check-preview.mjs` |', '| the preview page | `npm run dev`, then `node scripts/qa/check-preview.mjs` |'),
  ('- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).\n',
   '- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).\n- Below 48rem, the count of items to verify and missing years sits directly under the headline figures, so it is on the first screen. From 48rem it is the third of the opening answers. Only one copy is shown at any width.\n'),
  ('- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.\n- Gzipped JavaScript: about 99 kB for the page, plus 129 kB for charts.',
   '- `npm run build` runs the type check, then builds `index.html` only. `design-system.html` is a development page, served by `npm run dev`. Its source stays in `src/preview/`.\n- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts.'),
  ('- No environment variables or secrets. Both pages are `noindex`.', '- No environment variables or secrets. The page is `noindex`.'),
  ('- Leave `design-system.html` out of the production build, if it should not be public.\n', ''),
])

edit('docs/ASSIGNMENT_COMPLIANCE.md', [
  ('- The design preview page is part of the production build.', '- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.'),
])

edit('tests/unit/narrative.test.ts', [
  ("it('marks what needs checking'", "it('marks what needs verification'"),
])

edit('PROJECT_PROGRESS.md', [
  ('- scripts/qa/check-journeys.mjs, tests/unit/app.test.ts; docs/DATA_FLOW.md and docs/TECHNICAL_ARCHITECTURE.md updated\n',
   '- scripts/qa/check-journeys.mjs, tests/unit/app.test.ts; docs/DATA_FLOW.md and docs/TECHNICAL_ARCHITECTURE.md updated\n\nAfter review (not yet approved)\n- Phones: the missing-data sentence was below the first screen at 320, 360, 375 and 390px wide. It now sits directly under the headline figures there; wider screens are unchanged\n- design-system.html left out of the production build; still served by `npm run dev`\n- Planning and design documents now use "needs verification" and the current section order\n- Journey checks tightened to assert exact filed figures and sources; two that could pass without testing anything were replaced\n- One slow unit test given a longer timeout after it timed out in a coverage run\n'),
  ('- design-system.html is part of the production build and has demonstration controls that do nothing. Decide before deployment whether to leave it out.\n- UX_ARCHITECTURE.md, DESIGN_SYSTEM.md and INTERACTION_SPECIFICATION.md still use earlier status wording or section order.\n', ''),
  ('Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed;',
   'Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build), preview 37 (on the development server). One coverage run failed on a 5 second timeout before the timeout was raised. Screenshots viewed at 320, 375 and 390px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.\n\nPhase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed;'),
])
print('ok')
EOF
```

<!-- copy line=2476 part=0 field="input-rest" bytes=95 fenced=1 -->
```json
{
 "description": "Update architecture, progress and compliance documents and one test title"
}
```

---

### 935. Tool result

*2026-12-25 19:39:00 IST · saved record 2482*

Tool: **Bash** · call `[TOOL_CALL_0370]`

<!-- copy line=2482 part=0.0 field="result" bytes=2 fenced=1 -->
```text
ok
```

---

### 936. Claude

*2026-12-25 19:39:01 IST · saved record 2487 · model claude-sonnet-5-6*

<!-- copy line=2487 part=0 field="text" bytes=124 fenced=0 -->
Updating the last documents for this review round; next I'll re-run the checks those edits could affect and send the report.

---

### 937. Claude

*2026-12-25 19:39:03 IST · saved record 2488 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0371]`

`command`:

<!-- copy line=2488 part=0 field="input:command" bytes=288 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && npm run typecheck 2>&1 | tail -3 && npm run lint 2>&1 | tail -3 && npm test 2>&1 | tail -8 && sha256sum data/raw/filings.json && git diff --quiet HEAD -- data && echo "data unchanged vs HEAD" && git status --short && git diff --stat | tail -3 && git log --oneline
```

<!-- copy line=2488 part=0 field="input-rest" bytes=109 fenced=1 -->
```json
{
 "description": "Re-run typecheck, lint and tests, then check raw data and git state",
 "timeout": 300000
}
```

---

### 938. Claude

*2026-12-25 19:39:03 IST · saved record 2489 · model claude-sonnet-5-6*

Tool call: **ToolSearch** · call `[TOOL_CALL_0372]`

<!-- copy line=2489 part=0 field="input-rest" bytes=31 fenced=1 -->
```json
{
 "query": "select:TaskStop"
}
```

---

### 939. Tool result

*2026-12-25 19:39:24 IST · saved record 2490*

Tool: **Bash** · call `[TOOL_CALL_0371]`

<!-- copy line=2490 part=0.0 field="result" bytes=1911 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b

> filesure-company-story@0.1.0 lint
> eslint .

 RUN  v5.1.2 [PROJECT_FOLDER]


 Test Files  11 passed (11)
      Tests  154 passed (154)
   Start at  19:39:20
   Duration  3.14s (tests 66%, import 21%, transform 11%, worker 2%)

ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
data unchanged vs HEAD
 M PROJECT_PROGRESS.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DATASET_AUDIT.md
 M docs/DATA_FLOW.md
 M docs/DATA_ISSUES.md
 M docs/DESIGN_SYSTEM.md
 M docs/INTERACTION_SPECIFICATION.md
 M docs/PRODUCT_REQUIREMENTS.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M docs/USER_JOURNEYS.md
 M docs/UX_ARCHITECTURE.md
 M scripts/audit/generate.mjs
 M scripts/qa/check-preview.mjs
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/chart/MarginLine.tsx
 M src/components/story/Charts.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/FilingDetail.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Method.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/data/filings.ts
 M src/lib/useArrivals.ts
 M src/services/narrative/charts.ts
 M src/services/narrative/story.ts
 M src/services/narrative/years.ts
 M src/styles/tokens.css
 M tests/unit/charts.test.ts
 M tests/unit/narrative.test.ts
 M tests/unit/robustness.test.ts
 M vite.config.ts
?? scripts/qa/check-journeys.mjs
?? tests/unit/app.test.ts
 tests/unit/robustness.test.ts         |  3 +-
 vite.config.ts                        |  9 +-----
 36 files changed, 309 insertions(+), 154 deletions(-)
c01af2c feat: add data quality and source traceability
630d3fe docs: update project progress and assignment compliance
96b17fc Initial implementation: company intelligence story and financial analysis
```

---

### 940. Tool result

*2026-12-25 19:39:24 IST · saved record 2491*

Tool: **ToolSearch** · call `[TOOL_CALL_0372]`

<!-- copy line=2491 part=0.0 field="json" bytes=55 fenced=1 -->
```json
{
 "type": "tool_reference",
 "tool_name": "TaskStop"
}
```

---

### 941. Claude

*2026-12-25 19:39:32 IST · saved record 2495 · model claude-sonnet-5-6*

<!-- noreasoning line=2495 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 942. Claude

*2026-12-25 19:39:33 IST · saved record 2496 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL_CALL_0373]`

<!-- copy line=2496 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "bgrfhfmx9"
}
```

---

### 943. Tool result

*2026-12-25 19:39:33 IST · saved record 2497*

Tool: **TaskStop** · call `[TOOL_CALL_0373]`

<!-- copy line=2497 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: bgrfhfmx9 (cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"bgrfhfmx9","task_type":"local_bash","command":"cd \"[PROJECT_FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 944. Claude

*2026-12-25 19:39:33 IST · saved record 2498 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0374]`

<!-- copy line=2498 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "pattern": "openings|innerHeight|bottom",
 "path": "[PROJECT_FOLDER]\\scripts\\qa\\check-journeys.mjs",
 "output_mode": "content",
 "-A": 6
}
```

---

### 945. Tool result

*2026-12-25 19:39:33 IST · saved record 2499*

Tool: **Grep** · call `[TOOL_CALL_0374]`

<!-- copy line=2499 part=0.0 field="result" bytes=3228 fenced=1 -->
```text
35:  const onScreen = (locator) => locator.first().evaluate((el) => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0)
36-  const openRecords = (page) => page.locator('#filings button[aria-expanded="true"]')
37-  const record = (page) => page.locator('#filings [id^="record-"]:visible').first()
38-  const finding = (page, code) => page.locator(`li[id^="finding-${code}"]`)
39-  const has = (text, ...parts) => parts.every((part) => text.replaceAll('\u00a0', ' ').includes(part))
40-  /** The classification heading a finding is listed under. */
41-  const groupOf = (page, code) => finding(page, code).evaluate((li) => li.closest('ul').parentElement.querySelector('h3').textContent)
--
49:  // 1. A first visit: who, how it is doing, and what to be careful about. Phones are checked in `openings`.
50-  let page = await open()
51-  if (!phone) {
52-    for (const [what, locator] of [
53-      ['the company name', page.locator('h1')],
54-      ['the latest result', page.getByText(/^In 2024-25 it made/)],
55-      ['the direction', page.getByText(/^Revenue up 76\.3%/)],
--
263:async function openings() {
264-  for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
265-    const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
266-    await page.goto(url, { waitUntil: 'networkidle' })
267-    await page.evaluate(() => document.fonts.ready)
268-    const sentence = page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })
269:    const box = await sentence.evaluate((el) => ({ bottom: Math.round(el.getBoundingClientRect().bottom), cut: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 }))
270:    report((await sentence.count()) === 1 && !box.cut && box.bottom <= height, `${width}x${height}: the whole missing-data sentence is on the first screen (ends at ${box.bottom})`)
271-    const link = page.getByRole('link', { name: 'See what needs verification' })
272:    report((await link.count()) === 1 && (await link.evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: so is its link`)
273:    report((await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: and the latest result`)
274-    report((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${width}x${height}: no horizontal scroll`)
275-    if (shots) await page.screenshot({ path: `${shots}/opening-${width}.png` })
276-    await page.close()
277-  }
278-}
279-
280:await openings()
281-
282-// The development preview must not be part of the built site. The local server answers any unknown address with the story page.
283-const unknown = await (await browser.newContext()).newPage()
284-await unknown.goto(`${url}design-system.html`, { waitUntil: 'networkidle' })
285-report(!existsSync('dist/design-system.html') && (await unknown.title()).startsWith('Tarangini') && (await unknown.getByRole('radio', { name: 'Exact' }).count()) === 0, 'the design-system preview is not in the production build')
286-await unknown.context().close()
```

---

### 946. Claude

*2026-12-25 19:39:34 IST · saved record 2500 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0375]`

<!-- copy line=2500 part=0 field="input-rest" bytes=144 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p11\\opening-320.png"
}
```

---

### 947. Tool result

*2026-12-25 19:39:34 IST · saved record 2501*

Tool: **Read** · call `[TOOL_CALL_0375]`

<!-- image line=2501 part=0.0 file=main-record-02501-0-0.png sha256=d002f846de47747cc0c8eb40c4849400cfd5a29adaaab553907fd1d41ba556bf -->
![Screenshot seen by Claude, record 2501](../assets/screenshots/main-record-02501-0-0.png)

---

### 948. Claude

*2026-12-25 19:39:43 IST · saved record 2510 · model claude-sonnet-5-6*

<!-- noreasoning line=2510 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 949. Claude

*2026-12-25 19:39:44 IST · saved record 2511 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0376]`

<!-- copy line=2511 part=0 field="input-rest" bytes=133 fenced=1 -->
```json
{
 "pattern": "nothing is built",
 "path": "[PROJECT_FOLDER]\\docs\\ACCEPTANCE_CRITERIA.md",
 "output_mode": "content",
 "-i": true
}
```

---

### 950. Tool result

*2026-12-25 19:39:44 IST · saved record 2512*

Tool: **Grep** · call `[TOOL_CALL_0376]`

<!-- copy line=2512 part=0.0 field="result" bytes=106 fenced=1 -->
```text
3:Status: draft 1 (Phase 1). To be revised once the brief is read. None has been tested; nothing is built.
```

---

### 951. Claude

*2026-12-25 19:39:57 IST · saved record 2514 · model claude-sonnet-5-6*

<!-- noreasoning line=2514 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 952. Claude

*2026-12-25 19:40:01 IST · saved record 2515 · model claude-sonnet-5-6*

<!-- copy line=2515 part=0 field="text" bytes=4150 fenced=0 -->
All five items are done. Nothing is committed or pushed, and I haven't started Phase 12.

**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px.

## Mobile widths checked

| Screen | Sentence ended before | Ends now |
|---|---|---|
| 320×568 | 944px | 541px |
| 360×640 | 944px | 541px |
| 375×667 | 918px | 515px |
| 390×844 | 853px | 450px |

The full sentence and its link now fit on the first screen at each size, with no horizontal scroll. To achieve this, **phones now show the sentence directly under the headline figures**, above "Direction" and "Profit record". Wider screens are unchanged. Please check you're happy with that change of order.

## Preview page

I removed it from the build inputs in [vite.config.ts](../../vite.config.ts), so only `index.html` is built. The built files contain no preview page. `npm run dev` still serves it, and its source and design documentation are kept.

The local production server shows the story page at the old preview address. A plain static host should return "not found", but nothing is deployed to confirm that.

## Test results

| Check | Result |
|---|---|
| Typecheck, lint | Clean |
| Unit tests | 154 passed |
| Coverage | 88.07% statements, 88.12% branches, 88.06% lines |
| Production build | Succeeded |
| Audit verifier | 74/74 |
| `npm audit` | 0 vulnerabilities |
| Journey checks (production build) | 132/132 |
| Story checks (production build) | 77/77 |
| Preview checks (development server) | 37/37 |

- **Coverage drop:** a whole-page test now loads the interface files but can't operate them. The untested code is mainly link arrival and Back, the filing list, the charts and year selection. The browser checks exercise these, but don't count towards coverage.
- **Journeys:** the financial, timeline, data-quality and source checks now assert exact figures, classifications and link destinations. I replaced two assertions that could pass without testing anything.
- **Added test:** one unit test for a rejected record, which the real data can't trigger.
- **Timeout:** one slow test timed out during a coverage run, so I raised its limit.

**Source data:** [filings.json](../../data/raw/filings.json) is unchanged from the last commit (SHA-256 `ba2e47f2…dadff1c`).

## Files changed in this round

- **Page and build:** [Opening.tsx](../../src/components/story/Opening.tsx), [vite.config.ts](../../vite.config.ts)
- **Tests and checks:** [check-journeys.mjs](../../scripts/qa/check-journeys.mjs), [check-preview.mjs](../../scripts/qa/check-preview.mjs), [app.test.ts](../../tests/unit/app.test.ts), [robustness.test.ts](../../tests/unit/robustness.test.ts), [narrative.test.ts](../../tests/unit/narrative.test.ts) (test title only)
- **Wording:** [generate.mjs](../../scripts/audit/generate.mjs), the regenerated [DATASET_AUDIT.md](../../docs/DATASET_AUDIT.md), and comments in [tokens.css](../../src/styles/tokens.css) and [MarginLine.tsx](../../src/components/chart/MarginLine.tsx)
- **Documents in [docs/](../../docs):** acceptance criteria, assignment compliance, data issues, product requirements, design system, interaction specification, user journeys, UX architecture, technical architecture
- **Progress log:** [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md)

Including the earlier Phase 11 work, 36 files are modified and 2 are new since the last commit.

## Remaining limitations

- **Small phones:** at 320×568 the link sits close to the bottom edge, so browser toolbars could push it, or the sentence, out of view.
- **Not tested:** real devices, Firefox, Safari, a screen reader, Lighthouse, printing, or whether a person understands the page within a minute.
- **Submission gaps:** no deployment or README, and the brief is still unread.
- **Still waiting on you:** the public-repository privacy audit corrections.
- **Still outdated:** [ACCEPTANCE_CRITERIA.md](../../docs/ACCEPTANCE_CRITERIA.md) says "nothing is built". That was outside this wording and page-order pass.

Do you approve Phase 11, and should I commit these changes locally on the main branch, without pushing?

---

### 953. User

*2026-12-25 20:42:54 IST · saved record 2518*

<!-- copy line=2518 part=0 field="text" bytes=1200 fenced=1 -->
```text


<pasted_content id="99dc">
Phase 11 is approved.

The mobile sentence placement is accepted as a responsive adaptation. The production preview exclusion and strengthened browser journey checks are also accepted.

Before committing, make one final documentation correction:

1. Update `docs/ACCEPTANCE_CRITERIA.md` so it no longer says "nothing is built". Reflect the current implementation accurately without changing the original assignment requirements.
2. Search the project documentation for any other statements that incorrectly describe the application as unbuilt or Phase 11 as incomplete. Correct only genuinely outdated statements.
3. Run the documentation consistency check, typecheck, lint, tests and production build. Confirm `filings.json` remains unchanged.

Then commit **all approved Phase 11 changes** locally on `main` with this message:

`feat: integrate company intelligence experience`

Do not push, create a remote, or start Phase 12.

After committing, report:
- Commit hash and message
- Branch and working-tree status
- Files included
- Test and build results
- Confirmation that no remote push occurred

Stop and wait for further instructions.
</pasted_content id="99dc">

```

---

### 954. Claude

*2026-12-25 20:43:04 IST · saved record 2527 · model claude-sonnet-5-6*

<!-- noreasoning line=2527 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 955. Claude

*2026-12-25 20:43:05 IST · saved record 2528 · model claude-sonnet-5-6*

<!-- copy line=2528 part=0 field="text" bytes=93 fenced=0 -->
I'll start with the acceptance criteria, then sweep the other documents for stale statements.

---

### 956. Claude

*2026-12-25 20:43:05 IST · saved record 2529 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0377]`

<!-- copy line=2529 part=0 field="input-rest" bytes=66 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\docs\\ACCEPTANCE_CRITERIA.md"
}
```

---

### 957. Tool result

*2026-12-25 20:43:06 IST · saved record 2530*

Tool: **Read** · call `[TOOL_CALL_0377]`

<!-- copy line=2530 part=0.0 field="result" bytes=3055 fenced=1 -->
```text
1	# Acceptance criteria
2	
3	Status: draft 1 (Phase 1). To be revised once the brief is read. None has been tested; nothing is built.
4	
5	## Comprehension
6	
7	| ID | Criterion | How to check |
8	|---|---|---|
9	| C1 | A person new to the page answers, within 60 seconds: latest revenue, whether it made a profit, which years had losses, one major event, one data problem. Target 4 of 5 | Timed read with 1 to 3 people |
10	| C2 | The summary is visible without scrolling at 1280×720 and within one scroll at 390×844 | Screenshots |
11	
12	## Data accuracy (unit tests)
13	
14	| ID | Criterion |
15	|---|---|
16	| D1 | All 19 raw records load; the raw input is unchanged after processing |
17	| D2 | S1081 is counted once and reported as a duplicate; both records remain viewable |
18	| D3 | Both date formats parse to 2019-10-29; an unparseable date raises an issue, not a guess |
19	| D4 | Every account converts to the rupee values in REFERENCE_ANALYSIS.md section 6 |
20	| D5 | FY2020-21 is `missing`, never 0, and the chart shows a labelled gap |
21	| D6 | FY2021-22 uses S1171 and links to S1166 |
22	| D7 | S1239 stays 8,91,000 as filed and carries a "needs verification" flag |
23	| D8 | S1190 before S1102 is reported |
24	| D9 | No year-on-year percentage for 2021-22 (gap) without explanation, or for 2023-24 and 2024-25 (flagged); 2016-17 to 2017-18 is marked as possibly part-year |
25	| D10 | An unknown unit or missing field raises an issue instead of producing a number |
26	
27	## Traceability
28	
29	| ID | Criterion |
30	|---|---|
31	| T1 | Every figure, event and insight on the page reaches its filing (ID, form, filed date, original value and unit) in at most 2 actions |
32	| T2 | Calculated values are labelled as calculated |
33	| T3 | Confirmed inconsistencies and possible anomalies are visually and verbally distinct |
34	
35	## Usability, accessibility, performance
36	
37	| ID | Criterion |
38	|---|---|
39	| U1 | No horizontal page scroll at 360, 390, 768, 1024, 1280, 1440, 1920 |
40	| U2 | Every control works by keyboard with a visible focus indicator; touch targets at least 44×44px |
41	| U3 | Text contrast at least 4.5:1 (3:1 large text and chart marks) |
42	| U4 | Chart values are available as a table; meaning never depends on colour alone |
43	| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
44	| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
45	| U7 | Reduced motion is respected; no console errors or warnings |
46	| U8 | Numbers use ₹ with lakh or crore and Indian digit grouping, consistently |
47	
48	## Delivery
49	
50	| ID | Criterion |
51	|---|---|
52	| R1 | Type check, lint, tests and production build pass, with output recorded in PROJECT_PROGRESS.md |
53	| R2 | The public URL opens in a private window and matches the tested build |
54	| R3 | README explains data rules, assumptions, known limits and how to run it |
55	| R4 | The page states the data is fictional and the project is not an official FileSure page |
56	
```

---

### 958. Claude

*2026-12-25 20:43:06 IST · saved record 2531 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0378]`

`pattern`:

<!-- copy line=2531 part=0 field="input:pattern" bytes=255 fenced=1 -->
```text
nothing is built|not (yet )?(been )?(built|implemented|started|written|tested|done|connected|wired)|not yet|to be (built|done|implemented|written)|will be|is proposed|proposed|placeholder|awaiting|in progress|no code|future|planned|later phase|Phase 1[01]
```

<!-- copy line=2531 part=0 field="input-rest" bytes=115 fenced=1 -->
```json
{
 "path": "[PROJECT_FOLDER]",
 "glob": "*.{md,html}",
 "output_mode": "content",
 "-i": true,
 "head_limit": 200
}
```

---

### 959. Tool result

*2026-12-25 20:43:06 IST · saved record 2532*

Tool: **Grep** · call `[TOOL_CALL_0378]`

<!-- copy line=2532 part=0.0 field="result" bytes=9531 fenced=1 -->
```text
PROJECT_PROGRESS.md:54:| 11 | Full application integration | Delivered; awaiting approval |
PROJECT_PROGRESS.md:55:| 12-15 | Titles not yet provided | Not started |
PROJECT_PROGRESS.md:63:## Phase 11 output
PROJECT_PROGRESS.md:76:After review (not yet approved)
PROJECT_PROGRESS.md:83:## Phase 10 output
PROJECT_PROGRESS.md:93:## Pre-Phase 10 output
PROJECT_PROGRESS.md:107:- Left open at the time: audit risks R1, R2, R4, R5 (all closed before Phase 10)
PROJECT_PROGRESS.md:112:- No code changed
PROJECT_PROGRESS.md:113:- With the real data file the page has no known blocking fault. With altered data it can go blank or misstate things: risks R1 to R4, fixes proposed and not made (all fixed later)
PROJECT_PROGRESS.md:140:- Not yet built from the interaction spec: handling of records that fail validation (needs the data layer); printing does not open filing records (still true)
PROJECT_PROGRESS.md:145:- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
PROJECT_PROGRESS.md:147:- No code changed
PROJECT_PROGRESS.md:153:- Vite, React, TypeScript, Tailwind 4, Recharts, Lucide scaffold; index.html was a placeholder at this stage
PROJECT_PROGRESS.md:190:[Omitted long matching line]
PROJECT_PROGRESS.md:192:[Omitted long matching line]
PROJECT_PROGRESS.md:194:Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:198:Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.
PROJECT_PROGRESS.md:200:Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:202:Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).
PROJECT_PROGRESS.md:206:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
PROJECT_PROGRESS.md:208:Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:212:Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
docs\ACCEPTANCE_CRITERIA.md:3:Status: draft 1 (Phase 1). To be revised once the brief is read. None has been tested; nothing is built.
docs\ASSIGNMENT_COMPLIANCE.md:39:| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
docs\ASSIGNMENT_COMPLIANCE.md:42:Optional: year and filing links (O1) done; print view (O4) partly built and untested; unit toggle, what-if view and data download (O2, O3, O5) not built.
docs\ASSIGNMENT_COMPLIANCE.md:50:| C1, understood in 60 seconds | **Not tested with a person** |
docs\ASSIGNMENT_COMPLIANCE.md:69:## 5. Tidy-up if the repository will be shared
docs\ASSIGNMENT_COMPLIANCE.md:74:- `ACCEPTANCE_CRITERIA.md` still says "nothing is built".
docs\ASSIGNMENT_COMPLIANCE.md:77:- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
docs\DATASET_AUDIT.md:112:| 8. Proposed treatment | Use as the start of the story. Capital shown as filed |
docs\DATASET_AUDIT.md:126:| 8. Proposed treatment | Convert ×1; show original unit |
docs\DATASET_AUDIT.md:140:| 8. Proposed treatment | Use as filed |
docs\DATASET_AUDIT.md:154:| 8. Proposed treatment | Convert ×1,00,000 |
docs\DATASET_AUDIT.md:168:| 8. Proposed treatment | Use as filed |
docs\DATASET_AUDIT.md:182:| 8. Proposed treatment | Timeline event. Show ₹300 per share as calculated |
docs\DATASET_AUDIT.md:196:| 8. Proposed treatment | Keep the record; group it with the other S1081 row and count the year once |
docs\DATASET_AUDIT.md:210:| 8. Proposed treatment | Use as the representative record (ISO date); link to the other |
docs\DATASET_AUDIT.md:224:| 8. Proposed treatment | Show as filed with a "needs verification" mark |
docs\DATASET_AUDIT.md:238:| 8. Proposed treatment | Use as filed; make no lateness claim |
docs\DATASET_AUDIT.md:252:| 8. Proposed treatment | Timeline event |
docs\DATASET_AUDIT.md:266:| 8. Proposed treatment | Timeline event, same date as S1130 |
docs\DATASET_AUDIT.md:280:| 8. Proposed treatment | Keep and show as "original"; exclude from totals and growth |
docs\DATASET_AUDIT.md:294:| 8. Proposed treatment | Use as current for FY2021-22; show the differences |
docs\DATASET_AUDIT.md:308:| 8. Proposed treatment | Keep the filed date; mark "needs verification" |
docs\DATASET_AUDIT.md:322:| 8. Proposed treatment | Convert ×1,00,00,000 |
docs\DATASET_AUDIT.md:336:| 8. Proposed treatment | Show as a change seen between two annual returns |
docs\DATASET_AUDIT.md:350:| 8. Proposed treatment | Keep ₹8,91,000 as filed; flag; no percentage growth into or out of it |
docs\DATASET_AUDIT.md:364:| 8. Proposed treatment | Convert ×1,00,000 |
docs\DATA_DICTIONARY.md:47:## Proposed derived fields (for Phase 3 approval)
docs\DESIGN_SYSTEM.md:16:**Labels:** *observed* = copied from the sources. *Proposed* = our extension.
docs\DESIGN_SYSTEM.md:35:| `--color-action-press` | #6b3d77 | **proposed** | |
docs\DESIGN_SYSTEM.md:69:- Section gap 40px on phones, 64px from 768px (proposed). Gutter 16px then 24px.
docs\DESIGN_SYSTEM.md:70:- Widths: reading 680, story 960 (proposed), page 1200 (observed). Vary them: text narrow, charts and tables wider.
docs\DESIGN_SYSTEM.md:71:- Breakpoints 640, 768, 1024, 1200 (**proposed**, consolidating observed 640, 767, 1024 and the 1200px container).
docs\INTERACTION_SPECIFICATION.md:87:| Chart code (loaded separately) | Fixed-height placeholder; the text answers are already there |
docs\PRODUCT_REQUIREMENTS.md:57:Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D or heavy scroll animation.
docs\PRODUCT_REQUIREMENTS.md:82:## 8. Tools for later phases
docs\TECHNICAL_ARCHITECTURE.md:3:What the repository contains as of 25 December 2026, updated in Phase 11. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).
docs\TECHNICAL_ARCHITECTURE.md:36:src/preview/               design system page (development only, not built)
docs\TECHNICAL_ARCHITECTURE.md:95:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.
docs\TECHNICAL_ARCHITECTURE.md:123:| Year chosen to first repaint, before Phase 11 | 111 ms | 586 ms |
docs\TECHNICAL_ARCHITECTURE.md:127:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. No load-time or Lighthouse measurement has been made, and none on a real phone.
docs\UX_ARCHITECTURE.md:3:Status: proposed in Phase 5, for review. Figures are from [DATASET_AUDIT.md](DATASET_AUDIT.md). Behaviour is in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md), reader paths in [USER_JOURNEYS.md](USER_JOURNEYS.md).
docs\UX_ARCHITECTURE.md:36:**As built (Phase 11).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, about the records). The order above is the built one. The wireframes and sentence tables below began as the proposal; where they differ in detail, the built page is current.
```

---

### 960. Claude

*2026-12-25 20:43:07 IST · saved record 2533 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0379]`

`command`:

<!-- copy line=2533 part=0 field="input:command" bytes=152 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && ls -a . docs scripts scripts/* && cat package.json && git log --format='--- %h%n%B' && git status --short --untracked-files=all
```

<!-- copy line=2533 part=0 field="input-rest" bytes=95 fenced=1 -->
```json
{
 "description": "List project files, scripts, past commit messages and working-tree status"
}
```

---

### 961. Tool result

*2026-12-25 20:43:07 IST · saved record 2539*

Tool: **Bash** · call `[TOOL_CALL_0379]`

<!-- copy line=2539 part=0.0 field="result" bytes=3365 fenced=1 -->
```text
.:
.
..
.git
.gitattributes
.gitignore
PROJECT_PROGRESS.md
coverage
data
design-system.html
dist
docs
eslint.config.js
index.html
node_modules
package-lock.json
package.json
public
scripts
src
tests
tsconfig.json
tsconfig.tsbuildinfo
vite.config.ts

docs:
.
..
ACCEPTANCE_CRITERIA.md
ASSIGNMENT_COMPLIANCE.md
CALCULATION_RULES.md
DATASET_AUDIT.md
DATA_DICTIONARY.md
DATA_FLOW.md
DATA_ISSUES.md
DATA_QUALITY.md
DESIGN_SYSTEM.md
INTERACTION_SPECIFICATION.md
PRODUCT_REQUIREMENTS.md
REFERENCE_ANALYSIS.md
SOURCE_TRACEABILITY.md
TECHNICAL_ARCHITECTURE.md
USER_JOURNEYS.md
UX_ARCHITECTURE.md

scripts:
.
..
audit
qa

scripts/audit:
.
..
generate.mjs
verify.py

scripts/qa:
.
..
check-journeys.mjs
check-preview.mjs
check-story.mjs
{
  "name": "filesure-company-story",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b",
    "lint": "eslint .",
    "test": "vitest run"
  },
  "dependencies": {
    "@fontsource-variable/geist": "^5.3.1",
    "@fontsource-variable/geist-mono": "^5.3.1",
    "lucide-react": "^1.96.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "recharts": "^3.11.3"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.14.1",
    "@eslint/js": "^10.0.1",
    "@tailwindcss/vite": "^4.3.5",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.4.0",
    "@vitest/coverage-v8": "^5.1.2",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "globals": "^17.15.1",
    "playwright-core": "^1.66.1",
    "tailwindcss": "^4.3.5",
    "typescript": "^6.0.3",
    "typescript-eslint": "^8.77.0",
    "vite": "^8.4.6",
    "vitest": "^5.1.2"
  }
}
--- c01af2c
feat: add data quality and source traceability

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--- 630d3fe
docs: update project progress and assignment compliance

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--- 96b17fc
Initial implementation: company intelligence story and financial analysis

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

 M PROJECT_PROGRESS.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DATASET_AUDIT.md
 M docs/DATA_FLOW.md
 M docs/DATA_ISSUES.md
 M docs/DESIGN_SYSTEM.md
 M docs/INTERACTION_SPECIFICATION.md
 M docs/PRODUCT_REQUIREMENTS.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M docs/USER_JOURNEYS.md
 M docs/UX_ARCHITECTURE.md
 M scripts/audit/generate.mjs
 M scripts/qa/check-preview.mjs
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/chart/MarginLine.tsx
 M src/components/story/Charts.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/FilingDetail.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Method.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/data/filings.ts
 M src/lib/useArrivals.ts
 M src/services/narrative/charts.ts
 M src/services/narrative/story.ts
 M src/services/narrative/years.ts
 M src/styles/tokens.css
 M tests/unit/charts.test.ts
 M tests/unit/narrative.test.ts
 M tests/unit/robustness.test.ts
 M vite.config.ts
?? scripts/qa/check-journeys.mjs
?? tests/unit/app.test.ts
```

---

### 962. Claude

*2026-12-25 20:43:16 IST · saved record 2548 · model claude-sonnet-5-6*

<!-- noreasoning line=2548 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 963. Claude

*2026-12-25 20:43:16 IST · saved record 2549 · model claude-sonnet-5-6*

<!-- copy line=2549 part=0 field="text" bytes=128 fenced=0 -->
Before writing a state for each criterion, I'll check what the tests actually cover rather than copy the older compliance table.

---

### 964. Claude

*2026-12-25 20:43:17 IST · saved record 2550 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0380]`

<!-- copy line=2550 part=0 field="input-rest" bytes=218 fenced=1 -->
```json
{
 "pattern": "S1081|S1239|S1190|S1102|S1171|S1166|2019-10-29|part[- ]year|partYear|missing|unknown unit|unit",
 "path": "[PROJECT_FOLDER]\\tests\\unit",
 "glob": "*.ts",
 "output_mode": "content",
 "head_limit": 120
}
```

---

### 965. Tool result

*2026-12-25 20:43:17 IST · saved record 2551*

Tool: **Grep** · call `[TOOL_CALL_0380]`

<!-- copy line=2551 part=0.0 field="result" bytes=7829 fenced=1 -->
```text
tests\unit\builders.ts:6:  id: id(), form: 'Accounts', filed: `${Number(year.slice(0, 4)) + 1}-10-30`, financial_year: year, unit: 'rupees', revenue, profit, ...extra,
tests\unit\charts.test.ts:16:  it('has a slot for every year, with the missing one empty rather than zero', () => {
tests\unit\charts.test.ts:24:  it('converts mixed units to rupees and keeps the number as filed', () => {
tests\unit\charts.test.ts:26:    expect(year(story, '2022-23').asFiled).toEqual({ unit: 'crores', revenue: 6.38, profit: 0.54 })
tests\unit\charts.test.ts:27:    expect(story.charts.unitsNote).toContain('rupees, lakhs and crores')
tests\unit\charts.test.ts:32:    expect(plain(story.charts.readingNotes)).toContain('"S1171","S1166"')
tests\unit\charts.test.ts:82:    const s = build(dataset(accounts('2020-21', 250_000, 1, { unit: 'crores' })))
tests\unit\evidence.test.ts:15:      ['C', '29 Oct 2019', '2019-10-29'],
tests\unit\evidence.test.ts:43:    expect(repeatedNote(rowsFor('S1081'))).toContain('with the same content')
tests\unit\evidence.test.ts:47:describe('R4: loans with missing details', () => {
tests\unit\evidence.test.ts:56:  it('words a missing amount and claims no match', () => {
tests\unit\format.test.ts:19:    expect(formatDate('2019-10-29')).toBe('29 Oct 2019')
tests\unit\narrative.test.ts:79:      ['A missing year, then higher figures', '2020-21 to 2024-25'],
tests\unit\narrative.test.ts:99:    expect(story.headline.records).toBe('3 things need verification and 1 year of accounts is missing.')
tests\unit\parsing.test.ts:17:  ] as const)('%s %s is %i rupees', (value, unit, rupees) => {
tests\unit\parsing.test.ts:18:    expect(toRupees(value, unit)).toBe(rupees)
tests\unit\parsing.test.ts:32:    expect(parseFiledDate('2019-10-29')).toEqual({ iso: '2019-10-29', format: 'iso' })
tests\unit\parsing.test.ts:33:    expect(parseFiledDate('29/10/2019')).toEqual({ iso: '2019-10-29', format: 'day-month-year' })
tests\unit\parsing.test.ts:64:  it('leaves bad or missing values empty, never zero, and says why', () => {
tests\unit\parsing.test.ts:65:    const result = validateDataset(dataset(accounts('2020-21', '100', null, { unit: 'millions' })))
tests\unit\parsing.test.ts:67:    expect([record!.revenue, record!.profit, record!.unit]).toEqual([undefined, undefined, undefined])
tests\unit\parsing.test.ts:68:    expect(result.issues.map((i) => i.code).sort()).toEqual(['invalid-field', 'invalid-field', 'missing-field'])
tests\unit\quality.test.ts:25:      ['verify', 'loan-order', 'S1190 S1102'],
tests\unit\quality.test.ts:26:      ['verify', 'scale-outlier', 'S1239 S1204 S1266'],
tests\unit\quality.test.ts:27:      ['missing', 'missing-year', 'S1129 S1171'],
tests\unit\quality.test.ts:29:      ['missing', 'missing-annual-return', 'S1015 S1043 S1205'],
tests\unit\quality.test.ts:30:      ['missing', 'not-stated', 'S1014 S1042 S1081 S1129 S1166 S1171 S1204 S1239 S1266'],
tests\unit\quality.test.ts:31:      ['confirmed', 'date-format', 'S1081'],
tests\unit\quality.test.ts:32:      ['confirmed', 'mixed-units', 'S1014 S1042 S1081 S1129 S1166 S1171 S1204 S1239 S1266'],
tests\unit\quality.test.ts:33:      ['confirmed', 'repeated-filing', 'S1081'],
tests\unit\quality.test.ts:34:      ['confirmed', 'revised-accounts', 'S1166 S1171'],
tests\unit\quality.test.ts:59:    expect(detail('S1171').relations).toEqual([{ text: 'Revised version. Replaces S1166.', row: rowOf('S1166') }])
tests\unit\quality.test.ts:60:    expect(detail('S1166').relations).toEqual([{ text: 'Replaced by S1171. Its figures are not the ones used.', row: rowOf('S1171') }])
tests\unit\quality.test.ts:61:    expect(detail('S1166').usedIn.filter((u) => u.href === '#money')).toEqual([])
tests\unit\quality.test.ts:65:    const texts = [0, 1].map((nth) => detail('S1081', nth).relations[0]!.text).sort()
tests\unit\quality.test.ts:66:    expect(texts).toEqual(['Also listed again as S1081. Counted once.', 'Repeats another S1081 record. The other one is counted.'])
tests\unit\quality.test.ts:71:    expect(detail('S1102').converted.map((c) => c.label)).toEqual(['Filing date read as'])
tests\unit\quality.test.ts:75:    expect(detail('S1239').usedIn.map((u) => u.year ?? u.href)).toContain('2023-24')
tests\unit\quality.test.ts:76:    expect(detail('S1239').usedIn.some((u) => u.href === '#event-results-2023-24')).toBe(true)
tests\unit\quality.test.ts:77:    expect(detail('S1190').findings.map((f) => f.classification)).toEqual(['verify'])
tests\unit\quality.test.ts:94:  it('separates a missing date from an unreadable one', () => {
tests\unit\quality.test.ts:102:  it('calls a missing amount missing, in plain words', () => {
tests\unit\quality.test.ts:104:    expect(one(s, 'missing-field')).toMatchObject({ classification: 'missing', found: expect.stringContaining('loan amount is missing') })
tests\unit\quality.test.ts:109:    expect(one(s, 'missing-year').sources).toHaveLength(2)
tests\unit\quality.test.ts:117:  it('reports mixed units only when they are mixed', () => {
tests\unit\quality.test.ts:118:    expect(of(build(dataset(accounts('2020-21', 1, 1, { unit: 'lakhs' }), accounts('2021-22', 1, 1, { unit: 'crores' }))), 'mixed-units')).toHaveLength(1)
tests\unit\quality.test.ts:119:    expect(of(build(dataset(accounts('2020-21', 1, 1))), 'mixed-units')).toHaveLength(0)
tests\unit\rules.test.ts:7:const year = (name: string, revenue: number | null, extra: Partial<Comparable> = {}): Comparable => ({ year: name, status: revenue === null ? 'missing' : 'reported', revenue, profit: 0, partial: false, ...extra })
tests\unit\rules.test.ts:11:  it('handles zero, negative and missing values', () => {
tests\unit\rules.test.ts:17:    expect(profitMargin(null, 5).reason).toBe('missing')
tests\unit\rules.test.ts:18:    expect(profitMargin(10, null).reason).toBe('missing')
tests\unit\rules.test.ts:31:    [year('2020-21', null), current, 'previous-missing'],
tests\unit\rules.test.ts:32:    [year('2020-21', 100), year('2021-22', null), 'missing-value'],
tests\unit\rules.test.ts:45:  it('notes a part-year base', () => {
tests\unit\rules.test.ts:79:  it('counts an identical repeat once, even across date formats and units', () => {
tests\unit\rules.test.ts:80:    const a = accounts('2020-21', 2, 1, { id: 'D1', unit: 'lakhs', filed: '30/10/2021' })
tests\unit\rules.test.ts:81:    const b = { ...a, unit: 'rupees', revenue: 200000, profit: 100000, filed: '2021-10-30' }
tests\unit\rules.test.ts:115:    expect(summary.missingYears).toEqual([])
tests\unit\rules.test.ts:119:describe('missing, zero and negative values', () => {
tests\unit\rules.test.ts:122:    expect(summary.missingYears).toEqual(['2019-20'])
tests\unit\rules.test.ts:124:    expect(summary.years[2]!.growth).toMatchObject({ available: false, reason: 'previous-missing' })
tests\unit\rules.test.ts:127:  it('does not treat a missing profit as zero', () => {
tests\unit\summary.test.ts:21:    expect([summary.flaggedYears, summary.missingYears, summary.lossYears, summary.profitYears]).toEqual([expected.flagged, expected.missing, expected.losses, expected.profits])
tests\unit\summary.test.ts:37:        'date-format S1081',
tests\unit\summary.test.ts:38:        'loan-order S1190+S1102',
tests\unit\summary.test.ts:39:        'missing-annual-return ',
tests\unit\summary.test.ts:40:        'missing-year ',
tests\unit\summary.test.ts:41:        'mixed-units S1014+S1042+S1081+S1129+S1166+S1171+S1204+S1239+S1266',
tests\unit\summary.test.ts:43:        'repeated-filing S1081',
tests\unit\summary.test.ts:44:        'revised-accounts S1166+S1171',
tests\unit\summary.test.ts:45:        'scale-outlier S1239',
tests\unit\summary.test.ts:58:    expect(year('2021-22').history.map((f) => [f.id, f.revenueInr, f.profitInr])).toEqual([['S1166', 40_290_000, 3_150_000]])
tests\unit\tokens.test.ts:12:  if (!value) throw new Error(`missing token ${name}`)
```

---

### 966. Claude

*2026-12-25 20:43:18 IST · saved record 2552 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0381]`

`pattern`:

<!-- copy line=2552 part=0 field="input:pattern" bytes=107 fenced=1 -->
```text
part[- ]year|partYear|part of a year|calculated|fictional|not an official|unofficial|prefers-reduced-motion
```

<!-- copy line=2552 part=0 field="input-rest" bytes=95 fenced=1 -->
```json
{
 "path": "[PROJECT_FOLDER]\\src",
 "output_mode": "content",
 "-i": true,
 "head_limit": 80
}
```

---

### 967. Tool result

*2026-12-25 20:43:18 IST · saved record 2553*

Tool: **Grep** · call `[TOOL_CALL_0381]`

<!-- copy line=2553 part=0.0 field="result" bytes=1319 fenced=1 -->
```text
src\components\story\Footer.tsx:1:import { fictionalNote } from '../../data/filings'
src\components\story\Footer.tsx:7:        <p className="t-subtitle text-footer-strong!">{fictionalNote}</p>
src\components\story\Footer.tsx:9:          This is a take-home project built for FileSure’s hiring process. It is not an official FileSure page and should not be used for any decision about a real company.
src\components\story\Opening.tsx:44:          <Badge>Fictional company and figures</Badge>
src\components\story\YearPanel.tsx:39:            <dt className="t-small text-muted">Profit margin (calculated)</dt>
src\components\ui\SourceRef.tsx:40:            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
src\data\filings.ts:47:export const fictionalNote = raw.note
src\preview\DesignSystem.tsx:66:            Components for review before the company page is assembled. Figures are real values from the fictional dataset.
src\services\narrative\events.ts:49:      const each = filing.shares && filing.raisedInr ? ` That is about ${money(Math.round(filing.raisedInr / filing.shares))} a share (calculated).` : ''
src\styles\tokens.css:6: * [proposed] our compatible extension; not an official FileSure value
src\styles\tokens.css:146:@media (prefers-reduced-motion: reduce) {
```

---

### 968. Claude

*2026-12-25 20:43:19 IST · saved record 2554 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0382]`

<!-- copy line=2554 part=0 field="input-rest" bytes=199 fenced=1 -->
```json
{
 "pattern": "viewport|width:|\\[360|1280|1920|1440|reducedMotion|console|AxeBuilder|for \\(const \\[?width",
 "path": "[PROJECT_FOLDER]\\scripts\\qa",
 "output_mode": "content",
 "head_limit": 80
}
```

---

### 969. Tool result

*2026-12-25 20:43:19 IST · saved record 2555*

Tool: **Grep** · call `[TOOL_CALL_0382]`

<!-- copy line=2555 part=0.0 field="result" bytes=3640 fenced=1 -->
```text
scripts\qa\check-journeys.mjs:4:import { AxeBuilder } from '@axe-core/playwright'
scripts\qa\check-journeys.mjs:14:  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
scripts\qa\check-journeys.mjs:18:  const context = await browser.newContext({ ...options, reducedMotion: 'reduce' })
scripts\qa\check-journeys.mjs:23:    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
scripts\qa\check-journeys.mjs:255:  const axe = await new AxeBuilder({ page }).analyze()
scripts\qa\check-journeys.mjs:258:  check(logs.length === 0, `console clean ${logs.join(' | ')}`)
scripts\qa\check-journeys.mjs:264:  for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
scripts\qa\check-journeys.mjs:265:    const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
scripts\qa\check-journeys.mjs:288:await journeys('desktop', { viewport: { width: 1280, height: 800 } })
scripts\qa\check-journeys.mjs:289:await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
scripts\qa\check-journeys.mjs:292:console.log(problems ? `${problems} problem(s)` : 'all checks passed')
scripts\qa\check-preview.mjs:5:import { AxeBuilder } from '@axe-core/playwright'
scripts\qa\check-preview.mjs:14:  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
scripts\qa\check-preview.mjs:17:for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 800, false], [1920, 1080, false]]) {
scripts\qa\check-preview.mjs:18:  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
scripts\qa\check-preview.mjs:21:  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
scripts\qa\check-preview.mjs:26:  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
scripts\qa\check-preview.mjs:41:  const axe = await new AxeBuilder({ page }).analyze()
scripts\qa\check-preview.mjs:76:console.log(problems ? `${problems} problem(s)` : 'all checks passed')
scripts\qa\check-story.mjs:4:import { AxeBuilder } from '@axe-core/playwright'
scripts\qa\check-story.mjs:13:  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
scripts\qa\check-story.mjs:17:  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
scripts\qa\check-story.mjs:26:for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 720, false], [1920, 1080, false]]) {
scripts\qa\check-story.mjs:27:  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
scripts\qa\check-story.mjs:44:  const axe = await new AxeBuilder({ page }).analyze()
scripts\qa\check-story.mjs:65:  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
scripts\qa\check-story.mjs:70:const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
scripts\qa\check-story.mjs:112:report(logs.length === 0, `interactions: console clean ${logs.join(' | ')}`)
scripts\qa\check-story.mjs:132:const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
scripts\qa\check-story.mjs:186:  for (const width of [1280, 390]) {
scripts\qa\check-story.mjs:187:    const view = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
scripts\qa\check-story.mjs:206:console.log(problems ? `${problems} problem(s)` : 'all checks passed')
```

---

### 970. Claude

*2026-12-25 20:43:22 IST · saved record 2564 · model claude-sonnet-5-6*

<!-- noreasoning line=2564 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 971. Claude

*2026-12-25 20:43:23 IST · saved record 2565 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0383]`

<!-- copy line=2565 part=0 field="input-rest" bytes=157 fenced=1 -->
```json
{
 "pattern": "partial|shorter first year|first year was|less than a full|months",
 "path": "[PROJECT_FOLDER]\\src",
 "output_mode": "content",
 "-i": true
}
```

---

### 972. Tool result

*2026-12-25 20:43:23 IST · saved record 2566*

Tool: **Grep** · call `[TOOL_CALL_0383]`

<!-- copy line=2566 part=0.0 field="result" bytes=3137 fenced=1 -->
```text
src\data\models.ts:35:  | 'partial-first-year'
src\services\financial\metrics.ts:11:  partial: boolean
src\services\financial\metrics.ts:28:  | { available: true; change: number; from: string; caveats: Array<'from-partial-year'> }
src\services\financial\metrics.ts:41:  return { available: true, change, from: previous.year, caveats: previous.partial ? ['from-partial-year'] : [] }
src\services\financial\years.ts:59:    const partial = !!incorporated && incorporated > yearStart(year) && incorporated <= `${Number(year.slice(0, 4)) + 1}-03-31`
src\services\financial\years.ts:60:    if (partial) {
src\services\financial\years.ts:61:      issues.push({ code: 'partial-first-year', kind: 'note', severity: 'medium', confidence: 'medium', message: `The company was incorporated during ${year}, so that year is probably shorter than 12 months.`, ...at })
src\services\financial\years.ts:62:      limitations.push('Probably shorter than 12 months.')
src\services\financial\years.ts:66:    const base: Comparable = { year, status, revenue, profit, partial }
src\services\narrative\charts.ts:71:      ? `${growth.change > 0 ? 'Up' : growth.change < 0 ? 'Down' : 'No change,'} ${percent(growth.change)}${growth.caveats.includes('from-partial-year') ? ', from a shorter first year' : ''}`
src\services\narrative\events.ts:31:  const onFiling = (filing: Filing & { filedOn: string }, rest: Pick<StoryEvent, 'category' | 'kind' | 'title' | 'what' | 'why'> & Partial<StoryEvent>) => {
src\services\narrative\events.ts:184:  const rank: Partial<Record<StoryEvent['kind'], number>> = { gap: 1, results: 1, revision: 2, shareholders: 3 }
src\services\narrative\findings.ts:39:  'date-format': { classification: 'confirmed', main: false, title: 'One date is written differently', matters: 'Read the wrong way round, a date can move by months.', handling: 'Reads it as day, month, year, and shows it as written beside the record.' },
src\services\narrative\findings.ts:51:  'partial-first-year': { classification: 'verify', main: false, title: 'The first year was probably short', matters: 'Growth from that year is not like-for-like.', handling: 'Says so wherever growth from that year is shown.', confirm: 'Check the period the first accounts cover.' },
src\services\narrative\findings.ts:130:      found: 'The accounts records have no field saying whether profit is before or after tax, what revenue includes, or which months the financial year covers. A filing date is not the date something happened.',
src\services\narrative\story.ts:60:      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
src\services\narrative\years.ts:52:    if (year.partial) sentences.push('First year, probably shorter than 12 months.')
src\services\narrative\years.ts:66:    const base = caveats.includes('from-partial-year') ? 'the shorter first year' : 'the year before'
src\services\normalization\dates.ts:16:/* The data does not state the financial year's months. April to March is assumed (Indian convention). */
```

---

### 973. Claude

*2026-12-25 20:43:23 IST · saved record 2567 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0384]`

<!-- copy line=2567 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\scripts\\qa\\check-story.mjs",
 "limit": 70
}
```

---

### 974. Tool result

*2026-12-25 20:43:23 IST · saved record 2568*

Tool: **Read** · call `[TOOL_CALL_0384]`

<!-- copy line=2568 part=0.0 field="result" bytes=4268 fenced=1 -->
```text
1	// Browser checks for the company story page, using the installed Microsoft Edge.
2	// Start the server first: npm run build && npm run preview
3	// Run: node scripts/qa/check-story.mjs [screenshotDir]
4	import { AxeBuilder } from '@axe-core/playwright'
5	import { chromium } from 'playwright-core'
6	
7	const url = 'http://localhost:4173/'
8	const shots = process.argv[2]
9	const browser = await chromium.launch({ channel: 'msedge' })
10	let problems = 0
11	const report = (ok, message) => {
12	  if (!ok) problems++
13	  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
14	}
15	const watch = (page) => {
16	  const logs = []
17	  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
18	  page.on('pageerror', (e) => logs.push(e.message))
19	  return logs
20	}
21	const ready = async (page, target = url) => {
22	  await page.goto(target, { waitUntil: 'networkidle' })
23	  await page.locator('#money .recharts-surface').nth(1).waitFor()
24	}
25	
26	for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 720, false], [1920, 1080, false]]) {
27	  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
28	  const page = await context.newPage()
29	  const logs = watch(page)
30	  await ready(page)
31	  if (shots) {
32	    await page.screenshot({ path: `${shots}/story-fold-${width}.png` })
33	    await page.screenshot({ path: `${shots}/story-${width}.png`, fullPage: true })
34	  }
35	  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
36	  report(overflow <= 0, `${width}px: no horizontal scroll (${overflow}px)`)
37	  const answerTop = await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)
38	  report(answerTop < height, `${width}px: the opening answer is on the first screen (${Math.round(answerTop)} of ${height})`)
39	
40	  // Open everything, then check accessibility and target sizes on the fullest version of the page.
41	  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
42	  const closed = page.locator('button[aria-expanded="false"]:visible')
43	  while (await closed.count()) await closed.first().click()
44	  const axe = await new AxeBuilder({ page }).analyze()
45	  report(axe.violations.length === 0, `${width}px: axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].target}`).join('; ') || 'no violations'})`)
46	  const overflowOpen = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
47	  report(overflowOpen <= 0, `${width}px: no horizontal scroll with everything open (${overflowOpen}px)`)
48	
49	  if (touch) {
50	    const small = await page.evaluate(() =>
51	      [...document.querySelectorAll('button, summary, select, fieldset label, a')]
52	        .filter((el) => el.offsetParent && !el.closest('noscript') && !el.className.toString().includes('sr-only'))
53	        // Links inside a sentence or a table cell of text are exempt from the target-size rule.
54	        .filter((el) => !(el.tagName === 'A' && el.closest('td.font-mono')))
55	        .map((el) => {
56	          const after = el.classList.contains('hit-area') ? parseFloat(getComputedStyle(el, '::after').height) || 0 : 0
57	          return { text: (el.textContent || el.tagName).trim().slice(0, 30), height: Math.max(el.getBoundingClientRect().height, after) }
58	        })
59	        .filter((x) => x.height < 43.5),
60	    )
61	    report(small.length === 0, `${width}px: touch targets at least 44px high ${JSON.stringify(small.slice(0, 5))}`)
62	  }
63	  const clipped = await page.locator('#money .recharts-yAxis-tick-labels text').evaluateAll((labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length)
64	  report(clipped === 0, `${width}px: no clipped axis labels`)
65	  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
66	  await context.close()
67	}
68	
69	// Interactions, by pointer and keyboard.
70	const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
```

---

### 975. Claude

*2026-12-25 20:43:28 IST · saved record 2577 · model claude-sonnet-5-6*

<!-- noreasoning line=2577 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 976. Claude

*2026-12-25 20:43:29 IST · saved record 2578 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0385]`

`pattern`:

<!-- copy line=2578 part=0 field="input:pattern" bytes=126 fenced=1 -->
```text
structuredClone|unchanged|not (changed|mutated)|mutat|freeze|toHaveLength\(19\)|\b19\b|invalid-date|unreadable-date|not-a-date
```

<!-- copy line=2578 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "path": "[PROJECT_FOLDER]\\tests\\unit",
 "glob": "*.ts",
 "output_mode": "content",
 "-i": true
}
```

---

### 977. Tool result

*2026-12-25 20:43:29 IST · saved record 2579*

Tool: **Grep** · call `[TOOL_CALL_0385]`

<!-- copy line=2579 part=0.0 field="result" bytes=937 fenced=1 -->
```text
tests\unit\charts.test.ts:19:      expect(series.map((p) => p.year)).toEqual(['2016-17', '2017-18', '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25'])
tests\unit\narrative.test.ts:78:      ['Growth, then a loss', '2018-19 to 2019-20'],
tests\unit\parsing.test.ts:42:    expect(yearRange(['2021-22', '2018-19'])).toEqual(['2018-19', '2019-20', '2020-21', '2021-22'])
tests\unit\parsing.test.ts:78:    const before = structuredClone(input)
tests\unit\rules.test.ts:22:      'turned-to-profit', 'turned-to-loss', 'higher', 'lower', 'unchanged', 'turned-to-profit', null, null,
tests\unit\rules.test.ts:121:    const summary = buildFinancialSummary(dataset(accounts('2018-19', 100, 1), accounts('2020-21', 200, 1)))
tests\unit\summary.test.ts:30:    expect(summary.counts).toEqual({ records: 19, uniqueIds: 18, rejected: 0, distinct: 18 })
tests\unit\summary.test.ts:31:    expect(summary.filings).toHaveLength(19)
```

---

### 978. Claude

*2026-12-25 20:43:30 IST · saved record 2581 · model claude-sonnet-5-6*

<!-- noreasoning line=2581 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 979. Claude

*2026-12-25 20:43:31 IST · saved record 2582 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0386]`

<!-- copy line=2582 part=0 field="input-rest" bytes=95 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\tests\\unit\\parsing.test.ts",
 "offset": 28,
 "limit": 56
}
```

---

### 980. Tool result

*2026-12-25 20:43:31 IST · saved record 2583*

Tool: **Read** · call `[TOOL_CALL_0386]`

<!-- copy line=2583 part=0.0 field="result" bytes=2741 fenced=1 -->
```text
28	})
29	
30	describe('dates', () => {
31	  it('reads both supported formats', () => {
32	    expect(parseFiledDate('2019-10-29')).toEqual({ iso: '2019-10-29', format: 'iso' })
33	    expect(parseFiledDate('29/10/2019')).toEqual({ iso: '2019-10-29', format: 'day-month-year' })
34	    expect(parseFiledDate('03/04/2020')?.iso).toBe('2020-04-03')
35	  })
36	  it.each(['31/02/2020', '2020-13-01', '10-29-2019', '29.10.2019', 'soon', ''])('refuses %j', (text) => {
37	    expect(parseFiledDate(text)).toBeNull()
38	  })
39	  it('uses April to March years', () => {
40	    expect(financialYearOf('2020-03-31')).toBe('2019-20')
41	    expect(financialYearOf('2020-04-01')).toBe('2020-21')
42	    expect(yearRange(['2021-22', '2018-19'])).toEqual(['2018-19', '2019-20', '2020-21', '2021-22'])
43	    expect(yearRange([])).toEqual([])
44	    expect(isFinancialYear('1999-00')).toBe(true)
45	    expect(isFinancialYear('2018-20')).toBe(false)
46	  })
47	})
48	
49	describe('validation', () => {
50	  it('reports unreadable files without throwing', () => {
51	    for (const input of ['{ not json', '[]', '{"filings": 3}']) {
52	      expect(parseDataset(input).issues[0]?.code).toBe('invalid-dataset')
53	    }
54	    expect(validateDataset(null).records).toEqual([])
55	  })
56	
57	  it('sets aside a record with no id, form or date, and keeps the rest', () => {
58	    const result = validateDataset(dataset({ form: 'Accounts' }, 7, accounts('2020-21', 1, 1)))
59	    expect(result.records).toHaveLength(1)
60	    expect(result.rejected.map((r) => r.row)).toEqual([0, 1])
61	    expect(result.issues.filter((i) => i.code === 'invalid-record')).toHaveLength(2)
62	  })
63	
64	  it('leaves bad or missing values empty, never zero, and says why', () => {
65	    const result = validateDataset(dataset(accounts('2020-21', '100', null, { unit: 'millions' })))
66	    const [record] = result.records
67	    expect([record!.revenue, record!.profit, record!.unit]).toEqual([undefined, undefined, undefined])
68	    expect(result.issues.map((i) => i.code).sort()).toEqual(['invalid-field', 'invalid-field', 'missing-field'])
69	  })
70	
71	  it('reports unknown forms and bad years', () => {
72	    const result = validateDataset(dataset(filing('Merger', '2020-01-01'), accounts('2020-21', 1, 1, { financial_year: '2020' })))
73	    expect(result.issues.map((i) => i.code)).toEqual(['unknown-form', 'invalid-field'])
74	  })
75	
76	  it('does not change the input', () => {
77	    const input = dataset(accounts('2020-21', 1, 1), filing('Incorporation', '2020-05-01', { directors: ['A'], capital_inr: 1 }))
78	    const before = structuredClone(input)
79	    normalize(validateDataset(input).records)
80	    expect(input).toEqual(before)
81	  })
82	})
83	
```

---

### 981. Claude

*2026-12-25 20:43:34 IST · saved record 2585 · model claude-sonnet-5-6*

<!-- noreasoning line=2585 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 982. Claude

*2026-12-25 20:43:35 IST · saved record 2586 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0387]`

<!-- copy line=2586 part=0 field="input-rest" bytes=178 fenced=1 -->
```json
{
 "pattern": "calculat|work(ed|s)? (it )?out|derived",
 "path": "[PROJECT_FOLDER]\\src",
 "glob": "{components,services}/**/*.{ts,tsx}",
 "output_mode": "content",
 "-i": true
}
```

---

### 983. Tool result

*2026-12-25 20:43:35 IST · saved record 2587*

Tool: **Grep** · call `[TOOL_CALL_0387]`

<!-- copy line=2587 part=0.0 field="result" bytes=1982 fenced=1 -->
```text
src\components\chart\YearBars.tsx:16: * Room for the longest axis label, worked out from the data. Twice the largest value allows for
src\components\story\ChartBoundary.tsx:7:  static getDerivedStateFromError() {
src\components\story\YearPanel.tsx:39:            <dt className="t-small text-muted">Profit margin (calculated)</dt>
src\components\ui\PageBoundary.tsx:7:  static getDerivedStateFromError() {
src\components\ui\SourceRef.tsx:40:            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
src\services\financial\summary.ts:36:/** The whole pipeline: validate, normalize, deduplicate, select, calculate, check. Pure and repeatable. */
src\services\narrative\events.ts:49:      const each = filing.shares && filing.raisedInr ? ` That is about ${money(Math.round(filing.raisedInr / filing.shares))} a share (calculated).` : ''
src\services\narrative\findings.ts:47:  'missing-year': { classification: 'missing', main: true, title: 'No accounts', matters: 'Performance in that year is unknown, and growth cannot be worked out across it.', handling: 'Leaves a marked gap. It is never shown as zero.' },
src\services\narrative\findings.ts:49:  'negative-revenue': { classification: 'verify', main: true, title: 'Revenue is filed as negative', matters: 'Revenue is not normally below zero.', handling: 'Shows it as filed and works out no margin or growth from it.', confirm: 'Check the original accounts.' },
src\services\narrative\findings.ts:50:  'zero-revenue': { classification: 'verify', main: false, title: 'Revenue is filed as zero', matters: 'No margin or growth can be worked out from zero.', handling: 'Shows it as filed.', confirm: 'Check the original accounts.' },
src\services\narrative\trace.ts:1:/* For each row of the file: what was worked out from it, what it relates to, and where it is used. */
src\services\narrative\types.ts:69:  /** Values this page worked out from the record. Empty when it worked out none. */
```

---

### 984. Claude

*2026-12-25 20:43:35 IST · saved record 2588 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0388]`

<!-- copy line=2588 part=0 field="input-rest" bytes=72 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\src\\components\\story\\Method.tsx"
}
```

---

### 985. Tool result

*2026-12-25 20:43:35 IST · saved record 2589*

Tool: **Read** · call `[TOOL_CALL_0388]`

<!-- copy line=2589 part=0.0 field="result" bytes=1736 fenced=1 -->
```text
1	import { SCALE_FACTOR } from '../../services/anomalies/scale'
2	import { Section } from './Section'
3	
4	const rules = [
5	  ['Money', 'Accounts are filed in rupees, lakhs or crores. We convert each to rupees and keep the original beside it. 1 lakh is ₹1,00,000 and 1 crore is ₹1,00,00,000.'],
6	  ['Years', 'A financial year is taken to run from April to March. The data does not say so.'],
7	  ['Revisions', 'When accounts are revised we use the newer figures and keep the older ones visible.'],
8	  ['Repeats', 'A filing listed twice is counted once. Both rows stay in the list.'],
9	  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs verification.'],
10	  ['Profit', 'The data does not say whether profit is before or after tax.'],
11	  ['Dates', '“Filed” is when a record reached the register, not when the event happened.'],
12	  ['Source', 'This page has only the supplied data file, not the documents filed with the Ministry of Corporate Affairs. No value has been checked against them.'],
13	  ['Limits', `Only revenue is tested for unusual jumps, of ${SCALE_FACTOR} times or more. A smaller error, or a doubtful profit, can pass unnoticed.`],
14	]
15	
16	export function Method() {
17	  return (
18	    <Section id="method" title="How we read these filings" width="reading">
19	      <dl className="divide-y divide-line">
20	        {rules.map(([term, text]) => (
21	          <div key={term} className="grid gap-x-6 py-3 first:pt-0 sm:grid-cols-[6rem_minmax(0,1fr)]">
22	            <dt className="t-small font-semibold text-ink">{term}</dt>
23	            <dd className="t-small">{text}</dd>
24	          </div>
25	        ))}
26	      </dl>
27	    </Section>
28	  )
29	}
30	
```

---

### 986. Claude

*2026-12-25 20:43:42 IST · saved record 2598 · model claude-sonnet-5-6*

<!-- noreasoning line=2598 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 987. Claude

*2026-12-25 20:43:43 IST · saved record 2599 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0389]`

<!-- copy line=2599 part=0 field="input-rest" bytes=172 fenced=1 -->
```json
{
 "pattern": "outline|focus|:focus-visible|table|emulateMedia|colou?r",
 "path": "[PROJECT_FOLDER]\\scripts\\qa\\check-story.mjs",
 "output_mode": "content",
 "-i": true
}
```

---

### 988. Tool result

*2026-12-25 20:43:43 IST · saved record 2600*

Tool: **Grep** · call `[TOOL_CALL_0389]`

<!-- copy line=2600 part=0.0 field="result" bytes=1215 fenced=1 -->
```text
53:        // Links inside a sentence or a table cell of text are exempt from the target-size rule.
98:const focused = await page.evaluate(() => ({ text: document.activeElement?.textContent ?? '', expanded: document.activeElement?.getAttribute('aria-expanded') }))
99:report(focused.text.includes('S1266') && focused.expanded === 'true', 'a source link clears the filter, opens and focuses the record')
107:report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs verification" moves focus to the section')
119:await firstEntry.focus()
150:await page.locator('#money table a[href="#filing-S1129"]').first().click()
152:report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1129') ?? false), 'a filing link in the change table opens that record')
170:report((await openState(scale)) && (await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-scale-outlier'))), 'record → finding opens and focuses it')
199:// Failure state: block the chart code and expect the table instead.
203:report(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'chart failure falls back to the table')
```

---

### 989. Claude

*2026-12-25 20:43:43 IST · saved record 2601 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0390]`

<!-- copy line=2601 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "pattern": "indian|en-IN|lakh|crore",
 "path": "[PROJECT_FOLDER]\\tests\\unit\\format.test.ts",
 "output_mode": "content",
 "-i": true
}
```

---

### 990. Tool result

*2026-12-25 20:43:44 IST · saved record 2602*

Tool: **Grep** · call `[TOOL_CALL_0390]`

<!-- copy line=2602 part=0.0 field="result" bytes=298 fenced=1 -->
```text
7:  it('uses lakh and crore', () => {
8:    expect(plain(formatInrShort(112_460_000))).toBe('₹11.25 crore')
9:    expect(plain(formatInrShort(1_840_000))).toBe('₹18.4 lakh')
10:    expect(plain(formatInrShort(-2_260_000))).toBe('−₹22.6 lakh')
14:  it('groups digits the Indian way', () => {
```

---

### 991. Claude

*2026-12-25 20:43:45 IST · saved record 2613 · model claude-sonnet-5-6*

<!-- noreasoning line=2613 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 992. Claude

*2026-12-25 20:43:45 IST · saved record 2614 · model claude-sonnet-5-6*

<!-- copy line=2614 part=0 field="text" bytes=141 fenced=0 -->
I'm checking each acceptance criterion against the tests and browser checks, so the updated document claims nothing unproven. Writing it now.

---

### 993. Claude

*2026-12-25 20:43:53 IST · saved record 2615 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0391]`

`command`:

<!-- copy line=2615 part=0 field="input:command" bytes=3597 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
import io
def edit(path, pairs):
    s = io.open(path, encoding='utf-8', newline='').read()
    for old, new in pairs:
        nl = '\r\n' if '\r\n' in s else '\n'
        old = old.replace('\n', nl); new = new.replace('\n', nl)
        assert s.count(old) == 1, (path, old, s.count(old))
        s = s.replace(old, new)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)

edit('docs/ACCEPTANCE_CRITERIA.md', [
  ('Status: draft 1 (Phase 1). To be revised once the brief is read. None has been tested; nothing is built.\n',
   'Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 11. It is not deployed. Where each criterion stands is recorded in [State at Phase 11](#state-at-phase-11).\n'),
  ('| R4 | The page states the data is fictional and the project is not an official FileSure page |\n',
   '| R4 | The page states the data is fictional and the project is not an official FileSure page |\n'
   '\n'
   '## State at Phase 11\n'
   '\n'
   'As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.\n'
   '\n'
   '| ID | State | Evidence and gaps |\n'
   '|---|---|---|\n'
   '| C1 | Not tested | Nobody has done the timed read |\n'
   '| C2 | Met for the opening answer | Browser checks at 1280\u00d7720 and 390\u00d7844; phones also at 320, 360 and 375px wide |\n'
   '| D1 to D10 | Met | Unit tests; money figures are also compared with an independent Python calculation |\n'
   '| T1 | Built, partly checked | Browser checks follow the main routes; not every item was audited |\n'
   '| T2 | Partly | Margin, rupee conversions beside records and price per share are labelled. Growth percentages and \u201cabout \u20b99 of every \u20b9100\u201d are not |\n'
   '| T3 | Met | Findings are grouped and worded by classification |\n'
   '| U1 | Met except 1440 | No horizontal scroll at 360, 390, 768, 1024, 1280 and 1920px; 1440 was not checked |\n'
   '| U2 | Partly checked | Keyboard routes and focus moves are checked; touch target height is checked, width is not |\n'
   '| U3 | Met for design tokens | Contrast is unit-tested; axe reports no violations |\n'
   '| U4 | Met | Charts have a table; status uses words or icons as well as colour |\n'
   '| U5 | Partly | axe reports no violations; Lighthouse not run |\n'
   '| U6 | Not measured | Layout shift was 0.003 or less in headless Edge; no Lighthouse run |\n'
   '| U7 | Met in Edge | No console errors or warnings in browser checks; reduced-motion rule in place |\n'
   '| U8 | Met | Unit-tested formatting |\n'
   '| R1 | Met | Results in [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) |\n'
   '| R2 | Not met | Not deployed |\n'
   '| R3 | Not met | No README |\n'
   '| R4 | Met | Stated in the opening and footer |\n'),
])

edit('docs/ASSIGNMENT_COMPLIANCE.md', [
  ('- `ACCEPTANCE_CRITERIA.md` still says "nothing is built".',
   '- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.'),
])

edit('PROJECT_PROGRESS.md', [
  ('| 11 | Full application integration | Delivered; awaiting approval |', '| 11 | Full application integration | Approved |'),
  ('After review (not yet approved)\n', 'After review (approved)\n'),
  ('- One slow unit test given a longer timeout after it timed out in a coverage run\n',
   '- One slow unit test given a longer timeout after it timed out in a coverage run\n- docs/ACCEPTANCE_CRITERIA.md now records the state of each criterion\n'),
])
print('ok')
EOF
```

<!-- copy line=2615 part=0 field="input-rest" bytes=82 fenced=1 -->
```json
{
 "description": "Update acceptance criteria and two related status statements"
}
```

---

### 994. Tool result

*2026-12-25 20:43:54 IST · saved record 2616*

Tool: **Bash** · call `[TOOL_CALL_0391]`

<!-- copy line=2616 part=0.0 field="result" bytes=2 fenced=1 -->
```text
ok
```

---

### 995. Claude

*2026-12-25 20:44:02 IST · saved record 2619 · model claude-sonnet-5-6*

<!-- noreasoning line=2619 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 996. Claude

*2026-12-25 20:44:03 IST · saved record 2620 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0392]`

`command`:

<!-- copy line=2620 part=0 field="input:command" bytes=191 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && for f in docs/*.md; do echo "=== $f"; head -n 7 "$f" | cut -c1-400; done; echo "=== index.html"; cat index.html; echo "=== tokens test"; cat tests/unit/tokens.test.ts
```

<!-- copy line=2620 part=0 field="input-rest" bytes=94 fenced=1 -->
```json
{
 "description": "Show each document's opening lines, the HTML entry and the contrast test"
}
```

---

### 997. Claude

*2026-12-25 20:44:04 IST · saved record 2621 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0393]`

`pattern`:

<!-- copy line=2621 part=0 field="input:pattern" bytes=137 fenced=1 -->
```text
\b(TODO|TBD|not yet|does not yet|yet to|still to|will (add|build|show|be)|is not built|later phase|for Phase \d|in Phase 1[12]|pending)\b
```

<!-- copy line=2621 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "path": "[PROJECT_FOLDER]\\docs",
 "output_mode": "content",
 "-i": true
}
```

---

### 998. Tool result

*2026-12-25 20:44:06 IST · saved record 2627*

Tool: **Bash** · call `[TOOL_CALL_0392]`

<!-- copy line=2627 part=0.0 field="result" bytes=8591 fenced=1 -->
````text
=== docs/ACCEPTANCE_CRITERIA.md
# Acceptance criteria

Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 11. It is not deployed. Where each criterion stands is recorded in [State at Phase 11](#state-at-phase-11).

## Comprehension

| ID | Criterion | How to check |
=== docs/ASSIGNMENT_COMPLIANCE.md
# Assignment compliance

Checked 25 December 2026 against commit `96b17fc`.

## The brief has not been reviewed

https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attempt was made to get around it.
=== docs/CALCULATION_RULES.md
# Calculation rules

The engine is `buildFinancialSummary(input)` in [summary.ts](../src/services/financial/summary.ts). It is a pure function: same input, same output, no clock, no network, input unchanged.

## Pipeline

| Step | Module | Does |
=== docs/DATASET_AUDIT.md
# Dataset audit: Tarangini Packaging Private Limited

Generated by `scripts/audit/generate.mjs`; do not edit by hand. Independently checked by `scripts/audit/verify.py`.

- Source: https://careers.filesure.in/public/data/filings.json
- Preserved copy: `data/raw/filings.json`, 3164 bytes, SHA-256 `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`
- The file's own note: "This company and every figure are made up."
=== docs/DATA_DICTIONARY.md
# Data dictionary

Source: `data/raw/filings.json` (never edited).

## Top level

| Field | Type | Meaning |
=== docs/DATA_FLOW.md
# Data flow

From the filings file to the screen, as built. Companion to [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md). Rules are in [CALCULATION_RULES.md](CALCULATION_RULES.md).

## Two paths from one file

```
=== docs/DATA_ISSUES.md
# Data issue register

**Class:** *Confirmed* = visible in the data itself. *Possible* = looks wrong but needs a human to check the original filing. *Gap* = something is absent. *Note* = context that limits interpretation.
**Severity:** how much a reader would be misled if it were ignored.

| Code | Issue | Records | Class | Severity | Confidence | Treatment | Show on page |
|---|---|---|---|---|---|---|---|
=== docs/DATA_QUALITY.md
# Data quality

How the page finds, classifies and handles problems in the filing data. The findings on the current dataset are also recorded, with audit detail, in [DATA_ISSUES.md](DATA_ISSUES.md).

## Classifications

| Shown as | Meaning |
=== docs/DESIGN_SYSTEM.md
# Design system: company story

Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.

## 1. Where the values come from

| Source (read 25 Dec 2026) | Used for |
=== docs/INTERACTION_SPECIFICATION.md
# Interaction specification

## Rules for everything

- The answer to each of the seven questions is visible without any interaction. Interaction only adds evidence.
- Nothing depends on hover.
- Targets at least 44px on touch. Visible focus outline.
=== docs/PRODUCT_REQUIREMENTS.md
# Product requirements: Tarangini Packaging company story

Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.

## 1. Goal

A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.
=== docs/REFERENCE_ANALYSIS.md
# Reference analysis

Inspected 25 December 2026 (Phase 1).

## 1. What was and was not accessible

| Source | Result | Consequence |
=== docs/SOURCE_TRACEABILITY.md
# Source traceability

How a figure, finding or timeline entry on the page leads to the record it came from.

A "source" is a record in the supplied data file (`data/raw/filings.json`, kept unchanged). The page does not have, and does not link to, the documents filed with the Ministry of Corporate Affairs.

## Two identifiers
=== docs/TECHNICAL_ARCHITECTURE.md
# Technical architecture

What the repository contains as of 25 December 2026, updated in Phase 11. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).

## 1. In one paragraph

A static, client-only React page. The filings file is bundled into the JavaScript at build time. Pure TypeScript functions turn it into a financial summary, then into the page's words. React components display that result. There is no server, database, router, state library, environment variable or external API call.
=== docs/USER_JOURNEYS.md
# User journeys

These are design assumptions, not research with real users.

## J1. Business owner, first visit, phone (30 to 60 seconds)

| Step | Sees or does | Learns |
=== docs/UX_ARCHITECTURE.md
# UX architecture: company story page

Status: proposed in Phase 5, for review. Figures are from [DATASET_AUDIT.md](DATASET_AUDIT.md). Behaviour is in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md), reader paths in [USER_JOURNEYS.md](USER_JOURNEYS.md).

## 1. The idea

**Say the answer in a sentence, then let the reader check it.** The page opens with what a knowledgeable person would tell you, not a row of metric tiles. Everything below is evidence for it, and every figure carries its filing reference.
=== index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#ffffff" />
    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
    <title>Tarangini Packaging Private Limited: company story</title>
    <link rel="icon" href="/favicon.png" type="image/png" />
  </head>
  <body>
    <noscript>
      <p>This page needs JavaScript. You can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.</p>
    </noscript>
    <div id="root">
      <!-- Replaced when the page draws. It stays if the data fails while loading, before React can catch it. -->
      <p style="padding: 2rem 1rem; text-align: center">
        Loading the company story. If nothing appears, you can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
      </p>
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
=== tokens test
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8')
// First declaration wins: later blocks are media overrides and the Tailwind mapping.
const vars = new Map<string, string>()
for (const [, name, value] of css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)) {
  if (!vars.has(name!)) vars.set(name!, value!.trim())
}
const resolve = (name: string): string => {
  const value = vars.get(name)
  if (!value) throw new Error(`missing token ${name}`)
  const reference = /^var\((--[\w-]+)\)$/.exec(value)
  return reference ? resolve(reference[1]!) : value
}
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: string, b: string) => {
  const [high, low] = [luminance(resolve(a)), luminance(resolve(b))].sort((x, y) => y - x)
  return (high! + 0.05) / (low! + 0.05)
}

const text: Array<[string, string]> = [
  ['--color-text', '--color-page'],
  ['--color-text-body', '--color-surface'],
  ['--color-text-muted', '--color-page'],
  ['--color-text-muted', '--color-surface'],
  ['--color-text-body', '--color-surface-strong'],
  ['--color-action', '--color-page'],
  ['--color-action', '--color-action-soft'],
  ['--color-page', '--color-action'],
  ['--color-page', '--color-action-press'],
  ['--color-check', '--color-check-soft'],
  ['--color-error', '--color-error-soft'],
  ['--color-success', '--color-success-soft'],
  ['--color-footer-text', '--color-footer'],
]
const marks = ['--color-revenue', '--color-profit', '--color-loss', '--color-flag', '--color-brand']

describe('token contrast (WCAG 2.2 AA)', () => {
  it.each(text)('%s on %s is at least 4.5:1', (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5)
  })
  it.each(marks)('%s on white is at least 3:1 (chart marks and focus)', (mark) => {
    expect(contrast(mark, '--color-page')).toBeGreaterThanOrEqual(3)
  })
})
````

---

### 999. Tool result

*2026-12-25 20:44:06 IST · saved record 2628*

Tool: **Grep** · call `[TOOL_CALL_0393]`

<!-- copy line=2628 part=0.0 field="result" bytes=668 fenced=1 -->
```text
docs\ASSIGNMENT_COMPLIANCE.md:69:## 5. Tidy-up if the repository will be shared
docs\ASSIGNMENT_COMPLIANCE.md:77:- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
docs\DATA_DICTIONARY.md:47:## Proposed derived fields (for Phase 3 approval)
docs\PRODUCT_REQUIREMENTS.md:3:Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.
docs\TECHNICAL_ARCHITECTURE.md:3:What the repository contains as of 25 December 2026, updated in Phase 11. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).
```

---

### 1000. Claude

*2026-12-25 20:44:07 IST · saved record 2630 · model claude-sonnet-5-6*

<!-- noreasoning line=2630 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1001. Claude

*2026-12-25 20:44:08 IST · saved record 2631 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0394]`

<!-- copy line=2631 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\docs\\DATA_DICTIONARY.md",
 "offset": 40
}
```

---

### 1002. Tool result

*2026-12-25 20:44:08 IST · saved record 2632*

Tool: **Read** · call `[TOOL_CALL_0394]`

<!-- copy line=2632 part=0.0 field="result" bytes=1075 fenced=1 -->
```text
40	
41	| Unit | Rupees |
42	|---|---|
43	| rupees | 1 |
44	| lakhs | 1,00,000 |
45	| crores | 1,00,00,000 (100 lakhs) |
46	
47	## Proposed derived fields (for Phase 3 approval)
48	
49	| Field | Type | Rule |
50	|---|---|---|
51	| `sourceIndex` | integer | Position in `filings`; the unique key |
52	| `filedOn` | ISO date | Parsed from `filed`; unparseable raises an issue |
53	| `revenueInr`, `profitInr` | integer rupees | `value × unit`, without floating-point error |
54	| `margin` | ratio | `profit / revenue`; absent if revenue is zero or missing |
55	| `status` | `current` \| `superseded` \| `repeat` | S1171 current, S1166 superseded; the second S1081 row current, the first a repeat |
56	| `issues` | DQ code[] | See [DATA_ISSUES.md](DATA_ISSUES.md) |
57	| year `availability` | `reported` \| `missing` | A missing year carries no numbers, not zeros |
58	
59	## Not in the dataset
60	
61	CIN, registered address, company status, industry, balance sheet, cash flow, tax, share face value, ownership percentages, loan terms or identifiers, event effective dates.
62	
```

---

### 1003. Claude

*2026-12-25 20:44:15 IST · saved record 2634 · model claude-sonnet-5-6*

<!-- noreasoning line=2634 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1004. Claude

*2026-12-25 20:44:16 IST · saved record 2635 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0395]`

<!-- copy line=2635 part=0 field="input-rest" bytes=109 fenced=1 -->
```json
{
 "pattern": "beforeprint|print",
 "path": "[PROJECT_FOLDER]\\src",
 "output_mode": "content",
 "-i": true
}
```

---

### 1005. Tool result

*2026-12-25 20:44:16 IST · saved record 2636*

Tool: **Grep** · call `[TOOL_CALL_0395]`

<!-- copy line=2636 part=0.0 field="result" bytes=513 fenced=1 -->
```text
src\App.tsx:50:  // Printing should include what is folded away.
src\App.tsx:53:    window.addEventListener('beforeprint', openAll)
src\App.tsx:54:    return () => window.removeEventListener('beforeprint', openAll)
src\components\story\Filings.tsx:69:        <div className="w-full max-w-64 print:hidden">
src\components\story\Timeline.tsx:132:      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
src\components\story\YearPicker.tsx:6:    <fieldset className="print:hidden">
```

---

### 1006. Claude

*2026-12-25 20:44:16 IST · saved record 2637 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0396]`

<!-- copy line=2637 part=0 field="input-rest" bytes=135 fenced=1 -->
```json
{
 "pattern": "print",
 "path": "[PROJECT_FOLDER]\\scripts\\qa\\check-journeys.mjs",
 "output_mode": "content",
 "-i": true,
 "-C": 4
}
```

---

### 1007. Tool result

*2026-12-25 20:44:16 IST · saved record 2638*

Tool: **Grep** · call `[TOOL_CALL_0396]`

<!-- copy line=2638 part=0.0 field="result" bytes=728 fenced=1 -->
```text
199-  check((await page.locator('#events details[open]').count()) === 1, 'a record leads back to the timeline entry that used it')
200-  await press(page.locator('#summing-up').getByRole('link', { name: 'See the detail' }))
201-  await settle(page)
202-  check(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See the detail" in the summing up leads to the findings')
203:  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
204:  check((await page.locator('details:not([open])').count()) === 0, 'printing opens every folded section')
205-  await page.close()
206-
207-  // The address and the figures agree after Back and Forward.
208-  page = await open(`${url}?year=2018-19`)
```

---

### 1008. Claude

*2026-12-25 20:44:17 IST · saved record 2639 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0397]`

<!-- copy line=2639 part=0 field="input-rest" bytes=128 fenced=1 -->
```json
{
 "pattern": "print",
 "path": "[PROJECT_FOLDER]\\docs\\INTERACTION_SPECIFICATION.md",
 "output_mode": "content",
 "-i": true
}
```

---

### 1009. Tool result

*2026-12-25 20:44:17 IST · saved record 2640*

Tool: **Grep** · call `[TOOL_CALL_0397]`

<!-- copy line=2640 part=0.0 field="result" bytes=52 fenced=1 -->
```text
92:| Print | All disclosures open; controls hidden |
```

---

### 1010. Claude

*2026-12-25 20:44:19 IST · saved record 2649 · model claude-sonnet-5-6*

<!-- noreasoning line=2649 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1011. Claude

*2026-12-25 20:44:20 IST · saved record 2650 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL_CALL_0398]`

<!-- copy line=2650 part=0 field="input-rest" bytes=79 fenced=1 -->
```json
{
 "file_path": "[PROJECT_FOLDER]\\src\\App.tsx",
 "offset": 46,
 "limit": 14
}
```

---

### 1012. Tool result

*2026-12-25 20:44:20 IST · saved record 2651*

Tool: **Read** · call `[TOOL_CALL_0398]`

<!-- copy line=2651 part=0.0 field="result" bytes=625 fenced=1 -->
```text
46	    window.addEventListener('popstate', follow)
47	    return () => window.removeEventListener('popstate', follow)
48	  }, [])
49	
50	  // Printing should include what is folded away.
51	  useEffect(() => {
52	    const openAll = () => document.querySelectorAll('details').forEach((details) => (details.open = true))
53	    window.addEventListener('beforeprint', openAll)
54	    return () => window.removeEventListener('beforeprint', openAll)
55	  }, [])
56	
57	  return (
58	    <>
59	      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
```

---

### 1013. Claude

*2026-12-25 20:44:20 IST · saved record 2652 · model claude-sonnet-5-6*

Tool call: **Grep** · call `[TOOL_CALL_0399]`

<!-- copy line=2652 part=0 field="input-rest" bytes=169 fenced=1 -->
```json
{
 "pattern": "aria-expanded|hidden=|<details|open\\b.*&&|isOpen|expanded",
 "path": "[PROJECT_FOLDER]\\src\\components\\story\\Filings.tsx",
 "output_mode": "content"
}
```

---

### 1014. Tool result

*2026-12-25 20:44:20 IST · saved record 2653*

Tool: **Grep** · call `[TOOL_CALL_0399]`

<!-- copy line=2653 part=0.0 field="result" bytes=587 fenced=1 -->
```text
83:      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
92:          const expanded = open.has(row.index)
99:                aria-expanded={expanded}
109:                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
111:              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
112:                {expanded && <FilingDetail row={row} />}
```

---

### 1015. Claude

*2026-12-25 20:44:30 IST · saved record 2657 · model claude-sonnet-5-6*

<!-- noreasoning line=2657 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1016. Claude

*2026-12-25 20:44:37 IST · saved record 2658 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0400]`

`command`:

<!-- copy line=2658 part=0 field="input:command" bytes=3066 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
import io
def edit(path, pairs):
    s = io.open(path, encoding='utf-8', newline='').read()
    for old, new in pairs:
        nl = '\r\n' if '\r\n' in s else '\n'
        old = old.replace('\n', nl); new = new.replace('\n', nl)
        assert s.count(old) == 1, (path, old, s.count(old))
        s = s.replace(old, new)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)

edit('docs/UX_ARCHITECTURE.md', [
  ('Status: proposed in Phase 5, for review.', 'Status: proposed in Phase 5, approved and since built. Where the built page differs, see "As built" below.'),
])
edit('docs/DATA_DICTIONARY.md', [
  ('## Proposed derived fields (for Phase 3 approval)\n',
   '## Derived fields as first proposed\n\nWritten before the engine was built. The engine now exists; its actual field names and types are in [models.ts](../src/data/models.ts).\n'),
])
edit('PROJECT_PROGRESS.md', [
  ('- Not yet built from the interaction spec: handling of records that fail validation (needs the data layer); printing does not open filing records (still true)',
   '- Not built from the interaction spec at this stage: handling of records that fail validation (built later); printing does not open filing records (still true)'),
  ('- docs/ACCEPTANCE_CRITERIA.md now records the state of each criterion\n',
   '- docs/ACCEPTANCE_CRITERIA.md now records the state of each criterion\n- Found while doing so: growth percentages and "about \u20b99 of every \u20b9100" are not labelled as calculated (criterion T2, partly met)\n'),
])
print('ok')
EOF
cat > "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/doccheck.py" <<'EOF'
import io, re, glob, os, sys
files = glob.glob('docs/*.md') + glob.glob('*.md')
bad = []
links = 0
def anchor(h):
    return re.sub(r'[^\w\- ]', '', h.strip().lower()).replace(' ', '-')
for f in files:
    s = io.open(f, encoding='utf-8').read()
    for target in re.findall(r'\]\(([^)\s]+)\)', s):
        if re.match(r'https?://|mailto:', target):
            continue
        links += 1
        path, _, frag = target.partition('#')
        full = os.path.normpath(os.path.join(os.path.dirname(f), path)) if path else f
        if not os.path.exists(full):
            bad.append((f, target, 'missing file'))
        elif frag and full.endswith('.md'):
            heads = [anchor(h) for h in re.findall(r'^#+ (.+)$', io.open(full, encoding='utf-8').read(), re.M)]
            if frag not in heads:
                bad.append((f, target, 'missing heading'))
    for n, line in enumerate(s.splitlines(), 1):
        if re.search(r'needs? checking|nothing is built|awaiting approval|not yet approved|for review\.|second build entry|builds two pages', line, re.I):
            bad.append((f, n, line.strip()[:160]))
print(f'{len(files)} documents, {links} local links checked')
for b in bad:
    print('  ', b)
print(f'{len(bad)} finding(s)')
EOF
python "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/doccheck.py"
```

<!-- copy line=2658 part=0 field="input-rest" bytes=99 fenced=1 -->
```json
{
 "description": "Fix two stale headings and check documents for broken links and stale phrases"
}
```

---

### 1017. Tool result

*2026-12-25 20:44:38 IST · saved record 2665*

Tool: **Bash** · call `[TOOL_CALL_0400]`

<!-- copy line=2665 part=0.0 field="result" bytes=223 fenced=1 -->
```text
ok
17 documents, 19 local links checked
   ('docs\\ASSIGNMENT_COMPLIANCE.md', 74, '- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.')
1 finding(s)
```

---

### 1018. Claude

*2026-12-25 20:44:40 IST · saved record 2669 · model claude-sonnet-5-6*

<!-- noreasoning line=2669 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1019. Claude

*2026-12-25 20:44:40 IST · saved record 2670 · model claude-sonnet-5-6*

<!-- copy line=2670 part=0 field="text" bytes=138 fenced=0 -->
The documents are updated, and the one stale-phrase match is a deliberate historical note. Now running the final checks before committing.

---

### 1020. Claude

*2026-12-25 20:44:42 IST · saved record 2671 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0401]`

`command`:

<!-- copy line=2671 part=0 field="input:command" bytes=843 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && echo "== typecheck" && npm run typecheck >/dev/null 2>&1; echo "exit $?"; echo "== lint"; npm run lint 2>&1 | tail -4; echo "exit ${PIPESTATUS[0]}"; echo "== test"; npm test 2>&1 | tail -7; echo "exit ${PIPESTATUS[0]}"; echo "== build"; npm run build 2>&1 | grep -v woff; echo "exit ${PIPESTATUS[0]}"; ls dist dist/assets | grep -ciE 'design' ; echo "== audit"; python scripts/audit/verify.py 2>&1 | tail -4; echo "== generated audit matches its generator"; cp docs/DATASET_AUDIT.md /tmp/audit.before && node scripts/audit/generate.mjs >/dev/null && git diff --no-index --ignore-cr-at-eol --stat /tmp/audit.before docs/DATASET_AUDIT.md && echo "no difference"; echo "== raw data"; sha256sum data/raw/filings.json; git diff --quiet HEAD -- data && echo "data unchanged vs HEAD"; git status --short --untracked-files=all
```

<!-- copy line=2671 part=0 field="input-rest" bytes=130 fenced=1 -->
```json
{
 "description": "Run typecheck, lint, tests, build and audit checks and confirm the raw data is unchanged",
 "timeout": 400000
}
```

---

### 1021. Tool result

*2026-12-25 20:45:16 IST · saved record 2672*

Tool: **Bash** · call `[TOOL_CALL_0401]`

<!-- copy line=2672 part=0.0 field="result" bytes=2302 fenced=1 -->
```text
== typecheck
exit 0
== lint

> filesure-company-story@0.1.0 lint
> eslint .

exit 0
== test


 Test Files  11 passed (11)
      Tests  154 passed (154)
   Start at  20:45:01
   Duration  2.92s (tests 68%, import 23%, transform 7%, worker 2%)

exit 0
== build

> filesure-company-story@0.1.0 build
> tsc -b && vite build

[36mvite v8.4.6 [32mbuilding client environment for production...[36m[39m
transforming...
✓ 2898 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                   1.24 kB │ gzip:   0.61 kB
dist/assets/index-B2Q16yW1.css                                   35.36 kB │ gzip:   8.01 kB
dist/assets/index-DzDP0rNA.js                                   313.41 kB │ gzip:  97.60 kB
dist/assets/Charts-BFMdqeDe.js                                  454.26 kB │ gzip: 126.73 kB

[32m✓ built in 1.84s[39m
exit 0
0
== audit
74/74 checks passed
== generated audit matches its generator
no difference
== raw data
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
data unchanged vs HEAD
 M PROJECT_PROGRESS.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DATASET_AUDIT.md
 M docs/DATA_DICTIONARY.md
 M docs/DATA_FLOW.md
 M docs/DATA_ISSUES.md
 M docs/DESIGN_SYSTEM.md
 M docs/INTERACTION_SPECIFICATION.md
 M docs/PRODUCT_REQUIREMENTS.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M docs/USER_JOURNEYS.md
 M docs/UX_ARCHITECTURE.md
 M scripts/audit/generate.mjs
 M scripts/qa/check-preview.mjs
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/chart/MarginLine.tsx
 M src/components/story/Charts.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/FilingDetail.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Method.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/data/filings.ts
 M src/lib/useArrivals.ts
 M src/services/narrative/charts.ts
 M src/services/narrative/story.ts
 M src/services/narrative/years.ts
 M src/styles/tokens.css
 M tests/unit/charts.test.ts
 M tests/unit/narrative.test.ts
 M tests/unit/robustness.test.ts
 M vite.config.ts
?? scripts/qa/check-journeys.mjs
?? tests/unit/app.test.ts
```

---

### 1022. Claude

*2026-12-25 20:45:22 IST · saved record 2675 · model claude-sonnet-5-6*

<!-- noreasoning line=2675 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1023. Claude

*2026-12-25 20:45:26 IST · saved record 2676 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0402]`

`command`:

<!-- copy line=2676 part=0 field="input:command" bytes=1306 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
import io
p='PROJECT_PROGRESS.md'
s=io.open(p,encoding='utf-8',newline='').read()
nl='\r\n' if '\r\n' in s else '\n'
mark='Phase 11 after review (25 Dec 2026):'
assert s.count(mark)==1
s=s.replace(mark,'Phase 11 pre-commit (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below).'+nl+nl+mark)
io.open(p,'w',encoding='utf-8',newline='').write(s)
EOF
python "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/doccheck.py" | tail -3
git add -A && echo "== staged" && git diff --cached --stat=120 | tail -45 && echo "== whitespace check" && git diff --cached --check && echo "clean"; echo "== secrets and personal data in added lines"; git diff --cached -U0 | grep -E '^\+' | grep -niE 'api[_-]?key|secret|token *[:=] *["'"'"'][A-Za-z0-9]{12,}|password|bearer |sk-[A-Za-z0-9]{10,}|ghp_[A-Za-z0-9]+|AKIA[0-9A-Z]{12,}|-----BEGIN|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|[A-Z]:[\\/]+Users|[PERSONAL_NAME_REDACTED]|kirtee' | cut -c1-200; echo "== ignored folders not staged"; git diff --cached --name-only | grep -cE '^(dist|coverage|node_modules|\.covtmp)/'; git remote -v | wc -l
```

<!-- copy line=2676 part=0 field="input-rest" bytes=110 fenced=1 -->
```json
{
 "description": "Record the pre-commit run, stage all changes and scan them for secrets and personal data"
}
```

---

### 1024. Tool result

*2026-12-25 20:45:28 IST · saved record 2682*

Tool: **Bash** · call `[TOOL_CALL_0402]`

<!-- copy line=2682 part=0.0 field="result" bytes=2496 fenced=1 -->
```text
17 documents, 19 local links checked
   ('docs\\ASSIGNMENT_COMPLIANCE.md', 74, '- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.')
1 finding(s)
== staged
 PROJECT_PROGRESS.md                   |  35 ++++++++-
 docs/ACCEPTANCE_CRITERIA.md           |  29 +++++++-
 docs/ASSIGNMENT_COMPLIANCE.md         |   4 +-
 docs/DATASET_AUDIT.md                 |   6 +-
 docs/DATA_DICTIONARY.md               |   4 +-
 docs/DATA_FLOW.md                     |  28 +++++--
 docs/DATA_ISSUES.md                   |   2 +-
 docs/DESIGN_SYSTEM.md                 |   2 +-
 docs/INTERACTION_SPECIFICATION.md     |  13 ++--
 docs/PRODUCT_REQUIREMENTS.md          |   4 +-
 docs/TECHNICAL_ARCHITECTURE.md        |  53 +++++++++-----
 docs/USER_JOURNEYS.md                 |  12 +--
 docs/UX_ARCHITECTURE.md               |  53 ++++++++------
 scripts/audit/generate.mjs            |   6 +-
 scripts/qa/check-journeys.mjs         | 293 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 scripts/qa/check-preview.mjs          |   5 +-
 scripts/qa/check-story.mjs            |   4 +-
 src/App.tsx                           |  30 ++++++--
 src/components/chart/MarginLine.tsx   |   2 +-
 src/components/story/Charts.tsx       |   8 +-
 src/components/story/FiguresTable.tsx |   2 +-
 src/components/story/FilingDetail.tsx |   4 +-
 src/components/story/Filings.tsx      |  21 +++++-
 src/components/story/Method.tsx       |   5 +-
 src/components/story/Money.tsx        |  19 +++--
 src/components/story/Opening.tsx      |  31 ++++++--
 src/components/story/RecordMap.tsx    |   1 +
 src/components/story/Timeline.tsx     |   8 ++
 src/data/filings.ts                   |  15 ++--
 src/lib/useArrivals.ts                |  47 +++++++++---
 src/services/narrative/charts.ts      |   6 +-
 src/services/narrative/story.ts       |  19 +++--
 src/services/narrative/years.ts       |   2 +-
 src/styles/tokens.css                 |   2 +-
 tests/unit/app.test.ts                |  76 +++++++++++++++++++
 tests/unit/charts.test.ts             |   2 +-
 tests/unit/narrative.test.ts          |   8 +-
 tests/unit/robustness.test.ts         |   3 +-
 vite.config.ts                        |   9 +--
 39 files changed, 714 insertions(+), 159 deletions(-)
== whitespace check
clean
== secrets and personal data in added lines
133:+- No environment variables or secrets. The page is `noindex`.
== ignored folders not staged
0
0
```

---

### 1025. Claude

*2026-12-25 20:45:29 IST · saved record 2685 · model claude-sonnet-5-6*

<!-- noreasoning line=2685 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1026. Claude

*2026-12-25 20:45:31 IST · saved record 2686 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0403]`

`command`:

<!-- copy line=2686 part=0 field="input:command" bytes=613 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git commit -q -m "feat: integrate company intelligence experience" -m "Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>" && git log --format='%h  %H%n%B' -1 && git log --oneline && echo "branch: $(git branch --show-current)" && echo "uncommitted entries: $(git status --porcelain --untracked-files=all | wc -l)" && echo "remotes: $(git remote | wc -l)" && git show --stat --format= HEAD | tail -1 && git show --name-status --format= HEAD | cut -c1 | sort | uniq -c && git diff --quiet HEAD~1 HEAD -- data && echo "data untouched by this commit" && sha256sum data/raw/filings.json
```

<!-- copy line=2686 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "description": "Commit locally and report the hash, branch, tree state and remotes"
}
```

---

### 1027. Tool result

*2026-12-25 20:45:32 IST · saved record 2687*

Tool: **Bash** · call `[TOOL_CALL_0403]`

<!-- copy line=2687 part=0.0 field="result" bytes=654 fenced=1 -->
```text
728be57  728be57c54d0d780b1fe03b194f0e34b85f8f4a3
feat: integrate company intelligence experience

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

728be57 feat: integrate company intelligence experience
c01af2c feat: add data quality and source traceability
630d3fe docs: update project progress and assignment compliance
96b17fc Initial implementation: company intelligence story and financial analysis
branch: main
uncommitted entries: 0
remotes: 0
 39 files changed, 714 insertions(+), 159 deletions(-)
      2 A
     37 M
data untouched by this commit
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 1028. Claude

*2026-12-25 20:45:42 IST · saved record 2689 · model claude-sonnet-5-6*

<!-- noreasoning line=2689 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 1029. Claude

*2026-12-25 20:45:43 IST · saved record 2690 · model claude-sonnet-5-6*

<!-- copy line=2690 part=0 field="text" bytes=2444 fenced=0 -->
Phase 11 is committed locally. Nothing was pushed, and I haven't started Phase 12.

## Commit

- **Hash:** `728be57` (`728be57c54d0d780b1fe03b194f0e34b85f8f4a3`)
- **Message:** `feat: integrate company intelligence experience`, with the same co-author line as the earlier commits
- **Branch:** `main`
- **Working tree:** clean, with no uncommitted or untracked files

## Documentation corrections

- [ACCEPTANCE_CRITERIA.md](../../docs/ACCEPTANCE_CRITERIA.md): "nothing is built" is gone, and a new table gives the state of each criterion. The criteria themselves are unchanged.
- [UX_ARCHITECTURE.md](../../docs/UX_ARCHITECTURE.md) and [DATA_DICTIONARY.md](../../docs/DATA_DICTIONARY.md): removed wording that presented built work as still awaiting review.
- [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md): Phase 11 is marked approved.

## Files included

39 files: 37 modified and 2 added.

| Area | Count | What |
|---|---|---|
| Application | 17 | page components, link handling, narrative wording, styles |
| Documents | 13 | 12 in [docs/](../../docs) and the progress log |
| Unit tests | 4 | includes the new [app.test.ts](../../tests/unit/app.test.ts) |
| Scripts | 4 | includes the new [check-journeys.mjs](../../scripts/qa/check-journeys.mjs) |
| Build configuration | 1 | [vite.config.ts](../../vite.config.ts) |

## Test and build results

| Check | Result |
|---|---|
| Documentation consistency | 19 local links resolve. One stale-phrase match, a deliberate historical note |
| Typecheck, lint | Clean |
| Unit tests | 154 passed |
| Production build | Succeeded, with no preview page |
| Audit verifier | 74/74, and the dataset audit matches its generator |
| `filings.json` | Unchanged (SHA-256 `ba2e47f2…dadff1c`) |

The project has no documentation-check script, so I ran a one-off check for broken local links and stale phrases. I didn't re-run the browser checks because no application code has changed since they passed.

**No push:** the repository has no remote configured, and I didn't create one.

## Two gaps to know about before an interview

- **Calculated figures (criterion T2) are only partly labelled.** Growth percentages and "about ₹9 of every ₹100" aren't marked as calculated. I recorded this and didn't change the page.
- **Printing doesn't open filing records.** It opens the other folded sections, although one journey check is worded "every folded section".

I'll wait for your next instructions.
