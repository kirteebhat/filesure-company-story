# Responsive design and accessibility

How the page adapts to screen size, how it works without a mouse or without sight, what was checked and what was not. Phase 12, 25 December 2026. Target: WCAG 2.2 AA.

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

Run on the production build in headless Microsoft Edge, 25 December 2026.

| Check | Command | Result |
|---|---|---|
| Responsive | `node scripts/qa/check-responsive.mjs` | 85 of 85 |
| Accessibility | `node scripts/qa/check-accessibility.mjs` | 45 of 45; axe (WCAG 2.2 A and AA, and best practice) reported no violations at 320, 390, 768 and 1280px |
| Journeys | `node scripts/qa/check-journeys.mjs` | 132 of 132 |
| Page | `node scripts/qa/check-story.mjs` | 77 of 77 |
| Preview page (development server) | `node scripts/qa/check-preview.mjs` | 37 of 37 |
| Unit | `npm test` | 156 of 156 |

The first two need `npm run build` then `npm run preview`.

The responsive check covers 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; phones on their side (667×375, 844×390); 640×512 and 320×256, standing in for 200% and 400% zoom of a 1280×1024 screen; wider text spacing; and very long values.

The two new checks were also run against the Phase 11 build, to make sure they can fail: the responsive check failed 25 assertions there, and the accessibility check at least 12 before it stopped at a control it could not find.

## 8. Manual coverage

- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours.
- Edge’s accessibility tree was read, which is not a screen-reader test. Year options, filing rows, source buttons and the three chart images had names, and choosing a year put its result and status in the live region. The tree also held 39 unnamed groups, drawing layers inside the charts: Tab does not reach them, and whether Narrator reads them is not known.

Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:

| Check | Result |
|---|---|
| Real phone | Not yet done |
| Windows Narrator | Not yet done |

## 9. Not tested, and known limits

- No screen reader (NVDA, Narrator, VoiceOver, TalkBack).
- Edge only: no Firefox or Safari. Touch, zoom and forced colours were emulated, on no physical device.
- No Lighthouse run.
- Chart tooltips follow the pointer, so they cannot be moved onto (WCAG 1.4.13 asks for that). Their content is also in the year panel and table.
- On phones, the year panel is below the three charts.
- On wide screens many text links are under 24px tall and rely on the space around them; axe’s target-size rule passed.
- Printing opens folded sections but not filing records.
- One light theme.
- Two interface guidelines are not followed, by design: headings are in sentence case, and the filing filter and open sections are not kept in the address.
