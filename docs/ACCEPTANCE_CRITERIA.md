# Acceptance criteria

Status: draft 1 (Phase 1). To be revised once the brief is read. None has been tested; nothing is built.

## Comprehension

| ID | Criterion | How to check |
|---|---|---|
| C1 | A person new to the page answers, within 60 seconds: latest revenue, whether it made a profit, which years had losses, one major event, one data problem. Target 4 of 5 | Timed read with 1 to 3 people |
| C2 | The summary is visible without scrolling at 1280×720 and within one scroll at 390×844 | Screenshots |

## Data accuracy (unit tests)

| ID | Criterion |
|---|---|
| D1 | All 19 raw records load; the raw input is unchanged after processing |
| D2 | S1081 is counted once and reported as a duplicate; both records remain viewable |
| D3 | Both date formats parse to 2019-10-29; an unparseable date raises an issue, not a guess |
| D4 | Every account converts to the rupee values in REFERENCE_ANALYSIS.md section 6 |
| D5 | FY2020-21 is `missing`, never 0, and the chart shows a labelled gap |
| D6 | FY2021-22 uses S1171 and links to S1166 |
| D7 | S1239 stays 8,91,000 as filed and carries a "needs checking" flag |
| D8 | S1190 before S1102 is reported |
| D9 | No year-on-year percentage for 2021-22 (gap) without explanation, or for 2023-24 and 2024-25 (flagged); 2016-17 to 2017-18 is marked as possibly part-year |
| D10 | An unknown unit or missing field raises an issue instead of producing a number |

## Traceability

| ID | Criterion |
|---|---|
| T1 | Every figure, event and insight on the page reaches its filing (ID, form, filed date, original value and unit) in at most 2 actions |
| T2 | Calculated values are labelled as calculated |
| T3 | Confirmed inconsistencies and possible anomalies are visually and verbally distinct |

## Usability, accessibility, performance

| ID | Criterion |
|---|---|
| U1 | No horizontal page scroll at 360, 390, 768, 1024, 1280, 1440, 1920 |
| U2 | Every control works by keyboard with a visible focus indicator; touch targets at least 44×44px |
| U3 | Text contrast at least 4.5:1 (3:1 large text and chart marks) |
| U4 | Chart values are available as a table; meaning never depends on colour alone |
| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
| U7 | Reduced motion is respected; no console errors or warnings |
| U8 | Numbers use ₹ with lakh or crore and Indian digit grouping, consistently |

## Delivery

| ID | Criterion |
|---|---|
| R1 | Type check, lint, tests and production build pass, with output recorded in PROJECT_PROGRESS.md |
| R2 | The public URL opens in a private window and matches the tested build |
| R3 | README explains data rules, assumptions, known limits and how to run it |
| R4 | The page states the data is fictional and the project is not an official FileSure page |
