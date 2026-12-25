# User journeys

These are design assumptions, not research with real users.

## J1. Business owner, first visit, phone (30 to 60 seconds)

| Step | Sees or does | Learns |
|---|---|---|
| 1 | Name and identity line | Who: a private company incorporated 2016, fictional data |
| 2 | Opening sentence | Profitable in 2024-25: ₹1.02 crore on ₹11.25 crore |
| 3 | The records (under the figures on a phone) | Something needs verification and a year is missing |
| 4 | Direction | Growing over two years, with one doubtful year |
| 5 | Profit record | Two loss years |
| 6 | Scrolls to charts | The shape: rise, dip, gap, rise |

**Done when:** without tapping, they can say latest revenue, whether it is profitable, and that one figure is doubtful (C1, C2).

## J2. Chartered accountant checking figures, desktop

1. Reads the answer, follows "See what" to the checks.
2. Opens "2023-24 figures look far too small": sees filed values, unit, and what would need verifying.
3. Opens the source reference S1239: raw fields `unit: "lakhs"`, `revenue: 8.91`.
4. Selects 2021-22: panel shows revised figures and the original side by side.
5. In All filings, filters to Accounts and confirms 10 rows for 8 years.

**Done when:** each figure reaches its raw record in two actions or fewer (T1), and can be quoted by filing ID.

## J3. Lawyer looking for changes, desktop or tablet

1. Jumps to The story, year by year.
2. Reads director change (2020-21) and opens S1130 and S1131.
3. Opens the loan item: repayment filed 30 June 2019, registration 20 January 2020, with possible explanations.
4. Copies the page address for the filing to send a colleague.

**Done when:** dates, names and references are found, and the page does not assert whether the loan is open.

## J4. Keyboard and screen reader user

1. Skip link to the content.
2. Headings list gives the seven sections in order: At a glance, Revenue and profit, The story, year by year, Check before relying on this, All filings, How we read these filings, Summing up.
3. Opening sentence and three answers are plain text, read in order.
4. Charts: moves to the year buttons; arrow keys change the year; the panel change is announced once. "View as table" gives every value.
5. Status is read as words ("Needs verification").

**Done when:** nothing available by pointer is missing by keyboard (U2, U4).

## J5. Sceptical visitor: "Can I trust this?"

1. Sees the fictional-data line at the top.
2. Reads the record map: what exists, year by year.
3. Reads How we read these filings.
4. Spot-checks any figure through its source reference.

**Done when:** they can tell a confirmed problem from a suspected one (T3).
