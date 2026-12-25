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

Path B exists so the reader sees the original record, not our version of it. It does not require a record to pass validation, so a damaged one is still listed. It takes one thing from Path A: whether repeated rows are identical.

The two are joined by the **filing ID** (in every timeline entry and finding) and the **row number** (in engine issues, findings and filing details). The ID is not unique in the file; the row is.

## What each section reads

| Section | Reads |
|---|---|
| Opening | `story.headline`, `story.latest`, company name |
| Revenue and profit | `story.years`, `story.charts`, `story.headline.moneyIntro`, event counts from `story.chapters` |
| Timeline | `story.opening`, `story.chapters` |
| Checks | `story.recordMap`, `story.findings` |
| Summing up | `story.closing` |
| All filings | `filingRows`, `story.filingNotes` |
| Method, header, footer | fixed text, dataset note |

The only value that changes while the page is open is the selected year: `?year=` → `App` → chart, picker and panel.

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
| Rupees | `normalization/money.ts` (also restated beside raw records by `data/filings.ts`, using the same function) |
| Growth, comparison, margin | `financial/metrics.ts` |
| Rupee change in profit | `financial/years.ts` |
| Price per share, revision differences, days between loan dates | `narrative/` |
| Chart heights (crore) | `chart/YearBars.tsx`, display only |
