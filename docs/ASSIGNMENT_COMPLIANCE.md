# Assignment compliance

Checked 25 December 2026 against the first commit.

Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.

## The brief has not been reviewed

https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attempt was made to get around it.

So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the public [job posting](https://careers.filesure.in/jobs/ai-builder-internship) and this project's own requirements ([PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md), [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)).

## 1. Stated in the public job posting

| Requirement | State |
|---|---|
| Build a project; any AI tools allowed | Built |
| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
| Apply by 10 January 2027 | Outstanding until submitted |
| Ten short questions and applicant details (about 30 minutes) | Applicant to confirm |
| 30-minute video call if the project is liked | Later |
| Eligibility: engineering student or recent graduate, in India, full time for at least 3 months | Applicant to confirm |

The posting's daily work mentions checking work "on desktop and phone" and clear written English. Both are relevant to how the project may be judged, though not stated as project requirements.

## 2. Project requirements (our own, not the brief's)

| ID | Requirement | State |
|---|---|---|
| M1 | Plain-language headline summary | Done. The data does not say what the company does, so the page does not either |
| M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
| M3 | Dated timeline of events | Done |
| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
| M5 | Figures traceable to filing, with original value and unit | Done |
| M6 | Revised accounts used, original visible | Done |
| M7 | Duplicate counted once, both viewable | Done |
| M8 | Suspicious values shown as filed and flagged | Done |
| M9 | No unexplained growth across gaps or flagged years | Done |
| M10 | All 19 records viewable | Done |
| M11 | Looks like FileSure | Partly. Uses tokens from the careers site; the main site was not seen |
| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
| M13 | States fictional data and unofficial project | Done |

Optional: year and filing links (O1) done; print view (O4) partly built and untested; unit toggle, what-if view and data download (O2, O3, O5) not built.

## 3. Acceptance criteria

| Criteria | State |
|---|---|
| D1 to D10, data accuracy | Covered by unit tests (130 passing) |
| T1 to T3, traceability | Built; checked in the browser, not audited item by item |
| C1, understood in 60 seconds | **Not tested with a person** |
| C2, summary on the first screen | Passes browser checks |
| U1 to U4, U7, U8, layout, keyboard, contrast, console | Browser checks and tests pass at 360 to 1920px in Edge (1440px not among the widths) |
| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
| R1, checks pass and are recorded | Done |
| R2, public address | **Missing: not deployed** |
| R3, README | **Missing** |
| R4, fictional and unofficial notice | Done |

## 4. Outstanding before submission

1. Read the brief and redo this comparison.
2. Confirm the 72-hour deadline.
3. Deploy to a public address and check it in a private window.
4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
5. Submit in whatever form the brief asks, and answer the application questions.
6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
7. Have one person try the 60-second test.

## 5. Documents that were out of date

A review found these differences between the documents and the build:

- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
- `DATA_DICTIONARY.md` proposes field names that differ from the code.
- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
