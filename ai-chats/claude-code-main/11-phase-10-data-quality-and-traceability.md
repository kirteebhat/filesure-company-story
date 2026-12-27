# Claude Code main conversation: phase 10 data quality and traceability

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 11. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 615. User

*2026-12-25 17:26:12 IST · saved record 1589*

<!-- copy line=1589 part=0 field="text" bytes=6228 fenced=1 -->
```text


<pasted_content id="99dc">
# Phase 10 — Data Quality, Anomaly Detection & Source Traceability

Phase 9 is approved. Begin Phase 10 now.

## Objective

Build a reliable, transparent data-quality and source-traceability experience for Tarangini Packaging Private Limited.

A visitor should be able to understand:
- What problems exist in the supplied filings.
- Which problems are confirmed and which require verification.
- Why each issue matters.
- How the application handles each issue.
- Which original filing supports every finding and financial figure.

The experience must be understandable to a business owner, not just a developer or accountant.

## 1. Inspect the existing implementation first

Review:

- `data/raw/filings.json`
- `src/data/filings.ts`
- `src/data/models.ts`
- `src/services/validation/`
- `src/services/financial/`
- `src/services/anomalies/`
- `src/services/narrative/issues.ts`
- `src/components/story/Checks.tsx`
- `src/components/story/Filings.tsx`
- `src/components/ui/SourceRef.tsx`
- The existing Phase 8 and Phase 9 implementations.
- Relevant documentation and `PROJECT_PROGRESS.md`.

Understand the existing data-quality and source-reference logic before changing anything.

Do not duplicate existing functionality.

## 2. Data-quality findings

Audit all supplied filings and ensure the interface accurately handles:

- Duplicate filing records.
- Identical versus different records sharing an identifier.
- Original and revised financial statements.
- Missing financial years.
- Mixed reporting units.
- Missing or unreadable dates.
- Missing financial values.
- Chronological inconsistencies in company events.
- Unusual financial changes that require verification.
- Unsupported or malformed source data.

Pay particular attention to the already identified issues:

- Duplicate S1081 records.
- Revised FY 2021–22 filing S1171.
- Missing FY 2020–21.
- The unusually low FY 2023–24 reported figures.
- Loan repayment dated before the corresponding loan registration.
- Missing loan amounts and unreadable dates.

Do not assume these are all the issues. Re-evaluate the complete original dataset.

## 3. Classification and language

Use careful classifications:

**Confirmed data issue**
Only when the supplied records establish the problem.

**Needs verification**
When something appears unusual or inconsistent but the supplied information cannot establish that it is wrong.

**Missing information**
When the source does not provide the required value.

Never describe suspicious financial figures as fraud, falsification or proven non-compliance.

Never silently correct source data.

For every issue, provide:
- A concise title.
- What was found.
- The affected filing or financial year.
- Why it matters.
- How the application handles it.
- The source filing reference.
- Its classification.

Keep facts separate from interpretation.

## 4. Source filing explorer

Improve the filing explorer so users can inspect original records.

Where appropriate, provide:
- Filing identifier.
- Filing type.
- Financial year.
- Filing date.
- Original reported values and units.
- Normalized values where applicable.
- Revision status.
- Duplicate relationship.
- Relevant data-quality findings.

Users must be able to navigate from a financial figure or anomaly to its source filing and back.

Do not fabricate filing details or normalized values.

Do not imply that the application has access to original MCA documents if it only has the supplied JSON records.

## 5. Traceability requirements

Every financial figure, anomaly and material timeline finding must be traceable to its underlying source records.

Ensure:
- Source IDs are accurate.
- Duplicate relationships are correctly explained.
- Revised filings link to the original filing.
- Multiple-source findings link to all relevant records.
- Missing values are represented as unavailable, never as zero.
- Unavailable source information is explicitly disclosed.

Avoid generic source links that do not identify the supporting filing.

## 6. Design and usability

Follow the approved FileSure-inspired design system.

The data-quality section should feel like a natural part of the company story, not a separate technical administration dashboard.

Prioritize:
- Clear hierarchy.
- Plain-language explanations.
- Easy-to-understand status labels.
- Consistent source references.
- Accessible status indicators that do not rely only on colour.
- Readable layouts on mobile and desktop.
- Minimal unnecessary interaction.

Do not introduce decorative charts, excessive badges, arbitrary scores or an unexplained overall data-quality percentage.

Do not invent a reliability score.

## 7. Testing

Add tests for:

- Exact duplicate records.
- Different records sharing an identifier.
- Revised and original filings.
- Missing dates.
- Invalid dates.
- Missing amounts.
- Missing financial years.
- Multiple-source anomalies.
- Source references pointing to nonexistent records.
- Mixed units.
- Unusual financial changes.
- Malformed records.

Verify that findings are classified correctly and that the interface never claims more than the source data establishes.

Run:
- TypeScript typecheck.
- Lint.
- All unit tests.
- Production build.
- Dataset audit verifier.
- Browser checks for the company story, charts, anomalies and filing explorer.

Inspect both desktop and mobile layouts.

## 8. Documentation

Create or update:

- `docs/DATA_QUALITY.md`
- `docs/SOURCE_TRACEABILITY.md`
- `PROJECT_PROGRESS.md`

Document the actual rules and implementation, not aspirational features.

## 9. Completion report

When finished, report:

1. All data-quality findings implemented.
2. Confirmed issues versus findings requiring verification.
3. How each finding is handled.
4. How source traceability works.
5. Any newly discovered dataset issues.
6. Files created or modified.
7. Tests actually run and their results.
8. Browser observations at desktop and mobile sizes.
9. Remaining limitations.
10. Whether Phase 10 is ready for approval.

Include screenshots of the completed experience if possible.

**IMPORTANT: Stop after Phase 10. Do not begin Phase 11 without my review and explicit approval.**
</pasted_content id="99dc">

```

---

### 616. Claude

*2026-12-25 17:26:36 IST · saved record 1593 · model claude-sonnet-5-6*

<!-- noreasoning line=1593 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 617. Claude

*2026-12-25 17:26:36 IST · saved record 1594 · model claude-sonnet-5-6*

<!-- copy line=1594 part=0 field="text" bytes=109 fenced=0 -->
Starting Phase 10 by re-auditing the original data directly, so I'm not just relying on the earlier findings.

---

### 618. Claude

*2026-12-25 17:26:39 IST · saved record 1595 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0195]`

`command`:

<!-- copy line=1595 part=0 field="input:command" bytes=905 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat data/raw/filings.json | tr -d '\n' | sed 's/},/},\n/g'; echo; python - <<'EOF'
import json,datetime as dt
from decimal import Decimal as D
d=json.load(open('data/raw/filings.json',encoding='utf-8'))
def date(s):
    return dt.datetime.strptime(s,'%Y-%m-%d' if '-' in s else '%d/%m/%Y').date()
F=d['filings']
print('top keys',list(d))
print('keys by form',{f['form']:sorted(f) for f in F})
for f in F:
    if f.get('financial_year'):
        end=dt.date(int(f['financial_year'][:4])+1,3,31); lag=(date(f['filed'])-end).days
        print(f['id'],f['form'],f['financial_year'],'lag',lag)
ids=[int(f['id'][1:]) for f in sorted(F,key=lambda f:date(f['filed']))]
print('id order breaks',[(a,b) for a,b in zip(ids,ids[1:]) if b<a])
EOF
grep -n "kind\b\|'loan-order'\|kind:" tests/unit/*.ts | head -30; grep -rn "StatusBadge\|status ===" src --include=*.tsx | grep -v "^src/preview" 
```

<!-- copy line=1595 part=0 field="input-rest" bytes=84 fenced=1 -->
```json
{
 "description": "Read the original records and check dates, fields and ID order"
}
```

---

### 619. Tool result

*2026-12-25 17:26:40 IST · saved record 1596*

Tool: **Bash** · call `[TOOL CALL 0195]`

<!-- copy line=1596 part=0.0 field="result" bytes=6348 fenced=1 -->
```text
{ "note": "This company and every figure are made up.", "company": "Tarangini Packaging Private Limited", "filings": [  {   "id": "S1001",   "form": "Incorporation",   "filed": "2016-07-11",   "financial_year": null,   "directors": [    "Meera Joshi",    "Arvind Rao"   ],   "capital_inr": 100000  },
  {   "id": "S1014",   "form": "Accounts",   "filed": "2017-10-28",   "financial_year": "2016-17",   "unit": "rupees",   "revenue": 1840000,   "profit": -310000  },
  {   "id": "S1015",   "form": "Annual return",   "filed": "2017-11-26",   "financial_year": "2016-17",   "shareholders": 2  },
  {   "id": "S1042",   "form": "Accounts",   "filed": "2018-10-30",   "financial_year": "2017-18",   "unit": "lakhs",   "revenue": 96.4,   "profit": 4.1  },
  {   "id": "S1043",   "form": "Annual return",   "filed": "2018-11-29",   "financial_year": "2017-18",   "shareholders": 2  },
  {   "id": "S1077",   "form": "Share allotment",   "filed": "2019-02-15",   "financial_year": null,   "shares": 15000,   "raised_inr": 4500000  },
  {   "id": "S1081",   "form": "Accounts",   "filed": "29/10/2019",   "financial_year": "2018-19",   "unit": "lakhs",   "revenue": 214.7,   "profit": 18.2  },
  {   "id": "S1081",   "form": "Accounts",   "filed": "2019-10-29",   "financial_year": "2018-19",   "unit": "lakhs",   "revenue": 214.7,   "profit": 18.2  },
  {   "id": "S1102",   "form": "Loan registered",   "filed": "2020-01-20",   "financial_year": null,   "lender": "Sample Bank",   "amount_inr": 12000000  },
  {   "id": "S1129",   "form": "Accounts",   "filed": "2021-01-12",   "financial_year": "2019-20",   "unit": "lakhs",   "revenue": 198.3,   "profit": -22.6  },
  {   "id": "S1130",   "form": "Director left",   "filed": "2020-12-02",   "financial_year": null,   "name": "Arvind Rao"  },
  {   "id": "S1131",   "form": "Director joined",   "filed": "2020-12-02",   "financial_year": null,   "name": "Farah Khan"  },
  {   "id": "S1166",   "form": "Accounts",   "filed": "2022-10-27",   "financial_year": "2021-22",   "unit": "lakhs",   "revenue": 402.9,   "profit": 31.5  },
  {   "id": "S1171",   "form": "Accounts",   "filed": "2022-12-15",   "financial_year": "2021-22",   "unit": "lakhs",   "revenue": 412.9,   "profit": 29.8,   "note": "Revised"  },
  {   "id": "S1190",   "form": "Loan repaid",   "filed": "2019-06-30",   "financial_year": null,   "lender": "Sample Bank",   "amount_inr": 12000000  },
  {   "id": "S1204",   "form": "Accounts",   "filed": "2023-10-29",   "financial_year": "2022-23",   "unit": "crores",   "revenue": 6.38,   "profit": 0.54  },
  {   "id": "S1205",   "form": "Annual return",   "filed": "2023-11-28",   "financial_year": "2022-23",   "shareholders": 5  },
  {   "id": "S1239",   "form": "Accounts",   "filed": "2024-10-30",   "financial_year": "2023-24",   "unit": "lakhs",   "revenue": 8.91,   "profit": 0.77  },
  {   "id": "S1266",   "form": "Accounts",   "filed": "2025-10-30",   "financial_year": "2024-25",   "unit": "lakhs",   "revenue": 1124.6,   "profit": 102.3  } ]}
top keys ['note', 'company', 'filings']
keys by form {'Incorporation': ['capital_inr', 'directors', 'filed', 'financial_year', 'form', 'id'], 'Accounts': ['filed', 'financial_year', 'form', 'id', 'profit', 'revenue', 'unit'], 'Annual return': ['filed', 'financial_year', 'form', 'id', 'shareholders'], 'Share allotment': ['filed', 'financial_year', 'form', 'id', 'raised_inr', 'shares'], 'Loan registered': ['amount_inr', 'filed', 'financial_year', 'form', 'id', 'lender'], 'Director left': ['filed', 'financial_year', 'form', 'id', 'name'], 'Director joined': ['filed', 'financial_year', 'form', 'id', 'name'], 'Loan repaid': ['amount_inr', 'filed', 'financial_year', 'form', 'id', 'lender']}
S1014 Accounts 2016-17 lag 211
S1015 Annual return 2016-17 lag 240
S1042 Accounts 2017-18 lag 213
S1043 Annual return 2017-18 lag 243
S1081 Accounts 2018-19 lag 212
S1081 Accounts 2018-19 lag 212
S1129 Accounts 2019-20 lag 287
S1166 Accounts 2021-22 lag 210
S1171 Accounts 2021-22 lag 259
S1204 Accounts 2022-23 lag 212
S1205 Annual return 2022-23 lag 242
S1239 Accounts 2023-24 lag 213
S1266 Accounts 2024-25 lag 213
id order breaks [(1190, 1081), (1131, 1129)]
tests/unit/narrative.test.ts:24:    expect(events(story).filter((e) => e.date === '2022-03-31').map((e) => e.kind)).toEqual(['results', 'revision'])
tests/unit/narrative.test.ts:25:    expect(events(story).filter((e) => e.date === '2023-03-31').map((e) => e.kind)).toEqual(['results', 'shareholders'])
tests/unit/narrative.test.ts:29:    expect(events(story).filter((e) => e.kind === 'loan').map((e) => [e.date, e.category])).toEqual([
tests/unit/narrative.test.ts:37:    const shape = (s: Story) => s.chapters.map((c) => [c.title, c.events.map((e) => [e.date, e.kind, e.title])])
tests/unit/narrative.test.ts:84:    expect(events(story).filter((e) => e.kind === 'results').map((e) => e.title)).toEqual([
tests/unit/narrative.test.ts:109:    expect(events(story).filter((e) => e.category === 'concern').map((e) => e.kind)).toEqual(['loan', 'loan', 'gap', 'revision', 'results'])
tests/unit/rules.test.ts:147:    expect(codes(dataset(loan('Loan repaid', '2019-01-01'), loan('Loan registered', '2020-01-01')))).toContain('loan-order')
tests/unit/rules.test.ts:148:    expect(codes(dataset(loan('Loan registered', '2019-01-01'), loan('Loan repaid', '2020-01-01')))).not.toContain('loan-order')
src/components/story/Charts.tsx:19:  lines.push(`Filing ${year.filing}${year.status === 'revised' ? ', revised' : ''}`)
src/components/story/Checks.tsx:4:import { StatusBadge } from '../ui/Badge'
src/components/story/Checks.tsx:25:            <StatusBadge status={issue.status} />
src/components/story/Timeline.tsx:6:import { StatusBadge } from '../ui/Badge'
src/components/story/Timeline.tsx:53:              {event.status && <StatusBadge status={event.status} />}
src/components/story/YearPanel.tsx:4:import { StatusBadge } from '../ui/Badge'
src/components/story/YearPanel.tsx:20:          <StatusBadge status={status} />
src/components/story/YearPicker.tsx:16:              year.status === 'missing' && 'border-dashed',
src/components/story/YearPicker.tsx:21:            {year.status === 'check' && (
src/components/story/YearPicker.tsx:27:            {year.status === 'missing' && (
src/components/ui/Badge.tsx:33:export function StatusBadge({ status }: { status: DataStatus }) {
```

---

### 620. Claude

*2026-12-25 17:27:25 IST · saved record 1604 · model claude-sonnet-5-6*

<!-- noreasoning line=1604 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 621. Claude

*2026-12-25 17:27:25 IST · saved record 1605 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1605 part=0 field="thinking" bytes=252 fenced=1 -->
```text
The re-audit turned up no new dataset problems, so the real gaps are in the page: findings are split into "issues" and "smaller notes", none are marked confirmed, and filings can't be traced back to their usages. I'm writing the findings model first.


```

---

### 622. Claude

*2026-12-25 17:28:30 IST · saved record 1606 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0196]`

`command`:

<!-- copy line=1606 part=0 field="input:command" bytes=35112 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > /tmp/p10.py <<'EOF'
from pathlib import Path
def edit(path, old, new, count=1):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert s.count(old)==count,(path,old,s.count(old)); p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
def write(path,text): Path(path).write_text(text,encoding='utf-8',newline='\n')

t='src/services/narrative/types.ts'
p=Path(t); s=p.read_text(encoding='utf-8')
a=s.index('export type Issue = {'); b=s.index('export type MapState')
s=s[:a]+"""/** confirmed: the records themselves show it. verify: looks unusual, cannot be settled here. missing: not in the data. */
export type Classification = 'confirmed' | 'verify' | 'missing'

export type Finding = {
  id: string
  classification: Classification
  /** Main findings change how the story should be read; the rest are context. */
  main: boolean
  title: string
  /** The filing or financial year concerned. */
  affects: string
  found: string
  matters: string
  handling: string
  /** What would settle it, when something could. */
  confirm: string | null
  /** Filing IDs that support the finding. */
  sources: string[]
  /** Rows of the source file the finding is about, for records without an ID and for the filings list. */
  rows: number[]
  /** A year to show in the charts, when the finding is about one. */
  year: string | null
}

export type FilingDetail = {
  /** Values this page worked out from the record. Empty when it worked out none. */
  converted: Array<{ label: string; value: string }>
  /** Revision and repeat relationships, in words. */
  relations: Array<{ text: string; row: number | null }>
  findings: Array<{ id: string; title: string; classification: Classification }>
  /** Where the page uses this record. */
  usedIn: Array<{ label: string; href: string; year?: string }>
}

"""+s[b:]
p.write_text(s,encoding='utf-8',newline='\n')
edit(t,"export type Chapter = { id: string; title: string; period: string; intro: string; events: StoryEvent[] }","export type Chapter = { id: string; title: string; period: string; intro: string; sources: string[]; events: StoryEvent[] }")
edit(t,"  opening: string[]\n  chapters: Chapter[]\n  issues: Issue[]\n  notes: Note[]\n","  opening: string[]\n  openingSources: string[]\n  chapters: Chapter[]\n  findings: Finding[]\n  filingDetails: Map<number, FilingDetail>\n")
edit(t,"  closing: { facts: string[]; reading: string[]; checkFirst: string[] }","  closing: { facts: Array<{ text: string; sources: string[] }>; reading: string[]; checkFirst: string[] }")

write('src/services/narrative/findings.ts',"""/*
 * The engine's issues as findings a person can read. Every issue code has an entry, so a new one
 * cannot be silently dropped. Facts go in `found`; interpretation goes in `matters`.
 */
import type { Issue, IssueCode } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import { toRupees } from '../normalization/money'
import type { Classification, Finding } from './types'
import { date, list, money, percent, plural } from './words'

const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)

/** Field names in the file, in plain words. */
const fieldWords: Record<string, string> = {
  financial_year: 'financial year', capital_inr: 'capital', raised_inr: 'amount raised', amount_inr: 'loan amount',
  revenue: 'revenue', profit: 'profit', unit: 'money unit', shareholders: 'number of shareholders', shares: 'number of shares',
  directors: 'list of directors', name: 'name', lender: 'lender',
}
const plain = (message: string) => Object.entries(fieldWords).reduce((text, [key, word]) => text.replace(new RegExp(`: ${key}\\\\b`), `: ${word}`), message)

type Entry = {
  classification: Classification
  main: boolean
  title: string
  matters: string
  handling: string
  confirm?: string
}

const recordProblem = { matters: 'Anything that depends on this value is missing or incomplete.', handling: 'Keeps the record and leaves the value empty. Nothing is filled in.', confirm: 'Check the original filing.' }

const catalogue: Record<IssueCode, Entry> = {
  'invalid-dataset': { classification: 'confirmed', main: true, title: 'The data file could not be read', matters: 'Nothing can be shown from it.', handling: 'Shows no figures.' },
  'invalid-record': { classification: 'confirmed', main: true, title: 'A record could not be read', matters: 'Whatever it reports is missing from the story.', handling: 'Lists it as written and uses nothing from it.', confirm: 'Check the original filing.' },
  'missing-field': { classification: 'missing', main: true, title: 'A record is missing a value', ...recordProblem },
  'invalid-field': { classification: 'confirmed', main: true, title: 'A record has a value that cannot be used', ...recordProblem },
  'unknown-form': { classification: 'confirmed', main: false, title: 'An unfamiliar type of filing', matters: 'The page does not know how to interpret it.', handling: 'Lists it as written and draws nothing from it.' },
  'unparsed-date': { classification: 'confirmed', main: true, title: 'A filing date cannot be read', matters: 'The filing cannot be placed in time.', handling: 'Shows the date as written and leaves the filing out of the timeline.', confirm: 'Check the filing date in the original record.' },
  'date-format': { classification: 'confirmed', main: false, title: 'One date is written differently', matters: 'Read the wrong way round, a date can move by months.', handling: 'Reads it as day, month, year, and shows it as written beside the record.' },
  'mixed-units': { classification: 'confirmed', main: false, title: 'Accounts use different money units', matters: 'The raw numbers cannot be compared with each other.', handling: 'Converts each to rupees using its own unit and keeps the filed number beside it.' },
  'repeated-filing': { classification: 'confirmed', main: false, title: 'One filing is listed more than once', matters: 'Counting it twice would distort the record.', handling: 'Counts it once and keeps both rows in the list.' },
  'conflicting-id': { classification: 'confirmed', main: true, title: 'Different records share one filing ID', matters: 'The ID alone does not say which record is meant.', handling: 'Keeps every record.', confirm: 'Check the filing reference in the original records.' },
  'possible-duplicate': { classification: 'verify', main: false, title: 'Two IDs have the same content', matters: 'They may be one filing recorded twice.', handling: 'Keeps both.', confirm: 'Check whether these are separate filings.' },
  'revised-accounts': { classification: 'confirmed', main: false, title: 'Accounts were revised', matters: 'The first figures are no longer the ones to quote.', handling: 'Uses the revised accounts and keeps the first version visible.' },
  'unmarked-multiple-accounts': { classification: 'verify', main: true, title: 'Two sets of accounts for one year', matters: 'Neither is marked as revised, so the right one is not certain.', handling: 'Uses the later one and says so.', confirm: 'Check which set replaces the other.' },
  'unresolved-accounts': { classification: 'confirmed', main: true, title: 'Accounts for one year disagree', matters: 'There is no figure to rely on for that year.', handling: 'Shows no figure and keeps every version.', confirm: 'Check which set is current.' },
  'missing-year': { classification: 'missing', main: true, title: 'No accounts', matters: 'Performance in that year is unknown, and growth cannot be worked out across it.', handling: 'Leaves a marked gap. It is never shown as zero.' },
  'scale-outlier': { classification: 'verify', main: true, title: 'Figures far out of line', matters: 'The trend depends heavily on whether this figure is right.', handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.' },
  'negative-revenue': { classification: 'verify', main: true, title: 'Revenue is filed as negative', matters: 'Revenue is not normally below zero.', handling: 'Shows it as filed and works out no margin or growth from it.', confirm: 'Check the original accounts.' },
  'zero-revenue': { classification: 'verify', main: false, title: 'Revenue is filed as zero', matters: 'No margin or growth can be worked out from zero.', handling: 'Shows it as filed.', confirm: 'Check the original accounts.' },
  'partial-first-year': { classification: 'verify', main: false, title: 'The first year was probably short', matters: 'Growth from that year is not like-for-like.', handling: 'Says so wherever growth from that year is shown.', confirm: 'Check the period the first accounts cover.' },
  'loan-order': { classification: 'verify', main: true, title: 'Loan repaid before it was registered', matters: 'It is not possible to say whether the company still owes this money.', handling: 'Shows both dates as filed and draws no conclusion.', confirm: 'Check the loan and repayment dates with the lender or the original filings.' },
  'unmatched-repayment': { classification: 'missing', main: false, title: 'A repayment with no matching loan', matters: 'The data does not show which borrowing was repaid.', handling: 'Shows the repayment on its own.' },
  'director-mismatch': { classification: 'confirmed', main: true, title: 'Director records disagree', matters: 'The list of current directors may be wrong.', handling: 'Keeps every record as filed.', confirm: 'Check the director filings.' },
  'missing-annual-return': { classification: 'missing', main: false, title: 'Few annual returns', matters: 'Shareholder numbers are unknown for the other years. This data may be a selection.', handling: 'Shows shareholders only for the years that have a return.' },
}

export function buildFindings(summary: FinancialSummary): Finding[] {
  const { years, filings } = summary
  const byRow = (row: number) => filings.find((f) => f.row === row)
  const usable = (year: (typeof years)[number]) => year.status === 'reported' && year.revenue !== null

  const describe = (issue: Issue): Finding => {
    const entry = catalogue[issue.code]
    const sources = [...new Set(issue.filings)]
    const finding: Finding = {
      id: `${issue.code}-${issue.rows.join('-') || issue.year || 'all'}`,
      classification: entry.classification,
      main: entry.main,
      title: entry.title,
      affects: issue.year ?? (sources.length ? list(sources) : issue.rows.length ? `Record ${list(issue.rows.map((row) => String(row + 1)))} in the file` : 'The whole file'),
      found: plain(issue.message),
      matters: entry.matters,
      handling: entry.handling,
      confirm: entry.confirm ?? null,
      sources,
      rows: issue.rows,
      year: issue.year ?? null,
    }

    if (issue.code === 'scale-outlier') {
      const index = years.findIndex((y) => y.year === issue.year)
      const year = years[index]!
      const before = years.slice(0, index).findLast(usable)
      const after = years.slice(index + 1).find(usable)
      const around = [before, after].filter((y) => !!y)
      const low = around[0]!.revenue! > year.revenue!
      const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
      // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
      const asCrores = year.source?.unit === 'lakhs' && low ? toRupees(Number(year.source.raw.revenue), 'crores') : null
      const fits = asCrores !== null && around.every((y) => asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3)
      finding.title = `${year.year} figures look far too ${low ? 'small' : 'large'}`
      finding.found = `Revenue is filed as ${money(year.revenue!)}, against ${list(around.map((y) => `${money(y.revenue!)} in ${y.year}`))}.`
      if (fall !== null) finding.matters = `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}. The data cannot show whether that happened or the figure is wrong.`
      finding.confirm = `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`
      finding.sources = [year, ...around].flatMap((y) => (y.source ? [y.source.id] : []))
    } else if (issue.code === 'loan-order') {
      const [repaid, ...registrations] = issue.rows.map((row) => byRow(row)!)
      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
      finding.affects = list(sources)
      finding.found = `The repayment of ${money(repaid!.amountInr!)} is dated ${date(repaid!.filedOn!)}, ${days(repaid!.filedOn!, registered)} days before a loan of the same amount from the same lender is registered on ${date(registered)}. These may be a wrong date or two separate loans.`
    } else if (issue.code === 'missing-year') {
      const index = years.findIndex((y) => y.year === issue.year)
      const around = [years.slice(0, index).findLast((y) => y.source), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
      finding.title = `No accounts for ${issue.year}`
      finding.found = `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`
      finding.confirm = `Check whether ${issue.year} accounts were filed. Their absence here does not prove they were not.`
      finding.sources = around.flatMap((y) => (y.source ? [y.source.id] : []))
    } else if (issue.code === 'revised-accounts') {
      finding.title = `${issue.year} accounts were revised`
    } else if (issue.code === 'missing-annual-return') {
      const held = summary.shareholders.map((s) => s.year)
      finding.affects = plural(summary.annualReturnGaps.length, 'year')
      finding.found = `${held.length ? `Annual returns appear for ${list(held)} only.` : 'No annual returns appear.'} None for ${list(summary.annualReturnGaps)}.`
      finding.sources = summary.shareholders.map((s) => s.filing)
    }
    return finding
  }

  const findings = summary.issues.map(describe)

  const accounts = filings.filter((f) => f.form === 'Accounts' && !summary.repeatOf.has(f.row))
  if (accounts.length) {
    findings.push({
      id: 'not-stated',
      classification: 'missing',
      main: false,
      title: 'Some things the filings do not say',
      affects: 'All accounts',
      found: 'The accounts records have no field saying whether profit is before or after tax, what revenue includes, or which months the financial year covers. A filing date is not the date something happened.',
      matters: 'Profit and revenue may not match figures defined another way.',
      handling: 'Says “Profit” and “Filed on”, and assumes April to March.',
      confirm: 'Check the full accounts.',
      sources: [...new Set(accounts.map((f) => f.id))],
      rows: [],
      year: null,
    })
  }

  // Main findings first; within each, problems with figures before problems with records.
  const rank = (f: Finding) => (f.main ? 0 : 10) + { verify: 0, missing: 1, confirmed: 2 }[f.classification]
  return findings.sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id))
}
""")
Path('src/services/narrative/issues.ts').unlink()

write('src/services/narrative/trace.ts',"""/* For each row of the file: what was worked out from it, what it relates to, and where it is used. */
import type { Filing } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import type { FilingDetail, Finding, StoryEvent } from './types'
import { formatInrExact } from '../../lib/format'
import { date } from './words'

function converted(filing: Filing): FilingDetail['converted'] {
  const rows: FilingDetail['converted'] = []
  if (filing.filedOn) rows.push({ label: 'Filing date read as', value: date(filing.filedOn) })
  if (filing.revenueInr !== null) rows.push({ label: 'Revenue in rupees', value: formatInrExact(filing.revenueInr) })
  if (filing.profitInr !== null) rows.push({ label: 'Profit in rupees', value: formatInrExact(filing.profitInr) })
  return rows
}

export function buildFilingDetails(summary: FinancialSummary, findings: readonly Finding[], events: readonly StoryEvent[]): Map<number, FilingDetail> {
  const details = new Map<number, FilingDetail>(
    summary.filings.map((filing) => [filing.row, { converted: converted(filing), relations: [], findings: [], usedIn: [] }]),
  )
  const relate = (row: number, text: string, other: number | null = null) => details.get(row)?.relations.push({ text, row: other })

  for (const [repeat, kept] of summary.repeatOf) {
    const id = summary.filings.find((f) => f.row === kept)!.id
    relate(repeat, `Repeats another ${id} record. The other one is counted.`, kept)
    relate(kept, `Also listed again as ${id}. Counted once.`, repeat)
  }

  for (const year of summary.years) {
    const used = year.source
    if (used) {
      details.get(used.row)?.usedIn.push({ label: `Revenue and profit for ${year.year}`, href: '#money', year: year.year })
      // The repeat of a used record points to the same figures.
      for (const [repeat, kept] of summary.repeatOf) if (kept === used.row) details.get(repeat)?.usedIn.push({ label: `Revenue and profit for ${year.year}`, href: '#money', year: year.year })
    }
    for (const old of year.history) {
      relate(old.row, used ? `Replaced by ${used.id}. Its figures are not the ones used.` : 'One of several versions. None is used.', used?.row ?? null)
      if (used) relate(used.row, `${used.revised ? 'Revised version. Replaces' : 'Used instead of'} ${old.id}.`, old.row)
    }
  }

  for (const finding of findings) {
    for (const row of finding.rows) details.get(row)?.findings.push({ id: finding.id, title: finding.title, classification: finding.classification })
  }

  for (const event of events) {
    for (const filing of summary.filings.filter((f) => event.sources.includes(f.id))) {
      details.get(filing.row)?.usedIn.push({ label: `Timeline: ${event.title}`, href: `#event-${event.key}` })
    }
  }
  return details
}
""")

st='src/services/narrative/story.ts'
edit(st,"import { buildIssues } from './issues'","import { buildFindings } from './findings'\nimport { buildFilingDetails } from './trace'")
edit(st,"  const { issues, notes } = buildIssues(summary)","  const findings = buildFindings(summary)")
edit(st,"  const toCheck = issues.filter((i) => i.status === 'check')","  const main = findings.filter((f) => f.main)\n  // The missing years are counted separately below.\n  const toCheck = main.filter((f) => f.classification !== 'missing')")
p=Path(st); s=p.read_text(encoding='utf-8')
a=s.index('  const facts: string[] = []'); b=s.index('  const reading: string[] = []')
s=s[:a]+"""  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
  const facts: Array<{ text: string; sources: string[] }> = []
  if (first && latest && first !== latest) {
    facts.push({
      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
      sources: cite(first.year, latest.year),
    })
  }
  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push({ text: `In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`, sources: cite(latest.year) })

"""+s[b:]
s=s.replace("    chapters: buildChapters(summary, events),\n    issues,\n    notes,\n","    openingSources: cite(first?.year, latest?.year),\n    chapters: buildChapters(summary, events),\n    findings,\n    filingDetails: buildFilingDetails(summary, findings, events),\n")
s=s.replace("checkFirst: issues.map((i) => capitalise(i.title))","checkFirst: main.map((f) => capitalise(f.title))")
s=s.replace("if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs checking')","if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs verification')")
s=s.replace("'Date needs checking'","'Date needs verification'")
p.write_text(s,encoding='utf-8',newline='\n')

c='src/services/narrative/chapters.ts'
edit(c,"return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, events: inside }]","const sources = [...new Set([from, to].flatMap((y) => (y?.source ? [y.source.id] : [])))]\n    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, sources, events: inside }]")

# One classification: the order of the loan dates is a fact, whether anything is wrong is not established.
a_='src/services/anomalies/events.ts'
edit(a_,"code: 'loan-order', kind: 'confirmed'","code: 'loan-order', kind: 'possible'")

# ---- components
b_='src/components/ui/Badge.tsx'
edit(b_,"  confirmed: { tone: 'error', icon: TriangleAlert, label: 'Confirmed inconsistency' },","  confirmed: { tone: 'neutral', icon: FileCheck, label: 'Confirmed in the records' },")
edit(b_,"label: 'Needs checking'","label: 'Needs verification'")
edit(b_,"label: 'Not in the data'","label: 'Missing information'")
edit(b_,"TriangleAlert, type LucideIcon","type LucideIcon")
edit(b_,"import { CircleCheck, CircleDashed, CircleHelp, FilePenLine, ","import { CircleCheck, CircleDashed, CircleHelp, FileCheck, FilePenLine, ")

write('src/components/story/Checks.tsx',"""import { ChevronDown } from 'lucide-react'
import { story } from '../../data/story'
import type { Classification, Finding } from '../../services/narrative/types'
import { KeepYears } from '../ui/KeepYears'
import { StatusBadge } from '../ui/Badge'
import { SourceList } from '../ui/SourceRef'
import { RecordMap } from './RecordMap'
import { Section } from './Section'

const groups: Array<{ key: Classification; status: 'check' | 'missing' | 'confirmed'; meaning: string }> = [
  { key: 'verify', status: 'check', meaning: 'Something looks unusual or does not fit. The data cannot show that it is wrong.' },
  { key: 'missing', status: 'missing', meaning: 'The data does not include it. That does not prove it was never filed.' },
  { key: 'confirmed', status: 'confirmed', meaning: 'The records themselves show this.' },
]

function Item({ finding }: { finding: Finding }) {
  const parts = [
    ['What was found', finding.found],
    ['Why it matters', finding.matters],
    ['What this page does', finding.handling],
    ...(finding.confirm ? [['What would settle it', finding.confirm]] : []),
  ] as Array<[string, string]>
  return (
    <li id={`finding-${finding.id}`} className="scroll-mt-4 border-b border-line">
      <details className="group">
        <summary className="flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1">
            <span className="block font-medium text-ink">
              <KeepYears text={finding.title} />
            </span>
            <span className="t-caption block">
              Affects <KeepYears text={finding.affects} />
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
        </summary>
        <div className="max-w-(--width-reading) space-y-3 pb-4">
          <dl className="space-y-3">
            {parts.map(([term, text]) => (
              <div key={term}>
                <dt className="t-small font-semibold text-ink">{term}</dt>
                <dd className="t-small">
                  <KeepYears text={text} />
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="t-small mb-2 font-semibold text-ink">Source records</p>
            {finding.sources.length > 0 ? (
              <SourceList ids={finding.sources} />
            ) : (
              <p className="t-small">
                No filing ID to cite.{' '}
                {finding.rows.map((row) => (
                  <a key={row} href={`#row-${row}`} className="hit-area mr-2 font-medium">
                    Record {row + 1} in the list
                  </a>
                ))}
              </p>
            )}
          </div>
          {finding.year && (
            <p>
              <a href="#money" data-year={finding.year} className="hit-area t-small font-medium">
                See {finding.year} in the charts
              </a>
            </p>
          )}
        </div>
      </details>
    </li>
  )
}

export function Checks() {
  return (
    <Section id="checks" title="Check before relying on this" tinted intro="What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in.">
      <RecordMap />
      {groups.map(({ key, status, meaning }) => {
        const findings = story.findings.filter((f) => f.classification === key)
        if (!findings.length) return null
        return (
          <div key={key} className="mt-10">
            <h3>
              <StatusBadge status={status} />
            </h3>
            <p className="t-small mt-2">{meaning}</p>
            <ul className="mt-3 border-t border-line">
              {findings.map((finding) => (
                <Item key={finding.id} finding={finding} />
              ))}
            </ul>
          </div>
        )
      })}
      <p className="t-caption mt-6 max-w-(--width-reading)">
        This page has only the supplied data file. It does not have the original documents filed with the Ministry of Corporate Affairs, so it cannot check any value against them.
      </p>
    </Section>
  )
}
""")

write('src/components/story/FilingDetail.tsx',"""import { inRupees, type FilingRow } from '../../data/filings'
import { story } from '../../data/story'
import type { Classification } from '../../services/narrative/types'
import { KeepYears } from '../ui/KeepYears'
import { RawFields } from '../ui/RawFields'

const words: Record<Classification, string> = { confirmed: 'Confirmed in the records', verify: 'Needs verification', missing: 'Missing information' }

const Heading = ({ children }: { children: string }) => <p className="t-small mt-4 font-semibold text-ink">{children}</p>

/* Everything known about one row of the file: the record itself, then what this page made of it. */
export function FilingDetail({ row }: { row: FilingRow }) {
  const detail = story.filingDetails.get(row.index)
  return (
    <div className="rounded-field bg-surface p-3">
      <p className="t-small font-semibold text-ink">As filed</p>
      <RawFields record={row.raw} />

      {detail ? (
        <>
          {detail.converted.length > 0 && (
            <>
              <Heading>Read by this page</Heading>
              <dl className="t-small mt-1">
                {detail.converted.map((item) => (
                  <div key={item.label} className="flex flex-wrap gap-x-2">
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="t-num text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {detail.relations.length > 0 && (
            <>
              <Heading>Related records</Heading>
              <ul className="t-small mt-1 space-y-1">
                {detail.relations.map((relation) => (
                  <li key={relation.text}>
                    {relation.text}{' '}
                    {relation.row !== null && (
                      <a href={`#row-${relation.row}`} className="hit-area font-medium">
                        Show record {relation.row + 1}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          <Heading>Findings about this record</Heading>
          {detail.findings.length > 0 ? (
            <ul className="t-small mt-1 space-y-1">
              {detail.findings.map((finding) => (
                <li key={finding.id}>
                  <a href={`#finding-${finding.id}`} className="hit-area font-medium">
                    <KeepYears text={finding.title} />
                  </a>{' '}
                  <span className="text-muted">{words[finding.classification]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-small mt-1">None recorded for this row.</p>
          )}
          {detail.usedIn.length > 0 && (
            <>
              <Heading>Used on this page</Heading>
              <ul className="t-small mt-1 space-y-1">
                {detail.usedIn.map((use) => (
                  <li key={use.href + use.label}>
                    <a href={use.href} data-year={use.year} className="hit-area font-medium">
                      <KeepYears text={use.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ) : (
        <p className="t-small mt-3">This record could not be read, so nothing on the page is drawn from it.{inRupees(row) && ` As filed: ${inRupees(row)}.`}</p>
      )}
    </div>
  )
}
""")

f='src/components/story/Filings.tsx'
edit(f,"import { filingRows, inRupees } from '../../data/filings'","import { filingRows } from '../../data/filings'")
edit(f,"import { RawFields } from '../ui/RawFields'\n","")
edit(f,"import { Section } from './Section'","import { FilingDetail } from './FilingDetail'\nimport { Section } from './Section'")
p=Path(f); s=p.read_text(encoding='utf-8')
a=s.index('                <div className="rounded-field bg-surface p-3">'); b=s.index('              </div>\n            </li>')
s=s[:a]+'                {expanded && <FilingDetail row={row} />}\n'+s[b:]
p.write_text(s,encoding='utf-8',newline='\n')
edit(f,"  // A link to #filing-ID, from anywhere on the page or from the address bar, opens that record.","  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.")
edit(f,"const matches = filingRows.filter((row) => `#filing-${row.id}` === hash)","const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)")
edit(f,"""closest?.('a[href^="#filing-"]')""","""closest?.('a[href^="#filing-"], a[href^="#row-"]')""")
edit(f,'intro="Every record in the source file, newest first, including the repeated and replaced ones."','intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents."')

write('src/lib/useArrivals.ts',"""import { useEffect } from 'react'

/*
 * Makes in-page links arrive somewhere useful: the target's folded content is opened and focused,
 * and a link carrying data-year first selects that year in the charts.
 */
export function useArrivals(selectYear: (year: string) => void) {
  useEffect(() => {
    const reveal = (hash: string) => {
      const target = /^#(finding|event)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
      const details = target?.querySelector('details') ?? target?.closest('details')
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
""")
ap='src/App.tsx'
edit(ap,"import { useEffect, useState } from 'react'","import { useCallback, useEffect, useState } from 'react'")
edit(ap,"import { story } from './data/story'","import { story } from './data/story'\nimport { useArrivals } from './lib/useArrivals'")
edit(ap,"""  const selectYear = (next: string) => {
    setYear(next)
    const url = new URL(window.location.href)
    url.searchParams.set('year', next)
    window.history.replaceState(null, '', url)
  }
""","""  const selectYear = useCallback((next: string) => {
    setYear(next)
    const url = new URL(window.location.href)
    url.searchParams.set('year', next)
    window.history.replaceState(null, '', url)
  }, [])
  useArrivals(selectYear)
""")

tl='src/components/story/Timeline.tsx'
edit(tl,"    <li id={anchor} className=","    <li id={anchor} data-event={event.key} className=")
edit(tl,'      <details className="group min-w-0 flex-1">','      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">')
edit(tl,"concern: { word: 'Check this',","concern: { word: 'About the records',")
edit(tl,"""        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
      </p>""","""        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
      </p>
      <div className="mt-2">
        <SourceList ids={chapter.sources} showDate={false} />
      </div>""")
edit(tl,"""          </p>
        ))}
      </div>
      <p className="t-small mt-4 text-muted">""","""          </p>
        ))}
        <SourceList ids={story.openingSources} showDate={false} />
      </div>
      <p className="t-small mt-4 text-muted">""")
# event-* targets are the details themselves
ua='src/lib/useArrivals.ts'
edit(ua,"const details = target?.querySelector('details') ?? target?.closest('details')","const details = target instanceof HTMLDetailsElement ? target : target?.querySelector('details')")

cl='src/components/story/Closing.tsx'
edit(cl,"import { Section } from './Section'","import { SourceList } from '../ui/SourceRef'\nimport { Section } from './Section'")
edit(cl,"      <Points items={facts} />\n","""      <ul className="mt-2 list-disc space-y-3 pl-5 marker:text-muted">
        {facts.map((fact) => (
          <li key={fact.text}>
            <p className="mb-2">
              <KeepYears text={fact.text} />
            </p>
            <SourceList ids={fact.sources} showDate={false} />
          </li>
        ))}
      </ul>
""")

edit('src/components/story/RecordMap.tsx',"word: 'Needs checking'","word: 'Needs verification'")
edit('src/components/story/RecordMap.tsx',"word: 'Not in the data'","word: 'Missing'")
edit('src/components/story/FiguresTable.tsx',"check: 'Needs checking'","check: 'Needs verification'")
edit('src/components/chart/YearBars.tsx',"', needs checking'","', needs verification'")
sr='src/components/ui/SourceRef.tsx'
edit(sr,"<span className=\"t-caption\">Filing {id} not found</span>","<span className=\"t-caption\">Filing {id} is not in the supplied data</span>")
EOF
python /tmp/p10.py && npm run typecheck 2>&1 | tail -20
```

<!-- copy line=1606 part=0 field="input-rest" bytes=107 fenced=1 -->
```json
{
 "description": "Implement the findings model, traceability data and interface changes, then typecheck"
}
```

---

### 623. Tool result

*2026-12-25 17:28:44 IST · saved record 1612*

Tool: **Bash** · call `[TOOL CALL 0196]`

<!-- copy line=1612 part=0.0 field="result" bytes=847 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b

tests/unit/evidence.test.ts(57,18): error TS2339: Property 'issues' does not exist on type 'Story'.
tests/unit/evidence.test.ts(63,50): error TS2339: Property 'issues' does not exist on type 'Story'.
tests/unit/evidence.test.ts(64,50): error TS2339: Property 'issues' does not exist on type 'Story'.
tests/unit/evidence.test.ts(68,36): error TS2339: Property 'issues' does not exist on type 'Story'.
tests/unit/evidence.test.ts(68,48): error TS7006: Parameter 'i' implicitly has an 'any' type.
tests/unit/narrative.test.ts(14,63): error TS2339: Property 'issues' does not exist on type 'Story'.
tests/unit/narrative.test.ts(14,73): error TS2339: Property 'notes' does not exist on type 'Story'.
tests/unit/robustness.test.ts(46,68): error TS2339: Property 'issues' does not exist on type 'Story'.
```

---

### 624. Claude

*2026-12-25 17:28:48 IST · saved record 1615 · model claude-sonnet-5-6*

<!-- noreasoning line=1615 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 625. Claude

*2026-12-25 17:28:48 IST · saved record 1616 · model claude-sonnet-5-6*

<!-- copy line=1616 part=0 field="text" bytes=115 fenced=0 -->
The only type errors are old tests that used the previous field names. Updating them and adding the Phase 10 tests.

---

### 626. Claude

*2026-12-25 17:29:06 IST · saved record 1617 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0197]`

`command`:

<!-- copy line=1617 part=0 field="input:command" bytes=8368 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > /tmp/t10.py <<'EOF'
from pathlib import Path
import re
def sub(path, old, new):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert old in s,(path,old); p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
e='tests/unit/evidence.test.ts'
sub(e,"  const entries = ","  const loanFindings = (s: ReturnType<typeof build>) => s.findings.filter((f) => f.id.startsWith('loan-order')).map((f) => f.title)\n  const entries = ")
sub(e,"expect(story.issues).toEqual([])","expect(loanFindings(story)).toEqual([])")
sub(e,"expect(build(...loans({}, { filed: 'abc' })).issues).toEqual([])","expect(loanFindings(build(...loans({}, { filed: 'abc' })))).toEqual([])")
sub(e,"expect(build(...loans({ filed: 'abc' }, {})).issues).toEqual([])","expect(loanFindings(build(...loans({ filed: 'abc' }, {})))).toEqual([])")
sub(e,"expect(build(...loans({}, {})).issues.map((i) => i.title)).toEqual(","expect(loanFindings(build(...loans({}, {})))).toEqual(")
sub('tests/unit/narrative.test.ts','s.issues, s.notes','s.findings')
sub('tests/unit/robustness.test.ts','story.issues,','story.findings, story.filingDetails,')

Path('tests/unit/quality.test.ts').write_text("""import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { SourceRef } from '../../src/components/ui/SourceRef'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { buildStory } from '../../src/services/narrative/story'
import type { Story } from '../../src/services/narrative/types'
import { accounts, dataset, filing } from './builders'

const build = (input: unknown) => buildStory(buildFinancialSummary(input))
const story = build(raw)
const plain = (text: string) => text.replaceAll('\\u00a0', ' ')
const of = (s: Story, code: string) => s.findings.filter((f) => f.id.startsWith(code))
const one = (s: Story, code: string) => {
  const found = of(s, code)
  expect(found, code).toHaveLength(1)
  return found[0]!
}
const rowOf = (id: string, nth = 0) => raw.filings.map((f, row) => [f.id, row] as const).filter(([other]) => other === id)[nth]![1]

describe('the findings for the real file', () => {
  it('are exactly these, each with one classification', () => {
    expect(story.findings.map((f) => [f.classification, f.id.replace(/-[\\d-]+$/, ''), f.sources.join(' ')])).toEqual([
      ['verify', 'loan-order', 'S1190 S1102'],
      ['verify', 'scale-outlier', 'S1239 S1204 S1266'],
      ['missing', 'missing-year', 'S1129 S1171'],
      ['verify', 'partial-first-year', 'S1014'],
      ['missing', 'missing-annual-return', 'S1015 S1043 S1205'],
      ['missing', 'not-stated', 'S1014 S1042 S1081 S1129 S1166 S1171 S1204 S1239 S1266'],
      ['confirmed', 'date-format', 'S1081'],
      ['confirmed', 'mixed-units', 'S1014 S1042 S1081 S1129 S1166 S1171 S1204 S1239 S1266'],
      ['confirmed', 'repeated-filing', 'S1081'],
      ['confirmed', 'revised-accounts', 'S1166 S1171'],
    ])
  })

  it('cite only records that exist, and give every finding its explanation', () => {
    const ids = new Set(raw.filings.map((f) => f.id))
    for (const f of story.findings) {
      expect(f.sources.filter((id) => !ids.has(id))).toEqual([])
      for (const text of [f.title, f.affects, f.found, f.matters, f.handling]) expect(text.length).toBeGreaterThan(0)
    }
  })

  it('never claims wrongdoing, and states the doubtful things as open', () => {
    const all = JSON.stringify(story.findings)
    expect(all).not.toMatch(/fraud|falsif|non-complian|manipulat|illegal/i)
    expect(plain(one(story, 'loan-order').found)).toContain('may be a wrong date or two separate loans')
    expect(one(story, 'scale-outlier').matters).toContain('cannot show')
    expect(one(story, 'scale-outlier').confirm).toContain('does not prove')
  })
})

describe('getting from a record to what was made of it, and back', () => {
  const detail = (id: string, nth = 0) => story.filingDetails.get(rowOf(id, nth))!

  it('links the revised accounts to the original both ways', () => {
    expect(detail('S1171').relations).toEqual([{ text: 'Revised version. Replaces S1166.', row: rowOf('S1166') }])
    expect(detail('S1166').relations).toEqual([{ text: 'Replaced by S1171. Its figures are not the ones used.', row: rowOf('S1171') }])
    expect(detail('S1166').usedIn.filter((u) => u.href === '#money')).toEqual([])
  })

  it('explains the repeat on both rows', () => {
    const texts = [0, 1].map((nth) => detail('S1081', nth).relations[0]!.text).sort()
    expect(texts).toEqual(['Also listed again as S1081. Counted once.', 'Repeats another S1081 record. The other one is counted.'])
  })

  it('gives converted values only where the record has them', () => {
    expect(detail('S1204').converted.map((c) => c.value)).toEqual(['29 Oct 2023', '₹6,38,00,000', '₹54,00,000'])
    expect(detail('S1102').converted.map((c) => c.label)).toEqual(['Filing date read as'])
  })

  it('points to the charts, the timeline and the findings', () => {
    expect(detail('S1239').usedIn.map((u) => u.year ?? u.href)).toContain('2023-24')
    expect(detail('S1239').usedIn.some((u) => u.href === '#event-results-2023-24')).toBe(true)
    expect(detail('S1190').findings.map((f) => f.classification)).toEqual(['verify'])
  })

  it('cites sources for every money statement in the summary and timeline', () => {
    for (const fact of story.closing.facts) expect(fact.sources.length, fact.text).toBeGreaterThan(0)
    for (const chapter of story.chapters) expect(chapter.sources.length, chapter.title).toBeGreaterThan(0)
    expect(story.openingSources).toEqual(['S1014', 'S1266'])
  })
})

describe('findings from other data', () => {
  it('reports different records under one ID as confirmed', () => {
    const a = accounts('2020-21', 100, 10)
    const s = build(dataset(a, { ...a, revenue: 200 }))
    expect(one(s, 'conflicting-id').classification).toBe('confirmed')
  })

  it('separates a missing date from an unreadable one', () => {
    const s = build(dataset(filing('Director joined', '31/02/2019', { name: 'A' }), { id: 'X', form: 'Director left', name: 'B' }))
    expect(one(s, 'unparsed-date').classification).toBe('confirmed')
    const rejected = one(s, 'invalid-record')
    expect([rejected.sources, rejected.rows]).toEqual([[], [1]])
    expect(rejected.affects).toBe('Record 2 in the file')
  })

  it('calls a missing amount missing, in plain words', () => {
    const s = build(dataset(filing('Loan registered', '2019-01-01', { lender: 'Bank' })))
    expect(one(s, 'missing-field')).toMatchObject({ classification: 'missing', found: expect.stringContaining('loan amount is missing') })
  })

  it('cites the years either side of a gap, and all records in a loan conflict', () => {
    const s = build(dataset(accounts('2019-20', 100, 1), accounts('2021-22', 120, 1)))
    expect(one(s, 'missing-year').sources).toHaveLength(2)
  })

  it('asks for verification of an unusual change without saying it is wrong', () => {
    const s = build(dataset(accounts('2019-20', 1000, 1), accounts('2020-21', 5, 1), accounts('2021-22', 1100, 1)))
    expect(one(s, 'scale-outlier')).toMatchObject({ classification: 'verify', title: '2020-21 figures look far too small' })
  })

  it('reports mixed units only when they are mixed', () => {
    expect(of(build(dataset(accounts('2020-21', 1, 1, { unit: 'lakhs' }), accounts('2021-22', 1, 1, { unit: 'crores' }))), 'mixed-units')).toHaveLength(1)
    expect(of(build(dataset(accounts('2020-21', 1, 1))), 'mixed-units')).toHaveLength(0)
  })

  it('survives records that are not records', () => {
    const s = build(dataset(null, 'junk', 7, []))
    expect(of(s, 'invalid-record')).toHaveLength(4)
    expect(new Set(s.findings.map((f) => f.id)).size).toBe(s.findings.length)
  })
})

describe('a reference to a record that is not there', () => {
  it('says so instead of offering a link', () => {
    const html = renderToStaticMarkup(createElement(SourceRef, { id: 'S9999' }))
    expect(html).toContain('Filing S9999 is not in the supplied data')
    expect(html).not.toContain('<button')
  })
})
""",encoding='utf-8',newline='\n')
EOF
python /tmp/t10.py && npm run typecheck 2>&1 | tail -10; npm run lint 2>&1 | tail -8; npx vitest run 2>&1 | grep -v "^ *$" | tail -50
```

<!-- copy line=1617 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Update old tests, add Phase 10 tests, run typecheck, lint and tests"
}
```

---

### 627. Tool result

*2026-12-25 17:29:38 IST · saved record 1623*

Tool: **Bash** · call `[TOOL CALL 0197]`

<!-- copy line=1623 part=0.0 field="result" bytes=1538 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .

 RUN  v5.1.2 [PROJECT FOLDER]
 ❯ tests/unit/quality.test.ts (16 tests | 1 failed) 119ms
   ❯ the findings for the real file (3)
     × are exactly these, each with one classification 34ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/unit/quality.test.ts > the findings for the real file > are exactly these, each with one classification
AssertionError: expected [ …(10) ] to deeply equal [ …(10) ]
- Expected
+ Received
@@ -19,11 +19,11 @@
      "partial-first-year",
      "S1014",
    ],
    [
      "missing",
-     "missing-annual-return",
+     "missing-annual-return-all",
      "S1015 S1043 S1205",
    ],
    [
      "missing",
      "not-stated",
 ❯ tests/unit/quality.test.ts:24:110
     22| describe('the findings for the real file', () => {
     23|   it('are exactly these, each with one classification', () => {
     24|     expect(story.findings.map((f) => [f.classification, f.id.replace(/…
       |                                                                                                              ^
     25|       ['verify', 'loan-order', 'S1190 S1102'],
     26|       ['verify', 'scale-outlier', 'S1239 S1204 S1266'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 9 passed (10)
      Tests  1 failed | 145 passed (146)
   Start at  17:29:34
   Duration  3.98s (tests 44%, import 27%, transform 27%, worker 2%)
```

---

### 628. CONTEXT RESET

*2026-12-25 17:30:26 IST · saved record 1629*

> Claude Code ran out of context here and condensed the conversation for itself. The original messages before this point are kept in full in this export.

<!-- copy line=1629 part=0 field="system" bytes=24 fenced=1 -->
```json
"Conversation compacted"
```

---

### 629. CONTEXT-RESET SUMMARY (generated automatically, not typed by the user)

*2026-12-25 17:30:26 IST · saved record 1642*

<!-- copy line=1642 part=0 field="text" bytes=23417 fenced=1 -->
```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, Grep, PowerShell, Read, Skill, SubagentHandback, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
1. Primary Request and Intent:

The user (pronouns unstated; use they/them) is building a take-home project for FileSure (AI Builder Internship hiring task) and pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY" at the start. Account email [WORK EMAIL REDACTED] (private; never send to external services). Git identity on the machine is `Kirtee Bhat <[PERSONAL EMAIL REDACTED]>` (user set it themself and amended the first commit).

Standing rules from the master instructions:
- Role: senior product designer, UX architect, frontend engineer, data engineer, accessibility specialist, QA. Product: company financial storytelling page for Tarangini Packaging Private Limited. Dataset https://careers.filesure.in/public/data/filings.json ; brief https://careers.filesure.in/project ; reference https://www.filesure.in/.
- First-time visitor understands history, revenue, profitability, important events and data-quality issues in about one minute; for owners, business professionals, lawyers, CAs without expertise. Production quality, not generic dashboard.
- Brand: inspect real FileSure site, extract/document actual tokens; "Do not invent official brand colours or claim an approximate palette is exact."
- React, TypeScript, Vite; Tailwind, Recharts, Lucide; separated models/validation/normalization/calculations/anomaly detection/narrative/UI/tests. No unnecessary database, auth, external AI API or backend.
- DATA INTEGRITY (verbatim): "Never invent figures, events or filing information. Never treat missing values as zero. Never silently discard original records. Never silently correct suspicious figures. Never calculate growth across incomparable or missing periods without explaining the limitation. Every important financial insight must be traceable to its underlying filing. Distinguish confirmed data inconsistencies from possible anomalies that require human verification."
- AI rule (verbatim): "Use AI as an engineering assistant, not as an authority. Verify every calculation, generated function and visual interaction. Do not claim a test passed unless it was actually executed. Do not fabricate successful deployment, test results or functionality."
- Process: phases approved one at a time; per phase inspect, plan, implement, test, fix, report (changes/why, files, commands with actual results, known issues, open decisions, readiness). "Do not skip phases. Do not silently move into the next phase. Stop after each phase and wait for my approval. Do not replace working functionality without a reason." Maintain PROJECT_PROGRESS.md. "The final product must be something I can explain, defend and modify confidently in a live technical interview."

Global user CLAUDE.md ([PRIVATE LOCAL PATH REDACTED]\.claude\CLAUDE.md): for website/frontend work read [PRIVATE LOCAL PATH REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md (done); use only relevant skills/MCP; never activate paid 21st.dev features without explicit approval.

Commit attribution (system reminder): end commit messages with "Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>" (PRs: "🤖 Generated with [Claude Code](https://claude.com/claude-code)"). Commit or push only when the user asks.

Writing for others: when handing over documents/content for others, start the message with one short line naming the audience ("Written for: ...").

CURRENT TASK (latest user message): PHASE 10 — Data Quality, Anomaly Detection & Source Traceability (full text in section 6). Must STOP after Phase 10; do not begin Phase 11.

Security/privacy constraints stated by the user, verbatim:
- (Git setup) "Do not create a public repository or push anything without my approval." and "Do not delete or overwrite existing files."
- (Commit) "Do not create a remote repository or push anything."
- (Docs commit) "Do not amend the initial commit again." and "Do not push, deploy or start Phase 10."
- (Privacy audit) "Do not delete required AI-chat evidence, rewrite Git history, amend commits or push anything without my approval."

2. Key Technical Concepts:
Vite 8, React 19.3, TypeScript 6 (strict, noUncheckedIndexedAccess), Tailwind 4 (@theme, default palette removed), Recharts 3.11 (lazy-loaded), lucide-react, Fontsource Geist, Vitest 5 + coverage-v8, ESLint 10, playwright-core with installed Edge (channel 'msedge'), @axe-core/playwright. Scripts: npm run dev/build/preview/typecheck/lint/test. Browser checks: build, `npx vite preview --port 4173 --strictPort` (run_in_background), `node scripts/qa/check-story.mjs` and `check-preview.mjs` (preview check can approach 120s; use timeout 300000), then TaskStop the server. Audit: `python scripts/audit/verify.py`.
Engine: integer rupees; revisions beat date; scale outlier ≥10× both neighbours; missing never zero; no growth across gaps/flagged years. Narrative: deterministic templates, no causal claims.

3. Files and Code Sections (workspace [PROJECT FOLDER]):
- Git: branch main, two commits: `96b17fc` (Initial implementation: company intelligence story and financial analysis; amended by the user, originally e63a4af) and `630d3fef160c8058ceb44c491c944897464aa9bf` ("docs: update project progress and assignment compliance"). No remote, nothing pushed. Was clean before Phase 10. .gitattributes keeps data/raw/filings.json byte-exact (`* text=auto eol=lf`, `data/raw/filings.json -text`); SHA-256 ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c. NEVER edit data/raw/filings.json.
- docs/: PRODUCT_REQUIREMENTS.md, REFERENCE_ANALYSIS.md, ACCEPTANCE_CRITERIA.md, DATASET_AUDIT.md (generated), DATA_DICTIONARY.md, DATA_ISSUES.md (DQ-01..13 + engine code mapping; DQ-07 class "Confirmed (order); cause Possible" — NEEDS UPDATE since loan-order now 'possible'/needs verification), DESIGN_SYSTEM.md, UX_ARCHITECTURE.md, USER_JOURNEYS.md, INTERACTION_SPECIFICATION.md, CALCULATION_RULES.md, TECHNICAL_ARCHITECTURE.md, DATA_FLOW.md (mentions buildIssues, story.issues/notes — NEEDS UPDATE), ASSIGNMENT_COMPLIANCE.md (M4 says "Partly ... never 'Confirmed'" — NEEDS UPDATE after Phase 10). PROJECT_PROGRESS.md (cleaned of AI instructions in 630d3fe; keep it free of internal instructions, private tool names, local paths). Do not add private tool details or local paths to committed docs.
- To create for Phase 10: docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md (actual rules/implementation only).

Phase 10 changes APPLIED (by /tmp/p10.py, just run):
- src/services/narrative/types.ts: removed Issue/Note; added `Classification = 'confirmed'|'verify'|'missing'`; `Finding {id, classification, main, title, affects, found, matters, handling, confirm|null, sources[], rows[], year|null}`; `FilingDetail {converted[], relations[{text,row|null}], findings[{id,title,classification}], usedIn[{label,href,year?}]}`; Chapter gained `sources`; Story: `openingSources`, `findings`, `filingDetails: Map<number, FilingDetail>` (replaces issues/notes); `closing.facts: Array<{text, sources}>`.
- NEW src/services/narrative/findings.ts: `catalogue: Record<IssueCode, Entry>` (every engine code classified; loan-order/scale-outlier/partial-first-year = verify; missing-year/missing-field/missing-annual-return/unmatched-repayment = missing; repeated-filing/date-format/mixed-units/revised-accounts/invalid/unparsed/conflicting-id etc. = confirmed; main flag), `buildFindings(summary)` with custom text for scale-outlier, loan-order, missing-year, revised-accounts, missing-annual-return, plus a fixed 'not-stated' finding (missing, minor; sources = distinct accounts IDs, rows []). Field names translated to plain words. Sorted main first then verify, missing, confirmed.
- DELETED src/services/narrative/issues.ts (I had created it earlier).
- NEW src/services/narrative/trace.ts: `buildFilingDetails(summary, findings, events)` (converted values, repeat/revision relations, findings by row, used-in links to `#money` with year and `#event-{key}`).
- story.ts: uses findings; `toCheck = main findings with classification !== 'missing'`; closing facts carry sources via `cite()`; openingSources; checkFirst from main findings; filingNotes 'Needs verification' / 'Date needs verification'.
- chapters.ts: chapter `sources` from from/to years.
- anomalies/events.ts: loan-order kind 'confirmed' → 'possible'.
- ui/Badge.tsx: confirmed = neutral/FileCheck "Confirmed in the records"; check = "Needs verification"; missing = "Missing information"; TriangleAlert import removed.
- story/Checks.tsx rewritten: RecordMap, then three groups (verify, missing, confirmed) each with StatusBadge heading + meaning; each finding a `li id="finding-{id}"` details with What was found / Why it matters / What this page does / What would settle it / Source records (SourceList or `#row-N` links) / "See {year} in the charts" (`data-year`); closing disclosure that the page has only the supplied data file, not original MCA documents. "Smaller notes" bucket removed.
- NEW story/FilingDetail.tsx (As filed RawFields, Read by this page, Related records with `#row-N`, Findings about this record with `#finding-` links, Used on this page links).
- Filings.tsx: renders `{expanded && <FilingDetail row={row} />}` inside `record-{index}` div; handles `#filing-ID` and `#row-N`; new intro about supplied records, not original documents; inRupees/RawFields imports removed.
- NEW src/lib/useArrivals.ts (click/hash handler: opens & focuses `#finding-`/`#event-` details, selects year on `a[data-year]`); App.tsx uses it with `selectYear` wrapped in useCallback.
- Timeline.tsx: li `data-event`, details `id="event-{key}"`, concern category word "Check this" → "About the records", SourceList under each chapter intro and under opening paragraphs.
- Closing.tsx: facts list with SourceList per fact (KeepYears already imported; Points still used for checkFirst).
- RecordMap words 'Needs verification'/'Missing'; FiguresTable 'Needs verification'; YearBars ', needs verification'; SourceRef not-found text "Filing {id} is not in the supplied data".

Existing other files: src/data/{models,dataset,filings (toFilingRows, filingRows, rowsFor, repeatedNote, inRupees),story}.ts; services/{validation,normalization,financial,anomalies}; narrative/{words,years,events,chapters,charts,story}.ts; components/{story,ui,chart}; tests/unit/{format,tokens,parsing,rules,summary,narrative,charts,evidence,robustness}.test.ts, builders.ts (accounts(year,revenue,profit,extra), filing(form,filed,extra), dataset(...)).

4. Errors and fixes:
- Current: `npm run typecheck` after Phase 10 changes fails only in tests (not src): tests/unit/evidence.test.ts lines 57-68 use `story.issues`; narrative.test.ts line 14 uses `s.issues, s.notes`; robustness.test.ts line 46 uses `story.issues`. Must update to `findings` (e.g. evidence R4 tests expect `story.issues` `[]` for unknown amounts and titles `['Loan repaid before it was registered']` — with findings there will also be missing-field/unmatched-repayment/not-stated findings, so filter by id/title for loan-order).
- Likely further test/QA updates needed: narrative tests may use `closing.facts` as strings / story.closing assertions (`checkFirst` length 3 — main findings are 2023-24, loan, gap = 3 expected); summary.test "raises exactly these issues" may check loan-order kind; concern category word; check-story.mjs expects e.g. timeline titles (17 entries), link "See what needs checking" (Opening link text unchanged), radios by /FY24/, `#money [data-panel] h3`, `#money table a[href="#filing-S1129"]`, button name /S1266/ in panel, "Show in all filings"; `#events details` count 17 (check that new SourceList under chapters doesn't add details elements).
- Possible concerns to check: useArrivals `const details = target instanceof HTMLDetailsElement ? target : target?.querySelector('details')`; finding li → querySelector details OK. FilingDetail `usedIn` keys `href+label` could collide; scale-outlier rows contain only current row. `inRupees` import still used in FilingDetail.
- Earlier phases' notable fixes (for reference): YearBars axisWidth computed from data (Recharts "auto" clipped); YearColumns own rects for tap; loan null-date crash fixed; checkLoans never matches unknowns.

5. Problem Solving:
- Access: brief returns HTTP 401 ("Use the link in your email to get back to your application") — not bypassed, never read. www.filesure.in returns 403 Cloudflare — not bypassed, do not request again. careers.filesure.in public job posting read: 72 hours, ~3 hours work, any AI tools, 30-min video call, apply by 10 Jan 2027, eligibility engineering students/recent grads, full time 3+ months, India. Today is 2026-12-25.
- Phase 10 dataset re-audit (read raw file + script): no new dataset problems beyond those known. Filing lags 210-214 days for most accounts (S1129 287, S1171 259, returns ~240); ID order breaks (S1190, S1129) already DQ-10. Say honestly no newly discovered issues.
- Judgement to report: loan repayment-before-registration is classified "Needs verification" (dates order is as filed, but could be two loans), not "Confirmed".
- Privacy audit (previous turn, report delivered, awaiting user decision, NOTHING changed): no secrets; PRODUCT_REQUIREMENTS.md lines 23,26 ("Master instructions"), 25, 79, 82-93 (AI skills/tools section), 102-107 (questions to user); DATA_DICTIONARY.md:47; ACCEPTANCE_CRITERIA.md:3 stale; old PROJECT_PROGRESS in commit 96b17fc history holds AI instructions; orphaned commit e63a4af and blob 91a43dd (local path) exist in .git (travel if folder zipped, not by push). Recommended optional clean single-commit publish via orphan branch + single-branch clone. I asked whether to apply High/Medium/Low corrections and commit; the user did not answer and instead started Phase 10 — do not apply them without approval (may mention as still open).

6. All user messages:
(1) Pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY" (rules above).
(2) PHASE 01 — PROJECT DISCOVERY.
(3) PHASE 02 — COMPLETE DATASET AUDIT ("Do not assume an anomaly is an error. Do not automatically remove duplicate records without preserving source provenance. Do not silently correct any value.").
(4) PHASE 04 — FILESURE DESIGN SYSTEM ("Do not guess official brand colours").
(5) PHASE 05 — STORYTELLING UX ARCHITECTURE.
(6) PHASE 06 — HIGH-FIDELITY UI ("Avoid placeholder controls that appear functional but do nothing"; "Never present mock figures as actual company data").
(7) PHASE 07 — FINANCIAL PROCESSING ENGINE ("Never silently interpolate missing data. Never invent replacement figures.").
(8) PHASE 08 — COMPANY STORY AND TIMELINE.
(9) PHASE 03 — Technical Architecture Audit (Retrospective): document actual architecture (docs/TECHNICAL_ARCHITECTURE.md, DATA_FLOW.md); don't refactor unnecessarily; fix structural issues only after explaining; STOP.
(10) PHASE 09 — Financial Charts and Visual Storytelling (revenue, profit/loss, margin, YoY, interactions, traceability, tests; STOP).
(11) Pre-Phase 10 — Resolve R1, R2, R4; set up Git ("Do not delete or overwrite existing files. Do not create a public repository or push anything without my approval."); regression tests; report; STOP.
(12) "Approved: create the first Git commit locally on `main`." — review staged diff, verify no secrets etc., checksum, message "Initial implementation: company intelligence story and financial analysis", show hash/status, "Do not create a remote repository or push anything."; then review the brief and compare requirements; update PROJECT_PROGRESS.md; STOP before Phase 10.
(13) Review three doc changes for personal info/private tool details/paths/accuracy/consistency; commit "docs: update project progress and assignment compliance"; "Do not amend the initial commit again." "Do not push, deploy or start Phase 10."
(14) "The documentation commit `630d3fe` is approved. Before Phase 10, perform a public-repository privacy audit." (review all tracked files and full history; report files/locations/corrections; explain history rewriting; "Do not delete required AI-chat evidence, rewrite Git history, amend commits or push anything without my approval. STOP after the report.")
(15) Latest: "# Phase 10 — Data Quality, Anomaly Detection & Source Traceability. Phase 9 is approved. Begin Phase 10 now." Objective: a reliable, transparent data-quality and source-traceability experience: visitor understands what problems exist, which are confirmed vs require verification, why each matters, how the app handles each, which original filing supports every finding and financial figure; understandable to a business owner. §1 inspect existing implementation first; don't duplicate functionality. §2 handle: duplicate records; identical vs different records sharing an identifier; original and revised statements; missing financial years; mixed units; missing/unreadable dates; missing financial values; chronological inconsistencies; unusual financial changes needing verification; unsupported/malformed data; pay attention to S1081, S1171, missing FY2020-21, low FY2023-24, loan repayment before registration, missing loan amounts and unreadable dates; re-evaluate complete dataset. §3 classifications: "Confirmed data issue" (only when records establish it), "Needs verification", "Missing information"; never describe suspicious figures as fraud, falsification or proven non-compliance; never silently correct; each issue: concise title, what was found, affected filing/year, why it matters, how handled, source filing reference, classification; keep facts separate from interpretation. §4 filing explorer: identifier, type, year, date, original values and units, normalized values where applicable, revision status, duplicate relationship, relevant findings; navigate from figure/anomaly to source filing and back; no fabricated details; don't imply access to original MCA documents. §5 traceability: every figure, anomaly and material timeline finding traceable; accurate IDs; duplicates explained; revised link to original; multi-source findings link all; missing shown unavailable never zero; unavailable source info disclosed; no generic source links. §6 design: FileSure design system; part of company story not admin dashboard; clear hierarchy, plain language, accessible status not colour-only, mobile+desktop, minimal interaction; no decorative charts, excessive badges, arbitrary scores, overall data-quality percentage or reliability score. §7 tests: exact duplicates; different records sharing ID; revised/original; missing dates; invalid dates; missing amounts; missing years; multiple-source anomalies; source references pointing to nonexistent records; mixed units; unusual changes; malformed records; verify classification and no overclaiming. Run typecheck, lint, all unit tests, production build, audit verifier, browser checks for story, charts, anomalies and filing explorer; inspect desktop and mobile. §8 create/update docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md, PROJECT_PROGRESS.md (actual, not aspirational). §9 completion report: findings implemented; confirmed vs needs verification; handling; traceability; newly discovered dataset issues; files; tests run and results; browser observations desktop/mobile; remaining limitations; ready for approval?; include screenshots if possible. "IMPORTANT: Stop after Phase 10. Do not begin Phase 11 without my review and explicit approval."

7. Pending Tasks (finish Phase 10):
- Update tests (evidence, narrative, robustness) for findings; add Phase 10 tests (e.g. tests/unit/findings.test.ts: classification, exact vs different duplicates, revised links, missing/invalid dates, missing amounts, missing years, multi-source findings, all finding sources exist, nonexistent source rendering via react-dom/server renderToStaticMarkup of SourceRef, mixed units, unusual change, malformed records, no fraud/falsification wording, filingDetails relations/usedIn). Robustness test should include findings and filingDetails.
- Run typecheck, lint, vitest, build, verify.py, browser checks (update/add check-story.mjs checks for findings groups, navigation figure/anomaly → filing → back, #finding/#event/#row links, filing detail), stop preview server.
- Screenshots desktop (1280) and mobile (390) of checks section and an expanded filing into [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p10\ and view them.
- Write docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md; update PROJECT_PROGRESS.md (Phase 10 delivered, awaiting approval; Phase 9 approved already), DATA_ISSUES.md DQ-07 classification, DATA_FLOW.md / TECHNICAL_ARCHITECTURE.md / ASSIGNMENT_COMPLIANCE.md M4 where now stale.
- Do not commit/push unless asked (ask at end). Report per §9, then STOP.

8. Current Work:
Just ran the Phase 10 implementation script (all src changes applied); `npm run typecheck` shows errors only in the three test files referencing removed `story.issues`/`story.notes`. Lint/tests/build/browser not yet run for Phase 10. No commits made for Phase 10; working tree now has uncommitted changes.

Last results before Phase 10 (for baseline): 130 unit tests passed; typecheck/lint clean; build succeeded (~96 kB page + ~129 kB charts gzipped); audit verifier 74/74; story browser checks 68 ok; preview 37 ok; coverage 99% lines/96% branches; npm audit 0 vulnerabilities. Never tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

9. Optional Next Step:
Update tests/unit/evidence.test.ts, narrative.test.ts and robustness.test.ts to use `findings` (and `closing.facts[].text`), add Phase 10 tests, then run `npm run typecheck; npm run lint; npx vitest run`, continuing per the user's request: "Run: TypeScript typecheck. Lint. All unit tests. Production build. Dataset audit verifier. Browser checks for the company story, charts, anomalies and filing explorer. Inspect both desktop and mobile layouts." and finally "Stop after Phase 10. Do not begin Phase 11 without my review and explicit approval."

If you need specific details from before compaction, the full transcript is at [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED].jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED].jsonl

Of the tools listed above, you can't call these directly unless your tool list has them: WebFetch.
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

---

### 630. Claude

*2026-12-25 17:30:28 IST · saved record 1673 · model claude-sonnet-5-6*

<!-- noreasoning line=1673 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 631. Claude

*2026-12-25 17:30:28 IST · saved record 1674 · model claude-sonnet-5-6*

<!-- copy line=1674 part=0 field="text" bytes=146 fenced=0 -->
The one failure is in my test's ID pattern, not in the app. Fixing it, then running the build, the audit verifier and the existing browser checks.

---

### 632. Claude

*2026-12-25 17:30:29 IST · saved record 1675 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0198]`

`command`:

<!-- copy line=1675 part=0 field="input:command" bytes=386 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -i "s/replace(\/-\[\\\\d-\]+\$\/, '')/replace(\/-(all|[\\\\d-]+)\$\/, '')/" tests/unit/quality.test.ts && grep -n "replace(/-" tests/unit/quality.test.ts; npx vitest run 2>&1 | grep -v "^ *$" | tail -8; npm run typecheck 2>&1 | tail -3; npm run lint 2>&1 | tail -3; npm run build 2>&1 | tail -12; python scripts/audit/verify.py 2>&1 | tail -4; ls scripts/qa
```

<!-- copy line=1675 part=0 field="input-rest" bytes=94 fenced=1 -->
```json
{
 "description": "Run tests, typecheck, lint, build and audit verifier",
 "timeout": 300000
}
```

---

### 633. Claude

*2026-12-25 17:30:30 IST · saved record 1676 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0199]`

<!-- copy line=1676 part=0 field="input-rest" bytes=66 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\scripts\\qa\\check-story.mjs"
}
```

---

### 634. Tool result

*2026-12-25 17:31:15 IST · saved record 1677*

Tool: **Bash** · call `[TOOL CALL 0198]`

<!-- copy line=1677 part=0.0 field="result" bytes=1349 fenced=1 -->
```text
24:    expect(story.findings.map((f) => [f.classification, f.id.replace(/-(all|[\d-]+)$/, ''), f.sources.join(' ')])).toEqual([
 RUN  v5.1.2 [PROJECT FOLDER]
 Test Files  10 passed (10)
      Tests  146 passed (146)
   Start at  17:30:33
   Duration  2.95s (tests 55%, import 29%, transform 13%, worker 3%)
> filesure-company-story@0.1.0 typecheck
> tsc -b

> filesure-company-story@0.1.0 lint
> eslint .

dist/assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2            15.08 kB
dist/assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2           16.51 kB
dist/assets/geist-mono-latin-wght-normal-XN7g48iV.woff2          23.12 kB
dist/assets/geist-latin-wght-normal-BgDaEnEv.woff2               29.40 kB
dist/assets/app-B1lZ467d.css                                     35.16 kB │ gzip:   7.95 kB
dist/assets/designSystem-Bwoz9l0r.js                              7.79 kB │ gzip:   2.88 kB
dist/assets/Charts-8j9nuXM3.js                                   26.34 kB │ gzip:   8.12 kB
dist/assets/main-BUGV6_kz.js                                     35.98 kB │ gzip:  10.89 kB
dist/assets/app-dmEkUHL9.js                                     276.43 kB │ gzip:  87.85 kB
dist/assets/YearBars-B9lF4lMZ.js                                429.24 kB │ gzip: 121.00 kB

[32m✓ built in 2.52s[39m
74/74 checks passed
check-preview.mjs
check-story.mjs
```

---

### 635. Tool result

*2026-12-25 17:31:15 IST · saved record 1678*

Tool: **Read** · call `[TOOL CALL 0199]`

<!-- copy line=1678 part=0.0 field="result" bytes=11008 fenced=1 -->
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
71	const logs = watch(page)
72	await ready(page)
73	const panel = page.locator('#money [data-panel] h3')
74	report((await panel.textContent()) === '2024-25', 'latest year selected by default')
75	
76	await page.getByRole('radio', { name: /FY24/ }).check()
77	report((await panel.textContent()) === '2023-24', 'year button selects a year')
78	report(page.url().includes('year=2023-24'), 'selected year is kept in the address')
79	await page.keyboard.press('ArrowLeft')
80	report((await panel.textContent()) === '2022-23', 'arrow keys move between years')
81	
82	// Near the top of the column, well above the bar itself.
83	await page.locator('#money rect[data-year="2019-20"]').first().click({ position: { x: 8, y: 12 } })
84	report((await panel.textContent()) === '2019-20', 'clicking anywhere in a chart column selects the year')
85	
86	await page.getByRole('radio', { name: /FY21/ }).check()
87	report(await page.locator('#money').getByText('No figures').isVisible(), 'missing year shows no figures, not zeros')
88	
89	await ready(page, `${url}?year=banana`)
90	report((await panel.textContent()) === '2024-25', 'an unknown year in the address is ignored')
91	
92	await page.getByLabel('Filing type').selectOption('Accounts')
93	report(await page.getByText('Showing 10 of 19 records').isVisible(), 'filter shows the 10 account records')
94	
95	await page.locator('#money [data-panel]').getByRole('button', { name: /S1266/ }).click()
96	await page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' }).first().click()
97	await page.waitForTimeout(200)
98	const focused = await page.evaluate(() => ({ text: document.activeElement?.textContent ?? '', expanded: document.activeElement?.getAttribute('aria-expanded') }))
99	report(focused.text.includes('S1266') && focused.expanded === 'true', 'a source link clears the filter, opens and focuses the record')
100	
101	await ready(page, `${url}#filing-S1081`)
102	await page.waitForTimeout(200)
103	report((await page.locator('#filings button[aria-expanded="true"]').count()) === 2, 'a shared link to S1081 opens both rows')
104	
105	await page.getByRole('link', { name: 'See what needs checking' }).click()
106	await page.waitForTimeout(200)
107	report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs checking" moves focus to the section')
108	
109	await ready(page)
110	await page.keyboard.press('Tab')
111	report(await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'), 'first Tab reaches the skip link')
112	report(logs.length === 0, `interactions: console clean ${logs.join(' | ')}`)
113	
114	// Timeline: order, keyboard expand, open and close all, and year links.
115	await ready(page)
116	const titles = await page.locator('#events ol > li summary .font-semibold').allTextContents()
117	report(titles[0] === 'The company is registered' && titles.at(-1) === 'Highest revenue on record' && titles.length === 17, `timeline runs from registration to the latest year (${titles.length} entries)`)
118	const firstEntry = page.locator('#events summary').first()
119	await firstEntry.focus()
120	await page.keyboard.press('Enter')
121	report(await page.locator('#events details').first().evaluate((d) => d.open), 'keyboard: Enter opens a timeline entry')
122	await page.keyboard.press('Space')
123	report(await page.locator('#events details').first().evaluate((d) => !d.open), 'keyboard: Space closes it again')
124	await page.getByRole('button', { name: 'Open all' }).click()
125	report((await page.locator('#events details[open]').count()) === 17, '"Open all" opens every entry')
126	await page.getByRole('button', { name: 'Close all' }).click()
127	report((await page.locator('#events details[open]').count()) === 0, '"Close all" closes every entry')
128	const missingLinks = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter((id) => !id.startsWith('filing-') && !document.getElementById(id)))
129	report(missingLinks.length === 0, `every in-page link has a target ${missingLinks.join()}`)
130	
131	// A first tap on a phone, with no hover before it, must select the year.
132	const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
133	await ready(phone)
134	await phone.locator('#money rect[data-year="2018-19"]').first().tap()
135	report((await phone.locator('#money [data-panel] h3').textContent()) === '2018-19', 'phone: tapping a chart column selects the year')
136	
137	// Charts: three of them, the gap drawn as a gap, and a selection echoed beside each.
138	await ready(page)
139	report((await page.locator('#money figure').count()) === 3, 'three charts are drawn')
140	report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).match(/M/g).length === 2, 'the margin line breaks at the missing year')
141	report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).length > 0, 'the margin line is drawn')
142	await page.getByRole('radio', { name: /FY20/ }).check()
143	const readouts = await page.locator('#money [data-readout]').allTextContents()
144	report(readouts.length === 3 && readouts[1].includes('loss of') && readouts[2].includes('−'), `the chosen year reads out on each chart (${readouts.join(' | ')})`)
145	await page.locator('#money rect[data-year="2023-24"]').nth(2).click({ position: { x: 8, y: 12 } })
146	report((await panel.textContent()) === '2023-24', 'clicking the margin chart selects the year')
147	report(await page.locator('#money [data-panel]').getByText('Filed as 8.91 lakhs').isVisible(), 'the panel shows the number as filed')
148	await page.locator('#money rect[data-year="2022-23"]').first().hover()
149	report(await page.locator('#money').getByText('Filing S1204').first().isVisible(), 'the tooltip names the source filing')
150	await page.locator('#money table a[href="#filing-S1129"]').first().click()
151	await page.waitForTimeout(200)
152	report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1129') ?? false), 'a filing link in the change table opens that record')
153	
154	// Failure state: block the chart code and expect the table instead.
155	const broken = await browser.newPage()
156	await broken.route('**/Charts-*.js', (route) => route.abort())
157	await broken.goto(url, { waitUntil: 'networkidle' })
158	report(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'chart failure falls back to the table')
159	
160	await browser.close()
161	console.log(problems ? `${problems} problem(s)` : 'all checks passed')
162	process.exit(problems ? 1 : 0)
163	
```

---

### 636. Claude

*2026-12-25 17:31:17 IST · saved record 1689 · model claude-sonnet-5-6*

<!-- noreasoning line=1689 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 637. Claude

*2026-12-25 17:31:18 IST · saved record 1690 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0200]`

`command`:

<!-- copy line=1690 part=0 field="input:command" bytes=113 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/src" && cat components/story/Checks.tsx lib/useArrivals.ts components/story/FilingDetail.tsx
```

<!-- copy line=1690 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 638. Tool result

*2026-12-25 17:31:18 IST · saved record 1691*

Tool: **Bash** · call `[TOOL CALL 0200]`

<!-- copy line=1691 part=0.0 field="result" bytes=8970 fenced=1 -->
```text
import { ChevronDown } from 'lucide-react'
import { story } from '../../data/story'
import type { Classification, Finding } from '../../services/narrative/types'
import { KeepYears } from '../ui/KeepYears'
import { StatusBadge } from '../ui/Badge'
import { SourceList } from '../ui/SourceRef'
import { RecordMap } from './RecordMap'
import { Section } from './Section'

const groups: Array<{ key: Classification; status: 'check' | 'missing' | 'confirmed'; meaning: string }> = [
  { key: 'verify', status: 'check', meaning: 'Something looks unusual or does not fit. The data cannot show that it is wrong.' },
  { key: 'missing', status: 'missing', meaning: 'The data does not include it. That does not prove it was never filed.' },
  { key: 'confirmed', status: 'confirmed', meaning: 'The records themselves show this.' },
]

function Item({ finding }: { finding: Finding }) {
  const parts = [
    ['What was found', finding.found],
    ['Why it matters', finding.matters],
    ['What this page does', finding.handling],
    ...(finding.confirm ? [['What would settle it', finding.confirm]] : []),
  ] as Array<[string, string]>
  return (
    <li id={`finding-${finding.id}`} className="scroll-mt-4 border-b border-line">
      <details className="group">
        <summary className="flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1">
            <span className="block font-medium text-ink">
              <KeepYears text={finding.title} />
            </span>
            <span className="t-caption block">
              Affects <KeepYears text={finding.affects} />
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
        </summary>
        <div className="max-w-(--width-reading) space-y-3 pb-4">
          <dl className="space-y-3">
            {parts.map(([term, text]) => (
              <div key={term}>
                <dt className="t-small font-semibold text-ink">{term}</dt>
                <dd className="t-small">
                  <KeepYears text={text} />
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="t-small mb-2 font-semibold text-ink">Source records</p>
            {finding.sources.length > 0 ? (
              <SourceList ids={finding.sources} />
            ) : (
              <p className="t-small">
                No filing ID to cite.{' '}
                {finding.rows.map((row) => (
                  <a key={row} href={`#row-${row}`} className="hit-area mr-2 font-medium">
                    Record {row + 1} in the list
                  </a>
                ))}
              </p>
            )}
          </div>
          {finding.year && (
            <p>
              <a href="#money" data-year={finding.year} className="hit-area t-small font-medium">
                See {finding.year} in the charts
              </a>
            </p>
          )}
        </div>
      </details>
    </li>
  )
}

export function Checks() {
  return (
    <Section id="checks" title="Check before relying on this" tinted intro="What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in.">
      <RecordMap />
      {groups.map(({ key, status, meaning }) => {
        const findings = story.findings.filter((f) => f.classification === key)
        if (!findings.length) return null
        return (
          <div key={key} className="mt-10">
            <h3>
              <StatusBadge status={status} />
            </h3>
            <p className="t-small mt-2">{meaning}</p>
            <ul className="mt-3 border-t border-line">
              {findings.map((finding) => (
                <Item key={finding.id} finding={finding} />
              ))}
            </ul>
          </div>
        )
      })}
      <p className="t-caption mt-6 max-w-(--width-reading)">
        This page has only the supplied data file. It does not have the original documents filed with the Ministry of Corporate Affairs, so it cannot check any value against them.
      </p>
    </Section>
  )
}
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
import { inRupees, type FilingRow } from '../../data/filings'
import { story } from '../../data/story'
import type { Classification } from '../../services/narrative/types'
import { KeepYears } from '../ui/KeepYears'
import { RawFields } from '../ui/RawFields'

const words: Record<Classification, string> = { confirmed: 'Confirmed in the records', verify: 'Needs verification', missing: 'Missing information' }

const Heading = ({ children }: { children: string }) => <p className="t-small mt-4 font-semibold text-ink">{children}</p>

/* Everything known about one row of the file: the record itself, then what this page made of it. */
export function FilingDetail({ row }: { row: FilingRow }) {
  const detail = story.filingDetails.get(row.index)
  return (
    <div className="rounded-field bg-surface p-3">
      <p className="t-small font-semibold text-ink">As filed</p>
      <RawFields record={row.raw} />

      {detail ? (
        <>
          {detail.converted.length > 0 && (
            <>
              <Heading>Read by this page</Heading>
              <dl className="t-small mt-1">
                {detail.converted.map((item) => (
                  <div key={item.label} className="flex flex-wrap gap-x-2">
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="t-num text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {detail.relations.length > 0 && (
            <>
              <Heading>Related records</Heading>
              <ul className="t-small mt-1 space-y-1">
                {detail.relations.map((relation) => (
                  <li key={relation.text}>
                    {relation.text}{' '}
                    {relation.row !== null && (
                      <a href={`#row-${relation.row}`} className="hit-area font-medium">
                        Show record {relation.row + 1}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          <Heading>Findings about this record</Heading>
          {detail.findings.length > 0 ? (
            <ul className="t-small mt-1 space-y-1">
              {detail.findings.map((finding) => (
                <li key={finding.id}>
                  <a href={`#finding-${finding.id}`} className="hit-area font-medium">
                    <KeepYears text={finding.title} />
                  </a>{' '}
                  <span className="text-muted">{words[finding.classification]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-small mt-1">None recorded for this row.</p>
          )}
          {detail.usedIn.length > 0 && (
            <>
              <Heading>Used on this page</Heading>
              <ul className="t-small mt-1 space-y-1">
                {detail.usedIn.map((use) => (
                  <li key={use.href + use.label}>
                    <a href={use.href} data-year={use.year} className="hit-area font-medium">
                      <KeepYears text={use.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ) : (
        <p className="t-small mt-3">This record could not be read, so nothing on the page is drawn from it.{inRupees(row) && ` As filed: ${inRupees(row)}.`}</p>
      )}
    </div>
  )
}
```

---

### 639. Claude

*2026-12-25 17:31:20 IST · saved record 1701 · model claude-sonnet-5-6*

<!-- noreasoning line=1701 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 640. Claude

*2026-12-25 17:31:20 IST · saved record 1702 · model claude-sonnet-5-6*

<!-- copy line=1702 part=0 field="text" bytes=106 fenced=0 -->
Now adding browser checks for the new navigation paths, then running both browser suites with screenshots.

---

### 641. Claude

*2026-12-25 17:31:29 IST · saved record 1703 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0201]`

`command`:

<!-- copy line=1703 part=0 field="input:command" bytes=4185 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > /tmp/b10.py <<'EOF'
from pathlib import Path
p=Path('scripts/qa/check-story.mjs'); s=p.read_text(encoding='utf-8')
new="""// Data checks and traceability: finding → record → finding, and figure → record → figure.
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
const record = page.locator('#filings button[aria-expanded="true"]').locator('xpath=ancestor::*[starts-with(@id,"record-")]')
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
report((await page.locator('#money [data-panel]').getByText(/not a zero|No figures/).count()) >= 0 && !(await page.locator('#checks').innerText()).includes('₹0'), 'no missing value is shown as ₹0 in the findings')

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

// Failure state: block the chart code and expect the table instead."""
new=new.replace("const record = page.locator('#filings button[aria-expanded=\"true\"]').locator('xpath=ancestor::*[starts-with(@id,\"record-\")]')\n","")
new=new.replace("report((await page.locator('#money [data-panel]').getByText(/not a zero|No figures/).count()) >= 0 && !","report(!")
old="// Failure state: block the chart code and expect the table instead."
assert old in s
p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
EOF
python /tmp/b10.py && mkdir -p "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p10"
```

<!-- copy line=1703 part=0 field="input-rest" bytes=49 fenced=1 -->
```json
{
 "description": "Add Phase 10 browser checks"
}
```

---

### 642. Claude

*2026-12-25 17:31:29 IST · saved record 1704 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0202]`

<!-- copy line=1704 part=0 field="input-rest" bytes=173 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Start preview server for browser checks",
 "run_in_background": true
}
```

---

### 643. Tool result

*2026-12-25 17:31:30 IST · saved record 1706*

Tool: **Bash** · call `[TOOL CALL 0201]`

<!-- copy line=1706 part=0.0 field="result" bytes=31 fenced=1 -->
```text
(Bash completed with no output)
```

---

### 644. Tool result

*2026-12-25 17:31:30 IST · saved record 1707*

Tool: **Bash** · call `[TOOL CALL 0202]`

<!-- copy line=1707 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bd7ffcvk6. Output is being written to: [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bd7ffcvk6.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 645. Claude

*2026-12-25 17:31:32 IST · saved record 1712 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0203]`

`command`:

<!-- copy line=1712 part=0 field="input:command" bytes=169 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && node scripts/qa/check-story.mjs "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p10" 2>&1 | tail -70
```

<!-- copy line=1712 part=0 field="input-rest" bytes=66 fenced=1 -->
```json
{
 "description": "Run story browser checks",
 "timeout": 300000
}
```

---

### 646. Tool result

*2026-12-25 17:33:34 IST · saved record 1718*

Tool: **Bash** · call `[TOOL CALL 0203]`

<!-- copy line=1718 part=0.0 field="result" bytes=3175 fenced=1 -->
```text
ok   390px: the opening answer is on the first screen (293 of 844)
ok   390px: axe (no violations)
ok   390px: no horizontal scroll with everything open (0px)
ok   390px: touch targets at least 44px high []
ok   390px: no clipped axis labels
ok   390px: console clean 
ok   768px: no horizontal scroll (0px)
ok   768px: the opening answer is on the first screen (320 of 1024)
ok   768px: axe (no violations)
ok   768px: no horizontal scroll with everything open (0px)
ok   768px: touch targets at least 44px high []
ok   768px: no clipped axis labels
ok   768px: console clean 
ok   1024px: no horizontal scroll (0px)
ok   1024px: the opening answer is on the first screen (320 of 768)
ok   1024px: axe (no violations)
ok   1024px: no horizontal scroll with everything open (0px)
ok   1024px: no clipped axis labels
ok   1024px: console clean 
ok   1280px: no horizontal scroll (0px)
ok   1280px: the opening answer is on the first screen (320 of 720)
ok   1280px: axe (no violations)
ok   1280px: no horizontal scroll with everything open (0px)
ok   1280px: no clipped axis labels
ok   1280px: console clean 
ok   1920px: no horizontal scroll (0px)
ok   1920px: the opening answer is on the first screen (320 of 1080)
ok   1920px: axe (no violations)
ok   1920px: no horizontal scroll with everything open (0px)
ok   1920px: no clipped axis labels
ok   1920px: console clean 
ok   latest year selected by default
ok   year button selects a year
ok   selected year is kept in the address
ok   arrow keys move between years
ok   clicking anywhere in a chart column selects the year
ok   missing year shows no figures, not zeros
ok   an unknown year in the address is ignored
ok   filter shows the 10 account records
ok   a source link clears the filter, opens and focuses the record
ok   a shared link to S1081 opens both rows
ok   "See what needs checking" moves focus to the section
ok   first Tab reaches the skip link
ok   interactions: console clean 
ok   timeline runs from registration to the latest year (17 entries)
ok   keyboard: Enter opens a timeline entry
ok   keyboard: Space closes it again
ok   "Open all" opens every entry
ok   "Close all" closes every entry
ok   every in-page link has a target 
ok   phone: tapping a chart column selects the year
ok   three charts are drawn
ok   the margin line breaks at the missing year
ok   the margin line is drawn
ok   the chosen year reads out on each chart (2019-20: ₹1.98 crore | 2019-20: loss of ₹22.6 lakh | 2019-20: −11.4%)
ok   clicking the margin chart selects the year
ok   the panel shows the number as filed
ok   the tooltip names the source filing
ok   a filing link in the change table opens that record
ok   ten findings are listed (10)
ok   findings are grouped under three classifications
ok   finding → source record opens it
ok   an opened record shows filed values, read values and where it is used
ok   record → finding opens and focuses it
ok   finding → chart selects the year
ok   revised accounts link to the original record
ok   record → timeline entry opens it
ok   no missing value is shown as ₹0 in the findings
ok   chart failure falls back to the table
all checks passed
```

---

### 647. Claude

*2026-12-25 17:33:35 IST · saved record 1721 · model claude-sonnet-5-6*

<!-- noreasoning line=1721 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 648. Claude

*2026-12-25 17:33:36 IST · saved record 1722 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0204]`

<!-- copy line=1722 part=0 field="input-rest" bytes=167 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && node scripts/qa/check-preview.mjs 2>&1 | tail -12",
 "description": "Run filing preview browser checks",
 "timeout": 300000
}
```

---

### 649. Claude

*2026-12-25 17:33:36 IST · saved record 1723 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0205]`

<!-- copy line=1723 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p10\\checks-1280.png"
}
```

---

### 650. Claude

*2026-12-25 17:33:37 IST · saved record 1724 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0206]`

<!-- copy line=1724 part=0 field="input-rest" bytes=138 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p10\\checks-390.png"
}
```

---

### 651. Claude

*2026-12-25 17:33:37 IST · saved record 1725 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0207]`

<!-- copy line=1725 part=0 field="input-rest" bytes=140 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p10\\finding-1280.png"
}
```

---

### 652. Claude

*2026-12-25 17:33:37 IST · saved record 1726 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0208]`

<!-- copy line=1726 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p10\\finding-390.png"
}
```

---

### 653. Claude

*2026-12-25 17:33:38 IST · saved record 1727 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0209]`

<!-- copy line=1727 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p10\\record-1280.png"
}
```

---

### 654. Claude

*2026-12-25 17:33:38 IST · saved record 1728 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0210]`

<!-- copy line=1728 part=0 field="input-rest" bytes=138 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\p10\\record-390.png"
}
```

---

### 655. Tool result

*2026-12-25 17:34:30 IST · saved record 1729*

Tool: **Bash** · call `[TOOL CALL 0204]`

<!-- copy line=1729 part=0.0 field="result" bytes=442 fenced=1 -->
```text
ok   1280px: no clipped axis labels
ok   1280px: axe (no violations)
ok   1920px: console clean 
ok   1920px: no horizontal scroll (0px)
ok   1920px: profit axis keeps its minus sign
ok   1920px: no clipped axis labels
ok   1920px: axe (no violations)
ok   keyboard: Enter opens a source reference
ok   keyboard: arrow keys change the number format
ok   exact figure shown after switching
ok   chart tooltip appears on hover
all checks passed
```

---

### 656. Tool result

*2026-12-25 17:34:31 IST · saved record 1730*

Tool: **Read** · call `[TOOL CALL 0207]`

<!-- image line=1730 part=0.0 file=main-record-01730-0-0.png sha256=08d657420a253eca7f0114b63e006a0581847986ad7062fe4391a9e0259efc59 -->
![Screenshot seen by Claude, record 1730](../assets/screenshots/main-record-01730-0-0.png)

---

### 657. Tool result

*2026-12-25 17:34:31 IST · saved record 1731*

Tool: **Read** · call `[TOOL CALL 0210]`

<!-- image line=1731 part=0.0 file=main-record-01731-0-0.png sha256=d94e6d614679b5bda239a684c891ea0c9592037c9f7480112aaba24d260aa673 -->
![Screenshot seen by Claude, record 1731](../assets/screenshots/main-record-01731-0-0.png)

---

### 658. Tool result

*2026-12-25 17:34:32 IST · saved record 1732*

Tool: **Read** · call `[TOOL CALL 0209]`

<!-- image line=1732 part=0.0 file=main-record-01732-0-0.png sha256=49a56740408adaa0836b6c3dc2a4ab053c385c568f7b71f4c4cd970ef0a56564 -->
![Screenshot seen by Claude, record 1732](../assets/screenshots/main-record-01732-0-0.png)

---

### 659. Tool result

*2026-12-25 17:34:32 IST · saved record 1733*

Tool: **Read** · call `[TOOL CALL 0206]`

<!-- image line=1733 part=0.0 file=main-record-01733-0-0.png sha256=b054f5212320777ce2db5b15f8679dd847c62ff7a2660d8f2b60cce837572223 -->
![Screenshot seen by Claude, record 1733](../assets/screenshots/main-record-01733-0-0.png)

---

### 660. Tool result

*2026-12-25 17:34:32 IST · saved record 1734*

Tool: **Read** · call `[TOOL CALL 0205]`

<!-- image line=1734 part=0.0 file=main-record-01734-0-0.png sha256=5fc28401dcc3d9b8a45345f634203f43b64f80270eff583e7f81f93d80941ed2 -->
![Screenshot seen by Claude, record 1734](../assets/screenshots/main-record-01734-0-0.png)

---

### 661. Tool result

*2026-12-25 17:34:32 IST · saved record 1735*

Tool: **Read** · call `[TOOL CALL 0208]`

<!-- image line=1735 part=0.0 file=main-record-01735-0-0.png sha256=1fbcebcc920f5b89bcbbcf73c95d702e4ab988886710860e8acacd720543ad8a -->
![Screenshot seen by Claude, record 1735](../assets/screenshots/main-record-01735-0-0.png)

---

### 662. Claude

*2026-12-25 17:34:35 IST · saved record 1743 · model claude-sonnet-5-6*

<!-- noreasoning line=1743 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 663. Claude

*2026-12-25 17:34:35 IST · saved record 1744 · model claude-sonnet-5-6*

<!-- copy line=1744 part=0 field="text" bytes=197 fenced=0 -->
Screens read cleanly on both widths. One wording slip: "Affects All accounts" has a stray capital. Fixing that, then reading the rules so the two new documents describe what the code actually does.

---

### 664. Claude

*2026-12-25 17:34:36 IST · saved record 1745 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0211]`

`command`:

<!-- copy line=1745 part=0 field="input:command" bytes=241 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -n "All accounts" src/services/narrative/*.ts tests/unit/*.ts; sed -i "s/'All accounts'/'all accounts'/" src/services/narrative/findings.ts; cat src/services/narrative/findings.ts src/services/narrative/trace.ts
```

<!-- copy line=1745 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 665. Claude

*2026-12-25 17:34:37 IST · saved record 1746 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0212]`

`command`:

<!-- copy line=1746 part=0 field="input:command" bytes=380 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat docs/DATA_ISSUES.md; grep -n "buildIssues\|issues\b\|notes\b\|Confirmed\|findings" docs/DATA_FLOW.md docs/TECHNICAL_ARCHITECTURE.md docs/ASSIGNMENT_COMPLIANCE.md docs/CALCULATION_RULES.md; cat PROJECT_PROGRESS.md; cat src/services/anomalies/anomalies.ts 2>/dev/null | head -80; ls src/services/*/ src/components/ui; cat src/components/ui/SourceRef.tsx
```

<!-- copy line=1746 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 666. Tool result

*2026-12-25 17:34:39 IST · saved record 1747*

Tool: **Bash** · call `[TOOL CALL 0211]`

<!-- copy line=1747 part=0.0 field="result" bytes=15401 fenced=1 -->
```text
src/services/narrative/findings.ts:129:      affects: 'All accounts',
/*
 * The engine's issues as findings a person can read. Every issue code has an entry, so a new one
 * cannot be silently dropped. Facts go in `found`; interpretation goes in `matters`.
 */
import type { Issue, IssueCode } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import { toRupees } from '../normalization/money'
import type { Classification, Finding } from './types'
import { date, list, money, percent, plural } from './words'

const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)

/** Field names in the file, in plain words. */
const fieldWords: Record<string, string> = {
  financial_year: 'financial year', capital_inr: 'capital', raised_inr: 'amount raised', amount_inr: 'loan amount',
  revenue: 'revenue', profit: 'profit', unit: 'money unit', shareholders: 'number of shareholders', shares: 'number of shares',
  directors: 'list of directors', name: 'name', lender: 'lender',
}
const plain = (message: string) => Object.entries(fieldWords).reduce((text, [key, word]) => text.replace(new RegExp(`: ${key}\\b`), `: ${word}`), message)

type Entry = {
  classification: Classification
  main: boolean
  title: string
  matters: string
  handling: string
  confirm?: string
}

const recordProblem = { matters: 'Anything that depends on this value is missing or incomplete.', handling: 'Keeps the record and leaves the value empty. Nothing is filled in.', confirm: 'Check the original filing.' }

const catalogue: Record<IssueCode, Entry> = {
  'invalid-dataset': { classification: 'confirmed', main: true, title: 'The data file could not be read', matters: 'Nothing can be shown from it.', handling: 'Shows no figures.' },
  'invalid-record': { classification: 'confirmed', main: true, title: 'A record could not be read', matters: 'Whatever it reports is missing from the story.', handling: 'Lists it as written and uses nothing from it.', confirm: 'Check the original filing.' },
  'missing-field': { classification: 'missing', main: true, title: 'A record is missing a value', ...recordProblem },
  'invalid-field': { classification: 'confirmed', main: true, title: 'A record has a value that cannot be used', ...recordProblem },
  'unknown-form': { classification: 'confirmed', main: false, title: 'An unfamiliar type of filing', matters: 'The page does not know how to interpret it.', handling: 'Lists it as written and draws nothing from it.' },
  'unparsed-date': { classification: 'confirmed', main: true, title: 'A filing date cannot be read', matters: 'The filing cannot be placed in time.', handling: 'Shows the date as written and leaves the filing out of the timeline.', confirm: 'Check the filing date in the original record.' },
  'date-format': { classification: 'confirmed', main: false, title: 'One date is written differently', matters: 'Read the wrong way round, a date can move by months.', handling: 'Reads it as day, month, year, and shows it as written beside the record.' },
  'mixed-units': { classification: 'confirmed', main: false, title: 'Accounts use different money units', matters: 'The raw numbers cannot be compared with each other.', handling: 'Converts each to rupees using its own unit and keeps the filed number beside it.' },
  'repeated-filing': { classification: 'confirmed', main: false, title: 'One filing is listed more than once', matters: 'Counting it twice would distort the record.', handling: 'Counts it once and keeps both rows in the list.' },
  'conflicting-id': { classification: 'confirmed', main: true, title: 'Different records share one filing ID', matters: 'The ID alone does not say which record is meant.', handling: 'Keeps every record.', confirm: 'Check the filing reference in the original records.' },
  'possible-duplicate': { classification: 'verify', main: false, title: 'Two IDs have the same content', matters: 'They may be one filing recorded twice.', handling: 'Keeps both.', confirm: 'Check whether these are separate filings.' },
  'revised-accounts': { classification: 'confirmed', main: false, title: 'Accounts were revised', matters: 'The first figures are no longer the ones to quote.', handling: 'Uses the revised accounts and keeps the first version visible.' },
  'unmarked-multiple-accounts': { classification: 'verify', main: true, title: 'Two sets of accounts for one year', matters: 'Neither is marked as revised, so the right one is not certain.', handling: 'Uses the later one and says so.', confirm: 'Check which set replaces the other.' },
  'unresolved-accounts': { classification: 'confirmed', main: true, title: 'Accounts for one year disagree', matters: 'There is no figure to rely on for that year.', handling: 'Shows no figure and keeps every version.', confirm: 'Check which set is current.' },
  'missing-year': { classification: 'missing', main: true, title: 'No accounts', matters: 'Performance in that year is unknown, and growth cannot be worked out across it.', handling: 'Leaves a marked gap. It is never shown as zero.' },
  'scale-outlier': { classification: 'verify', main: true, title: 'Figures far out of line', matters: 'The trend depends heavily on whether this figure is right.', handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.' },
  'negative-revenue': { classification: 'verify', main: true, title: 'Revenue is filed as negative', matters: 'Revenue is not normally below zero.', handling: 'Shows it as filed and works out no margin or growth from it.', confirm: 'Check the original accounts.' },
  'zero-revenue': { classification: 'verify', main: false, title: 'Revenue is filed as zero', matters: 'No margin or growth can be worked out from zero.', handling: 'Shows it as filed.', confirm: 'Check the original accounts.' },
  'partial-first-year': { classification: 'verify', main: false, title: 'The first year was probably short', matters: 'Growth from that year is not like-for-like.', handling: 'Says so wherever growth from that year is shown.', confirm: 'Check the period the first accounts cover.' },
  'loan-order': { classification: 'verify', main: true, title: 'Loan repaid before it was registered', matters: 'It is not possible to say whether the company still owes this money.', handling: 'Shows both dates as filed and draws no conclusion.', confirm: 'Check the loan and repayment dates with the lender or the original filings.' },
  'unmatched-repayment': { classification: 'missing', main: false, title: 'A repayment with no matching loan', matters: 'The data does not show which borrowing was repaid.', handling: 'Shows the repayment on its own.' },
  'director-mismatch': { classification: 'confirmed', main: true, title: 'Director records disagree', matters: 'The list of current directors may be wrong.', handling: 'Keeps every record as filed.', confirm: 'Check the director filings.' },
  'missing-annual-return': { classification: 'missing', main: false, title: 'Few annual returns', matters: 'Shareholder numbers are unknown for the other years. This data may be a selection.', handling: 'Shows shareholders only for the years that have a return.' },
}

export function buildFindings(summary: FinancialSummary): Finding[] {
  const { years, filings } = summary
  const byRow = (row: number) => filings.find((f) => f.row === row)
  const usable = (year: (typeof years)[number]) => year.status === 'reported' && year.revenue !== null

  const describe = (issue: Issue): Finding => {
    const entry = catalogue[issue.code]
    const sources = [...new Set(issue.filings)]
    const finding: Finding = {
      id: `${issue.code}-${issue.rows.join('-') || issue.year || 'all'}`,
      classification: entry.classification,
      main: entry.main,
      title: entry.title,
      affects: issue.year ?? (sources.length ? list(sources) : issue.rows.length ? `Record ${list(issue.rows.map((row) => String(row + 1)))} in the file` : 'The whole file'),
      found: plain(issue.message),
      matters: entry.matters,
      handling: entry.handling,
      confirm: entry.confirm ?? null,
      sources,
      rows: issue.rows,
      year: issue.year ?? null,
    }

    if (issue.code === 'scale-outlier') {
      const index = years.findIndex((y) => y.year === issue.year)
      const year = years[index]!
      const before = years.slice(0, index).findLast(usable)
      const after = years.slice(index + 1).find(usable)
      const around = [before, after].filter((y) => !!y)
      const low = around[0]!.revenue! > year.revenue!
      const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
      // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
      const asCrores = year.source?.unit === 'lakhs' && low ? toRupees(Number(year.source.raw.revenue), 'crores') : null
      const fits = asCrores !== null && around.every((y) => asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3)
      finding.title = `${year.year} figures look far too ${low ? 'small' : 'large'}`
      finding.found = `Revenue is filed as ${money(year.revenue!)}, against ${list(around.map((y) => `${money(y.revenue!)} in ${y.year}`))}.`
      if (fall !== null) finding.matters = `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}. The data cannot show whether that happened or the figure is wrong.`
      finding.confirm = `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`
      finding.sources = [year, ...around].flatMap((y) => (y.source ? [y.source.id] : []))
    } else if (issue.code === 'loan-order') {
      const [repaid, ...registrations] = issue.rows.map((row) => byRow(row)!)
      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
      finding.affects = list(sources)
      finding.found = `The repayment of ${money(repaid!.amountInr!)} is dated ${date(repaid!.filedOn!)}, ${days(repaid!.filedOn!, registered)} days before a loan of the same amount from the same lender is registered on ${date(registered)}. These may be a wrong date or two separate loans.`
    } else if (issue.code === 'missing-year') {
      const index = years.findIndex((y) => y.year === issue.year)
      const around = [years.slice(0, index).findLast((y) => y.source), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
      finding.title = `No accounts for ${issue.year}`
      finding.found = `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`
      finding.confirm = `Check whether ${issue.year} accounts were filed. Their absence here does not prove they were not.`
      finding.sources = around.flatMap((y) => (y.source ? [y.source.id] : []))
    } else if (issue.code === 'revised-accounts') {
      finding.title = `${issue.year} accounts were revised`
    } else if (issue.code === 'missing-annual-return') {
      const held = summary.shareholders.map((s) => s.year)
      finding.affects = plural(summary.annualReturnGaps.length, 'year')
      finding.found = `${held.length ? `Annual returns appear for ${list(held)} only.` : 'No annual returns appear.'} None for ${list(summary.annualReturnGaps)}.`
      finding.sources = summary.shareholders.map((s) => s.filing)
    }
    return finding
  }

  const findings = summary.issues.map(describe)

  const accounts = filings.filter((f) => f.form === 'Accounts' && !summary.repeatOf.has(f.row))
  if (accounts.length) {
    findings.push({
      id: 'not-stated',
      classification: 'missing',
      main: false,
      title: 'Some things the filings do not say',
      affects: 'all accounts',
      found: 'The accounts records have no field saying whether profit is before or after tax, what revenue includes, or which months the financial year covers. A filing date is not the date something happened.',
      matters: 'Profit and revenue may not match figures defined another way.',
      handling: 'Says “Profit” and “Filed on”, and assumes April to March.',
      confirm: 'Check the full accounts.',
      sources: [...new Set(accounts.map((f) => f.id))],
      rows: [],
      year: null,
    })
  }

  // Main findings first; within each, problems with figures before problems with records.
  const rank = (f: Finding) => (f.main ? 0 : 10) + { verify: 0, missing: 1, confirmed: 2 }[f.classification]
  return findings.sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id))
}
/* For each row of the file: what was worked out from it, what it relates to, and where it is used. */
import type { Filing } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import type { FilingDetail, Finding, StoryEvent } from './types'
import { formatInrExact } from '../../lib/format'
import { date } from './words'

function converted(filing: Filing): FilingDetail['converted'] {
  const rows: FilingDetail['converted'] = []
  if (filing.filedOn) rows.push({ label: 'Filing date read as', value: date(filing.filedOn) })
  if (filing.revenueInr !== null) rows.push({ label: 'Revenue in rupees', value: formatInrExact(filing.revenueInr) })
  if (filing.profitInr !== null) rows.push({ label: 'Profit in rupees', value: formatInrExact(filing.profitInr) })
  return rows
}

export function buildFilingDetails(summary: FinancialSummary, findings: readonly Finding[], events: readonly StoryEvent[]): Map<number, FilingDetail> {
  const details = new Map<number, FilingDetail>(
    summary.filings.map((filing) => [filing.row, { converted: converted(filing), relations: [], findings: [], usedIn: [] }]),
  )
  const relate = (row: number, text: string, other: number | null = null) => details.get(row)?.relations.push({ text, row: other })

  for (const [repeat, kept] of summary.repeatOf) {
    const id = summary.filings.find((f) => f.row === kept)!.id
    relate(repeat, `Repeats another ${id} record. The other one is counted.`, kept)
    relate(kept, `Also listed again as ${id}. Counted once.`, repeat)
  }

  for (const year of summary.years) {
    const used = year.source
    if (used) {
      details.get(used.row)?.usedIn.push({ label: `Revenue and profit for ${year.year}`, href: '#money', year: year.year })
      // The repeat of a used record points to the same figures.
      for (const [repeat, kept] of summary.repeatOf) if (kept === used.row) details.get(repeat)?.usedIn.push({ label: `Revenue and profit for ${year.year}`, href: '#money', year: year.year })
    }
    for (const old of year.history) {
      relate(old.row, used ? `Replaced by ${used.id}. Its figures are not the ones used.` : 'One of several versions. None is used.', used?.row ?? null)
      if (used) relate(used.row, `${used.revised ? 'Revised version. Replaces' : 'Used instead of'} ${old.id}.`, old.row)
    }
  }

  for (const finding of findings) {
    for (const row of finding.rows) details.get(row)?.findings.push({ id: finding.id, title: finding.title, classification: finding.classification })
  }

  for (const event of events) {
    for (const filing of summary.filings.filter((f) => event.sources.includes(f.id))) {
      details.get(filing.row)?.usedIn.push({ label: `Timeline: ${event.title}`, href: `#event-${event.key}` })
    }
  }
  return details
}
```

---

### 667. Tool result

*2026-12-25 17:34:39 IST · saved record 1753*

Tool: **Bash** · call `[TOOL CALL 0212]`

<!-- copy line=1753 part=0.0 field="result" bytes=19471 fenced=1 -->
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

**Engine codes** (`src/services`): DQ-01 `repeated-filing`, DQ-02 `date-format`, DQ-03 `mixed-units`, DQ-04 `missing-year`, DQ-05 `revised-accounts`, DQ-06 `scale-outlier`, DQ-07 `loan-order`, DQ-08 `missing-annual-return`, DQ-11 `partial-first-year`. DQ-09, DQ-10, DQ-12 and DQ-13 are notes for readers of this register and are not detected by code.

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
docs/DATA_FLOW.md:11:│   validateDataset      ValidRecord[] + rejected + issues
docs/DATA_FLOW.md:23:│     ├ buildChartStory    chart summaries, notes, year-on-year rows
docs/DATA_FLOW.md:26:│     ├ buildIssues        "Check before relying on this"
docs/DATA_FLOW.md:27:│     └ headline, opening, record map, filing notes, closing
docs/DATA_FLOW.md:38:The two are joined by the **filing ID** (in every timeline entry and issue) and the **row number** (in engine issues and filing notes). The ID is not unique in the file; the row is.
docs/DATA_FLOW.md:47:| Checks | `story.recordMap`, `story.issues`, `story.notes` |
docs/DATA_FLOW.md:56:- Entries come from `FinancialSummary`: filings (registration, shares, loans, directors), shareholder counts, years (results, revisions, gaps) and loan-order issues.
docs/DATA_FLOW.md:58:- Filings with an unreadable date are left out of the timeline and listed under smaller notes.
docs/TECHNICAL_ARCHITECTURE.md:31:src/services/narrative/    plain-English sentences, timeline, chapters, issues
docs/TECHNICAL_ARCHITECTURE.md:88:| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |
docs/TECHNICAL_ARCHITECTURE.md:120:| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
docs/ASSIGNMENT_COMPLIANCE.md:31:| M4 | Data problems visible, confirmed separated from possible | Partly. The calculation layer separates them, but the page marks problems "Needs checking" or "Not in the data" and never "Confirmed" |
# Project progress: FileSure company story

Product: financial storytelling page for Tarangini Packaging Private Limited.

## Sources

- Dataset: https://careers.filesure.in/public/data/filings.json
- Brief: https://careers.filesure.in/project
- Reference site: https://www.filesure.in/

Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.

## Project principles

Product
- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
- Production quality, not a generic dashboard or template.

Data integrity
- No invented figures, events or filing information.
- Missing is never zero.
- Never silently discard records or correct suspicious figures.
- No growth across missing or incomparable periods without stating the limitation.
- Every important insight traces to its filing.
- Separate confirmed inconsistencies from possible anomalies needing human verification.

Brand
- Inspect the real FileSure site first and extend its identity.
- Document measured design tokens. Never present an approximation as exact.

Technical
- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React.
- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
- No database, auth, external AI API or backend unless a real need appears.
- A test or deployment is recorded only if it happened.

## Phase status

| Phase | Title | Status |
|---|---|---|
| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
| 4 | FileSure design system | Approved |
| 5 | Storytelling UX architecture | Approved |
| 6 | High-fidelity UI | Approved |
| 7 | Financial processing engine | Approved |
| 8 | Company story and timeline | Approved |
| 9 | Financial charts and visual storytelling | Approved |
| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
| 10-15 | Titles not yet provided | Not started |

## Assignment compliance (25 Dec 2026)

- docs/ASSIGNMENT_COMPLIANCE.md
- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
- Missing for submission: brief review, deployment, README, device and screen reader testing

## Pre-Phase 10 output

- Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
- src/data/filings.ts, SourceRef, Filings, loan rules, timeline wording, PageBoundary, static fallback in index.html
- tests/unit/evidence.test.ts and robustness.test.ts
- Git repository on branch main; first commit 96b17fc (local only, no remote)

## Phase 9 output

- Money section: revenue, profit or loss and profit margin charts, notes to read first, change-from-the-year-before table
- src/services/narrative/charts.ts, src/components/chart/MarginLine.tsx, src/components/story/Changes.tsx
- Engine: added profitDelta. The year panel now shows the engine's margin (audit risk R3 fixed)
- Panel and tooltips show exact rupees, the number as filed and the filing
- tests/unit/charts.test.ts; chart checks added to scripts/qa/check-story.mjs
- Left open at the time: audit risks R1, R2, R4, R5 (all closed before Phase 10)

## Phase 3 output (retrospective, done after Phase 8)

- docs/TECHNICAL_ARCHITECTURE.md, docs/DATA_FLOW.md
- No code changed
- With the real data file the page has no known blocking fault. With altered data it can go blank or misstate things: risks R1 to R4, fixes proposed and not made (all fixed later)
- R5: the folder was not a git repository (initialised later)

## Phase 8 output

- src/services/narrative/ (types, words, years, events, chapters, issues, story), src/data/story.ts
- src/components/story/Timeline.tsx (replaces Events.tsx) and Closing.tsx; other sections now read the generated story
- src/components/ui/KeepYears.tsx, src/styles/app.css (reveal animation)
- tests/unit/narrative.test.ts; timeline checks added to scripts/qa/check-story.mjs
- Removed: src/data/view.ts and its test. The page now reads the engine
- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year

## Phase 7 output

- src/services/{validation,normalization,financial,anomalies}, src/data/models.ts, src/data/dataset.ts
- tests/unit/ (existing tests moved here), fixtures/expected.py and expected.json
- docs/CALCULATION_RULES.md
- src/data/filings.ts now uses the engine's date and money functions
- Judgement to review: a year is flagged at 10 times or more from both neighbours
- The page was pointed at the engine in Phase 8

## Phase 6 output

- src/App.tsx, src/components/story, src/components/ui, src/data, index.html
- scripts/qa/check-story.mjs, tests/view.test.ts (replaces specimen.test.ts)
- src/data/view.ts was hand-written from the audit at this stage; removed in Phase 8, when the page began reading the engine
- Charts load separately (about 119 kB gzipped; rest of the page about 84 kB)
- Not yet built from the interaction spec: handling of records that fail validation (needs the data layer); printing does not open filing records (still true)

## Phase 5 output

- docs/UX_ARCHITECTURE.md, docs/USER_JOURNEYS.md, docs/INTERACTION_SPECIFICATION.md
- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
- Dependency noted then: the page needs the data layer (built in Phase 7)
- No code changed

## Phase 4 output

- docs/DESIGN_SYSTEM.md, src/styles/tokens.css, src/styles/app.css
- src/components (ui, chart), src/preview, design-system.html
- Vite, React, TypeScript, Tailwind 4, Recharts, Lucide scaffold; index.html was a placeholder at this stage
- tests/, scripts/qa/check-preview.mjs
- Decisions: light theme only; #864d94 for actions; charts plot FY2023-24 as filed (recommendation A)
- Noted then, both done since: lazy-load the chart; replace the preview's sample data with the data layer

## Phase 2 output

- data/raw/filings.json (original, SHA-256 ba2e47f2…dadff1c)
- docs/DATASET_AUDIT.md (generated), docs/DATA_DICTIONARY.md, docs/DATA_ISSUES.md
- scripts/audit/generate.mjs, scripts/audit/verify.py
- 19 records, 18 unique IDs. Four decisions (A to D) are listed in docs/DATA_ISSUES.md

## Phase 1 output

- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
- docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
- docs/ACCEPTANCE_CRITERIA.md

## Design decisions

- FileSure's published tokens; #864d94 for actions where #a860b9 fails contrast. Light theme only.
- FY2023-24 is shown as filed and marked, never corrected.

## Architecture decisions

- Static React + TypeScript + Vite; dataset bundled with the page.
- Money stored as integer rupees.
- Page wording comes from fixed templates fed by the calculations; no AI text at run time.

## Known issues and open points

- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
- filesure.in company page, About page and navigation not seen.
- Not deployed; no README.

## Testing results

Documentation review (25 Dec 2026): 130 unit tests passed; coverage of loaded files 99% lines, 96% branches; build succeeded; npm audit found no vulnerabilities.

Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.

Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).

Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.

Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.

Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.

Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
src/components/ui:
Badge.tsx
Button.tsx
Card.tsx
Fields.tsx
Figure.tsx
KeepYears.tsx
PageBoundary.tsx
RawFields.tsx
SourceRef.tsx

src/services/anomalies/:
events.ts
scale.ts

src/services/financial/:
duplicates.ts
metrics.ts
statements.ts
summary.ts
years.ts

src/services/narrative/:
chapters.ts
charts.ts
events.ts
findings.ts
story.ts
trace.ts
types.ts
words.ts
years.ts

src/services/normalization/:
dates.ts
money.ts
normalize.ts

src/services/validation/:
validate.ts
import { ChevronDown, FileText } from 'lucide-react'
import { useId, useState } from 'react'
import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
import { cx } from '../../lib/cx'
import { RawFields } from './RawFields'

/** The filing reference attached to a figure. Opens the original record in place. */
export function SourceRef({ id, showDate = true }: { id: string; showDate?: boolean }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rows = rowsFor(id)
  const first = rows.at(-1)
  const repeated = repeatedNote(rows)

  if (!first) return <span className="t-caption">Filing {id} is not in the supplied data</span>

  return (
    <div className={cx('min-w-0', open && 'w-full')}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
      >
        <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
        <span className="sr-only">Source filing</span>
        <span className="font-mono font-medium" translate="no">
          {id}
        </span>
        {showDate && <span>filed {first.filedLabel}</span>}
        <ChevronDown aria-hidden="true" className={cx('size-3.5', open && 'rotate-180')} strokeWidth={1.6} />
      </button>
      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left">
        {repeated && <p className="t-caption">{repeated}</p>}
        {rows.map((row) => (
          <div key={row.index}>
            <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
            <RawFields record={row.raw} />
            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
          </div>
        ))}
        <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
          Show in all filings
        </a>
      </div>
    </div>
  )
}

export function SourceList({ ids, showDate }: { ids: readonly string[]; showDate?: boolean }) {
  if (!ids.length) return null
  return (
    <div className="flex flex-wrap items-start gap-2">
      {ids.map((id) => (
        <SourceRef key={id} id={id} showDate={showDate} />
      ))}
    </div>
  )
}
```

---

### 668. Claude

*2026-12-25 17:34:43 IST · saved record 1760 · model claude-sonnet-5-6*

<!-- noreasoning line=1760 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 669. Claude

*2026-12-25 17:34:43 IST · saved record 1761 · model claude-sonnet-5-6*

<!-- copy line=1761 part=0 field="text" bytes=175 fenced=0 -->
Before writing the traceability document, I'm checking each place that shows a figure for an actual route to its filing, so the document doesn't claim more than the page does.

---

### 670. Claude

*2026-12-25 17:34:44 IST · saved record 1762 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0213]`

`command`:

<!-- copy line=1762 part=0 field="input:command" bytes=445 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/src" && ls components/story components/chart; cat App.tsx components/story/Opening.tsx components/story/Money.tsx components/story/Changes.tsx components/story/RecordMap.tsx components/story/Closing.tsx 2>/dev/null; grep -n "Source\|sources\|filing" components/story/Timeline.tsx components/story/YearPanel.tsx components/story/FiguresTable.tsx components/chart/*.tsx 2>/dev/null | head -60; cat services/narrative/charts.ts
```

<!-- copy line=1762 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 671. Tool result

*2026-12-25 17:34:45 IST · saved record 1763*

Tool: **Bash** · call `[TOOL CALL 0213]`

<!-- copy line=1763 part=0.0 field="result" bytes=23004 fenced=1 -->
```text
components/chart:
MarginLine.tsx
YearBars.tsx
chartTheme.ts

components/story:
Changes.tsx
ChartBoundary.tsx
Charts.tsx
Checks.tsx
Closing.tsx
FiguresTable.tsx
FilingDetail.tsx
Filings.tsx
Footer.tsx
Header.tsx
Method.tsx
Money.tsx
Opening.tsx
RecordMap.tsx
Section.tsx
Timeline.tsx
YearPanel.tsx
YearPicker.tsx
import { useCallback, useEffect, useState } from 'react'
import { Checks } from './components/story/Checks'
import { Closing } from './components/story/Closing'
import { Filings } from './components/story/Filings'
import { Footer } from './components/story/Footer'
import { Header } from './components/story/Header'
import { Method } from './components/story/Method'
import { Money } from './components/story/Money'
import { Opening } from './components/story/Opening'
import { Timeline } from './components/story/Timeline'
import { story } from './data/story'
import { useArrivals } from './lib/useArrivals'

const initialYear = () => {
  const requested = new URLSearchParams(window.location.search).get('year')
  return story.years.some((y) => y.year === requested) ? requested! : (story.latest?.year ?? story.years.at(-1)?.year ?? '')
}

export function App() {
  const [year, setYear] = useState(initialYear)

  const selectYear = useCallback((next: string) => {
    setYear(next)
    const url = new URL(window.location.href)
    url.searchParams.set('year', next)
    window.history.replaceState(null, '', url)
  }, [])
  useArrivals(selectYear)

  // Printing should include what is folded away.
  useEffect(() => {
    const openAll = () => document.querySelectorAll('details').forEach((details) => (details.open = true))
    window.addEventListener('beforeprint', openAll)
    return () => window.removeEventListener('beforeprint', openAll)
  }, [])

  return (
    <>
      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Opening />
        <Money selected={year} onSelect={selectYear} />
        <Timeline />
        <Checks />
        <Closing />
        <Filings />
        <Method />
      </main>
      <Footer />
    </>
  )
}
import { CircleHelp, IndianRupee, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { companyName } from '../../data/filings'
import { story } from '../../data/story'
import { formatDate, formatInrShort } from '../../lib/format'
import { Badge } from '../ui/Badge'
import { SourceList, SourceRef } from '../ui/SourceRef'

function Answer({ icon: Icon, label, text, children }: { icon: LucideIcon; label: string; text: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 py-4 md:py-0">
      <dt className="flex items-center gap-2 text-sm text-muted">
        <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
        {label}
      </dt>
      <dd className="mt-2">
        <p className="text-ink">{text}</p>
        {children && <div className="mt-3">{children}</div>}
      </dd>
    </div>
  )
}

export function Opening() {
  const { headline, latest } = story
  const { revenue, profit, filing, year } = latest ?? { revenue: null, profit: null, filing: null, year: '' }

  return (
    <>
      <div className="container-story pt-8 md:pt-16">
        <h1 className="t-title" translate="no">{companyName}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
          {headline.incorporated && <span>Incorporated {formatDate(headline.incorporated)}</span>}
          <Badge>Fictional company and figures</Badge>
        </div>

        {revenue !== null && profit !== null && (
          <>
            <p className="t-display mt-8 max-w-3xl md:mt-10">
              In {year} it {profit >= 0 ? 'made' : 'lost'} <span className="whitespace-nowrap">{formatInrShort(Math.abs(profit))}</span>
              {profit >= 0 ? ' profit on ' : ' on '}
              <span className="whitespace-nowrap">{formatInrShort(revenue)}</span> of revenue.
            </p>
            <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
              {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
              {filing && <SourceRef id={filing} />}
            </div>
          </>
        )}
      </div>

      <div className="container-story py-8 md:py-12">
        <h2 className="sr-only">At a glance</h2>
        <dl className="grid divide-y divide-line border-t border-line pt-2 md:grid-cols-3 md:gap-8 md:divide-y-0 md:pt-6">
          <Answer icon={headline.rising ? TrendingUp : TrendingDown} label="Direction" text={headline.direction ?? 'There are not two comparable years to show a direction.'}>
            <SourceList ids={headline.directionSources} showDate={false} />
          </Answer>
          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord}>
            <a href="#money" className="hit-area text-sm font-medium">
              See year by year
            </a>
          </Answer>
          <Answer icon={CircleHelp} label="The records" text={headline.records}>
            <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
              See what needs checking
            </a>
          </Answer>
        </dl>
      </div>
    </>
  )
}
import { lazy, Suspense } from 'react'
import { story } from '../../data/story'
import { formatInrShort } from '../../lib/format'
import { KeepYears } from '../ui/KeepYears'
import { SourceList } from '../ui/SourceRef'
import { Changes } from './Changes'
import { ChartBoundary } from './ChartBoundary'
import { FiguresTable } from './FiguresTable'
import { Section } from './Section'
import { YearPanel } from './YearPanel'
import { YearPicker } from './YearPicker'

const Charts = lazy(() => import('./Charts'))

function ChartPlaceholder() {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Loading charts…</span>
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-72 rounded-field bg-surface md:h-80" />
      ))}
    </div>
  )
}

export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
  const year = story.years.find((y) => y.year === selected) ?? story.years.at(-1)
  if (!year) return null
  const spoken =
    year.revenue === null || year.profit === null
      ? `${year.year}: no accounts in the data`
      : `${year.year}: revenue ${formatInrShort(year.revenue)}, ${year.profit < 0 ? 'loss' : 'profit'} ${formatInrShort(Math.abs(year.profit))}`

  return (
    <Section id="money" title="Revenue and profit" intro={story.headline.moneyIntro}>
      <p aria-live="polite" className="sr-only">
        {spoken}
      </p>
      {story.charts.readingNotes.length > 0 && (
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
      <details className="mt-6">
        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">View as table</summary>
        <div className="mt-3">
          <FiguresTable />
        </div>
      </details>
    </Section>
  )
}
import { story } from '../../data/story'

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
import { CircleHelp, FilePenLine, Minus, Square, type LucideIcon } from 'lucide-react'
import { story } from '../../data/story'
import type { MapState } from '../../services/narrative/types'
import { cx } from '../../lib/cx'

const states: Record<MapState, { icon: LucideIcon; word: string; style: string }> = {
  filed: { icon: Square, word: 'Filed', style: 'bg-action-soft text-action [&_svg]:fill-current' },
  revised: { icon: FilePenLine, word: 'Revised', style: 'bg-action-soft text-action' },
  check: { icon: CircleHelp, word: 'Needs verification', style: 'bg-check-soft text-check' },
  absent: { icon: Minus, word: 'Missing', style: 'text-muted' },
}

const { recordMap, years } = story

type Cell = (typeof recordMap)[number]['cells'][number]

function Mark({ cell, label }: { cell: Cell; label: string }) {
  const { icon: Icon, word, style } = states[cell.state]
  const box = cx('mx-auto flex size-11 items-center justify-center rounded-control', style)
  const icon = <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
  return cell.filing ? (
    <a href={`#filing-${cell.filing}`} className={cx(box, 'hover:outline-1 hover:outline-action')} title={`${word}: ${cell.filing}`}>
      {icon}
      <span className="sr-only">
        {label} {cell.year}: {word}, filing {cell.filing}
      </span>
    </a>
  ) : (
    <span className={box} title={word}>
      {icon}
      <span className="sr-only">{word}</span>
    </span>
  )
}

export function RecordMap() {
  return (
    <figure>
      <figcaption className="t-subtitle">Which years have records</figcaption>

      {/* Wide screens: years across. Phones: years down, so nothing scrolls sideways. */}
      <table className="mt-3 hidden w-full table-fixed border-collapse md:table">
        <thead>
          <tr>
            <td className="w-32" />
            {years.map((y) => (
              <th key={y.year} scope="col" className="t-caption pb-1 font-normal">{y.year}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {recordMap.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="t-small text-left font-medium text-ink">{row.label}</th>
              {row.cells.map((cell) => (
                <td key={cell.year} className="p-0.5">
                  <Mark cell={cell} label={row.label} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <table className="mt-3 w-full border-collapse md:hidden">
        <thead>
          <tr>
            <th scope="col" className="t-caption text-left font-normal">Year</th>
            {recordMap.map((row) => (
              <th key={row.label} scope="col" className="t-caption font-normal">{row.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {years.map((y, i) => (
            <tr key={y.year}>
              <th scope="row" className="t-small t-num text-left font-normal">{y.year}</th>
              {recordMap.map((row) => (
                <td key={row.label} className="p-0.5">
                  <Mark cell={row.cells[i]!} label={row.label} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="t-caption mt-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="Key">
        {Object.values(states).map(({ icon: Icon, word, style }) => (
          <li key={word} className="flex items-center gap-1.5">
            <span className={cx('flex size-5 items-center justify-center rounded-control', style)}>
              <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </span>
            {word}
          </li>
        ))}
      </ul>
    </figure>
  )
}
import { story } from '../../data/story'
import { KeepYears } from '../ui/KeepYears'
import { SourceList } from '../ui/SourceRef'
import { Section } from './Section'

const Points = ({ items }: { items: string[] }) => (
  <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-muted">
    {items.map((item, index) => (
      <li key={index}>
        <KeepYears text={item} />
      </li>
    ))}
  </ul>
)

export function Closing() {
  const { facts, reading, checkFirst } = story.closing
  return (
    <Section id="summing-up" title="Summing up" width="reading">
      <h3 className="t-subtitle">What the filings show</h3>
      <ul className="mt-2 list-disc space-y-3 pl-5 marker:text-muted">
        {facts.map((fact) => (
          <li key={fact.text}>
            <p className="mb-2">
              <KeepYears text={fact.text} />
            </p>
            <SourceList ids={fact.sources} showDate={false} />
          </li>
        ))}
      </ul>

      <h3 className="t-subtitle mt-8">Our reading</h3>
      {reading.map((line) => (
        <p key={line} className="mt-2">
          <KeepYears text={line} />
        </p>
      ))}

      {checkFirst.length > 0 && (
        <>
          <h3 className="t-subtitle mt-8">Before relying on the trend, check</h3>
          <Points items={checkFirst} />
          <p className="mt-3">
            <a href="#checks" className="hit-area t-small font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
              See the detail
            </a>
          </p>
        </>
      )}
    </Section>
  )
}
components/story/Timeline.tsx:9:import { SourceList } from '../ui/SourceRef'
components/story/Timeline.tsx:70:          <SourceList ids={event.sources} />
components/story/Timeline.tsx:87:        <SourceList ids={chapter.sources} showDate={false} />
components/story/Timeline.tsx:118:        <SourceList ids={story.openingSources} showDate={false} />
components/story/Timeline.tsx:121:        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
components/story/YearPanel.tsx:6:import { SourceRef } from '../ui/SourceRef'
components/story/YearPanel.tsx:9:  const { revenue, profit, filing, status, original } = year
components/story/YearPanel.tsx:57:            <SourceRef id={original.filing} />
components/story/YearPanel.tsx:64:        {filing && <SourceRef key={filing} id={filing} />}
components/story/FiguresTable.tsx:28:              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? <a href={`#filing-${year.filing}`}>{year.filing}</a> : '—'}</td>
components/chart/YearBars.tsx:11:  /** Extra tooltip lines: exact value, how it was filed, which filing. */
/* The words around the charts, and the series they plot. All figures come from the engine. */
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
```

---

### 672. Claude

*2026-12-25 17:34:53 IST · saved record 1771 · model claude-sonnet-5-6*

<!-- noreasoning line=1771 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 673. Claude

*2026-12-25 17:34:53 IST · saved record 1772 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1772 part=0 field="thinking" bytes=178 fenced=1 -->
```text
Two small gaps turned up: the "no accounts for 2020-21" note cites no filing, and some chart wording says "needs checking" instead of "Needs verification". I'm fixing both now.


```

---

### 674. Claude

*2026-12-25 17:34:53 IST · saved record 1773 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0214]`

`command`:

<!-- copy line=1773 part=0 field="input:command" bytes=99 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -rniE "needs? checking|needs a check|check this" src tests scripts/qa
```

<!-- copy line=1773 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 675. Tool result

*2026-12-25 17:34:53 IST · saved record 1774*

Tool: **Bash** · call `[TOOL CALL 0214]`

<!-- copy line=1774 part=0.0 field="result" bytes=2620 fenced=1 -->
```text
src/components/chart/MarginLine.tsx:15:  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need checking.
src/components/story/Method.tsx:8:  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs checking.'],
src/components/story/Money.tsx:58:            {story.charts.unitsNote} On the charts, “?” needs checking, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
src/components/story/Opening.tsx:65:              See what needs checking
src/components/story/YearPicker.tsx:24:                <span className="sr-only">needs checking</span>
src/services/narrative/charts.ts:25:const caution = (p: Valued) => (p.flagged ? ' (needs checking)' : '')
src/services/narrative/charts.ts:42:      ? `From ${at(margin.low, signedPercent(margin.low.value))} to ${at(margin.high, signedPercent(margin.high.value))}.${flagged.length ? ` ${list(flagged)} comes from figures that need checking.` : ''}${gaps}`
src/services/narrative/charts.ts:56:    flagged: `${list(flagged)} needs checking`,
src/services/narrative/story.ts:26:    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs checking.' : ''}`
src/services/narrative/story.ts:47:    flaggedYears.length ? `${list(flaggedYears)} figures that need checking` : '',
src/services/narrative/years.ts:26:  if (year.status === 'flagged') return `${year.year} figures need checking`
src/styles/tokens.css:65:  --color-check: var(--rust-600); /* "needs checking" text */
tests/unit/charts.test.ts:46:    for (const name of ['2023-24', '2024-25']) expect(change(story, name)).toMatchObject({ revenue: null, profit: null, revenueBlocked: '2023-24 needs checking' })
tests/unit/narrative.test.ts:91:      '2023-24 figures need checking',
tests/unit/narrative.test.ts:97:    expect(flat(story.headline.direction)).toContain('Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking.')
tests/unit/narrative.test.ts:99:    expect(story.headline.records).toBe('2 things need checking and 1 year of accounts is missing.')
tests/unit/narrative.test.ts:108:  it('marks what needs checking', () => {
scripts/qa/check-story.mjs:105:await page.getByRole('link', { name: 'See what needs checking' }).click()
scripts/qa/check-story.mjs:107:report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs checking" moves focus to the section')
```

---

### 676. Claude

*2026-12-25 17:34:55 IST · saved record 1777 · model claude-sonnet-5-6*

<!-- noreasoning line=1777 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 677. Claude

*2026-12-25 17:34:58 IST · saved record 1778 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0215]`

`command`:

<!-- copy line=1778 part=0 field="input:command" bytes=1289 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -i 's/“?” needs checking/“?” needs verification/' src/components/story/Money.tsx && sed -i 's/>needs checking</>needs verification</' src/components/story/YearPicker.tsx && python - <<'EOF'
from pathlib import Path
p=Path('src/services/narrative/charts.ts'); s=p.read_text(encoding='utf-8')
old="if (year.status === 'missing') return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: [] }]"
assert old in s
new="""if (year.status === 'missing') {
      // Nothing to cite for the year itself, so cite the accounts either side of it.
      const around = [years.slice(0, i).findLast((y) => y.source), years.slice(i + 1).find((y) => y.source)]
      return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])) }]
    }"""
p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
EOF
npm run typecheck 2>&1 | tail -3; npm run lint 2>&1 | tail -3; npx vitest run --coverage 2>&1 | grep -v "^ *$" | tail -25; npm run build 2>&1 | tail -8; python scripts/audit/verify.py | tail -2; npm audit 2>&1 | tail -2; sha256sum data/raw/filings.json
```

<!-- copy line=1778 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "description": "Rerun all checks after fixes",
 "timeout": 300000
}
```

---

### 678. Tool result

*2026-12-25 17:35:55 IST · saved record 1780*

Tool: **Bash** · call `[TOOL CALL 0215]`

<!-- copy line=1780 part=0.0 field="result" bytes=2661 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b

> filesure-company-story@0.1.0 lint
> eslint .

  SourceRef.tsx    |      50 |    33.33 |   16.66 |   53.84 | 17-56             
 src/data          |   80.64 |    75.67 |      80 |   81.81 |                   
  filings.ts       |   78.57 |    75.67 |      80 |   78.94 | 65-68             
 src/lib           |   94.11 |      100 |      80 |     100 |                   
  cx.ts            |      50 |      100 |       0 |     100 |                   
 ...ices/anomalies |   98.43 |     87.5 |   95.23 |     100 |                   
  events.ts        |   97.61 |     82.5 |   93.75 |     100 | 4,43              
 ...ices/financial |     100 |    99.39 |     100 |     100 |                   
  years.ts         |     100 |     98.3 |     100 |     100 | 51                
 ...ices/narrative |   99.78 |    96.77 |     100 |     100 |                   
  charts.ts        |     100 |    95.31 |     100 |     100 | 71,86,92          
  events.ts        |     100 |    96.06 |     100 |     100 | 82,135,185        
  findings.ts      |     100 |    94.91 |     100 |     100 | 94,96,108         
  story.ts         |     100 |    98.05 |     100 |     100 | 40,112            
  words.ts         |     100 |    81.81 |     100 |     100 | 17-20             
  years.ts         |   98.64 |    98.01 |     100 |     100 | 33,39             
 ...ces/validation |     100 |    96.07 |     100 |     100 |                   
  validate.ts      |     100 |    96.07 |     100 |     100 | 48-49             
-------------------|---------|----------|---------|---------|-------------------
=============================== Coverage summary ===============================
Statements   : 97.88% ( 878/897 )
Branches     : 94.93% ( 863/909 )
Functions    : 95.94% ( 260/271 )
Lines        : 98.11% ( 626/638 )
================================================================================
dist/assets/app-B1lZ467d.css                                     35.16 kB │ gzip:   7.95 kB
dist/assets/designSystem-T9va1da7.js                              7.79 kB │ gzip:   2.88 kB
dist/assets/Charts-BWLempHj.js                                   26.34 kB │ gzip:   8.12 kB
dist/assets/main-AzfeqQzZ.js                                     35.99 kB │ gzip:  10.89 kB
dist/assets/app-LUj8vkEy.js                                     276.55 kB │ gzip:  87.86 kB
dist/assets/YearBars-B055hvFp.js                                429.24 kB │ gzip: 121.00 kB

[32m✓ built in 2.23s[39m
74/74 checks passed
found 0 vulnerabilities
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 679. Claude

*2026-12-25 17:35:57 IST · saved record 1788 · model claude-sonnet-5-6*

<!-- noreasoning line=1788 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 680. Claude

*2026-12-25 17:35:58 IST · saved record 1789 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0216]`

`command`:

<!-- copy line=1789 part=0 field="input:command" bytes=353 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && npx vitest run 2>&1 | grep -E "Test Files|Tests " ; node scripts/qa/check-story.mjs "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/p10" | grep -E "FAIL|passed|problem|^ok" | grep -vE "^ok" ; node scripts/qa/check-story.mjs | grep -c "^ok"; node scripts/qa/check-preview.mjs | tail -1
```

<!-- copy line=1789 part=0 field="input-rest" bytes=97 fenced=1 -->
```json
{
 "description": "Rerun unit tests and both browser suites on final build",
 "timeout": 600000
}
```

---

### 681. Tool result

*2026-12-25 17:41:03 IST · saved record 1790*

Tool: **Bash** · call `[TOOL CALL 0216]`

<!-- copy line=1790 part=0.0 field="result" bytes=96 fenced=1 -->
```text
 Test Files  10 passed (10)
      Tests  146 passed (146)
all checks passed
77
all checks passed
```

---

### 682. Claude

*2026-12-25 17:41:07 IST · saved record 1793 · model claude-sonnet-5-6*

<!-- noreasoning line=1793 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 683. Claude

*2026-12-25 17:41:07 IST · saved record 1794 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL CALL 0217]`

<!-- copy line=1794 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "bd7ffcvk6"
}
```

---

### 684. Tool result

*2026-12-25 17:41:07 IST · saved record 1795*

Tool: **TaskStop** · call `[TOOL CALL 0217]`

<!-- copy line=1795 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: bd7ffcvk6 (cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"bd7ffcvk6","task_type":"local_bash","command":"cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 685. Claude

*2026-12-25 17:41:08 IST · saved record 1796 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0218]`

`command`:

<!-- copy line=1796 part=0 field="input:command" bytes=172 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/src/services" && cat anomalies/scale.ts financial/duplicates.ts validation/validate.ts; grep -n "amounts\|unknown\|NaN\|not stated" anomalies/events.ts
```

<!-- copy line=1796 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 686. Tool result

*2026-12-25 17:41:08 IST · saved record 1797*

Tool: **Bash** · call `[TOOL CALL 0218]`

<!-- copy line=1797 part=0.0 field="result" bytes=9675 fenced=1 -->
```text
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
8:  // Two unknowns are not a match.
25:      return [{ code: 'loan-order', kind: 'possible', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
```

---

### 687. Claude

*2026-12-25 17:41:10 IST · saved record 1809 · model claude-sonnet-5-6*

<!-- noreasoning line=1809 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 688. Claude

*2026-12-25 17:41:10 IST · saved record 1810 · model claude-sonnet-5-6*

<!-- copy line=1810 part=0 field="text" bytes=94 fenced=0 -->
Writing the two new documents from the code just read, and updating the stale lines elsewhere.

---

### 689. Claude

*2026-12-25 17:41:32 IST · saved record 1811 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0219]`

`command`:

<!-- copy line=1811 part=0 field="input:command" bytes=10953 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > docs/DATA_QUALITY.md <<'EOF'
# Data quality

How the page finds, classifies and handles problems in the filing data. The findings on the current dataset are also recorded, with audit detail, in [DATA_ISSUES.md](DATA_ISSUES.md).

## Classifications

| Shown as | Meaning |
|---|---|
| Confirmed in the records | The supplied records themselves show it. It says nothing about why. |
| Needs verification | Something is unusual or does not fit. The data cannot show that it is wrong. |
| Missing information | The data does not include it. That does not prove it was never filed. |

No finding alleges wrongdoing or non-compliance. There is no quality score or percentage.

## Findings on the supplied dataset

| Finding | Classification | Filings | What the page does |
|---|---|---|---|
| Loan repaid before it was registered | Needs verification | S1190, S1102 | Shows both dates as filed; draws no conclusion about what is owed |
| 2023-24 figures far below neighbouring years | Needs verification | S1239 (with S1204, S1266) | Shows the figure as filed; no one-year growth into or out of the year |
| First financial year probably short | Needs verification | S1014 | Labels growth from that year |
| No accounts for 2020-21 | Missing information | S1129, S1171 (either side) | Leaves a gap, never zero; no growth across it |
| Annual returns for three years only | Missing information | S1015, S1043, S1205 | Shows shareholders for those years only |
| Profit basis, revenue definition, year months and event dates not stated | Missing information | All accounts | Says "Profit" and "Filed on"; assumes April to March |
| One date written as 29/10/2019 | Confirmed | S1081 | Reads it as day, month, year; shows the original |
| Accounts in rupees, lakhs and crores | Confirmed | All accounts | Converts each by its own unit; keeps the filed number |
| S1081 listed twice with identical content | Confirmed | S1081 | Counts once; keeps both rows |
| 2021-22 accounts revised | Confirmed | S1166, S1171 | Uses S1171; keeps S1166 and links them |

The loan conflict is "Needs verification" rather than "Confirmed": the date order is certainly as filed, but the records may describe two separate loans.

Re-checking the dataset for this work found no problem that was not already in the audit register.

## Rules

Each rule applies to any data in the same shape, not only this file.

| Case | Rule | Classification |
|---|---|---|
| Same ID, same content | Counted once; every row kept | Confirmed |
| Same ID, different content | All kept | Confirmed |
| Different IDs, same content | All kept | Needs verification |
| Accounts marked revised | Used instead of earlier accounts for that year | Confirmed |
| Two sets for one year, none marked revised | Later one used, and said so | Needs verification |
| Competing accounts that cannot be ordered | No figure used | Confirmed |
| Financial year with no accounts | Gap | Missing information |
| Required value absent | Left empty | Missing information |
| Value present but unusable | Left empty | Confirmed |
| Unreadable or impossible date | Shown as written; left out of the timeline | Confirmed |
| Non-standard but readable date | Read as day, month, year | Confirmed |
| Record without an ID, type or date, or not a record at all | Listed as written; nothing drawn from it | Confirmed |
| Unknown filing type | Listed; not interpreted | Confirmed |
| Revenue 10 times or more out of line with its neighbours | Flagged; no one-year growth into or out of it | Needs verification |
| Negative or zero revenue | Shown as filed; no margin or growth from it | Needs verification |
| Repayment dated before every matching loan | Both shown; no conclusion | Needs verification |
| Repayment with no matching loan | Shown on its own | Missing information |
| Director records that do not fit together | All kept | Confirmed |

A loan is matched only when lender and amount are both known and equal, and the dates are readable.

## Where it lives

- Detection: `src/services/validation`, `normalization`, `financial`, `anomalies`
- Wording and classification: `src/services/narrative/findings.ts` (every engine code has an entry, enforced by its type)
- Display: `src/components/story/Checks.tsx`
- Tests: `tests/unit/quality.test.ts`, `rules.test.ts`, `parsing.test.ts`, `evidence.test.ts`

## Limits

- Only the supplied data file is available. No value can be checked against the original documents.
- The unusual-value check looks at revenue only. A doubtful profit in a year with ordinary revenue would not be flagged.
- The 10-times threshold is a judgement. Smaller errors pass unnoticed.
- Date-order checks cover loans and directors. Filing dates are not compared with the incorporation date or the year they report.
- A filing delay is not treated as a finding.
EOF
cat > docs/SOURCE_TRACEABILITY.md <<'EOF'
# Source traceability

How a figure, finding or timeline entry on the page leads to the record it came from.

A "source" is a record in the supplied data file (`data/raw/filings.json`, kept unchanged). The page does not have, and does not link to, the documents filed with the Ministry of Corporate Affairs.

## Two identifiers

- **Filing ID** (`S1081`): how a reader refers to a record. It is not unique in this file.
- **Row number**: position in the file, always unique. Used to link to one particular record.

## Routes to the source

| Where | Route |
|---|---|
| Opening profit sentence and direction | Source reference showing the filing |
| Year panel | Source reference for the year, and for the original when revised. Exact rupees and the number as filed |
| Chart tooltip | Names the filing |
| Notes above the charts | Source references. The missing-year note cites the accounts either side |
| Change-from-the-year-before table | Filing links for both years compared |
| Figures table | Filing link per year |
| Record map | Each filled cell links to its filing |
| Timeline entries, chapters, opening paragraphs | Source references |
| Findings | Source references for every filing involved |
| Summing up | Source references under each fact |
| Filing list | The record itself |

A source reference opens the record in place and offers "Show in all filings".

## From a record back to the story

An opened record in the filing list shows:

- **As filed:** the original fields, unaltered
- **Read by this page:** the parsed date and the amounts in rupees, only where the record has them
- **Related records:** repeat, revision or original, linked by row
- **Findings about this record**, with classification
- **Used on this page:** the years and timeline entries drawn from it

Following a link opens and focuses its target. A link to a year's figures also selects that year.

## Special cases

- **Repeated filing:** a link by ID opens both rows; each says which one is counted.
- **Revision:** the original and revised records link to each other. Only the revised figures are used.
- **Missing values:** shown as absent, never as zero.
- **A record with no ID:** the finding links to it by its position in the file.
- **An ID that is not in the data:** the page says so and offers no link.

## Not linked individually

- The one-line summary above each chart and the introduction to the money section state years and amounts without their own source link. The year buttons beside the charts give the filing for any year.
- "Our reading" and "Before relying on the trend, check" in Summing up are explanation; the second links to the findings, which cite the filings.

## Verification

`tests/unit/quality.test.ts` checks that every filing cited by a finding exists, that money facts and chapters carry sources, and the record-to-record and record-to-page links. `scripts/qa/check-story.mjs` follows the routes in Edge. `python scripts/audit/verify.py` checks the audit figures against the raw file.
EOF
python - <<'EOF'
from pathlib import Path
def sub(path, old, new):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert old in s,(path,old); p.write_text(s.replace(old,new,1),encoding='utf-8',newline='\n')
sub('docs/DATA_ISSUES.md','| Confirmed (order); cause Possible |','| Needs verification (date order is as filed; cause open) |')
d='docs/DATA_FLOW.md'
sub(d,'buildIssues        "Check before relying on this"','buildFindings      "Check before relying on this"\n│     ├ buildFilingDetails what each record was used for')
sub(d,'(in every timeline entry and issue)','(in every timeline entry and finding)')
sub(d,'(in engine issues and filing notes)','(in engine issues, findings and filing details)')
sub(d,'`story.recordMap`, `story.issues`, `story.notes`','`story.recordMap`, `story.findings`')
sub(d,'listed under smaller notes','reported as a finding')
sub('docs/TECHNICAL_ARCHITECTURE.md','timeline, chapters, issues','timeline, chapters, findings, record links')
a='docs/ASSIGNMENT_COMPLIANCE.md'
s=Path(a).read_text(encoding='utf-8')
line=next(l for l in s.split('\n') if l.startswith('| M4 |'))
sub(a,line,'| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |')
g='PROJECT_PROGRESS.md'
sub(g,'| 10-15 | Titles not yet provided | Not started |','| 10 | Data quality, anomaly detection and source traceability | Delivered; awaiting approval |\n| 11-15 | Titles not yet provided | Not started |')
sub(g,'## Pre-Phase 10 output','''## Phase 10 output

- Findings in three groups (needs verification, missing, confirmed), each with what was found, why it matters, what the page does, what would settle it and its source records
- Filing records show filed values, values as read, related records, findings and where they are used; links work in both directions
- Loan repaid before registration reclassified from confirmed to needs verification
- src/services/narrative/findings.ts and trace.ts (replace the earlier issue list), src/components/story/FilingDetail.tsx, src/lib/useArrivals.ts
- tests/unit/quality.test.ts; traceability checks added to scripts/qa/check-story.mjs
- docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md
- No new dataset problems found beyond the audit register

## Pre-Phase 10 output''')
sub(g,'## Testing results\n\n','## Testing results\n\nPhase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.\n\n')
EOF
git status --short; git diff --stat | tail -3; grep -n "M4\|Partly" docs/ASSIGNMENT_COMPLIANCE.md
```

<!-- copy line=1811 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "description": "Write Phase 10 documents and update stale ones"
}
```

---

### 690. Tool result

*2026-12-25 17:41:37 IST · saved record 1817*

Tool: **Bash** · call `[TOOL CALL 0219]`

<!-- copy line=1817 part=0.0 field="result" bytes=1664 fenced=1 -->
```text
 M PROJECT_PROGRESS.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DATA_FLOW.md
 M docs/DATA_ISSUES.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/chart/YearBars.tsx
 M src/components/story/Checks.tsx
 M src/components/story/Closing.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Money.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/components/story/YearPicker.tsx
 M src/components/ui/Badge.tsx
 M src/components/ui/SourceRef.tsx
 M src/services/anomalies/events.ts
 M src/services/narrative/chapters.ts
 M src/services/narrative/charts.ts
 D src/services/narrative/issues.ts
 M src/services/narrative/story.ts
 M src/services/narrative/types.ts
 M tests/unit/evidence.test.ts
 M tests/unit/narrative.test.ts
 M tests/unit/robustness.test.ts
?? docs/DATA_QUALITY.md
?? docs/SOURCE_TRACEABILITY.md
?? src/components/story/FilingDetail.tsx
?? src/lib/useArrivals.ts
?? src/services/narrative/findings.ts
?? src/services/narrative/trace.ts
?? tests/unit/quality.test.ts
 tests/unit/narrative.test.ts          |   2 +-
 tests/unit/robustness.test.ts         |   2 +-
 27 files changed, 256 insertions(+), 194 deletions(-)
31:| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
38:| M11 | Looks like FileSure | Partly. Uses tokens from the careers site; the main site was not seen |
39:| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
```

---

### 691. Claude

*2026-12-25 17:41:43 IST · saved record 1821 · model claude-sonnet-5-6*

<!-- noreasoning line=1821 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 692. Claude

*2026-12-25 17:41:47 IST · saved record 1822 · model claude-sonnet-5-6*

<!-- copy line=1822 part=0 field="text" bytes=3836 fenced=0 -->
Phase 10 is built and ready for your review. I haven't committed it and haven't started Phase 11.

**Findings (10)**

| Classification | Finding | Filings |
|---|---|---|
| Needs verification | Loan repayment dated before registration | S1190, S1102 |
| Needs verification | 2023-24 figures far below neighbouring years | S1239, S1204, S1266 |
| Needs verification | First year probably short | S1014 |
| Missing information | No accounts for 2020-21 | S1129, S1171 (years either side) |
| Missing information | Annual returns for three years only | S1015, S1043, S1205 |
| Missing information | Profit basis, revenue definition, year months and event dates not stated | all accounts |
| Confirmed | One date written `29/10/2019` | S1081 |
| Confirmed | Accounts filed in three different units | all accounts |
| Confirmed | Same record listed twice | S1081 |
| Confirmed | 2021-22 accounts revised | S1166, S1171 |

- **One judgement to check:** I moved the loan conflict from "confirmed" to "needs verification". The dates are as filed, but they could belong to two separate loans.
- **Handling:** nothing is corrected, filled in or removed. Each finding says what was found, why it matters, what the page does, what would settle it (where something would) and which records it comes from.
- **Traceability:** you can go from a finding or figure to its filing record and back to the finding, chart year or timeline entry. Each record shows its original fields, the values as read and its related records.
- **New dataset issues:** none beyond the existing audit register.

**Changes**
- **Rules and wording:** [findings.ts](../../src/services/narrative/findings.ts) and [trace.ts](../../src/services/narrative/trace.ts) replace the old issue list.
- **Page:** [Checks.tsx](../../src/components/story/Checks.tsx) is reorganised, [FilingDetail.tsx](../../src/components/story/FilingDetail.tsx) is new, and [useArrivals.ts](../../src/lib/useArrivals.ts) opens whatever a link points to.
- **Tests:** [quality.test.ts](../../tests/unit/quality.test.ts) is new, and the browser checks now follow the source links.
- **Documents:** [DATA_QUALITY.md](../../docs/DATA_QUALITY.md) and [SOURCE_TRACEABILITY.md](../../docs/SOURCE_TRACEABILITY.md) are new. I updated [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md) and the stale lines in four other documents.

**Test results**

| Check | Result |
|---|---|
| Typecheck, lint | clean |
| Unit tests | 146 passed |
| Coverage | 98% lines, 95% branches |
| Production build | succeeded |
| Audit verifier | 74/74 |
| npm audit | 0 vulnerabilities |
| Story browser checks (Edge, 360–1920px) | 77 passed |
| Preview browser checks | passed |

One new test failed on its first run because its ID pattern was wrong; the app was fine.

**What I saw on screen**
- **Desktop and mobile:** the three groups are easy to scan, and each status has an icon and words as well as colour. I saw no clipping or sideways scrolling.
- **Fixed:** a stray capital in "Affects All accounts".

Screenshots are in `[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p10\`; start with `checks-1280.png`, `checks-390.png` and `record-390.png`.

**Remaining limitations**
- The page has only the supplied data file, so no value can be checked against the original filings.
- The unusual-value check looks at revenue only, and only at differences of 10 times or more.
- The one-line chart summaries and the money section's introduction have no source link of their own. The year buttons give the filing for each year.
- Not tested: Firefox, Safari, real devices, a screen reader, Lighthouse or printing.

The corrections from the privacy audit are also still waiting for your decision.

Do you approve Phase 10, and should I commit these changes locally on `main`, without pushing?

---

### 693. User

*2026-12-25 17:42:56 IST · saved record 1825*

<!-- copy line=1825 part=0 field="text" bytes=1151 fenced=1 -->
```text


<pasted_content id="99dc">
Phase 10 is approved. You may commit the implementation locally on `main`, without pushing.

Before committing:

1. Review the complete Git diff, including untracked files.
2. Confirm the original `data/raw/filings.json` has not been modified.
3. Verify that no secrets, credentials, personal information, local paths or temporary screenshots are included.
4. Check that all Phase 10 implementation, tests and documentation are included.
5. Confirm Phase 8 and Phase 9 functionality remains intact.
6. Review the exact changes to the four existing documentation files.

If everything is clean, stage only the intended Phase 10 files and create this commit:

`feat: add data quality and source traceability`

After committing, report:
- Commit hash.
- Files included.
- Git author.
- Git status.
- Confirmation that no remote was added and nothing was pushed.
- Final test results.

Do not begin Phase 11 or deploy the project.

Keep the outstanding public-repository privacy audit separate. Do not rewrite Git history or remove AI development evidence without approval.

STOP after the commit.
</pasted_content id="99dc">

```

---

### 694. Claude

*2026-12-25 17:43:00 IST · saved record 1830 · model claude-sonnet-5-6*

<!-- noreasoning line=1830 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 695. Claude

*2026-12-25 17:43:00 IST · saved record 1831 · model claude-sonnet-5-6*

<!-- copy line=1831 part=0 field="text" bytes=101 fenced=0 -->
I'll start with the full diff, the untracked files and the raw-data checks before anything is staged.

---

### 696. Claude

*2026-12-25 17:43:02 IST · saved record 1832 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0220]`

`command`:

<!-- copy line=1832 part=0 field="input:command" bytes=542 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git branch --show-current && git log --oneline && echo "--- remotes:" && git remote -v && echo "--- staged:" && git diff --cached --stat && echo "--- status:" && git status --porcelain --untracked-files=all && echo "--- raw:" && git diff --stat HEAD -- data/raw/filings.json && sha256sum data/raw/filings.json && git show HEAD:data/raw/filings.json | sha256sum && git log --oneline -- data/raw/filings.json && echo "--- numstat:" && git diff --numstat && echo "--- docs diff:" && git diff -- PROJECT_PROGRESS.md docs/
```

<!-- copy line=1832 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Inspect repository state, raw data integrity and documentation diff"
}
```

---

### 697. Claude

*2026-12-25 17:43:02 IST · saved record 1833 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0221]`

<!-- copy line=1833 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && git diff -- src/",
 "description": "Show the source code diff"
}
```

---

### 698. Claude

*2026-12-25 17:43:02 IST · saved record 1834 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0222]`

<!-- copy line=1834 part=0 field="input-rest" bytes=121 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && git diff -- tests/ scripts/",
 "description": "Show the test and script diff"
}
```

---

### 699. Tool result

*2026-12-25 17:43:04 IST · saved record 1841*

Tool: **Bash** · call `[TOOL CALL 0220]`

<!-- copy line=1841 part=0.0 field="result" bytes=11575 fenced=1 -->
```text
main
630d3fe docs: update project progress and assignment compliance
96b17fc Initial implementation: company intelligence story and financial analysis
--- remotes:
--- staged:
--- status:
 M PROJECT_PROGRESS.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DATA_FLOW.md
 M docs/DATA_ISSUES.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M scripts/qa/check-story.mjs
 M src/App.tsx
 M src/components/chart/YearBars.tsx
 M src/components/story/Checks.tsx
 M src/components/story/Closing.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Money.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Timeline.tsx
 M src/components/story/YearPicker.tsx
 M src/components/ui/Badge.tsx
 M src/components/ui/SourceRef.tsx
 M src/services/anomalies/events.ts
 M src/services/narrative/chapters.ts
 M src/services/narrative/charts.ts
 D src/services/narrative/issues.ts
 M src/services/narrative/story.ts
 M src/services/narrative/types.ts
 M tests/unit/evidence.test.ts
 M tests/unit/narrative.test.ts
 M tests/unit/robustness.test.ts
?? docs/DATA_QUALITY.md
?? docs/SOURCE_TRACEABILITY.md
?? src/components/story/FilingDetail.tsx
?? src/lib/useArrivals.ts
?? src/services/narrative/findings.ts
?? src/services/narrative/trace.ts
?? tests/unit/quality.test.ts
--- raw:
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *-
96b17fc Initial implementation: company intelligence story and financial analysis
--- numstat:
14	1	PROJECT_PROGRESS.md
1	1	docs/ASSIGNMENT_COMPLIANCE.md
5	4	docs/DATA_FLOW.md
1	1	docs/DATA_ISSUES.md
1	1	docs/TECHNICAL_ARCHITECTURE.md
45	0	scripts/qa/check-story.mjs
5	3	src/App.tsx
1	1	src/components/chart/YearBars.tsx
75	46	src/components/story/Checks.tsx
11	1	src/components/story/Closing.tsx
1	1	src/components/story/FiguresTable.tsx
7	11	src/components/story/Filings.tsx
1	1	src/components/story/Money.tsx
2	2	src/components/story/RecordMap.tsx
7	3	src/components/story/Timeline.tsx
1	1	src/components/story/YearPicker.tsx
4	4	src/components/ui/Badge.tsx
1	1	src/components/ui/SourceRef.tsx
1	1	src/services/anomalies/events.ts
2	1	src/services/narrative/chapters.ts
5	1	src/services/narrative/charts.ts
0	84	src/services/narrative/issues.ts
20	12	src/services/narrative/story.ts
38	6	src/services/narrative/types.ts
5	4	tests/unit/evidence.test.ts
1	1	tests/unit/narrative.test.ts
1	1	tests/unit/robustness.test.ts
--- docs diff:
diff --git a/PROJECT_PROGRESS.md b/PROJECT_PROGRESS.md
index a6791a7..728ae1d 100644
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
@@ -50,7 +50,8 @@ Technical
 | 9 | Financial charts and visual storytelling | Approved |
 | Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
 | Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
-| 10-15 | Titles not yet provided | Not started |
+| 10 | Data quality, anomaly detection and source traceability | Delivered; awaiting approval |
+| 11-15 | Titles not yet provided | Not started |
 
 ## Assignment compliance (25 Dec 2026)
 
@@ -58,6 +59,16 @@ Technical
 - The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
 - Missing for submission: brief review, deployment, README, device and screen reader testing
 
+## Phase 10 output
+
+- Findings in three groups (needs verification, missing, confirmed), each with what was found, why it matters, what the page does, what would settle it and its source records
+- Filing records show filed values, values as read, related records, findings and where they are used; links work in both directions
+- Loan repaid before registration reclassified from confirmed to needs verification
+- src/services/narrative/findings.ts and trace.ts (replace the earlier issue list), src/components/story/FilingDetail.tsx, src/lib/useArrivals.ts
+- tests/unit/quality.test.ts; traceability checks added to scripts/qa/check-story.mjs
+- docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md
+- No new dataset problems found beyond the audit register
+
 ## Pre-Phase 10 output
 
 - Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
@@ -155,6 +166,8 @@ Technical
 
 ## Testing results
 
+Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
+
 Documentation review (25 Dec 2026): 130 unit tests passed; coverage of loaded files 99% lines, 96% branches; build succeeded; npm audit found no vulnerabilities.
 
 Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.
diff --git a/docs/ASSIGNMENT_COMPLIANCE.md b/docs/ASSIGNMENT_COMPLIANCE.md
index bac61a1..fb85da7 100644
--- a/docs/ASSIGNMENT_COMPLIANCE.md
+++ b/docs/ASSIGNMENT_COMPLIANCE.md
@@ -28,7 +28,7 @@ The posting's daily work mentions checking work "on desktop and phone" and clear
 | M1 | Plain-language headline summary | Done. The data does not say what the company does, so the page does not either |
 | M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
 | M3 | Dated timeline of events | Done |
-| M4 | Data problems visible, confirmed separated from possible | Partly. The calculation layer separates them, but the page marks problems "Needs checking" or "Not in the data" and never "Confirmed" |
+| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
 | M5 | Figures traceable to filing, with original value and unit | Done |
 | M6 | Revised accounts used, original visible | Done |
 | M7 | Duplicate counted once, both viewable | Done |
diff --git a/docs/DATA_FLOW.md b/docs/DATA_FLOW.md
index 9558ee1..a120dae 100644
--- a/docs/DATA_FLOW.md
+++ b/docs/DATA_FLOW.md
@@ -23,7 +23,8 @@ data/raw/filings.json   (bundled at build time)
 │     ├ buildChartStory    chart summaries, notes, year-on-year rows
 │     ├ buildEvents        timeline entries
 │     ├ buildChapters      grouping
-│     ├ buildIssues        "Check before relying on this"
+│     ├ buildFindings      "Check before relying on this"
+│     ├ buildFilingDetails what each record was used for
 │     └ headline, opening, record map, filing notes, closing
 │   = Story                       src/data/story.ts
 │
@@ -35,7 +36,7 @@ data/raw/filings.json   (bundled at build time)
 
 Path B exists so the reader sees the original record, not our version of it. It does not require a record to pass validation, so a damaged one is still listed. It takes one thing from Path A: whether repeated rows are identical.
 
-The two are joined by the **filing ID** (in every timeline entry and issue) and the **row number** (in engine issues and filing notes). The ID is not unique in the file; the row is.
+The two are joined by the **filing ID** (in every timeline entry and finding) and the **row number** (in engine issues, findings and filing details). The ID is not unique in the file; the row is.
 
 ## What each section reads
 
@@ -44,7 +45,7 @@ The two are joined by the **filing ID** (in every timeline entry and issue) and
 | Opening | `story.headline`, `story.latest`, company name |
 | Revenue and profit | `story.years`, `story.charts`, `story.headline.moneyIntro`, event counts from `story.chapters` |
 | Timeline | `story.opening`, `story.chapters` |
-| Checks | `story.recordMap`, `story.issues`, `story.notes` |
+| Checks | `story.recordMap`, `story.findings` |
 | Summing up | `story.closing` |
 | All filings | `filingRows`, `story.filingNotes` |
 | Method, header, footer | fixed text, dataset note |
@@ -55,7 +56,7 @@ The only value that changes while the page is open is the selected year: `?year=
 
 - Entries come from `FinancialSummary`: filings (registration, shares, loans, directors), shareholder counts, years (results, revisions, gaps) and loan-order issues.
 - A year's results are placed at 31 March of that year; other events at their filing date.
-- Filings with an unreadable date are left out of the timeline and listed under smaller notes.
+- Filings with an unreadable date are left out of the timeline and reported as a finding.
 - Chapters depend on the first profitable year and the first missing year.
 - Links from the year panel rely on anchors named `events-{year}`.
 
diff --git a/docs/DATA_ISSUES.md b/docs/DATA_ISSUES.md
index 4671740..75c81ca 100644
--- a/docs/DATA_ISSUES.md
+++ b/docs/DATA_ISSUES.md
@@ -11,7 +11,7 @@
 | DQ-04 | No accounts for 2020-21 | none | Gap | High | Confirmed absent from dataset | Show a labelled gap; no one-year growth across it | Yes |
 | DQ-05 | 2021-22 accounts revised | S1166, S1171 | Confirmed | Medium | High that S1171 revises S1166 (same form and year, marked Revised, filed later) | Use S1171; show both and the differences | Yes |
 | DQ-06 | 2023-24 figures far below neighbouring years | S1239 | Possible | High | Medium that the unit is wrong | Keep as filed, flag, withhold growth into and out of the year | Yes, prominently |
-| DQ-07 | Loan repaid before it was registered | S1190, S1102 | Confirmed (order); cause Possible | High | Order confirmed; cause unknown | Keep dates; say outcome cannot be determined | Yes |
+| DQ-07 | Loan repaid before it was registered | S1190, S1102 | Needs verification (date order is as filed; cause open) | High | Order confirmed; cause unknown | Keep dates; say outcome cannot be determined | Yes |
 | DQ-08 | Annual returns for only 2016-17, 2017-18, 2022-23 | S1015, S1043, S1205 | Gap | Low | Absent from this dataset, which may be a selection | Show shareholders only for those years | Brief mention |
 | DQ-09 | 2019-20 accounts filed 287 days after year end; most others 210–214 | S1129 (S1171, the revision, 259) | Note | Info | Confirmed timing | No claim of lateness | No |
 | DQ-10 | ID order disagrees with date order | S1190; also S1129 vs S1130–S1131 | Note | Low | ID numbering rules unknown | Supporting hint for DQ-07 only | No |
diff --git a/docs/TECHNICAL_ARCHITECTURE.md b/docs/TECHNICAL_ARCHITECTURE.md
index 5895fdf..d652c0e 100644
--- a/docs/TECHNICAL_ARCHITECTURE.md
+++ b/docs/TECHNICAL_ARCHITECTURE.md
@@ -28,7 +28,7 @@ src/services/validation/   is each record usable?
 src/services/normalization/ dates to ISO, money to integer rupees
 src/services/financial/    duplicates, version choice, years, growth, summary
 src/services/anomalies/    scale outliers, loan order, board consistency
-src/services/narrative/    plain-English sentences, timeline, chapters, issues
+src/services/narrative/    plain-English sentences, timeline, chapters, findings, record links
 src/components/story/      page sections
 src/components/ui/         small shared pieces
 src/components/chart/      bar and line charts and their theme
```

---

### 700. Tool result

*2026-12-25 17:43:04 IST · saved record 1843*

Tool: **Bash** · call `[TOOL CALL 0221]`

<!-- copy line=1843 part=0.0 field="result" bytes=2226 fenced=1 -->
```text
<persisted-output>
Output too large (37.2KB). Full output saved to: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\b0z59z1n8.txt

Preview (first 2KB):
diff --git a/src/App.tsx b/src/App.tsx
index 01837a8..6dc8158 100644
--- a/src/App.tsx
+++ b/src/App.tsx
@@ -1,4 +1,4 @@
-import { useEffect, useState } from 'react'
+import { useCallback, useEffect, useState } from 'react'
 import { Checks } from './components/story/Checks'
 import { Closing } from './components/story/Closing'
 import { Filings } from './components/story/Filings'
@@ -9,6 +9,7 @@ import { Money } from './components/story/Money'
 import { Opening } from './components/story/Opening'
 import { Timeline } from './components/story/Timeline'
 import { story } from './data/story'
+import { useArrivals } from './lib/useArrivals'
 
 const initialYear = () => {
   const requested = new URLSearchParams(window.location.search).get('year')
@@ -18,12 +19,13 @@ const initialYear = () => {
 export function App() {
   const [year, setYear] = useState(initialYear)
 
-  const selectYear = (next: string) => {
+  const selectYear = useCallback((next: string) => {
     setYear(next)
     const url = new URL(window.location.href)
     url.searchParams.set('year', next)
     window.history.replaceState(null, '', url)
-  }
+  }, [])
+  useArrivals(selectYear)
 
   // Printing should include what is folded away.
   useEffect(() => {
diff --git a/src/components/chart/YearBars.tsx b/src/components/chart/YearBars.tsx
index 5b591d7..c35aa20 100644
--- a/src/components/chart/YearBars.tsx
+++ b/src/components/chart/YearBars.tsx
@@ -27,7 +27,7 @@ const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−'
 
 function describe(value: number | null, flagged?: boolean) {
   if (value === null) return 'No accounts in the data'
-  return `${formatInrShort(value)}${flagged ? ', needs checking' : ''}`
+  return `${formatInrShort(value)}${flagged ? ', needs verification' : ''}`
 }
 
 /*
diff --git a/src/components/story/Checks.tsx b/src/components/story/Checks.tsx
index a212878..889f6bf 100644
--- a/src/components/story/Checks.tsx
+++ b/src/components/story/Checks.tsx
...
</persisted-output>
```

**Full output**, from the separately saved file [b0z59z1n8.txt](../assets/tool-outputs/b0z59z1n8.txt):

<!-- copy line=1843 part=0.0 field="saved-output:b0z59z1n8.txt" bytes=38102 fenced=1 -->
```text
diff --git a/src/App.tsx b/src/App.tsx
index 01837a8..6dc8158 100644
--- a/src/App.tsx
+++ b/src/App.tsx
@@ -1,4 +1,4 @@
-import { useEffect, useState } from 'react'
+import { useCallback, useEffect, useState } from 'react'
 import { Checks } from './components/story/Checks'
 import { Closing } from './components/story/Closing'
 import { Filings } from './components/story/Filings'
@@ -9,6 +9,7 @@ import { Money } from './components/story/Money'
 import { Opening } from './components/story/Opening'
 import { Timeline } from './components/story/Timeline'
 import { story } from './data/story'
+import { useArrivals } from './lib/useArrivals'
 
 const initialYear = () => {
   const requested = new URLSearchParams(window.location.search).get('year')
@@ -18,12 +19,13 @@ const initialYear = () => {
 export function App() {
   const [year, setYear] = useState(initialYear)
 
-  const selectYear = (next: string) => {
+  const selectYear = useCallback((next: string) => {
     setYear(next)
     const url = new URL(window.location.href)
     url.searchParams.set('year', next)
     window.history.replaceState(null, '', url)
-  }
+  }, [])
+  useArrivals(selectYear)
 
   // Printing should include what is folded away.
   useEffect(() => {
diff --git a/src/components/chart/YearBars.tsx b/src/components/chart/YearBars.tsx
index 5b591d7..c35aa20 100644
--- a/src/components/chart/YearBars.tsx
+++ b/src/components/chart/YearBars.tsx
@@ -27,7 +27,7 @@ const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−'
 
 function describe(value: number | null, flagged?: boolean) {
   if (value === null) return 'No accounts in the data'
-  return `${formatInrShort(value)}${flagged ? ', needs checking' : ''}`
+  return `${formatInrShort(value)}${flagged ? ', needs verification' : ''}`
 }
 
 /*
diff --git a/src/components/story/Checks.tsx b/src/components/story/Checks.tsx
index a212878..889f6bf 100644
--- a/src/components/story/Checks.tsx
+++ b/src/components/story/Checks.tsx
@@ -1,41 +1,72 @@
 import { ChevronDown } from 'lucide-react'
 import { story } from '../../data/story'
-import type { Issue } from '../../services/narrative/types'
+import type { Classification, Finding } from '../../services/narrative/types'
+import { KeepYears } from '../ui/KeepYears'
 import { StatusBadge } from '../ui/Badge'
 import { SourceList } from '../ui/SourceRef'
 import { RecordMap } from './RecordMap'
 import { Section } from './Section'
 
-const summaryStyle = 'flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden'
-const chevron = <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
+const groups: Array<{ key: Classification; status: 'check' | 'missing' | 'confirmed'; meaning: string }> = [
+  { key: 'verify', status: 'check', meaning: 'Something looks unusual or does not fit. The data cannot show that it is wrong.' },
+  { key: 'missing', status: 'missing', meaning: 'The data does not include it. That does not prove it was never filed.' },
+  { key: 'confirmed', status: 'confirmed', meaning: 'The records themselves show this.' },
+]
 
-function IssueItem({ issue }: { issue: Issue }) {
+function Item({ finding }: { finding: Finding }) {
   const parts = [
-    ['What we see', issue.see],
-    ['Why it matters', issue.matters],
-    ['What this page does', issue.handling],
-    ['To confirm', issue.confirm],
-  ] as const
+    ['What was found', finding.found],
+    ['Why it matters', finding.matters],
+    ['What this page does', finding.handling],
+    ...(finding.confirm ? [['What would settle it', finding.confirm]] : []),
+  ] as Array<[string, string]>
   return (
-    <li className="border-b border-line">
+    <li id={`finding-${finding.id}`} className="scroll-mt-4 border-b border-line">
       <details className="group">
-        <summary className={summaryStyle}>
-          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
-            <span className="font-medium text-ink">{issue.title}</span>
-            <StatusBadge status={issue.status} />
+        <summary className="flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
+          <span className="min-w-0 flex-1">
+            <span className="block font-medium text-ink">
+              <KeepYears text={finding.title} />
+            </span>
+            <span className="t-caption block">
+              Affects <KeepYears text={finding.affects} />
+            </span>
           </span>
-          {chevron}
+          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
         </summary>
-        <dl className="max-w-(--width-reading) space-y-3 pb-4">
-          {parts.map(([term, text]) => (
-            <div key={term}>
-              <dt className="t-small font-semibold text-ink">{term}</dt>
-              <dd className="t-small">{text}</dd>
-            </div>
-          ))}
-        </dl>
-        <div className="pb-4">
-          <SourceList ids={issue.sources} />
+        <div className="max-w-(--width-reading) space-y-3 pb-4">
+          <dl className="space-y-3">
+            {parts.map(([term, text]) => (
+              <div key={term}>
+                <dt className="t-small font-semibold text-ink">{term}</dt>
+                <dd className="t-small">
+                  <KeepYears text={text} />
+                </dd>
+              </div>
+            ))}
+          </dl>
+          <div>
+            <p className="t-small mb-2 font-semibold text-ink">Source records</p>
+            {finding.sources.length > 0 ? (
+              <SourceList ids={finding.sources} />
+            ) : (
+              <p className="t-small">
+                No filing ID to cite.{' '}
+                {finding.rows.map((row) => (
+                  <a key={row} href={`#row-${row}`} className="hit-area mr-2 font-medium">
+                    Record {row + 1} in the list
+                  </a>
+                ))}
+              </p>
+            )}
+          </div>
+          {finding.year && (
+            <p>
+              <a href="#money" data-year={finding.year} className="hit-area t-small font-medium">
+                See {finding.year} in the charts
+              </a>
+            </p>
+          )}
         </div>
       </details>
     </li>
@@ -44,30 +75,28 @@ function IssueItem({ issue }: { issue: Issue }) {
 
 export function Checks() {
   return (
-    <Section id="checks" title="Check before relying on this" tinted intro="Some records disagree or are missing. Nothing has been corrected or filled in.">
+    <Section id="checks" title="Check before relying on this" tinted intro="What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in.">
       <RecordMap />
-      <ul className="mt-8 border-t border-line">
-        {story.issues.map((issue) => (
-          <IssueItem key={issue.id} issue={issue} />
-        ))}
-        <li className="border-b border-line">
-          <details className="group">
-            <summary className={summaryStyle}>
-              <span className="font-medium text-ink">Smaller notes ({story.notes.length})</span>
-              {chevron}
-            </summary>
-            <ul className="max-w-(--width-reading) space-y-4 pb-4">
-              {story.notes.map((note, index) => (
-                <li key={index}>
-                  <p className="t-small font-semibold text-ink">{note.title}</p>
-                  <p className="t-small mb-2">{note.text}</p>
-                  <SourceList ids={note.sources} showDate={false} />
-                </li>
+      {groups.map(({ key, status, meaning }) => {
+        const findings = story.findings.filter((f) => f.classification === key)
+        if (!findings.length) return null
+        return (
+          <div key={key} className="mt-10">
+            <h3>
+              <StatusBadge status={status} />
+            </h3>
+            <p className="t-small mt-2">{meaning}</p>
+            <ul className="mt-3 border-t border-line">
+              {findings.map((finding) => (
+                <Item key={finding.id} finding={finding} />
               ))}
             </ul>
-          </details>
-        </li>
-      </ul>
+          </div>
+        )
+      })}
+      <p className="t-caption mt-6 max-w-(--width-reading)">
+        This page has only the supplied data file. It does not have the original documents filed with the Ministry of Corporate Affairs, so it cannot check any value against them.
+      </p>
     </Section>
   )
 }
diff --git a/src/components/story/Closing.tsx b/src/components/story/Closing.tsx
index 61d7d95..0a73e6b 100644
--- a/src/components/story/Closing.tsx
+++ b/src/components/story/Closing.tsx
@@ -1,5 +1,6 @@
 import { story } from '../../data/story'
 import { KeepYears } from '../ui/KeepYears'
+import { SourceList } from '../ui/SourceRef'
 import { Section } from './Section'
 
 const Points = ({ items }: { items: string[] }) => (
@@ -17,7 +18,16 @@ export function Closing() {
   return (
     <Section id="summing-up" title="Summing up" width="reading">
       <h3 className="t-subtitle">What the filings show</h3>
-      <Points items={facts} />
+      <ul className="mt-2 list-disc space-y-3 pl-5 marker:text-muted">
+        {facts.map((fact) => (
+          <li key={fact.text}>
+            <p className="mb-2">
+              <KeepYears text={fact.text} />
+            </p>
+            <SourceList ids={fact.sources} showDate={false} />
+          </li>
+        ))}
+      </ul>
 
       <h3 className="t-subtitle mt-8">Our reading</h3>
       {reading.map((line) => (
diff --git a/src/components/story/FiguresTable.tsx b/src/components/story/FiguresTable.tsx
index d8bce2e..cf25f7e 100644
--- a/src/components/story/FiguresTable.tsx
+++ b/src/components/story/FiguresTable.tsx
@@ -2,7 +2,7 @@ import { story } from '../../data/story'
 import type { YearView } from '../../services/narrative/types'
 import { formatInrShort, formatPercent } from '../../lib/format'
 
-const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs checking', revised: 'Revised', missing: 'Not in the data' }
+const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs verification', revised: 'Revised', missing: 'Not in the data' }
 const money = (value: number | null) => (value === null ? '—' : formatInrShort(value))
 
 export function FiguresTable() {
diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
index 8957939..582cb3d 100644
--- a/src/components/story/Filings.tsx
+++ b/src/components/story/Filings.tsx
@@ -1,10 +1,10 @@
 import { ChevronDown } from 'lucide-react'
 import { useEffect, useState } from 'react'
-import { filingRows, inRupees } from '../../data/filings'
+import { filingRows } from '../../data/filings'
 import { story } from '../../data/story'
 import { cx } from '../../lib/cx'
 import { Select } from '../ui/Fields'
-import { RawFields } from '../ui/RawFields'
+import { FilingDetail } from './FilingDetail'
 import { Section } from './Section'
 
 const ALL = 'All types'
@@ -18,17 +18,17 @@ export function Filings() {
   const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
   const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
 
-  // A link to #filing-ID, from anywhere on the page or from the address bar, opens that record.
+  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
   useEffect(() => {
     const show = (hash: string) => {
-      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash)
+      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
       if (!matches.length) return
       setType(ALL)
       setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
       setTarget({ index: matches.at(-1)!.index, at: Date.now() })
     }
     const onClick = (event: MouseEvent) => {
-      const link = (event.target as Element).closest?.('a[href^="#filing-"]')
+      const link = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')
       if (link) show(link.getAttribute('href')!)
     }
     const onHash = () => show(window.location.hash)
@@ -58,7 +58,7 @@ export function Filings() {
     })
 
   return (
-    <Section id="filings" title="All filings" intro="Every record in the source file, newest first, including the repeated and replaced ones.">
+    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
       <div className="flex flex-wrap items-end justify-between gap-3">
         <div className="w-full max-w-64 print:hidden">
           <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
@@ -96,11 +96,7 @@ export function Filings() {
                 <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
               </button>
               <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
-                <div className="rounded-field bg-surface p-3">
-                  <p className="t-small font-semibold text-ink">As filed</p>
-                  <RawFields record={row.raw} />
-                  {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
-                </div>
+                {expanded && <FilingDetail row={row} />}
               </div>
             </li>
           )
diff --git a/src/components/story/Money.tsx b/src/components/story/Money.tsx
index 1a8ec77..dbb5c52 100644
--- a/src/components/story/Money.tsx
+++ b/src/components/story/Money.tsx
@@ -55,7 +55,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
         <div className="min-w-0 space-y-6">
           <YearPicker value={selected} onChange={onSelect} />
           <p className="t-caption">
-            {story.charts.unitsNote} On the charts, “?” needs checking, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
+            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
           </p>
           <ChartBoundary>
             <Suspense fallback={<ChartPlaceholder />}>
diff --git a/src/components/story/RecordMap.tsx b/src/components/story/RecordMap.tsx
index 02ced76..7a2ade7 100644
--- a/src/components/story/RecordMap.tsx
+++ b/src/components/story/RecordMap.tsx
@@ -6,8 +6,8 @@ import { cx } from '../../lib/cx'
 const states: Record<MapState, { icon: LucideIcon; word: string; style: string }> = {
   filed: { icon: Square, word: 'Filed', style: 'bg-action-soft text-action [&_svg]:fill-current' },
   revised: { icon: FilePenLine, word: 'Revised', style: 'bg-action-soft text-action' },
-  check: { icon: CircleHelp, word: 'Needs checking', style: 'bg-check-soft text-check' },
-  absent: { icon: Minus, word: 'Not in the data', style: 'text-muted' },
+  check: { icon: CircleHelp, word: 'Needs verification', style: 'bg-check-soft text-check' },
+  absent: { icon: Minus, word: 'Missing', style: 'text-muted' },
 }
 
 const { recordMap, years } = story
diff --git a/src/components/story/Timeline.tsx b/src/components/story/Timeline.tsx
index 8b48191..b0af9a5 100644
--- a/src/components/story/Timeline.tsx
+++ b/src/components/story/Timeline.tsx
@@ -25,7 +25,7 @@ const categories: Record<Category, { word: string; marker: string }> = {
   milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
   financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
   corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
-  concern: { word: 'Check this', marker: 'border-flag bg-check-soft text-check border-dashed' },
+  concern: { word: 'About the records', marker: 'border-flag bg-check-soft text-check border-dashed' },
 }
 
 function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
@@ -38,11 +38,11 @@ function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon
 
 function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
   return (
-    <li id={anchor} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
+    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
       <span className="mt-2">
         <Marker category={event.category} icon={icons[event.kind]} />
       </span>
-      <details className="group min-w-0 flex-1">
+      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
         <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
           <span className="min-w-0 flex-1">
             <span className="t-caption block">
@@ -83,6 +83,9 @@ function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: Readonl
       <p className="t-small mt-1 text-muted">
         <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
       </p>
+      <div className="mt-2">
+        <SourceList ids={chapter.sources} showDate={false} />
+      </div>
       <ol className="mt-4">
         {chapter.events.map((event) => (
           <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
@@ -112,6 +115,7 @@ export function Timeline() {
             <KeepYears text={paragraph} />
           </p>
         ))}
+        <SourceList ids={story.openingSources} showDate={false} />
       </div>
       <p className="t-small mt-4 text-muted">
         Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
diff --git a/src/components/story/YearPicker.tsx b/src/components/story/YearPicker.tsx
index 67f90dc..1d882a2 100644
--- a/src/components/story/YearPicker.tsx
+++ b/src/components/story/YearPicker.tsx
@@ -21,7 +21,7 @@ export function YearPicker({ value, onChange }: { value: string; onChange: (year
             {year.status === 'check' && (
               <span className="text-xs font-semibold text-check">
                 <span aria-hidden="true">check</span>
-                <span className="sr-only">needs checking</span>
+                <span className="sr-only">needs verification</span>
               </span>
             )}
             {year.status === 'missing' && (
diff --git a/src/components/ui/Badge.tsx b/src/components/ui/Badge.tsx
index d31a547..e17752a 100644
--- a/src/components/ui/Badge.tsx
+++ b/src/components/ui/Badge.tsx
@@ -1,4 +1,4 @@
-import { CircleCheck, CircleDashed, CircleHelp, FilePenLine, TriangleAlert, type LucideIcon } from 'lucide-react'
+import { CircleCheck, CircleDashed, CircleHelp, FileCheck, FilePenLine, type LucideIcon } from 'lucide-react'
 import type { ReactNode } from 'react'
 import { cx } from '../../lib/cx'
 
@@ -21,10 +21,10 @@ export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof
 
 /* Data status has fixed words, icons and colours, so it reads the same everywhere and never by colour alone. */
 const statuses = {
-  confirmed: { tone: 'error', icon: TriangleAlert, label: 'Confirmed inconsistency' },
-  check: { tone: 'check', icon: CircleHelp, label: 'Needs checking' },
+  confirmed: { tone: 'neutral', icon: FileCheck, label: 'Confirmed in the records' },
+  check: { tone: 'check', icon: CircleHelp, label: 'Needs verification' },
   revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
-  missing: { tone: 'neutral', icon: CircleDashed, label: 'Not in the data' },
+  missing: { tone: 'neutral', icon: CircleDashed, label: 'Missing information' },
   asFiled: { tone: 'success', icon: CircleCheck, label: 'No issue found' },
 } as const
 
diff --git a/src/components/ui/SourceRef.tsx b/src/components/ui/SourceRef.tsx
index 99ca8d3..277937d 100644
--- a/src/components/ui/SourceRef.tsx
+++ b/src/components/ui/SourceRef.tsx
@@ -12,7 +12,7 @@ export function SourceRef({ id, showDate = true }: { id: string; showDate?: bool
   const first = rows.at(-1)
   const repeated = repeatedNote(rows)
 
-  if (!first) return <span className="t-caption">Filing {id} not found</span>
+  if (!first) return <span className="t-caption">Filing {id} is not in the supplied data</span>
 
   return (
     <div className={cx('min-w-0', open && 'w-full')}>
diff --git a/src/services/anomalies/events.ts b/src/services/anomalies/events.ts
index daf2caa..130255d 100644
--- a/src/services/anomalies/events.ts
+++ b/src/services/anomalies/events.ts
@@ -22,7 +22,7 @@ export function checkLoans(filings: readonly Filing[]): Issue[] {
       if (!repaid.filedOn || matches.some((r) => !r.filedOn || r.filedOn <= repaid.filedOn!)) return []
       const first = [...matches].sort(byDate)[0]!
       // The order is a fact of the data; what caused it is not known.
-      return [{ code: 'loan-order', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
+      return [{ code: 'loan-order', kind: 'possible', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
     })
 }
 
diff --git a/src/services/narrative/chapters.ts b/src/services/narrative/chapters.ts
index 4bfde6f..d7c15da 100644
--- a/src/services/narrative/chapters.ts
+++ b/src/services/narrative/chapters.ts
@@ -39,7 +39,8 @@ export function buildChapters(summary: FinancialSummary, events: readonly StoryE
 
     const first = inside[0]!.year
     const last = inside.at(-1)!.year
-    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, events: inside }]
+    const sources = [...new Set([from, to].flatMap((y) => (y?.source ? [y.source.id] : [])))]
+    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, sources, events: inside }]
   })
 }
 
diff --git a/src/services/narrative/charts.ts b/src/services/narrative/charts.ts
index caae9d0..e711b76 100644
--- a/src/services/narrative/charts.ts
+++ b/src/services/narrative/charts.ts
@@ -86,7 +86,11 @@ function readingNotes(summary: FinancialSummary): ChartStory['readingNotes'] {
         sources: [year, ...around].flatMap((y) => (y.source ? [y.source.id] : [])),
       }]
     }
-    if (year.status === 'missing') return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: [] }]
+    if (year.status === 'missing') {
+      // Nothing to cite for the year itself, so cite the accounts either side of it.
+      const around = [years.slice(0, i).findLast((y) => y.source), years.slice(i + 1).find((y) => y.source)]
+      return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])) }]
+    }
     if (year.revised && year.source && year.history.length) {
       return [{ text: `${year.year} shows the revised accounts. The first version is kept.`, sources: [year.source.id, ...year.history.map((f) => f.id)] }]
     }
diff --git a/src/services/narrative/issues.ts b/src/services/narrative/issues.ts
deleted file mode 100644
index 3b5c508..0000000
--- a/src/services/narrative/issues.ts
+++ /dev/null
@@ -1,84 +0,0 @@
-/* The engine's findings in plain language. */
-import { toRupees } from '../normalization/money'
-import type { FinancialSummary } from '../financial/summary'
-import type { Issue, Note } from './types'
-import { date, list, money, percent } from './words'
-
-const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)
-
-export function buildIssues(summary: FinancialSummary): { issues: Issue[]; notes: Note[] } {
-  const issues: Issue[] = []
-  const notes: Note[] = []
-  const { years, filings } = summary
-  const byRow = (row: number) => filings.find((f) => f.row === row)!
-
-  for (const year of years.filter((y) => y.status === 'flagged')) {
-    const index = years.indexOf(year)
-    const before = years.slice(0, index).filter((y) => y.status === 'reported' && y.revenue !== null).at(-1)
-    const after = years.slice(index + 1).find((y) => y.status === 'reported' && y.revenue !== null)
-    const low = (before ?? after)!.revenue! > year.revenue!
-    const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
-    // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
-    const asCrores = year.source?.unit === 'lakhs' && low && year.source.raw.revenue !== undefined ? toRupees(Number(year.source.raw.revenue), 'crores') : null
-    const fits = asCrores !== null && [before, after].every((y) => !y || (asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3))
-    const around = [before && `${money(before.revenue!)} in ${before.year}`, after && `${money(after.revenue!)} in ${after.year}`].filter((s): s is string => !!s)
-
-    issues.push({
-      id: `scale-${year.year}`,
-      title: `${year.year} figures look far too ${low ? 'small' : 'large'}`,
-      status: 'check',
-      see: `Revenue is filed as ${money(year.revenue!)}, against ${list(around)}.`,
-      matters: fall === null ? 'The trend depends heavily on whether this figure is right.' : `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}.`,
-      handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.',
-      confirm: `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`,
-      sources: [year.source, before?.source, after?.source].flatMap((f) => (f ? [f.id] : [])),
-    })
-  }
-
-  for (const found of summary.issues) {
-    const sources = [...new Set(found.filings)]
-    if (found.code === 'loan-order') {
-      const [repaid, ...registrations] = found.rows.map(byRow)
-      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
-      issues.push({
-        id: `loan-order-${repaid!.row}`,
-        title: 'Loan repaid before it was registered',
-        status: 'check',
-        see: `The repayment of ${money(repaid!.amountInr!)} is dated ${days(repaid!.filedOn!, registered)} days before the registration of a loan of the same amount from the same lender.`,
-        matters: 'It is not possible to say whether the company still owes this money.',
-        handling: `Shows both dates as filed (${date(repaid!.filedOn!)} and ${date(registered)}) and draws no conclusion.`,
-        confirm: 'Check the loan and repayment dates with the lender or the original filings.',
-        sources,
-      })
-    } else if (['unresolved-accounts', 'conflicting-id', 'unmarked-multiple-accounts', 'director-mismatch', 'negative-revenue'].includes(found.code)) {
-      issues.push({ id: `${found.code}-${found.rows.join('-')}`, title: 'Records disagree', status: 'check', see: found.message, matters: 'Figures or facts that depend on these records may be wrong.', handling: 'Keeps every record and does not choose between them unless a rule allows it.', confirm: 'Check the original filings.', sources })
-    } else if (found.code === 'revised-accounts') {
-      notes.push({ title: `${found.year} accounts were revised`, text: 'The revised figures are used. The first version stays visible.', sources })
-    } else if (found.code === 'repeated-filing') {
-      notes.push({ title: 'One filing appears more than once', text: `${found.filings[0]} is listed ${found.rows.length} times with the same content. It is counted once.`, sources })
-    } else if (found.code === 'missing-annual-return') {
-      const held = summary.shareholders.map((s) => s.year)
-      notes.push({ title: 'Few annual returns', text: `Returns appear for ${list(held)} only. This data may be a selection.`, sources: summary.shareholders.map((s) => s.filing) })
-    } else if (found.code === 'partial-first-year') {
-      notes.push({ title: 'The first year is short', text: `The company was registered during ${found.year}, so growth from that year is not like-for-like.`, sources })
-    } else if (['missing-field', 'invalid-field', 'invalid-record', 'unknown-form', 'unparsed-date'].includes(found.code)) {
-      notes.push({ title: 'A record could not be fully read', text: found.message, sources })
-    }
-  }
-
-  for (const year of summary.missingYears) {
-    const index = years.findIndex((y) => y.year === year)
-    const around = [years.slice(0, index).filter((y) => y.source).at(-1), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
-    issues.push({
-      id: `gap-${year}`,
-      title: `No accounts for ${year}`,
-      status: 'missing',
-      see: `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`,
-      matters: 'Performance in that year is unknown and one-year growth cannot be worked out.',
-      handling: 'Leaves a marked gap. It is never shown as zero.',
-      confirm: `Check whether ${year} accounts were filed.`,
-      sources: [],
-    })
-  }
-  return { issues, notes }
-}
diff --git a/src/services/narrative/story.ts b/src/services/narrative/story.ts
index 1d3efbb..76c6698 100644
--- a/src/services/narrative/story.ts
+++ b/src/services/narrative/story.ts
@@ -3,7 +3,8 @@ import type { FinancialSummary } from '../financial/summary'
 import { buildChapters } from './chapters'
 import { buildChartStory } from './charts'
 import { buildEvents } from './events'
-import { buildIssues } from './issues'
+import { buildFindings } from './findings'
+import { buildFilingDetails } from './trace'
 import type { MapRow, Story } from './types'
 import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
 import { statusOf, trusted, yearViews } from './years'
@@ -11,11 +12,13 @@ import { statusOf, trusted, yearViews } from './years'
 export function buildStory(summary: FinancialSummary): Story {
   const years = yearViews(summary)
   const events = buildEvents(summary)
-  const { issues, notes } = buildIssues(summary)
+  const findings = buildFindings(summary)
   const good = summary.years.filter(trusted)
   const [first, latest] = [good[0], summary.latest]
   const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
-  const toCheck = issues.filter((i) => i.status === 'check')
+  const main = findings.filter((f) => f.main)
+  // The missing years are counted separately below.
+  const toCheck = main.filter((f) => f.classification !== 'missing')
 
   const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
   const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
@@ -45,12 +48,16 @@ export function buildStory(summary: FinancialSummary): Story {
   ].filter(Boolean)
   if (bumps.length) opening.push(`The way there was not straight: ${list(bumps)}.`)
 
-  const facts: string[] = []
+  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
+  const facts: Array<{ text: string; sources: string[] }> = []
   if (first && latest && first !== latest) {
-    facts.push(`Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`)
+    facts.push({
+      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
+      sources: cite(first.year, latest.year),
+    })
   }
-  facts.push(profitRecord)
-  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push(`In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`)
+  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
+  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push({ text: `In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`, sources: cite(latest.year) })
 
   const reading: string[] = []
   if (first && latest && first !== latest) {
@@ -81,11 +88,11 @@ export function buildStory(summary: FinancialSummary): Story {
   for (const year of summary.years) {
     for (const old of year.history) filingNotes.set(old.row, `Replaced by ${year.source?.id ?? 'no filing'}`)
     if (year.source && year.revised) filingNotes.set(year.source.row, 'Revised accounts')
-    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs checking')
+    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs verification')
   }
   for (const issue of summary.issues) {
     if (issue.code === 'repeated-filing') for (const row of issue.rows) filingNotes.set(row, 'Listed twice')
-    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs checking')
+    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs verification')
   }
 
   const moneyIntro = [
@@ -109,11 +116,12 @@ export function buildStory(summary: FinancialSummary): Story {
       moneyIntro,
     },
     opening,
+    openingSources: cite(first?.year, latest?.year),
     chapters: buildChapters(summary, events),
-    issues,
-    notes,
+    findings,
+    filingDetails: buildFilingDetails(summary, findings, events),
     recordMap,
     filingNotes,
-    closing: { facts, reading, checkFirst: issues.map((i) => capitalise(i.title)) },
+    closing: { facts, reading, checkFirst: main.map((f) => capitalise(f.title)) },
   }
 }
diff --git a/src/services/narrative/types.ts b/src/services/narrative/types.ts
index 3c75e89..3bb0cbf 100644
--- a/src/services/narrative/types.ts
+++ b/src/services/narrative/types.ts
@@ -39,10 +39,41 @@ export type StoryEvent = {
   sources: string[]
 }
 
-export type Chapter = { id: string; title: string; period: string; intro: string; events: StoryEvent[] }
+export type Chapter = { id: string; title: string; period: string; intro: string; sources: string[]; events: StoryEvent[] }
 
-export type Issue = { id: string; title: string; status: Exclude<YearStatus, 'asFiled'>; see: string; matters: string; handling: string; confirm: string; sources: string[] }
-export type Note = { title: string; text: string; sources: string[] }
+/** confirmed: the records themselves show it. verify: looks unusual, cannot be settled here. missing: not in the data. */
+export type Classification = 'confirmed' | 'verify' | 'missing'
+
+export type Finding = {
+  id: string
+  classification: Classification
+  /** Main findings change how the story should be read; the rest are context. */
+  main: boolean
+  title: string
+  /** The filing or financial year concerned. */
+  affects: string
+  found: string
+  matters: string
+  handling: string
+  /** What would settle it, when something could. */
+  confirm: string | null
+  /** Filing IDs that support the finding. */
+  sources: string[]
+  /** Rows of the source file the finding is about, for records without an ID and for the filings list. */
+  rows: number[]
+  /** A year to show in the charts, when the finding is about one. */
+  year: string | null
+}
+
+export type FilingDetail = {
+  /** Values this page worked out from the record. Empty when it worked out none. */
+  converted: Array<{ label: string; value: string }>
+  /** Revision and repeat relationships, in words. */
+  relations: Array<{ text: string; row: number | null }>
+  findings: Array<{ id: string; title: string; classification: Classification }>
+  /** Where the page uses this record. */
+  usedIn: Array<{ label: string; href: string; year?: string }>
+}
 
 export type MapState = 'filed' | 'revised' | 'check' | 'absent'
 export type MapRow = { label: string; cells: Array<{ year: string; state: MapState; filing?: string }> }
@@ -80,11 +111,12 @@ export type Story = {
     moneyIntro: string
   }
   opening: string[]
+  openingSources: string[]
   chapters: Chapter[]
-  issues: Issue[]
-  notes: Note[]
+  findings: Finding[]
+  filingDetails: Map<number, FilingDetail>
   recordMap: MapRow[]
   /** Short note per source row, for the filings list. */
   filingNotes: Map<number, string>
-  closing: { facts: string[]; reading: string[]; checkFirst: string[] }
+  closing: { facts: Array<{ text: string; sources: string[] }>; reading: string[]; checkFirst: string[] }
 }

```

---

### 701. Tool result

*2026-12-25 17:43:05 IST · saved record 1849*

Tool: **Bash** · call `[TOOL CALL 0222]`

<!-- copy line=1849 part=0.0 field="result" bytes=7507 fenced=1 -->
```text
diff --git a/scripts/qa/check-story.mjs b/scripts/qa/check-story.mjs
index 54f1260..1725bc9 100644
--- a/scripts/qa/check-story.mjs
+++ b/scripts/qa/check-story.mjs
@@ -151,6 +151,51 @@ await page.locator('#money table a[href="#filing-S1129"]').first().click()
 await page.waitForTimeout(200)
 report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1129') ?? false), 'a filing link in the change table opens that record')
 
+// Data checks and traceability: finding → record → finding, and figure → record → figure.
+await ready(page)
+const checks = page.locator('#checks li[id^="finding-"]')
+report((await checks.count()) === 10, `ten findings are listed (${await checks.count()})`)
+report((await page.locator('#checks h3 + p').count()) === 3, 'findings are grouped under three classifications')
+const openState = (selector) => page.locator(selector).evaluate((el) => el.querySelector('details').open)
+const scale = '[id^="finding-scale-outlier"]'
+await page.locator(`${scale} summary`).click()
+await page.locator(`${scale} button`, { hasText: 'S1239' }).click()
+await page.locator(scale).getByRole('link', { name: 'Show in all filings' }).first().click()
+await page.waitForTimeout(200)
+report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1239') && document.activeElement.getAttribute('aria-expanded') === 'true'), 'finding → source record opens it')
+const recordText = await page.locator('#filings [id^="record-"]').filter({ hasText: 'Findings about this record' }).first().innerText()
+report(recordText.includes('As filed') && recordText.includes('Read by this page') && recordText.includes('Used on this page'), 'an opened record shows filed values, read values and where it is used')
+await page.locator('#filings [id^="record-"] a[href^="#finding-scale-outlier"]').first().click()
+await page.waitForTimeout(200)
+report((await openState(scale)) && (await page.evaluate(() => document.activeElement?.closest('li')?.id.startsWith('finding-scale-outlier'))), 'record → finding opens and focuses it')
+await page.locator(scale).getByRole('link', { name: /See 2023.24 in the charts/ }).click()
+await page.waitForTimeout(200)
+report((await panel.textContent()) === '2023-24', 'finding → chart selects the year')
+
+await ready(page, `${url}#filing-S1171`)
+await page.waitForTimeout(200)
+await page.locator('#filings [id^="record-"] a[href^="#row-"]').first().click()
+await page.waitForTimeout(200)
+report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1166') ?? false), 'revised accounts link to the original record')
+await page.locator('#filings [id^="record-"] a[href^="#event-"]').first().click()
+await page.waitForTimeout(200)
+report((await page.locator('#events details[open]').count()) === 1, 'record → timeline entry opens it')
+report(!(await page.locator('#checks').innerText()).includes('₹0'), 'no missing value is shown as ₹0 in the findings')
+
+if (shots) {
+  for (const width of [1280, 390]) {
+    const view = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
+    await ready(view)
+    await view.locator('#checks').screenshot({ path: `${shots}/checks-${width}.png` })
+    await view.locator(`${scale} summary`).click()
+    await view.locator(scale).screenshot({ path: `${shots}/finding-${width}.png` })
+    await view.goto(`${url}#filing-S1171`)
+    await view.waitForTimeout(300)
+    await view.locator('#filings [id^="record-"]').filter({ hasText: 'Findings about this record' }).first().screenshot({ path: `${shots}/record-${width}.png` })
+    await view.close()
+  }
+}
+
 // Failure state: block the chart code and expect the table instead.
 const broken = await browser.newPage()
 await broken.route('**/Charts-*.js', (route) => route.abort())
diff --git a/tests/unit/evidence.test.ts b/tests/unit/evidence.test.ts
index 6739b47..b0012ac 100644
--- a/tests/unit/evidence.test.ts
+++ b/tests/unit/evidence.test.ts
@@ -50,21 +50,22 @@ describe('R4: loans with missing details', () => {
     filing('Loan repaid', '2019-06-30', { lender: 'Bank', amount_inr: 500, ...repaid }),
     filing('Loan registered', '2020-01-20', { lender: 'Bank', amount_inr: 500, ...registered }),
   ]
+  const loanFindings = (s: ReturnType<typeof build>) => s.findings.filter((f) => f.id.startsWith('loan-order')).map((f) => f.title)
   const entries = (s: ReturnType<typeof build>) => s.chapters.flatMap((c) => c.events)
 
   it('words a missing amount and claims no match', () => {
     const story = build(...loans({ amount_inr: undefined }, { amount_inr: undefined }))
-    expect(story.issues).toEqual([])
+    expect(loanFindings(story)).toEqual([])
     expect(entries(story).map((e) => e.title)).toEqual(['A loan is recorded as repaid', 'A loan is registered'])
     expect(entries(story)[0]!.what).toBe('A repayment to Bank. The amount is not stated.')
   })
 
   it('does not judge the order when a date cannot be read', () => {
-    expect(build(...loans({}, { filed: 'abc' })).issues).toEqual([])
-    expect(build(...loans({ filed: 'abc' }, {})).issues).toEqual([])
+    expect(loanFindings(build(...loans({}, { filed: 'abc' })))).toEqual([])
+    expect(loanFindings(build(...loans({ filed: 'abc' }, {})))).toEqual([])
   })
 
   it('still reports the order when everything is known', () => {
-    expect(build(...loans({}, {})).issues.map((i) => i.title)).toEqual(['Loan repaid before it was registered'])
+    expect(loanFindings(build(...loans({}, {})))).toEqual(['Loan repaid before it was registered'])
   })
 })
diff --git a/tests/unit/narrative.test.ts b/tests/unit/narrative.test.ts
index fec5fd6..8a79995 100644
--- a/tests/unit/narrative.test.ts
+++ b/tests/unit/narrative.test.ts
@@ -11,7 +11,7 @@ const events = (s: Story) => s.chapters.flatMap((c) => c.events)
 const flat = (value: unknown) => JSON.stringify(value).replaceAll('\u00a0', ' ').replaceAll('\\u00a0', ' ')
 /** Only the text a reader could see: every string, not the empty fields. */
 const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : typeof value === 'object' && value ? Object.values(value).flatMap(strings) : [])
-const words = (s: Story) => strings([s.opening, s.chapters, s.issues, s.notes, s.closing, s.headline, s.years.map((y) => y.sentence)]).join('\n').replaceAll('\u00a0', ' ')
+const words = (s: Story) => strings([s.opening, s.chapters, s.findings, s.closing, s.headline, s.years.map((y) => y.sentence)]).join('\n').replaceAll('\u00a0', ' ')
 
 describe('ordering', () => {
   it('runs oldest first', () => {
diff --git a/tests/unit/robustness.test.ts b/tests/unit/robustness.test.ts
index 2e672de..a060f90 100644
--- a/tests/unit/robustness.test.ts
+++ b/tests/unit/robustness.test.ts
@@ -43,7 +43,7 @@ describe('a damaged file', () => {
       try {
         const story = buildStory(buildFinancialSummary({ ...raw, filings }))
         // Values quoted back from the file are allowed to be odd; our own sentences are not.
-        const ours = strings([story.opening, story.chapters, story.issues, story.closing, story.headline, story.charts, story.years.map((y) => y.sentence)])
+        const ours = strings([story.opening, story.chapters, story.findings, story.filingDetails, story.closing, story.headline, story.charts, story.years.map((y) => y.sentence)])
         const bad = ours.find((text) => broken.test(text))
         if (bad) failures.push(`${name}: "${bad}"`)
       } catch (error) {
```

---

### 702. Claude

*2026-12-25 17:43:07 IST · saved record 1852 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 0223]`

`file_path`:

<!-- copy line=1852 part=0 field="input:file_path" bytes=112 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\b0z59z1n8.txt
```

<!-- copy line=1852 part=0 field="input-rest" bytes=24 fenced=1 -->
```json
{
 "allow_large": true
}
```

---

### 703. Tool result

*2026-12-25 17:43:07 IST · saved record 1853*

Tool: **Read** · call `[TOOL CALL 0223]`

<!-- copy line=1853 part=0.0 field="result" bytes=40814 fenced=1 -->
```text
1	diff --git a/src/App.tsx b/src/App.tsx
2	index 01837a8..6dc8158 100644
3	--- a/src/App.tsx
4	+++ b/src/App.tsx
5	@@ -1,4 +1,4 @@
6	-import { useEffect, useState } from 'react'
7	+import { useCallback, useEffect, useState } from 'react'
8	 import { Checks } from './components/story/Checks'
9	 import { Closing } from './components/story/Closing'
10	 import { Filings } from './components/story/Filings'
11	@@ -9,6 +9,7 @@ import { Money } from './components/story/Money'
12	 import { Opening } from './components/story/Opening'
13	 import { Timeline } from './components/story/Timeline'
14	 import { story } from './data/story'
15	+import { useArrivals } from './lib/useArrivals'
16	 
17	 const initialYear = () => {
18	   const requested = new URLSearchParams(window.location.search).get('year')
19	@@ -18,12 +19,13 @@ const initialYear = () => {
20	 export function App() {
21	   const [year, setYear] = useState(initialYear)
22	 
23	-  const selectYear = (next: string) => {
24	+  const selectYear = useCallback((next: string) => {
25	     setYear(next)
26	     const url = new URL(window.location.href)
27	     url.searchParams.set('year', next)
28	     window.history.replaceState(null, '', url)
29	-  }
30	+  }, [])
31	+  useArrivals(selectYear)
32	 
33	   // Printing should include what is folded away.
34	   useEffect(() => {
35	diff --git a/src/components/chart/YearBars.tsx b/src/components/chart/YearBars.tsx
36	index 5b591d7..c35aa20 100644
37	--- a/src/components/chart/YearBars.tsx
38	+++ b/src/components/chart/YearBars.tsx
39	@@ -27,7 +27,7 @@ const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−'
40	 
41	 function describe(value: number | null, flagged?: boolean) {
42	   if (value === null) return 'No accounts in the data'
43	-  return `${formatInrShort(value)}${flagged ? ', needs checking' : ''}`
44	+  return `${formatInrShort(value)}${flagged ? ', needs verification' : ''}`
45	 }
46	 
47	 /*
48	diff --git a/src/components/story/Checks.tsx b/src/components/story/Checks.tsx
49	index a212878..889f6bf 100644
50	--- a/src/components/story/Checks.tsx
51	+++ b/src/components/story/Checks.tsx
52	@@ -1,41 +1,72 @@
53	 import { ChevronDown } from 'lucide-react'
54	 import { story } from '../../data/story'
55	-import type { Issue } from '../../services/narrative/types'
56	+import type { Classification, Finding } from '../../services/narrative/types'
57	+import { KeepYears } from '../ui/KeepYears'
58	 import { StatusBadge } from '../ui/Badge'
59	 import { SourceList } from '../ui/SourceRef'
60	 import { RecordMap } from './RecordMap'
61	 import { Section } from './Section'
62	 
63	-const summaryStyle = 'flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden'
64	-const chevron = <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
65	+const groups: Array<{ key: Classification; status: 'check' | 'missing' | 'confirmed'; meaning: string }> = [
66	+  { key: 'verify', status: 'check', meaning: 'Something looks unusual or does not fit. The data cannot show that it is wrong.' },
67	+  { key: 'missing', status: 'missing', meaning: 'The data does not include it. That does not prove it was never filed.' },
68	+  { key: 'confirmed', status: 'confirmed', meaning: 'The records themselves show this.' },
69	+]
70	 
71	-function IssueItem({ issue }: { issue: Issue }) {
72	+function Item({ finding }: { finding: Finding }) {
73	   const parts = [
74	-    ['What we see', issue.see],
75	-    ['Why it matters', issue.matters],
76	-    ['What this page does', issue.handling],
77	-    ['To confirm', issue.confirm],
78	-  ] as const
79	+    ['What was found', finding.found],
80	+    ['Why it matters', finding.matters],
81	+    ['What this page does', finding.handling],
82	+    ...(finding.confirm ? [['What would settle it', finding.confirm]] : []),
83	+  ] as Array<[string, string]>
84	   return (
85	-    <li className="border-b border-line">
86	+    <li id={`finding-${finding.id}`} className="scroll-mt-4 border-b border-line">
87	       <details className="group">
88	-        <summary className={summaryStyle}>
89	-          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
90	-            <span className="font-medium text-ink">{issue.title}</span>
91	-            <StatusBadge status={issue.status} />
92	+        <summary className="flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
93	+          <span className="min-w-0 flex-1">
94	+            <span className="block font-medium text-ink">
95	+              <KeepYears text={finding.title} />
96	+            </span>
97	+            <span className="t-caption block">
98	+              Affects <KeepYears text={finding.affects} />
99	+            </span>
100	           </span>
101	-          {chevron}
102	+          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
103	         </summary>
104	-        <dl className="max-w-(--width-reading) space-y-3 pb-4">
105	-          {parts.map(([term, text]) => (
106	-            <div key={term}>
107	-              <dt className="t-small font-semibold text-ink">{term}</dt>
108	-              <dd className="t-small">{text}</dd>
109	-            </div>
110	-          ))}
111	-        </dl>
112	-        <div className="pb-4">
113	-          <SourceList ids={issue.sources} />
114	+        <div className="max-w-(--width-reading) space-y-3 pb-4">
115	+          <dl className="space-y-3">
116	+            {parts.map(([term, text]) => (
117	+              <div key={term}>
118	+                <dt className="t-small font-semibold text-ink">{term}</dt>
119	+                <dd className="t-small">
120	+                  <KeepYears text={text} />
121	+                </dd>
122	+              </div>
123	+            ))}
124	+          </dl>
125	+          <div>
126	+            <p className="t-small mb-2 font-semibold text-ink">Source records</p>
127	+            {finding.sources.length > 0 ? (
128	+              <SourceList ids={finding.sources} />
129	+            ) : (
130	+              <p className="t-small">
131	+                No filing ID to cite.{' '}
132	+                {finding.rows.map((row) => (
133	+                  <a key={row} href={`#row-${row}`} className="hit-area mr-2 font-medium">
134	+                    Record {row + 1} in the list
135	+                  </a>
136	+                ))}
137	+              </p>
138	+            )}
139	+          </div>
140	+          {finding.year && (
141	+            <p>
142	+              <a href="#money" data-year={finding.year} className="hit-area t-small font-medium">
143	+                See {finding.year} in the charts
144	+              </a>
145	+            </p>
146	+          )}
147	         </div>
148	       </details>
149	     </li>
150	@@ -44,30 +75,28 @@ function IssueItem({ issue }: { issue: Issue }) {
151	 
152	 export function Checks() {
153	   return (
154	-    <Section id="checks" title="Check before relying on this" tinted intro="Some records disagree or are missing. Nothing has been corrected or filled in.">
155	+    <Section id="checks" title="Check before relying on this" tinted intro="What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in.">
156	       <RecordMap />
157	-      <ul className="mt-8 border-t border-line">
158	-        {story.issues.map((issue) => (
159	-          <IssueItem key={issue.id} issue={issue} />
160	-        ))}
161	-        <li className="border-b border-line">
162	-          <details className="group">
163	-            <summary className={summaryStyle}>
164	-              <span className="font-medium text-ink">Smaller notes ({story.notes.length})</span>
165	-              {chevron}
166	-            </summary>
167	-            <ul className="max-w-(--width-reading) space-y-4 pb-4">
168	-              {story.notes.map((note, index) => (
169	-                <li key={index}>
170	-                  <p className="t-small font-semibold text-ink">{note.title}</p>
171	-                  <p className="t-small mb-2">{note.text}</p>
172	-                  <SourceList ids={note.sources} showDate={false} />
173	-                </li>
174	+      {groups.map(({ key, status, meaning }) => {
175	+        const findings = story.findings.filter((f) => f.classification === key)
176	+        if (!findings.length) return null
177	+        return (
178	+          <div key={key} className="mt-10">
179	+            <h3>
180	+              <StatusBadge status={status} />
181	+            </h3>
182	+            <p className="t-small mt-2">{meaning}</p>
183	+            <ul className="mt-3 border-t border-line">
184	+              {findings.map((finding) => (
185	+                <Item key={finding.id} finding={finding} />
186	               ))}
187	             </ul>
188	-          </details>
189	-        </li>
190	-      </ul>
191	+          </div>
192	+        )
193	+      })}
194	+      <p className="t-caption mt-6 max-w-(--width-reading)">
195	+        This page has only the supplied data file. It does not have the original documents filed with the Ministry of Corporate Affairs, so it cannot check any value against them.
196	+      </p>
197	     </Section>
198	   )
199	 }
200	diff --git a/src/components/story/Closing.tsx b/src/components/story/Closing.tsx
201	index 61d7d95..0a73e6b 100644
202	--- a/src/components/story/Closing.tsx
203	+++ b/src/components/story/Closing.tsx
204	@@ -1,5 +1,6 @@
205	 import { story } from '../../data/story'
206	 import { KeepYears } from '../ui/KeepYears'
207	+import { SourceList } from '../ui/SourceRef'
208	 import { Section } from './Section'
209	 
210	 const Points = ({ items }: { items: string[] }) => (
211	@@ -17,7 +18,16 @@ export function Closing() {
212	   return (
213	     <Section id="summing-up" title="Summing up" width="reading">
214	       <h3 className="t-subtitle">What the filings show</h3>
215	-      <Points items={facts} />
216	+      <ul className="mt-2 list-disc space-y-3 pl-5 marker:text-muted">
217	+        {facts.map((fact) => (
218	+          <li key={fact.text}>
219	+            <p className="mb-2">
220	+              <KeepYears text={fact.text} />
221	+            </p>
222	+            <SourceList ids={fact.sources} showDate={false} />
223	+          </li>
224	+        ))}
225	+      </ul>
226	 
227	       <h3 className="t-subtitle mt-8">Our reading</h3>
228	       {reading.map((line) => (
229	diff --git a/src/components/story/FiguresTable.tsx b/src/components/story/FiguresTable.tsx
230	index d8bce2e..cf25f7e 100644
231	--- a/src/components/story/FiguresTable.tsx
232	+++ b/src/components/story/FiguresTable.tsx
233	@@ -2,7 +2,7 @@ import { story } from '../../data/story'
234	 import type { YearView } from '../../services/narrative/types'
235	 import { formatInrShort, formatPercent } from '../../lib/format'
236	 
237	-const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs checking', revised: 'Revised', missing: 'Not in the data' }
238	+const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs verification', revised: 'Revised', missing: 'Not in the data' }
239	 const money = (value: number | null) => (value === null ? '—' : formatInrShort(value))
240	 
241	 export function FiguresTable() {
242	diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
243	index 8957939..582cb3d 100644
244	--- a/src/components/story/Filings.tsx
245	+++ b/src/components/story/Filings.tsx
246	@@ -1,10 +1,10 @@
247	 import { ChevronDown } from 'lucide-react'
248	 import { useEffect, useState } from 'react'
249	-import { filingRows, inRupees } from '../../data/filings'
250	+import { filingRows } from '../../data/filings'
251	 import { story } from '../../data/story'
252	 import { cx } from '../../lib/cx'
253	 import { Select } from '../ui/Fields'
254	-import { RawFields } from '../ui/RawFields'
255	+import { FilingDetail } from './FilingDetail'
256	 import { Section } from './Section'
257	 
258	 const ALL = 'All types'
259	@@ -18,17 +18,17 @@ export function Filings() {
260	   const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
261	   const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
262	 
263	-  // A link to #filing-ID, from anywhere on the page or from the address bar, opens that record.
264	+  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
265	   useEffect(() => {
266	     const show = (hash: string) => {
267	-      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash)
268	+      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
269	       if (!matches.length) return
270	       setType(ALL)
271	       setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
272	       setTarget({ index: matches.at(-1)!.index, at: Date.now() })
273	     }
274	     const onClick = (event: MouseEvent) => {
275	-      const link = (event.target as Element).closest?.('a[href^="#filing-"]')
276	+      const link = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')
277	       if (link) show(link.getAttribute('href')!)
278	     }
279	     const onHash = () => show(window.location.hash)
280	@@ -58,7 +58,7 @@ export function Filings() {
281	     })
282	 
283	   return (
284	-    <Section id="filings" title="All filings" intro="Every record in the source file, newest first, including the repeated and replaced ones.">
285	+    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
286	       <div className="flex flex-wrap items-end justify-between gap-3">
287	         <div className="w-full max-w-64 print:hidden">
288	           <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
289	@@ -96,11 +96,7 @@ export function Filings() {
290	                 <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
291	               </button>
292	               <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
293	-                <div className="rounded-field bg-surface p-3">
294	-                  <p className="t-small font-semibold text-ink">As filed</p>
295	-                  <RawFields record={row.raw} />
296	-                  {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
297	-                </div>
298	+                {expanded && <FilingDetail row={row} />}
299	               </div>
300	             </li>
301	           )
302	diff --git a/src/components/story/Money.tsx b/src/components/story/Money.tsx
303	index 1a8ec77..dbb5c52 100644
304	--- a/src/components/story/Money.tsx
305	+++ b/src/components/story/Money.tsx
306	@@ -55,7 +55,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
307	         <div className="min-w-0 space-y-6">
308	           <YearPicker value={selected} onChange={onSelect} />
309	           <p className="t-caption">
310	-            {story.charts.unitsNote} On the charts, “?” needs checking, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
311	+            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
312	           </p>
313	           <ChartBoundary>
314	             <Suspense fallback={<ChartPlaceholder />}>
315	diff --git a/src/components/story/RecordMap.tsx b/src/components/story/RecordMap.tsx
316	index 02ced76..7a2ade7 100644
317	--- a/src/components/story/RecordMap.tsx
318	+++ b/src/components/story/RecordMap.tsx
319	@@ -6,8 +6,8 @@ import { cx } from '../../lib/cx'
320	 const states: Record<MapState, { icon: LucideIcon; word: string; style: string }> = {
321	   filed: { icon: Square, word: 'Filed', style: 'bg-action-soft text-action [&_svg]:fill-current' },
322	   revised: { icon: FilePenLine, word: 'Revised', style: 'bg-action-soft text-action' },
323	-  check: { icon: CircleHelp, word: 'Needs checking', style: 'bg-check-soft text-check' },
324	-  absent: { icon: Minus, word: 'Not in the data', style: 'text-muted' },
325	+  check: { icon: CircleHelp, word: 'Needs verification', style: 'bg-check-soft text-check' },
326	+  absent: { icon: Minus, word: 'Missing', style: 'text-muted' },
327	 }
328	 
329	 const { recordMap, years } = story
330	diff --git a/src/components/story/Timeline.tsx b/src/components/story/Timeline.tsx
331	index 8b48191..b0af9a5 100644
332	--- a/src/components/story/Timeline.tsx
333	+++ b/src/components/story/Timeline.tsx
334	@@ -25,7 +25,7 @@ const categories: Record<Category, { word: string; marker: string }> = {
335	   milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
336	   financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
337	   corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
338	-  concern: { word: 'Check this', marker: 'border-flag bg-check-soft text-check border-dashed' },
339	+  concern: { word: 'About the records', marker: 'border-flag bg-check-soft text-check border-dashed' },
340	 }
341	 
342	 function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
343	@@ -38,11 +38,11 @@ function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon
344	 
345	 function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
346	   return (
347	-    <li id={anchor} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
348	+    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
349	       <span className="mt-2">
350	         <Marker category={event.category} icon={icons[event.kind]} />
351	       </span>
352	-      <details className="group min-w-0 flex-1">
353	+      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
354	         <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
355	           <span className="min-w-0 flex-1">
356	             <span className="t-caption block">
357	@@ -83,6 +83,9 @@ function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: Readonl
358	       <p className="t-small mt-1 text-muted">
359	         <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
360	       </p>
361	+      <div className="mt-2">
362	+        <SourceList ids={chapter.sources} showDate={false} />
363	+      </div>
364	       <ol className="mt-4">
365	         {chapter.events.map((event) => (
366	           <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
367	@@ -112,6 +115,7 @@ export function Timeline() {
368	             <KeepYears text={paragraph} />
369	           </p>
370	         ))}
371	+        <SourceList ids={story.openingSources} showDate={false} />
372	       </div>
373	       <p className="t-small mt-4 text-muted">
374	         Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
375	diff --git a/src/components/story/YearPicker.tsx b/src/components/story/YearPicker.tsx
376	index 67f90dc..1d882a2 100644
377	--- a/src/components/story/YearPicker.tsx
378	+++ b/src/components/story/YearPicker.tsx
379	@@ -21,7 +21,7 @@ export function YearPicker({ value, onChange }: { value: string; onChange: (year
380	             {year.status === 'check' && (
381	               <span className="text-xs font-semibold text-check">
382	                 <span aria-hidden="true">check</span>
383	-                <span className="sr-only">needs checking</span>
384	+                <span className="sr-only">needs verification</span>
385	               </span>
386	             )}
387	             {year.status === 'missing' && (
388	diff --git a/src/components/ui/Badge.tsx b/src/components/ui/Badge.tsx
389	index d31a547..e17752a 100644
390	--- a/src/components/ui/Badge.tsx
391	+++ b/src/components/ui/Badge.tsx
392	@@ -1,4 +1,4 @@
393	-import { CircleCheck, CircleDashed, CircleHelp, FilePenLine, TriangleAlert, type LucideIcon } from 'lucide-react'
394	+import { CircleCheck, CircleDashed, CircleHelp, FileCheck, FilePenLine, type LucideIcon } from 'lucide-react'
395	 import type { ReactNode } from 'react'
396	 import { cx } from '../../lib/cx'
397	 
398	@@ -21,10 +21,10 @@ export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof
399	 
400	 /* Data status has fixed words, icons and colours, so it reads the same everywhere and never by colour alone. */
401	 const statuses = {
402	-  confirmed: { tone: 'error', icon: TriangleAlert, label: 'Confirmed inconsistency' },
403	-  check: { tone: 'check', icon: CircleHelp, label: 'Needs checking' },
404	+  confirmed: { tone: 'neutral', icon: FileCheck, label: 'Confirmed in the records' },
405	+  check: { tone: 'check', icon: CircleHelp, label: 'Needs verification' },
406	   revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
407	-  missing: { tone: 'neutral', icon: CircleDashed, label: 'Not in the data' },
408	+  missing: { tone: 'neutral', icon: CircleDashed, label: 'Missing information' },
409	   asFiled: { tone: 'success', icon: CircleCheck, label: 'No issue found' },
410	 } as const
411	 
412	diff --git a/src/components/ui/SourceRef.tsx b/src/components/ui/SourceRef.tsx
413	index 99ca8d3..277937d 100644
414	--- a/src/components/ui/SourceRef.tsx
415	+++ b/src/components/ui/SourceRef.tsx
416	@@ -12,7 +12,7 @@ export function SourceRef({ id, showDate = true }: { id: string; showDate?: bool
417	   const first = rows.at(-1)
418	   const repeated = repeatedNote(rows)
419	 
420	-  if (!first) return <span className="t-caption">Filing {id} not found</span>
421	+  if (!first) return <span className="t-caption">Filing {id} is not in the supplied data</span>
422	 
423	   return (
424	     <div className={cx('min-w-0', open && 'w-full')}>
425	diff --git a/src/services/anomalies/events.ts b/src/services/anomalies/events.ts
426	index daf2caa..130255d 100644
427	--- a/src/services/anomalies/events.ts
428	+++ b/src/services/anomalies/events.ts
429	@@ -22,7 +22,7 @@ export function checkLoans(filings: readonly Filing[]): Issue[] {
430	       if (!repaid.filedOn || matches.some((r) => !r.filedOn || r.filedOn <= repaid.filedOn!)) return []
431	       const first = [...matches].sort(byDate)[0]!
432	       // The order is a fact of the data; what caused it is not known.
433	-      return [{ code: 'loan-order', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
434	+      return [{ code: 'loan-order', kind: 'possible', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
435	     })
436	 }
437	 
438	diff --git a/src/services/narrative/chapters.ts b/src/services/narrative/chapters.ts
439	index 4bfde6f..d7c15da 100644
440	--- a/src/services/narrative/chapters.ts
441	+++ b/src/services/narrative/chapters.ts
442	@@ -39,7 +39,8 @@ export function buildChapters(summary: FinancialSummary, events: readonly StoryE
443	 
444	     const first = inside[0]!.year
445	     const last = inside.at(-1)!.year
446	-    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, events: inside }]
447	+    const sources = [...new Set([from, to].flatMap((y) => (y?.source ? [y.source.id] : [])))]
448	+    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, sources, events: inside }]
449	   })
450	 }
451	 
452	diff --git a/src/services/narrative/charts.ts b/src/services/narrative/charts.ts
453	index caae9d0..e711b76 100644
454	--- a/src/services/narrative/charts.ts
455	+++ b/src/services/narrative/charts.ts
456	@@ -86,7 +86,11 @@ function readingNotes(summary: FinancialSummary): ChartStory['readingNotes'] {
457	         sources: [year, ...around].flatMap((y) => (y.source ? [y.source.id] : [])),
458	       }]
459	     }
460	-    if (year.status === 'missing') return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: [] }]
461	+    if (year.status === 'missing') {
462	+      // Nothing to cite for the year itself, so cite the accounts either side of it.
463	+      const around = [years.slice(0, i).findLast((y) => y.source), years.slice(i + 1).find((y) => y.source)]
464	+      return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])) }]
465	+    }
466	     if (year.revised && year.source && year.history.length) {
467	       return [{ text: `${year.year} shows the revised accounts. The first version is kept.`, sources: [year.source.id, ...year.history.map((f) => f.id)] }]
468	     }
469	diff --git a/src/services/narrative/issues.ts b/src/services/narrative/issues.ts
470	deleted file mode 100644
471	index 3b5c508..0000000
472	--- a/src/services/narrative/issues.ts
473	+++ /dev/null
474	@@ -1,84 +0,0 @@
475	-/* The engine's findings in plain language. */
476	-import { toRupees } from '../normalization/money'
477	-import type { FinancialSummary } from '../financial/summary'
478	-import type { Issue, Note } from './types'
479	-import { date, list, money, percent } from './words'
480	-
481	-const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)
482	-
483	-export function buildIssues(summary: FinancialSummary): { issues: Issue[]; notes: Note[] } {
484	-  const issues: Issue[] = []
485	-  const notes: Note[] = []
486	-  const { years, filings } = summary
487	-  const byRow = (row: number) => filings.find((f) => f.row === row)!
488	-
489	-  for (const year of years.filter((y) => y.status === 'flagged')) {
490	-    const index = years.indexOf(year)
491	-    const before = years.slice(0, index).filter((y) => y.status === 'reported' && y.revenue !== null).at(-1)
492	-    const after = years.slice(index + 1).find((y) => y.status === 'reported' && y.revenue !== null)
493	-    const low = (before ?? after)!.revenue! > year.revenue!
494	-    const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
495	-    // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
496	-    const asCrores = year.source?.unit === 'lakhs' && low && year.source.raw.revenue !== undefined ? toRupees(Number(year.source.raw.revenue), 'crores') : null
497	-    const fits = asCrores !== null && [before, after].every((y) => !y || (asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3))
498	-    const around = [before && `${money(before.revenue!)} in ${before.year}`, after && `${money(after.revenue!)} in ${after.year}`].filter((s): s is string => !!s)
499	-
500	-    issues.push({
501	-      id: `scale-${year.year}`,
502	-      title: `${year.year} figures look far too ${low ? 'small' : 'large'}`,
503	-      status: 'check',
504	-      see: `Revenue is filed as ${money(year.revenue!)}, against ${list(around)}.`,
505	-      matters: fall === null ? 'The trend depends heavily on whether this figure is right.' : `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}.`,
506	-      handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.',
507	-      confirm: `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`,
508	-      sources: [year.source, before?.source, after?.source].flatMap((f) => (f ? [f.id] : [])),
509	-    })
510	-  }
511	-
512	-  for (const found of summary.issues) {
513	-    const sources = [...new Set(found.filings)]
514	-    if (found.code === 'loan-order') {
515	-      const [repaid, ...registrations] = found.rows.map(byRow)
516	-      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
517	-      issues.push({
518	-        id: `loan-order-${repaid!.row}`,
519	-        title: 'Loan repaid before it was registered',
520	-        status: 'check',
521	-        see: `The repayment of ${money(repaid!.amountInr!)} is dated ${days(repaid!.filedOn!, registered)} days before the registration of a loan of the same amount from the same lender.`,
522	-        matters: 'It is not possible to say whether the company still owes this money.',
523	-        handling: `Shows both dates as filed (${date(repaid!.filedOn!)} and ${date(registered)}) and draws no conclusion.`,
524	-        confirm: 'Check the loan and repayment dates with the lender or the original filings.',
525	-        sources,
526	-      })
527	-    } else if (['unresolved-accounts', 'conflicting-id', 'unmarked-multiple-accounts', 'director-mismatch', 'negative-revenue'].includes(found.code)) {
528	-      issues.push({ id: `${found.code}-${found.rows.join('-')}`, title: 'Records disagree', status: 'check', see: found.message, matters: 'Figures or facts that depend on these records may be wrong.', handling: 'Keeps every record and does not choose between them unless a rule allows it.', confirm: 'Check the original filings.', sources })
529	-    } else if (found.code === 'revised-accounts') {
530	-      notes.push({ title: `${found.year} accounts were revised`, text: 'The revised figures are used. The first version stays visible.', sources })
531	-    } else if (found.code === 'repeated-filing') {
532	-      notes.push({ title: 'One filing appears more than once', text: `${found.filings[0]} is listed ${found.rows.length} times with the same content. It is counted once.`, sources })
533	-    } else if (found.code === 'missing-annual-return') {
534	-      const held = summary.shareholders.map((s) => s.year)
535	-      notes.push({ title: 'Few annual returns', text: `Returns appear for ${list(held)} only. This data may be a selection.`, sources: summary.shareholders.map((s) => s.filing) })
536	-    } else if (found.code === 'partial-first-year') {
537	-      notes.push({ title: 'The first year is short', text: `The company was registered during ${found.year}, so growth from that year is not like-for-like.`, sources })
538	-    } else if (['missing-field', 'invalid-field', 'invalid-record', 'unknown-form', 'unparsed-date'].includes(found.code)) {
539	-      notes.push({ title: 'A record could not be fully read', text: found.message, sources })
540	-    }
541	-  }
542	-
543	-  for (const year of summary.missingYears) {
544	-    const index = years.findIndex((y) => y.year === year)
545	-    const around = [years.slice(0, index).filter((y) => y.source).at(-1), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
546	-    issues.push({
547	-      id: `gap-${year}`,
548	-      title: `No accounts for ${year}`,
549	-      status: 'missing',
550	-      see: `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`,
551	-      matters: 'Performance in that year is unknown and one-year growth cannot be worked out.',
552	-      handling: 'Leaves a marked gap. It is never shown as zero.',
553	-      confirm: `Check whether ${year} accounts were filed.`,
554	-      sources: [],
555	-    })
556	-  }
557	-  return { issues, notes }
558	-}
559	diff --git a/src/services/narrative/story.ts b/src/services/narrative/story.ts
560	index 1d3efbb..76c6698 100644
561	--- a/src/services/narrative/story.ts
562	+++ b/src/services/narrative/story.ts
563	@@ -3,7 +3,8 @@ import type { FinancialSummary } from '../financial/summary'
564	 import { buildChapters } from './chapters'
565	 import { buildChartStory } from './charts'
566	 import { buildEvents } from './events'
567	-import { buildIssues } from './issues'
568	+import { buildFindings } from './findings'
569	+import { buildFilingDetails } from './trace'
570	 import type { MapRow, Story } from './types'
571	 import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
572	 import { statusOf, trusted, yearViews } from './years'
573	@@ -11,11 +12,13 @@ import { statusOf, trusted, yearViews } from './years'
574	 export function buildStory(summary: FinancialSummary): Story {
575	   const years = yearViews(summary)
576	   const events = buildEvents(summary)
577	-  const { issues, notes } = buildIssues(summary)
578	+  const findings = buildFindings(summary)
579	   const good = summary.years.filter(trusted)
580	   const [first, latest] = [good[0], summary.latest]
581	   const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
582	-  const toCheck = issues.filter((i) => i.status === 'check')
583	+  const main = findings.filter((f) => f.main)
584	+  // The missing years are counted separately below.
585	+  const toCheck = main.filter((f) => f.classification !== 'missing')
586	 
587	   const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
588	   const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
589	@@ -45,12 +48,16 @@ export function buildStory(summary: FinancialSummary): Story {
590	   ].filter(Boolean)
591	   if (bumps.length) opening.push(`The way there was not straight: ${list(bumps)}.`)
592	 
593	-  const facts: string[] = []
594	+  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
595	+  const facts: Array<{ text: string; sources: string[] }> = []
596	   if (first && latest && first !== latest) {
597	-    facts.push(`Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`)
598	+    facts.push({
599	+      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
600	+      sources: cite(first.year, latest.year),
601	+    })
602	   }
603	-  facts.push(profitRecord)
604	-  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push(`In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`)
605	+  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
606	+  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push({ text: `In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`, sources: cite(latest.year) })
607	 
608	   const reading: string[] = []
609	   if (first && latest && first !== latest) {
610	@@ -81,11 +88,11 @@ export function buildStory(summary: FinancialSummary): Story {
611	   for (const year of summary.years) {
612	     for (const old of year.history) filingNotes.set(old.row, `Replaced by ${year.source?.id ?? 'no filing'}`)
613	     if (year.source && year.revised) filingNotes.set(year.source.row, 'Revised accounts')
614	-    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs checking')
615	+    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs verification')
616	   }
617	   for (const issue of summary.issues) {
618	     if (issue.code === 'repeated-filing') for (const row of issue.rows) filingNotes.set(row, 'Listed twice')
619	-    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs checking')
620	+    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs verification')
621	   }
622	 
623	   const moneyIntro = [
624	@@ -109,11 +116,12 @@ export function buildStory(summary: FinancialSummary): Story {
625	       moneyIntro,
626	     },
627	     opening,
628	+    openingSources: cite(first?.year, latest?.year),
629	     chapters: buildChapters(summary, events),
630	-    issues,
631	-    notes,
632	+    findings,
633	+    filingDetails: buildFilingDetails(summary, findings, events),
634	     recordMap,
635	     filingNotes,
636	-    closing: { facts, reading, checkFirst: issues.map((i) => capitalise(i.title)) },
637	+    closing: { facts, reading, checkFirst: main.map((f) => capitalise(f.title)) },
638	   }
639	 }
640	diff --git a/src/services/narrative/types.ts b/src/services/narrative/types.ts
641	index 3c75e89..3bb0cbf 100644
642	--- a/src/services/narrative/types.ts
643	+++ b/src/services/narrative/types.ts
644	@@ -39,10 +39,41 @@ export type StoryEvent = {
645	   sources: string[]
646	 }
647	 
648	-export type Chapter = { id: string; title: string; period: string; intro: string; events: StoryEvent[] }
649	+export type Chapter = { id: string; title: string; period: string; intro: string; sources: string[]; events: StoryEvent[] }
650	 
651	-export type Issue = { id: string; title: string; status: Exclude<YearStatus, 'asFiled'>; see: string; matters: string; handling: string; confirm: string; sources: string[] }
652	-export type Note = { title: string; text: string; sources: string[] }
653	+/** confirmed: the records themselves show it. verify: looks unusual, cannot be settled here. missing: not in the data. */
654	+export type Classification = 'confirmed' | 'verify' | 'missing'
655	+
656	+export type Finding = {
657	+  id: string
658	+  classification: Classification
659	+  /** Main findings change how the story should be read; the rest are context. */
660	+  main: boolean
661	+  title: string
662	+  /** The filing or financial year concerned. */
663	+  affects: string
664	+  found: string
665	+  matters: string
666	+  handling: string
667	+  /** What would settle it, when something could. */
668	+  confirm: string | null
669	+  /** Filing IDs that support the finding. */
670	+  sources: string[]
671	+  /** Rows of the source file the finding is about, for records without an ID and for the filings list. */
672	+  rows: number[]
673	+  /** A year to show in the charts, when the finding is about one. */
674	+  year: string | null
675	+}
676	+
677	+export type FilingDetail = {
678	+  /** Values this page worked out from the record. Empty when it worked out none. */
679	+  converted: Array<{ label: string; value: string }>
680	+  /** Revision and repeat relationships, in words. */
681	+  relations: Array<{ text: string; row: number | null }>
682	+  findings: Array<{ id: string; title: string; classification: Classification }>
683	+  /** Where the page uses this record. */
684	+  usedIn: Array<{ label: string; href: string; year?: string }>
685	+}
686	 
687	 export type MapState = 'filed' | 'revised' | 'check' | 'absent'
688	 export type MapRow = { label: string; cells: Array<{ year: string; state: MapState; filing?: string }> }
689	@@ -80,11 +111,12 @@ export type Story = {
690	     moneyIntro: string
691	   }
692	   opening: string[]
693	+  openingSources: string[]
694	   chapters: Chapter[]
695	-  issues: Issue[]
696	-  notes: Note[]
697	+  findings: Finding[]
698	+  filingDetails: Map<number, FilingDetail>
699	   recordMap: MapRow[]
700	   /** Short note per source row, for the filings list. */
701	   filingNotes: Map<number, string>
702	-  closing: { facts: string[]; reading: string[]; checkFirst: string[] }
703	+  closing: { facts: Array<{ text: string; sources: string[] }>; reading: string[]; checkFirst: string[] }
704	 }
705	
```

---

### 704. Claude

*2026-12-25 17:43:10 IST · saved record 1854 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0224]`

`command`:

<!-- copy line=1854 part=0 field="input:command" bytes=1083 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat docs/DATA_QUALITY.md docs/SOURCE_TRACEABILITY.md src/components/story/FilingDetail.tsx src/lib/useArrivals.ts src/services/narrative/findings.ts src/services/narrative/trace.ts tests/unit/quality.test.ts | wc -lc; echo "--- scan of every added line and new file for secrets, personal data, local paths, tool names, images:"; { git diff -U0 | grep '^+' ; git ls-files --others --exclude-standard | xargs cat; } > /tmp/p10added.txt; grep -niE 'api[_-]?key|secret|token|passw|bearer|BEGIN [A-Z ]*PRIVATE|AKIA|ghp_|sk-[A-Za-z0-9]{8}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|[A-Za-z]:[\\/]|/Users/|AppData|scratchpad|/tmp/|[PERSONAL NAME REDACTED]|kirtee|[WINDOWS USERNAME REDACTED]|claude|anthropic|\bMCP\b|frontend-toolkit|\.png|\.jpe?g' /tmp/p10added.txt; echo "exit=$?"; echo "--- binary or image files in the change:"; git ls-files --others --exclude-standard | grep -iE '\.(png|jpe?g|webp|gif|zip|log|env)$'; echo "--- tracked ignored dirs:"; git ls-files | grep -E '^(dist|coverage|node_modules)/|\.(png|jpe?g|log|env)$' | head; rm /tmp/p10added.txt
```

<!-- copy line=1854 part=0 field="input-rest" bytes=79 fenced=1 -->
```json
{
 "description": "Scan additions for secrets, personal data and local paths"
}
```

---

### 705. Tool result

*2026-12-25 17:43:12 IST · saved record 1860*

Tool: **Bash** · call `[TOOL CALL 0224]`

<!-- copy line=1860 part=0.0 field="result" bytes=581 fenced=1 -->
```text
    578   34907
--- scan of every added line and new file for secrets, personal data, local paths, tool names, images:
64:+    await view.locator('#checks').screenshot({ path: `${shots}/checks-${width}.png` })
66:+    await view.locator(scale).screenshot({ path: `${shots}/finding-${width}.png` })
69:+    await view.locator('#filings [id^="record-"]').filter({ hasText: 'Findings about this record' }).first().screenshot({ path: `${shots}/record-${width}.png` })
exit=0
--- binary or image files in the change:
--- tracked ignored dirs:
public/favicon.png
public/filesure-logo.png
```

---

### 706. Claude

*2026-12-25 17:43:28 IST · saved record 1870 · model claude-sonnet-5-6*

<!-- noreasoning line=1870 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 707. Claude

*2026-12-25 17:43:28 IST · saved record 1871 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1871 part=0 field="thinking" bytes=224 fenced=1 -->
```text
The scan hits are just screenshot lines in the QA script, which take their folder from an argument, and both PNGs are existing tracked site assets. I'm checking for stale wording in documents this change didn't touch next.


```

---

### 708. Claude

*2026-12-25 17:43:29 IST · saved record 1872 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0225]`

`command`:

<!-- copy line=1872 part=0 field="input:command" bytes=339 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -rniE "needs checking|confirmed inconsistency|not in the data|smaller notes|check this|issues\.ts|buildIssues|story\.issues" docs/ PROJECT_PROGRESS.md; echo "--- trailers on earlier commits:"; git log --format='%h | %an <%ae> | %s%n%(trailers)'; echo "--- config:"; git config user.name; git config user.email
```

<!-- copy line=1872 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "Search docs for outdated wording and check commit conventions"
}
```

---

### 709. Tool result

*2026-12-25 17:43:29 IST · saved record 1873*

Tool: **Bash** · call `[TOOL CALL 0225]`

<!-- copy line=1873 part=0.0 field="result" bytes=4383 fenced=1 -->
```text
docs/ACCEPTANCE_CRITERIA.md:22:| D7 | S1239 stays 8,91,000 as filed and carries a "needs checking" flag |
docs/DATASET_AUDIT.md:32:| 2023-24 | S1239 | ₹8,91,000 | ₹77,000 | 8.6% | withheld (as filed: -98.6%) | needs checking |
docs/DATASET_AUDIT.md:55:Revenue went up while profit went down, so the revision changed more than one line. The reason is not in the data.
docs/DATASET_AUDIT.md:83:The repayment is dated 204 days before the registration. Possible explanations, none provable here: (a) the repayment year is wrong (S1190's ID falls between filings of December 2022 and October 2023); (b) it repays an earlier loan of the same size whose registration is not in the dataset; (c) the registration was filed long after the loan was taken and repaid. The data gives filing dates only, and no loan identifier to pair the two records.
docs/DATASET_AUDIT.md:224:| 8. Proposed treatment | Show as filed with a "needs checking" mark |
docs/DATASET_AUDIT.md:308:| 8. Proposed treatment | Keep the filed date; mark "needs checking" |
docs/DATA_DICTIONARY.md:59:## Not in the dataset
docs/DATA_FLOW.md:71:7. `buildStory` turns this into a "Check this" timeline entry, an issue, a filing note and a map cell.
docs/DATA_ISSUES.md:42:| A | How to draw FY2023-24 | Plot as filed, with a visible "needs checking" marker and its value written; no rescaling |
docs/DESIGN_SYSTEM.md:104:Short sentences, plain words, "Filed on" for dates, "Needs checking" for doubt, "Not in the data" for absence.
docs/INTERACTION_SPECIFICATION.md:37:- 2020-21 is selectable and explains the gap. 2023-24 carries a "?" in its label, read as "needs checking".
docs/INTERACTION_SPECIFICATION.md:70:- A real table (years by record type) with a symbol and hidden text in each cell: Filed, Revised, Needs checking, Not in the data. A visible key.
docs/PRODUCT_REQUIREMENTS.md:36:| M4 | Data-quality issues visible on the page, split into "confirmed" and "needs checking" |
docs/PRODUCT_REQUIREMENTS.md:72:| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "unit needs checking", keep the filed value, keep neighbours readable |
docs/REFERENCE_ANALYSIS.md:113:2. S1190: could be a wrong year (its ID sits between filings from late 2022 and 2023), or a repayment of an earlier loan that is not in the dataset.
docs/REFERENCE_ANALYSIS.md:122:- Not in the dataset: CIN, address, status, balance sheet, the meaning of "profit" (before or after tax), event effective dates.
docs/SOURCE_TRACEABILITY.md:48:- **An ID that is not in the data:** the page says so and offers no link.
docs/USER_JOURNEYS.md:13:| 5 | The records | Something needs checking |
docs/USER_JOURNEYS.md:43:5. Status is read as words ("Needs checking").
docs/UX_ARCHITECTURE.md:33:**As built (Phase 8).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, check this), and a "Summing up" section follows it. Where the wireframes below differ, the built page is current.
docs/UX_ARCHITECTURE.md:79:│     ▸ 2023-24 figures look far too small              Needs checking     │
docs/UX_ARCHITECTURE.md:80:│     ▸ Loan repaid before it was registered            Needs checking     │
docs/UX_ARCHITECTURE.md:81:│     ▸ No accounts for 2020-21                         Not in the data    │
docs/UX_ARCHITECTURE.md:82:│     ▸ Smaller notes (4)                                                  │
docs/UX_ARCHITECTURE.md:144:| Direction | Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking. | A one-year change would rest on the doubtful 2023-24 figure |
PROJECT_PROGRESS.md:102:- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
--- trailers on earlier commits:
630d3fe | Kirtee Bhat <[PERSONAL EMAIL REDACTED]> | docs: update project progress and assignment compliance
Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

96b17fc | Kirtee Bhat <[PERSONAL EMAIL REDACTED]> | Initial implementation: company intelligence story and financial analysis
Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--- config:
Kirtee Bhat
[PERSONAL EMAIL REDACTED]
```

---

### 710. Claude

*2026-12-25 17:43:36 IST · saved record 1876 · model claude-sonnet-5-6*

<!-- noreasoning line=1876 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 711. Claude

*2026-12-25 17:43:36 IST · saved record 1877 · model claude-sonnet-5-6*

**Reasoning (as saved):**

<!-- copy line=1877 part=0 field="thinking" bytes=236 fenced=1 -->
```text
Three small fixes remain in files already in this commit: one stale line in DATA_FLOW.md, two missing sentences in SOURCE_TRACEABILITY.md's "Not linked individually" list, and "awaiting approval" still standing in PROJECT_PROGRESS.md.


```

---

### 712. Claude

*2026-12-25 17:43:37 IST · saved record 1878 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0226]`

`command`:

<!-- copy line=1878 part=0 field="input:command" bytes=895 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -n 62,76p docs/DATA_FLOW.md && python - <<'EOF'
from pathlib import Path
def sub(path, old, new):
    p=Path(path); s=p.read_text(encoding='utf-8'); assert s.count(old)==1,(path,old); p.write_text(s.replace(old,new),encoding='utf-8',newline='\n')
sub('docs/DATA_FLOW.md', 'turns this into a "Check this" timeline entry, an issue, a filing note and a map cell.', 'turns this into a flagged timeline entry, a finding, a filing note and a map cell.')
sub('docs/SOURCE_TRACEABILITY.md', '- "Our reading" and', '- The "Profit record" and "The records" answers in the opening link to the charts and to the findings instead of naming filings.\n- "Our reading" and')
sub('PROJECT_PROGRESS.md', '| Delivered; awaiting approval |', '| Approved |')
EOF
git diff -U0 -- docs/DATA_FLOW.md | tail -4; grep -n "Profit record\|^| 10 " docs/SOURCE_TRACEABILITY.md PROJECT_PROGRESS.md
```

<!-- copy line=1878 part=0 field="input-rest" bytes=55 fenced=1 -->
```json
{
 "description": "Correct three documentation lines"
}
```

---

### 713. Tool result

*2026-12-25 17:43:39 IST · saved record 1884*

Tool: **Bash** · call `[TOOL CALL 0226]`

<!-- copy line=1884 part=0.0 field="result" bytes=1307 fenced=1 -->
```text
## One figure, end to end: FY2023-24 revenue

1. Filed in `S1239` as a number of lakhs.
2. `validateDataset` accepts the number and unit.
3. `toRupees` moves the decimal point in the text: ₹8,91,000.
4. `selectStatement` picks it as the only accounts for the year.
5. `findScaleOutliers` finds it at least 10 times below both neighbours, so the year is `flagged`.
6. `yearOnYear` withholds growth into and out of the year.
7. `buildStory` turns this into a "Check this" timeline entry, an issue, a filing note and a map cell.
8. The page shows the figure as filed, marked, with `S1239` one click away.

## Where derived values are made

| Value | Made in |
+- Filings with an unreadable date are left out of the timeline and reported as a finding.
@@ -70 +71 @@ The only value that changes while the page is open is the selected year: `?year=
-7. `buildStory` turns this into a "Check this" timeline entry, an issue, a filing note and a map cell.
+7. `buildStory` turns this into a flagged timeline entry, a finding, a filing note and a map cell.
docs/SOURCE_TRACEABILITY.md:53:- The "Profit record" and "The records" answers in the opening link to the charts and to the findings instead of naming filings.
PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved |
```

---

### 714. Claude

*2026-12-25 17:43:41 IST · saved record 1886 · model claude-sonnet-5-6*

<!-- noreasoning line=1886 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 715. Claude

*2026-12-25 17:43:41 IST · saved record 1887 · model claude-sonnet-5-6*

<!-- copy line=1887 part=0 field="text" bytes=132 fenced=0 -->
Now the full verification on exactly what will be committed, including the Phase 8 timeline and Phase 9 chart checks in the browser.

---

### 716. Claude

*2026-12-25 17:43:43 IST · saved record 1888 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0227]`

`command`:

<!-- copy line=1888 part=0 field="input:command" bytes=541 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && echo "== typecheck"; npm run typecheck >/tmp/tc.log 2>&1; echo "exit $?"; echo "== lint"; npm run lint >/tmp/lint.log 2>&1; echo "exit $?"; echo "== tests"; npx vitest run --coverage >/tmp/test.log 2>&1; echo "exit $?"; grep -E "Test Files|Tests |Statements|Branches  |Lines  " /tmp/test.log; echo "== build"; npm run build >/tmp/build.log 2>&1; echo "exit $?"; grep -E "built in|error" /tmp/build.log; echo "== audit verifier"; python scripts/audit/verify.py | tail -1; echo "== npm audit"; npm audit 2>&1 | tail -1
```

<!-- copy line=1888 part=0 field="input-rest" bytes=105 fenced=1 -->
```json
{
 "description": "Run typecheck, lint, tests, build, audit verifier and npm audit",
 "timeout": 300000
}
```

---

### 717. Claude

*2026-12-25 17:43:43 IST · saved record 1889 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0228]`

<!-- copy line=1889 part=0 field="input-rest" bytes=173 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort",
 "description": "Start preview server for browser checks",
 "run_in_background": true
}
```

---

### 718. Tool result

*2026-12-25 17:44:42 IST · saved record 1892*

Tool: **Bash** · call `[TOOL CALL 0227]`

<!-- copy line=1892 part=0.0 field="result" bytes=330 fenced=1 -->
```text
== typecheck
exit 0
== lint
exit 0
== tests
exit 0
 Test Files  10 passed (10)
      Tests  146 passed (146)
Statements   : 97.88% ( 878/897 )
Branches     : 94.93% ( 863/909 )
Lines        : 98.11% ( 626/638 )
== build
exit 0
[32m✓ built in 2.91s[39m
== audit verifier
74/74 checks passed
== npm audit
found 0 vulnerabilities
```

---

### 719. Tool result

*2026-12-25 17:44:42 IST · saved record 1893*

Tool: **Bash** · call `[TOOL CALL 0228]`

<!-- copy line=1893 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bqgctbfed. Output is being written to: [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\bqgctbfed.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 720. Claude

*2026-12-25 17:44:45 IST · saved record 1895 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0229]`

`command`:

<!-- copy line=1895 part=0 field="input:command" bytes=504 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && node scripts/qa/check-story.mjs >/tmp/story.log 2>&1; echo "story exit $?"; echo "ok: $(grep -c '^ok' /tmp/story.log)  fail: $(grep -c '^FAIL' /tmp/story.log)"; grep -E "timeline runs|charts are drawn|margin line|readouts|reads out|selects the year|falls back|all checks|problem" /tmp/story.log; node scripts/qa/check-preview.mjs >/tmp/prev.log 2>&1; echo "preview exit $?"; echo "ok: $(grep -c '^ok' /tmp/prev.log)  fail: $(grep -c '^FAIL' /tmp/prev.log)"; tail -1 /tmp/prev.log
```

<!-- copy line=1895 part=0 field="input-rest" bytes=78 fenced=1 -->
```json
{
 "description": "Run story and preview browser checks",
 "timeout": 600000
}
```

---

### 721. Tool result

*2026-12-25 17:47:58 IST · saved record 1897*

Tool: **Bash** · call `[TOOL CALL 0229]`

<!-- copy line=1897 part=0.0 field="result" bytes=635 fenced=1 -->
```text
story exit 0
ok: 77  fail: 0
ok   clicking anywhere in a chart column selects the year
ok   timeline runs from registration to the latest year (17 entries)
ok   phone: tapping a chart column selects the year
ok   three charts are drawn
ok   the margin line breaks at the missing year
ok   the margin line is drawn
ok   the chosen year reads out on each chart (2019-20: ₹1.98 crore | 2019-20: loss of ₹22.6 lakh | 2019-20: −11.4%)
ok   clicking the margin chart selects the year
ok   finding → chart selects the year
ok   chart failure falls back to the table
all checks passed
preview exit 0
ok: 37  fail: 0
all checks passed
```

---

### 722. Claude

*2026-12-25 17:48:01 IST · saved record 1901 · model claude-sonnet-5-6*

<!-- noreasoning line=1901 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 723. Claude

*2026-12-25 17:48:01 IST · saved record 1902 · model claude-sonnet-5-6*

Tool call: **TaskStop** · call `[TOOL CALL 0230]`

<!-- copy line=1902 part=0 field="input-rest" bytes=27 fenced=1 -->
```json
{
 "task_id": "bqgctbfed"
}
```

---

### 724. Tool result

*2026-12-25 17:48:01 IST · saved record 1903*

Tool: **TaskStop** · call `[TOOL CALL 0230]`

<!-- copy line=1903 part=0.0 field="result" bytes=249 fenced=1 -->
```text
{"message":"Successfully stopped task: bqgctbfed (cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort)","task_id":"bqgctbfed","task_type":"local_bash","command":"cd \"[PROJECT FOLDER]\" && npx vite preview --port 4173 --strictPort"}
```

---

### 725. Claude

*2026-12-25 17:48:05 IST · saved record 1904 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0231]`

`command`:

<!-- copy line=1904 part=0 field="input:command" bytes=1369 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git add -- PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md docs/DATA_FLOW.md docs/DATA_ISSUES.md docs/TECHNICAL_ARCHITECTURE.md docs/DATA_QUALITY.md docs/SOURCE_TRACEABILITY.md scripts/qa/check-story.mjs src/App.tsx src/components/chart/YearBars.tsx src/components/story/Checks.tsx src/components/story/Closing.tsx src/components/story/FiguresTable.tsx src/components/story/FilingDetail.tsx src/components/story/Filings.tsx src/components/story/Money.tsx src/components/story/RecordMap.tsx src/components/story/Timeline.tsx src/components/story/YearPicker.tsx src/components/ui/Badge.tsx src/components/ui/SourceRef.tsx src/lib/useArrivals.ts src/services/anomalies/events.ts src/services/narrative/chapters.ts src/services/narrative/charts.ts src/services/narrative/findings.ts src/services/narrative/issues.ts src/services/narrative/story.ts src/services/narrative/trace.ts src/services/narrative/types.ts tests/unit/evidence.test.ts tests/unit/narrative.test.ts tests/unit/robustness.test.ts tests/unit/quality.test.ts && git diff --cached --name-status && echo "count: $(git diff --cached --name-only | wc -l)" && git diff --cached --check && echo "whitespace ok" && echo "unstaged/untracked left:" && git status --porcelain --untracked-files=all | grep -v '^[MADR] ' ; echo "raw staged?"; git diff --cached --name-only | grep -c '^data/'
```

<!-- copy line=1904 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "Stage the Phase 10 files and verify the staged list"
}
```

---

### 726. Tool result

*2026-12-25 17:48:07 IST · saved record 1910*

Tool: **Bash** · call `[TOOL CALL 0231]`

<!-- copy line=1910 part=0.0 field="result" bytes=1143 fenced=1 -->
```text
M	PROJECT_PROGRESS.md
M	docs/ASSIGNMENT_COMPLIANCE.md
M	docs/DATA_FLOW.md
M	docs/DATA_ISSUES.md
A	docs/DATA_QUALITY.md
A	docs/SOURCE_TRACEABILITY.md
M	docs/TECHNICAL_ARCHITECTURE.md
M	scripts/qa/check-story.mjs
M	src/App.tsx
M	src/components/chart/YearBars.tsx
M	src/components/story/Checks.tsx
M	src/components/story/Closing.tsx
M	src/components/story/FiguresTable.tsx
A	src/components/story/FilingDetail.tsx
M	src/components/story/Filings.tsx
M	src/components/story/Money.tsx
M	src/components/story/RecordMap.tsx
M	src/components/story/Timeline.tsx
M	src/components/story/YearPicker.tsx
M	src/components/ui/Badge.tsx
M	src/components/ui/SourceRef.tsx
A	src/lib/useArrivals.ts
M	src/services/anomalies/events.ts
M	src/services/narrative/chapters.ts
M	src/services/narrative/charts.ts
A	src/services/narrative/findings.ts
D	src/services/narrative/issues.ts
M	src/services/narrative/story.ts
A	src/services/narrative/trace.ts
M	src/services/narrative/types.ts
M	tests/unit/evidence.test.ts
M	tests/unit/narrative.test.ts
A	tests/unit/quality.test.ts
M	tests/unit/robustness.test.ts
count: 34
whitespace ok
unstaged/untracked left:
raw staged?
0
```

---

### 727. Claude

*2026-12-25 17:48:09 IST · saved record 1915 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0232]`

`command`:

<!-- copy line=1915 part=0 field="input:command" bytes=494 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git commit -q -m "feat: add data quality and source traceability" -m "Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>" && git log -1 --format='hash: %H%nauthor: %an <%ae>%nsubject: %s%nbody: %b' && git show --stat --format= HEAD | tail -1 && echo "--- history:" && git log --oneline && echo "--- status:" && git status && echo "--- remotes: [$(git remote -v)]" && git branch -a -vv && echo "--- raw at HEAD:" && git show HEAD:data/raw/filings.json | sha256sum
```

<!-- copy line=1915 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "description": "Create the Phase 10 commit and verify the result"
}
```

---

### 728. Tool result

*2026-12-25 17:48:11 IST · saved record 1916*

Tool: **Bash** · call `[TOOL CALL 0232]`

<!-- copy line=1916 part=0.0 field="result" bytes=712 fenced=1 -->
```text
hash: c01af2c1ce51b326b0485936f83eb3afce5d843e
author: Kirtee Bhat <[PERSONAL EMAIL REDACTED]>
subject: feat: add data quality and source traceability
body: Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

 34 files changed, 836 insertions(+), 195 deletions(-)
--- history:
c01af2c feat: add data quality and source traceability
630d3fe docs: update project progress and assignment compliance
96b17fc Initial implementation: company intelligence story and financial analysis
--- status:
On branch main
nothing to commit, working tree clean
--- remotes: []
* main c01af2c feat: add data quality and source traceability
--- raw at HEAD:
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *-
```

---

### 729. Claude

*2026-12-25 17:48:18 IST · saved record 1918 · model claude-sonnet-5-6*

<!-- noreasoning line=1918 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 730. Claude

*2026-12-25 17:48:20 IST · saved record 1919 · model claude-sonnet-5-6*

<!-- copy line=1919 part=0 field="text" bytes=2903 fenced=1 -->
```text
I committed Phase 10 locally on `main`. No remote exists, nothing was pushed or deployed, and I haven't started Phase 11.

- **Hash:** `c01af2c1ce51b326b0485936f83eb3afce5d843e`
- **Message:** `feat: add data quality and source traceability`, with the `Co-Authored-By: Claude Sonnet 5.6` line that the two earlier commits also carry
- **Git author:** Kirtee Bhat <[PERSONAL EMAIL REDACTED]>
- **Git status:** clean, nothing uncommitted or untracked

**Files included (34)**

| Group | Files |
|---|---|
| New (7) | `DATA_QUALITY.md`, `SOURCE_TRACEABILITY.md`, `FilingDetail.tsx`, `useArrivals.ts`, `findings.ts`, `trace.ts`, `quality.test.ts` |
| Removed (1) | `issues.ts`, replaced by `findings.ts` |
| Changed source (17) | `App.tsx`, `YearBars.tsx`, `Checks.tsx`, `Closing.tsx`, `FiguresTable.tsx`, `Filings.tsx`, `Money.tsx`, `RecordMap.tsx`, `Timeline.tsx`, `YearPicker.tsx`, `Badge.tsx`, `SourceRef.tsx`, `events.ts`, `chapters.ts`, `charts.ts`, `story.ts`, `types.ts` |
| Changed tests and checks (4) | `evidence.test.ts`, `narrative.test.ts`, `robustness.test.ts`, `check-story.mjs` |
| Changed documents (5) | `PROJECT_PROGRESS.md`, `ASSIGNMENT_COMPLIANCE.md`, `DATA_FLOW.md`, `DATA_ISSUES.md`, `TECHNICAL_ARCHITECTURE.md` |

**Review before committing**
- **Raw data:** `data/raw/filings.json` is unchanged; its checksum still starts `ba2e47f2` and ends `dff1c`.
- **Sensitive content:** I found no secrets, personal information, local paths or screenshots in the added lines.
- **Four documents:** the changes are limited to the new classification names, the replaced issue list and requirement M4 moving from "Partly" to "Met".
- **Three fixes made during review:** an outdated line in `DATA_FLOW.md`, two opening sentences missing from the "Not linked individually" list in `SOURCE_TRACEABILITY.md`, and Phase 10 now marked "Approved".
- **One narrowed test:** the loan tests in `evidence.test.ts` now check only the loan-order finding, because missing amounts now produce findings of their own.

**Final test results**

| Check | Result |
|---|---|
| Typecheck, lint | clean |
| Unit tests | 146 passed |
| Coverage | 98% lines, 95% branches |
| Production build | succeeded |
| Audit verifier | 74/74 |
| npm audit | 0 vulnerabilities |
| Story browser checks | 77 passed, 0 failed |
| Preview browser checks | 37 passed, 0 failed |

Phase 8 and 9 behaviour is intact: the 17 timeline entries, three charts, year selection, gap in the margin line and table fallback all passed.

**Still open**
- **Older wording:** `DESIGN_SYSTEM.md` and `INTERACTION_SPECIFICATION.md` still say "Needs checking" and "Not in the data", which no longer matches the status labels. A few planning documents do too. I left them out of this commit; updating the first two would be a small documentation commit.
- **Privacy audit:** kept separate. I didn't rewrite history or remove any AI development evidence.
```
