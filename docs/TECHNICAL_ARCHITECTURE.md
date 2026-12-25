# Technical architecture

What the repository contains as of 25 December 2026, updated after the pre-Phase 10 fixes. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).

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
src/lib/                   formatting and class names
src/preview/               design system page (second build entry)
tests/unit/                unit tests and an independent expected-value script
scripts/audit/             dataset audit generator and verifier
scripts/qa/                browser checks
```

**Dependency direction:** components → data → services. Services import no React, components or bundled data, so they can be tested with any input. Components import types from services, plus one pure helper (`chartSeries`, used by `Charts.tsx`).

## 4. React and components

- `App.tsx` lays out the sections and owns the only shared state: the selected year, mirrored to `?year=` in the address.
- Local state: filing filter and open rows (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
- Expandable content mostly uses native `<details>`, which gives keyboard and screen-reader behaviour for free.
- Two places use the DOM directly: "Open all / Close all" in the timeline, and opening everything before printing.
- Links to `#filing-ID` are picked up by one document-level listener in `Filings`, so any section can link to a record without passing callbacks.
- `story`, `filingRows` and the timeline anchors are computed once when their module loads.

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
- `ChartBoundary` replaces a failed chart with the figures table.
- `PageBoundary` replaces a page that fails while drawing with a message and a link to the source.
- A failure while the data loads happens before React starts, so the boundary cannot catch it. The static message in `index.html` stays instead.

## 8. Testing

| Kind | What it covers | How to run |
|---|---|---|
| Unit (130) | parsing, rules, summary against an independent Python calculation, narrative, charts, evidence views, every field of every record damaged in turn, format, colour contrast | `npm test` |
| Coverage | of the files the tests load: 99% lines, 96% branches | `npx vitest run --coverage` |
| Browser | layout at six widths, axe, touch targets, keyboard, deep links, timeline, charts, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |

The coverage figure does **not** include components; they are only exercised by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.

## 9. Responsive design and accessibility

- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).
- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
- Touch targets reach 44px through `.hit-area` and `pointer-coarse` rules.
- Skip link, visible focus outline, reduced-motion override, heading order, `aria-live` announcement of the chosen year.
- Charts have a table alternative; status is shown by icon or word as well as colour.
- Colour contrast of the tokens is unit-tested.
- Light theme only.

## 10. Build, deployment, configuration

- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.
- Gzipped JavaScript: about 96 kB for the page, plus 129 kB for charts, loaded on demand.
- No environment variables or secrets. Both pages are `noindex`.
- `npm audit` reports no vulnerabilities.
- **Not deployed, and no deployment configuration.** Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
- Developed on Node 24.19; no version is pinned in `package.json`.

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

- Component tests, and an npm script that builds, serves and runs the browser checks.
- A README and a deployment target.
- Leave `design-system.html` out of the production build, if it should not be public.
- Pin the Node version.
- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
