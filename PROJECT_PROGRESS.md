# Project progress: FileSure company story

Product: financial storytelling page for Tarangini Packaging Private Limited.

## Sources

- Dataset: https://careers.filesure.in/public/data/filings.json
- Brief: https://careers.filesure.in/project
- Reference site: https://www.filesure.in/

Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.

## Project principles

Product
- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
- Production quality, not a generic dashboard or template.

Data integrity
- No invented figures, events or filing information.
- Missing is never zero.
- Never silently discard records or correct suspicious figures.
- No growth across missing or incomparable periods without stating the limitation.
- Every important insight traces to its filing.
- Separate confirmed inconsistencies from possible anomalies needing human verification.

Brand
- Inspect the real FileSure site first and extend its identity.
- Document measured design tokens. Never present an approximation as exact.

Technical
- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React.
- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
- No database, auth, external AI API or backend unless a real need appears.
- A test or deployment is recorded only if it happened.

## Phase status

| Phase | Title | Status |
|---|---|---|
| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
| 4 | FileSure design system | Approved |
| 5 | Storytelling UX architecture | Approved |
| 6 | High-fidelity UI | Approved |
| 7 | Financial processing engine | Approved |
| 8 | Company story and timeline | Approved |
| 9 | Financial charts and visual storytelling | Approved |
| Pre-10 | Architecture risks and git setup | Approved; first commit made |
| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
| 11 | Full application integration | Approved; committed |
| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
| 15 | Titles not yet provided | Not started; Phase 15 on hold |

## Assignment compliance (25 Dec 2026)

- docs/ASSIGNMENT_COMPLIANCE.md
- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
- Missing for submission: brief review, deployment, device and screen reader testing

## Phase 14 output

Preparation for deployment. Nothing is deployed, pushed or made public.

- Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
- Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
- Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
- `noindex` stays: the page is shared by direct link

## Phase 13 output

No new features, no redesign, no new dependencies. The data file, the calculations and the classifications are unchanged.

Fixed
- A loss could be split from its minus sign at the end of a line, so it read as a profit: the 2019-20 loss in the figures table, at every phone width
- Ctrl, Shift or middle click on an in-page link also changed the current tab, or opened the wrong year in the new one
- A link to an unknown filing left a wrong or stale message when the list was filtered
- A very long filing address or ID widened the page; a filing ID with a space or accent would not have opened from its own link (no ID in this file is affected)
- With 150 to 200% browser text on a phone, the page scrolled sideways by up to 140px and some text collided
- Years such as 2020-21 could break at the hyphen across two lines
- The missing year had no chart tooltip
- Unnamed drawing layers inside the charts were exposed to assistive technology, and clicking a chart moved focus into it
- The change table could not be scrolled by keyboard when large text made it overflow
- check-story.mjs could read a value before the page had updated (fault in the test)

Added
- scripts/qa/check-figures.mjs: compares every figure on the page and the height of every bar with figures worked out separately from the raw file
- tests/unit/links.test.ts, and new assertions in the journey, responsive and accessibility checks
- src/components/ui/Amount.tsx, src/lib/links.ts

First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md

## Phase 12 output

- docs/RESPONSIVE_AND_ACCESSIBILITY.md
- Fixed: overlapping tap areas; filing links under 44px; year panel partly off short screens; figures colliding at 320px with wider text spacing; links told apart by colour only; long values widening the page
- Screen readers: charts announced as one image each, status spoken when a year is chosen, fuller names for years, filing rows, links and buttons, real headings inside records, named tables
- scripts/qa/check-responsive.mjs and check-accessibility.mjs (no new dependencies)
- No redesign; no change to the data, the calculations or the classifications
- Not done: screen reader, real devices, Firefox, Safari, Lighthouse

## Phase 11 output

- Fixed: direct links to findings, timeline entries and sections did not scroll there
- Fixed: Back after following a filing link did not return to where the reader was
- Fixed: after Back, the selected year could disagree with the address
- Fixed: with no usable accounts the money section disappeared and left a dead link
- The opening now counts the same items as the "Needs verification" group (3, was 2), and one term is used for it throughout
- Summing up moved after the filing list and method, to follow the requested reading order
- Rupee values beside records now come from the engine (a second conversion removed)
- Year selection responds sooner: the year panel repaints before the charts
- Smaller: missing-filing message, "Missing information" in the figures table, note colours in the filing list, two limitation entries in the method, FY label explained
- scripts/qa/check-journeys.mjs, tests/unit/app.test.ts; docs/DATA_FLOW.md and docs/TECHNICAL_ARCHITECTURE.md updated

After review (approved)
- Phones: the missing-data sentence was below the first screen at 320, 360, 375 and 390px wide. It now sits directly under the headline figures there; wider screens are unchanged
- design-system.html left out of the production build; still served by `npm run dev`
- Planning and design documents now use "needs verification" and the current section order
- Journey checks tightened to assert exact filed figures and sources; two that could pass without testing anything were replaced
- One slow unit test given a longer timeout after it timed out in a coverage run
- docs/ACCEPTANCE_CRITERIA.md now records the state of each criterion
- Found while doing so: growth percentages and "about ₹9 of every ₹100" are not labelled as calculated (criterion T2, partly met)

## Phase 10 output

- Findings in three groups (needs verification, missing, confirmed), each with what was found, why it matters, what the page does, what would settle it and its source records
- Filing records show filed values, values as read, related records, findings and where they are used; links work in both directions
- Loan repaid before registration reclassified from confirmed to needs verification
- src/services/narrative/findings.ts and trace.ts (replace the earlier issue list), src/components/story/FilingDetail.tsx, src/lib/useArrivals.ts
- tests/unit/quality.test.ts; traceability checks added to scripts/qa/check-story.mjs
- docs/DATA_QUALITY.md, docs/SOURCE_TRACEABILITY.md
- No new dataset problems found beyond the audit register

## Pre-Phase 10 output

- Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
- src/data/filings.ts, SourceRef, Filings, loan rules, timeline wording, PageBoundary, static fallback in index.html
- tests/unit/evidence.test.ts and robustness.test.ts
- Git repository on branch main; first commit made (local only, no remote)

## Phase 9 output

- Money section: revenue, profit or loss and profit margin charts, notes to read first, change-from-the-year-before table
- src/services/narrative/charts.ts, src/components/chart/MarginLine.tsx, src/components/story/Changes.tsx
- Engine: added profitDelta. The year panel now shows the engine's margin (audit risk R3 fixed)
- Panel and tooltips show exact rupees, the number as filed and the filing
- tests/unit/charts.test.ts; chart checks added to scripts/qa/check-story.mjs
- Left open at the time: audit risks R1, R2, R4, R5 (all closed before Phase 10)

## Phase 3 output (retrospective, done after Phase 8)

- docs/TECHNICAL_ARCHITECTURE.md, docs/DATA_FLOW.md
- No code changed
- With the real data file the page has no known blocking fault. With altered data it can go blank or misstate things: risks R1 to R4, fixes proposed and not made (all fixed later)
- R5: the folder was not a git repository (initialised later)

## Phase 8 output

- src/services/narrative/ (types, words, years, events, chapters, issues, story), src/data/story.ts
- src/components/story/Timeline.tsx (replaces Events.tsx) and Closing.tsx; other sections now read the generated story
- src/components/ui/KeepYears.tsx, src/styles/app.css (reveal animation)
- tests/unit/narrative.test.ts; timeline checks added to scripts/qa/check-story.mjs
- Removed: src/data/view.ts and its test. The page now reads the engine
- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year

## Phase 7 output

- src/services/{validation,normalization,financial,anomalies}, src/data/models.ts, src/data/dataset.ts
- tests/unit/ (existing tests moved here), fixtures/expected.py and expected.json
- docs/CALCULATION_RULES.md
- src/data/filings.ts now uses the engine's date and money functions
- Judgement to review: a year is flagged at 10 times or more from both neighbours
- The page was pointed at the engine in Phase 8

## Phase 6 output

- src/App.tsx, src/components/story, src/components/ui, src/data, index.html
- scripts/qa/check-story.mjs, tests/view.test.ts (replaces specimen.test.ts)
- src/data/view.ts was hand-written from the audit at this stage; removed in Phase 8, when the page began reading the engine
- Charts load separately (about 119 kB gzipped; rest of the page about 84 kB)
- Not built from the interaction spec at this stage: handling of records that fail validation (built later); printing does not open filing records (still true)

## Phase 5 output

- docs/UX_ARCHITECTURE.md, docs/USER_JOURNEYS.md, docs/INTERACTION_SPECIFICATION.md
- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
- Dependency noted then: the page needs the data layer (built in Phase 7)
- No code changed

## Phase 4 output

- docs/DESIGN_SYSTEM.md, src/styles/tokens.css, src/styles/app.css
- src/components (ui, chart), src/preview, design-system.html
- Vite, React, TypeScript, Tailwind 4, Recharts, Lucide scaffold; index.html was a placeholder at this stage
- tests/, scripts/qa/check-preview.mjs
- Decisions: light theme only; #864d94 for actions; charts plot FY2023-24 as filed (recommendation A)
- Noted then, both done since: lazy-load the chart; replace the preview's sample data with the data layer

## Phase 2 output

- data/raw/filings.json (original, SHA-256 ba2e47f2…dadff1c)
- docs/DATASET_AUDIT.md (generated), docs/DATA_DICTIONARY.md, docs/DATA_ISSUES.md
- scripts/audit/generate.mjs, scripts/audit/verify.py
- 19 records, 18 unique IDs. Four decisions (A to D) are listed in docs/DATA_ISSUES.md

## Phase 1 output

- docs/PRODUCT_REQUIREMENTS.md (includes quality checks and recommended approach)
- docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
- docs/ACCEPTANCE_CRITERIA.md

## Design decisions

- FileSure's published tokens; #864d94 for actions where #a860b9 fails contrast. Light theme only.
- FY2023-24 is shown as filed and marked, never corrected.

## Architecture decisions

- Static React + TypeScript + Vite; dataset bundled with the page.
- Money stored as integer rupees.
- Page wording comes from fixed templates fed by the calculations; no AI text at run time.

## Known issues and open points

- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
- filesure.in company page, About page and navigation not seen.
- Not deployed.
- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
- Two WebKit journey runs stopped early while other browsers were running. The stop itself was not reproduced and its cause is not established (docs/RESPONSIVE_AND_ACCESSIBILITY.md, "WebKit runs that stopped early").
- `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.
- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections 8 and 9).

## Testing results

Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105, story 77, figures 73, accessibility 52, preview 37 (development server); all passed. Firefox: journeys 150 of 151, figures 72 of 73. WebKit: journeys 148 of 150, figures 65 of 73. These failures are the same ones, from the test tools, as before. Lighthouse: mobile performance 94 to 96, desktop 100; accessibility and best practices 100; SEO 66 (deliberate noindex). Screenshots viewed: first screen and financial section at 390, 768 and 1280px. Real phone check: Not yet done. Windows Narrator check: Not yet done.

Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: responsive 105, journeys 151, story 77, accessibility 52, figures 73, preview 37 (development server); all passed. Firefox: figures 72 of 73 and journeys 150 of 151 (the one failure is Playwright's own console warning; figures failure is the stroke measurement, both as in Phase 13). WebKit: figures 65 of 73 (the table text issue) and journeys 148 of 150 on the completed run (middle-click, as in Phase 13). Two other WebKit runs stopped early during a click in the desktop "everything open" step (not reproduced in the completed runs; cause not established). Lighthouse 13.9.1, final build, Edge: mobile performance 80–85, accessibility, best practices 100, SEO 66 (deliberate noindex); desktop performance 99–100. Real phone check: Not yet done. Windows Narrator check: Not yet done.

Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (production build), preview 37 (development server). Before the fixes one check failed (story, 76 of 77, the test fault above). The new assertions fail on the Phase 12 build. Lighthouse (final build): accessibility 100 and best practices 100 on desktop and mobile; performance 97 to 100 on desktop and 77 to 86 on mobile; SEO 58 (deliberate noindex). Real phone check: Not yet done. Windows Narrator check: Not yet done.

Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below). Real phone check: Not yet done. Windows Narrator check: Not yet done.

Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Browser checks passed in Edge: responsive 85, accessibility 45, journeys 132, story 77 (production build), preview 37 (development server). No screen reader, real device, Firefox, Safari or Lighthouse testing.

Phase 11 pre-commit (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below).

Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build), preview 37 (on the development server). One coverage run failed on a 5 second timeout before the timeout was raised. Screenshots viewed at 320, 375 and 390px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen size, from a wrong filed value in the check itself. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Documentation review (25 Dec 2026): 130 unit tests passed; coverage of loaded files 99% lines, 96% branches; build succeeded; npm audit found no vulnerabilities.

Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.

Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).

Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.

Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.

Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.

Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
