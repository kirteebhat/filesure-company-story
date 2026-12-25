# Data flow

From the filings file to the screen, as built. Companion to [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md). Rules are in [CALCULATION_RULES.md](CALCULATION_RULES.md).

## Two paths from one file

```
data/raw/filings.json   (bundled at build time)
│
├── Path A: analysis ─────────────────────────────────────────────
│   validateDataset      ValidRecord[] + rejected + issues
│   normalize            Filing[]  (ISO dates, integer rupees)
│   findDuplicates       distinct filings; repeats remembered by row
│   buildYears           one YearRecord per year, gaps included
│     ├ selectStatement    which version of the accounts counts
│     ├ findScaleOutliers  flags, never changes
│     └ margin, growth     or the reason there is none
│   checkLoans, reconstructBoard, annual-return gaps
│   = FinancialSummary            src/data/dataset.ts
│        │
│   buildStory
│     ├ yearViews          chart, table, year panel
│     ├ buildChartStory    chart summaries, notes, year-on-year rows
│     ├ buildEvents        timeline entries
│     ├ buildChapters      grouping
│     ├ buildFindings      "Check before relying on this"
│     ├ buildFilingDetails what each record was used for
│     └ headline, opening, record map, filing notes, closing
│   = Story                       src/data/story.ts
│
└── Path B: evidence ─────────────────────────────────────────────
    filingRows             every record as filed, damaged ones included
                           src/data/filings.ts
                           → "All filings" and source panels
```

Path B exists so the reader sees the original record, not our version of it. It does not require a record to pass validation, so a damaged one is still listed. It takes two things from Path A: whether repeated rows are identical, and the rupee values shown beside a record. It reads each filed date with the engine's parser, so that a rejected record can still be listed and sorted.

The two are joined by the **filing ID** (in every timeline entry and finding) and the **row number** (in engine issues, findings and filing details). The ID is not unique in the file; the row is.

## What each section reads

In page order.

| Section | Reads |
|---|---|
| Header | fixed text |
| Opening | `story.headline`, `story.latest`, company name |
| Revenue and profit | `story.years`, `story.charts`, `story.headline.moneyIntro`, event counts from `story.chapters` |
| Timeline | `story.opening`, `story.openingSources`, `story.chapters` |
| Checks | `story.recordMap`, `story.findings` |
| All filings | `filingRows`, `story.filingNotes`, `story.filingDetails` |
| How we read these filings | fixed text, the unusual-value threshold |
| Summing up | `story.closing` |
| Footer | dataset note |

The only financial choice that changes while the page is open is the selected year: `?year=` → `App` → picker and panel, then the charts, which redraw a moment later. Back and Forward read the year from the address again.

## Moving between sections

| Link | Handled by | What happens |
|---|---|---|
| `#filing-ID`, `#row-N` | `Filings` | Clears the type filter, opens and focuses the record. An ID that is not in the data gets a message |
| `#finding-…`, `#event-…` | `useArrivals` | Opens the folded content and focuses its heading |
| A link with `data-year` | `useArrivals` | Selects that year, then goes to the charts |
| Any of these, or a section, as the address first opened | the same | Scrolls to the target |
| Back | browser, `useArrivals` | The browser restores the scroll position; the keyboard returns to the link that was followed. Opened content stays open |

A listener must not scroll before the browser has changed the address: the browser saves the position being left at that moment, and Back would return to the wrong place.

## Timeline dependencies

- Entries come from `FinancialSummary`: filings (registration, shares, loans, directors), shareholder counts, years (results, revisions, gaps) and loan-order issues.
- A year's results are placed at 31 March of that year; other events at their filing date.
- Filings with an unreadable date are left out of the timeline and reported as a finding.
- Chapters depend on the first profitable year and the first missing year.
- Links from the year panel rely on anchors named `events-{year}`.

## One figure, end to end: FY2023-24 revenue

1. Filed in `S1239` as a number of lakhs.
2. `validateDataset` accepts the number and unit.
3. `toRupees` moves the decimal point in the text: ₹8,91,000.
4. `selectStatement` picks it as the only accounts for the year.
5. `findScaleOutliers` finds it at least 10 times below both neighbours, so the year is `flagged`.
6. `yearOnYear` withholds growth into and out of the year.
7. `buildStory` turns this into a flagged timeline entry, a finding, a filing note and a map cell.
8. The page shows the figure as filed, marked, with `S1239` one click away.

## Where derived values are made

| Value | Made in |
|---|---|
| Rupees | `normalization/money.ts`. Records shown to the reader use these values. A finding also uses it to say what an unusual figure would be in crores |
| Growth, comparison, margin | `financial/metrics.ts` |
| Rupee change in profit | `financial/years.ts` |
| Price per share, revision differences, days between loan dates | `narrative/` |
| Chart heights (crore) | `chart/YearBars.tsx`, display only |
