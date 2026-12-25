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
