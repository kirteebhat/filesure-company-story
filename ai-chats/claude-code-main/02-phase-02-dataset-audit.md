# Claude Code main conversation: phase 02 dataset audit

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 2. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 88. User

*2026-12-25 13:51:41 IST · saved record 255*

<!-- copy line=255 part=0 field="text" bytes=1636 fenced=1 -->
```text


<pasted_content id="99dc">
# PHASE 02 — COMPLETE DATASET AUDIT

Inspect the entire supplied JSON file, not just the first few records.

Dataset:
https://careers.filesure.in/public/data/filings.json

Download or preserve the original dataset locally.

Analyze all 18 filing records individually.

Identify:
- Every filing type.
- Every financial year.
- Every monetary unit.
- Every revenue and profit figure.
- Every missing field.
- Every duplicate identifier.
- Every revised filing.
- Every inconsistent date format.
- Every chronological inconsistency.
- All director changes.
- Shareholder changes.
- Capital and share allotment events.
- Loan registration and repayment records.

Produce a complete audit report with:
1. Original filing ID.
2. Original filing date.
3. Financial year, where applicable.
4. Raw values and units.
5. Normalized values.
6. Issue identified.
7. Severity and confidence.
8. Proposed treatment.
9. Impact on calculations and storytelling.

Specifically investigate:
- S1081 duplicate records.
- S1166 and S1171 revised accounts.
- The FY 2020–21 reporting gap.
- The very different monetary units across filings.
- The unusually low FY 2023–24 revenue.
- The loan registration and repayment chronology.

Do not assume an anomaly is an error.

Do not automatically remove duplicate records without preserving source provenance.

Do not silently correct any value.

Create:
- docs/DATASET_AUDIT.md
- docs/DATA_DICTIONARY.md
- docs/DATA_ISSUES.md

Include a complete filing inventory and independently verified calculations.

STOP and present the findings for approval.
</pasted_content id="99dc">

```

---

### 89. Claude

*2026-12-25 13:52:04 IST · saved record 258 · model claude-sonnet-5-6*

<!-- noreasoning line=258 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 90. Claude

*2026-12-25 13:52:05 IST · saved record 259 · model claude-sonnet-5-6*

<!-- copy line=259 part=0 field="text" bytes=181 fenced=0 -->
Phase 2 starting. One thing to flag first: you mention 18 records, but my Phase 1 count was 19. I'll save the original file, check the count from the bytes, and profile every field.

---

### 91. Claude

*2026-12-25 13:52:07 IST · saved record 260 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0030]`

`command`:

<!-- copy line=260 part=0 field="input:command" bytes=803 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && mkdir -p data/raw scripts/audit && curl -sSL -m 60 -o data/raw/filings.json -w "%{http_code} %{size_download}\n" https://careers.filesure.in/public/data/filings.json && sha256sum data/raw/filings.json "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/dl/careers.filesure.in_public_data_filings.json" && node -e '
const d=require("./data/raw/filings.json");const F=d.filings;
console.log("top keys",Object.keys(d),"records",F.length,"unique ids",new Set(F.map(f=>f.id)).size);
F.forEach((f,i)=>console.log(i,f.id,f.form,f.filed,JSON.stringify(f.financial_year),Object.keys(f).filter(k=>!["id","form","filed","financial_year"].includes(k)).join(","),Object.entries(f).filter(([k,v])=>v===null||v==="").map(([k])=>"NULL:"+k).join(",")));
'
```

<!-- copy line=260 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "Save the original dataset and inventory every record's fields"
}
```

---

### 92. Tool result

*2026-12-25 13:52:08 IST · saved record 267*

Tool: **Bash** · call `[TOOL CALL 0030]`

<!-- copy line=267 part=0.0 field="result" bytes=1580 fenced=1 -->
```text
200 3164
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/dl/careers.filesure.in_public_data_filings.json
top keys [ 'note', 'company', 'filings' ] records 19 unique ids 18
0 S1001 Incorporation 2016-07-11 null directors,capital_inr NULL:financial_year
1 S1014 Accounts 2017-10-28 "2016-17" unit,revenue,profit 
2 S1015 Annual return 2017-11-26 "2016-17" shareholders 
3 S1042 Accounts 2018-10-30 "2017-18" unit,revenue,profit 
4 S1043 Annual return 2018-11-29 "2017-18" shareholders 
5 S1077 Share allotment 2019-02-15 null shares,raised_inr NULL:financial_year
6 S1081 Accounts 29/10/2019 "2018-19" unit,revenue,profit 
7 S1081 Accounts 2019-10-29 "2018-19" unit,revenue,profit 
8 S1102 Loan registered 2020-01-20 null lender,amount_inr NULL:financial_year
9 S1129 Accounts 2021-01-12 "2019-20" unit,revenue,profit 
10 S1130 Director left 2020-12-02 null name NULL:financial_year
11 S1131 Director joined 2020-12-02 null name NULL:financial_year
12 S1166 Accounts 2022-10-27 "2021-22" unit,revenue,profit 
13 S1171 Accounts 2022-12-15 "2021-22" unit,revenue,profit,note 
14 S1190 Loan repaid 2019-06-30 null lender,amount_inr NULL:financial_year
15 S1204 Accounts 2023-10-29 "2022-23" unit,revenue,profit 
16 S1205 Annual return 2023-11-28 "2022-23" shareholders 
17 S1239 Accounts 2024-10-30 "2023-24" unit,revenue,profit 
18 S1266 Accounts 2025-10-30 "2024-25" unit,revenue,profit
```

---

### 93. Claude

*2026-12-25 13:52:11 IST · saved record 271 · model claude-sonnet-5-6*

<!-- noreasoning line=271 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 94. Claude

*2026-12-25 13:52:11 IST · saved record 272 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=272 part=0 field="thinking" bytes=255 fenced=1 -->
```text
The file has 19 records but only 18 unique IDs, since S1081 appears twice, so your count of 18 holds for unique IDs. I'm auditing all 19 rows next, using a Node script to generate the figures and a separate Python script to recompute them independently.


```

---

### 95. Claude

*2026-12-25 13:52:45 IST · saved record 273 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0031]`

`content`:

<!-- copy line=273 part=0 field="input:content" bytes=13933 fenced=1 -->
```text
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
  ['Registered after the recorded repayment of the same lender and amount (DQ-07)', 'High', 'Confirmed order; cause unknown', 'Show as filed with a "needs checking" mark', 'Cannot say whether this loan is open or repaid'],
  ['Filed later in the year than other accounts (DQ-09)', 'Info', 'Confirmed', 'Use as filed; make no lateness claim', 'Loss year. Next year\'s accounts are absent (DQ-04)'],
  ['None', 'Info', 'Confirmed', 'Timeline event', 'Arvind Rao leaves the board'],
  ['None', 'Info', 'Confirmed', 'Timeline event, same date as S1130', 'Farah Khan joins. Do not state that they replaced Rao'],
  ['Later revised by S1171 (DQ-05)', 'Medium', 'High', 'Keep and show as "original"; exclude from totals and growth', 'Superseded figures'],
  ['Marked `Revised`; does not name the filing it revises (DQ-05)', 'Medium', 'High', 'Use as current for FY2021-22; show the differences', 'FY2021-22 figures come from here'],
  ['Repayment dated before the registration (DQ-07); ID sits among 2022–23 filings (DQ-10)', 'High', 'Confirmed order; cause unknown', 'Keep the filed date; mark "needs checking"', 'Do not sort it into a confident loan story'],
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
  return `| ${fy} | ${r.id} | ${inr(revenue)} | ${inr(profit)} | ${pct(profit, revenue)} | ${growth} | ${fy === FLAGGED ? 'needs checking' : ''} |`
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
| 2019-20 → 2021-22 | ${change(fy20.revenue, fy22.revenue === 0n ? 0n : rev.revenue)} | ${cagr2(fy20.revenue, rev.revenue)} |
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

```

<!-- copy line=273 part=0 field="input-rest" bytes=66 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\scripts\\audit\\generate.mjs"
}
```

---

### 96. Claude

*2026-12-25 13:52:56 IST · saved record 274 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0032]`

`content`:

<!-- copy line=274 part=0 field="input:content" bytes=4550 fenced=1 -->
```text
"""Independent check of docs/DATASET_AUDIT.md. Shares no code with generate.mjs.

Recomputes from data/raw/filings.json with Decimal and datetime, then asserts that the
document states the same figures. Run: python scripts/audit/verify.py
"""
import json
import re
import sys
from collections import Counter
from datetime import date, datetime
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
data = json.loads((ROOT / "data/raw/filings.json").read_text(encoding="utf-8"), parse_float=Decimal)
doc = (ROOT / "docs/DATASET_AUDIT.md").read_text(encoding="utf-8")
F = data["filings"]
UNIT = {"rupees": 1, "lakhs": 10**5, "crores": 10**7}
checks, failures = 0, []


def check(name, condition):
    global checks
    checks += 1
    if not condition:
        failures.append(name)


def indian(n):
    s, sign = str(abs(int(n))), "-" if n < 0 else ""
    head, tail = s[:-3], s[-3:]
    head = re.sub(r"(?<=\d)(?=(\d\d)+$)", ",", head)
    return f"{sign}₹{head + ',' if head else ''}{tail}"


def percent(a, b):
    return f"{(Decimal(a) * 100 / Decimal(b)).quantize(Decimal('0.1'), ROUND_HALF_UP)}%"


def change(a, b):
    return ("+" if b >= a else "") + percent(b - a, a)


def day(s):
    return datetime.strptime(s, "%d/%m/%Y" if "/" in s else "%Y-%m-%d").date()


# Counts
check("19 records", len(F) == 19)
check("18 unique ids", len({f["id"] for f in F}) == 18)
check("only S1081 repeats", [k for k, v in Counter(f["id"] for f in F).items() if v > 1] == ["S1081"])
check("form counts", Counter(f["form"] for f in F) == Counter({"Accounts": 10, "Annual return": 3, "Incorporation": 1, "Share allotment": 1, "Loan registered": 1, "Loan repaid": 1, "Director left": 1, "Director joined": 1}))
check("one slash date", sum("/" in f["filed"] for f in F) == 1)
dupes = [f for f in F if f["id"] == "S1081"]
check("S1081 differs only in date text", {k for k in dupes[0] if dupes[0][k] != dupes[1][k]} == {"filed"} and day(dupes[0]["filed"]) == day(dupes[1]["filed"]))
accounts = [f for f in F if f["form"] == "Accounts"]
check("accounts complete", all(f.get(k) is not None for f in accounts for k in ("unit", "revenue", "profit", "financial_year")))
check("no 2020-21", all(f.get("financial_year") != "2020-21" for f in F))
check("null year only on event forms", {f["form"] for f in F if f["financial_year"] is None}.isdisjoint({"Accounts", "Annual return"}))

# Every account row: money, margin and filing lag as printed in its inventory block
blocks = re.split(r"^### Row ", doc, flags=re.M)[1:]
check("19 inventory blocks", len(blocks) == 19)
for f, block in zip(F, blocks):
    check(f"{f['id']} heading", block.split("\n")[0].endswith(f"{f['id']}, {f['form']}"))
    check(f"{f['id']} date", f"date {day(f['filed']).isoformat()}" in block)
    if f["form"] == "Accounts":
        r, p = (Decimal(str(f[k])) * UNIT[f["unit"]] for k in ("revenue", "profit"))
        lag = (day(f["filed"]) - date(int(f["financial_year"][:4]) + 1, 3, 31)).days
        want = f"revenue {indian(r)}; profit {indian(p)}; margin {percent(p, r)}; filed {lag} days after year end"
        check(f"{f['id']} figures: {want}", want in block)

# Comparisons
money = {f["id"]: tuple(Decimal(str(f[k])) * UNIT[f["unit"]] for k in ("revenue", "profit")) for f in accounts}
rev = {k: v[0] for k, v in money.items()}
for a, b in [("S1014", "S1042"), ("S1042", "S1081"), ("S1081", "S1129"), ("S1129", "S1171"), ("S1171", "S1204"), ("S1204", "S1239"), ("S1239", "S1266"), ("S1204", "S1266"), ("S1166", "S1171")]:
    check(f"change {a}->{b} {change(rev[a], rev[b])}", change(rev[a], rev[b]) in doc)
check("revision profit change", change(money["S1166"][1], money["S1171"][1]) in doc)
check("revision differences", indian(rev["S1171"] - rev["S1166"]) == "₹10,00,000" and indian(money["S1171"][1] - money["S1166"][1]) == "-₹1,70,000")
for a, b in [("S1129", "S1171"), ("S1204", "S1266")]:
    yearly = ((rev[b] / rev[a]).sqrt() - 1) * 100
    check(f"compound {a}->{b}", f"+{yearly.quantize(Decimal('0.1'), ROUND_HALF_UP)}%" in doc)
check("crores hypothesis", indian(rev["S1239"] * 100) in doc and change(rev["S1204"], rev["S1239"] * 100) in doc and change(rev["S1239"] * 100, rev["S1266"]) in doc)
check("loan gap 204 days", (day("2020-01-20") - day("2019-06-30")).days == 204 and "204 days" in doc)
check("price per share", 4500000 / 15000 == 300 and "₹300 per share" in doc)

print(f"{checks - len(failures)}/{checks} checks passed")
for name in failures:
    print("FAIL:", name)
sys.exit(1 if failures else 0)

```

<!-- copy line=274 part=0 field="input-rest" bytes=63 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\scripts\\audit\\verify.py"
}
```

---

### 97. Claude

*2026-12-25 13:52:57 IST · saved record 275 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0033]`

`command`:

<!-- copy line=275 part=0 field="input:command" bytes=152 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && node scripts/audit/generate.mjs && PYTHONIOENCODING=utf-8 python scripts/audit/verify.py; sed -n '12,48p' docs/DATASET_AUDIT.md
```

<!-- copy line=275 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "description": "Generate the audit and run the independent verification"
}
```

---

### 98. Tool result

*2026-12-25 13:52:57 IST · saved record 277*

Tool: **Write** · call `[TOOL CALL 0031]`

<!-- copy line=277 part=0.0 field="result" bytes=141 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\scripts\audit\generate.mjs (file state is current in your context — no need to Read it back)
```

---

### 99. Tool result

*2026-12-25 13:52:57 IST · saved record 279*

Tool: **Write** · call `[TOOL CALL 0032]`

<!-- copy line=279 part=0.0 field="result" bytes=138 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\scripts\audit\verify.py (file state is current in your context — no need to Read it back)
```

---

### 100. Tool result

*2026-12-25 13:52:58 IST · saved record 286*

Tool: **Bash** · call `[TOOL CALL 0033]`

<!-- copy line=286 part=0.0 field="result" bytes=2183 fenced=1 -->
```text
wrote docs/DATASET_AUDIT.md (19 records)
74/74 checks passed
## Coverage

- Filing types: Incorporation (1), Accounts (10), Annual return (3), Share allotment (1), Loan registered (1), Director left (1), Director joined (1), Loan repaid (1)
- Financial years named: 2016-17, 2017-18, 2018-19, 2019-20, 2021-22, 2022-23, 2023-24, 2024-25
- Units on account records: rupees (1), lakhs (8), crores (1)
- Date formats: ISO `YYYY-MM-DD` (18), `DD/MM/YYYY` (1)
- Duplicate IDs: S1081. Revised filings: S1171.
- Missing values: no account record lacks revenue, profit or unit. `financial_year` is `null` on the six event forms, which is expected. Accounts for 2020-21 are absent altogether.

## Revenue and profit by year (current figures)

| Year | Filing | Revenue | Profit | Margin | Revenue change on year before | Flag |
|---|---|---|---|---|---|---|
| 2016-17 | S1014 | ₹18,40,000 | -₹3,10,000 | -16.8% | first year |  |
| 2017-18 | S1042 | ₹96,40,000 | ₹4,10,000 | 4.3% | +423.9% (from a probable part year) |  |
| 2018-19 | S1081 | ₹2,14,70,000 | ₹18,20,000 | 8.5% | +122.7% |  |
| 2019-20 | S1129 | ₹1,98,30,000 | -₹22,60,000 | -11.4% | -7.6% |  |
| 2020-21 | no accounts | | | | | |
| 2021-22 | S1171 | ₹4,12,90,000 | ₹29,80,000 | 7.2% | none: 2020-21 missing |  |
| 2022-23 | S1204 | ₹6,38,00,000 | ₹54,00,000 | 8.5% | +54.5% |  |
| 2023-24 | S1239 | ₹8,91,000 | ₹77,000 | 8.6% | withheld (as filed: -98.6%) | needs checking |
| 2024-25 | S1266 | ₹11,24,60,000 | ₹1,02,30,000 | 9.1% | withheld (as filed: +12521.8%) |  |

Longer comparisons, where a single-year change is unavailable:

| From → to | Revenue change | Per year (compound) |
|---|---|---|
| 2019-20 → 2021-22 | +108.2% | +44.3% |
| 2022-23 → 2024-25 | +76.3% | +32.8% |

## Investigations

### S1081: repeated record
Rows 7 and 8 match in ID, form, year, unit, revenue and profit. Only the date is written differently (`29/10/2019`, `2019-10-29`), and both mean 29 October 2019. The evidence does not show why it appears twice (re-submission or export fault). Treatment: one logical filing with two source rows, both viewable.

### S1166 and S1171: revised accounts for 2021-22
```

---

### 101. Claude

*2026-12-25 13:53:02 IST · saved record 289 · model claude-sonnet-5-6*

<!-- noreasoning line=289 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 102. Claude

*2026-12-25 13:53:02 IST · saved record 290 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=290 part=0 field="thinking" bytes=205 fenced=1 -->
```text
All 74 checks pass; next I'll tidy a clumsy generator line, confirm the verifier catches a wrong figure, then write the dictionary and issue register and correct an overstated FY2023-24 claim in Phase 1.


```

---

### 103. Claude

*2026-12-25 13:53:03 IST · saved record 291 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0034]`

`command`:

<!-- copy line=291 part=0 field="input:command" bytes=561 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -i 's/change(fy20.revenue, fy22.revenue === 0n ? 0n : rev.revenue)/change(fy20.revenue, rev.revenue)/' scripts/audit/generate.mjs && node scripts/audit/generate.mjs && cp docs/DATASET_AUDIT.md docs/.audit.bak && sed -i 's/revenue ₹6,38,00,000; profit/revenue ₹6,39,00,000; profit/' docs/DATASET_AUDIT.md; echo "--- deliberately corrupted copy:"; PYTHONIOENCODING=utf-8 python scripts/audit/verify.py | head -5; mv docs/.audit.bak docs/DATASET_AUDIT.md; echo "--- restored:"; PYTHONIOENCODING=utf-8 python scripts/audit/verify.py
```

<!-- copy line=291 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Test that the verifier catches a wrong figure, then restore"
}
```

---

### 104. Claude

*2026-12-25 13:53:10 IST · saved record 292 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0035]`

`content`:

<!-- copy line=292 part=0 field="input:content" bytes=2897 fenced=1 -->
```text
# Data dictionary

Source: `data/raw/filings.json` (never edited).

## Top level

| Field | Type | Meaning |
|---|---|---|
| `note` | string | "This company and every figure are made up." Must be shown on the page |
| `company` | string | Company name |
| `filings` | array (19) | Filing records, roughly but not strictly in date order |

## Fields on every record

| Field | Type | Meaning | Notes |
|---|---|---|---|
| `id` | string | Filing reference | **Not unique** (S1081 twice). Use the array position as the row key |
| `form` | string | Filing type | 8 values, below |
| `filed` | string | Date filed | ISO, except one `DD/MM/YYYY`. Not the date the event happened |
| `financial_year` | string or null | `"2016-17"` style | Null on event forms. April to March is assumed (Indian convention), not stated in the data |

## Fields by form

| Form (count) | Field | Type | Unit | Meaning and limits |
|---|---|---|---|---|
| Incorporation (1) | `directors` | string[] | | Directors at incorporation |
| | `capital_inr` | number | rupees | "Capital". Authorised or paid-up is not stated |
| Accounts (10) | `unit` | `rupees` \| `lakhs` \| `crores` | | Applies to `revenue` and `profit` of that record only |
| | `revenue` | number | `unit` | Basis (operations or total) not stated |
| | `profit` | number | `unit` | Negative means loss. Before or after tax not stated |
| | `note` | string, only on S1171 | | `"Revised"` |
| Annual return (3) | `shareholders` | number | count | As at that year's return |
| Share allotment (1) | `shares` | number | count | Shares allotted |
| | `raised_inr` | number | rupees | Money raised. May include premium; not the same as capital |
| Loan registered (1), Loan repaid (1) | `lender` | string | | |
| | `amount_inr` | number | rupees | No loan identifier links the two |
| Director left (1), Director joined (1) | `name` | string | | |

## Units

| Unit | Rupees |
|---|---|
| rupees | 1 |
| lakhs | 1,00,000 |
| crores | 1,00,00,000 (100 lakhs) |

## Proposed derived fields (for Phase 3 approval)

| Field | Type | Rule |
|---|---|---|
| `sourceIndex` | integer | Position in `filings`; the unique key |
| `filedOn` | ISO date | Parsed from `filed`; unparseable raises an issue |
| `revenueInr`, `profitInr` | integer rupees | `value × unit`, without floating-point error |
| `margin` | ratio | `profit / revenue`; absent if revenue is zero or missing |
| `status` | `current` \| `superseded` \| `repeat` | S1171 current, S1166 superseded; the second S1081 row current, the first a repeat |
| `issues` | DQ code[] | See [DATA_ISSUES.md](DATA_ISSUES.md) |
| year `availability` | `reported` \| `missing` | A missing year carries no numbers, not zeros |

## Not in the dataset

CIN, registered address, company status, industry, balance sheet, cash flow, tax, share face value, ownership percentages, loan terms or identifiers, event effective dates.

```

<!-- copy line=292 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\docs\\DATA_DICTIONARY.md"
}
```

---

### 105. Claude

*2026-12-25 13:53:20 IST · saved record 293 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0036]`

`content`:

<!-- copy line=293 part=0 field="input:content" bytes=3970 fenced=1 -->
```text
# Data issue register

**Class:** *Confirmed* = visible in the data itself. *Possible* = looks wrong but needs a human to check the original filing. *Gap* = something is absent. *Note* = context that limits interpretation.
**Severity:** how much a reader would be misled if it were ignored.

| Code | Issue | Records | Class | Severity | Confidence | Treatment | Show on page |
|---|---|---|---|---|---|---|---|
| DQ-01 | Same filing ID twice, identical content | S1081 ×2 | Confirmed | Medium | Confirmed it repeats; cause unknown | Count once, keep both rows | Yes, quietly |
| DQ-02 | Date written `29/10/2019` | S1081 | Confirmed | Low | Confirmed | Parse as day/month/year (29 cannot be a month) | Source view only |
| DQ-03 | Three units: rupees, lakhs, crores | S1014, S1042–S1266 | Confirmed | High if ignored | Confirmed | Convert per record; show original | Source view and a short note |
| DQ-04 | No accounts for 2020-21 | none | Gap | High | Confirmed absent from dataset | Show a labelled gap; no one-year growth across it | Yes |
| DQ-05 | 2021-22 accounts revised | S1166, S1171 | Confirmed | Medium | High that S1171 revises S1166 (same form and year, marked Revised, filed later) | Use S1171; show both and the differences | Yes |
| DQ-06 | 2023-24 figures far below neighbouring years | S1239 | Possible | High | Medium that the unit is wrong | Keep as filed, flag, withhold growth into and out of the year | Yes, prominently |
| DQ-07 | Loan repaid before it was registered | S1190, S1102 | Confirmed (order); cause Possible | High | Order confirmed; cause unknown | Keep dates; say outcome cannot be determined | Yes |
| DQ-08 | Annual returns for only 2016-17, 2017-18, 2022-23 | S1015, S1043, S1205 | Gap | Low | Absent from this dataset, which may be a selection | Show shareholders only for those years | Brief mention |
| DQ-09 | 2019-20 accounts filed 287 days after year end; most others 210–214 | S1129 (S1171, the revision, 259) | Note | Info | Confirmed timing | No claim of lateness | No |
| DQ-10 | ID order disagrees with date order | S1190; also S1129 vs S1130–S1131 | Note | Low | ID numbering rules unknown | Supporting hint for DQ-07 only | No |
| DQ-11 | First year probably shorter than 12 months (incorporation filed 11 July 2016) | S1001, S1014 | Note | Medium | Medium | Label growth from 2016-17 | Yes, as a footnote |
| DQ-12 | Profit basis, revenue basis and event dates are not stated | all | Note | Medium | Confirmed absent | Say "Profit", "Filed on" | Wording |
| DQ-13 | Shareholders 2 → 5 and ₹45 lakh raise cannot be connected or reconciled with capital | S1077, S1205 | Note | Low | Confirmed absent | Report separately; no ownership claims | No |

## What to verify at source

1. S1239: the unit and figures in the original 2023-24 accounts.
2. S1190 and S1102: the actual loan and repayment dates, and whether they are the same loan.
3. Whether 2020-21 accounts were filed.
4. Why S1081 appears twice.
5. What S1171 changed and why.

## Story impact

- **Safe to say:** revenue was ₹11.25 crore with ₹1.02 crore profit in 2024-25; losses in 2016-17 and 2019-20; revenue up 76.3% from 2022-23 to 2024-25 (two years).
- **Say with a caveat:** growth from 2016-17 (part year); 2019-20 to 2021-22 (+108.2% over two years, gap between).
- **Do not say:** revenue collapsed in 2023-24; the company has an outstanding or a repaid loan; a filing was late or missed; Farah Khan replaced Arvind Rao; the new shares created the new shareholders.

## Decisions needed

| # | Question | Recommendation |
|---|---|---|
| A | How to draw FY2023-24 | Plot as filed, with a visible "needs checking" marker and its value written; no rescaling |
| B | Offer a "what if it is crores" view? | Not in the main chart; one sentence in the issue's detail |
| C | Show the 2022-23 → 2024-25 comparison that skips the flagged year? | Yes, labelled "over two years" |
| D | Representative row for S1081 | The ISO-dated row |

```

<!-- copy line=293 part=0 field="input-rest" bytes=58 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\docs\\DATA_ISSUES.md"
}
```

---

### 106. Claude

*2026-12-25 13:53:21 IST · saved record 294 · model claude-sonnet-5-6*

Tool call: **Edit** · call `[TOOL CALL 0037]`

`old_string`:

<!-- copy line=294 part=0 field="input:old_string" bytes=144 fenced=1 -->
```text
Reading the figures as crores gives ₹8.91 crore and a margin in line with neighbouring years. A wrong unit label is likely but **not proven**.
```

`new_string`:

<!-- copy line=294 part=0 field="input:new_string" bytes=181 fenced=1 -->
```text
Reading the figures as crores gives ₹8.91 crore, a plausible scale. (The margin is the same in any unit, so it is not evidence.) A wrong unit label is possible but **not proven**.
```

<!-- copy line=294 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "replace_all": false,
 "file_path": "[PROJECT FOLDER]\\docs\\REFERENCE_ANALYSIS.md"
}
```

---

### 107. Claude

*2026-12-25 13:53:23 IST · saved record 295 · model claude-sonnet-5-6*

Tool call: **Edit** · call `[TOOL CALL 0038]`

`old_string`:

<!-- copy line=295 part=0 field="input:old_string" bytes=146 fenced=1 -->
```text
| 1 | Project discovery | Delivered with gaps (brief and main site not read); awaiting approval |
| 2-15 | Titles not yet provided | Not started |
```

`new_string`:

<!-- copy line=295 part=0 field="input:new_string" bytes=504 fenced=1 -->
```text
| 1 | Project discovery | Approved (Phase 2 issued). Gaps remain: brief and main site not read |
| 2 | Dataset audit | Delivered; awaiting approval |
| 3-15 | Titles not yet provided | Not started |

## Phase 2 output

- data/raw/filings.json (original, SHA-256 ba2e47f2…dadff1c)
- docs/DATASET_AUDIT.md (generated), docs/DATA_DICTIONARY.md, docs/DATA_ISSUES.md
- scripts/audit/generate.mjs, scripts/audit/verify.py
- 19 records, 18 unique IDs. Four decisions (A to D) are listed in docs/DATA_ISSUES.md
```

<!-- copy line=295 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "replace_all": false,
 "file_path": "[PROJECT FOLDER]\\PROJECT_PROGRESS.md"
}
```

---

### 108. Claude

*2026-12-25 13:53:24 IST · saved record 296 · model claude-sonnet-5-6*

Tool call: **Edit** · call `[TOOL CALL 0039]`

`old_string`:

<!-- copy line=296 part=0 field="input:old_string" bytes=53 fenced=1 -->
```text
## Testing results

No application code, so no tests.
```

`new_string`:

<!-- copy line=296 part=0 field="input:new_string" bytes=198 fenced=1 -->
```text
## Testing results

Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.

No application code yet.
```

<!-- copy line=296 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "replace_all": false,
 "file_path": "[PROJECT FOLDER]\\PROJECT_PROGRESS.md"
}
```

---

### 109. Tool result

*2026-12-25 13:53:25 IST · saved record 304*

Tool: **Bash** · call `[TOOL CALL 0034]`

<!-- copy line=304 part=0.0 field="result" bytes=345 fenced=1 -->
```text
wrote docs/DATASET_AUDIT.md (19 records)
--- deliberately corrupted copy:
73/74 checks passed
FAIL: S1204 figures: revenue ₹6,38,00,000; profit ₹54,00,000; margin 8.5%; filed 212 days after year end
--- restored:
74/74 checks passed
[This command modified 1 file you've previously read: scripts\audit\generate.mjs. Call Read before editing.]
```

---

### 110. Tool result

*2026-12-25 13:53:26 IST · saved record 306*

Tool: **Write** · call `[TOOL CALL 0035]`

<!-- copy line=306 part=0.0 field="result" bytes=138 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\docs\DATA_DICTIONARY.md (file state is current in your context — no need to Read it back)
```

---

### 111. Tool result

*2026-12-25 13:53:26 IST · saved record 310*

Tool: **Write** · call `[TOOL CALL 0036]`

<!-- copy line=310 part=0.0 field="result" bytes=134 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\docs\DATA_ISSUES.md (file state is current in your context — no need to Read it back)
```

---

### 112. Tool result

*2026-12-25 13:53:26 IST · saved record 311*

Tool: **Edit** · call `[TOOL CALL 0037]`

<!-- copy line=311 part=0.0 field="result" bytes=151 fenced=1 -->
```text
The file [PROJECT FOLDER]\docs\REFERENCE_ANALYSIS.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

---

### 113. Tool result

*2026-12-25 13:53:26 IST · saved record 313*

Tool: **Edit** · call `[TOOL CALL 0038]`

<!-- copy line=313 part=0.0 field="result" bytes=144 fenced=1 -->
```text
The file [PROJECT FOLDER]\PROJECT_PROGRESS.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

---

### 114. Tool result

*2026-12-25 13:53:26 IST · saved record 314*

Tool: **Edit** · call `[TOOL CALL 0039]`

<!-- copy line=314 part=0.0 field="result" bytes=144 fenced=1 -->
```text
The file [PROJECT FOLDER]\PROJECT_PROGRESS.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

---

### 115. Claude

*2026-12-25 13:53:32 IST · saved record 325 · model claude-sonnet-5-6*

<!-- noreasoning line=325 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 116. Claude

*2026-12-25 13:53:34 IST · saved record 326 · model claude-sonnet-5-6*

<!-- copy line=326 part=0 field="text" bytes=2952 fenced=0 -->
Written for: you, with the audit documents readable by a FileSure reviewer.

The audit is complete. The file has **19 records with 18 unique IDs** (S1081 appears twice), and all 19 are audited individually. An independent script passed all 74 checks against the audit, and caught a figure I deliberately corrupted to test it.

## The six items you asked about

| Item | Finding | Proposed treatment |
|---|---|---|
| **S1081 duplicate** | Identical except the date format; both mean 29 Oct 2019 | Count once, keep both rows |
| **S1166 and S1171** | The revision raises revenue by ₹10 lakh and lowers profit by ₹1.7 lakh | Use S1171, show the original |
| **2020-21 gap** | No accounts in the dataset; that doesn't prove none were filed | Show a labelled gap, never zero |
| **Units** | Rupees, lakhs and crores | Convert each record, show the original |
| **2023-24 revenue** | ₹8.91 lakh, between ₹6.38 crore and ₹11.25 crore | Keep as filed, flag it, give no one-year growth into or out of it |
| **Loan** | Repayment dated 204 days *before* registration | Show both dates; don't say whether the loan is open or repaid |

**A correction to Phase 1:** I implied the normal profit margin supported reading 2023-24 as crores. It doesn't, because a margin is the same in any unit. A wrong unit is still possible, but the evidence for it is only the scale of the neighbouring years. I've fixed the wording.

## Headline figures
- **2024-25:** revenue ₹11.25 crore, profit ₹1.02 crore.
- **Losses:** 2016-17 and 2019-20.
- **Growth:** revenue up 76.3% from 2022-23 to 2024-25, a two-year comparison.

## Files
- [DATASET_AUDIT.md](../../docs/DATASET_AUDIT.md): all 19 records with your nine fields, plus the investigations.
- [DATA_ISSUES.md](../../docs/DATA_ISSUES.md): 13 issues with severity, confidence and what the page must not claim.
- [DATA_DICTIONARY.md](../../docs/DATA_DICTIONARY.md): fields, units and proposed derived fields.
- [filings.json](../../data/raw/filings.json): the original, unedited.
- [generate.mjs](../../scripts/audit/generate.mjs) and [verify.py](../../scripts/audit/verify.py): build and check the audit.
- Updated [REFERENCE_ANALYSIS.md](../../docs/REFERENCE_ANALYSIS.md) and [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md).

To reproduce, run `node scripts/audit/generate.mjs`, then `python scripts/audit/verify.py`. The checks cover the figures, not my judgements on severity, so please review those yourself.

## Decisions for you
I recommend all four:
- **A:** plot 2023-24 as filed, with a "needs checking" marker.
- **B:** mention the crores possibility only in the issue's detail, not on the main chart.
- **C:** show the 2022-23 to 2024-25 comparison, labelled "over two years".
- **D:** use the standard-format date row for S1081.

The take-home brief and your deadline are still missing, and either could change these choices. I've stopped here; reply "approved" or with changes, then send Phase 3.
