# Acceptance criteria

Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).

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
| D7 | S1239 stays 8,91,000 as filed and carries a "needs verification" flag |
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

## State at Phase 12

As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.

| ID | State | Evidence and gaps |
|---|---|---|
| C1 | Not tested | Nobody has done the timed read |
| C2 | Met for the opening answer | Browser checks at 1280×720 and 390×844; phones also at 320, 360 and 375px wide |
| D1 to D10 | Met | Unit tests; money figures are also compared with an independent Python calculation |
| T1 | Built, partly checked | Browser checks follow the main routes; not every item was audited |
| T2 | Partly | Margin, rupee conversions beside records and price per share are labelled. Growth percentages and “about ₹9 of every ₹100” are not |
| T3 | Met | Findings are grouped and worded by classification |
| U1 | Met | No horizontal scroll at any of the listed widths, or at 320, 375 and 430px |
| U2 | Met in Edge | Tab reaches every control with a visible outline; tap areas are 44×44px at touch sizes. No physical device |
| U3 | Met for design tokens | Contrast is unit-tested; axe reports no violations |
| U4 | Met | Charts have a table; status uses words or icons as well as colour |
| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the lower range is accepted for the submission |
| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
| U7 | Met in Edge | No console errors or warnings in browser checks; reduced-motion rule in place |
| U8 | Met | Unit-tested formatting |
| R1 | Met | Results in [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) |
| R2 | Not met | Not deployed. Vercel configuration is ready |
| R3 | Met | `README.md`, written in Phase 14 |
| R4 | Met | Stated in the opening and footer |
