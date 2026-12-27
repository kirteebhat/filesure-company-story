# FileSure company story: Tarangini Packaging Private Limited

A public page that turns a company's raw filings into a story a first-time visitor can follow in about a minute: its history, revenue, profit or loss, important events, and the data problems that cannot yet be trusted.

**Fictional company, fictional figures.** Tarangini Packaging Private Limited and the data about it are invented for a take-home project. This is not an official FileSure page.

## Main features

- **Summary first.** A plain-language opening states the latest result, the direction over time, the profit record and how many things need checking.
- **Revenue and profit by year.** Three charts (revenue, profit or loss, and margin) share one year selection. Every year shows the figure as filed, the unit, the calculated rupee value and the filing it came from. A year with no accounts is shown as missing, never as zero.
- **Change from the year before.** Only comparable years are compared. Growth across a gap or a year that needs checking is not given, and the page says why.
- **Timeline.** Incorporation, share allotments, loans, director and shareholder changes, and filings, in date order.
- **Data checks.** Findings are grouped as *confirmed in the records*, *needs verification* and *missing information*. Each finding links to the records behind it.
- **Filing records.** All 19 records can be read as filed, including repeated and replaced ones. Each source reference opens the record it names.
- **Method and limits.** The page says how figures were worked out and what the filings do not show.

## Technology

- React 19, TypeScript 6 (strict), Vite 8
- Tailwind CSS 4 (design tokens in `src/styles/tokens.css`)
- Recharts 3 (loaded only when the chart area nears the screen)
- Lucide icons; Geist typefaces via `@fontsource-variable`
- Vitest 5 with coverage, ESLint 10, Playwright (`playwright-core`) with Microsoft Edge, `@axe-core/playwright`
- A Python 3 script (standard library only) checks the dataset audit

There is no backend, database, login or AI service at run time. The page is static.

## Running it

Requirements: Node.js 24 (set in `package.json`), npm, and Python 3 for the dataset verifier. Browser checks use an installed Microsoft Edge.

```bash
npm install
npm run dev        # development server; also serves /design-system.html (not in the build)
npm run build      # type check, then production build into dist/
npm run preview    # serves dist/ at http://localhost:4173/
```

## Testing

```bash
npm run typecheck              # TypeScript, strict
npm run lint                   # ESLint
npm test                       # unit tests (Vitest)
npx vitest run --coverage      # unit tests with coverage
python scripts/audit/verify.py # independent check of the dataset audit (74 checks)
npm audit                      # dependency vulnerabilities
```

Browser checks run against the production build (`npm run build` then `npm run preview`, which must be serving on port 4173):

| Script | What it checks |
|---|---|
| `node scripts/qa/check-story.mjs` | Page content, timeline, findings, charts, layout at six widths, accessibility |
| `node scripts/qa/check-figures.mjs` | Every figure, chart height and tooltip against values worked out separately from the raw file |
| `node scripts/qa/check-journeys.mjs` | Whole visitor journeys: links, Back and Forward, new tabs, filters, missing sources |
| `node scripts/qa/check-responsive.mjs` | Widths from 320 to 1920px, landscape, 200% text, long values, tap targets |
| `node scripts/qa/check-accessibility.mjs` | axe, contrast, names, keyboard, chart structure |

`scripts/qa/check-preview.mjs` checks the design-system preview page on the development server (`npm run dev`, port 5173).

## Data

- `data/raw/filings.json` is the supplied dataset, kept byte for byte. Its SHA-256 is `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`. No script changes it.
- The file is bundled when the page is built. The page does not fetch it at run time.
- Processing happens in layers: `src/services/validation` and `normalization` check and standardise records without changing their values; `financial` works out totals and margins; `anomalies` and `narrative` classify and describe the results. Rules are in [docs/CALCULATION_RULES.md](docs/CALCULATION_RULES.md).
- Money is stored as whole rupees. Units as filed (rupees, lakhs, crores) are kept and shown beside the converted value.
- A missing value is never treated as zero. A value that needs checking is shown as filed and labelled; no alternative reading replaces it.
- Every important statement on the page traces to a filing ID. The data source is <https://careers.filesure.in/public/data/filings.json>.

## Architecture

```
data/raw/filings.json      the original dataset (never edited)
src/data/                  the dataset, its models and the story built from it
src/services/              validation, normalization, financial, anomalies, narrative
src/components/            story sections, charts (chart/), shared parts (ui/)
src/lib/                   formatting, link handling, small hooks
src/styles/                tokens and styles
tests/unit/                unit tests, including an independent expected-values fixture
scripts/audit/             dataset audit generator and verifier
scripts/qa/                browser checks
docs/                      requirements, design, calculation rules, QA and performance reports
```

More detail: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) and [docs/DATA_FLOW.md](docs/DATA_FLOW.md).

## Deployment

The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Known limitations

- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIANCE.md).
- Tested in Microsoft Edge, with Firefox and WebKit checks run by hand. Not tested on a real phone, with a screen reader, or in Safari.
- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
- Chart tooltips follow the pointer, so they cannot be hovered onto. Their content is also in the year panel and table.
- Printing opens folded sections but not filing records.
- No accessibility conformance is claimed. Automated checks cover part of WCAG 2.2 AA.

## How AI tools were used

The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually run. The AI conversations are in [ai-chats/](ai-chats/README.md), as Markdown copies with personal and confidential details redacted.

## Documents

- [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md): phase log, decisions and testing results
- [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md), [docs/USER_JOURNEYS.md](docs/USER_JOURNEYS.md), [docs/UX_ARCHITECTURE.md](docs/UX_ARCHITECTURE.md)
- [docs/DATA_ISSUES.md](docs/DATA_ISSUES.md), [docs/DATA_QUALITY.md](docs/DATA_QUALITY.md), [docs/SOURCE_TRACEABILITY.md](docs/SOURCE_TRACEABILITY.md), [docs/DATASET_AUDIT.md](docs/DATASET_AUDIT.md)
- [docs/CALCULATION_RULES.md](docs/CALCULATION_RULES.md), [docs/DATA_DICTIONARY.md](docs/DATA_DICTIONARY.md)
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/INTERACTION_SPECIFICATION.md](docs/INTERACTION_SPECIFICATION.md)
- [docs/RESPONSIVE_AND_ACCESSIBILITY.md](docs/RESPONSIVE_AND_ACCESSIBILITY.md), [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md)
- [docs/ACCEPTANCE_CRITERIA.md](docs/ACCEPTANCE_CRITERIA.md), [docs/FINAL_QA_CHECKLIST.md](docs/FINAL_QA_CHECKLIST.md)
- [docs/SECURITY_AND_PRIVACY_AUDIT.md](docs/SECURITY_AND_PRIVACY_AUDIT.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
