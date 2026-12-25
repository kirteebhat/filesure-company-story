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
