# Technical architecture

What the repository contains as of 25 December 2026, updated in Phase 12. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).

## 1. In one paragraph

A static, client-only React page. The filings file is bundled into the JavaScript at build time. Pure TypeScript functions turn it into a financial summary, then into the page's words. React components display that result. There is no server, database, router, state library, environment variable or external API call.

## 2. Stack

| Concern | Choice |
|---|---|
| UI | React 19, TypeScript 6 (`strict`, `noUncheckedIndexedAccess`) |
| Build | Vite 8 |
| Styling | Tailwind 4, with design tokens in `src/styles/tokens.css` |
| Charts | Recharts 3, loaded on demand |
| Icons, fonts | lucide-react; Geist and Geist Mono, self-hosted through Fontsource |
| Tests | Vitest 5; browser checks with playwright-core (installed Edge) and axe |
| Lint | ESLint 10, typescript-eslint, react-hooks |

## 3. Structure

```
data/raw/filings.json      original data, never edited
src/data/                  types (models.ts) and the three build-once values:
                           financialSummary, story, filingRows
src/services/validation/   is each record usable?
src/services/normalization/ dates to ISO, money to integer rupees
src/services/financial/    duplicates, version choice, years, growth, summary
src/services/anomalies/    scale outliers, loan order, board consistency
src/services/narrative/    plain-English sentences, timeline, chapters, findings, record links
src/components/story/      page sections
src/components/ui/         small shared pieces
src/components/chart/      bar and line charts and their theme
src/lib/                   formatting, class names, arrival at links (useArrivals)
src/preview/               design system page (development only, not built)
tests/unit/                unit tests and an independent expected-value script
scripts/audit/             dataset audit generator and verifier
scripts/qa/                browser checks
```

**Dependency direction:** components → data → services. Services import no React, components or bundled data, so they can be tested with any input. Components import types from services, plus two pure values: `chartSeries` (`Charts.tsx`) and `SCALE_FACTOR` (`Method.tsx`).

## 4. React and components

- `App.tsx` lays out the sections in reading order and owns the only shared state: the selected year, mirrored to `?year=` in the address and read back on Back and Forward.
- Choosing a year updates the picker and panel first; the three charts follow (`useDeferredValue`). Everything below the figures is memoised and does not redraw.
- Local state: filing filter, open rows and the unknown-filing message (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
- Expandable content mostly uses native `<details>`, which gives keyboard and screen-reader behaviour for free.
- In-page links are ordinary anchors. Two document-level listeners answer them, `Filings` for records and `useArrivals` for the rest, so no section passes callbacks to another. See [DATA_FLOW.md](DATA_FLOW.md).
- The DOM is used directly to open, scroll to and focus link targets, for "Open all / Close all" in the timeline, and to open everything before printing.
- `story`, `filingRows`, the chart series and the timeline anchors are computed once when their module loads.

## 5. Calculation and narrative boundaries

| Layer | May do | Must not do |
|---|---|---|
| Validation | drop unusable fields, reject records, report | guess or repair values |
| Normalization | convert units and dates exactly | round, assume a unit |
| Financial | choose versions, compare years, flag | change a filed figure |
| Narrative | word the results | state a cause |
| Components | format and lay out | calculate financial facts |

The year panel once calculated margin itself (risk R3); since Phase 9 it shows the engine’s value.

## 6. Types and validation

- Runtime validation is hand-written (`validate.ts`); there is no schema library.
- `ValidRecord` → `Filing` → `YearRecord` → `FinancialSummary` → `Story` are all typed.
- `src/data/filings.ts` lists every record without requiring it to pass validation, and tolerates damaged ones.
- A few non-null assertions (`!`) in the narrative code rely on rules enforced elsewhere; the damaged-record test exercises them.

## 7. Errors and missing data

- Money that is absent is `null` throughout, shown as "—", "No figures" or "n/a", never zero.
- A rejected or incomplete record becomes an issue with its row number.
- No growth figure is produced across a gap or to or from a flagged year; the reason travels with the result.
- With no usable accounts or events, the money and timeline sections say so instead of disappearing, and the record map is left out.
- A link to a filing that is not in the data says so above the list.
- `ChartBoundary` replaces a failed chart with the figures table.
- `PageBoundary` replaces a page that fails while drawing with a message and a link to the source.
- A failure while the data loads happens before React starts, so the boundary cannot catch it. The static message in `index.html` stays instead.

## 8. Testing

| Kind | What it covers | How to run |
|---|---|---|
| Unit (158) | parsing, rules, summary against an independent Python calculation, narrative, findings and record links, charts, evidence views, every field of every record damaged in turn, the whole page drawn to HTML with unusable data, format, colour contrast | `npm test` |
| Coverage | of the files the tests load: 86% lines, 86% branches | `npx vitest run --coverage` |
| Browser: page | layout at six widths, axe, touch targets, keyboard, timeline, charts, findings, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
| Browser: figures | every figure shown for every year, the tables, the tooltips and the height of every bar, against figures worked out separately from the raw file | build, `npm run preview`, then `node scripts/qa/check-figures.mjs` |
| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, links opened in a new tab or window, missing sources, the first screen at 320, 360, 375 and 390px, the preview page absent from the build | build, `npm run preview`, then `node scripts/qa/check-journeys.mjs` |
| Browser: responsive | every agreed width, zoom sizes, text spacing, 200% text, long values, minus signs kept with their amounts, tap areas, pinned panel | build, `npm run preview`, then `node scripts/qa/check-responsive.mjs` |
| Browser: accessibility | axe, contrast, structure, unnamed groups, names and states, keyboard, motion, forced colours | build, `npm run preview`, then `node scripts/qa/check-accessibility.mjs` |
| Browser: design system | the preview page | `npm run dev`, then `node scripts/qa/check-preview.mjs` |
| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |

Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.

## 9. Responsive design and accessibility

- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).
- Below 48rem, the count of items to verify and missing years sits directly under the headline figures, so it is on the first screen. From 48rem it is the third of the opening answers. Only one copy is shown at any width.
- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
- Touch targets reach 44px through `.hit-area` and `pointer-coarse` rules.
- Skip link, visible focus outline, reduced-motion override, heading order, `aria-live` announcement of the chosen year.
- Full notes: [RESPONSIVE_AND_ACCESSIBILITY.md](RESPONSIVE_AND_ACCESSIBILITY.md).
- Charts have a table alternative; status is shown by icon or word as well as colour.
- Colour contrast of the tokens is unit-tested.
- Light theme only.

## 10. Build, deployment, configuration

- `npm run build` runs the type check, then builds `index.html` only. `design-system.html` is a development page, served by `npm run dev`. Its source stays in `src/preview/`.
- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts. The charts are a separate download, but the page asks for them as soon as it draws.
- No environment variables or secrets. The page is `noindex`.
- `npm audit` reports no vulnerabilities.
- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
- Developed on Node 24.19; no version is pinned in `package.json`.

### Performance, measured

Headless Edge on the development machine, then with the processor slowed four times.

| Measure | Normal | Slowed |
|---|---|---|
| Year chosen to first repaint, before Phase 11 | 111 ms | 586 ms |
| Year chosen to year panel repaint | 35 ms | 109 ms |
| Year chosen to charts repaint | 152 ms | 848 ms |

Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target of 90. Phase 14: charts load as their area nears the screen, which roughly halved script evaluation on a phone; mobile performance was 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90 (see [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md)). Nothing was measured on a real phone.

## 11. Risks

The audit's risks R1 to R5 are closed. None of R1 to R4 occurred with the real file.

| # | Was | Resolution |
|---|---|---|
| R1 | A damaged record could crash the filings list and blank the page | The list tolerates any record; a page boundary and a static fallback were added |
| R2 | Repeated IDs were always called "the same" | The wording follows the duplicate check |
| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
| R5 | Not a git repository | Initialised and committed locally |

Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.

**Still true:** a filing whose date cannot be read is left out of the timeline (it stays in the filings list and is noted).

### Optional

- Component interaction tests, and an npm script that builds, serves and runs the browser checks.
- A deployment.
- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
