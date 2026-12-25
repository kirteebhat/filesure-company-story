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
- Loan: a repayment dated before every registration with the same lender and amount is reported. No loan ID exists to pair them properly. A missing lender or amount never counts as a match, and the order is not judged if any date involved cannot be read.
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
- The page reads the engine through `src/services/narrative` and `src/data/story.ts`. No figure on the page is typed in by hand.
