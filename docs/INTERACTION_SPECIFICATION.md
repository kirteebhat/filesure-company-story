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

An unknown year in the address is ignored and the latest year used. An unknown filing gets a message above the filing list, which then shows all types; changing the filter clears the message.

Ctrl, Shift, Alt, Cmd and middle clicks on in-page links are left to the browser. The current tab does not change.

## Components

### 1. "See what" link (The records)
Ordinary link to the checks section, labelled "See what needs verification". Focus moves to its heading. On phones it sits, with its sentence, under the opening figures; on wider screens it is the third answer.

### 2. Source reference
- **Trigger:** click, tap, Enter or Space on the button showing filing ID (and filed date where there is room).
- **Result:** raw record opens in place, with exact rupee values beside the filed values, and a "Show in all filings" link.
- **Again:** closes. Several may be open.
- **Screen reader:** button with expanded state, "Source filing S1266".
- **S1081:** one reference, shows both rows and says they match.

### 3. Year selector
- Nine radio buttons, one group. One row on wide screens, two rows on phones.
- Arrow keys move and select. Tab enters and leaves the group.
- 2020-21 is selectable and explains the gap. 2023-24 shows "check" in its label, read as "needs verification". Each year is read in full ("FY24, 2023-24").
- Drives the chart highlight and the year panel.

### 4. Charts
| Input | Behaviour |
|---|---|
| Hover | Tooltip: year, value, status. Both charts mark the same year |
| Click or tap a year column (whole column, not only the bar) | Selects that year |
| Keyboard | Handled by the year selector, so the charts add no tab stops |
| Screen reader | Short chart description; values from the table |

Selected year: a lavender band behind its column; bars keep full strength. No tooltip on touch screens.

### 5. Year panel
- Shows revenue, profit or loss, margin ("calculated"), one sentence, status badges, source references, and a link to that year's events if any.
- 2021-22 also shows "Original" figures and differences, collapsed under "What changed".
- 2020-21 shows no numbers and no zeros.
- Updates announced politely. Keeps a minimum height so the page does not jump.
- Below 1024px it sits under the charts; each chart prints the chosen value, so a choice is answered at once.

### 6. View as table
Native disclosure under the charts. Columns: year, revenue, profit, margin, status, source.

### 7. Event item
- Always shows year, one line, and status.
- Events needing explanation (loan, revision) expand for dates, detail and sources. Simple events show sources directly with no expander.

### 8. Issue (anomaly explanation)
- Findings are grouped under three statuses: Needs verification, Missing information, Confirmed in the records.
- Closed: title and what it affects.
- Open, in fixed order: **What was found**, **Why it matters**, **What this page does**, **What would settle it** (when something could), source records.
- The 2023-24 item states the crores possibility here only, labelled as a possibility.

### 9. Record map
- A real table (years by record type) with a symbol and hidden text in each cell: Filed, Revised, Needs verification, Missing. A visible key.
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
