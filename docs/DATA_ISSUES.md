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
| DQ-07 | Loan repaid before it was registered | S1190, S1102 | Needs verification (date order is as filed; cause open) | High | Order confirmed; cause unknown | Keep dates; say outcome cannot be determined | Yes |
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
| A | How to draw FY2023-24 | Plot as filed, with a visible "needs verification" marker and its value written; no rescaling |
| B | Offer a "what if it is crores" view? | Not in the main chart; one sentence in the issue's detail |
| C | Show the 2022-23 → 2024-25 comparison that skips the flagged year? | Yes, labelled "over two years" |
| D | Representative row for S1081 | The ISO-dated row |
