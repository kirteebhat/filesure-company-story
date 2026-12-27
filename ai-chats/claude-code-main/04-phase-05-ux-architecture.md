# Claude Code main conversation: phase 05 ux architecture

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 4. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 198. User

*2026-12-25 14:51:57 IST · saved record 531*

<!-- copy line=531 part=0 field="text" bytes=1517 fenced=1 -->
```text


<pasted_content id="99dc">
# PHASE 05 — STORYTELLING UX ARCHITECTURE

Design the complete user experience for the FileSure Company Story page.

The visitor should understand the company's position within 30–60 seconds.

Create an information architecture that answers:

1. Who is this company?
2. What is its financial position?
3. Is it growing or declining?
4. What happened over the years?
5. What important business events occurred?
6. What data requires attention?
7. How reliable are the available financial records?

Propose the complete page structure and section hierarchy.

Explore:
- Editorial hero section.
- Company identity.
- Executive summary.
- Financial highlights.
- Revenue and profit story.
- Year-by-year narrative.
- Important corporate events.
- Data-quality insights.
- Filing source explorer.
- Methodology and disclosures.

Design interactions that make information progressively understandable.

Examples:
- Selecting a financial year.
- Expanding a story event.
- Hovering or tapping a chart point.
- Opening the source filing.
- Exploring an anomaly explanation.

Avoid unnecessary navigation and excessive controls.

Create desktop and mobile wireframes or design references.

Document the intended behaviour of every interactive component.

Create:
- docs/UX_ARCHITECTURE.md
- docs/USER_JOURNEYS.md
- docs/INTERACTION_SPECIFICATION.md

Do not proceed to full implementation until the UX architecture is reviewed.

Update PROJECT_PROGRESS.md and STOP.
</pasted_content id="99dc">

```

---

### 199. Claude

*2026-12-25 14:52:29 IST · saved record 536 · model claude-sonnet-5-6*

<!-- noreasoning line=536 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 200. Claude

*2026-12-25 14:52:30 IST · saved record 537 · model claude-sonnet-5-6*

<!-- copy line=537 part=0 field="text" bytes=170 fenced=0 -->
Starting Phase 5, which is design documents only, with no page code. I'm designing against the audited data, so every sample sentence in the wireframes uses real figures.

---

### 201. Claude

*2026-12-25 14:52:50 IST · saved record 538 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0066]`

`content`:

<!-- copy line=538 part=0 field="input:content" bytes=11866 fenced=1 -->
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

````

<!-- copy line=538 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\docs\\UX_ARCHITECTURE.md"
}
```

---

### 202. Claude

*2026-12-25 14:52:56 IST · saved record 539 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0067]`

`content`:

<!-- copy line=539 part=0 field="input:content" bytes=2458 fenced=1 -->
```text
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

```

<!-- copy line=539 part=0 field="input-rest" bytes=60 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\docs\\USER_JOURNEYS.md"
}
```

---

### 203. Claude

*2026-12-25 14:53:07 IST · saved record 540 · model claude-sonnet-5-6*

Tool call: **Write** · call `[TOOL CALL 0068]`

`content`:

<!-- copy line=540 part=0 field="input:content" bytes=4412 fenced=1 -->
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

Selected year: full strength with its label bold; others slightly lighter but still 3:1. No tooltip stays open on touch.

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

```

<!-- copy line=540 part=0 field="input-rest" bytes=72 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\docs\\INTERACTION_SPECIFICATION.md"
}
```

---

### 204. Claude

*2026-12-25 14:53:11 IST · saved record 541 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0069]`

`command`:

<!-- copy line=541 part=0 field="input:command" bytes=1636 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat > patch.py <<'EOF'
p = 'PROJECT_PROGRESS.md'
t = open(p, encoding='utf-8').read()
def sub(old, new):
    global t
    assert t.count(old) == 1, old
    t = t.replace(old, new)
sub("| 4 | FileSure design system | Delivered; awaiting approval |\n| 5-15 | Titles not yet provided | Not started |",
    """| 4 | FileSure design system | Approved (next phase issued) |
| 5 | Storytelling UX architecture | Delivered; awaiting review |
| 6-15 | Titles not yet provided | Not started |

## Phase 5 output

- docs/UX_ARCHITECTURE.md, docs/USER_JOURNEYS.md, docs/INTERACTION_SPECIFICATION.md
- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
- Dependency: the page templates need the data layer (normalisation, calculations, issue detection), which no phase so far has covered
- No code changed""")
open(p, 'w', encoding='utf-8', newline='\n').write(t)
EOF
PYTHONIOENCODING=utf-8 python patch.py && rm patch.py && ls docs && python - <<'EOF'
import json
F=json.load(open('data/raw/filings.json',encoding='utf-8'))['filings']
u={'rupees':1,'lakhs':1e5,'crores':1e7}
y={}
for f in F:
    if f['form']=='Accounts': y[f['financial_year']]=(f['revenue']*u[f['unit']],f['profit']*u[f['unit']])
print('reported years',len(y),'profit years',sum(p>0 for _,p in y.values()),'losses',[k for k,(r,p) in y.items() if p<0])
r,p=y['2024-25']; print('margin',round(p/r*100,1),'two-year',round((r/y['2022-23'][0]-1)*100,1),'highest',r==max(a for a,_ in y.values()),p==max(b for _,b in y.values()))
EOF
```

<!-- copy line=541 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Update progress and check the figures quoted in the designs"
}
```

---

### 205. Tool result

*2026-12-25 14:53:11 IST · saved record 543*

Tool: **Write** · call `[TOOL CALL 0066]`

<!-- copy line=543 part=0.0 field="result" bytes=138 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\docs\UX_ARCHITECTURE.md (file state is current in your context — no need to Read it back)
```

---

### 206. Tool result

*2026-12-25 14:53:11 IST · saved record 552*

Tool: **Write** · call `[TOOL CALL 0067]`

<!-- copy line=552 part=0.0 field="result" bytes=136 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\docs\USER_JOURNEYS.md (file state is current in your context — no need to Read it back)
```

---

### 207. Tool result

*2026-12-25 14:53:11 IST · saved record 554*

Tool: **Write** · call `[TOOL CALL 0068]`

<!-- copy line=554 part=0.0 field="result" bytes=148 fenced=1 -->
```text
File created successfully at: [PROJECT FOLDER]\docs\INTERACTION_SPECIFICATION.md (file state is current in your context — no need to Read it back)
```

---

### 208. Tool result

*2026-12-25 14:53:13 IST · saved record 555*

Tool: **Bash** · call `[TOOL CALL 0069]`

<!-- copy line=555 part=0.0 field="result" bytes=306 fenced=1 -->
```text
ACCEPTANCE_CRITERIA.md
DATASET_AUDIT.md
DATA_DICTIONARY.md
DATA_ISSUES.md
DESIGN_SYSTEM.md
INTERACTION_SPECIFICATION.md
PRODUCT_REQUIREMENTS.md
REFERENCE_ANALYSIS.md
USER_JOURNEYS.md
UX_ARCHITECTURE.md
reported years 8 profit years 6 losses ['2016-17', '2019-20']
margin 9.1 two-year 76.3 highest True True
```

---

### 209. Claude

*2026-12-25 14:53:19 IST · saved record 559 · model claude-sonnet-5-6*

<!-- noreasoning line=559 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 210. Claude

*2026-12-25 14:53:20 IST · saved record 560 · model claude-sonnet-5-6*

<!-- copy line=560 part=0 field="text" bytes=2396 fenced=0 -->
Written for: you, with the three documents readable by a FileSure reviewer.

The UX is designed and ready for your review. I changed no code.

## The idea

The page **states the answer in a sentence, then lets the reader check it**:

> In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue.

Three short answers follow, and together these make up the 30-second read:

- **Direction:** revenue up 76.3% over two years.
- **Profit record:** profit in 6 of 8 reported years.
- **The records:** 2 things need checking and 1 year is missing.

## Page order

1. Company name and the opening sentence
2. The three answers
3. Revenue and profit, with a year selector and a panel for the chosen year
4. What happened (business events only)
5. Check before relying on this, with a grid showing which years have which records
6. All filings
7. How we read these filings

## Judgement calls to review

- **Sentence instead of large number tiles.** It reads faster for people without financial training, but looks less like a dashboard.
- **No one-year growth figure up front.** It would depend on the doubtful 2023-24 value, so the page compares 2022-23 with 2024-25 and says so.
- **No reliability score.** Any score would be invented, so the grid shows what exists and what's wrong with it.
- **Events run oldest first** to read as a story, while the filings list runs newest first, like FileSure's tables.

## Files

- [UX_ARCHITECTURE.md](../../docs/UX_ARCHITECTURE.md): page structure, desktop and phone wireframes, and the exact wording for each year.
- [USER_JOURNEYS.md](../../docs/USER_JOURNEYS.md): five readers, including an accountant, a lawyer and a keyboard user.
- [INTERACTION_SPECIFICATION.md](../../docs/INTERACTION_SPECIFICATION.md): every interactive element, including failure cases.
- [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md): updated.

I checked the counts and percentages in the three answers against the raw file. The journeys are my assumptions and haven't been tried with real people.

## Before building

- **The data layer hasn't been built.** The page needs the code that converts units, handles revisions and detects issues, and neither Phase 4 nor this one covered it. If your next prompt isn't that, I suggest doing it first.
- **The take-home brief is still unread**, and it may require sections I haven't included.

I've stopped here for your review.
