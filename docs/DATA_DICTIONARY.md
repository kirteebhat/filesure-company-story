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

## Derived fields as first proposed

Written before the engine was built. The engine now exists; its actual field names and types are in [models.ts](../src/data/models.ts).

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
