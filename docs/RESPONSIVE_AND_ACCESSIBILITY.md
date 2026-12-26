# Responsive design and accessibility

How the page adapts to screen size, how it works without a mouse or without sight, what was checked and what was not. Phase 12, 25 December 2026; updated in Phase 13, 26 December 2026. Target: WCAG 2.2 AA.

**No claim of WCAG conformance is made.** Automated checks cover part of the standard only, and no screen reader or physical device was used.

## 1. Breakpoints and layout

| From | What changes |
|---|---|
| 0 | One column. 16px side gutter, 40px between sections |
| 640px (`sm`) | Wider year column in the change table; term and text side by side in the method |
| 768px (`md`) | 24px gutter, 64px between sections, larger headings; opening answers in three columns; nine year buttons in one row; record map with years across; filing list as columns; taller charts |
| 1024px (`lg`) | Charts and year panel side by side; the panel stays in view while the charts scroll |

Text widths are capped at 680px (reading) and 960px (story), so wider screens add margin, not line length. The 1200px `xl` breakpoint is defined and unused.

## 2. Adaptations on phones and small screens

| Part | Adaptation |
|---|---|
| Opening | The count of things to verify and missing years sits directly under the headline figures, so it is on the first screen |
| Year picker | Two rows of five |
| Year panel | Below the charts. Revenue, profit and margin wrap onto as many rows as their width needs |
| Charts | Labels shorten from “FY17” to “’17” when a chart is under 340px wide. Each chart prints the chosen year’s value above it |
| Record map | Turned: years down, record types across |
| Filing list | Each row becomes two or three lines; long values wrap |
| Figures table | Scrolls sideways inside its own region below about 460px. The page itself never does |
| Change table | Scrolls inside its own region only when very large text makes it too wide |
| Touch | Controls have a tap area of at least 44×44px. Stacked links are spaced so the areas do not overlap |
| Pinned year panel | When it is taller than the screen it scrolls inside itself |

## 3. What Phase 12 fixed

| Problem found | Fix |
|---|---|
| In opened records and the chapter links, tap areas overlapped: tapping the lower part of one link followed the next | More space between stacked links on touch screens |
| Filing ID links were 36px wide; those in the figures table also only 16px tall | Tap areas are now 44px both ways; taller table rows on touch |
| With something open in the pinned year panel on a short screen, its lower part was off screen | Panel height limited to the screen |
| With wider text spacing at 320px, figures in the year panel ran into each other (1.4.12) | Figures wrap |
| A very long filing ID would have widened the page (none in this file is long) | ID column capped; values wrap anywhere |
| Links in the same line as other text were told apart by colour only (1.4.1) | Underlined |
| Screen readers would read every chart axis label | Each chart is one named image (1.1.1) |
| “Needs verification” and “revised” were not said when choosing a year, or in the chart readouts | Added to both |
| Years were named “FY24”; filing rows were a string of unlabelled values | Names include “2023-24”, “Filed”, “Year”, “Filing” |
| Several links and buttons made sense only with their surroundings | Hidden words added (“Open all entries”, “Show in all filings: S1239”) |
| Headings inside records were plain paragraphs; some tables had no name; empty cells were a dash | Real headings, a list of terms in the timeline, table names, “No figure” |
| In forced colours, the chosen year was marked by bold text only | Thicker border |
| Finding titles and “What changed” showed no hover state | Underline on hover |

### Fixed in Phase 13

| Problem found | Fix |
|---|---|
| A minus sign could end one line and its amount start the next, so a loss read as a profit. In the figures table this happened at every phone width | The sign and the amount stay together |
| Years could break at the hyphen (“2020-” / “21”) | Years stay whole. Exception: the headline and record map at 320px with 200% text |
| At 200% browser text, phones scrolled sideways by up to 140px and some text collided (1.4.4) | Text wraps; nothing scrolls sideways at 320 or 390px |
| The change table could not be scrolled by keyboard when it overflowed | It becomes a named, focusable region, only while it overflows |
| Drawing layers inside the charts were exposed as unnamed groups | Hidden from assistive technology; see section 5 |
| Clicking a chart moved focus into the drawing, away from the year buttons | Focus stays where it was |
| The missing year had no tooltip | It says there are no accounts |
| Very long filing IDs in links and messages could widen the page | They wrap |

## 4. Keyboard

| Action | Behaviour |
|---|---|
| Tab | Follows reading order. The first stop is “Skip to content”. Every control has a visible outline |
| Arrow keys | Move between years, which are one group of radio buttons |
| Enter or Space | Opens and closes source references, timeline entries, findings, filing rows |
| Escape | Dismisses a chart tooltip (provided by the chart library) |
| Link to a record, finding or timeline entry | Opens it and moves focus there |
| Back | Returns focus to the link that was followed |
| “See what needs verification” | Moves focus to that section’s heading |

There are no dialogs or menus, so nothing traps focus. Chart columns can be clicked or tapped but are not tab stops: the year buttons do the same job.

## 5. Charts

- Each plot is announced as one image that names the chart and says where the figures are.
- The drawing itself is hidden from assistive technology. Phase 12 counted 39 unnamed groups in Edge’s accessibility tree. The Phase 13 count, made with everything open, was 55 on the Phase 12 build and is now 0. Another 28 are the page’s fold-out sections, which the browser reports as groups by itself; each has a named control. The three chart images, their sentences, values and tables are unchanged.
- A sentence above each chart states what it shows.
- The chosen year’s value is written above each chart, with “needs verification” or “revised” where it applies.
- “View as table” gives revenue, profit or loss, margin, filing and status for every year.
- Missing year: an empty dashed slot marked “n/a”, never a zero bar.
- Loss: hollow, below zero, and written “loss of”.
- Revised: marked “R”. Doubtful: “?” and hatching.
- Tooltips add detail for mouse users only. The same detail is in the year panel.

## 6. Contrast

- Token pairs are unit-tested: text at 4.5:1 or more, chart marks and the focus outline at 3:1 or more.
- The rendered page, everything open, with three different years chosen: about 2,800 pieces of text each time, all at AA. The closest is 4.51:1, muted grey on the tint of the chosen year. axe leaves much of this undecided, which is why it is computed separately.
- Not at 3:1: the borders of unchosen year buttons (about 1.2:1) and of the filing-type menu (about 1.5:1). Each is identified by its text or arrow. Left as approved.
- Hover colours and forced colours were not measured.

## 7. Automated results

Run on the production build in headless Microsoft Edge, 26 December 2026.

| Check | Command | Result |
|---|---|---|
| Responsive | `node scripts/qa/check-responsive.mjs` | 105 of 105 |
| Accessibility | `node scripts/qa/check-accessibility.mjs` | 52 of 52; axe (WCAG 2.2 A and AA, and best practice) reported no violations at 320, 390, 768 and 1280px |
| Journeys | `node scripts/qa/check-journeys.mjs` | 151 of 151 |
| Page | `node scripts/qa/check-story.mjs` | 77 of 77 |
| Figures | `node scripts/qa/check-figures.mjs` | 73 of 73 |
| Preview page (development server) | `node scripts/qa/check-preview.mjs` | 37 of 37 |
| Unit | `npm test` | 158 of 158 |

All but the last two need `npm run build` then `npm run preview`.

The responsive check covers 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; phones on their side (667×375, 844×390); 640×512 and 320×256, standing in for 200% and 400% zoom of a 1280×1024 screen; wider text spacing; 200% browser text at 320 and 390px; and very long values.

### Other engines

Playwright’s test builds of Firefox and WebKit, on Windows. WebKit here is the engine behind Safari, not Safari itself.

- No sideways scroll and no console errors at 10 sizes from 320 to 1920px, loaded and with everything open.
- The figures and journey checks were adapted to run there (the final run, on the final build). Firefox: 72 of 73 figures, 150 of 151 journeys. WebKit: 65 of 73 figures, 148 of 150 journeys. The journey count differs between engines because a check is skipped when its new tab does not open. Each failure was traced to the test tools, not the page: Firefox includes a bar’s outline when measuring it, and Playwright adds a console warning of its own; WebKit drops a space after hidden text when a table row is read back (every figure matches), and its test window has no tabs to middle-click into.

### WebKit runs that stopped early (Phase 14): inconclusive

**What happened.** Two of the four WebKit journey runs in Phase 14 stopped in the desktop "everything open" step. One waited 30 seconds for a filing row to hold still before clicking it. The other lost its page during the axe scan. Other browsers were running at the same time in both cases. No assertion failed in either.

**What was tried afterwards.** The same step was run on its own, with timings, on this page and on a plain control page that shares none of its code.

| Conditions | This page | Control page |
|---|---|---|
| WebKit alone | 40 rounds, no pause over 1s | 71 rounds, no pause over 1s |
| Other browsers running | 41 rounds: one click took 29.4s and one 2.4s | 75 rounds, no pause over 1s |
| Three copies at once, other browsers running | 113 rounds: 28 clicks took 1.0 to 3.9s | Not run |
| Whole journey | Completed 6 times of 6 (3 alone, 3 with other browsers) | Does not apply |

**What this shows**

- Pauses were seen only on a busy machine. Alone, there were none.
- In the three-copy run the pauses came in bursts that reached all three copies within a few seconds. Each copy was a separate browser, so those pauses came from the machine, not from something on the page.

**What it does not show.** The 30-second stop and the lost page were not reproduced, and the 29.4-second click was seen once, before the detailed logging was added. The control page never paused, so this heavier page may be more easily affected. The cause is therefore recorded as **not established**. No assertion or time limit was changed. WebKit journeys are now run on their own.

### Lighthouse 13.9.1 (Phase 13 build)

The results after Phase 14 are in [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md).

Final build (the same files as the last checks), headless Edge, default settings. Mobile: five runs. Desktop: three runs.

| Category | Mobile (5 runs) | Desktop (3 runs) |
|---|---|---|
| Performance | 77, 79, 85, 83, 86 | 100, 100, 97 |
| Accessibility | 100 in every run | 100 in every run |
| Best practices | 100 in every run | 100 in every run |
| SEO | 58 in every run (deliberate `noindex`) | 58 |

Measured values, mobile: largest paint 2.2 to 3.2s (target 2.5s); total blocking time 510 to 920ms; layout shift 0.001. Desktop: largest paint 0.5 to 0.7s; total blocking time 10 to 150ms; layout shift 0.

Mobile performance misses the target of 90. Lighthouse reports these failing or weak audits on mobile:
- Reduce unused JavaScript: about 88 KiB. The chart code (`Charts-*.js`, 59 KiB of 123 KiB unused on load) is requested as soon as the story draws, and the main script has 29 KiB of 95 KiB unused.
- Total blocking time and main-thread work: script evaluation 0.9 to 1.2s of main-thread time, from the main script's start-up. Long tasks are all in that script.
- Largest paint: the first paragraph (the headline) is delayed by about 0.3s of element render time after it arrives.

Not a page fault: the robots, crawlability, llms.txt and agent-manifest audits fail because the page is deliberately `noindex` and no such files exist.

A diagnostic only, not a score for the product: with the chart file blocked, mobile performance was 91 to 92 in three runs. The page then shows its figures table instead of charts, so it is not a valid measure of the real page. It shows the chart code is the main cost. Moving it off the start-up path would change when the charts appear, so it is not done here; it is for your decision.

### Can the checks fail?

The Phase 13 assertions were run against the Phase 12 build and failed there, as they should. The two Phase 12 checks were also run against the Phase 11 build, to make sure they can fail: the responsive check failed 25 assertions there, and the accessibility check at least 12 before it stopped at a control it could not find.

## 8. Manual coverage

- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each in Firefox and WebKit.
- Edge’s accessibility tree was read, which is not a screen-reader test. Year options, filing rows, source buttons and the three chart images had names, and choosing a year put its result and status in the live region. The 39 unnamed chart groups it held in Phase 12 are gone (section 5).

Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:

| Check | Result |
|---|---|
| Real phone | Not yet done |
| Windows Narrator | Not yet done |

## 9. Not tested, and known limits

- No screen reader (NVDA, Narrator, VoiceOver, TalkBack).
- No real Safari, on macOS or iOS. Touch, zoom and forced colours were emulated, on no physical device.
- Lighthouse ran on the development machine with a simulated phone, not a real one.
- Chart tooltips follow the pointer, so they cannot be moved onto (WCAG 1.4.13 asks for that). Their content is also in the year panel and table.
- On phones, the year panel is below the three charts.
- On wide screens many text links are under 24px tall and rely on the space around them; axe’s target-size rule passed.
- Printing opens folded sections but not filing records.
- One light theme.
- Two interface guidelines are not followed, by design: headings are in sentence case, and the filing filter and open sections are not kept in the address.
