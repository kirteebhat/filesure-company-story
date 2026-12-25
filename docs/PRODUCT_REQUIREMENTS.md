# Product requirements: Tarangini Packaging company story

Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.

## 1. Goal

A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.

## 2. Audience

| Reader | Main question |
|---|---|
| Owner or business professional | Is it growing and making money? |
| Lawyer | What changed (directors, loans, shares) and which filing shows it? |
| CA | What are the exact figures, units and revisions, and what looks wrong? |

No financial or technical knowledge is assumed.

## 3. What the submission has to be

| Expectation | Source |
|---|---|
| A public web page built on the supplied static dataset | Project requirement |
| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
| Likely discussed in a 30-minute video call ("If we like your project, you choose a time") | Job posting |
| Explainable and modifiable live | Project requirement |
| Submission format, required features, judging criteria | **Unknown: in the brief** |

## 4. Mandatory requirements

| ID | Requirement |
|---|---|
| M1 | A headline summary in plain language: what the company is, latest revenue and profit, direction over time, and how many data issues exist |
| M2 | Revenue and profit by financial year, in one comparable unit, with 2020-21 shown as missing, never as zero |
| M3 | A dated timeline of incorporation, shares, loans, director changes and filings that matter |
| M4 | Data-quality issues visible on the page, grouped as "Confirmed in the records", "Needs verification" and "Missing information" |
| M5 | Every figure and insight traceable to filing ID, form and filed date, including the original values and unit |
| M6 | Revised accounts used by default, with the original still visible |
| M7 | Duplicates counted once, both records still viewable |
| M8 | Suspicious values shown as filed and flagged; any alternative reading is labelled as a possibility |
| M9 | No growth figure across a gap or a flagged year without saying why |
| M10 | A way to see all 19 original records |
| M11 | Looks and reads like FileSure (tokens in REFERENCE_ANALYSIS.md) |
| M12 | Works on phone and desktop, by keyboard and screen reader (WCAG 2.2 AA) |
| M13 | States that the company and figures are fictional, and that this is a take-home project rather than an official FileSure page |

## 5. Optional enhancements (only after M1 to M13)

| ID | Enhancement |
|---|---|
| O1 | Deep link to a year or a filing |
| O2 | Toggle between lakhs and crores |
| O3 | Show how the chart would look if the flagged FY2023-24 reading were crores, clearly marked as hypothetical |
| O4 | Print-friendly view for lawyers and CAs |
| O5 | Download of the normalised data |

Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D or heavy scroll animation.

## 6. Data rules

- Keep raw records unchanged; normalisation produces new objects that point back to them.
- Store money as integer rupees; format only at display.
- "Filed on" is not "happened on"; label event dates as filing dates.
- FY2016-17 starts at incorporation (filed July 2016), so it is likely a part year. Mark growth from it as not like-for-like.
- Narrative sentences come from fixed templates fed by calculations, with no free text generation.
- Do not state that a loan is outstanding or closed, or that a filing was late or missed.

## 7. Product and UX risks

| Risk | Why it matters | Response |
|---|---|---|
| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "needs verification", keep the filed value, keep neighbours readable |
| Silently "fixing" that value | Breaks the trust rules | M8 |
| Too many warnings make the company look unreliable | Unfair and noisy | Two severity levels, short wording, detail on demand |
| Financial jargon | Audience is mixed | Plain labels, lakh/crore with one-line explanation |
| One-minute target versus showing everything | Overload | Summary first, evidence lower down |
| Brand purple fails contrast for small text (4.17:1) | Accessibility | Use #864d94 for small text and button fills; #a860b9 for large or decorative use. Confirm visually |
| Main site not seen | Page may not match the real company profile | Ask for screenshots before visual design |
| More scope than a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
| Page carrying the FileSure logo mistaken for official | Trust | M13 |

## 8. Design and quality checks

| Area | What it covers |
|---|---|
| Visual design | Composition and copy. Colour and type are already fixed by FileSure |
| Charts | Form, marks, colour validation, accessible tables |
| UX | Accessibility and data display |
| React | Code quality and performance |
| Final audit | Interface and accessibility review before release |
| Primitives | A component library only if a dialog, tabs or tooltip needs accessible behaviour |

Not used: animation and 3D libraries. Motion is minimal and CSS is enough.

## 9. Recommended approach

1. Data layer first (types, validation, normalisation, calculations, issue detection) with unit tests.
2. Page built top-down: summary, revenue and profit, timeline, issues, filings.
3. Static React + TypeScript + Vite site with Tailwind reading FileSure's tokens; Recharts for the chart; dataset bundled locally so the page does not depend on the source URL.
4. Test, audit, deploy to a static host.

## 10. Open questions

1. What does the brief require? (Please paste or save it.)
2. When did the 72-hour window start?
3. Can you share screenshots of filesure.in: home, About, one company page including its financials?
4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
5. Does "profit" mean profit after tax? Default: label it "Profit" and do not say which.
