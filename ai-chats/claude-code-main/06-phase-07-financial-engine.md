# Claude Code main conversation: phase 07 financial engine

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 6. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 272. User

*2026-12-25 15:07:04 IST · saved record 716*

<!-- copy line=716 part=0 field="text" bytes=1638 fenced=1 -->
```text


<pasted_content id="99dc">
# PHASE 07 — FINANCIAL PROCESSING ENGINE

Implement the complete financial data-processing layer using TypeScript.

Build independent, reusable functions for:

1. Parsing raw filing records.
2. Validating filing structures.
3. Normalizing rupees, lakhs and crores.
4. Parsing supported date formats.
5. Detecting duplicate filing records.
6. Identifying revised filings.
7. Selecting the appropriate financial statement for each year.
8. Preserving original filing history.
9. Identifying missing financial years.
10. Calculating revenue and profit.
11. Calculating revenue growth.
12. Calculating profit margin.
13. Detecting negative profits.
14. Identifying unusual financial changes.
15. Tracking confidence and calculation limitations.

Use integer rupees internally where practical to avoid floating-point precision issues.

Define explicit rules for:
- Original versus revised filings.
- Duplicate records.
- Missing financial values.
- Zero values.
- Negative values.
- Missing comparison years.
- Non-comparable periods.

Never silently interpolate missing data.

Never invent replacement figures.

Build a deterministic financial summary from the actual JSON.

Write comprehensive unit tests for every calculation and data-processing rule.

Compare test outputs with independently calculated expected values.

Create:
- src/data/
- src/services/financial/
- src/services/normalization/
- src/services/validation/
- src/services/anomalies/
- tests/unit/

Create docs/CALCULATION_RULES.md.

Run the full test suite and fix failures.

Update PROJECT_PROGRESS.md and STOP.
</pasted_content id="99dc">

```

---

### 273. Claude

*2026-12-25 15:07:34 IST · saved record 720 · model claude-sonnet-5-6*

<!-- noreasoning line=720 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 274. Claude

*2026-12-25 15:07:35 IST · saved record 721 · model claude-sonnet-5-6*

<!-- copy line=721 part=0 field="text" bytes=240 fenced=0 -->
Starting Phase 7, the data engine. The rules will be general, with no filing IDs written into the logic, so they work on any file of this shape. Expected values will come from a separate Python calculation, not from the engine's own output.

---

### 275. Claude

*2026-12-25 15:08:45 IST · saved record 722 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0089]`

`command`:

<!-- copy line=722 part=0 field="input:command" bytes=35775 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && mkdir -p src/services/{financial,normalization,validation,anomalies} tests/unit/fixtures && cat > src/data/models.ts <<'EOF'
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
EOF
cat > src/services/validation/validate.ts <<'EOF'
import { UNITS, type Issue, type RejectedRecord, type Unit, type ValidRecord } from '../../data/models'

export type ValidationResult = {
  company: string | null
  note: string | null
  records: ValidRecord[]
  rejected: RejectedRecord[]
  issues: Issue[]
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)
const isWholeAmount = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0
const isTextList = (value: unknown): value is string[] => Array.isArray(value) && value.every(isText)

/** "2018-19": the second part must be the year after the first. */
export function isFinancialYear(value: unknown): value is string {
  const match = typeof value === 'string' && /^(\d{4})-(\d{2})$/.exec(value)
  return !!match && (Number(match[1]) + 1) % 100 === Number(match[2])
}

type Field = { source: string; target: keyof ValidRecord; accepts: (value: unknown) => boolean }
const field = (source: string, target: keyof ValidRecord, accepts: Field['accepts']): Field => ({ source, target, accepts })

/** Fields each form is expected to carry. */
const expected: Record<string, Field[]> = {
  Incorporation: [field('directors', 'directors', isTextList), field('capital_inr', 'capitalInr', isWholeAmount)],
  Accounts: [field('unit', 'unit', (v) => UNITS.includes(v as Unit)), field('revenue', 'revenue', isNumber), field('profit', 'profit', isNumber)],
  'Annual return': [field('shareholders', 'shareholders', isWholeAmount)],
  'Share allotment': [field('shares', 'shares', isWholeAmount), field('raised_inr', 'raisedInr', isWholeAmount)],
  'Loan registered': [field('lender', 'lender', isText), field('amount_inr', 'amountInr', isWholeAmount)],
  'Loan repaid': [field('lender', 'lender', isText), field('amount_inr', 'amountInr', isWholeAmount)],
  'Director left': [field('name', 'name', isText)],
  'Director joined': [field('name', 'name', isText)],
}
const needsFinancialYear = new Set(['Accounts', 'Annual return'])

export function validateDataset(input: unknown): ValidationResult {
  const result: ValidationResult = { company: null, note: null, records: [], rejected: [], issues: [] }
  const problem = (code: Issue['code'], message: string, rows: number[] = [], filings: string[] = []) =>
    result.issues.push({ code, kind: 'confirmed', severity: 'high', confidence: 'confirmed', message, rows, filings })

  if (!isObject(input) || !Array.isArray(input.filings)) {
    problem('invalid-dataset', 'The file has no list of filings.')
    return result
  }
  result.company = isText(input.company) ? input.company : null
  result.note = isText(input.note) ? input.note : null

  input.filings.forEach((raw: unknown, row) => {
    if (!isObject(raw) || !isText(raw.id) || !isText(raw.form) || !isText(raw.filed)) {
      result.rejected.push({ row, raw, reason: 'A record needs an id, a form and a filing date.' })
      problem('invalid-record', `Record ${row + 1} could not be read.`, [row])
      return
    }
    const { id, form, filed } = raw as { id: string; form: string; filed: string }
    const record: ValidRecord = { row, id, form, filed, financialYear: null, raw }
    const fields = expected[form]
    if (!fields) problem('unknown-form', `${id} has a filing type this page does not know: ${form}.`, [row], [id])

    if (isFinancialYear(raw.financial_year)) record.financialYear = raw.financial_year
    else if (raw.financial_year != null) problem('invalid-field', `${id}: financial_year is not in the form 2018-19.`, [row], [id])
    else if (needsFinancialYear.has(form)) problem('missing-field', `${id}: financial_year is missing.`, [row], [id])

    for (const { source, target, accepts } of fields ?? []) {
      const value = raw[source]
      if (value === undefined || value === null) problem('missing-field', `${id}: ${source} is missing.`, [row], [id])
      else if (!accepts(value)) problem('invalid-field', `${id}: ${source} cannot be used (${JSON.stringify(value)}).`, [row], [id])
      else Object.assign(record, { [target]: Array.isArray(value) ? [...value] : value })
    }
    if (isText(raw.note)) record.note = raw.note
    result.records.push(record)
  })
  return result
}

/** Parses file text. Bad JSON is reported, not thrown. */
export function parseDataset(text: string): ValidationResult {
  try {
    return validateDataset(JSON.parse(text))
  } catch {
    return validateDataset(null)
  }
}
EOF
cat > src/services/normalization/money.ts <<'EOF'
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
EOF
cat > src/services/normalization/dates.ts <<'EOF'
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
EOF
cat > src/services/normalization/normalize.ts <<'EOF'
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
EOF
cat > src/services/financial/duplicates.ts <<'EOF'
import type { Filing, Issue } from '../../data/models'

/** Everything a filing says, after normalization. Two records with the same key say the same thing. */
function contentKey(filing: Filing): string {
  return JSON.stringify([
    filing.formText, filing.financialYear, filing.filedOn ?? filing.filed, filing.revenueInr, filing.profitInr, filing.revised,
    filing.directors, filing.name, filing.lender, filing.amountInr, filing.capitalInr, filing.raisedInr, filing.shares, filing.shareholders,
  ])
}

export type Duplicates = {
  /** One record per distinct filing, in source order. */
  distinct: Filing[]
  /** Row of a repeat -> row of the record that stands for it. Repeats stay in the source list. */
  repeatOf: Map<number, number>
  issues: Issue[]
}

/** Only an identical ID and identical content counts as a repeat. Anything less is kept and reported. */
export function findDuplicates(filings: readonly Filing[]): Duplicates {
  const repeatOf = new Map<number, number>()
  const issues: Issue[] = []
  const groupBy = (key: (filing: Filing) => string) => {
    const groups = new Map<string, Filing[]>()
    for (const filing of filings) groups.set(key(filing), [...(groups.get(key(filing)) ?? []), filing])
    return [...groups.values()].filter((group) => group.length > 1)
  }

  for (const group of groupBy((f) => `${f.id}|${contentKey(f)}`)) {
    // Prefer the record written in the standard date format.
    const kept = group.find((f) => f.dateFormat === 'iso') ?? group[0]!
    for (const filing of group) if (filing !== kept) repeatOf.set(filing.row, kept.row)
    issues.push({ code: 'repeated-filing', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${kept.id} is listed ${group.length} times with the same content. It is counted once.`, rows: group.map((f) => f.row), filings: [kept.id] })
  }

  for (const group of groupBy((f) => f.id)) {
    if (new Set(group.map(contentKey)).size > 1) {
      issues.push({ code: 'conflicting-id', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `The ID ${group[0]!.id} is used for records that say different things. All are kept.`, rows: group.map((f) => f.row), filings: [group[0]!.id] })
    }
  }

  for (const group of groupBy(contentKey)) {
    if (new Set(group.map((f) => f.id)).size > 1) {
      issues.push({ code: 'possible-duplicate', kind: 'possible', severity: 'low', confidence: 'medium', message: `${group.map((f) => f.id).join(' and ')} have the same content under different IDs. Both are kept.`, rows: group.map((f) => f.row), filings: group.map((f) => f.id) })
    }
  }

  return { distinct: filings.filter((filing) => !repeatOf.has(filing.row)), repeatOf, issues }
}
EOF
cat > src/services/financial/statements.ts <<'EOF'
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
EOF
cat > src/services/anomalies/scale.ts <<'EOF'
/** A year is unusual when its revenue differs from its neighbours by at least this factor. */
export const SCALE_FACTOR = 10

export type ScalePoint = { year: string; revenue: number | null }
export type ScaleOutlier = { year: string; direction: 'far-below' | 'far-above'; neighbours: string[] }

const compare = (value: number, other: number) => (value * SCALE_FACTOR <= other ? 'far-below' : value >= other * SCALE_FACTOR ? 'far-above' : null)

/**
 * Looks for revenue out of scale with the reported years around it. Zero and negative values
 * have no meaningful ratio and are left to other rules.
 * Years with a neighbour on both sides must differ from both, in the same direction.
 * The first and last years are then compared with their nearest neighbour not already flagged.
 */
export function findScaleOutliers(points: readonly ScalePoint[]): ScaleOutlier[] {
  const reported = points.filter((p): p is { year: string; revenue: number } => p.revenue !== null && p.revenue > 0)
  const outliers: ScaleOutlier[] = []

  for (let i = 1; i < reported.length - 1; i++) {
    const [before, here, after] = [reported[i - 1]!, reported[i]!, reported[i + 1]!]
    const direction = compare(here.revenue, before.revenue)
    if (direction && direction === compare(here.revenue, after.revenue)) outliers.push({ year: here.year, direction, neighbours: [before.year, after.year] })
  }

  if (reported.length > 2) {
    const flagged = new Set(outliers.map((o) => o.year))
    for (const [edge, others] of [[reported[0]!, reported.slice(1)], [reported.at(-1)!, reported.slice(0, -1).reverse()]] as const) {
      const neighbour = others.find((p) => !flagged.has(p.year))
      const direction = neighbour && compare(edge.revenue, neighbour.revenue)
      if (direction) outliers.push({ year: edge.year, direction, neighbours: [neighbour.year] })
    }
  }
  return outliers
}
EOF
cat > src/services/anomalies/events.ts <<'EOF'
/* Consistency checks on the non-financial filings. */
import type { Filing, Issue } from '../../data/models'

const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row

/** A repayment should not be dated before every matching registration (same lender and amount). */
export function checkLoans(filings: readonly Filing[]): Issue[] {
  const same = (a: Filing, b: Filing) => a.lender === b.lender && a.amountInr === b.amountInr
  const registrations = filings.filter((f) => f.form === 'Loan registered')
  return filings
    .filter((f) => f.form === 'Loan repaid')
    .flatMap((repaid): Issue[] => {
      const matches = registrations.filter((r) => same(r, repaid))
      if (!matches.length) {
        return [{ code: 'unmatched-repayment', kind: 'gap', severity: 'low', confidence: 'confirmed', message: `${repaid.id} repays a loan with no matching registration in the data.`, rows: [repaid.row], filings: [repaid.id] }]
      }
      if (!repaid.filedOn || matches.some((r) => r.filedOn && r.filedOn <= repaid.filedOn!)) return []
      const first = [...matches].sort(byDate)[0]!
      return [{ code: 'loan-order', kind: 'possible', severity: 'high', confidence: 'medium', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. A date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
    })
}

export type Board = { directors: string[]; issues: Issue[] }

/** Replays appointments and departures in date order, departures first on the same day. */
export function reconstructBoard(filings: readonly Filing[]): Board {
  const events = filings
    .filter((f) => f.form === 'Incorporation' || f.form === 'Director left' || f.form === 'Director joined')
    .sort((a, b) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || Number(a.form === 'Director joined') - Number(b.form === 'Director joined') || a.row - b.row)
  const directors = new Set<string>()
  const issues: Issue[] = []
  for (const event of events) {
    if (event.form === 'Incorporation') event.directors?.forEach((name) => directors.add(name))
    else if (event.name) {
      const joining = event.form === 'Director joined'
      if (joining === directors.has(event.name)) {
        issues.push({ code: 'director-mismatch', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${event.id}: ${event.name} ${joining ? 'joins but is already a director' : 'leaves but was not listed as a director'}.`, rows: [event.row], filings: [event.id] })
      }
      if (joining) directors.add(event.name)
      else directors.delete(event.name)
    }
  }
  return { directors: [...directors], issues }
}
EOF
cat > src/services/financial/metrics.ts <<'EOF'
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
EOF
cat > src/services/financial/years.ts <<'EOF'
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
    years.push({
      ...base,
      source: current,
      history: superseded,
      revised: !!current?.revised,
      margin: profitMargin(revenue, profit),
      loss: isLoss(profit),
      growth: yearOnYear(previous, base),
      profitChange: profitChange(previous?.profit, profit),
      confidence: status === 'reported' ? confidence : status === 'missing' ? 'confirmed' : 'low',
      limitations,
    })
  }
  return { years, issues }
}
EOF
cat > src/services/financial/summary.ts <<'EOF'
import type { Filing, Issue, RejectedRecord } from '../../data/models'
import { checkLoans, reconstructBoard } from '../anomalies/events'
import { financialYearFrom } from '../normalization/dates'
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

export { financialYearFrom }
EOF
sed -i "/^export { financialYearFrom }$/d; /^import { financialYearFrom } from '..\/normalization\/dates'$/d" src/services/financial/summary.ts
cat > src/data/dataset.ts <<'EOF'
/* The company's financial summary, computed once from the bundled filings. */
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../services/financial/summary'

export const financialSummary = buildFinancialSummary(raw)
EOF
npm run typecheck && npm run lint && cat > "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/dump.test.ts" <<'EOF'
EOF
cat > tests/unit/_dump.test.ts <<'EOF'
import { it } from 'vitest'
import { financialSummary as s } from '../../src/data/dataset'
it('dump', () => {
  console.log(s.counts, s.comparison, s.latest?.year, s.directors, s.lossYears, s.flaggedYears, s.missingYears)
  console.log(s.issues.map((i) => `${i.severity} ${i.code} ${i.filings.join(',')} ${i.year ?? ''}`).join('\n'))
})
EOF
npx vitest run tests/unit/_dump.test.ts --reporter=verbose 2>&1 | tail -60
```

<!-- copy line=722 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "description": "Write the data engine, type-check it and inspect its output",
 "timeout": 200000
}
```

---

### 276. Tool result

*2026-12-25 15:09:14 IST · saved record 728*

Tool: **Bash** · call `[TOOL CALL 0089]`

<!-- copy line=728 part=0.0 field="result" bytes=980 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .


 RUN  v5.1.2 [PROJECT FOLDER]

stdout | tests/unit/_dump.test.ts > dump
{ records: 19, uniqueIds: 18, rejected: 0, distinct: 18 } {
  from: '2022-23',
  to: '2024-25',
  years: 2,
  change: 0.7626959247648903,
  perYear: 0.3276655922200027,
  skipped: [ '2023-24' ]
} 2024-25 [ 'Meera Joshi', 'Farah Khan' ] [ '2016-17', '2019-20' ] [ '2023-24' ] [ '2020-21' ]
high missing-year  2020-21
high scale-outlier S1239 2023-24
high loan-order S1190,S1102 
medium mixed-units S1014,S1042,S1081,S1081,S1129,S1166,S1171,S1204,S1239,S1266 
medium repeated-filing S1081 
medium revised-accounts S1166,S1171 2021-22
medium partial-first-year S1014 2016-17
low date-format S1081 
low missing-annual-return  

 ✓ tests/unit/_dump.test.ts > dump 4ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  15:09:13
   Duration  564ms (transform 73%, import 21%, worker 4%, tests 2%)
```

---

### 277. Claude

*2026-12-25 15:09:23 IST · saved record 730 · model claude-sonnet-5-6*

<!-- noreasoning line=730 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 278. Claude

*2026-12-25 15:09:23 IST · saved record 731 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=731 part=0 field="thinking" bytes=308 fenced=1 -->
```text
The engine matches the Phase 2 audit on the real file, but reading it back exposed two faults: it compares profit against the doubtful 2023-24 figure, and it calls the loan date order "possible" when that order is confirmed. I'm fixing both, then writing tests, including an independent Python calculation.


```

---

### 279. Claude

*2026-12-25 15:10:14 IST · saved record 732 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0090]`

`command`:

<!-- copy line=732 part=0 field="input:command" bytes=24385 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && rm tests/unit/_dump.test.ts && cat > patch.py <<'EOF'
def sub(path, old, new):
    t = open(path, encoding='utf-8').read()
    assert t.count(old) == 1, (path, old)
    open(path, 'w', encoding='utf-8', newline='\n').write(t.replace(old, new))
p = 'src/services/financial/years.ts'
sub(p, "      profitChange: profitChange(previous?.profit, profit),\n", "      // Not stated against or from a doubtful figure.\n      profitChange: status === 'reported' && previous?.status === 'reported' ? profitChange(previous.profit, profit) : null,\n")
p = 'src/services/anomalies/events.ts'
sub(p, "return [{ code: 'loan-order', kind: 'possible', severity: 'high', confidence: 'medium', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. A date may be wrong, or these may be two loans.`",
       "// The order is a fact of the data; what caused it is not known.\n      return [{ code: 'loan-order', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`")

p = 'src/data/filings.ts'
sub(p, "import { formatInrExact } from '../lib/format'\n", "import { formatInrExact } from '../lib/format'\nimport { parseFiledDate } from '../services/normalization/dates'\nimport { toRupees } from '../services/normalization/money'\nimport { UNITS, type Unit } from './models'\n")
t = open(p, encoding='utf-8').read()
a, b = t.index("const toIso"), t.index("export const filingRows")
t = t[:a] + t[b:]
t = t.replace("filedOn: toIso(filing.filed),", "filedOn: parseFiledDate(filing.filed)?.iso ?? filing.filed,")
a = t.index("const multiplier")
t = t[:a] + """const isUnit = (unit: string | undefined): unit is Unit => UNITS.includes(unit as Unit)

/** Filed values restated in exact rupees, shown beside the originals. */
export function inRupees({ raw: filing }: FilingRow): string | null {
  if (filing.revenue === undefined || filing.profit === undefined || !isUnit(filing.unit)) return null
  const revenue = toRupees(filing.revenue, filing.unit)
  const profit = toRupees(filing.profit, filing.unit)
  return revenue === null || profit === null ? null : `Revenue ${formatInrExact(revenue)}, profit ${formatInrExact(profit)}`
}
"""
open(p, 'w', encoding='utf-8', newline='\n').write(t)
EOF
PYTHONIOENCODING=utf-8 python patch.py && rm patch.py
git mv 2>/dev/null; mv tests/format.test.ts tests/tokens.test.ts tests/view.test.ts tests/unit/
sed -i "s#'\.\./data/raw#'../../data/raw#; s#'\.\./src/#'../../src/#; s#new URL('\.\./src/#new URL('../../src/#" tests/unit/format.test.ts tests/unit/tokens.test.ts tests/unit/view.test.ts
cat > tests/unit/fixtures/expected.py <<'EOF'
"""Expected results for the engine, worked out separately with Decimal. Shares no code with src/.

Run: python tests/unit/fixtures/expected.py   (writes expected.json beside this file)
"""
import json
from datetime import datetime
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).parent
raw = json.loads((HERE.parents[2] / "data/raw/filings.json").read_text(encoding="utf-8"), parse_float=Decimal)
UNIT = {"rupees": 1, "lakhs": 100_000, "crores": 10_000_000}


def day(text):
    return datetime.strptime(text, "%d/%m/%Y" if "/" in text else "%Y-%m-%d").date()


current = {}
for f in sorted((f for f in raw["filings"] if f["form"] == "Accounts"), key=lambda f: day(f["filed"])):
    current[f["financial_year"]] = f  # later filing replaces earlier

starts = [int(y[:4]) for y in current]
all_years = [f"{y}-{(y + 1) % 100:02d}" for y in range(min(starts), max(starts) + 1)]
money = {y: {k: int(Decimal(str(f[k])) * UNIT[f["unit"]]) for k in ("revenue", "profit")} for y, f in current.items()}

reported = [y for y in all_years if y in money]
flagged = [
    y for i, y in enumerate(reported[1:-1], 1)
    if all(money[y]["revenue"] * 10 <= money[n]["revenue"] for n in (reported[i - 1], reported[i + 1]))
]

years = []
for i, y in enumerate(all_years):
    entry = {"year": y, "filing": None, "revenue": None, "profit": None, "margin": None, "growth": None}
    if y in money:
        r, p = money[y]["revenue"], money[y]["profit"]
        entry.update(filing=current[y]["id"], revenue=r, profit=p, margin=float(Decimal(p) / Decimal(r)))
        previous = all_years[i - 1] if i else None
        if previous in money and y not in flagged and previous not in flagged:
            entry["growth"] = float(Decimal(r) / Decimal(money[previous]["revenue"]) - 1)
    years.append(entry)

first, last = "2022-23", "2024-25"
ratio = Decimal(money[last]["revenue"]) / Decimal(money[first]["revenue"])
expected = {
    "years": years,
    "flagged": flagged,
    "missing": [y for y in all_years if y not in money],
    "losses": [y for y in reported if money[y]["profit"] < 0],
    "profits": [y for y in reported if money[y]["profit"] > 0],
    "comparison": {"from": first, "to": last, "years": 2, "change": float(ratio - 1), "perYear": float(ratio.sqrt() - 1)},
}
(HERE / "expected.json").write_text(json.dumps(expected, indent=1) + "\n", encoding="utf-8")
print(f"{len(years)} years, flagged {flagged}, missing {expected['missing']}")
EOF
python tests/unit/fixtures/expected.py
cat > tests/unit/builders.ts <<'EOF'
/* Small invented filings for testing rules the real file does not exercise. Never shown on the page. */
let next = 0
const id = () => `T${++next}`

export const accounts = (year: string, revenue: unknown, profit: unknown, extra: Record<string, unknown> = {}) => ({
  id: id(), form: 'Accounts', filed: `${Number(year.slice(0, 4)) + 1}-10-30`, financial_year: year, unit: 'rupees', revenue, profit, ...extra,
})
export const filing = (form: string, filed: string, extra: Record<string, unknown> = {}) => ({ id: id(), form, filed, financial_year: null, ...extra })
export const dataset = (...filings: unknown[]) => ({ company: 'Test Co', note: 'test data', filings })
EOF
cat > tests/unit/parsing.test.ts <<'EOF'
import { describe, expect, it } from 'vitest'
import { parseDataset, validateDataset, isFinancialYear } from '../../src/services/validation/validate'
import { parseFiledDate, financialYearOf, yearRange } from '../../src/services/normalization/dates'
import { toRupees } from '../../src/services/normalization/money'
import { normalize } from '../../src/services/normalization/normalize'
import { accounts, dataset, filing } from './builders'

describe('money', () => {
  it.each([
    [1840000, 'rupees', 1_840_000],
    [96.4, 'lakhs', 9_640_000],
    [0.77, 'lakhs', 77_000],
    [-22.6, 'lakhs', -2_260_000],
    [6.38, 'crores', 63_800_000],
    [0, 'crores', 0],
    [-0, 'lakhs', 0],
  ] as const)('%s %s is %i rupees', (value, unit, rupees) => {
    expect(toRupees(value, unit)).toBe(rupees)
  })

  it('returns null rather than rounding or overflowing', () => {
    expect(toRupees(1.5, 'rupees')).toBeNull()
    expect(toRupees(1.000001, 'lakhs')).toBeNull()
    expect(toRupees(1e12, 'crores')).toBeNull()
    expect(toRupees(Number.NaN, 'rupees')).toBeNull()
    expect(toRupees(1e-9, 'crores')).toBeNull()
  })
})

describe('dates', () => {
  it('reads both supported formats', () => {
    expect(parseFiledDate('2019-10-29')).toEqual({ iso: '2019-10-29', format: 'iso' })
    expect(parseFiledDate('29/10/2019')).toEqual({ iso: '2019-10-29', format: 'day-month-year' })
    expect(parseFiledDate('03/04/2020')?.iso).toBe('2020-04-03')
  })
  it.each(['31/02/2020', '2020-13-01', '10-29-2019', '29.10.2019', 'soon', ''])('refuses %j', (text) => {
    expect(parseFiledDate(text)).toBeNull()
  })
  it('uses April to March years', () => {
    expect(financialYearOf('2020-03-31')).toBe('2019-20')
    expect(financialYearOf('2020-04-01')).toBe('2020-21')
    expect(yearRange(['2021-22', '2018-19'])).toEqual(['2018-19', '2019-20', '2020-21', '2021-22'])
    expect(yearRange([])).toEqual([])
    expect(isFinancialYear('1999-00')).toBe(true)
    expect(isFinancialYear('2018-20')).toBe(false)
  })
})

describe('validation', () => {
  it('reports unreadable files without throwing', () => {
    for (const input of ['{ not json', '[]', '{"filings": 3}']) {
      expect(parseDataset(input).issues[0]?.code).toBe('invalid-dataset')
    }
    expect(validateDataset(null).records).toEqual([])
  })

  it('sets aside a record with no id, form or date, and keeps the rest', () => {
    const result = validateDataset(dataset({ form: 'Accounts' }, 7, accounts('2020-21', 1, 1)))
    expect(result.records).toHaveLength(1)
    expect(result.rejected.map((r) => r.row)).toEqual([0, 1])
    expect(result.issues.filter((i) => i.code === 'invalid-record')).toHaveLength(2)
  })

  it('leaves bad or missing values empty, never zero, and says why', () => {
    const result = validateDataset(dataset(accounts('2020-21', '100', null, { unit: 'millions' })))
    const [record] = result.records
    expect([record!.revenue, record!.profit, record!.unit]).toEqual([undefined, undefined, undefined])
    expect(result.issues.map((i) => i.code).sort()).toEqual(['invalid-field', 'invalid-field', 'missing-field'])
  })

  it('reports unknown forms and bad years', () => {
    const result = validateDataset(dataset(filing('Merger', '2020-01-01'), accounts('2020-21', 1, 1, { financial_year: '2020' })))
    expect(result.issues.map((i) => i.code)).toEqual(['unknown-form', 'invalid-field'])
  })

  it('does not change the input', () => {
    const input = dataset(accounts('2020-21', 1, 1), filing('Incorporation', '2020-05-01', { directors: ['A'], capital_inr: 1 }))
    const before = structuredClone(input)
    normalize(validateDataset(input).records)
    expect(input).toEqual(before)
  })
})

describe('normalization', () => {
  it('marks revisions, date formats and unreadable dates', () => {
    const { filings, issues } = normalize(validateDataset(dataset(accounts('2020-21', 1, 1, { note: 'Revised', filed: '29/10/2021' }), accounts('2021-22', 1, 1, { filed: 'later' }))).records)
    expect(filings.map((f) => [f.revised, f.filedOn])).toEqual([[true, '2021-10-29'], [false, null]])
    expect(issues.map((i) => i.code)).toEqual(['date-format', 'unparsed-date'])
  })
})
EOF
cat > tests/unit/rules.test.ts <<'EOF'
import { describe, expect, it } from 'vitest'
import { findScaleOutliers } from '../../src/services/anomalies/scale'
import { latestComparison, profitChange, profitMargin, yearOnYear, type Comparable } from '../../src/services/financial/metrics'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { accounts, dataset, filing } from './builders'

const year = (name: string, revenue: number | null, extra: Partial<Comparable> = {}): Comparable => ({ year: name, status: revenue === null ? 'missing' : 'reported', revenue, profit: 0, partial: false, ...extra })
const codes = (input: unknown) => buildFinancialSummary(input).issues.map((i) => i.code)

describe('margin and profit', () => {
  it('handles zero, negative and missing values', () => {
    expect(profitMargin(200, 50)).toEqual({ ratio: 0.25, reason: null })
    expect(profitMargin(200, -50).ratio).toBe(-0.25)
    expect(profitMargin(200, 0).ratio).toBe(0)
    expect(profitMargin(0, 5).reason).toBe('zero-revenue')
    expect(profitMargin(-10, 5).reason).toBe('negative-revenue')
    expect(profitMargin(null, 5).reason).toBe('missing')
    expect(profitMargin(10, null).reason).toBe('missing')
  })
  it('describes profit changes in words', () => {
    expect([profitChange(-5, 3), profitChange(3, -5), profitChange(3, 5), profitChange(-3, -5), profitChange(4, 4), profitChange(0, 1), profitChange(null, 1), profitChange(1, null)]).toEqual([
      'turned-to-profit', 'turned-to-loss', 'higher', 'lower', 'unchanged', 'turned-to-profit', null, null,
    ])
  })
})

describe('year on year', () => {
  const current = year('2021-22', 150)
  it.each([
    [undefined, current, 'first-year'],
    [year('2020-21', null), current, 'previous-missing'],
    [year('2020-21', 100), year('2021-22', null), 'missing-value'],
    [year('2020-21', null, { status: 'unresolved' }), current, 'previous-unresolved'],
    [year('2020-21', 0), current, 'zero-or-negative-base'],
    [year('2020-21', 100, { status: 'flagged' }), current, 'flagged'],
    [year('2020-21', 100), year('2021-22', 150, { status: 'flagged' }), 'flagged'],
  ])('is unavailable with a reason (%#)', (previous, now, reason) => {
    expect(yearOnYear(previous, now)).toMatchObject({ available: false, reason })
  })
  it('calculates rises, falls and a drop to zero', () => {
    expect(yearOnYear(year('2020-21', 100), current)).toMatchObject({ change: 0.5, from: '2020-21' })
    expect(yearOnYear(year('2020-21', 200), current)).toMatchObject({ change: -0.25 })
    expect(yearOnYear(year('2020-21', 200), year('2021-22', 0))).toMatchObject({ change: -1 })
  })
  it('notes a part-year base', () => {
    expect(yearOnYear(year('2020-21', 100, { partial: true }), current)).toMatchObject({ caveats: ['from-partial-year'] })
  })
})

describe('latest comparison', () => {
  it('reaches back past untrusted years and names them', () => {
    const series = [year('2019-20', 100), year('2020-21', null), year('2021-22', 400)]
    expect(latestComparison(series)).toMatchObject({ from: '2019-20', to: '2021-22', years: 2, change: 3, perYear: 1, skipped: ['2020-21'] })
  })
  it('is null with fewer than two usable years', () => {
    expect(latestComparison([])).toBeNull()
    expect(latestComparison([year('2019-20', 100)])).toBeNull()
    expect(latestComparison([year('2019-20', 0), year('2020-21', 100)])).toBeNull()
  })
})

describe('scale outliers', () => {
  const points = (...revenues: Array<number | null>) => revenues.map((revenue, i) => ({ year: `y${i}`, revenue }))
  it('flags the odd one out, not its neighbours', () => {
    expect(findScaleOutliers(points(100, 2, 150))).toEqual([{ year: 'y1', direction: 'far-below', neighbours: ['y0', 'y2'] }])
    expect(findScaleOutliers(points(100, 2000, 150))[0]).toMatchObject({ year: 'y1', direction: 'far-above' })
  })
  it('checks the last year against the nearest trusted one', () => {
    expect(findScaleOutliers(points(100, 120, 1))).toEqual([{ year: 'y2', direction: 'far-below', neighbours: ['y1'] }])
  })
  it('ignores steady growth, gaps, zeros and tiny series', () => {
    expect(findScaleOutliers(points(1, 5, 25, 125))).toEqual([])
    expect(findScaleOutliers(points(100, null, 0, 120))).toEqual([])
    expect(findScaleOutliers(points(1, 1000))).toEqual([])
  })
})

describe('duplicates and versions', () => {
  it('counts an identical repeat once, even across date formats and units', () => {
    const a = accounts('2020-21', 2, 1, { id: 'D1', unit: 'lakhs', filed: '30/10/2021' })
    const b = { ...a, unit: 'rupees', revenue: 200000, profit: 100000, filed: '2021-10-30' }
    const summary = buildFinancialSummary(dataset(a, b))
    expect(summary.counts).toMatchObject({ records: 2, distinct: 1 })
    expect(summary.repeatOf.get(0)).toBe(1)
    expect(summary.filings).toHaveLength(2)
    expect(summary.years[0]).toMatchObject({ revenue: 200000, history: [] })
  })

  it('keeps both records when one ID says two different things', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1, { id: 'D2' }), accounts('2020-21', 200, 1, { id: 'D2', filed: '2021-12-01' })))
    expect(summary.counts.distinct).toBe(2)
    expect(summary.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['conflicting-id', 'unmarked-multiple-accounts']))
  })

  it('reports the same content under two IDs without removing either', () => {
    expect(codes(dataset(accounts('2020-21', 100, 1), accounts('2020-21', 100, 1)))).toContain('possible-duplicate')
  })

  it('prefers a revised filing even if an unmarked one is later', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1, { note: 'Revised', filed: '2021-10-01' }), accounts('2020-21', 900, 1, { filed: '2021-12-01' })))
    expect(summary.years[0]).toMatchObject({ revenue: 100, revised: true, confidence: 'high' })
    expect(summary.years[0]!.history.map((f) => f.revenueInr)).toEqual([900])
  })

  it('takes the latest of several revisions', () => {
    const revised = (revenue: number, filed: string) => accounts('2020-21', revenue, 1, { note: 'Revised', filed })
    expect(buildFinancialSummary(dataset(revised(2, '2022-01-01'), revised(3, '2022-03-01'), accounts('2020-21', 1, 1))).years[0]!.revenue).toBe(3)
  })

  it('shows no figure when versions cannot be ordered', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1), accounts('2020-21', 200, 1), accounts('2021-22', 300, 1)))
    expect(summary.years[0]).toMatchObject({ status: 'unresolved', revenue: null, confidence: 'low' })
    expect(summary.years[0]!.history).toHaveLength(2)
    expect(summary.years[1]!.growth).toMatchObject({ available: false, reason: 'previous-unresolved' })
    expect(summary.missingYears).toEqual([])
  })
})

describe('missing, zero and negative values', () => {
  it('leaves a gap year empty', () => {
    const summary = buildFinancialSummary(dataset(accounts('2018-19', 100, 1), accounts('2020-21', 200, 1)))
    expect(summary.missingYears).toEqual(['2019-20'])
    expect(summary.years[1]).toMatchObject({ revenue: null, profit: null, loss: false, margin: { ratio: null } })
    expect(summary.years[2]!.growth).toMatchObject({ available: false, reason: 'previous-missing' })
  })

  it('does not treat a missing profit as zero', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, null)))
    expect(summary.years[0]).toMatchObject({ revenue: 100, profit: null, loss: false })
    expect([summary.reportedYears, summary.profitYears, summary.latest]).toEqual([[], [], null])
  })

  it('keeps zeros and negatives as filed and notes them', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 0, -5), accounts('2021-22', -10, 0)))
    expect(summary.years.map((y) => [y.revenue, y.profit, y.loss])).toEqual([[0, -5, true], [-10, 0, false]])
    expect(summary.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['zero-revenue', 'negative-revenue']))
  })

  it('works on an empty list', () => {
    expect(buildFinancialSummary(dataset())).toMatchObject({ years: [], latest: null, comparison: null, issues: [] })
  })
})

describe('event checks', () => {
  const loan = (form: string, filed: string) => filing(form, filed, { lender: 'Bank', amount_inr: 5 })
  it('flags a repayment dated before registration, only then', () => {
    expect(codes(dataset(loan('Loan repaid', '2019-01-01'), loan('Loan registered', '2020-01-01')))).toContain('loan-order')
    expect(codes(dataset(loan('Loan registered', '2019-01-01'), loan('Loan repaid', '2020-01-01')))).not.toContain('loan-order')
    expect(codes(dataset(loan('Loan repaid', '2019-01-01')))).toEqual(['unmatched-repayment'])
  })

  it('replays the board and reports impossible changes', () => {
    const summary = buildFinancialSummary(
      dataset(
        filing('Incorporation', '2016-05-01', { directors: ['A', 'B'], capital_inr: 1 }),
        filing('Director joined', '2018-01-01', { name: 'C' }),
        filing('Director left', '2018-01-01', { name: 'B' }),
        filing('Director left', '2019-01-01', { name: 'Z' }),
      ),
    )
    expect(summary.directors).toEqual(['A', 'C'])
    expect(summary.issues.filter((i) => i.code === 'director-mismatch')).toHaveLength(1)
  })
})
EOF
cat > tests/unit/summary.test.ts <<'EOF'
/* The real file, against figures worked out separately (fixtures/expected.py) and by hand. */
import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import expected from './fixtures/expected.json'

const summary = buildFinancialSummary(raw)
const year = (name: string) => summary.years.find((y) => y.year === name)!

describe('against the independent calculation', () => {
  it.each(expected.years)('$year', (want) => {
    const got = year(want.year)
    expect([got.source?.id ?? null, got.revenue, got.profit]).toEqual([want.filing, want.revenue, want.profit])
    if (want.margin === null) expect(got.margin.ratio).toBeNull()
    else expect(got.margin.ratio).toBeCloseTo(want.margin, 10)
    if (want.growth === null) expect(got.growth.available).toBe(false)
    else expect(got.growth.available && got.growth.change).toBeCloseTo(want.growth, 10)
  })

  it('agrees on the lists and the comparison', () => {
    expect([summary.flaggedYears, summary.missingYears, summary.lossYears, summary.profitYears]).toEqual([expected.flagged, expected.missing, expected.losses, expected.profits])
    expect(summary.comparison).toMatchObject({ from: expected.comparison.from, to: expected.comparison.to, years: 2, skipped: ['2023-24'] })
    expect(summary.comparison!.change).toBeCloseTo(expected.comparison.change, 10)
    expect(summary.comparison!.perYear).toBeCloseTo(expected.comparison.perYear, 10)
  })
})

describe('facts of this file', () => {
  it('counts records and keeps all of them', () => {
    expect(summary.counts).toEqual({ records: 19, uniqueIds: 18, rejected: 0, distinct: 18 })
    expect(summary.filings).toHaveLength(19)
  })

  it('raises exactly these issues', () => {
    expect(summary.issues.map((i) => `${i.code} ${[...new Set(i.filings)].join('+')}`).sort()).toEqual(
      [
        'date-format S1081',
        'loan-order S1190+S1102',
        'missing-annual-return ',
        'missing-year ',
        'mixed-units S1014+S1042+S1081+S1129+S1166+S1171+S1204+S1239+S1266',
        'partial-first-year S1014',
        'repeated-filing S1081',
        'revised-accounts S1166+S1171',
        'scale-outlier S1239',
      ].sort(),
    )
  })

  it('keeps the doubtful year as filed and states no growth around it', () => {
    expect(year('2023-24')).toMatchObject({ status: 'flagged', revenue: 891_000, profit: 77_000, confidence: 'low' })
    for (const name of ['2023-24', '2024-25']) expect(year(name).growth).toMatchObject({ available: false, reason: 'flagged' })
    expect(year('2024-25').profitChange).toBeNull()
  })

  it('selects the revised accounts and keeps the original', () => {
    expect(year('2021-22')).toMatchObject({ revised: true, revenue: 41_290_000 })
    expect(year('2021-22').history.map((f) => [f.id, f.revenueInr, f.profitInr])).toEqual([['S1166', 40_290_000, 3_150_000]])
  })

  it('reads the company facts', () => {
    expect(summary.latest?.year).toBe('2024-25')
    expect(summary.incorporatedOn).toBe('2016-07-11')
    expect(summary.directors).toEqual(['Meera Joshi', 'Farah Khan'])
    expect(summary.shareholders.map((s) => [s.year, s.count])).toEqual([['2016-17', 2], ['2017-18', 2], ['2022-23', 5]])
  })

  it('gives the same answer every time, whatever order the records arrive in', () => {
    const reversed = buildFinancialSummary({ ...raw, filings: [...raw.filings].reverse() })
    const figures = (s: typeof summary) => s.years.map((y) => [y.year, y.status, y.revenue, y.profit, y.source?.id])
    expect(figures(reversed)).toEqual(figures(summary))
    expect(reversed.directors).toEqual(summary.directors)
    expect(buildFinancialSummary(raw)).toEqual(summary)
  })
})
EOF
cat > patch.py <<'EOF'
p = 'tests/unit/view.test.ts'
t = open(p, encoding='utf-8').read()
t = t.replace("import { events,", "import { financialSummary } from '../../src/data/dataset'\nimport { events,", 1)
t += """
/* The page still reads the hand-written view data; this stops it drifting from the engine. */
describe('view data agrees with the engine', () => {
  it('has the same years, figures and statuses', () => {
    const status = (y: (typeof financialSummary.years)[number]) => (y.status === 'flagged' ? 'check' : y.status === 'missing' ? 'missing' : y.revised ? 'revised' : 'asFiled')
    expect(years.map((y) => [y.year, y.filing, y.revenue, y.profit, y.status])).toEqual(
      financialSummary.years.map((y) => [y.year, y.source?.id ?? null, y.revenue, y.profit, status(y)]),
    )
  })
})
"""
open(p, 'w', encoding='utf-8', newline='\n').write(t)
EOF
PYTHONIOENCODING=utf-8 python patch.py && rm patch.py && npm run typecheck && npm run lint && npx vitest run --reporter=dot 2>&1 | tail -40
```

<!-- copy line=732 part=0 field="input-rest" bytes=127 fenced=1 -->
```json
{
 "description": "Fix both faults, write unit tests and the independent expected values, run everything",
 "timeout": 300000
}
```

---

### 280. Tool result

*2026-12-25 15:10:49 IST · saved record 739*

Tool: **Bash** · call `[TOOL CALL 0090]`

<!-- copy line=739 part=0.0 field="result" bytes=533 fenced=1 -->
```text
9 years, flagged ['2023-24'], missing ['2020-21']

> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .


 RUN  v5.1.2 [PROJECT FOLDER]

·····································································································

 Test Files  6 passed (6)
      Tests  101 passed (101)
   Start at  15:10:48
   Duration  984ms (transform 47%, import 34%, tests 12%, worker 7%)
```

---

### 281. Claude

*2026-12-25 15:10:51 IST · saved record 742 · model claude-sonnet-5-6*

<!-- noreasoning line=742 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 282. Claude

*2026-12-25 15:10:51 IST · saved record 743 · model claude-sonnet-5-6*

<!-- copy line=743 part=0 field="text" bytes=147 fenced=0 -->
101 tests pass on the first run, which proves little by itself. I'll break three rules on purpose to confirm the tests notice, then check coverage.

---

### 283. Claude

*2026-12-25 15:10:54 IST · saved record 744 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0091]`

`command`:

<!-- copy line=744 part=0 field="input:command" bytes=903 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && try() { cp "$1" /tmp/keep && sed -i "$2" "$1" && ! cmp -s "$1" /tmp/keep && echo "--- broke: $3: $(npx vitest run 2>&1 | grep -E '^\s+Tests' | tr -s ' ')"; cp /tmp/keep "$1"; }
try src/services/financial/statements.ts 's/const pool = revised.length ? revised : ordered/const pool = ordered/' "revised no longer preferred"
try src/services/financial/metrics.ts "s/return block('flagged', change)/void change/" "growth allowed through a flagged year"
try src/services/normalization/money.ts 's/const rupees = Number(whole + fraction.padEnd(exponent\[unit\], .0.))/const rupees = value * 10 ** exponent[unit]/' "floating point conversion"
echo "--- restored: $(npx vitest run 2>&1 | grep -E '^\s+Tests' | tr -s ' ')"
npm install -D @vitest/coverage-v8 2>&1 | tail -1 && npx vitest run --coverage.enabled --coverage.include='src/services/**' --coverage.reporter=text 2>&1 | tail -30
```

<!-- copy line=744 part=0 field="input-rest" bytes=98 fenced=1 -->
```json
{
 "description": "Test that broken rules are caught, then measure coverage",
 "timeout": 300000
}
```

---

### 284. Tool result

*2026-12-25 15:11:27 IST · saved record 750*

Tool: **Bash** · call `[TOOL CALL 0091]`

<!-- copy line=750 part=0.0 field="result" bytes=1967 fenced=1 -->
```text
--- broke: revised no longer preferred:  Tests 1 failed | 100 passed (101)
--- broke: growth allowed through a flagged year:  Tests 5 failed | 96 passed (101)
--- broke: floating point conversion:  Tests 12 failed | 89 passed (101)
--- restored:  Tests 101 passed (101)
found 0 vulnerabilities


 Test Files  6 passed (6)
      Tests  101 passed (101)
   Start at  15:11:26
   Duration  1.37s (transform 51%, import 23%, worker 18%, tests 8%)

[34m % [39m[2mCoverage report from [22m[33mv8[39m
----------------|---------|----------|---------|---------|-------------------
File            | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------------|---------|----------|---------|---------|-------------------
All files       |   99.15 |    93.29 |   99.04 |    99.6 |                   
 anomalies      |   98.27 |    78.84 |   94.73 |     100 |                   
  events.ts     |   97.22 |    69.44 |   92.85 |     100 | 4,30,35,38        
 financial      |     100 |    96.89 |     100 |     100 |                   
  duplicates.ts |     100 |    83.33 |     100 |     100 | 6,31              
  statements.ts |     100 |       92 |     100 |     100 | 12                
  years.ts      |     100 |    98.14 |     100 |     100 | 49                
 normalization  |   98.36 |    95.91 |     100 |   97.82 |                   
  normalize.ts  |   96.15 |     90.9 |     100 |   95.23 | 22                
 validation     |   98.18 |    94.11 |     100 |     100 |                   
  validate.ts   |   98.18 |    94.11 |     100 |     100 | 48-49,64          
----------------|---------|----------|---------|---------|-------------------

=============================== Coverage summary ===============================
Statements   : 99.15% ( 350/353 )
Branches     : 93.29% ( 292/313 )
Functions    : 99.04% ( 104/105 )
Lines        : 99.6% ( 250/251 )
================================================================================
```

---

### 285. Claude

*2026-12-25 15:11:30 IST · saved record 753 · model claude-sonnet-5-6*

<!-- noreasoning line=753 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 286. Claude

*2026-12-25 15:11:30 IST · saved record 754 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=754 part=0 field="thinking" bytes=186 fenced=1 -->
```text
All three planted breaks were caught, with 99% line and 93% branch coverage. Next I'll add a test for the one untested path, then write the rules document and rerun the browser checks.


```

---

### 287. Claude

*2026-12-25 15:11:33 IST · saved record 755 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0092]`

`command`:

<!-- copy line=755 part=0 field="input:command" bytes=1264 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > patch.py <<'EOF'
p = 'tests/unit/parsing.test.ts'
t = open(p, encoding='utf-8').read()
old = "  it('marks revisions, date formats and unreadable dates'"
assert t.count(old) == 1
t = t.replace(old, """  it('reports a value that is not a whole number of rupees instead of rounding it', () => {
    const { filings, issues } = normalize(validateDataset(dataset(accounts('2020-21', 10.5, 1))).records)
    expect([filings[0]!.revenueInr, filings[0]!.profitInr]).toEqual([null, 1])
    expect(issues.map((i) => i.code)).toEqual(['invalid-field'])
  })

""" + old)
open(p, 'w', encoding='utf-8', newline='\n').write(t)
p = 'docs/DATA_ISSUES.md'
t = open(p, encoding='utf-8').read()
old = "## What to verify at source"
assert t.count(old) == 1
t = t.replace(old, """**Engine codes** (`src/services`): DQ-01 `repeated-filing`, DQ-02 `date-format`, DQ-03 `mixed-units`, DQ-04 `missing-year`, DQ-05 `revised-accounts`, DQ-06 `scale-outlier`, DQ-07 `loan-order`, DQ-08 `missing-annual-return`, DQ-11 `partial-first-year`. DQ-09, DQ-10, DQ-12 and DQ-13 are notes for readers of this register and are not detected by code.

""" + old)
open(p, 'w', encoding='utf-8', newline='\n').write(t)
EOF
PYTHONIOENCODING=utf-8 python patch.py && rm patch.py
```

<!-- copy line=755 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "description": "Add the test and map issue codes in the register"
}
```

---

### 288. Claude

*2026-12-25 15:11:45 IST · saved record 756 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0093]`

`content`:

<!-- copy line=756 part=0 field="input:content" bytes=5500 fenced=1 -->
```text
# Calculation rules

The engine is `buildFinancialSummary(input)` in [summary.ts](../src/services/financial/summary.ts). It is a pure function: same input, same output, no clock, no network, input unchanged.

## Pipeline

| Step | Module | Does |
|---|---|---|
| Parse and validate | `services/validation/validate.ts` | Reads the file, checks each record |
| Normalise | `services/normalization/` | Integer rupees, ISO dates, "revised" mark |
| Repeats | `services/financial/duplicates.ts` | Groups identical filings |
| Choose accounts | `services/financial/statements.ts` | One set per year, history kept |
| Year series | `services/financial/years.ts` | Gaps, margin, growth, limitations |
| Metrics | `services/financial/metrics.ts` | Margin, growth, comparisons |
| Checks | `services/anomalies/` | Scale, loans, board |

## 1. Validation
- A record needs a text `id`, `form` and `filed`. Without them it is set aside in `rejected` with a reason.
- A missing or wrong-typed field is left empty and reported. Text such as `"100"` is **not** turned into a number.
- An unknown form is kept and reported. An unreadable file yields an empty result with `invalid-dataset`.

## 2. Money
- Stored as integer rupees. Lakhs move the decimal point 5 places, crores 7. No floating-point multiplication.
- A value that is not a whole number of rupees, or too large to hold exactly, becomes `null` and is reported. Never rounded.

## 3. Dates
- `YYYY-MM-DD` and `DD/MM/YYYY` (day first). Impossible dates and other formats become `null` and are reported.
- Financial year April to March (assumed; the data does not say).

## 4. Repeats
| Case | Rule |
|---|---|
| Same ID, same content after normalisation | Counted once. The standard-date row represents it. All rows kept |
| Same ID, different content | All kept, `conflicting-id` |
| Different IDs, same content | All kept, `possible-duplicate` |

## 5. Original and revised accounts
1. A filing whose note says "Revised" beats one that does not, whatever the dates.
2. Among equals, the later filing date wins.
3. If the leading versions cannot be ordered (same or unreadable date) and differ, **none** is chosen and the year is `unresolved`.
4. Several versions with no "Revised" mark: the latest is used with low confidence and reported.
5. Every other version stays in the year's `history`.

## 6. Missing, zero, negative
| Value | Meaning | Effect |
|---|---|---|
| Missing (`null`) | Unknown | No margin, growth or loss flag. Never zero |
| Zero revenue | A real value | No margin; no growth from it; reported |
| Zero profit | Break-even | Margin 0; not a loss |
| Negative profit | Loss | `loss: true`; margin negative |
| Negative revenue | Suspect | Kept as filed; no margin or growth; reported |

## 7. Years
The series runs from the first to the last year that has accounts. A year inside it without accounts is `missing`. Nothing is interpolated.

## 8. Profit margin
`profit ÷ revenue`, only when both exist and revenue is above zero. Otherwise `null` with a reason.

## 9. Revenue growth (year on year)
`(this − previous) ÷ previous`, only against the financial year immediately before. Unavailable, with the reason, when:

`first-year` · `missing-value` · `previous-missing` · `previous-unresolved` · `zero-or-negative-base` · `flagged` (either year is doubtful; the as-filed change is returned separately so it can be explained, not headlined).

Growth from a probably short first year carries the caveat `from-partial-year`.

## 10. Longer comparison
The latest trusted year against the nearest earlier trusted year. It states the number of years, the total change, the compound yearly rate and the years it skipped.

## 11. Profit change
Words, not percentages: turned to profit, turned to loss, higher, lower, unchanged. Not stated if either year is not `reported`.

## 12. Unusual changes
A year is `flagged` when its revenue is at least **10 times** smaller or larger than both neighbouring reported years. The first and last years are compared with the nearest unflagged neighbour. Zero and negative revenue are left out.

The factor of 10 is a judgement. It catches unit-sized errors (lakh and crore differ by 100) without flagging fast growth (the largest real jump here is 5.2 times). It would not catch a smaller error, and it could flag a real collapse; that is why the figure is shown as filed and never corrected.

## 13. Events
- Loan: a repayment dated before every registration with the same lender and amount is reported. No loan ID exists to pair them properly.
- Board: incorporation list, then departures and appointments in date order. An impossible change is reported.
- Annual returns: years without one are listed, noting the data may be a selection.

## 14. Confidence
| Level | Used for |
|---|---|
| confirmed | Visible in the data; a known absence |
| high | A single set of accounts, or a marked revision |
| medium | An inference a person should check |
| low | Flagged, unresolved or unmarked competing accounts |

## Tests
`npm test`. Real-file results are compared with [expected.py](../tests/unit/fixtures/expected.py), a separate Decimal calculation. Rules the real file does not exercise use small invented filings in [builders.ts](../tests/unit/builders.ts), which never reach the page.

## Limits
- The "Revised" mark is the only revision signal.
- The page does not yet read the engine. `src/data/view.ts` is still hand-written; a test keeps its figures and statuses equal to the engine's.

```

<!-- copy line=756 part=0 field="input-rest" bytes=64 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\docs\\CALCULATION_RULES.md"
}
```

---

### 289. Claude

*2026-12-25 15:11:49 IST · saved record 757 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0094]`

`command`:

<!-- copy line=757 part=0 field="input:command" bytes=1827 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > patch.py <<'EOF'
def sub(path, old, new):
    t = open(path, encoding='utf-8').read()
    assert t.count(old) == 1, (path, old)
    open(path, 'w', encoding='utf-8', newline='\n').write(t.replace(old, new))
p = 'PROJECT_PROGRESS.md'
sub(p, "| 6 | High-fidelity UI | Delivered; awaiting approval |\n| 7-15 | Titles not yet provided | Not started |", """| 6 | High-fidelity UI | Approved (next phase issued) |
| 7 | Financial processing engine | Delivered; awaiting approval |
| 8-15 | Titles not yet provided | Not started |

## Phase 7 output

- src/services/{validation,normalization,financial,anomalies}, src/data/models.ts, src/data/dataset.ts
- tests/unit/ (existing tests moved here), fixtures/expected.py and expected.json
- docs/CALCULATION_RULES.md
- src/data/filings.ts now uses the engine's date and money functions
- Judgement to review: a year is flagged at 10 times or more from both neighbours
- Next: point the page at the engine and delete src/data/view.ts""")
t = open(p, encoding='utf-8').read().rstrip() + "\n\nPhase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.\n"
open(p, 'w', encoding='utf-8', newline='\n').write(t)
EOF
PYTHONIOENCODING=utf-8 python patch.py && rm patch.py && npm run typecheck && npm run lint && npx vitest run 2>&1 | grep -E 'Test Files|Tests ' && npm run build 2>&1 | grep -E 'error|built' && PYTHONIOENCODING=utf-8 python scripts/audit/verify.py && { npx vite preview --port 4173 --strictPort > /tmp/preview.log 2>&1 & pid=$!; sleep 3; node scripts/qa/check-story.mjs | grep -E 'FAIL|passed|problem'; node scripts/qa/check-preview.mjs | grep -E 'FAIL|passed|problem'; kill $pid; }
```

<!-- copy line=757 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "description": "Record progress and run every check",
 "timeout": 400000
}
```

---

### 290. Tool result

*2026-12-25 15:11:50 IST · saved record 764*

Tool: **Bash** · call `[TOOL CALL 0092]`

<!-- copy line=764 part=0.0 field="result" bytes=31 fenced=1 -->
```text
(Bash completed with no output)
```

---

### 291. Tool result

*2026-12-25 15:11:50 IST · saved record 766*

Tool: **Write** · call `[TOOL CALL 0093]`

<!-- copy line=766 part=0.0 field="result" bytes=140 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\docs\CALCULATION_RULES.md (file state is current in your context — no need to Read it back)
```

---

### 292. Tool result

*2026-12-25 15:13:52 IST · saved record 768*

Tool: **Bash** · call `[TOOL CALL 0094]`

<!-- copy line=768 part=0.0 field="result" bytes=240 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .

 Test Files  6 passed (6)
      Tests  102 passed (102)
[32m✓ built in 2.29s[39m
74/74 checks passed
all checks passed
all checks passed
```

---

### 293. Claude

*2026-12-25 15:13:54 IST · saved record 774 · model claude-sonnet-5-6*

<!-- noreasoning line=774 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 294. Claude

*2026-12-25 15:13:54 IST · saved record 775 · model claude-sonnet-5-6*

Tool call: **PowerShell** · call `[TOOL CALL 0095]`

`command`:

<!-- copy line=775 part=0 field="input:command" bytes=230 fenced=1 -->
```text
Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { $p = Get-CimInstance Win32_Process -Filter "ProcessId=$($_.OwningProcess)"; "{0} {1}" -f $p.ProcessId, $p.CommandLine }; 'checked'
```

<!-- copy line=775 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "description": "Check whether the test server is still running"
}
```

---

### 295. Tool result

*2026-12-25 15:13:58 IST · saved record 781*

Tool: **PowerShell** · call `[TOOL CALL 0095]`

<!-- copy line=781 part=0.0 field="result" bytes=113 fenced=1 -->
```text
14972 "node"   "[PROJECT FOLDER]\node_modules\.bin\\..\vite\bin\vite.js" preview --port 4173 --strictPort
checked
```

---

### 296. Claude

*2026-12-25 15:14:00 IST · saved record 784 · model claude-sonnet-5-6*

<!-- noreasoning line=784 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 297. Claude

*2026-12-25 15:14:00 IST · saved record 785 · model claude-sonnet-5-6*

<!-- copy line=785 part=0 field="text" bytes=83 fenced=0 -->
The preview server I started for that last check is still running, so I'll stop it.

---

### 298. Claude

*2026-12-25 15:14:01 IST · saved record 786 · model claude-sonnet-5-6*

Tool call: **PowerShell** · call `[TOOL CALL 0096]`

`command`:

<!-- copy line=786 part=0 field="input:command" bytes=204 fenced=1 -->
```text
Stop-Process -Id 14972 -Confirm:$false; Start-Sleep -Milliseconds 500; if (Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue) { 'still listening' } else { 'port 4173 free' }
```

<!-- copy line=786 part=0 field="input-rest" bytes=55 fenced=1 -->
```json
{
 "description": "Stop the preview server I started"
}
```

---

### 299. Tool result

*2026-12-25 15:14:05 IST · saved record 787*

Tool: **PowerShell** · call `[TOOL CALL 0096]`

<!-- copy line=787 part=0.0 field="result" bytes=14 fenced=1 -->
```text
port 4173 free
```

---

### 300. Claude

*2026-12-25 15:14:10 IST · saved record 789 · model claude-sonnet-5-6*

<!-- noreasoning line=789 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 301. Claude

*2026-12-25 15:14:10 IST · saved record 790 · model claude-sonnet-5-6*

<!-- copy line=790 part=0 field="text" bytes=2357 fenced=0 -->
Written for: you, with [CALCULATION_RULES.md](../../docs/CALCULATION_RULES.md) readable by a FileSure reviewer or a CA.

The data engine is built. It takes the raw file and produces the financial summary, with integer rupees throughout and nothing filled in or corrected. **The page doesn't read it yet**: it still uses the hand-typed values, and a test now keeps their figures and statuses matching the engine's.

## Results on the real file
- **Records:** all 19 kept, 18 distinct, none rejected.
- **Latest year:** 2024-25, with revenue up 76.3% on 2022-23 (32.8% a year).
- **Losses:** 2016-17 and 2019-20.
- **Missing and doubtful:** 2020-21 is missing and 2023-24 is flagged.
- **Other issues found:** the loan date order, the duplicate and the revision.

## Rules you should be able to defend
- **Revisions:** a filing marked "Revised" wins. If versions can't be ordered and disagree, the year shows **no figure** instead of a guess.
- **Growth:** no one-year figure into or out of a missing or doubtful year.
- **Unusual values:** a year is flagged when revenue differs **10 times or more** from its neighbours. This threshold is my judgement. It catches a lakh and crore mix-up, but would miss smaller errors and could flag a real collapse.

## Checks
- **Tests:** 102 pass, covering about 99% of service lines and 93% of branches. Figures for the real file are compared with a separate Python calculation.
- **Deliberate breaks:** I broke the revision, growth and money-conversion rules on purpose, and the tests caught all three.
- **Everything else:** type check, lint, build, browser checks and the 74 audit checks pass.

Writing this turned up two faults in my first draft, both fixed: it compared 2024-25 profit with the doubtful year, and it called the loan date order "possible" when it's confirmed and only the cause is unknown.

## Files
- [src/services](../../src/services): validation, unit and date conversion, calculations and anomaly checks.
- [tests/unit](../../tests/unit): the tests and the independent expected values.
- [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md): updated.

## Next
Connect the page to the engine and delete the hand-typed file. After that come testing and deployment. I still haven't seen the take-home brief, and your 72-hour window may be close, so please check it.

I've stopped here for your approval.
