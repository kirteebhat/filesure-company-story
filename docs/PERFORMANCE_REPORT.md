# Performance report

Phase 14, 26 December 2026. Measured with Lighthouse 13.9.1 in headless Microsoft Edge, on the production build (`npm run build`, served by `vite preview`). Mobile runs use Lighthouse's simulated phone: a 412×823 screen, a slow mobile network and a CPU slowed four times. **These are lab figures, not measurements on a real phone.**

## Summary

| | Before (Phase 13) | After (Phase 14) | Target |
|---|---|---|---|
| Mobile performance | 77, 79, 85, 83, 86 (median 83) | 84, 84, 84, 80, 85 (median 84) | 90 |
| Mobile largest paint | 2.3, 3.2, 2.2, 2.2, 2.2 s | 2.3 s in all five runs | under 2.5 s |
| Mobile total blocking time | 919, 553, 530, 646, 513 ms (median 553) | 550, 580, 570, 730, 540 ms (median 571) | low |
| Mobile script evaluation | 1168, 871, 878, 921, 873 ms | 470, 468, 499, 579, 458 ms | lower |
| Mobile unused JavaScript | 88 KiB (chart code 59 KiB) | 37 KiB (main script only) | lower |
| Mobile layout shift | 0.001 | 0.001 | under 0.1 |
| Desktop performance | 100, 100, 97 | 100, 99, 99 | 90 or more |
| Accessibility (mobile and desktop) | 100 | 100 | 95 or more |
| Best practices (mobile and desktop) | 100 | 100 | — |
| SEO | 58 | 66 | not a target (see below) |

### Repeat run on the same build, later the same day

| | First set (table above) | Repeat set |
|---|---|---|
| Mobile performance | 84, 84, 84, 80, 85 | 95, 96, 94, 95, 96 |
| Mobile total blocking time | 540 to 730 ms | 170 to 230 ms |
| Mobile largest paint | 2.3 s | 2.2 to 2.3 s |
| Desktop performance | 100, 99, 99 | 100, 100, 100 |
| Machine speed index recorded by Lighthouse (mobile runs) | 1203 to 1532 | 1878 to 2145 |

The page did not change: both sets loaded the same script file. The computer was slower during the first set. The Phase 13 baseline was measured at a speed index of 1818 to 2011, close to the repeat set, so 77 to 86 before against 94 to 96 after is the fairer comparison. The first set is kept because it is a real result on a slower machine. **Plan for 80 to 96 depending on the machine**; the 80 to 85 range is accepted for the submission.

### Reading the first set

**The mobile performance target of 90 was not met in the first set.** The median rose by one point, and the scores now range 80 to 85 (before: 77 to 86). Script evaluation roughly halved, and about 50 KiB of unused code was removed from the load. The largest paint is now 2.3 seconds in every run, under the 2.5-second target, where one earlier run was 3.2 seconds. Blocking time was not lower in the final runs (median 571 ms against 553 ms before), which is within the run-to-run spread. An intermediate build measured lower blocking time; it is not the shipped build, so it is not reported as the result.

## What changed

### 1. Chart code loads when the chart area nears the screen

The chart library and the three charts were already in a separate file, but that file was requested as soon as the page's Money section drew, which is during the first paint. On a phone the charts are far below the first screen.

Now the chart area waits. `src/lib/useNearView.ts` watches the chart area, and the chart code is requested when the area comes within 700px of the visible screen. Until then the area shows three frames of the same size, so the page does not move when the charts arrive.

What stays immediate: the opening figures, the year picker, the year panel, the figures table and the timeline. Nothing about the financial content waits.

Behaviour checked:
- On a phone (412×823) the chart code is not requested at load. It is requested after scrolling into the chart area, and the charts appear about 0.8 seconds later on the local (unthrottled) preview.
- On a 1280×900 desktop the chart area is already within reach, so the code loads at load, as before.
- Layout shift while the charts arrive: 0.0000 to 0.0016 at 320, 390, 768 and 1280px. The frames were sized to the charts' measured heights (the drawn charts are 317 to 361px each, depending on width and wrapping, so one fixed height matches within about 20px).
- Unit tests, typecheck and lint pass. Browser checks now scroll the chart area into view before waiting for the charts (the same assertions, with one added step). Results are in the testing section of `PROJECT_PROGRESS.md`.

### 2. Metadata and a valid robots file

- Added Open Graph and Twitter summary tags (title, description, type). They do not add an image, to avoid giving the page the look of an official FileSure page.
- Added `public/robots.txt` with `User-agent: *` and `Allow: /`. Before, the host served the page in place of the file, which Lighthouse reported as invalid. The file allows crawling; the `noindex` meta tag still asks search engines not to list the page (see the decision below).

## What was tried and not kept

**CSS `content-visibility: auto` on the sections below the figures** (timeline, checks, filings, method, summing up). Lighthouse performance rose to 93–95 in five mobile runs, and desktop stayed at 100. Accessibility fell to 97 in all five runs: the `target-size` audit flagged two pairs of 44px tap targets in the figures table and the checks section, eight pixels apart. Lighthouse reports those targets as overlapping. I did not check the spacing by hand or establish whether the report is accurate or caused by the skipped rendering, so this remains unexplained. The change was reverted. Accessibility is not traded for a score.

## What remains, and why

Mobile lab results: script evaluation 0.4–0.6s, style and layout 0.5–0.6s, and the largest paint at about 2.3s. The largest paint is the opening headline, and its timing has three parts:

1. The first paint at about 0.76s (the HTML and styles arrive).
2. The page's script runs and React draws the headline. This is the element render delay of roughly 0.3s in the breakdown.
3. The headline's own paint.

Options that would close the gap, none done:

| Option | Gain (estimate) | Cost and risk |
|---|---|---|
| Write the opening headline into `index.html` as static text, which React then replaces | Largest paint could fall by most of the render delay | A second copy of the headline to keep in step; needs a test that the two match |
| Split the main script so the opening draws before the timeline and filings code loads | Less script evaluation before the first paint | More build complexity; changes how the page loads |
| Reduce the DOM and styles of the sections below the figures without `content-visibility` | Less style and layout work | Considerable rework of markup and styles |
| Pre-render the whole page at build time | Largest gain | An architectural change, which the phase rules this out |

**Recommendation:** accept the mobile score, including the lower range of 80 to 85, for submission, with this report as the explanation. If a higher score matters, the first option is the smallest change, and it is for your decision.

## Forced reflows

Lighthouse reports about 50ms of forced reflow, attributed to React's commit step (`completeRootWhenReady` in the React DOM code), not to a single component. I did not isolate which layout read triggers it. It is not fixed.

## Interaction responsiveness

Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on a normal desktop, and about 110ms and 850ms with the processor slowed four times. No change in Phase 14 affects that path. Lighthouse's lab score does not include interaction latency beyond total blocking time.

## SEO and indexing

The score of 66 (up from 58) is limited by the `noindex` meta tag: Lighthouse marks the page as blocked from indexing. This is deliberate.

- The project is an individual take-home submission about a fictional company, shared by link.
- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.

**Decision:** `noindex` stays. The page is shared by direct link.

## Measurement conditions

- Lighthouse 13.9.1 (run with `npx`; not a project dependency), headless Microsoft Edge, `--headless=new`.
- Same build, same machine, same command for both before and after: five mobile runs and three desktop runs each.
- Mobile uses Lighthouse's default simulated throttling. Desktop uses the desktop preset.
- The Lighthouse result files are kept outside the repository.
- Numbers vary between runs by about ±5 points on mobile, so differences of a point or two are not meaningful.
