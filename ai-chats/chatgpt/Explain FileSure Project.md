> **Privacy-protected copy, not the original export.** Personal and private details were replaced with labels in square brackets and web image links were removed. Messages are not summarised or reworded. See [README.md](../README.md).

**You:**

**Take-home project**



**A company’s story**

**Send it bySaturday, 26 December at 11:59 pm India time1 day left**

**What to send**

1. **Live page**
2. **GitHub repository**
3. **AI chats**
4. **Video**

[**Send my project**](https://careers.filesure.in/project/send)

Questions? Reply to the project email and our team will help.

**[1The project](https://careers.filesure.in/project)[2Send your work](https://careers.filesure.in/project/send)**

# A company’s story

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Saturday, 26 December at 11:59 pm India time**.

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[**Download the filings (JSON)**](https://careers.filesure.in/public/data/filings.json)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video, 10 minutes or less,** with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.

**Without the AI chats and the video, the project is not reviewed.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We know every problem we put in the data. We’ll check which ones you found.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply? explain me everything how we will build and what it is basically what will our project do everything

* * *

**ChatGPT:**

Kirtee, this is a **Full Stack / AI-assisted frontend take-home project** from FileSure. The good thing is that they are explicitly encouraging you to use AI tools like Claude, ChatGPT and Cursor. They are not expecting you to build everything manually.

However, they are testing something more important than just whether you can make a beautiful website:

**Can you take messy company financial data, understand it, use AI intelligently, and turn it into a professional product that an ordinary business owner can understand?**

Let's understand the entire project from zero, including what we will build, how it will work, the technologies, design, AI workflow, deployment and submission.

# 1. First, what is FileSure?

\[Web image: Akili Edge — Financial Planning, Forecasting & AI Copilot. Link removed.\] · **

> Interactive content unavailable: Entity

**

Website: [filesure.in](https://filesure.in/?utm_source=chatgpt.com)

FileSure is a platform that provides official information about Indian companies and LLPs.

Imagine you want to investigate a company before:

- Investing in it.
- Becoming its business partner.
- Giving it a loan.
- Joining it as an employee.
- Doing business with it.

You would want to know:

- How much money does it earn?
- Is it making a profit or a loss?
- Is its revenue increasing or decreasing?
- Who are its directors?
- Is the company filing its documents regularly?
- Are there any unusual financial patterns?

FileSure makes this kind of information accessible.

**The problem:** Companies submit many official documents every year. These documents contain financial figures, dates, filing details and other information. Reading all of them individually is difficult.

Your project will solve a small part of that problem.

# 2. What exactly are we building?

We are building a **Company Story Dashboard**.

Think of it as a financial storytelling website.

Instead of displaying raw JSON data or a boring table of financial numbers, we will create a page that explains a fictional company's journey over several years.

For example, imagine a fictional company called:

**Aarav Technologies Private Limited**

It has submitted financial filings for multiple financial years.

Our website will take its filings and transform them into an understandable company story.

\[Web image: untitled. Link removed.\]

A visitor should be able to open the website and understand within one minute:

1. What happened to the company?
2. Is the company growing?
3. Is it profitable?
4. What are its financial concerns?
5. Are there any suspicious or inconsistent numbers in its filings?

We are not building an entire FileSure clone. We are building one polished feature that could realistically belong inside FileSure.

# 3. What will our website actually do?

I would divide the website into six main sections.

## Section 1: Company overview

This is the first thing the visitor sees.

It should provide a quick summary of the company.

\[Web image: Improved Capital Report PDFs | Capitalise. Link removed.\]

For example:

| Information | Example |
| --- | --- |
| Company name | Aarav Technologies Pvt. Ltd. |
| Financial years | FY 2021–22 to FY 2025–26 |
| Latest revenue | ₹12.5 Cr |
| Latest profit | ₹1.8 Cr |
| Revenue growth | +18% |
| Overall status | Profitable |

These are illustrative numbers, not the actual dataset.

We will calculate the figures from the supplied JSON rather than inventing them.

The purpose is to give visitors an immediate understanding of the company's financial position.

## Section 2: The company's story — year by year

This is the most important feature.

Instead of showing only financial numbers, we will explain what happened during each financial year.

\[Web image: スライドの沿革の参考デザイン | Slideland（スライドランド）. Link removed.\]

For example, the story might look like this:

**FY 2021–22 — The beginning**

The company recorded its initial revenue and established its financial position.

**FY 2022–23 — Growth phase**

Revenue increased compared with the previous financial year.

**FY 2023–24 — A difficult year**

Revenue declined and profit margins weakened.

**FY 2024–25 — Recovery**

The company improved its revenue and returned to profitability.

These are examples of the type of storytelling we want. The actual events must be derived from the supplied filings.

This section should make the website feel like a business report written by an analyst rather than a spreadsheet.

## Section 3: Revenue and profit analysis

This section visually explains how the company's finances changed.

\[Web image: Accounting Software for Faster Financial Control | HashMicro. Link removed.\]

We will show:

- Revenue over the years.
- Profit or loss over the years.
- Year-over-year revenue growth.
- Year-over-year profit changes.
- Profit margins.

For example:

| Financial year | Revenue | Profit |
| --- | --- | --- |
| 2021–22 | ₹5 Cr | ₹0.5 Cr |
| 2022–23 | ₹7 Cr | ₹0.8 Cr |
| 2023–24 | ₹6 Cr | -₹0.2 Cr |
| 2024–25 | ₹10 Cr | ₹1.2 Cr |

We can display these using interactive charts.

**Important:** Revenue and profit are different.

- Revenue = Money the company earns from its business.
- Profit = Money left after expenses.
- Loss = When expenses exceed income.
- Profit margin = Profit divided by revenue, multiplied by 100.

For example, if revenue is ₹10 crore and profit is ₹1 crore, the profit margin is 10%.

## Section 4: Problems hidden in the data

(Very important for evaluation)

This is where FileSure wants to see whether we can think beyond simply displaying data.

The instructions explicitly mention that they know every problem hidden in the dataset.

Some examples of problems we should look for:

| Possible problem | What it means |
| --- | --- |
| Missing revenue | Revenue information is unavailable for a year. |
| Missing profit | Profit data is not reported or is unavailable. |
| Duplicate filing | Multiple records might represent the same filing. |
| Negative revenue | Potentially unusual or invalid financial data. |
| Inconsistent dates | Filing dates or financial years do not match. |
| Conflicting figures | Different filings report different values. |
| Missing financial year | A gap exists in the company's reporting history. |

We should not assume all these problems exist. We must inspect the actual JSON and identify the real ones.

\[Web image: Financial Cleanup Dashboard – Web and Mobile Concept by Amrit Raj on Dribbble. Link removed.\]

For every detected issue, we should show three things:

1. **What we found:** Explain the problem.
2. **How we handled it:** Explain whether we excluded it, retained it, corrected it or marked it unavailable.
3. **Why it matters:** Explain how it affects the financial story.

For example:

**Missing revenue in FY 2023–24**

The filing does not contain a usable revenue value. We have not treated the missing value as zero. The year is excluded from revenue growth calculations, and the gap is clearly disclosed.

This is important because silently converting missing data into zero would produce misleading financial results.

## Section 5: Data methodology and transparency

This section explains how we interpreted the filings.

A professional financial platform should never hide how it calculates its numbers.

We can explain:

- Which filings were considered.
- How we selected the latest valid filing.
- How duplicate records were handled.
- How missing values were treated.
- How revenue and profit were calculated.
- Which years have incomplete information.

This is especially important because FileSure serves CAs, lawyers and business owners.

## Section 6: Responsive design

The website must work on both desktop and mobile.

\[Web image: Jaarrekening, jaarrapport of toch een jaarverslag? Het verschil? Speedbooks | Speedbooks Software B.V.. Link removed.\]

**Desktop**

Detailed charts, spacious layouts and financial cards.

\[Web image: Company revenue tracking app by Vitaliy Kobytsia for Apiko on Dribbble. Link removed.\]

**Mobile**

Stacked cards, readable charts and easy navigation.

A mobile visitor should not need to zoom in, scroll horizontally through tables or struggle to read charts.

# 4. I inspected the actual JSON file — here's what we have to catch

This is important. I opened the actual dataset supplied by FileSure, and we now know the fictional company and the problems we need to investigate.

THE COMPANY IN THE DATASET

**Tarangini Packaging Private Limited**

(Fictional company) · (18 filing records)

---

**What the dataset contains**

- Incorporation information.
- Accounts and financial statements.
- Annual returns and shareholders.
- Share allotment.
- Loan registration and repayment.
- Director changes.
- Financial years from 2016–17 through 2024–25.
  Source: FileSure's supplied [filings.json](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com). 
  [careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

Now let's identify the actual things our application needs to handle.

## The financial history

After converting all figures into a common unit (₹ crore), the financial records look like this:

| Financial year | Revenue | Profit |
| --- | --- | --- |
| 2016–17 | 0.184 | -0.031 |
| 2017–18 | 0.964 | 0.041 |
| 2018–19 | 2.147 | 0.182 |
| 2019–20 | 1.983 | -0.226 |
| 2020–21 | Missing | Missing |
| 2021–22 | 4.129* | 0.298* |
| 2022–23 | 6.380 | 0.540 |
| 2023–24 | 0.0891 | 0.0077 |
| 2024–25 | 11.246 | 1.023 |

*The revised FY 2021–22 filing is used. All figures above are converted to ₹ crore. The 2023–24 values are unusually small and must be flagged rather than silently corrected.

## The specific problems hidden in the dataset

These are the things I would prioritize detecting.

**1. Duplicate filing** · (Data issue)

Filing S1081 appears twice for FY 2018–19. Both records contain identical financial information, but their date formats differ.

**Our handling:** Identify the duplicate and count the financial year only once.

---

**2. Revised financial statement** · (Important)

FY 2021–22 has two account filings. The later one is marked Revised and changes revenue from ₹402.9 lakh to ₹412.9 lakh and profit from ₹31.5 lakh to ₹29.8 lakh.

**Our handling:** Use the revised filing as the primary figure, while retaining the original in the audit history.

---

**3. Inconsistent financial units** · (Data issue)

The dataset mixes rupees, lakhs and crores.

**Our handling:** Normalize all amounts to rupees internally before calculations, then display them in crore or lakh consistently.

---

**4. Missing financial year** · (Missing data)

There is no Accounts filing for FY 2020–21.

**Our handling:** Display a reporting gap, not a zero-revenue year. Do not calculate growth across this missing period as though it were a normal year.

---

**5. Suspicious revenue drop** · (Anomaly)

Revenue changes from ₹6.38 crore in FY 2022–23 to just ₹8.91 lakh in FY 2023–24.

**Our handling:** Flag the approximately 98.6% decrease and disclose that the unusually low figure may require verification. Do not assume it is a typo.

---

**6. Loan chronology problem** · (Date anomaly)

A ₹1.2 crore loan repayment is filed on 30 June 2019, while the loan registration appears on 20 January 2020.

**Our handling:** Flag the repayment appearing before the registration in the supplied filing history. Do not silently reorder or modify the source records.

---

**7. Duplicate filing identifier** · (Data issue)

The same filing ID, S1081, appears twice.

**Our handling:** Preserve the source reference and identify the duplicate rather than treating both as independent filings.

There are also director changes, a share allotment and a change in shareholder count. These should become part of the company's chronological story.

**One important distinction:** We should call these data anomalies or verification flags, not automatically accuse the company of fraud or incorrect reporting.

This is precisely where a thoughtful implementation can stand out. 

[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

# 5. How the entire application will work

Let's understand the technical flow.

**filings.json**

Raw company filing records

↓

**Data processing engine**

Parse, validate, normalize, deduplicate

↓

**Analysis and storytelling**

Financial calculations, events and anomaly detection

↓

**React user interface**

Dashboard, timeline, charts and data quality report

↓

**Live website**

Deployed and accessible publicly

Let's understand each part.

### A. Data processing

We will load the provided JSON into our application.

We will write TypeScript functions that:

- Read every filing.
- Validate dates and financial values.
- Convert units.
- Identify duplicate records.
- Select revised financial filings.
- Organize records by financial year.
- Identify missing values.

This is the foundation of the entire application.

### B. Financial analysis

We will calculate:

- Total revenue for each financial year.
- Profit/loss for each year.
- Revenue growth percentages.
- Profit margin.
- Largest revenue increase.
- Largest revenue decline.
- Missing reporting periods.

For example:

$$
Revenue\ Growth =
\frac{Current\ Revenue-Previous\ Revenue}
{Previous\ Revenue}\times100
$$

We must make sure calculations use comparable financial years and valid source data.

### C. Story generation

We will generate readable descriptions from the calculated results.

For example, if revenue increases, the application can produce:

"Revenue increased significantly compared with the previous financial year."

If profit becomes negative:

"The company reported a loss, despite generating revenue."

We can use predefined, data-driven narrative rules rather than sending every financial figure to an external AI API.

This makes the result reproducible and avoids AI inventing financial facts.

### D. Visual presentation

Finally, React will display the processed information using:

- Financial summary cards.
- Revenue and profit charts.
- Company timeline.
- Anomaly indicators.
- Filing history.
- Methodology and data-quality explanations.

The important thing is that every number displayed must come from our processing logic.

---

# 6. Which technologies should we use?

I recommend keeping the stack relatively simple because this is a three-hour project.

**Recommended technology stack**

---

\[Web image: React Logo Vector PNG | Modern JavaScript UI Library Emblem  - freepng. Link removed.\] · **React + TypeScript**

Build the interface and strongly typed data-processing logic.

\[Web image: File:Vitejs-logo.svg - Wikimedia Commons. Link removed.\] · **Vite**

Fast project setup and development server.

\[Web image: Tailwind CSS Logo PNG Vector (AI,  SVG) Free Download. Link removed.\] · **Tailwind CSS**

Responsive styling and consistent design.

\[Web image: Charting and Graphing in React with Recharts | by Onyeije Precious | StackAnatomy | Medium. Link removed.\] · **Recharts**

Revenue, profit and financial trend charts.

\[Web image: lucide CDN by jsDelivr - A CDN for npm and GitHub. Link removed.\] · **Lucide React**

Clean icons and visual indicators.

---

\[Web image: Microsoft to acquire GitHub - AfterDawn. Link removed.\] · **GitHub**

Public source-code repository.

\[Web image: Image Component with Next.js. Link removed.\] · **Vercel**

Free hosting and public live URL.

We do not need a backend, database, authentication, payment gateway or external AI API for this particular task.

The supplied JSON is sufficient.

You can also use Next.js if you prefer, but Vite + React + TypeScript is a faster, simpler choice for a single-page project.

# 7. How should we design it?

This is where I want us to put serious effort.

FileSure specifically says that design counts as much as code. They will judge whether the product looks like something they could launch on their website tomorrow.

I would avoid a generic dashboard template with lots of colourful cards.

Instead, I recommend a **premium financial editorial-report design**.

Think of a combination of:

- A professional financial research report.
- A modern SaaS analytics dashboard.
- A beautifully designed company profile.

> Interactive content unavailable: AsyncImageGroup

### Our proposed visual identity

| Element | Direction |
| --- | --- |
| Background | Warm white / soft ivory |
| Primary text | Deep charcoal |
| Accent | Muted forest green |
| Warning | Warm amber |
| Error | Muted red |
| Typography | Inter + elegant serif headings |
| Cards | Subtle borders, minimal shadows |
| Charts | Clean lines, readable labels |
| Layout | Spacious, editorial, structured |

### Proposed page layout

I would structure the actual page in this order:

**FILESURE** · Company intelligence

---

COMPANY PROFILE / FINANCIAL STORY

**Tarangini Packaging Private Limited**

A story told through company filings · 2016–17 to 2024–25

---

LATEST REVENUE

**₹11.25 Cr**

LATEST PROFIT

**₹1.02 Cr**

FINANCIAL YEARS

**9**

DATA QUALITY

**Review**

---

**The company's journey**

1. **2016–19 · Early growth**
  Revenue increased from ₹18.4 lakh to ₹2.15 crore.
2. **2019–20 · Financial setback**
  The company reported a loss.
3. **2021–23 · Recovery and expansion**
  Revenue increased in the subsequent reported years.
4. **2023–24 · Unusual decline**
  A significant drop requires verification.
5. **2024–25 · Strong rebound**
  Revenue reached ₹11.25 crore.

---

**Revenue and profitability**

Interactive revenue and profit charts will appear here.

---

**What needs attention?**

**Unusual revenue decline**

FY 2023–24 requires verification.

**Missing financial year**

FY 2020–21 has no accounts filing.

---

**How we interpreted the filings**

A transparent explanation of data normalization, duplicate handling, revised filings and missing information.

---

Financial information based on supplied fictional filings · FileSure

This is a structural wireframe, not the final design. We will refine the typography, charts, spacing, interactions and actual content during implementation.

# 8. How will we use AI? This is actually part of the test.

This is one of the most important things to understand.

FileSure explicitly wants your full AI conversations because they want to evaluate how you work with AI.

They are not just checking the final code.

They want to see:

- How clearly you explain the requirements.
- Whether you give AI enough context.
- Whether you break a large problem into smaller tasks.
- Whether you verify generated code.
- Whether you identify AI mistakes.
- Whether you can explain the final implementation yourself.

### Our AI workflow

I recommend using:

\[Web image: Bull Theory (@BullTheoryio) on X. Link removed.\] · **Claude Code**

Primary implementation partner for building the project, reviewing code and debugging.

\[Web image: Google Play Store で ChatGPT Android アプリを見つけてインストールする方法 | OpenAI Help Center. Link removed.\] · **ChatGPT**

Understanding requirements, data analysis, architecture decisions and reviewing AI-generated results.

\[Web image: Category:Cursor (code editor) - Wikimedia Commons. Link removed.\] · **Cursor**

Optional code editing and debugging assistance.

You don't need to use all three. Two well-used tools are better than three tools generating conflicting code.

### How we should prompt AI

We should work in stages.

**Prompt 1 — Understand the data**

Ask AI to inspect the JSON and identify every anomaly without changing the source data.

**Prompt 2 — Architecture**

Ask AI to propose the data-processing architecture and calculation rules.

**Prompt 3 — Design**

Ask AI to establish the visual direction and page hierarchy before implementing components.

**Prompt 4 — Development**

Build the application section by section, starting with data processing, followed by the interface.

**Prompt 5 — Testing**

Ask AI to inspect calculations, edge cases, responsiveness and accessibility.

**Prompt 6 — Review**

Ask AI to identify potential mistakes, then independently verify the findings.

### An example of catching an AI mistake

Suppose AI writes code that converts missing revenue into zero.

You should catch it because:

- Missing data does not mean zero revenue.
- Zero is an actual financial value.
- Treating missing data as zero can distort growth calculations.

You correct the implementation and explain this in your video.

That is exactly the kind of AI interaction FileSure wants to see.

**Important:** Keep the original AI conversations. Don't delete failed attempts or debugging discussions. They specifically want unedited conversations, not a polished summary.

---

# 9. What exactly do we have to submit?

There are four mandatory deliverables.

(1) · **Live website**

Your deployed website must open publicly without requiring login.

Recommended: [Vercel](https://vercel.com/?utm_source=chatgpt.com).

---

(2) · **Public GitHub repository**

It must contain all source code, project documentation and the AI chat exports.

Recommended repository structure:

```text
filesure-company-story/
├── public/
│   └── filings.json
├── src/
│   ├── components/
│   ├── data/
│   ├── utils/
│   └── App.tsx
├── ai-chats/
│   ├── chatgpt-project.md
│   └── claude-code-history.md
├── README.md
├── package.json
└── ...
```

---

(3) · **Full AI conversations**

This is mandatory.

They want:

- Share links to your ChatGPT/Claude conversations.
- Full Markdown exports of each conversation.
- The Markdown files saved inside `ai-chats/`.
- Your complete messages, not just AI responses.

Use a chat-export browser extension for ChatGPT/Claude web conversations, and export your Claude Code or Cursor history using the appropriate history-export method.

Open each Markdown file and verify that your prompts are present in full.

---

(4) · **Video (10 minutes maximum)**

You must record:

- Your screen.
- Your face.
- Your voice.

Explain:

1. What the project does.
2. How the website works.
3. One design decision you are proud of.
4. How your code is structured.
5. At least one AI mistake you caught and corrected.

You will submit everything through the official [FileSure submission page](https://careers.filesure.in/project/send?utm_source=chatgpt.com).

**Don't forget:** They explicitly say that without both the AI chats and video, your project will not be reviewed.

# 10. Our development plan — from zero to submission

We have approximately one day, and the project is estimated at three hours. I would allocate around 4–5 focused hours to development, testing and submission preparation.

Here is the order I recommend.

1. **Phase 1 — Project setup (20 minutes)**
  - Create GitHub repository.
  - Initialize React + TypeScript + Vite.
  - Install Tailwind, Recharts and Lucide.
  - Download and place the provided JSON in the project.
2. **Phase 2 — Data analysis and processing (45 minutes)**
  - Define TypeScript interfaces.
  - Normalize financial units.
  - Handle duplicate and revised filings.
  - Detect missing years and date inconsistencies.
  - Calculate financial metrics.
  - Create anomaly detection functions.
3. **Phase 3 — UI development (90 minutes)**
  - Build company overview.
  - Build financial charts.
  - Build year-by-year timeline.
  - Build anomaly and data-quality sections.
  - Add methodology explanations.
4. **Phase 4 — Testing and refinement (35 minutes)**
  - Test every financial calculation.
  - Check mobile and desktop.
  - Check missing and invalid data.
  - Test long filing histories.
  - Fix visual inconsistencies.
5. **Phase 5 — Deployment and submission (30 minutes)**
  - Deploy using Vercel.
  - Verify the public URL.
  - Push all code to GitHub.
  - Export AI conversations into `ai-chats/`.
  - Record your video.
  - Submit all four deliverables.

# 11. What will make our project stand out?

I would focus on these seven things:

| Area | What we should achieve |
| --- | --- |
| Accuracy | Every financial number is correct. |
| Storytelling | A business owner understands the company quickly. |
| Data quality | We detect all meaningful dataset anomalies. |
| Transparency | We explain how we handled problematic data. |
| Design | Premium, polished and professional interface. |
| Responsiveness | Excellent mobile and desktop experience. |
| AI workflow | Good prompts, verification and corrections. |

One particularly important feature I would add is an **Audit trail**.

When someone clicks an anomaly, they should be able to see the original filing ID, filing date, financial year and the reason it was flagged.

This creates trust and makes the application more useful to CAs and lawyers.

# 12. How should you explain this project in your interview?

You should be able to explain it without using complicated technical language.

Here is a simple explanation you can practice:

> I built a company financial storytelling dashboard that transforms raw MCA-style company filing data into an easy-to-understand business report.
> 
> The application processes financial records, normalizes different monetary units, identifies duplicate and revised filings, detects missing data and unusual financial patterns, and calculates revenue and profitability trends.
> 
> Instead of just displaying numbers, it presents a year-by-year company timeline, interactive financial charts and explanations of important anomalies.
> 
> I also focused on responsive design and data transparency so that business owners and professionals can understand both the company's performance and the limitations of its reported data.
> 
> I used AI-assisted development, but independently reviewed the calculations and corrected issues in the generated implementation.

# 13. Let's start building — the first step

My recommendation is to build this as a standalone project rather than adding it to any of your existing projects.

Use this setup:

**Project details**

Project name · **FileSure Company Story**

Folder · **C:\FileSure**

Framework · **React + TypeScript**

Build tool · **Vite**

Hosting · **Vercel**

Repository · **filesure-company-story**

### Your first prompt for Claude Code

Start Claude Code in the new project folder and give it this prompt:

I am building a take-home project for FileSure, an Indian company intelligence platform.

The project is called **FileSure Company Story**.

Before writing any code, thoroughly understand the requirements below.

**Objective:**

Build a premium, responsive company financial storytelling dashboard that transforms the supplied JSON company filings into an understandable year-by-year business story.

**Dataset:**

https://careers.filesure.in/public/data/filings.json

The company in the dataset is Tarangini Packaging Private Limited.

**Requirements:**

1. Company overview with key financial metrics.
2. Year-by-year company history and important filing events.
3. Revenue and profit trend visualizations.
4. Financial growth and profitability calculations.
5. Detection of missing data, duplicate filings, revised filings, inconsistent units, unusual financial changes and date anomalies.
6. A transparent data-quality section explaining every detected issue and how it was handled.
7. A methodology section explaining calculations and data-processing decisions.
8. Responsive desktop and mobile layouts.
9. Graceful handling of empty, invalid and unusually large datasets.

**Technology:**
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

**Important data rules:**
- Never treat missing financial information as zero.
- Normalize monetary values before comparing them.
- Prefer later revised filings when appropriate, while preserving original records.
- Never silently modify source data.
- Do not invent company events or financial figures.
- Make financial calculations deterministic and independently testable.
- Clearly distinguish detected anomalies from confirmed errors.

**Design direction:**

Create a premium financial editorial experience suitable for a professional platform serving CAs, lawyers and business owners.

Use warm ivory backgrounds, charcoal typography, restrained green accents, elegant typography, subtle borders, beautiful financial charts and excellent spacing.

Avoid generic AI-generated dashboard layouts, excessive gradients, unnecessary animations and decorative cards.

**Your first task:**

1. Inspect the complete JSON dataset.
2. Identify every data-quality issue and financial anomaly.
3. Explain the proposed data-processing architecture.
4. Propose the component structure and page hierarchy.
5. Identify the calculations and edge cases we need to test.

Do not start implementing the UI until you have presented your analysis and implementation plan.

We will build this step by step, verifying the data and calculations before polishing the interface.

---

# 14. Final checklist

**Project progress** · **0%**

0 of 14 completed

- [ ] Understand and inspect the complete JSON dataset

- [ ] Initialize the React + TypeScript project

- [ ] Implement and test data normalization

- [ ] Detect all dataset anomalies

- [ ] Calculate revenue, profit and growth correctly

- [ ] Build the company overview

- [ ] Build financial charts and company timeline

- [ ] Build data-quality and methodology sections

- [ ] Test mobile, desktop, empty and invalid states

- [ ] Deploy the public website

- [ ] Push the complete code to GitHub

- [ ] Export full AI chats into ai-chats/

- [ ] Record screen + face + voice video (under 10 minutes)

- [ ] Submit all four deliverables

(Deadline: Saturday, 26 December 2026, 11:59 PM IST)

**My biggest advice:** Don't spend three hours making a beautiful dashboard and leave the data analysis until the end. The hidden data problems are a major part of this evaluation. Get the calculations right first, then make them look exceptional.

We should aim for a product that looks production-ready, produces trustworthy insights and that you can confidently explain and modify during the next live interview round.

* * *

**You:**

see i want to to create the projct in such a way that it will get stand out from all the existing submissions i want the ui be advanced modern with full usability testing and build on the color pallate of the actual website so that it could resemble the companies project i want full fledged 15 steps prompt for claude for building this webiste from scratch include the full stack working prompts in those 15 phases and after each phase let me know what is being done and how keep all the points in mind while developing the designs it should not look ai generated at all use the necessary skills used for building the best designs and the storytelling should be understandable and didnot look too technical and the user can get the full visual within few minutes keep this in mind

* * *

**ChatGPT:**

Kirtee, I understand exactly what you're aiming for. I don't want us to build another ordinary financial dashboard with a sidebar, four metric cards, two charts and a generic AI-generated design.

**We should approach this as if FileSure hired us to design and develop a new production feature for its actual platform.**

The goal is to make the reviewers feel that:

- This belongs to FileSure, not a random take-home project.
- The design was created intentionally, not generated from a template.
- The financial story is understandable even to someone who isn't a financial analyst.
- The application is genuinely functional, not just a collection of attractive screens.
- The developer understands the data, business logic, usability and design decisions.

I want us to use a structured **15-phase development process with Claude Code**. Each phase will have a specific prompt, expected implementation, verification requirements and a completion report before proceeding.

There is one important principle:

**We will design first, engineer the data correctly, build the experience, and then test the entire product. We won't let Claude generate the whole application in one shot.**

# 1. The product vision

**A company's story, told beautifully.**

An editorial company intelligence experience, built for FileSure.

> Interactive content unavailable: AsyncImageGroup

I would give our product a design direction called:

**Financial Intelligence, Made Human.**

The website should combine three experiences:

1. **Editorial storytelling:** The company's journey reads like a beautifully written business report.
2. **Financial intelligence:** Charts, metrics and comparisons make financial performance immediately understandable.
3. **Trust and transparency:** Every insight can be traced back to the actual filing that supports it.

### The experience we want

A visitor opens the page and, within 30–60 seconds, understands:

- Who the company is.
- Whether it is growing or struggling.
- How revenue and profit have evolved.
- What significant events happened.
- What financial information needs attention.
- How reliable the available information is.

No instructions should be necessary to navigate the experience.

# 2. Match the actual FileSure brand — not an invented palette

I checked the actual [filesure.in](https://www.filesure.in/?utm_source=chatgpt.com), its [filesure.in](https://www.filesure.in/about?utm_source=chatgpt.com), and its company profile experience.

There is an important design philosophy on the actual platform:

- Accuracy: every figure should trace back to its source.
- Simplicity: complex compliance information should become plain answers.
- Reliability: users should be able to trust what they see. 
  [FileSure](https://www.filesure.in/?utm_source=chatgpt.com) · [FileSure](https://www.filesure.in/about?utm_source=chatgpt.com)

We should extend those principles into our own design.

**Our design rule:** Use FileSure's existing brand identity as the foundation, not a completely unrelated colour scheme.

Claude must inspect the live website, its logo, typography, actual CSS colour tokens and existing company profile interface before creating the design system. It must not guess the brand's HEX values.

**Proposed design direction**

A direction to validate against the actual website, not claimed official brand tokens.

White

Soft neutral

Charcoal

Green accent

Amber

Illustrative starting direction only. Replace these with verified brand colours where appropriate.

### The design must not look AI-generated

I want Claude to follow these rules throughout development:

1. No generic SaaS dashboard template.
2. No unnecessary gradients or glowing backgrounds.
3. No random colourful metric cards.
4. No excessive rounded corners on everything.
5. No excessive animations or decorative elements.
6. No fake AI insights, fake notifications or fake interactive controls.
7. No meaningless charts that simply fill empty space.
8. No overly technical language in user-facing content.
9. No arbitrary font combinations.
10. Every visual element must have a functional or storytelling purpose.

Use a deliberate typographic hierarchy, asymmetrical layouts where appropriate, fine dividers, editorial spacing, restrained motion and meaningful interactions.

# 3. Skills Claude Code should use

Before implementation, Claude should inspect its installed skills and select the relevant ones.

I recommend this combination:

| Skill | Purpose |
| --- | --- |
| `frontend-design` | High-quality visual design and frontend implementation |
| `UI UX Pro Max` | UX patterns, design systems and interface decisions |
| `web-design-guidelines` | Accessibility, usability and design review |
| `Vercel React Best Practices` | React performance and implementation quality |
| `GSAP` skills | Only if a genuinely useful storytelling animation is needed |

Also use your existing `FRONTEND_DESIGN_STANDARDS` project instructions.

Do not activate every available skill indiscriminately. Claude should inspect their instructions, choose the relevant ones and avoid conflicting recommendations.

---

# 4. The complete 15-phase Claude Code development roadmap

This is how I want us to execute the project.

**15 development phases**

Each phase is independently prompted, implemented, reviewed and approved.

**01** · **Project discovery and requirement analysis**

Understand the brief and inspect the actual website.

**02** · **Dataset intelligence and anomaly audit**

Inspect every filing and establish correct financial rules.

**03** · **Product architecture and technical foundation**

Define the data layer, application structure and testing strategy.

**04** · **Brand-matched design system**

Extract FileSure's actual visual language.

**05** · **Storytelling UX and experience architecture**

Design the complete visitor journey.

**06** · **High-fidelity UI implementation**

Build the polished responsive interface.

**07** · **Financial processing engine**

Implement calculations, revisions and normalization.

**08** · **Company story and event timeline**

Turn filings into plain-language stories.

**09** · **Interactive financial intelligence**

Build charts, comparisons and meaningful interactions.

**10** · **Data quality and source traceability**

Expose anomalies, explanations and source records.

**11** · **Complete functional integration**

Connect every component to the real data.

**12** · **Responsive and accessibility engineering**

Optimize desktop, tablet and mobile usability.

**13** · **Automated and manual usability testing**

Test real tasks, edge cases and browser behaviour.

**14** · **Performance, visual QA and deployment**

Polish, validate and publish.

**15** · **Documentation and submission preparation**

Prepare GitHub, AI history and video.

## Before Phase 1: Give Claude these permanent instructions

This is the master instruction. Paste it once into Claude Code at the beginning of the project.

# PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY

You are my senior product designer, UX architect, frontend engineer, data engineer, accessibility specialist and QA engineer.

We are building a production-quality take-home project for FileSure.

## PRODUCT

Build an exceptional company financial storytelling experience for:

Tarangini Packaging Private Limited.

The supplied dataset is:
https://careers.filesure.in/public/data/filings.json

The project brief is:
https://careers.filesure.in/project

The official reference website is:
https://www.filesure.in/

## PRODUCT OBJECTIVE

Transform raw company filings into an intuitive, visually compelling and trustworthy company story.

A first-time visitor should understand the company's history, revenue, profitability, important events and data-quality issues within approximately one minute.

The experience must be understandable to company owners, business professionals, lawyers and CAs without requiring financial or technical expertise.

## QUALITY EXPECTATION

Treat this as a feature being launched on FileSure's actual production platform.

Do not build a generic dashboard, portfolio project or template-based SaaS interface.

Prioritize:
- Premium visual design.
- Excellent information hierarchy.
- Human-readable storytelling.
- Accurate financial calculations.
- Complete functionality.
- Source transparency.
- Responsive usability.
- Accessibility.
- Performance.
- Thorough testing.

## BRAND RULE

Inspect the real FileSure website before designing.

Study its:
- Logo.
- Colours.
- Typography.
- Buttons.
- Navigation.
- Spacing.
- Company profile layout.
- Financial information presentation.
- Overall visual identity.

Extract and document actual design tokens wherever possible.

Do not invent official brand colours or claim an approximate palette is exact.

Extend FileSure's existing visual identity rather than replacing it.

## TECHNICAL DIRECTION

Use React, TypeScript and Vite unless the existing project has a compelling technical reason to use another architecture.

Use Tailwind CSS, Recharts and Lucide React where appropriate.

Use a clean modular architecture with separated:
- Data models.
- Data validation.
- Data normalization.
- Financial calculations.
- Anomaly detection.
- Narrative generation.
- UI components.
- Tests.

Do not introduce an unnecessary database, authentication system, external AI API or backend service. This task supplies a static JSON dataset and requires a public web page. Implement a robust local data-processing layer unless a real backend requirement is discovered.

## DATA INTEGRITY

Never invent figures, events or filing information.

Never treat missing values as zero.

Never silently discard original records.

Never silently correct suspicious figures.

Never calculate growth across incomparable or missing periods without explaining the limitation.

Every important financial insight must be traceable to its underlying filing.

Distinguish confirmed data inconsistencies from possible anomalies that require human verification.

## AI DEVELOPMENT RULE

Use AI as an engineering assistant, not as an authority.

Verify every calculation, generated function and visual interaction.

Do not claim a test passed unless it was actually executed.

Do not fabricate successful deployment, test results or functionality.

## DEVELOPMENT PROCESS

We will work in 15 separately approved phases.

I will provide one phase prompt at a time.

For each phase:

1. Understand the phase objectives.
2. Inspect relevant existing code and files.
3. Inspect applicable installed skills.
4. Present the implementation plan.
5. Implement the actual work.
6. Run relevant tests and checks.
7. Fix problems found.
8. Report exactly what changed and why.
9. Report files created or modified.
10. Report commands and tests executed with actual results.
11. Report known issues and unresolved decisions.
12. State what is ready for the next phase.

Do not skip phases.

Do not silently move into the next phase.

Stop after each phase and wait for my approval.

Do not replace working functionality without a reason.

Maintain a running PROJECT_PROGRESS.md containing phase status, design decisions, architecture decisions, known issues and testing results.

The final product must be something I can explain, defend and modify confidently in a live technical interview.

## Phase 01 — Project discovery and requirement analysis

(Discovery)  

No UI implementation yet

**What Claude does:** Understands the assignment, visits FileSure, studies its actual product, inspects installed design skills and prepares the project requirements.

**Why:** We don't want Claude making design decisions based on assumptions.

# PHASE 01 — PROJECT DISCOVERY

Do not implement the application yet.

First, thoroughly inspect the project brief, official FileSure website and available dataset.

Tasks:

1. Read the complete take-home assignment.
2. Inspect https://www.filesure.in/ and its actual company profile experience.
3. Inspect the About page and available financial sections.
4. Study FileSure's real navigation, visual identity, typography, colours, components and content tone.
5. Inspect the available frontend and design skills. Read the relevant instructions before choosing them.
6. Identify what the company expects from the final submission.
7. Separate mandatory requirements from optional enhancements.
8. Identify potential product and UX risks.
9. Create a concise product requirements document.
10. Establish measurable acceptance criteria.

Create:
- docs/PRODUCT_REQUIREMENTS.md
- docs/REFERENCE_ANALYSIS.md
- docs/ACCEPTANCE_CRITERIA.md

Do not invent brand tokens or dataset findings.

At completion, provide:
- What you discovered.
- Which design references you studied.
- Which skills you selected and why.
- Main product requirements.
- Risks and open questions.
- Recommended development approach.

Update PROJECT_PROGRESS.md and STOP for approval.

## Phase 02 — Dataset intelligence and complete anomaly audit

(Data investigation)

**What Claude does:** Inspects every record in the JSON and creates a documented audit before any financial calculation is implemented.

The dataset contains the fictional company Tarangini Packaging Private Limited and 18 filing records. We already know it includes mixed monetary units, duplicate filing identifiers, a revised account filing, a missing financial year and unusual loan chronology. Claude must independently verify every finding against the original JSON. 

[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)

# PHASE 02 — COMPLETE DATASET AUDIT

Inspect the entire supplied JSON file, not just the first few records.

Dataset:
https://careers.filesure.in/public/data/filings.json

Download or preserve the original dataset locally.

Analyze all 18 filing records individually.

Identify:
- Every filing type.
- Every financial year.
- Every monetary unit.
- Every revenue and profit figure.
- Every missing field.
- Every duplicate identifier.
- Every revised filing.
- Every inconsistent date format.
- Every chronological inconsistency.
- All director changes.
- Shareholder changes.
- Capital and share allotment events.
- Loan registration and repayment records.

Produce a complete audit report with:
1. Original filing ID.
2. Original filing date.
3. Financial year, where applicable.
4. Raw values and units.
5. Normalized values.
6. Issue identified.
7. Severity and confidence.
8. Proposed treatment.
9. Impact on calculations and storytelling.

Specifically investigate:
- S1081 duplicate records.
- S1166 and S1171 revised accounts.
- The FY 2020–21 reporting gap.
- The very different monetary units across filings.
- The unusually low FY 2023–24 revenue.
- The loan registration and repayment chronology.

Do not assume an anomaly is an error.

Do not automatically remove duplicate records without preserving source provenance.

Do not silently correct any value.

Create:
- docs/DATASET_AUDIT.md
- docs/DATA_DICTIONARY.md
- docs/DATA_ISSUES.md

Include a complete filing inventory and independently verified calculations.

STOP and present the findings for approval.

## Phase 03 — Technical architecture and engineering foundation

(Engineering foundation)

**What Claude does:** Creates the project structure and establishes how every part communicates.

We want proper engineering rather than one enormous React component.

# PHASE 03 — TECHNICAL ARCHITECTURE

Design the application's technical architecture based on the approved requirements and dataset audit.

Use React, TypeScript and Vite.

Establish:
- Modular folder architecture.
- Strict TypeScript configuration.
- Data models and interfaces.
- Runtime JSON validation.
- Data-processing pipeline.
- Financial calculation services.
- Anomaly detection services.
- Narrative generation services.
- UI component architecture.
- State management approach.
- Error handling.
- Testing strategy.

Use Zod or an equivalent runtime validation library where appropriate.

Use Vitest for unit tests.

Use Playwright for browser-level testing later.

Create a static-data architecture that does not depend on an unnecessary backend.

Separate raw source records from normalized records and derived financial insights.

Ensure that the same calculations are reusable across the overview, charts, timeline and data-quality sections.

Create:
- docs/TECHNICAL_ARCHITECTURE.md
- docs/DATA_FLOW.md
- Initial project structure.
- package configuration.
- TypeScript configuration.
- Initial test configuration.

Install only necessary dependencies.

Run the project and verify the development environment works.

Do not build the final UI yet.

Update PROJECT_PROGRESS.md and STOP.

## Phase 04 — FileSure design system and brand identity

(Design-critical phase)

**What Claude does:** Creates the visual language that will govern the entire application.

This phase deserves special attention because we want the website to look native to FileSure.

> Interactive content unavailable: AsyncImageGroup

# PHASE 04 — FILESURE DESIGN SYSTEM

Create a production-quality design system based on the actual FileSure website.

First, inspect the website and existing assets again.

Extract real brand tokens wherever technically accessible:
- Primary and secondary colours.
- Backgrounds and surfaces.
- Text colours.
- Accent colours.
- Border colours.
- Typography and font weights.
- Button styles.
- Form styles.
- Icon treatment.
- Spacing conventions.
- Component radii.
- Shadows.
- Responsive breakpoints.

Do not guess official brand colours.

Where an exact token cannot be extracted, document the limitation and propose a compatible extension.

Create a refined visual language for a company financial storytelling experience.

Design for:
- Professional credibility.
- Financial clarity.
- Readability.
- Visual hierarchy.
- Strong editorial composition.
- Restraint.
- Consistency.

Avoid generic AI dashboard aesthetics.

Use intentional typography, varied content widths, meaningful whitespace, subtle separators and restrained motion.

Create light theme first unless the official product indicates otherwise.

Dark mode is optional and must not compromise the schedule or visual quality.

Create:
- docs/DESIGN_SYSTEM.md
- src/styles/tokens.css
- Typography system.
- Colour system.
- Spacing system.
- Button variants.
- Card styles.
- Badges and status indicators.
- Chart visual rules.
- Responsive design tokens.

Create a design-system preview page to verify components before using them.

Do not build the full company page yet.

Update PROJECT_PROGRESS.md and STOP for approval.

## Phase 05 — UX architecture and company storytelling

(Experience design)

**What Claude does:** Designs the actual user journey, information hierarchy and storytelling sequence before implementing the full page.

I want the company story to feel like an interactive report, not a technical analytics tool.

> Interactive content unavailable: AsyncImageGroup

# PHASE 05 — STORYTELLING UX ARCHITECTURE

Design the complete user experience for the FileSure Company Story page.

The visitor should understand the company's position within 30–60 seconds.

Create an information architecture that answers:

1. Who is this company?
2. What is its financial position?
3. Is it growing or declining?
4. What happened over the years?
5. What important business events occurred?
6. What data requires attention?
7. How reliable are the available financial records?

Propose the complete page structure and section hierarchy.

Explore:
- Editorial hero section.
- Company identity.
- Executive summary.
- Financial highlights.
- Revenue and profit story.
- Year-by-year narrative.
- Important corporate events.
- Data-quality insights.
- Filing source explorer.
- Methodology and disclosures.

Design interactions that make information progressively understandable.

Examples:
- Selecting a financial year.
- Expanding a story event.
- Hovering or tapping a chart point.
- Opening the source filing.
- Exploring an anomaly explanation.

Avoid unnecessary navigation and excessive controls.

Create desktop and mobile wireframes or design references.

Document the intended behaviour of every interactive component.

Create:
- docs/UX_ARCHITECTURE.md
- docs/USER_JOURNEYS.md
- docs/INTERACTION_SPECIFICATION.md

Do not proceed to full implementation until the UX architecture is reviewed.

Update PROJECT_PROGRESS.md and STOP.

## Phase 06 — High-fidelity UI implementation

(Visual implementation)

**What Claude does:** Builds the actual visual experience with production-quality components.

This is where the project starts looking like a real product.

# PHASE 06 — HIGH-FIDELITY UI IMPLEMENTATION

Implement the approved FileSure company-story design.

Build:
- Page shell.
- Brand-matched header.
- Company identity section.
- Editorial hero.
- Financial summary area.
- Narrative content layout.
- Chart containers.
- Timeline layout.
- Data-quality section.
- Source explorer interface.
- Methodology section.
- Footer.

Requirements:

1. Use the approved design tokens.
2. Use reusable React components.
3. Maintain strict TypeScript typing.
4. Create polished desktop and mobile layouts.
5. Use meaningful icons.
6. Create clear visual hierarchy.
7. Use intentional whitespace and typography.
8. Ensure every component has loading, empty or error behaviour where relevant.
9. Avoid placeholder controls that appear functional but do nothing.
10. Use realistic layout density without overwhelming visitors.

Build a visually coherent page, not isolated cards.

Use subtle motion only when it improves comprehension.

The page should resemble a native FileSure product experience.

At this stage, use clearly identified mock view data only if necessary for layout development. Never present mock figures as actual company data.

Run the application and inspect it in a browser.

Update PROJECT_PROGRESS.md and STOP.

## Phase 07 — Financial processing engine

(Core business logic)

**What Claude does:** Implements the actual financial intelligence behind the website.

This is the most important engineering phase. Beautiful charts are useless if the numbers are wrong.

# PHASE 07 — FINANCIAL PROCESSING ENGINE

Implement the complete financial data-processing layer using TypeScript.

Build independent, reusable functions for:

1. Parsing raw filing records.
2. Validating filing structures.
3. Normalizing rupees, lakhs and crores.
4. Parsing supported date formats.
5. Detecting duplicate filing records.
6. Identifying revised filings.
7. Selecting the appropriate financial statement for each year.
8. Preserving original filing history.
9. Identifying missing financial years.
10. Calculating revenue and profit.
11. Calculating revenue growth.
12. Calculating profit margin.
13. Detecting negative profits.
14. Identifying unusual financial changes.
15. Tracking confidence and calculation limitations.

Use integer rupees internally where practical to avoid floating-point precision issues.

Define explicit rules for:
- Original versus revised filings.
- Duplicate records.
- Missing financial values.
- Zero values.
- Negative values.
- Missing comparison years.
- Non-comparable periods.

Never silently interpolate missing data.

Never invent replacement figures.

Build a deterministic financial summary from the actual JSON.

Write comprehensive unit tests for every calculation and data-processing rule.

Compare test outputs with independently calculated expected values.

Create:
- src/data/
- src/services/financial/
- src/services/normalization/
- src/services/validation/
- src/services/anomalies/
- tests/unit/

Create docs/CALCULATION_RULES.md.

Run the full test suite and fix failures.

Update PROJECT_PROGRESS.md and STOP.

## Phase 08 — Company story and event timeline

(Signature feature)

**What Claude does:** Turns the raw filings into an engaging chronological narrative.

This is where we differentiate ourselves from other submissions.

> Interactive content unavailable: AsyncImageGroup

# PHASE 08 — COMPANY STORY AND TIMELINE

Implement the company's complete chronological story using actual filing data.

Build an editorial timeline containing relevant events such as:

- Company incorporation.
- Initial financial performance.
- Revenue growth.
- Loss-making periods.
- Share allotments.
- Director appointments.
- Director departures.
- Loan registration.
- Loan repayment.
- Revised financial statements.
- Reporting gaps.
- Major financial changes.

Every event must be grounded in an actual source filing.

Create short, natural, human-readable explanations.

Avoid financial jargon wherever possible.

For every important event, show:
- What happened.
- When it happened.
- Why it matters.
- Relevant financial context.
- Source filing reference.

Group related events into meaningful chapters.

Use visual distinction for:
- Business milestones.
- Financial developments.
- Corporate changes.
- Data-quality concerns.

The narrative must distinguish facts from interpretations.

Do not claim that revenue growth was caused by a particular event unless the dataset supports that conclusion.

Create an engaging opening company narrative and a concise closing assessment.

Implement expandable timeline entries with smooth, accessible interactions.

Ensure mobile visitors can navigate the complete timeline comfortably.

Add tests for narrative generation and event ordering.

Update PROJECT_PROGRESS.md and STOP.

## Phase 09 — Interactive financial intelligence

(Data visualization)

**What Claude does:** Builds the interactive charts and financial comparisons.

We want visitors to understand the financial situation visually without studying a spreadsheet.

> Interactive content unavailable: AsyncImageGroup

# PHASE 09 — INTERACTIVE FINANCIAL INTELLIGENCE

Implement the financial visualization experience using Recharts.

Build meaningful visualizations for:

1. Revenue history.
2. Profit and loss history.
3. Revenue growth.
4. Profit margin.
5. Important financial turning points.

Design charts with:
- Clear axes.
- Readable currency formatting.
- Meaningful legends.
- Responsive sizing.
- Accessible tooltips.
- Distinctive positive and negative values.
- Clearly identified missing periods.
- Annotations for unusual financial events.

Allow users to explore individual financial years.

Where appropriate, provide a simple way to compare two years.

Ensure revised filings use the approved financial selection rules.

Charts must reflect the same calculation service used by the summary cards.

Do not:
- Connect missing data with misleading continuous lines.
- Convert missing values into zero.
- Hide negative profits.
- Display misleading percentages.
- Use visual effects that exaggerate financial differences.

Use chart annotations to explain important changes in plain language.

Test chart rendering with real, empty and incomplete datasets.

Update PROJECT_PROGRESS.md and STOP.

## Phase 10 — Data quality, anomaly intelligence and source traceability

(Trust and transparency)

**What Claude does:** Creates the feature that makes the project especially relevant to FileSure's business.

Every insight should have a source and an explanation.

> Interactive content unavailable: AsyncImageGroup

# PHASE 10 — DATA QUALITY AND SOURCE TRACEABILITY

Implement the complete data-quality and anomaly exploration experience.

Detect and present all verified dataset issues.

For each issue display:

- A short human-readable title.
- What was found.
- The affected filing or financial year.
- Why it matters.
- How the application handled it.
- Whether the issue is confirmed or requires verification.
- Source filing ID.

Implement a source explorer that allows users to inspect the original filing records.

Include:
- Filing type.
- Filing ID.
- Filing date.
- Financial year.
- Original monetary unit.
- Normalized monetary value where applicable.
- Filing status and revision information.

Make important financial figures traceable to their source.

Use expandable explanations, not overwhelming technical tables.

Provide filtering by issue type and severity where useful.

Do not label suspicious data as fraud.

Do not imply that missing records prove non-compliance.

Do not make legal or accounting conclusions unsupported by the dataset.

Ensure that the source explorer preserves original source information.

Create tests confirming every displayed anomaly maps to an actual filing.

Update PROJECT_PROGRESS.md and STOP.

## Phase 11 — Full functional integration

(Application integration)

**What Claude does:** Connects all the separately developed sections into one coherent, working application.

# PHASE 11 — FULL FUNCTIONAL INTEGRATION

Integrate the entire application.

Connect:
- Raw JSON.
- Validation layer.
- Normalization services.
- Financial calculation engine.
- Narrative generator.
- Anomaly detector.
- Timeline.
- Financial charts.
- Summary metrics.
- Source explorer.

Requirements:

1. No hardcoded financial results.
2. No placeholder financial figures.
3. No disconnected components.
4. No fake interactions.
5. No duplicated business logic.
6. No inconsistent calculations across sections.

Implement working interactions:
- Timeline expansion.
- Financial year selection.
- Chart tooltips.
- Source filing inspection.
- Anomaly filtering.
- Section navigation.
- Back-to-top behaviour where appropriate.

Add graceful error handling.

Ensure all sections respond to the same underlying selected data and calculations.

Add meaningful empty and unavailable states.

Test the complete user journey from loading the application to inspecting an anomaly.

Verify that the application works without an external AI service, database or paid API.

Update PROJECT_PROGRESS.md and STOP.

## Phase 12 — Responsive engineering and accessibility

(Mobile and accessibility)

**What Claude does:** Makes the complete product work naturally on different devices and for different users.

> Interactive content unavailable: AsyncImageGroup

# PHASE 12 — RESPONSIVENESS AND ACCESSIBILITY

Audit and optimize the entire application for:

- Large desktop.
- Standard laptop.
- Tablet.
- Mobile.
- Narrow mobile screens.

Requirements:

1. No unintended horizontal scrolling.
2. Readable typography at every breakpoint.
3. Properly stacked financial cards.
4. Responsive chart dimensions.
5. Accessible chart alternatives or summaries.
6. Mobile-friendly timeline interactions.
7. Usable source explorer.
8. Appropriate touch targets.
9. Keyboard navigation.
10. Visible focus indicators.
11. Semantic HTML.
12. Correct heading hierarchy.
13. Sufficient text contrast.
14. Screen-reader-friendly controls.
15. Reduced-motion support.

Test the application at representative viewport sizes, including 320px, 375px, 768px, 1024px and 1440px widths.

Fix actual problems rather than merely adding responsive CSS.

Check the interface using keyboard-only navigation.

Use automated accessibility checks and manually review critical journeys.

Create docs/RESPONSIVE_AND_ACCESSIBILITY.md.

Update PROJECT_PROGRESS.md and STOP.

## Phase 13 — Full usability testing and QA

(Critical evaluation phase)

**What Claude does:** Tests the application as if it were being evaluated by real business owners and professional users.

I want this phase to be thorough, not just "the website loads successfully."

# PHASE 13 — FULL USABILITY TESTING AND QA

Conduct comprehensive testing of the completed application.

Use Vitest and Playwright.

Test these user scenarios:

1. A first-time business owner opens the page and tries to understand the company's financial position.
2. A user wants to know whether revenue is growing.
3. A user wants to identify the year when the company made a loss.
4. A user wants to explore important company events.
5. A CA wants to inspect a revised financial statement.
6. A lawyer wants to verify an unusual filing.
7. A user wants to understand why a financial year is missing.
8. A mobile visitor explores the complete story.
9. A user opens an original filing reference.
10. A visitor encounters unavailable or invalid data.

Test data edge cases:
- Empty dataset.
- Missing company name.
- Missing revenue.
- Missing profit.
- Zero revenue.
- Negative profit.
- Duplicate filing IDs.
- Multiple revisions.
- Unsupported units.
- Invalid dates.
- Long filing histories.
- Missing financial years.
- Invalid JSON.
- Very large monetary values.

Measure:
- Task completion.
- Navigation clarity.
- Information comprehension.
- Interaction discoverability.
- Mobile usability.
- Accessibility.
- Error recovery.

Run automated browser tests.

Perform manual visual review.

Check that no chart, metric or narrative contradicts the financial calculation engine.

If practical, conduct short usability sessions with independent people and record their observations. Never fabricate participant results.

Create:
- docs/TEST_PLAN.md
- docs/TEST_RESULTS.md
- docs/USABILITY_FINDINGS.md

Fix all critical and high-priority issues.

Do not claim complete usability validation unless the tests have actually been performed.

Update PROJECT_PROGRESS.md and STOP.

## Phase 14 — Visual polish, performance and deployment

(Production readiness)

**What Claude does:** Makes the website production-ready, removes inconsistencies and deploys it.

# PHASE 14 — FINAL POLISH AND DEPLOYMENT

Perform a complete production-readiness review.

VISUAL REVIEW:
- Compare the application with the actual FileSure brand.
- Review typography and spacing.
- Review chart colours and readability.
- Review alignment and content density.
- Remove unnecessary decorative elements.
- Fix inconsistent component styling.
- Review mobile and desktop screenshots.
- Verify the entire page feels like one cohesive product.

FUNCTIONAL REVIEW:
- Test all buttons and links.
- Test every interactive control.
- Verify all calculations.
- Verify all source references.
- Test error and empty states.
- Check browser console errors.

PERFORMANCE:
- Optimize unnecessary React re-renders.
- Lazy-load non-critical components where useful.
- Avoid unnecessary dependencies.
- Optimize assets and fonts.
- Check initial page loading.
- Check chart rendering.
- Avoid layout shifts.

SEO AND PRODUCTION:
- Add appropriate page title.
- Add meta description.
- Add favicon and appropriate branding assets where permitted.
- Add social preview metadata where practical.
- Ensure the site is publicly accessible without authentication.
- Ensure no secrets or environment variables are exposed.

DEPLOYMENT:
- Prepare the production build.
- Run the production build locally.
- Deploy to Vercel or another suitable free host.
- Verify the deployed URL in a fresh browser session.
- Test the deployed application on desktop and mobile.
- Verify all assets and data load correctly.

Create docs/DEPLOYMENT.md.

Never report deployment success until the public page has actually been opened and verified.

Update PROJECT_PROGRESS.md and STOP.

## Phase 15 — Documentation, AI conversation exports and final submission

(Final delivery)

**What Claude does:** Prepares everything FileSure requires, including your GitHub repository, technical documentation and video demonstration plan.

# PHASE 15 — FINAL SUBMISSION PREPARATION

Prepare the complete project for FileSure submission.

GITHUB:
- Verify all source files are included.
- Verify the public repository is accessible.
- Remove temporary files.
- Ensure there are no secrets.
- Add a detailed README.
- Include installation and local development instructions.
- Include architecture and data-processing explanations.
- Include test commands and results.
- Include the deployed website URL.

AI CONVERSATIONS:
- Ensure every AI conversation used for this project is exported in full.
- Preserve the original conversation content.
- Do not rewrite or summarize AI conversations.
- Save the original Markdown exports inside ai-chats/.
- Verify the exports include my complete prompts and AI responses.
- Include Claude Code history and other relevant AI tool histories.
- Add share links where available.
- Do not invent or reconstruct missing conversations.

VIDEO:
Prepare a demonstration outline for a maximum 10-minute recording.

The recording must include my screen, face and voice.

Include:
1. Project introduction.
2. Live website walkthrough.
3. Company financial story.
4. One design decision I am proud of.
5. Technical architecture walkthrough.
6. Data normalization and anomaly handling.
7. At least one real AI mistake and how I identified and corrected it.
8. Testing and responsive experience.

FINAL VERIFICATION:

Create a submission checklist covering:
- Public live website.
- Public GitHub repository.
- Complete AI chat exports.
- AI share links.
- Demonstration video.
- README.
- Successful production build.
- Verified public accessibility.

Create docs/FINAL_SUBMISSION.md.

Do not fabricate AI conversations, testing results or project achievements.

Report the exact final URLs and any outstanding submission tasks.

Update PROJECT_PROGRESS.md and STOP for final approval.

---

# 5. Mandatory phase-completion report

This is particularly important because you want Claude to explain what it has built after every phase.

The master prompt already instructs Claude to stop. Additionally, give it this reporting format and require it at the end of every phase:

# PHASE COMPLETION REPORT

After completing each phase, give me a clear report using this structure:

### 1. What was accomplished?
Explain what was actually implemented.

### 2. How was it implemented?
Explain the approach, technologies, logic and design decisions in understandable language.

### 3. Files changed
List all created, modified or deleted files and explain their purpose.

### 4. What can I see now?
Explain the visible changes or newly working functionality.

### 5. Testing performed
List commands executed, tests run and their actual results.

### 6. Problems discovered
Explain any bugs, limitations, failed approaches or unexpected findings.

### 7. How were they resolved?
Describe the actual fixes and why they were necessary.

### 8. Remaining issues
List anything that is incomplete or requires a decision.

### 9. Next phase
Explain what the next phase will accomplish and how it depends on the current phase.

### 10. Approval
Clearly state whether this phase is ready for my approval.

Do not automatically start the next phase. Wait for my explicit approval.

# 6. How I want you to execute these 15 phases

Please follow this exact workflow:

1. **Start Claude Code**
  Open your new FileSure project folder and start Claude Code.
2. **Paste the master instruction**
  Let Claude understand the overall product, expectations and restrictions.
3. **Give Phase 01**
  Let it inspect the actual FileSure website, requirements and tools.
4. **Review its output**
  Ask questions and correct assumptions before approving.
5. **Give the next phase**
  Continue one phase at a time, checking the implementation and tests.
6. **Keep the project history**
  Preserve every AI conversation and update the project progress document.

**Do not paste all 15 prompts together.** That would encourage Claude to rush through the work, skip verification and make design decisions without your approval.

# 7. My additional recommendations to make this submission exceptional

There are five features I particularly want us to prioritize.

\[Web image: Introducing Generative Data Apps | Learn | Hex Technologies. Link removed.\] · **1. A powerful opening company narrative**

Instead of starting with four financial cards, start with a short, meaningful summary of the company's journey, supported by its latest financial figures.

---

\[Web image: From Boring to Brilliant: Transforming Complex Data into Aesthetic Slides | Presentation Intelligence. Link removed.\] · **2. Storytelling directly inside charts**

Highlight the unusual revenue decline, loss-making year and recovery directly on the graph. Explain what happened when a visitor selects a point.

---

\[Web image: Building With AI: From Better Prompts to Working Apps. Link removed.\] · **3. Click-to-verify financial figures**

Clicking an important financial number should reveal the original filing and how the number was calculated.

---

\[Web image: Timeline - Awwwards. Link removed.\] · **4. A unified company timeline**

Combine financial changes, director changes, share allotments and loan events into one chronological experience.

---

\[Web image: Introducing Steep AI. Link removed.\] · **5. A plain-language closing assessment**

End with what the records tell us, what needs verification and what the available information cannot establish.

One more thing: the website should not pretend to be an AI analyst. The storytelling can be generated through deterministic rules and verified calculations. That is more trustworthy for financial information.

# 8. Our final quality standard

Before we consider the project complete, I want us to be able to answer yes to these questions:

- Does it look like an actual FileSure product?
- Can someone understand the company's financial story in one minute?
- Are all financial figures calculated from the original dataset?
- Have all meaningful data anomalies been identified?
- Can a visitor trace important figures to their source?
- Does every interaction work?
- Does the mobile experience feel intentionally designed?
- Have we tested empty, invalid and long inputs?
- Can you explain every important component and calculation?
- Can you make a live change to the application during the next interview?

**The biggest differentiator will be the combination of excellent design, accurate financial reasoning and genuine usability. Not the number of animations or the complexity of the technology.**

My recommendation is to begin with Phase 01 today, get the brand and dataset analysis right, and spend the most design attention on Phases 04–06 and the most engineering attention on Phases 07–13.

That is how we make this feel like a real FileSure product rather than another take-home assignment.

> Interactive content unavailable: MemoryCite

* * *

**You:**

**Phase 8, the company story and timeline, is built.** I've stopped here for your approval.



**What changed**

- **Story opening:** three short paragraphs covering the start, where the company is now, and what complicates the picture.
- **Timeline:** 17 entries in three chapters: "Starting out", "Growth, then a loss" and "A missing year, then higher figures".
- **Each entry:** opens to show why it matters, any related context and its source filings.
- **Four kinds of entry:** milestones, money, people and ownership, and "Check this", each marked with words and styling as well as colour.
- **Summing up:** keeps what the filings show separate from our reading of them, and says the filings don't explain why revenue or profit changed.
- **Data source:** the page now takes its figures from the calculation engine, and the hand-typed data file is gone.

The main code is in narrative/, Timeline.tsx and Closing.tsx. I also updated PROJECT_PROGRESS.md and two other docs.



**Checks run**

| Check                                                   | Result     |
| ------------------------------------------------------- | ---------- |
| Typecheck and lint                                      | Clean      |
| Unit tests                                              | 107 passed |
| Build                                                   | Succeeded  |
| Browser checks in Edge (story and design preview pages) | All passed |
| Dataset audit verifier                                  | 74/74      |

The first test run had two failures: one faulty test and one real grammar bug ("one directors"), both fixed. From the screenshots I also reworded an awkward first-year sentence and stopped year labels like "2020-21" splitting across lines.



Not tested: Firefox, Safari, real phones, a screen reader, Lighthouse and printing.



**Choices to check, since you may be asked about them**

- A year's results sit at 31 March of that year, even if filed much later. Other events sit at their filing date.
- The two loan entries show as "Check this" rather than as ordinary company changes, because the repayment is dated before the registration.
- Chapters break after the first profit and at the first missing year.

**Still open**

- I haven't read the project brief, which needs the link emailed to you. Please paste it in so I can check the work against it.
- The job posting mentions a 72-hour window, so check when yours ends.
- Nothing is deployed yet.

I'm ready for Phase 9 when you send it. Phase 3 also never arrived, so send that too if it was meant to.

* * *

**ChatGPT:**

Phase 8 looks like a strong implementation based on this report. The important decisions are sensible: separating filing dates from financial year-end dates, flagging the loan chronology issue, and distinguishing what the filings establish from what we can only interpret.

**My recommendation: approve Phase 8, with two conditions:**

1. Keep the two loan entries clearly labelled as chronology checks, not confirmed wrongdoing.
2. Before Phase 9, make Claude verify that the story and timeline are fully traceable to the original filings and that no narrative claims are hardcoded or unsupported.

There is one process issue: **Phase 3 (technical architecture) was skipped.** Don't rebuild anything unnecessarily. Have Claude perform it now as a retrospective architecture audit, documenting whether the existing implementation follows a sound structure and identifying any issues that should be fixed before continuing.

### First: backfill Phase 3

Paste this into Claude Code:

## Phase 3 — Technical Architecture Audit (Retrospective)

Before proceeding to Phase 9, we need to complete the missing Phase 3.

Important: Phases 4–8 have already been implemented. Do NOT restart the project, replace the existing architecture, or rewrite working code simply to match an earlier plan.

### Your task

Inspect the current repository and document the architecture that actually exists.

Evaluate:

1. Project structure and separation of concerns.
2. React, TypeScript and component architecture.
3. Data flow from the original JSON filings to the calculation engine and UI.
4. Financial normalization and calculation boundaries.
5. Narrative and timeline data dependencies.
6. Type safety and validation.
7. Error handling and missing-data behaviour.
8. Testing strategy and coverage.
9. Responsive design and accessibility architecture.
10. Build, deployment and environment configuration.

### Required deliverables

Create or update:

- `docs/TECHNICAL_ARCHITECTURE.md`
- `docs/DATA_FLOW.md`

Update `PROJECT_PROGRESS.md` to record that Phase 3 was completed retrospectively after Phase 8.

### Important rules

- Describe the architecture that actually exists, not an imagined ideal architecture.
- Identify architectural gaps and explain their impact.
- Distinguish critical issues from optional improvements.
- Do not make unnecessary refactors.
- If something is already implemented correctly, preserve it.
- If a structural issue could compromise Phase 9 or later phases, fix it only after explaining the proposed change.

Run typecheck, lint, unit tests and build after any changes. Report actual results, not assumptions.

### Completion report

Tell me:
- What architecture currently exists.
- How data flows through the application.
- What is working well.
- What architectural risks remain.
- What files you created or changed.
- What checks you actually ran and their results.
- Whether Phase 9 can safely proceed.

**STOP after this audit and wait for approval.**

### Then: Phase 9 — Financial charts

Once the architecture audit is complete and approved, give Claude this prompt:

## Phase 9 — Financial Charts and Visual Storytelling

Implement the financial charts for Tarangini Packaging Private Limited.

The objective is not merely to display graphs. The charts should help a first-time reader understand the company's financial journey accurately, including growth, decline, profitability and missing financial periods.

### 1. Inspect before implementing

Review:
- The original filings JSON.
- The existing calculation engine.
- Financial normalization rules.
- The company story and timeline from Phase 8.
- The approved design system and UX architecture.
- The current application screenshots.

Reuse the existing calculation engine. Do not introduce a second calculation system or hardcode financial figures.

### 2. Financial visualizations

Implement the most useful visualizations:

**Revenue history**
- Show annual revenue across available financial years.
- Format values consistently in the appropriate units.
- Make missing financial years visibly distinct from zero revenue.
- Do not connect chart lines across missing periods in a misleading way.

**Profit and loss history**
- Show profit and loss clearly.
- Support negative values.
- Make losses visually distinguishable without relying on colour alone.

**Profitability**
- Show profit margin where the required values are available.
- Handle zero or missing revenue safely.
- Never calculate or display misleading percentages.

**Year-over-year changes**
- Show revenue and profit changes only when comparable periods exist.
- Explain the calculation basis.
- Avoid presenting misleading growth percentages when the comparison is invalid.

### 3. Chart interactions

Where useful, implement:
- Tooltips with exact values and financial years.
- Clickable data points.
- Clear year labels.
- Accessible chart summaries.
- Useful annotations for significant changes.
- A way to inspect the underlying source filing.

Every displayed figure must be traceable to the relevant source record.

### 4. Important dataset considerations

Pay particular attention to:

- The missing FY 2020–21.
- The revised FY 2021–22 accounts.
- The significant difference between FY 2022–23 and FY 2023–24.
- The subsequent FY 2024–25 figures.
- The mixed original reporting units.

Do not assume a large change is an error. Show what the data establishes and distinguish it from questions that require verification.

### 5. Design requirements

- Follow the approved FileSure-inspired design system.
- Maintain a clear visual hierarchy.
- Keep charts readable on desktop and mobile.
- Avoid generic dashboard styling.
- Avoid unnecessary gradients, decorative chart elements and excessive animation.
- Use consistent typography, spacing, labels and number formatting.
- Make missing and revised data understandable without overwhelming the reader.

### 6. Testing

Add tests for:
- Missing financial years.
- Zero revenue.
- Negative profit.
- Large financial values.
- Mixed reporting units.
- Revised financial statements.
- Invalid or unavailable values.
- Year-over-year calculations.
- Chart data continuity across missing periods.

Run typecheck, lint, unit tests and build. Inspect the actual charts in the browser at desktop and mobile widths.

### 7. Completion report

Report:
- Charts implemented.
- How each chart gets its data.
- How missing and revised periods are represented.
- How figures link back to source filings.
- Files created or modified.
- Tests run and actual results.
- Screenshots or browser observations.
- Known limitations.

Update `PROJECT_PROGRESS.md`.

**STOP after Phase 9 and wait for my approval. Do not start Phase 10.**

### One more thing: the project brief and deadline

Claude says it hasn't read the brief. Give it the official assignment link:

`https://careers.filesure.in/project`

Ask it to compare the current work against every requirement and identify anything still missing. The 72-hour deadline cannot be calculated from the information in this status report alone; check the timestamp of the original assignment email. Your stated project deadline is **26 December 2026, 11:59 PM IST**.

**Recommended order:** Phase 3 retrospective audit → your approval → Phase 9 charts → your approval → Phase 10 data quality and source traceability.

Don't let Claude rush into deployment yet. The charts, data integrity, responsive QA and final submission requirements still need to be completed.

* * *

**You:**

Written for: you, reviewing Phase 9.



**Phase 9 is built and all checks pass.** I've stopped here; Phase 10 isn't started.



**Charts and where their data comes from**



All figures come from the existing calculation engine; none are typed into the page.

| View                        | What it shows                                               | Source                                                                    |
| --------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| Revenue                     | Bars for each year                                          | Yearly accounts, converted to rupees and plotted in crore                 |
| Profit or loss              | Bars above and below zero; losses are hollow as well as red | Same accounts                                                             |
| Profit margin               | A new line chart                                            | The engine's margin, left blank when revenue is missing, zero or negative |
| Change from the year before | A table, since several years can't be compared              | The engine's growth result, or the reason there isn't one                 |

Each chart has a one-sentence summary and shows the chosen year's value, so a tap on a phone gets an immediate answer.



**Missing, revised and doubtful years**

- **2020-21:** an empty "n/a" slot, and the margin line breaks there.
- **2021-22:** marked "R", with links to both the revised and first filings.
- **2023-24:** shown as filed and marked "?". A note sets it beside 2022-23 and 2024-25 and says the data can't show whether business changed or the figure is wrong.
- **Change table:** no percentage is given into or out of 2023-24, or across the missing year.
- **Mixed units:** the year panel and bar chart tooltips show the number as filed, such as "8.91 lakhs".

**Tracing a figure:** clicking or choosing a year shows exact rupees, the filed number and its source filing. Desktop tooltips name the filing, and the change table links to each one.



**Checks run**

| Check                                 | Result                                                           |
| ------------------------------------- | ---------------------------------------------------------------- |
| Typecheck and lint                    | Clean                                                            |
| Unit tests                            | 120 passed, including your listed cases                          |
| Build                                 | Succeeded; chart code is about 129 kB gzipped, loaded separately |
| Browser checks in Edge, 360 to 1920px | All passed (story and preview pages)                             |
| Dataset audit verifier                | 74/74                                                            |

Browser checks caught an axis label cut off on the design preview page, which I fixed by sizing the axis from the data.



**What I saw:** the charts read cleanly at 390 and 1280px, with the gap and markers visible. Screenshots are in `[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\p9` (`money-1280.png`, `money-390.png`, `tooltip.png`), taken just before the axis fix.



**Files:** the main new ones are charts.ts, MarginLine.tsx, Changes.tsx and charts.test.ts. I also changed the existing chart, year panel and money section, and updated PROJECT_PROGRESS.md and the two architecture documents.



**Known limitations**

- Small early years and 2023-24 are barely visible as bars; the markers, panel and tables carry their values.
- Phones have no tooltips, and the year panel sits below all three charts.
- The margin line runs through 2023-24, marked "?", because margin compares two figures from the same filing.
- Not tested in Firefox, Safari, on real devices, with a screen reader or in print.

**From the audit:** I fixed the margin problem (R3) because it was part of this phase. The other data-handling risks (R1, R2, R4) are still open, and the folder still isn't a git repository. I'd suggest dealing with those before Phase 10.

* * *

**ChatGPT:**

**Phase 9 is approved.** The implementation sounds thoughtful, particularly the missing-year handling, revised-filing comparison, and decision not to calculate misleading growth percentages.

I would keep the margin line through 2023–24, provided the question marker and accompanying explanation make it unmistakable that the figures are filed values whose reliability needs verification. A chart should communicate uncertainty, not silently turn it into certainty.

### My review

| Area | Assessment |
| --- | --- |
| Revenue and profit charts | Good |
| Missing FY 2020–21 | Correct approach |
| Revised FY 2021–22 | Good traceability |
| FY 2023–24 anomaly | Sensibly presented with uncertainty |
| Growth comparisons | Good decision to suppress invalid comparisons |
| Source traceability | Strong |
| Mobile experience | Acceptable for now; improve during responsive QA |
| Testing | Good initial coverage, but cross-browser and accessibility testing remain |

The small bars are a known visualization limitation, not necessarily a reason to redesign the charts. The year panel and source-linked values provide another way to understand them.

### Before Phase 10: resolve the architecture and repository risks

I agree with Claude's recommendation not to move directly into Phase 10. However, we need to know exactly what R1, R2 and R4 mean before approving changes. Don't let Claude guess.

Send this prompt:

## Pre-Phase 10 — Resolve Outstanding Architecture Risks

Phase 9 is approved.

Before starting Phase 10, address the outstanding architecture and project-management risks identified during the retrospective architecture audit.

### 1. Investigate R1, R2 and R4

Open the existing architecture documents and identify the exact descriptions of R1, R2 and R4.

For each risk, report:

- What the issue is.
- Which files or components are affected.
- Why it matters for data accuracy, reliability or future development.
- Whether it can cause incorrect figures or misleading company information.
- The smallest safe correction.
- How you will test the correction.

Do not assume what these risks mean. Use the documented audit findings.

### 2. Prioritize fixes

Classify each issue as:

- Critical: must fix before Phase 10.
- High: should fix before Phase 10.
- Medium: can be addressed in a later phase.
- Low: optional improvement.

Fix critical and high risks before continuing.

Avoid unnecessary refactoring. Preserve the approved Phase 8 and Phase 9 implementations.

### 3. Git repository setup

The project folder is not currently a Git repository.

Inspect the existing folder and its `.gitignore` first.

If no repository exists:

- Initialize Git in the existing project folder.
- Check that build output, dependencies, environment files, secrets and temporary files are excluded.
- Verify that the original filings JSON and all necessary project source files are included.
- Do not delete or overwrite existing files.
- Do not create a public repository or push anything without my approval.

Show me the resulting Git status and explain which files are tracked and ignored.

### 4. Regression testing

After the changes, run:

- Typecheck.
- Lint.
- All unit tests.
- Production build.
- Dataset audit verifier.
- Browser checks for the affected functionality.

Confirm that the Phase 8 timeline and Phase 9 charts still work.

### 5. Completion report

Update `PROJECT_PROGRESS.md` and the relevant architecture documents.

Report:
1. Exact descriptions of R1, R2 and R4.
2. Which risks were fixed and how.
3. Which risks remain and why.
4. Git repository status.
5. Files changed.
6. Actual test results.
7. Whether the project is ready for Phase 10.

**STOP after this work. Do not start Phase 10 until I review and approve the report.**

### What comes after this?

Once those risks are resolved, Phase 10 will focus on **data quality, anomaly detection and source traceability**—making every questionable filing understandable, showing how duplicates and revisions are handled, and ensuring users can verify the original evidence.

One important reminder: don't sacrifice the working charts or timeline just to make the code look cleaner. At this stage, preserving data accuracy and a reliable user experience matters more than unnecessary architectural changes.

* * *

**You:**

Written for: you, reviewing the work before Phase 10.



**R1, R2 and R4 are fixed, and the project is ready for Phase 10.** None of them affected the page with the real data file. Git is set up with files staged but not committed.

## The three risks

All were rated **High**: none was Critical, because the current data never triggered them.



**R1.** Documented as: "`filings.ts` reads raw records without validation."

- **Impact:** an unreadable date or empty record could crash the filings list and likely blank the page. No wrong figures.
- **Files:** `filings.ts`, `Filings.tsx`, `SourceRef.tsx`, `main.tsx`, `index.html`.
- **Fix:** damaged records are still listed, with dates shown as filed. A drawing error now shows a message, and a loading error leaves a plain message with a link to the data.
- **Tested:** unit tests, plus temporary damaged builds opened in Edge.

**R2.** Documented as: "`SourceRef` always says repeated IDs have 'the same figures'."

- **Impact:** yes, misleading. It could call two different records identical.
- **Files:** `SourceRef.tsx`, `filings.ts`.
- **Fix:** the wording now follows the duplicate check.
- **Tested:** identical, different and unreadable repeats, and the visible panel in Edge.

**R4.** Documented as: "Narrative assumes loan amounts exist; smaller notes are keyed by title."

- **Impact:** yes. It printed "₹NaN" and claimed two loans had "the same amount" when both amounts were unknown.
- **Files:** `anomalies/events.ts`, `narrative/events.ts`, `Checks.tsx`, `Closing.tsx`.
- **Fix:** a missing amount is described as not stated, unknowns no longer count as a match, and list entries have unique keys.
- **Tested:** unit tests for missing amounts and dates.

**One more crash found:** a loan registration with an unreadable date stopped the whole story from building. It's fixed, and a new test damages every field of every record to guard against this.

## What remains

- A filing with an unreadable date is left out of the timeline, though it stays in the filings list with a note.
- There are no component tests, README, deployment or pinned Node version, and the design preview page is still in the production build. These are optional or for a later phase.

## Git status

- **State:** branch `main`, 102 files staged, **no commits yet**, no remote, nothing pushed.
- **Tracked:** source, tests, scripts, documents, public images, configuration and `data/raw/filings.json`.
- **Ignored:** `node_modules/`, `dist/`, `coverage/` and `tsconfig.tsbuildinfo`; environment, log and temporary files are excluded too.
- **Secrets:** a scan for keys, passwords, your email and local user paths found nothing.
- **Original data:** I added `.gitattributes` so Git can't change its line endings; the staged copy's checksum matches the original.

## Files changed

Besides those listed above: new `PageBoundary.tsx`, `evidence.test.ts`, `robustness.test.ts`, `.gitattributes`; updated `.gitignore`, PROJECT_PROGRESS.md and three documents in docs/.

## Test results

| Check                                                    | Result     |
| -------------------------------------------------------- | ---------- |
| Typecheck and lint                                       | Clean      |
| Unit tests                                               | 130 passed |
| Production build                                         | Succeeded  |
| Dataset audit verifier                                   | 74/74      |
| Story page browser checks (includes timeline and charts) | 68 passed  |
| Design preview browser checks                            | 37 passed  |

I haven't started Phase 10. The project brief is also still unread, so please paste it in when you can.



Do you want me to make the first commit of the 102 staged files on `main`, locally only with no push?

* * *

**ChatGPT:**

**Yes, approve the first local commit.** The fixes address genuine reliability and data-integrity risks, and the reported checks are encouraging.

However, give Claude these final instructions before committing:

Approved: create the first Git commit locally on `main`.

Before committing:

1. Review the complete staged diff (`git diff --cached`).
2. Verify that no secrets, credentials, personal information, temporary files, or unintended generated files are staged.
3. Confirm that `data/raw/filings.json` is unchanged and its checksum still matches the original.
4. Confirm all expected source files, tests, documentation and configuration are included.
5. Check that no unrelated changes are included.

If everything is clean, create the commit with this message:

`Initial implementation: company intelligence story and financial analysis`

After committing:
- Show the commit hash.
- Show `git status`.
- Confirm the working tree is clean.
- Confirm no remote was added and nothing was pushed.

Do not create a remote repository or push anything.

Next, read and review the official assignment brief:
https://careers.filesure.in/project

Compare the current implementation against every assignment requirement. Document completed requirements, missing requirements and outstanding submission obligations.

Update `PROJECT_PROGRESS.md`.

**STOP. Do not begin Phase 10 until I review the commit and assignment-compliance report.**

### My assessment

Three important issues were correctly identified and fixed:

- R1 protects the application against malformed filing records.
- R2 prevents misleading claims about duplicate records.
- R4 prevents fabricated loan amounts and incorrect comparisons.

The additional malformed-date crash fix is also valuable.

One thing I particularly want preserved: **unknown information must remain unknown.** Never turn missing filing values into zero or infer facts simply to make the story look complete.

After the commit and brief review, we can approve Phase 10 with a much stronger foundation.

* * *

**You:**

**The first commit is made, but check its author name before you push it anywhere.** I couldn't review the brief, so the compliance report is provisional.

## Commit

- **Hash:** `e63a4af8eb62fed7dd1b1aad6611cc9456b2fd2a`
- **Message:** your wording, plus a `Co-Authored-By: Claude Sonnet 5.6` line.
- **Status right after committing:** `nothing to commit, working tree clean`
- **Remote:** none added, nothing pushed.

**Author:** this computer's Git settings recorded `kirtee Bhat <[PERSONAL EMAIL REDACTED]>`, which doesn't match the account you're using here. If that isn't you, set the right name and email with `git config user.name` and `git config user.email`, then run `git commit --amend --reset-author --no-edit`. That is simple while nothing has been pushed.



**Pre-commit review**

- A separate reviewer read the whole staged diff, apart from the lockfile and data file, which were checked by scan and checksum.
- It found no secrets, temporary files or unrelated content.
- It found one local machine path in `PROJECT_PROGRESS.md`, which I removed before committing.
- The dataset checksum matches the original.
- The staged files on their own installed, passed 130 tests and 74 audit checks, and built.

## Assignment compliance

The brief still returns **"401: Use the link in your email to get back to your application."** I compared the project with the public job posting and our own requirements instead, in ASSIGNMENT_COMPLIANCE.md.

- **Done:** the core page (story, timeline, charts, data problems, source filings), with data accuracy covered by unit tests.
- **Missing:** a public deployment and a README.
- **Not tested:** a screen reader, Lighthouse, real phones, other browsers, and whether someone new understands it in a minute.
- **From the posting:** you get **72 hours**, and applications close **10 January 2027**. I don't know when your 72 hours started, so please check the email.
- **Before sharing the repository:** some documents quote your instructions to the AI and list private tools. You may want to tidy those, and they are now in the first commit's history.

I updated `PROJECT_PROGRESS.md` and one line in the architecture document. Those edits and the new report are **not committed**. Phase 10 isn't started.



Please paste the brief's text or save the page into the project folder so I can redo the comparison properly; do you also want me to commit these three document changes locally?

* * *

**ChatGPT:**

Yes, **approve committing the three document changes locally**, but with a review first. Do not push anything yet.

There are two things I want handled before Phase 10.

### 1. Verify Git author identity

The commit author is recorded as `kirtee Bhat`, but Claude has flagged that the email may not match the account you intend to use.

Check the identity you want displayed on GitHub. If the existing author details are incorrect, amend the commit before creating a remote:

```bash
git config user.name "Kirtee Bhat"
git config user.email "YOUR_CORRECT_GITHUB_EMAIL"
git commit --amend --reset-author --no-edit
```

Use the email associated with your GitHub account, or its GitHub-provided private noreply email if you prefer privacy.

### 2. Commit the three document changes

Send Claude this:

Approved to commit the three outstanding document changes locally.

Before committing:

1. Review the complete diff of all three files.
2. Check ASSIGNMENT_COMPLIANCE.md, PROJECT_PROGRESS.md and the architecture document for personal information, private tool details, unnecessary internal AI instructions, local machine paths or sensitive information.
3. Preserve technical documentation that is genuinely useful to reviewers.
4. Do not remove important project decisions or evidence of the development process.
5. Verify the Git author identity has been checked. Do not amend the first commit unless I have confirmed the correct author details.

If everything is appropriate, create a separate commit:

`docs: update project progress and assignment compliance`

Then report:
- New commit hash.
- Current Git author.
- Git status.
- Whether the working tree is clean.
- Confirmation that no remote was added and nothing was pushed.

Do not begin Phase 10 or deploy the application yet.

### 3. About the assignment brief

We already have the main requirements from the assignment context:

- A complete company story based on the supplied filings JSON.
- Year-by-year financial trends and corporate events.
- Identification and explanation of data problems.
- Responsive desktop and mobile experience.
- Public live deployment.
- Public GitHub repository.
- Full, unedited AI conversations as share links and Markdown exports in `ai-chats/`.
- A video of no more than 10 minutes showing your screen, face and voice, including the product, design decisions, code and an AI error you caught and corrected.

The public brief endpoint returning 401 does not mean the assignment is inaccessible through your original email. **Please paste the original assignment email or its brief text here** so we can check for any additional requirements.

### My decision

(Phase 8 and 9 approved)   (Architecture risks resolved)

(Phase 10 not yet approved)

First finish the documentation commit and verify the author identity. Then we'll review the actual assignment requirements and proceed to Phase 10.

One deadline reminder: your stated project deadline is **26 December 2026, 11:59 PM IST**. The separate 72-hour window still needs to be verified from the original email.

* * *

**You:**

PS [PROJECT FOLDER]> git config user.name "Kirtee Bhat"
>> git config user.email "[PERSONAL EMAIL REDACTED]" 
>> git commit --amend --reset-author --no-edit
[main 96b17fc] Initial implementation: company intelligence story and financial analysis
 102 files changed, 11286 insertions(+)
 create mode 100644 .gitattributes
 create mode 100644 .gitignore
 create mode 100644 PROJECT_PROGRESS.md
 create mode 100644 data/raw/filings.json
 create mode 100644 design-system.html
 create mode 100644 docs/ACCEPTANCE_CRITERIA.md
 create mode 100644 docs/CALCULATION_RULES.md
 create mode 100644 docs/DATASET_AUDIT.md
 create mode 100644 docs/DATA_DICTIONARY.md
 create mode 100644 docs/DATA_FLOW.md
 create mode 100644 docs/DATA_ISSUES.md
 create mode 100644 docs/DESIGN_SYSTEM.md
 create mode 100644 docs/INTERACTION_SPECIFICATION.md
 create mode 100644 docs/PRODUCT_REQUIREMENTS.md
 create mode 100644 docs/REFERENCE_ANALYSIS.md
 create mode 100644 docs/TECHNICAL_ARCHITECTURE.md
 create mode 100644 docs/USER_JOURNEYS.md
 create mode 100644 docs/UX_ARCHITECTURE.md
 create mode 100644 eslint.config.js
 create mode 100644 index.html
 create mode 100644 package-lock.json
 create mode 100644 package.json
 create mode 100644 public/favicon.png
 create mode 100644 public/filesure-logo.png
 create mode 100644 scripts/audit/generate.mjs
 create mode 100644 scripts/audit/verify.py
 create mode 100644 scripts/qa/check-preview.mjs
 create mode 100644 scripts/qa/check-story.mjs
 create mode 100644 src/App.tsx
 create mode 100644 src/components/chart/MarginLine.tsx
 create mode 100644 src/components/chart/YearBars.tsx
 create mode 100644 src/components/chart/chartTheme.ts
 create mode 100644 src/components/story/Changes.tsx
 create mode 100644 src/components/story/ChartBoundary.tsx
 create mode 100644 src/components/story/Charts.tsx
 create mode 100644 src/components/story/Checks.tsx
 create mode 100644 src/components/story/Closing.tsx
 create mode 100644 src/components/story/FiguresTable.tsx
 create mode 100644 src/components/story/Filings.tsx
 create mode 100644 src/components/story/Footer.tsx
 create mode 100644 src/components/story/Header.tsx
 create mode 100644 src/components/story/Method.tsx
 create mode 100644 src/components/story/Money.tsx
 create mode 100644 src/components/story/Opening.tsx
 create mode 100644 src/components/story/RecordMap.tsx
 create mode 100644 src/components/story/Section.tsx
 create mode 100644 src/components/story/Timeline.tsx
 create mode 100644 src/components/story/YearPanel.tsx
 create mode 100644 src/components/story/YearPicker.tsx
 create mode 100644 src/components/ui/Badge.tsx
 create mode 100644 src/components/ui/Button.tsx
 create mode 100644 src/components/ui/Card.tsx
 create mode 100644 src/components/ui/Fields.tsx
 create mode 100644 src/components/ui/Figure.tsx
 create mode 100644 src/components/ui/KeepYears.tsx
 create mode 100644 src/components/ui/PageBoundary.tsx
 create mode 100644 src/components/ui/RawFields.tsx
 create mode 100644 src/components/ui/SourceRef.tsx
 create mode 100644 src/data/dataset.ts
 create mode 100644 src/data/filings.ts
 create mode 100644 src/data/models.ts
 create mode 100644 src/data/story.ts
 create mode 100644 src/lib/cx.ts
 create mode 100644 src/lib/format.ts
 create mode 100644 src/main.tsx
 create mode 100644 src/preview/DesignSystem.tsx
 create mode 100644 src/preview/main.tsx
 create mode 100644 src/services/anomalies/events.ts
 create mode 100644 src/services/anomalies/scale.ts
 create mode 100644 src/services/financial/duplicates.ts
 create mode 100644 src/services/financial/metrics.ts
 create mode 100644 src/services/financial/statements.ts
 create mode 100644 src/services/financial/summary.ts
 create mode 100644 src/services/financial/years.ts
 create mode 100644 src/services/narrative/chapters.ts
 create mode 100644 src/services/narrative/charts.ts
 create mode 100644 src/services/narrative/events.ts
 create mode 100644 src/services/narrative/issues.ts
 create mode 100644 src/services/narrative/story.ts
 create mode 100644 src/services/narrative/types.ts
 create mode 100644 src/services/narrative/words.ts
 create mode 100644 src/services/narrative/years.ts
 create mode 100644 src/services/normalization/dates.ts
 create mode 100644 src/services/normalization/money.ts
 create mode 100644 src/services/normalization/normalize.ts
 create mode 100644 src/services/validation/validate.ts
 create mode 100644 src/styles/app.css
 create mode 100644 src/styles/tokens.css
 create mode 100644 tests/unit/builders.ts
 create mode 100644 tests/unit/charts.test.ts
 create mode 100644 tests/unit/evidence.test.ts
 create mode 100644 tests/unit/fixtures/expected.json
 create mode 100644 tests/unit/fixtures/expected.py
 create mode 100644 tests/unit/format.test.ts
 create mode 100644 tests/unit/narrative.test.ts
 create mode 100644 tests/unit/parsing.test.ts
 create mode 100644 tests/unit/robustness.test.ts
 create mode 100644 tests/unit/rules.test.ts
 create mode 100644 tests/unit/summary.test.ts
 create mode 100644 tests/unit/tokens.test.ts
 create mode 100644 tsconfig.json
 create mode 100644 vite.config.ts

* * *

**ChatGPT:**

Perfect. The first commit has now been amended successfully.

(Author updated)

- **New commit:** `96b17fc`
- **Author name configured:** `Kirtee Bhat`
- **Email configured:** `[PERSONAL EMAIL REDACTED]`
- **Commit message:** `Initial implementation: company intelligence story and financial analysis`
- **Files included:** 102

The old commit hash `e63a4af` has been replaced locally by `96b17fc`.

### Next, verify the repository

Run these commands in PowerShell:

```powershell
git log -1 --format=fuller
git status
git remote -v
git config user.name
git config user.email
```

You should see the correct author, a clean working tree (unless the three documentation changes are still pending), and no remote.

### Important: don't push yet

Before making the repository public, we still need to:

1. Review the three uncommitted documentation changes.
2. Remove unnecessary private instructions and personal information from public-facing documentation.
3. Complete Phase 10 onwards.
4. Prepare the README and deployment.
5. Preserve the required AI conversation exports.

**Send me the output of those five commands**, along with Claude's report on the three pending document changes. Then we'll decide the next step.

* * *

**You:**

[PROJECT FOLDER]> git log -1 --format=fuller
>> git status
>> git remote -v
>> git config user.name
>> git config user.email
commit 96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291 (HEAD -> main)
Author:     Kirtee Bhat <[PERSONAL EMAIL REDACTED]>
AuthorDate: Fri Dec 25 17:16:00 2026 +0530
Commit:     Kirtee Bhat <[PERSONAL EMAIL REDACTED]>
:

* * *

**ChatGPT:**

The commit author and committer are now correct.  (Verified)

- **Commit:** `96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291`
- **Author:** Kirtee Bhat
- **Committer:** Kirtee Bhat
- **Email:** `[PERSONAL EMAIL REDACTED]`
- **Branch:** `main`

Your terminal output appears truncated after the commit details, so I can't yet confirm the working-tree status or remote configuration.

Please run these separately:

```powershell
git status
git remote -v
```

Also ask Claude to finish reviewing the three pending documentation changes and report their status.

**Don't push or create a public repository yet.** Once those checks are clear, we'll proceed with Phase 10.

* * *

**You:**

[PROJECT FOLDER]> git status
>> git remote -v
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   PROJECT_PROGRESS.md
        modified:   docs/TECHNICAL_ARCHITECTURE.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        docs/ASSIGNMENT_COMPLIANCE.md

no changes added to commit (use "git add" and/or "git commit -a")
PS [PROJECT FOLDER]>

* * *

**ChatGPT:**

Good. This confirms:

- **First commit:** successfully amended with your correct identity.
- **Pending changes:** 2 modified files and 1 new file.
- **Remote:** No remote is configured (no output from `git remote -v`).
- **Push:** Nothing has been pushed.

(Git identity verified)

### Next step

Ask Claude to review and commit these three documentation files:

Review the three pending documentation changes:

- `PROJECT_PROGRESS.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `docs/ASSIGNMENT_COMPLIANCE.md`

Check for:
1. Personal information, private tool details and unnecessary internal AI instructions.
2. Local machine paths or environment-specific details.
3. Accurate technical documentation and assignment requirements.
4. Consistency with the current implementation and completed phases.

Keep useful technical explanations and development decisions. Do not remove important evidence or fabricate assignment requirements.

If all three files are clean, stage only these files and create a local commit:

`docs: update project progress and assignment compliance`

Do not amend the initial commit again.

After committing, report the commit hash, Git status, author identity and remote status.

Do not push, deploy or start Phase 10.

Once Claude returns its report, share it here. Then we'll approve Phase 10.

**One priority:** We should preserve your complete AI development conversations from the beginning. They are a mandatory submission requirement, not something to reconstruct at the last minute.

* * *

**You:**

**Committed locally as `630d3fe`.** The working tree is clean.

| Item       | State                                                                                                    |
| ---------- | -------------------------------------------------------------------------------------------------------- |
| Commit     | `630d3fef160c8058ceb44c491c944897464aa9bf`                                                               |
| Message    | `docs: update project progress and assignment compliance`, plus the same `Co-Authored-By` line as before |
| Files      | The three documents only                                                                                 |
| Git status | `nothing to commit, working tree clean`                                                                  |
| Author     | `Kirtee Bhat <[PERSONAL EMAIL REDACTED]>`                                                                 |
| Remote     | None; nothing pushed or deployed                                                                         |

The first commit is now `96b17fc`, because you amended it to fix the author name; its files didn't change. I updated both places that cited the old hash and didn't amend it again.



**What I corrected before committing**

- **AI instructions and private tools:** removed from `PROJECT_PROGRESS.md`. Project principles, decisions, phase history and test evidence are kept.
- **Old notes:** history entries that read as current, such as removed files or unfixed risks, now say what happened later. The design and architecture decisions no longer say "not yet approved".
- **Technical details:** fixed the chart component count, what components import from the calculation code, branch coverage (96%) and page script size (about 96 kB, plus 129 kB for charts).
- **Requirement M4:** the compliance report now says "Partly". The calculations separate confirmed problems from possible ones, but the page never labels anything "Confirmed".

No local paths or personal details remain in the three files, and no assignment requirement was added.



**Still to deal with before sharing the repository**

- `PRODUCT_REQUIREMENTS.md`, outside this review, still quotes working instructions and lists private tools.
- The first commit's history holds the old `PROJECT_PROGRESS.md`. Removing it would mean rewriting history, which is simple while nothing has been pushed, but only if you ask.

Phase 10 isn't started. The most useful next step is pasting in the brief, so the compliance check can be done against the real requirements.

* * *

**ChatGPT:**

Excellent. The documentation commit is approved.

(Documentation commit verified)

Your local Git history now contains:

| Commit | Purpose |
| --- | --- |
| `96b17fc` | Initial implementation |
| `630d3fe` | Documentation and compliance updates |

The working tree is clean, your Git identity is correct, and nothing has been pushed or deployed.

### Three things to address before making the repository public

**1. Clean `PRODUCT_REQUIREMENTS.md`**

Ask Claude to remove internal working prompts and private tool references while preserving genuine product requirements, design decisions and acceptance criteria.

**2. Review the Git history**

Because the first commit contains an older version of `PROJECT_PROGRESS.md`, inspect the entire history for information that shouldn't be public.

Since nothing has been pushed, history can still be cleaned relatively easily. However, don't rewrite it until Claude identifies exactly what needs removal and proposes a safe method. Preserve the genuine development history and required AI-chat evidence.

**3. Verify the actual assignment brief**

This is our biggest outstanding requirement. Please paste the original FileSure assignment email or the complete brief text here. The public project page isn't sufficient to verify all private application requirements.

### What I recommend now

Don't start Phase 10 just yet. First, send Claude this short instruction:

The documentation commit `630d3fe` is approved.

Before Phase 10, perform a public-repository privacy audit.

1. Review every tracked file, especially `docs/PRODUCT_REQUIREMENTS.md`.
2. Identify internal AI instructions, private tool references, personal information and unnecessary local development details.
3. Review the complete Git history, including the initial commit, for the same issues.
4. Produce a report listing exact files, locations and recommended corrections.
5. Explain whether history rewriting is necessary and the safest way to do it.

Do not delete required AI-chat evidence, rewrite Git history, amend commits or push anything without my approval.

STOP after the report.

**My priority:** protect the quality of the project while keeping the development process transparent. We should not lose the evidence of how you built it, especially because FileSure explicitly requires AI conversation records. Once the brief is verified and the repository audit is complete, we can move into Phase 10.