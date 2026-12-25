// Writes docs/DATASET_AUDIT.md from data/raw/filings.json.
// Figures are computed here with integer (BigInt) arithmetic; the judgements are written by hand below.
// Run: node scripts/audit/generate.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const root = new URL('../../', import.meta.url)
const bytes = readFileSync(new URL('data/raw/filings.json', root))
const data = JSON.parse(bytes)
const records = data.filings

const UNIT = { rupees: 1n, lakhs: 100000n, crores: 10000000n }

/** "96.4" lakhs -> 9640000n, with no floating-point step. */
function toRupees(value, unit) {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(value))
  if (!m || !(unit in UNIT)) throw new Error(`cannot convert ${value} ${unit}`)
  const [, sign, int, frac = ''] = m
  const scaled = BigInt(int + frac) * UNIT[unit]
  const div = 10n ** BigInt(frac.length)
  if (scaled % div !== 0n) throw new Error(`fraction of a rupee: ${value} ${unit}`)
  return (sign ? -1n : 1n) * (scaled / div)
}

function isoDate(s) {
  const slash = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s)
  const iso = slash ? `${slash[3]}-${slash[2]}-${slash[1]}` : s
  if (new Date(`${iso}T00:00:00Z`).toISOString().slice(0, 10) !== iso) throw new Error(`bad date ${s}`)
  return iso
}

const inr = (n) => `${n < 0n ? '-' : ''}₹${new Intl.NumberFormat('en-IN').format(n < 0n ? -n : n)}`
const pct = (part, whole) => `${((Number(part) / Number(whole)) * 100).toFixed(1)}%`
const change = (from, to) => `${to >= from ? '+' : ''}${pct(to - from, from)}`
/** Days from 31 March closing the financial year (April–March is an assumption). */
const daysAfterYearEnd = (fy, iso) => (Date.parse(iso) - Date.parse(`${Number(fy.slice(0, 4)) + 1}-03-31`)) / 864e5

// Hand-written judgement per array position. [issues, severity, confidence, treatment, impact]
const NOTES = [
  ['First financial year starts at incorporation, so FY2016-17 is probably a part year (DQ-11). `financial_year` is null, as expected for this form', 'Medium', 'Medium', 'Use as the start of the story. Capital shown as filed', 'Growth from FY2016-17 is not like-for-like'],
  ['Only account filed in `rupees` (DQ-03)', 'Low', 'Confirmed', 'Convert ×1; show original unit', 'First loss year. Likely part year'],
  ['None', 'Info', 'Confirmed', 'Use as filed', 'Shareholder baseline: 2'],
  ['Unit changes to `lakhs` (DQ-03)', 'High if ignored', 'Confirmed', 'Convert ×1,00,000', 'First profitable year'],
  ['None', 'Info', 'Confirmed', 'Use as filed', 'Shareholders still 2'],
  ['Number of earlier shares and face value not given, so ownership cannot be derived (DQ-13)', 'Low', 'Confirmed', 'Timeline event. Show ₹300 per share as calculated', 'Do not add ₹45 lakh to the ₹1 lakh capital'],
  ['Repeated ID (DQ-01); date written DD/MM/YYYY (DQ-02)', 'Medium', 'Confirmed', 'Keep the record; group it with the other S1081 row and count the year once', 'Counting both would double FY2018-19'],
  ['Repeated ID (DQ-01)', 'Medium', 'Confirmed', 'Use as the representative record (ISO date); link to the other', 'None once grouped'],
  ['Registered after the recorded repayment of the same lender and amount (DQ-07)', 'High', 'Confirmed order; cause unknown', 'Show as filed with a "needs verification" mark', 'Cannot say whether this loan is open or repaid'],
  ['Filed later in the year than other accounts (DQ-09)', 'Info', 'Confirmed', 'Use as filed; make no lateness claim', 'Loss year. Next year\'s accounts are absent (DQ-04)'],
  ['None', 'Info', 'Confirmed', 'Timeline event', 'Arvind Rao leaves the board'],
  ['None', 'Info', 'Confirmed', 'Timeline event, same date as S1130', 'Farah Khan joins. Do not state that they replaced Rao'],
  ['Later revised by S1171 (DQ-05)', 'Medium', 'High', 'Keep and show as "original"; exclude from totals and growth', 'Superseded figures'],
  ['Marked `Revised`; does not name the filing it revises (DQ-05)', 'Medium', 'High', 'Use as current for FY2021-22; show the differences', 'FY2021-22 figures come from here'],
  ['Repayment dated before the registration (DQ-07); ID sits among 2022–23 filings (DQ-10)', 'High', 'Confirmed order; cause unknown', 'Keep the filed date; mark "needs verification"', 'Do not sort it into a confident loan story'],
  ['Unit changes to `crores` (DQ-03)', 'High if ignored', 'Confirmed', 'Convert ×1,00,00,000', 'Revenue +54.5% on revised FY2021-22'],
  ['Shareholders 5, up from 2; date of change unknown (DQ-13)', 'Low', 'Confirmed', 'Show as a change seen between two annual returns', 'Do not link it to the 2019 allotment'],
  ['Revenue about 1/72 of the year before and 1/126 of the year after (DQ-06)', 'High', 'Medium (possible anomaly)', 'Keep ₹8,91,000 as filed; flag; no percentage growth into or out of it', 'Would read as a 98.6% collapse if unflagged'],
  ['Unit is `lakhs` with a four-digit value; consistent in scale with S1204', 'Info', 'Confirmed', 'Convert ×1,00,000', 'Latest year; headline figures'],
]
if (NOTES.length !== records.length) throw new Error('every record needs a note')

const KNOWN = ['id', 'form', 'filed', 'financial_year']
const inventory = records.map((r, i) => {
  const [issue, severity, confidence, treatment, impact] = NOTES[i]
  const raw = Object.entries(r).filter(([k]) => !KNOWN.includes(k)).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(', ')
  const norm = [`date ${isoDate(r.filed)}`]
  if (r.form === 'Accounts') {
    const revenue = toRupees(r.revenue, r.unit)
    const profit = toRupees(r.profit, r.unit)
    norm.push(`revenue ${inr(revenue)}`, `profit ${inr(profit)}`, `margin ${pct(profit, revenue)}`,
      `filed ${daysAfterYearEnd(r.financial_year, isoDate(r.filed))} days after year end`)
  }
  if (r.capital_inr !== undefined) norm.push(`capital ${inr(BigInt(r.capital_inr))}`)
  if (r.raised_inr !== undefined) norm.push(`raised ${inr(BigInt(r.raised_inr))}`, `${inr(BigInt(r.raised_inr) / BigInt(r.shares))} per share`)
  if (r.amount_inr !== undefined) norm.push(`amount ${inr(BigInt(r.amount_inr))}`)
  return `### Row ${i + 1}: ${r.id}, ${r.form}

| Field | Value |
|---|---|
| 1. Filing ID | ${r.id} |
| 2. Filing date (as written) | \`${r.filed}\` |
| 3. Financial year | ${r.financial_year ?? 'not applicable (`null`)'} |
| 4. Raw values and units | ${raw} |
| 5. Normalised values | ${norm.join('; ')} |
| 6. Issue identified | ${issue} |
| 7. Severity / confidence | ${severity} / ${confidence} |
| 8. Proposed treatment | ${treatment} |
| 9. Impact on calculations and story | ${impact} |
`
})

// Year series: one current account per year (revised wins, identical repeats count once).
const byYear = new Map()
for (const r of records.filter((r) => r.form === 'Accounts')) {
  const seen = byYear.get(r.financial_year)
  if (!seen || isoDate(r.filed) >= isoDate(seen.filed)) byYear.set(r.financial_year, r)
}
const FLAGGED = '2023-24'
const years = Array.from({ length: 9 }, (_, i) => `${2016 + i}-${String(17 + i).padStart(2, '0')}`)
let prev = null
const series = years.map((fy) => {
  const r = byYear.get(fy)
  if (!r) { prev = null; return `| ${fy} | no accounts | | | | | |` }
  const revenue = toRupees(r.revenue, r.unit)
  const profit = toRupees(r.profit, r.unit)
  let growth = 'first year'
  if (fy === '2021-22') growth = 'none: 2020-21 missing'
  else if (prev && (fy === FLAGGED || prev.fy === FLAGGED)) growth = `withheld (as filed: ${change(prev.revenue, revenue)})`
  else if (prev) growth = change(prev.revenue, revenue) + (prev.fy === '2016-17' ? ' (from a probable part year)' : '')
  prev = { fy, revenue }
  return `| ${fy} | ${r.id} | ${inr(revenue)} | ${inr(profit)} | ${pct(profit, revenue)} | ${growth} | ${fy === FLAGGED ? 'needs verification' : ''} |`
})

const rupees = (id) => {
  const r = records.find((r) => r.id === id)
  return { revenue: toRupees(r.revenue, r.unit), profit: toRupees(r.profit, r.unit) }
}
const [orig, rev, fy20, fy22, fy23, latest] = ['S1166', 'S1171', 'S1129', 'S1204', 'S1239', 'S1266'].map(rupees)
const cagr2 = (from, to) => `+${((Math.sqrt(Number(to) / Number(from)) - 1) * 100).toFixed(1)}%`

const count = (key) => Object.entries(records.reduce((a, r) => ((a[key(r)] = (a[key(r)] ?? 0) + 1), a), {}))
  .map(([k, v]) => `${k} (${v})`).join(', ')

writeFileSync(new URL('docs/DATASET_AUDIT.md', root), `# Dataset audit: Tarangini Packaging Private Limited

Generated by \`scripts/audit/generate.mjs\`; do not edit by hand. Independently checked by \`scripts/audit/verify.py\`.

- Source: https://careers.filesure.in/public/data/filings.json
- Preserved copy: \`data/raw/filings.json\`, ${bytes.length} bytes, SHA-256 \`${createHash('sha256').update(bytes).digest('hex')}\`
- The file's own note: "${data.note}"
- **${records.length} records, ${new Set(records.map((r) => r.id)).size} unique IDs** (S1081 appears twice)

Issue codes (DQ-nn) are explained in [DATA_ISSUES.md](DATA_ISSUES.md).

## Coverage

- Filing types: ${count((r) => r.form)}
- Financial years named: ${[...new Set(records.map((r) => r.financial_year).filter(Boolean))].join(', ')}
- Units on account records: ${count((r) => r.unit ?? 'none').replace(/, none \(\d+\)|none \(\d+\), /, '')}
- Date formats: ISO \`YYYY-MM-DD\` (${records.filter((r) => r.filed.includes('-')).length}), \`DD/MM/YYYY\` (${records.filter((r) => r.filed.includes('/')).length})
- Duplicate IDs: S1081. Revised filings: S1171.
- Missing values: no account record lacks revenue, profit or unit. \`financial_year\` is \`null\` on the six event forms, which is expected. Accounts for 2020-21 are absent altogether.

## Revenue and profit by year (current figures)

| Year | Filing | Revenue | Profit | Margin | Revenue change on year before | Flag |
|---|---|---|---|---|---|---|
${series.join('\n')}

Longer comparisons, where a single-year change is unavailable:

| From → to | Revenue change | Per year (compound) |
|---|---|---|
| 2019-20 → 2021-22 | ${change(fy20.revenue, rev.revenue)} | ${cagr2(fy20.revenue, rev.revenue)} |
| 2022-23 → 2024-25 | ${change(fy22.revenue, latest.revenue)} | ${cagr2(fy22.revenue, latest.revenue)} |

## Investigations

### S1081: repeated record
Rows 7 and 8 match in ID, form, year, unit, revenue and profit. Only the date is written differently (\`29/10/2019\`, \`2019-10-29\`), and both mean 29 October 2019. The evidence does not show why it appears twice (re-submission or export fault). Treatment: one logical filing with two source rows, both viewable.

### S1166 and S1171: revised accounts for 2021-22

| | S1166, filed 2022-10-27 | S1171, filed 2022-12-15, "Revised" | Difference |
|---|---|---|---|
| Revenue | ${inr(orig.revenue)} | ${inr(rev.revenue)} | +${inr(rev.revenue - orig.revenue)} (${change(orig.revenue, rev.revenue)}) |
| Profit | ${inr(orig.profit)} | ${inr(rev.profit)} | ${inr(rev.profit - orig.profit)} (${change(orig.profit, rev.profit)}) |
| Margin | ${pct(orig.profit, orig.revenue)} | ${pct(rev.profit, rev.revenue)} | |

Revenue went up while profit went down, so the revision changed more than one line. The reason is not in the data.

### FY2020-21 gap
No account or annual return names 2020-21. The dataset runs from FY2019-20 (S1129) to FY2021-22 (S1166). The S1129 → S1130/S1131 → S1166 sequence shows other filings in the period, but not why the year is absent. It may be missing from this extract rather than never filed.

### Monetary units
Accounts use rupees (S1014), lakhs, and crores (S1204). Event amounts (\`*_inr\`) are rupees. The unit is a per-record field, so every conversion must read it; there is no file-wide unit.

### FY2023-24 (S1239)

| Reading | Revenue | Profit | From 2022-23 | To 2024-25 |
|---|---|---|---|---|
| As filed (lakhs) | ${inr(fy23.revenue)} | ${inr(fy23.profit)} | ${change(fy22.revenue, fy23.revenue)} | ${change(fy23.revenue, latest.revenue)} |
| Hypothesis: crores | ${inr(fy23.revenue * 100n)} | ${inr(fy23.profit * 100n)} | ${change(fy22.revenue, fy23.revenue * 100n)} | ${change(fy23.revenue * 100n, latest.revenue)} |

- For a unit error: the scale is out by about two orders of magnitude on both sides; the year before was filed in crores.
- Not evidence either way: the ${pct(fy23.profit, fy23.revenue)} margin. A margin is the same in any unit; it only suggests revenue and profit share one scale.
- Against assuming it: nothing in the dataset states the figure is wrong, and a real collapse and recovery cannot be ruled out.

Verdict: possible anomaly, needs the original accounts. The filed value stays.

### Loan chronology

| Event | Filing | Date | Lender | Amount |
|---|---|---|---|---|
| Repaid | S1190 | 2019-06-30 | Sample Bank | ₹1,20,00,000 |
| Registered | S1102 | 2020-01-20 | Sample Bank | ₹1,20,00,000 |

The repayment is dated 204 days before the registration. Possible explanations, none provable here: (a) the repayment year is wrong (S1190's ID falls between filings of December 2022 and October 2023); (b) it repays an earlier loan of the same size whose registration is not in the dataset; (c) the registration was filed long after the loan was taken and repaid. The data gives filing dates only, and no loan identifier to pair the two records.

## Directors, shareholders, capital

| Date filed | Filing | Event |
|---|---|---|
| 2016-07-11 | S1001 | Incorporated. Directors Meera Joshi, Arvind Rao. Capital ₹1,00,000 |
| 2017-11-26 | S1015 | 2 shareholders (FY2016-17) |
| 2018-11-29 | S1043 | 2 shareholders (FY2017-18) |
| 2019-02-15 | S1077 | 15,000 shares allotted, ₹45,00,000 raised |
| 2020-12-02 | S1130 | Arvind Rao left |
| 2020-12-02 | S1131 | Farah Khan joined |
| 2023-11-28 | S1205 | 5 shareholders (FY2022-23) |

On these records the board is Meera Joshi and Farah Khan. "No later change in the dataset" is the accurate wording.

## Filing inventory (all ${records.length} rows, in file order)

${inventory.join('\n')}`)

console.log(`wrote docs/DATASET_AUDIT.md (${records.length} records)`)
