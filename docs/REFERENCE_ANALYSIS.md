# Reference analysis

Inspected 25 December 2026 (Phase 1).

## 1. What was and was not accessible

| Source | Result | Consequence |
|---|---|---|
| careers.filesure.in/project (brief) | HTTP 401, "Open your link again. Use the link in your email" | **Brief not read** |
| filesure.in home and About | HTTP 403 (Cloudflare challenge), for both a script request and the live page fetcher. Not bypassed | **Main site, its company page and About page not seen** |
| careers.filesure.in (home, job posting, stylesheets, logo, font) | Open | Primary design evidence |
| Three sample report pages published on the careers home | Open | Evidence for how FileSure presents company data |
| Public web search | Thin third-party listings | Little usable beyond scale figures |
| filings.json | Open (200) | Fully profiled, section 6 |

Nothing below describes the layout or navigation of filesure.in company pages from direct observation.

## 2. Design tokens (observed)

Source: `https://careers.filesure.in/public/ds/tokens.css`. Its header says it is generated from the main web app's styles (`apps/web/src/styles/`), so these are FileSure's own values. It is a copy published on the careers site, so it could lag the live product.

**Colour**

| Token | Value | Role | Contrast on white |
|---|---|---|---|
| `--lavender-500` (`--brand`) | #a860b9 | Brand, primary button | 4.17 (below 4.5) |
| `--lavender-600` | #864d94 | Hover, links | 6.00 |
| `--lavender-200` / `300` / `400` | #f6eff8 / #f2e7f5 / #e4cee9 | Tints, soft button, focus ring | decorative |
| `--rust-500` | #a75707 | Secondary, warning chip text | 5.24 |
| `--text-primary` | #192839 | Headings, figures | 14.96 |
| `--text-secondary` | #545454 | Body | 7.57 |
| `--text-muted` | #6b6e78 | Labels | 5.09 |
| `--text-faint` | #777777 | Faint text | 4.48 (below 4.5) |
| `--text-note` / `--text-hint` | #8a8d96 / #a4a4a4 | By-lines, hints | 3.32 / 2.49 (fail) |
| `--surface-1`, `--border` | #fafafa, #e5e7eb | Surfaces, lines | n/a |
| `--chart-green` / `blue` / `amber` / `red` | #1f8a5b / #3563c9 / #b26b00 / #b42318 | Company-page chart series | 4.33 / 5.56 / 4.20 / 6.57 |
| `--ink-bg` | #0a0d12 | Footer band | n/a |

Contrast ratios were computed from the hex values (WCAG 2.x formula).

**Type**
- Geist for text, Geist Mono for identifiers and code.
- Data-page scale (size/line): 12/18, 14/20, 16/24, 20/26, 24/32, 32/38. Weights 400 to 700.
- Display tracking -0.02em. Company name is medium weight 24px; section titles 20px.

**Shape, space, motion**
- Radii: 6px controls, 10px company-page fields, 14px cards, pill chips.
- Spacing on a 4px grid: 4, 8, 12, 16, 24, 32, 40, 48.
- Shadow: `0 2px 20px rgba(0,0,0,.04)` on cards. Focus ring `0 0 0 3px #f2e7f5`.
- Hover 120ms, open 180ms, move 200ms, reveal 240ms, `cubic-bezier(0.23,1,0.32,1)`; all reduced to 1ms under reduced motion.

**Logo:** `/public/logo-dark.png`, lavender mark and wordmark, shown at 163×24.

**Second source (read in Phase 4):** `https://api.filesure.in/tokens.css` names "Filesure Design System.fig" as its source. Lavender 500/600, rust 500 and text #192839 match the careers tokens, so these are confirmed. Its other greys differ slightly (#717171, #828282), and it loads an extra "Iris" purple (#8A2BB2) only as an override on its own marketing page. Iris is not used here.

Neither source defines a dark theme.

## 3. Components and navigation (careers site)

- Header: 60px, white, bottom hairline, logo left, pill text links, one primary button. The stylesheet states this is the same bar as filesure.in's header.
- Footer: ink band, logo and line "Instant access to business intelligence", ruled columns, company name and CIN.
- Buttons (`kit.css`): primary, secondary, soft, ghost; 32px high (40px large); scale 0.97 on press.
- Chips: 24px pill; neutral, success, error, warning, brand.
- The token file's comments mention company-page features we have not seen: an identity band with an "Active" badge, a sticky identity bar, an "On this page" side navigation, an Overview tab, financial charts and an export button. Treat as hints to verify, not as a spec.

## 4. How FileSure presents company data (sample report, Reliance Industries)

- Cover: company name, CIN in monospace, status chips, two key–value panels, then "Five years at a glance" with a "vs year before" column.
- Financials: the unit is stated once in the table's first header cell ("₹ crore"), newest year on the left, figures right-aligned with Indian digit grouping.
- Plain-language group names: "What the company owns", "How it is funded".
- Derived values carry a "Calculated" tag.
- **Every table ends with a "Source:" line** naming the form, filing dates and numbered filing references.
- Negative values use a minus sign and red. Missing values show a dash.
- Dates read "8 May, 1973" or "23 Mar, 2022".
- A footer states when data was collected and that it should be checked against the cited filing.

The sample is a PDF report, not the web company page.

## 5. Content tone

Short, plain, concrete. The careers page lists "Say it plainly: short, clear words" and "Finish what you start: done means live and checked". Its headline: "We read every Indian company's records, so nobody else has to."

## 6. Dataset profile (computed from filings.json)

The file states: **"This company and every figure are made up."**

19 records: 10 Accounts, 3 Annual returns, 1 each of Incorporation, Share allotment, Loan registered, Loan repaid, Director left, Director joined. 10 account records reduce to 8 financial years.

**Accounts, converted to rupees** (1 lakh = 100,000; 1 crore = 10,000,000)

| Filing | Year | Filed unit | Revenue (₹) | Profit (₹) | Margin |
|---|---|---|---|---|---|
| S1014 | 2016-17 | rupees | 18,40,000 | -3,10,000 | -16.8% |
| S1042 | 2017-18 | lakhs | 96,40,000 | 4,10,000 | 4.3% |
| S1081 (×2) | 2018-19 | lakhs | 2,14,70,000 | 18,20,000 | 8.5% |
| S1129 | 2019-20 | lakhs | 1,98,30,000 | -22,60,000 | -11.4% |
| none | 2020-21 | | not in dataset | not in dataset | |
| S1166 | 2021-22 original | lakhs | 4,02,90,000 | 31,50,000 | 7.8% |
| S1171 | 2021-22 revised | lakhs | 4,12,90,000 | 29,80,000 | 7.2% |
| S1204 | 2022-23 | crores | 6,38,00,000 | 54,00,000 | 8.5% |
| S1239 | 2023-24 | lakhs | 8,91,000 (as filed) | 77,000 (as filed) | 8.6% |
| S1266 | 2024-25 | lakhs | 11,24,60,000 | 1,02,30,000 | 9.1% |

**Confirmed from the data itself**
1. S1081 appears twice. All fields match except the date format (`29/10/2019` and `2019-10-29`, the same day).
2. Three different units are used: rupees, lakhs, crores.
3. There are no accounts for 2020-21.
4. FY2021-22 has two versions; the later one is marked "Revised" (revenue +₹10 lakh, profit -₹1.7 lakh).
5. The loan repayment (S1190) is dated 30 June 2019, before the loan registration (S1102, 20 January 2020) for the same lender and amount.

**Possible anomalies needing human verification**
1. S1239 (FY2023-24): taken as filed, revenue falls 98.6% and then rises about 126 times. Reading the figures as crores gives ₹8.91 crore, a plausible scale. (The margin is the same in any unit, so it is not evidence.) A wrong unit label is possible but **not proven**.
2. S1190: could be a wrong year (its ID sits between filings from late 2022 and 2023), or a repayment of an earlier loan that is not in the dataset.
3. Annual returns exist only for 2016-17, 2017-18 and 2022-23. The dataset may be a sample, so absence is not proof of non-filing.
4. S1129 (FY2019-20) is filed in January 2021, later in the year than the other accounts. No lateness claim should be made.

**Other facts**
- Incorporated (filed) 11 July 2016; directors Meera Joshi and Arvind Rao; capital ₹1,00,000.
- 15 February 2019: 15,000 shares, ₹45,00,000 raised (₹300 per share, calculated).
- 2 December 2020: Arvind Rao left, Farah Khan joined.
- Shareholders: 2 (2016-17, 2017-18), 5 (2022-23).
- Not in the dataset: CIN, address, status, balance sheet, the meaning of "profit" (before or after tax), event effective dates.
