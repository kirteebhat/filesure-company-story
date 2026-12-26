# Final QA checklist (deployed site)

Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.

Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.

Record: the URL, the commit hash, the date, the browser and version, and the result of each line.

## 1. Access

- [ ] The public address opens without authentication in a private window.
- [ ] The address also opens from a second device or network (a phone on mobile data).
- [ ] Page title in the browser tab reads "Tarangini Packaging Private Limited: company story".
- [ ] The favicon appears in the tab.
- [ ] An unknown path shows the host's error page, not a blank page. (Example: `/no-such-page`.)
- [ ] Static files load: `/favicon.png`, `/filesure-logo.png`, `/robots.txt`.
- [ ] `/design-system.html` returns the host's 404 page (the preview is not deployed).

## 2. Headers and indexing

- [ ] Response for `/` has `<meta name="robots" content="noindex">` in the HTML (view source).
- [ ] `/robots.txt` returns `User-agent: *` and `Allow: /`, as plain text.
- [ ] Recommended headers are present (see [DEPLOYMENT.md](DEPLOYMENT.md)): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` or `frame-ancestors`.
- [ ] No `X-Robots-Tag` header blocks the page unexpectedly.

## 3. Figures and charts

Compare with the source file (`data/raw/filings.json`), not with memory.

- [ ] Headline: "In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue." and "About ₹9 of every ₹100 was profit."
- [ ] Year 2020-21 shows as missing: "No accounts for 2020-21", with an empty dashed slot on each chart, never a zero bar.
- [ ] 2023-24 shows as needing verification: labelled "check" or "?", and revenue as filed (₹8.91 lakh).
- [ ] 2021-22 shows as revised: labelled "R"; the first version (S1166) is still viewable.
- [ ] Each chart's selected-year readout matches the year panel.
- [ ] A loss (2016-17, 2019-20) is drawn hollow below zero and written "loss of".
- [ ] Hovering or tapping a column shows the value, the exact rupees, the number as filed and the filing ID.
- [ ] "View as table" lists 9 years with the same values as the charts.
- [ ] Choosing each year in turn updates the panel, the readouts and the announced status.

## 4. Data checks and sources

- [ ] "Check before relying on this" lists findings in three groups: confirmed in the records, needs verification, missing information.
- [ ] Every "Source filing" control opens the record it names, with its values as filed.
- [ ] The repeated record S1081 (listed twice, for 2018-19) is shown as repeated, and both rows are viewable.
- [ ] The replaced accounts (S1166, replaced by S1171) are viewable, with the note.
- [ ] No value reads NaN, undefined, null, Infinity or "₹0" where a figure is missing.

## 5. Timeline and filings

- [ ] Timeline entries are in date order, with incorporation first.
- [ ] Opening a timeline entry and "Open all" / "Close all" work.
- [ ] All 19 records are listed on the filings page, newest first, and each opens to its record as filed.
- [ ] The filing-type filter changes the count ("Showing N of 19 records").

## 6. Navigation

- [ ] Links within the page scroll to their targets and move focus there (for example "See what needs verification").
- [ ] Browser Back and Forward return to the previous year and section.
- [ ] A direct link to a filing (`#filing-S1171`) opens that record.
- [ ] A link to an unknown filing (`#filing-S9999`) says there is no such filing and lists all records.
- [ ] Ctrl-click and middle-click on an in-page link open a new tab and leave this tab unchanged (desktop only).
- [ ] The "Skip to content" link appears on the first Tab press and moves focus to the main content.
- [ ] Every external link (the dataset link in the footer and the notes) leads to the intended address.

## 7. Layout

Check at these widths, in portrait and landscape: 320, 390, 430, 768, 1024, 1280, 1920.

- [ ] No sideways scroll of the page at any width.
- [ ] The first screen on a phone shows the headline and the count of things to verify.
- [ ] The year picker wraps to two rows on phones; the year panel sits below the charts on phones.
- [ ] Text at 200% browser zoom does not overlap or spill.
- [ ] Long filing IDs wrap rather than widen the page.

## 8. Console and assets

- [ ] Browser console shows no errors or warnings after load, after choosing a year, and after scrolling to the charts.
- [ ] Network: no request to a host other than the deployment and `careers.filesure.in` (the dataset link is only a link, so it is not loaded).
- [ ] The charts' code loads as the chart area comes into view on a phone (network panel).
- [ ] No 404 responses for assets.

## 9. Accessibility spot checks

- [ ] Tab order reaches every control, with a visible focus outline.
- [ ] Year buttons are reachable by the arrow keys as one group.
- [ ] Choosing a year is announced (the status text changes).
- [ ] Text and chart colours meet contrast (spot check with a contrast tool on the headline and the revenue bars).
- [ ] With reduced motion on the operating system, nothing animates.

Accessibility claims are limited by what has been tested: no screen reader or real device has been used. Do not record a screen reader result unless it was run.

## 10. Privacy

- [ ] No personal information appears on the page beyond the fictional names in the dataset.
- [ ] No local file path, email address, or repository-internal note appears in the page source or in any JSON or script loaded.
- [ ] The page states that the company and figures are fictional, and that it is not an official FileSure page (footer and method).

## 11. Sign-off

- Tester:
- Browser and version:
- Device and screen width:
- Deployed commit:
- Date:
- Result: [ ] All lines pass  [ ] Failures listed below
- Failures and notes:
