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
- The "Profit record" and "The records" answers in the opening link to the charts and to the findings instead of naming filings.
- "Our reading" and "Before relying on the trend, check" in Summing up are explanation; the second links to the findings, which cite the filings.

## Verification

`tests/unit/quality.test.ts` checks that every filing cited by a finding exists, that money facts and chapters carry sources, and the record-to-record and record-to-page links. `scripts/qa/check-story.mjs` follows the routes in Edge. `python scripts/audit/verify.py` checks the audit figures against the raw file.
