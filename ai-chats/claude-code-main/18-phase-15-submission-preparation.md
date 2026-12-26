# Claude Code main conversation: phase 15 submission preparation

> **Public copy with privacy redactions.** Personal details were replaced by labels in square brackets, such as `[PERSONAL_EMAIL_REDACTED]`. The rest of the message text was not rewritten. See [INDEX.md](../INDEX.md) for what was changed. The complete original is kept privately.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this public copy.
>
> Part 18 of 19, in the original order.

---

### 2740. User

*2026-12-26 21:29:03 IST · saved record 7457*

<!-- copy line=7457 part=0 field="text" bytes=3620 fenced=1 -->
```text


<pasted_content id="99dc">
We are beginning PHASE 15: FINAL DOCUMENTATION, ASSIGNMENT COMPLIANCE AND SUBMISSION PREPARATION for the FileSure take-home assignment.

PROJECT STATUS:
- Public GitHub: https://github.com/kirteebhat/filesure-company-story
- Live website: https://filesure-company-story-silk.vercel.app/
- Vercel deployment: Ready
- Main branch: main
- Final local/public commit before deployment: ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c
- Six commits in public Git history.
- Phase 14 privacy cleanup completed.
- Do not rewrite Git history or make unnecessary application changes.

IMPORTANT WORKING RULES:
- Work in small, verifiable steps.
- Do not assume a requirement is satisfied without evidence.
- Do not invent assignment requirements, test results, AI conversations, share links or video completion.
- Preserve all original AI conversations completely and unedited.
- Never fabricate or reconstruct missing AI chat history.
- Do not expose secrets, personal information or private backup contents.
- Do not change financial calculations, source data, anomaly classifications or application design unless a verified assignment requirement requires it.
- Do not push or deploy further changes without my approval.
- Do not submit anything on my behalf.

STEP 1 — RETRIEVE AND READ THE ORIGINAL ASSIGNMENT BRIEF

Find the original FileSure take-home assignment brief. Check:
- Existing project documentation and assignment compliance files.
- Files available in the project.
- Any locally available copy of the assignment instructions.
- Existing source references or links to the original brief.

The known public project page is https://careers.filesure.in/project, but it previously required authentication. Do not treat a failed access attempt as having read the brief.

If the original brief is unavailable, STOP and report that I must provide the original brief. Do not infer missing requirements from existing project documentation.

STEP 2 — CREATE A REQUIREMENT-BY-REQUIREMENT MATRIX

Once the actual brief is available, compare every requirement against:
- The live website.
- The GitHub repository.
- Existing application functionality.
- Existing documentation.
- Required AI conversation share links and Markdown exports.
- Required demo video.
- Any stated technical, visual, accessibility or submission constraints.

For each requirement report:
- Exact requirement or faithful concise description.
- Status: PASS / PARTIAL / FAIL / NOT VERIFIED.
- Evidence: exact file, route, test, screenshot or live URL.
- Remaining action, if any.

STEP 3 — AUDIT CURRENT SUBMISSION DOCUMENTATION

Inspect:
- README.md
- PROJECT_PROGRESS.md
- docs/ASSIGNMENT_COMPLIANCE.md
- docs/FINAL_QA_CHECKLIST.md
- DEPLOYMENT.md
- docs/SECURITY_AND_PRIVACY_AUDIT.md
- docs/PERFORMANCE_REPORT.md

Identify outdated or contradictory statements, especially:
- Deployment status.
- Public repository status.
- Commit information.
- Outstanding QA limitations.
- Assignment requirements that have not been verified.

Do not change files yet. First report the findings.

STEP 4 — REPORT

Return:
1. Whether the original brief was successfully retrieved and read.
2. The requirement compliance matrix, if the brief was available.
3. Current documentation inconsistencies.
4. Missing deliverables.
5. Outstanding verification tasks.
6. A proposed sequence for the remaining Phase 15 work.

Do not start AI chat exports or video preparation in this step. Do not commit, push, deploy or modify files.

Stop and wait for my review and approval before proceeding to Phase 15 Step 2.
</pasted_content id="99dc">

```

---

### 2741. Claude

*2026-12-26 21:29:09 IST · saved record 7467 · model claude-opus-5-6*

<!-- noreasoning line=7467 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2742. Claude

*2026-12-26 21:29:10 IST · saved record 7468 · model claude-opus-5-6*

<!-- copy line=7468 part=0 field="text" bytes=261 fenced=0 -->
I'll start with the brief: a fresh request to the official page, a search of the project and its history, and a filename search of your usual folders. In parallel I'll do read-only checks of the live site, because the documents' deployment claims need evidence.

---

### 2743. Claude

*2026-12-26 21:29:12 IST · saved record 7469 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0907]`

`command`:

<!-- copy line=7469 part=0 field="input:command" bytes=715 fenced=1 -->
```bash
for u in https://careers.filesure.in/project https://careers.filesure.in/jobs/ai-builder-internship; do echo "== $u"; curl -sL --max-time 30 -o "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/page.html" -w '%{http_code} %{content_type} %{size_download} final=%{url_effective}\n' "$u"; python -I -c "
import re,html,sys
t=open(r'[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/page.html',encoding='utf-8',errors='replace').read()
t=re.sub(r'(?s)<(script|style).*?</\1>',' ',t); t=html.unescape(re.sub(r'<[^>]+>','\n',t)); sys.stdout.reconfigure(encoding='utf-8'); print(re.sub(r'\s*\n\s*','\n',t).strip()[:7000])"; done
```

<!-- copy line=7469 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "description": "Request the official brief page and the public job posting"
}
```

---

### 2744. Claude

*2026-12-26 21:29:16 IST · saved record 7470 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0908]`

`command`:

<!-- copy line=7470 part=0 field="input:command" bytes=864 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && echo "== project files naming the brief"; git ls-files | grep -iE 'brief|assignment|instruction|task|take-?home'; ls -a; echo "== ever in history"; git log --all --name-only --format= | sort -u | grep -iE 'brief|assignment|instruction|take-?home'; echo "== your folders, by filename only"; for d in Downloads Desktop Documents OneDrive Pictures Videos; do timeout 40 find "[LOCAL_USER_PATH_REDACTED]/$d" -maxdepth 5 \( -name node_modules -o -name .git \) -prune -o -type f \( -iname '*filesure*' -o -iname '*tarangini*' -o -iname '*take*home*' -o -iname '*assignment*' -o -iname '*internship*' -o -iname '*ai*builder*' -o -iname '*filings*' \) -printf '%TY-%Tm-%Td %s %p\n' 2>/dev/null; done | head -40; echo "== references in docs"; grep -rnE 'careers\.filesure|job posting|brief' --include=*.md . --exclude-dir=node_modules | cut -c1-220
```

<!-- copy line=7470 part=0 field="input-rest" bytes=96 fenced=1 -->
```json
{
 "description": "Search the project, its history and common folders for a copy of the brief"
}
```

---

### 2745. Claude

*2026-12-26 21:29:21 IST · saved record 7471 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0909]`

`command`:

<!-- copy line=7471 part=0 field="input:command" bytes=1379 fenced=1 -->
```bash
L=https://filesure-company-story-silk.vercel.app; cd "[PROJECT_FOLDER]"; S="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; date; echo "== headers"; curl -sI $L/ | tr -d '\r' | grep -iE '^HTTP|content-type|x-content|referrer|x-frame|x-robots|x-vercel|strict-transport|content-security'; echo "== paths"; for p in / /robots.txt /favicon.png /filesure-logo.png /design-system.html /no-such-page; do echo "$(curl -s -o /dev/null -w '%{http_code} %{content_type}' $L$p) $p"; done; curl -s $L/robots.txt; echo "== page"; curl -s $L/ -o "$S/live.html"; grep -oE '<title>[^<]*|<meta name="robots"[^>]*>|assets/[A-Za-z0-9_.-]+' "$S/live.html" | sort -u; echo "== same bytes as local build?"; ls dist/assets | grep -E 'js|css'; for f in $(cd dist && find . -type f ! -name '*.woff*' | sed 's|^\./||'); do a=$(curl -s "$L/$f" | sha256sum | cut -c1-12); b=$(sha256sum < "dist/$f" | cut -c1-12); [ $a = $b ] && echo "same $f" || echo "DIFF $f $a $b"; done; curl -s $L/ | grep -ciE 'gmail|kirtee|AppData'; echo "== github"; git ls-remote origin; git status -sb; git rev-list --count --all; curl -s https://api.github.com/repos/kirteebhat/filesure-company-story | grep -E '"(homepage|description|visibility)"'; curl -s https://api.github.com/repos/kirteebhat/filesure-company-story/deployments | grep -E '"(sha|environment|created_at)"' | head
```

<!-- copy line=7471 part=0 field="input-rest" bytes=104 fenced=1 -->
```json
{
 "description": "Check the live site's headers, paths and files against the local build (read-only)"
}
```

---

### 2746. Claude

*2026-12-26 21:29:23 IST · saved record 7472 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0910]`

`command`:

<!-- copy line=7472 part=0 field="input:command" bytes=492 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && grep -nHiE 'deploy|publish|public|push|commit|remote|vercel|not yet|not tested|not met|missing|outstanding|awaiting|on hold|not started|unknown|README|phone|narrator|screen reader|lighthouse|node ' README.md PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md docs/FINAL_QA_CHECKLIST.md docs/DEPLOYMENT.md docs/SECURITY_AND_PRIVACY_AUDIT.md docs/PERFORMANCE_REPORT.md docs/ACCEPTANCE_CRITERIA.md docs/TECHNICAL_ARCHITECTURE.md docs/PRODUCT_REQUIREMENTS.md | cut -c1-330
```

<!-- copy line=7472 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "description": "List every status statement in the submission documents"
}
```

---

### 2747. Tool result

*2026-12-26 21:29:26 IST · saved record 7474*

Tool: **Bash** · call `[TOOL_CALL_0907]`

<!-- copy line=7474 part=0.0 field="result" bytes=2995 fenced=1 -->
```text
== https://careers.filesure.in/project
401 text/html; charset=UTF-8 5531 final=https://careers.filesure.in/project
Open your link again | FileSure
Skip to content
Careers
About FileSure
filesure.in
Open your link again
Use the link in your email to get back to your application.
Get a new link
Instant access to business intelligence
Careers
Open positions
Why FileSure
Write to us
FileSure
filesure.in
About
Meet our team
Legal
Hiring privacy
Terms
© 2026
FileSure India Private Limited.
All rights reserved.
CIN: U62013MH2023PTC411571
== https://careers.filesure.in/jobs/ai-builder-internship
200 text/html; charset=UTF-8 11735 final=https://careers.filesure.in/jobs/ai-builder-internship
AI Builder Internship | FileSure Careers
Skip to content
Careers
About FileSure
filesure.in
Apply
now
Careers
›
Open positions
›
AI Builder Internship
AI Builder Internship
Actively hiring
AI Builder Internship
FileSure · Engineering
Remote (India)
Start date
Immediately
Duration
3 to 6 months
Stipend
₹10,000 a month
Apply by
10 Jan 2027
Posted 5 days ago
Internship
Full time
5 openings
Apply now
About the internship
FileSure turns the official records of Indian companies into clear answers. We’re looking for five engineering students to build it with us, using AI tools every day.
Selected intern’s day-to-day work:
Build features on filesure.in with AI coding tools, from first draft to live
Check your work in the real product, on desktop and phone
Fix problems you find in the product, then and there
Work directly with the founders on what to build next
Skills required
Programming in any language
Using AI coding tools
Clear written English
Problem solving
Who can apply
Only those candidates can apply who:
are available full time, five days a week, for at least 3 months
have a stable internet connection, in India
are engineering students or recent graduates
How selection works
Tell us about you
Your details and ten short questions. About 30 minutes.
Build a project
You get 72 hours and can use any AI tools you like. It takes about 3 hours.
Meet us
If we like your project, you choose a time for a 30-minute video call.
Perks
Certificate
Letter of recommendation
Flexible work hours
Work from home
Number of openings
5
About FileSure
FileSure turns the official filings of Indian companies into clear reports on their people, money and compliance. We cover 3.5M+ companies and LLPs and 8.4M+ directors, updated daily from MCA.
How we work
Apply for this internship
Enter your name and email. We’ll email you a personal link, and you can stop and come back any time.
Full name
Email
Website
Turn on JavaScript to apply: it runs a quick check that you’re a person.
Email me the link
We use your details only for hiring.
Privacy
Instant access to business intelligence
Careers
Open positions
Why FileSure
Write to us
FileSure
filesure.in
About
Meet our team
Legal
Hiring privacy
Terms
© 2026
FileSure India Private Limited.
All rights reserved.
CIN: U62013MH2023PTC411571
```

---

### 2748. Tool result

*2026-12-26 21:29:28 IST · saved record 7476*

Tool: **Bash** · call `[TOOL_CALL_0908]`

<!-- copy line=7476 part=0.0 field="result" bytes=5580 fenced=1 -->
```text
== project files naming the brief
docs/ASSIGNMENT_COMPLIANCE.md
.
..
.git
.gitattributes
.gitignore
PROJECT_PROGRESS.md
README.md
coverage
data
design-system.html
dist
docs
eslint.config.js
index.html
node_modules
package-lock.json
package.json
public
scripts
src
tests
tsconfig.json
tsconfig.tsbuildinfo
vercel.json
vite.config.ts
== ever in history
docs/ASSIGNMENT_COMPLIANCE.md
== your folders, by filename only
2026-05-27 989333 [PERSONAL_FILE_REDACTED]
2025-10-27 12203 [PERSONAL_FILE_REDACTED]
2026-12-25 3164 [LOCAL_USER_PATH_REDACTED]/Downloads/filings.json
2026-10-10 1070081 [PERSONAL_FILE_REDACTED]
2026-09-13 20130 [PERSONAL_FILE_REDACTED]
2026-09-13 17402 [PERSONAL_FILE_REDACTED]
2026-09-13 19170 [PERSONAL_FILE_REDACTED]
2026-09-13 15864 [PERSONAL_FILE_REDACTED]
2026-05-27 426155 [PERSONAL_FILE_REDACTED]
2025-05-05 240302 [PERSONAL_FILE_REDACTED]
2025-05-14 203663 [PERSONAL_FILE_REDACTED]
2025-05-14 290740 [PERSONAL_FILE_REDACTED]
2025-05-14 205903 [PERSONAL_FILE_REDACTED]
2025-05-14 276102 [PERSONAL_FILE_REDACTED]
2025-05-14 342074 [PERSONAL_FILE_REDACTED]
2025-05-14 334134 [PERSONAL_FILE_REDACTED]
2025-05-14 180385 [PERSONAL_FILE_REDACTED]
== references in docs
./docs/ACCEPTANCE_CRITERIA.md:3:Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phas
./docs/ASSIGNMENT_COMPLIANCE.md:5:Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployme
./docs/ASSIGNMENT_COMPLIANCE.md:7:## The brief has not been reviewed
./docs/ASSIGNMENT_COMPLIANCE.md:9:https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attemp
./docs/ASSIGNMENT_COMPLIANCE.md:11:So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what c
./docs/ASSIGNMENT_COMPLIANCE.md:13:## 1. Stated in the public job posting
./docs/ASSIGNMENT_COMPLIANCE.md:26:## 2. Project requirements (our own, not the brief's)
./docs/ASSIGNMENT_COMPLIANCE.md:63:1. Read the brief and redo this comparison.
./docs/ASSIGNMENT_COMPLIANCE.md:67:5. Submit in whatever form the brief asks, and answer the application questions.
./docs/DATASET_AUDIT.md:5:- Source: https://careers.filesure.in/public/data/filings.json
./docs/DESIGN_SYSTEM.md:9:| careers.filesure.in `ds/tokens.css`, `ds/kit.css`, `careers.css` (generated from FileSure's web app styles) | Colours, type steps, spacing, radii, shadows, motion, buttons, chips, header |
./docs/FINAL_QA_CHECKLIST.md:78:- [ ] Network: no request to a host other than the deployment and `careers.filesure.in` (the dataset link is only a link, so it is not loaded).
./docs/PERFORMANCE_REPORT.md:93:- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.
./docs/PRODUCT_REQUIREMENTS.md:3:Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.
./docs/PRODUCT_REQUIREMENTS.md:24:| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
./docs/PRODUCT_REQUIREMENTS.md:27:| Submission format, required features, judging criteria | **Unknown: in the brief** |
./docs/PRODUCT_REQUIREMENTS.md:104:1. What does the brief require? (Please paste or save it.)
./docs/REFERENCE_ANALYSIS.md:9:| careers.filesure.in/project (brief) | HTTP 401, "Open your link again. Use the link in your email" | **Brief not read** |
./docs/REFERENCE_ANALYSIS.md:11:| careers.filesure.in (home, job posting, stylesheets, logo, font) | Open | Primary design evidence |
./docs/REFERENCE_ANALYSIS.md:20:Source: `https://careers.filesure.in/public/ds/tokens.css`. Its header says it is generated from the main web app's styles (`apps/web/src/styles/`), so these are FileSure's own values. It 
./docs/UX_ARCHITECTURE.md:189:4. The brief may require sections not listed here.
./PROJECT_PROGRESS.md:7:- Dataset: https://careers.filesure.in/public/data/filings.json
./PROJECT_PROGRESS.md:8:- Brief: https://careers.filesure.in/project
./PROJECT_PROGRESS.md:11:Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and
./PROJECT_PROGRESS.md:42:| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
./PROJECT_PROGRESS.md:52:| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
./PROJECT_PROGRESS.md:63:- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
./PROJECT_PROGRESS.md:64:- Missing for submission: brief review, deployment, device and screen reader testing
./PROJECT_PROGRESS.md:235:- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
./README.md:69:- Every important statement on the page traces to a filing ID. The data source is <https://careers.filesure.in/public/data/filings.json>.
./README.md:94:- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIAN
```

---

### 2749. Tool result

*2026-12-26 21:30:03 IST · saved record 7483*

Tool: **Bash** · call `[TOOL_CALL_0909]`

<!-- copy line=7483 part=0.0 field="result" bytes=1379 fenced=1 -->
```text
Sat Dec 26 21:29:28 IST 2026
== headers
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Referrer-Policy: strict-origin-when-cross-origin
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-Vercel-Cache: HIT
X-Vercel-Id: [ACCOUNT_IDENTIFIER_REDACTED]
== paths
200 text/html; charset=utf-8 /
200 text/plain; charset=utf-8 /robots.txt
200 image/png /favicon.png
200 image/png /filesure-logo.png
404 text/plain; charset=utf-8 /design-system.html
404 text/plain; charset=utf-8 /no-such-page
User-agent: *
Allow: /
== page
<meta name="robots" content="noindex" />
<title>Tarangini Packaging Private Limited: company story
assets/index-CmAGaYmX.css
assets/index-CsY3RrwV.js
== same bytes as local build?
Charts-C5bdCiWW.js
index-CmAGaYmX.css
index-CsY3RrwV.js
same assets/Charts-C5bdCiWW.js
same assets/index-CmAGaYmX.css
same assets/index-CsY3RrwV.js
same favicon.png
same filesure-logo.png
same index.html
same robots.txt
0
== github
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c	HEAD
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c	refs/heads/main
## main...origin/main
6
  "description": "An interactive company intelligence experience exploring Tarangini Packaging Private Limited's filing history and financial story.",
  "homepage": "https://filesure-company-story-silk.vercel.app",
  "visibility": "public",
```

---

### 2750. Tool result

*2026-12-26 21:30:03 IST · saved record 7484*

Tool: **Bash** · call `[TOOL_CALL_0910]`

<!-- copy line=7484 part=0.0 field="result" bytes=2047 fenced=1 -->
```text
<persisted-output>
Output too large (31.4KB). Full output saved to: [LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\bi1q000y0.txt

Preview (first 2KB):
README.md:3:A public page that turns a company's raw filings into a story a first-time visitor can follow in about a minute: its history, revenue, profit or loss, important events, and the data problems that cannot yet be trusted.
README.md:10:- **Revenue and profit by year.** Three charts (revenue, profit or loss, and margin) share one year selection. Every year shows the figure as filed, the unit, the calculated rupee value and the filing it came from. A year with no accounts is shown as missing, never as zero.
README.md:13:- **Data checks.** Findings are grouped as *confirmed in the records*, *needs verification* and *missing information*. Each finding links to the records behind it.
README.md:54:| `node scripts/qa/check-story.mjs` | Page content, timeline, findings, charts, layout at six widths, accessibility |
README.md:55:| `node scripts/qa/check-figures.mjs` | Every figure, chart height and tooltip against values worked out separately from the raw file |
README.md:56:| `node scripts/qa/check-journeys.mjs` | Whole visitor journeys: links, Back and Forward, new tabs, filters, missing sources |
README.md:57:| `node scripts/qa/check-responsive.mjs` | Widths from 320 to 1920px, landscape, 200% text, long values, tap targets |
README.md:58:| `node scripts/qa/check-accessibility.mjs` | axe, contrast, names, keyboard, chart structure |
README.md:68:- A missing value is never treated as zero. A value that needs checking is shown as filed and labelled; no alternative reading replaces it.
README.md:69:- Every important statement on the page traces to a filing ID. The data source is <https://careers.filesure.in/public/data/filings.json>.
README.md:88:## Deployment
README.md:90:The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
...
</persisted-output>
```

**Full output**, from the separately saved file [bi1q000y0.txt](../assets/tool-outputs/bi1q000y0.txt):

<!-- copy line=7484 part=0.0 field="saved-output:bi1q000y0.txt" bytes=32136 fenced=1 -->
```text
README.md:3:A public page that turns a company's raw filings into a story a first-time visitor can follow in about a minute: its history, revenue, profit or loss, important events, and the data problems that cannot yet be trusted.
README.md:10:- **Revenue and profit by year.** Three charts (revenue, profit or loss, and margin) share one year selection. Every year shows the figure as filed, the unit, the calculated rupee value and the filing it came from. A year with no accounts is shown as missing, never as zero.
README.md:13:- **Data checks.** Findings are grouped as *confirmed in the records*, *needs verification* and *missing information*. Each finding links to the records behind it.
README.md:54:| `node scripts/qa/check-story.mjs` | Page content, timeline, findings, charts, layout at six widths, accessibility |
README.md:55:| `node scripts/qa/check-figures.mjs` | Every figure, chart height and tooltip against values worked out separately from the raw file |
README.md:56:| `node scripts/qa/check-journeys.mjs` | Whole visitor journeys: links, Back and Forward, new tabs, filters, missing sources |
README.md:57:| `node scripts/qa/check-responsive.mjs` | Widths from 320 to 1920px, landscape, 200% text, long values, tap targets |
README.md:58:| `node scripts/qa/check-accessibility.mjs` | axe, contrast, names, keyboard, chart structure |
README.md:68:- A missing value is never treated as zero. A value that needs checking is shown as filed and labelled; no alternative reading replaces it.
README.md:69:- Every important statement on the page traces to a filing ID. The data source is <https://careers.filesure.in/public/data/filings.json>.
README.md:88:## Deployment
README.md:90:The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
README.md:94:- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIANCE.md).
README.md:95:- Tested in Microsoft Edge, with Firefox and WebKit checks run by hand. Not tested on a real phone, with a screen reader, or in Safari.
README.md:96:- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
README.md:114:- [docs/SECURITY_AND_PRIVACY_AUDIT.md](docs/SECURITY_AND_PRIVACY_AUDIT.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
PROJECT_PROGRESS.md:7:- Dataset: https://careers.filesure.in/public/data/filings.json
PROJECT_PROGRESS.md:22:- Missing is never zero.
PROJECT_PROGRESS.md:24:- No growth across missing or incomparable periods without stating the limitation.
PROJECT_PROGRESS.md:36:- A test or deployment is recorded only if it happened.
PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit made |
PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
PROJECT_PROGRESS.md:54:| 11 | Full application integration | Approved; committed |
PROJECT_PROGRESS.md:55:| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
PROJECT_PROGRESS.md:56:| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
PROJECT_PROGRESS.md:57:| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
PROJECT_PROGRESS.md:58:| 15 | Titles not yet provided | Not started; Phase 15 on hold |
PROJECT_PROGRESS.md:63:- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
PROJECT_PROGRESS.md:64:- Missing for submission: brief review, deployment, device and screen reader testing
PROJECT_PROGRESS.md:68:Preparation for deployment. Nothing is deployed, pushed or made public.
PROJECT_PROGRESS.md:71:- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
PROJECT_PROGRESS.md:72:- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
PROJECT_PROGRESS.md:73:- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
PROJECT_PROGRESS.md:75:- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
PROJECT_PROGRESS.md:77:- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
PROJECT_PROGRESS.md:85:- A loss could be split from its minus sign at the end of a line, so it read as a profit: the 2019-20 loss in the figures table, at every phone width
PROJECT_PROGRESS.md:87:- A link to an unknown filing left a wrong or stale message when the list was filtered
PROJECT_PROGRESS.md:89:- With 150 to 200% browser text on a phone, the page scrolled sideways by up to 140px and some text collided
PROJECT_PROGRESS.md:91:- The missing year had no chart tooltip
PROJECT_PROGRESS.md:101:First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md
PROJECT_PROGRESS.md:107:- Screen readers: charts announced as one image each, status spoken when a year is chosen, fuller names for years, filing rows, links and buttons, real headings inside records, named tables
PROJECT_PROGRESS.md:110:- Not done: screen reader, real devices, Firefox, Safari, Lighthouse
PROJECT_PROGRESS.md:122:- Smaller: missing-filing message, "Missing information" in the figures table, note colours in the filing list, two limitation entries in the method, FY label explained
PROJECT_PROGRESS.md:126:- Phones: the missing-data sentence was below the first screen at 320, 360, 375 and 390px wide. It now sits directly under the headline figures there; wider screens are unchanged
PROJECT_PROGRESS.md:136:- Findings in three groups (needs verification, missing, confirmed), each with what was found, why it matters, what the page does, what would settle it and its source records
PROJECT_PROGRESS.md:149:- Git repository on branch main; first commit made (local only, no remote)
PROJECT_PROGRESS.md:174:- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
PROJECT_PROGRESS.md:224:- FileSure's published tokens; #864d94 for actions where #a860b9 fails contrast. Light theme only.
PROJECT_PROGRESS.md:235:- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
PROJECT_PROGRESS.md:237:- Not deployed.
PROJECT_PROGRESS.md:238:- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
PROJECT_PROGRESS.md:241:- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections 8 and 9).
PROJECT_PROGRESS.md:245:Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105,
PROJECT_PROGRESS.md:247:Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: respo
PROJECT_PROGRESS.md:249:Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser che
PROJECT_PROGRESS.md:251:Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below). Real phone check: Not yet done. Windows Narrator check: Not yet done.
PROJECT_PROGRESS.md:253:Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Browser checks passed in Edge: responsive 85, accessibility 45, journeys 132, story 77 (productio
PROJECT_PROGRESS.md:255:Phase 11 pre-commit (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below).
PROJECT_PROGRESS.md:257:Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build)
PROJECT_PROGRESS.md:259:Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: s
PROJECT_PROGRESS.md:261:Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser che
PROJECT_PROGRESS.md:267:Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:273:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen rea
PROJECT_PROGRESS.md:275:Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audi
PROJECT_PROGRESS.md:279:Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Op
docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against the first commit.
docs/ASSIGNMENT_COMPLIANCE.md:5:Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.
docs/ASSIGNMENT_COMPLIANCE.md:11:So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the public [job posting](https://careers.filesure.in/jobs/ai-builder-internship) and this project's 
docs/ASSIGNMENT_COMPLIANCE.md:13:## 1. Stated in the public job posting
docs/ASSIGNMENT_COMPLIANCE.md:18:| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
docs/ASSIGNMENT_COMPLIANCE.md:19:| Apply by 10 January 2027 | Outstanding until submitted |
docs/ASSIGNMENT_COMPLIANCE.md:24:The posting's daily work mentions checking work "on desktop and phone" and clear written English. Both are relevant to how the project may be judged, though not stated as project requirements.
docs/ASSIGNMENT_COMPLIANCE.md:31:| M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
docs/ASSIGNMENT_COMPLIANCE.md:33:| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
docs/ASSIGNMENT_COMPLIANCE.md:41:| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
docs/ASSIGNMENT_COMPLIANCE.md:52:| C1, understood in 60 seconds | **Not tested with a person** |
docs/ASSIGNMENT_COMPLIANCE.md:55:| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
docs/ASSIGNMENT_COMPLIANCE.md:57:| R2, public address | **Missing: not deployed** |
docs/ASSIGNMENT_COMPLIANCE.md:58:| R3, README | **Missing** |
docs/ASSIGNMENT_COMPLIANCE.md:61:## 4. Outstanding before submission
docs/ASSIGNMENT_COMPLIANCE.md:65:3. Deploy to a public address and check it in a private window.
docs/ASSIGNMENT_COMPLIANCE.md:66:4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
docs/ASSIGNMENT_COMPLIANCE.md:68:6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
docs/ASSIGNMENT_COMPLIANCE.md:75:- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
docs/ASSIGNMENT_COMPLIANCE.md:78:- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
docs/FINAL_QA_CHECKLIST.md:1:# Final QA checklist (deployed site)
docs/FINAL_QA_CHECKLIST.md:3:Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.
docs/FINAL_QA_CHECKLIST.md:5:Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
docs/FINAL_QA_CHECKLIST.md:7:Record: the URL, the commit hash, the date, the browser and version, and the result of each line.
docs/FINAL_QA_CHECKLIST.md:11:- [ ] The public address opens without authentication in a private window.
docs/FINAL_QA_CHECKLIST.md:12:- [ ] The address also opens from a second device or network (a phone on mobile data).
docs/FINAL_QA_CHECKLIST.md:15:- [ ] An unknown path shows the host's error page, not a blank page. (Example: `/no-such-page`.)
docs/FINAL_QA_CHECKLIST.md:17:- [ ] `/design-system.html` returns the host's 404 page (the preview is not deployed).
docs/FINAL_QA_CHECKLIST.md:23:- [ ] Recommended headers are present (see [DEPLOYMENT.md](DEPLOYMENT.md)): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` or `frame-ancestors`.
docs/FINAL_QA_CHECKLIST.md:31:- [ ] Year 2020-21 shows as missing: "No accounts for 2020-21", with an empty dashed slot on each chart, never a zero bar.
docs/FINAL_QA_CHECKLIST.md:42:- [ ] "Check before relying on this" lists findings in three groups: confirmed in the records, needs verification, missing information.
docs/FINAL_QA_CHECKLIST.md:46:- [ ] No value reads NaN, undefined, null, Infinity or "₹0" where a figure is missing.
docs/FINAL_QA_CHECKLIST.md:60:- [ ] A link to an unknown filing (`#filing-S9999`) says there is no such filing and lists all records.
docs/FINAL_QA_CHECKLIST.md:70:- [ ] The first screen on a phone shows the headline and the count of things to verify.
docs/FINAL_QA_CHECKLIST.md:71:- [ ] The year picker wraps to two rows on phones; the year panel sits below the charts on phones.
docs/FINAL_QA_CHECKLIST.md:78:- [ ] Network: no request to a host other than the deployment and `careers.filesure.in` (the dataset link is only a link, so it is not loaded).
docs/FINAL_QA_CHECKLIST.md:79:- [ ] The charts' code loads as the chart area comes into view on a phone (network panel).
docs/FINAL_QA_CHECKLIST.md:90:Accessibility claims are limited by what has been tested: no screen reader or real device has been used. Do not record a screen reader result unless it was run.
docs/FINAL_QA_CHECKLIST.md:103:- Deployed commit:
docs/DEPLOYMENT.md:1:# Deployment
docs/DEPLOYMENT.md:3:Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author
docs/DEPLOYMENT.md:5:## What is deployed
docs/DEPLOYMENT.md:15:| Node version | 24, pinned by `engines` in `package.json`. This overrides Vercel's project setting, whose default for new projects is newer than the version tested here |
docs/DEPLOYMENT.md:18:| 404 page | The host's default. No rewrite sends unknown addresses to the page |
docs/DEPLOYMENT.md:27:2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
docs/DEPLOYMENT.md:29:4. Deploy by one of the two routes below.
docs/DEPLOYMENT.md:30:5. Open the public address in a private window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
docs/DEPLOYMENT.md:31:6. Record the address, the commit deployed and the results in `PROJECT_PROGRESS.md`.
docs/DEPLOYMENT.md:35:1. Push the repository to GitHub, public or private.
docs/DEPLOYMENT.md:36:2. In Vercel choose **Add New, Project**, then import the repository. Leave the root directory as it is.
docs/DEPLOYMENT.md:37:3. Check that the settings shown match the table above; they come from `vercel.json`. Add no environment variables.
docs/DEPLOYMENT.md:38:4. Deploy. Later pushes to `main` deploy again, and other branches get preview addresses.
docs/DEPLOYMENT.md:42:1. `npx vercel login`, then `npx vercel` for a preview deployment. This creates a `.vercel` folder, which Git ignores.
docs/DEPLOYMENT.md:43:2. Check the preview, then run `npx vercel --prod`.
docs/DEPLOYMENT.md:45:Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not (Project, Settings, Deployment Protection).
docs/DEPLOYMENT.md:49:`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:
docs/DEPLOYMENT.md:55:There is no Content-Security-Policy. The page uses inline style attributes, so a policy has to be tested against a real deployment first.
docs/DEPLOYMENT.md:63:Each deployment is a full static build. To roll back, promote the previous deployment on the host, or redeploy the previous commit. No data migration is involved.
docs/SECURITY_AND_PRIVACY_AUDIT.md:3:Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.
docs/SECURITY_AND_PRIVACY_AUDIT.md:9:1. **Every commit, every file version.** Searched for secret formats, personal identifiers, email addresses and local machine paths.
docs/SECURITY_AND_PRIVACY_AUDIT.md:10:2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
docs/SECURITY_AND_PRIVACY_AUDIT.md:19:| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
docs/SECURITY_AND_PRIVACY_AUDIT.md:20:| Personal email addresses | **None found**, in file content or commit metadata |
docs/SECURITY_AND_PRIVACY_AUDIT.md:21:| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
docs/SECURITY_AND_PRIVACY_AUDIT.md:36:- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
docs/SECURITY_AND_PRIVACY_AUDIT.md:43:- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
docs/SECURITY_AND_PRIVACY_AUDIT.md:50:- **Where:** every commit, every file version, and the working tree.
docs/SECURITY_AND_PRIVACY_AUDIT.md:57:- **Where:** every commit and the working tree.
docs/SECURITY_AND_PRIVACY_AUDIT.md:64:- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps, secrets or personal data. `coverage/` holds local coverage reports with source excerpts; it is not published.
docs/SECURITY_AND_PRIVACY_AUDIT.md:77:| Source maps | Not published |
docs/SECURITY_AND_PRIVACY_AUDIT.md:78:| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
docs/SECURITY_AND_PRIVACY_AUDIT.md:84:- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
docs/SECURITY_AND_PRIVACY_AUDIT.md:85:- No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.
docs/PERFORMANCE_REPORT.md:3:Phase 14, 26 December 2026. Measured with Lighthouse 13.9.1 in headless Microsoft Edge, on the production build (`npm run build`, served by `vite preview`). Mobile runs use Lighthouse's simulated phone: a 412×823 screen, a slow mobile network and a CPU slowed four times. **These are lab figures, not
docs/PERFORMANCE_REPORT.md:28:| Machine speed index recorded by Lighthouse (mobile runs) | 1203 to 1532 | 1878 to 2145 |
docs/PERFORMANCE_REPORT.md:34:**The mobile performance target of 90 was not met in the first set.** The median rose by one point, and the scores now range 80 to 85 (before: 77 to 86). Script evaluation roughly halved, and about 50 KiB of unused code was removed from the load. The largest paint is now 2.3 seconds in every run, un
docs/PERFORMANCE_REPORT.md:40:The chart library and the three charts were already in a separate file, but that file was requested as soon as the page's Money section drew, which is during the first paint. On a phone the charts are far below the first screen.
docs/PERFORMANCE_REPORT.md:47:- On a phone (412×823) the chart code is not requested at load. It is requested after scrolling into the chart area, and the charts appear about 0.8 seconds later on the local (unthrottled) preview.
docs/PERFORMANCE_REPORT.md:55:- Added `public/robots.txt` with `User-agent: *` and `Allow: /`. Before, the host served the page in place of the file, which Lighthouse reported as invalid. The file allows crawling; the `noindex` meta tag still asks search engines not to list the page (see the decision below).
docs/PERFORMANCE_REPORT.md:59:**CSS `content-visibility: auto` on the sections below the figures** (timeline, checks, filings, method, summing up). Lighthouse performance rose to 93–95 in five mobile runs, and desktop stayed at 100. Accessibility fell to 97 in all five runs: the `target-size` audit flagged two pairs of 44px ta
docs/PERFORMANCE_REPORT.md:82:Lighthouse reports about 50ms of forced reflow, attributed to React's commit step (`completeRootWhenReady` in the React DOM code), not to a single component. I did not isolate which layout read triggers it. It is not fixed.
docs/PERFORMANCE_REPORT.md:86:Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on a normal desktop, and about 110ms and 850ms with the processor slowed four times. No change 
docs/PERFORMANCE_REPORT.md:90:The score of 66 (up from 58) is limited by the `noindex` meta tag: Lighthouse marks the page as blocked from indexing. This is deliberate.
docs/PERFORMANCE_REPORT.md:93:- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.
docs/PERFORMANCE_REPORT.md:99:- Lighthouse 13.9.1 (run with `npx`; not a project dependency), headless Microsoft Edge, `--headless=new`.
docs/PERFORMANCE_REPORT.md:101:- Mobile uses Lighthouse's default simulated throttling. Desktop uses the desktop preset.
docs/PERFORMANCE_REPORT.md:102:- The Lighthouse result files are kept outside the repository.
docs/ACCEPTANCE_CRITERIA.md:3:Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
docs/ACCEPTANCE_CRITERIA.md:20:| D5 | FY2020-21 is `missing`, never 0, and the chart shows a labelled gap |
docs/ACCEPTANCE_CRITERIA.md:25:| D10 | An unknown unit or missing field raises an issue instead of producing a number |
docs/ACCEPTANCE_CRITERIA.md:43:| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
docs/ACCEPTANCE_CRITERIA.md:44:| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
docs/ACCEPTANCE_CRITERIA.md:53:| R2 | The public URL opens in a private window and matches the tested build |
docs/ACCEPTANCE_CRITERIA.md:54:| R3 | README explains data rules, assumptions, known limits and how to run it |
docs/ACCEPTANCE_CRITERIA.md:63:| C1 | Not tested | Nobody has done the timed read |
docs/ACCEPTANCE_CRITERIA.md:64:| C2 | Met for the opening answer | Browser checks at 1280×720 and 390×844; phones also at 320, 360 and 375px wide |
docs/ACCEPTANCE_CRITERIA.md:73:| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the l
docs/ACCEPTANCE_CRITERIA.md:74:| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
docs/ACCEPTANCE_CRITERIA.md:78:| R2 | Not met | Not deployed. Vercel configuration is ready |
docs/ACCEPTANCE_CRITERIA.md:79:| R3 | Met | `README.md`, written in Phase 14 |
docs/TECHNICAL_ARCHITECTURE.md:48:- Local state: filing filter, open rows and the unknown-filing message (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
docs/TECHNICAL_ARCHITECTURE.md:73:## 7. Errors and missing data
docs/TECHNICAL_ARCHITECTURE.md:90:| Browser: page | layout at six widths, axe, touch targets, keyboard, timeline, charts, findings, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
docs/TECHNICAL_ARCHITECTURE.md:91:| Browser: figures | every figure shown for every year, the tables, the tooltips and the height of every bar, against figures worked out separately from the raw file | build, `npm run preview`, then `node scripts/qa/check-figures.mjs` |
docs/TECHNICAL_ARCHITECTURE.md:92:| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, links opened in a new tab or window, missing sources, the first screen at 320, 360, 375 and 390px, the preview page absent from the build | build, `npm run preview`, then `node scripts/qa/c
docs/TECHNICAL_ARCHITECTURE.md:93:| Browser: responsive | every agreed width, zoom sizes, text spacing, 200% text, long values, minus signs kept with their amounts, tap areas, pinned panel | build, `npm run preview`, then `node scripts/qa/check-responsive.mjs` |
docs/TECHNICAL_ARCHITECTURE.md:94:| Browser: accessibility | axe, contrast, structure, unnamed groups, names and states, keyboard, motion, forced colours | build, `npm run preview`, then `node scripts/qa/check-accessibility.mjs` |
docs/TECHNICAL_ARCHITECTURE.md:95:| Browser: design system | the preview page | `npm run dev`, then `node scripts/qa/check-preview.mjs` |
docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of 
docs/TECHNICAL_ARCHITECTURE.md:103:- Below 48rem, the count of items to verify and missing years sits directly under the headline figures, so it is on the first screen. From 48rem it is the third of the opening answers. Only one copy is shown at any width.
docs/TECHNICAL_ARCHITECTURE.md:104:- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
docs/TECHNICAL_ARCHITECTURE.md:112:## 10. Build, deployment, configuration
docs/TECHNICAL_ARCHITECTURE.md:118:- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
docs/TECHNICAL_ARCHITECTURE.md:119:- Developed on Node 24.19; no version is pinned in `package.json`.
docs/TECHNICAL_ARCHITECTURE.md:131:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target of 90. Phase 14: charts load as their area nears the screen, which rou
docs/TECHNICAL_ARCHITECTURE.md:142:| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
docs/TECHNICAL_ARCHITECTURE.md:143:| R5 | Not a git repository | Initialised and committed locally |
docs/TECHNICAL_ARCHITECTURE.md:152:- A deployment.
docs/PRODUCT_REQUIREMENTS.md:7:A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.
docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Project requirement |
docs/PRODUCT_REQUIREMENTS.md:24:| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
docs/PRODUCT_REQUIREMENTS.md:27:| Submission format, required features, judging criteria | **Unknown: in the brief** |
docs/PRODUCT_REQUIREMENTS.md:34:| M2 | Revenue and profit by financial year, in one comparable unit, with 2020-21 shown as missing, never as zero |
docs/PRODUCT_REQUIREMENTS.md:36:| M4 | Data-quality issues visible on the page, grouped as "Confirmed in the records", "Needs verification" and "Missing information" |
docs/PRODUCT_REQUIREMENTS.md:44:| M12 | Works on phone and desktop, by keyboard and screen reader (WCAG 2.2 AA) |
docs/PRODUCT_REQUIREMENTS.md:66:- Do not state that a loan is outstanding or closed, or that a filing was late or missed.
docs/PRODUCT_REQUIREMENTS.md:79:| More scope than a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
docs/PRODUCT_REQUIREMENTS.md:100:4. Test, audit, deploy to a static host.
docs/PRODUCT_REQUIREMENTS.md:107:4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?

```

---

### 2751. Claude

*2026-12-26 21:30:09 IST · saved record 7494 · model claude-opus-5-6*

<!-- noreasoning line=7494 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2752. Claude

*2026-12-26 21:30:09 IST · saved record 7495 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7495 part=0 field="thinking" bytes=251 fenced=1 -->
```text
The brief can't be retrieved: the official page returns 401 and no copy exists in the project, its history, or your folders, so there will be no requirement matrix. I'm completing the read-only documentation audit, which doesn't depend on the brief.


```

---

### 2753. Claude

*2026-12-26 21:30:09 IST · saved record 7496 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0911]`

`file_path`:

<!-- copy line=7496 part=0 field="input:file_path" bytes=117 fenced=1 -->
```text
[LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\bi1q000y0.txt
```

<!-- copy line=7496 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 2754. Tool result

*2026-12-26 21:30:09 IST · saved record 7497*

Tool: **Read** · call `[TOOL_CALL_0911]`

<!-- copy line=7497 part=0.0 field="result" bytes=32808 fenced=1 -->
```text
1	README.md:3:A public page that turns a company's raw filings into a story a first-time visitor can follow in about a minute: its history, revenue, profit or loss, important events, and the data problems that cannot yet be trusted.
2	README.md:10:- **Revenue and profit by year.** Three charts (revenue, profit or loss, and margin) share one year selection. Every year shows the figure as filed, the unit, the calculated rupee value and the filing it came from. A year with no accounts is shown as missing, never as zero.
3	README.md:13:- **Data checks.** Findings are grouped as *confirmed in the records*, *needs verification* and *missing information*. Each finding links to the records behind it.
4	README.md:54:| `node scripts/qa/check-story.mjs` | Page content, timeline, findings, charts, layout at six widths, accessibility |
5	README.md:55:| `node scripts/qa/check-figures.mjs` | Every figure, chart height and tooltip against values worked out separately from the raw file |
6	README.md:56:| `node scripts/qa/check-journeys.mjs` | Whole visitor journeys: links, Back and Forward, new tabs, filters, missing sources |
7	README.md:57:| `node scripts/qa/check-responsive.mjs` | Widths from 320 to 1920px, landscape, 200% text, long values, tap targets |
8	README.md:58:| `node scripts/qa/check-accessibility.mjs` | axe, contrast, names, keyboard, chart structure |
9	README.md:68:- A missing value is never treated as zero. A value that needs checking is shown as filed and labelled; no alternative reading replaces it.
10	README.md:69:- Every important statement on the page traces to a filing ID. The data source is <https://careers.filesure.in/public/data/filings.json>.
11	README.md:88:## Deployment
12	README.md:90:The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
13	README.md:94:- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIANCE.md).
14	README.md:95:- Tested in Microsoft Edge, with Firefox and WebKit checks run by hand. Not tested on a real phone, with a screen reader, or in Safari.
15	README.md:96:- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
16	README.md:114:- [docs/SECURITY_AND_PRIVACY_AUDIT.md](docs/SECURITY_AND_PRIVACY_AUDIT.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
17	PROJECT_PROGRESS.md:7:- Dataset: https://careers.filesure.in/public/data/filings.json
18	PROJECT_PROGRESS.md:22:- Missing is never zero.
19	PROJECT_PROGRESS.md:24:- No growth across missing or incomparable periods without stating the limitation.
20	PROJECT_PROGRESS.md:36:- A test or deployment is recorded only if it happened.
21	PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit made |
22	PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
23	PROJECT_PROGRESS.md:54:| 11 | Full application integration | Approved; committed |
24	PROJECT_PROGRESS.md:55:| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
25	PROJECT_PROGRESS.md:56:| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
26	PROJECT_PROGRESS.md:57:| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
27	PROJECT_PROGRESS.md:58:| 15 | Titles not yet provided | Not started; Phase 15 on hold |
28	PROJECT_PROGRESS.md:63:- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
29	PROJECT_PROGRESS.md:64:- Missing for submission: brief review, deployment, device and screen reader testing
30	PROJECT_PROGRESS.md:68:Preparation for deployment. Nothing is deployed, pushed or made public.
31	PROJECT_PROGRESS.md:71:- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
32	PROJECT_PROGRESS.md:72:- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
33	PROJECT_PROGRESS.md:73:- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
34	PROJECT_PROGRESS.md:75:- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
35	PROJECT_PROGRESS.md:77:- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
36	PROJECT_PROGRESS.md:85:- A loss could be split from its minus sign at the end of a line, so it read as a profit: the 2019-20 loss in the figures table, at every phone width
37	PROJECT_PROGRESS.md:87:- A link to an unknown filing left a wrong or stale message when the list was filtered
38	PROJECT_PROGRESS.md:89:- With 150 to 200% browser text on a phone, the page scrolled sideways by up to 140px and some text collided
39	PROJECT_PROGRESS.md:91:- The missing year had no chart tooltip
40	PROJECT_PROGRESS.md:101:First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md
41	PROJECT_PROGRESS.md:107:- Screen readers: charts announced as one image each, status spoken when a year is chosen, fuller names for years, filing rows, links and buttons, real headings inside records, named tables
42	PROJECT_PROGRESS.md:110:- Not done: screen reader, real devices, Firefox, Safari, Lighthouse
43	PROJECT_PROGRESS.md:122:- Smaller: missing-filing message, "Missing information" in the figures table, note colours in the filing list, two limitation entries in the method, FY label explained
44	PROJECT_PROGRESS.md:126:- Phones: the missing-data sentence was below the first screen at 320, 360, 375 and 390px wide. It now sits directly under the headline figures there; wider screens are unchanged
45	PROJECT_PROGRESS.md:136:- Findings in three groups (needs verification, missing, confirmed), each with what was found, why it matters, what the page does, what would settle it and its source records
46	PROJECT_PROGRESS.md:149:- Git repository on branch main; first commit made (local only, no remote)
47	PROJECT_PROGRESS.md:174:- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
48	PROJECT_PROGRESS.md:224:- FileSure's published tokens; #864d94 for actions where #a860b9 fails contrast. Light theme only.
49	PROJECT_PROGRESS.md:235:- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
50	PROJECT_PROGRESS.md:237:- Not deployed.
51	PROJECT_PROGRESS.md:238:- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
52	PROJECT_PROGRESS.md:241:- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections 8 and 9).
53	PROJECT_PROGRESS.md:245:Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105,
54	PROJECT_PROGRESS.md:247:Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: respo
55	PROJECT_PROGRESS.md:249:Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser che
56	PROJECT_PROGRESS.md:251:Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below). Real phone check: Not yet done. Windows Narrator check: Not yet done.
57	PROJECT_PROGRESS.md:253:Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Browser checks passed in Edge: responsive 85, accessibility 45, journeys 132, story 77 (productio
58	PROJECT_PROGRESS.md:255:Phase 11 pre-commit (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below).
59	PROJECT_PROGRESS.md:257:Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build)
60	PROJECT_PROGRESS.md:259:Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: s
61	PROJECT_PROGRESS.md:261:Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser che
62	PROJECT_PROGRESS.md:267:Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
63	PROJECT_PROGRESS.md:273:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen rea
64	PROJECT_PROGRESS.md:275:Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audi
65	PROJECT_PROGRESS.md:279:Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Op
66	docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against the first commit.
67	docs/ASSIGNMENT_COMPLIANCE.md:5:Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.
68	docs/ASSIGNMENT_COMPLIANCE.md:11:So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the public [job posting](https://careers.filesure.in/jobs/ai-builder-internship) and this project's 
69	docs/ASSIGNMENT_COMPLIANCE.md:13:## 1. Stated in the public job posting
70	docs/ASSIGNMENT_COMPLIANCE.md:18:| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
71	docs/ASSIGNMENT_COMPLIANCE.md:19:| Apply by 10 January 2027 | Outstanding until submitted |
72	docs/ASSIGNMENT_COMPLIANCE.md:24:The posting's daily work mentions checking work "on desktop and phone" and clear written English. Both are relevant to how the project may be judged, though not stated as project requirements.
73	docs/ASSIGNMENT_COMPLIANCE.md:31:| M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
74	docs/ASSIGNMENT_COMPLIANCE.md:33:| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
75	docs/ASSIGNMENT_COMPLIANCE.md:41:| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
76	docs/ASSIGNMENT_COMPLIANCE.md:52:| C1, understood in 60 seconds | **Not tested with a person** |
77	docs/ASSIGNMENT_COMPLIANCE.md:55:| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
78	docs/ASSIGNMENT_COMPLIANCE.md:57:| R2, public address | **Missing: not deployed** |
79	docs/ASSIGNMENT_COMPLIANCE.md:58:| R3, README | **Missing** |
80	docs/ASSIGNMENT_COMPLIANCE.md:61:## 4. Outstanding before submission
81	docs/ASSIGNMENT_COMPLIANCE.md:65:3. Deploy to a public address and check it in a private window.
82	docs/ASSIGNMENT_COMPLIANCE.md:66:4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
83	docs/ASSIGNMENT_COMPLIANCE.md:68:6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
84	docs/ASSIGNMENT_COMPLIANCE.md:75:- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
85	docs/ASSIGNMENT_COMPLIANCE.md:78:- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
86	docs/FINAL_QA_CHECKLIST.md:1:# Final QA checklist (deployed site)
87	docs/FINAL_QA_CHECKLIST.md:3:Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.
88	docs/FINAL_QA_CHECKLIST.md:5:Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
89	docs/FINAL_QA_CHECKLIST.md:7:Record: the URL, the commit hash, the date, the browser and version, and the result of each line.
90	docs/FINAL_QA_CHECKLIST.md:11:- [ ] The public address opens without authentication in a private window.
91	docs/FINAL_QA_CHECKLIST.md:12:- [ ] The address also opens from a second device or network (a phone on mobile data).
92	docs/FINAL_QA_CHECKLIST.md:15:- [ ] An unknown path shows the host's error page, not a blank page. (Example: `/no-such-page`.)
93	docs/FINAL_QA_CHECKLIST.md:17:- [ ] `/design-system.html` returns the host's 404 page (the preview is not deployed).
94	docs/FINAL_QA_CHECKLIST.md:23:- [ ] Recommended headers are present (see [DEPLOYMENT.md](DEPLOYMENT.md)): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` or `frame-ancestors`.
95	docs/FINAL_QA_CHECKLIST.md:31:- [ ] Year 2020-21 shows as missing: "No accounts for 2020-21", with an empty dashed slot on each chart, never a zero bar.
96	docs/FINAL_QA_CHECKLIST.md:42:- [ ] "Check before relying on this" lists findings in three groups: confirmed in the records, needs verification, missing information.
97	docs/FINAL_QA_CHECKLIST.md:46:- [ ] No value reads NaN, undefined, null, Infinity or "₹0" where a figure is missing.
98	docs/FINAL_QA_CHECKLIST.md:60:- [ ] A link to an unknown filing (`#filing-S9999`) says there is no such filing and lists all records.
99	docs/FINAL_QA_CHECKLIST.md:70:- [ ] The first screen on a phone shows the headline and the count of things to verify.
100	docs/FINAL_QA_CHECKLIST.md:71:- [ ] The year picker wraps to two rows on phones; the year panel sits below the charts on phones.
101	docs/FINAL_QA_CHECKLIST.md:78:- [ ] Network: no request to a host other than the deployment and `careers.filesure.in` (the dataset link is only a link, so it is not loaded).
102	docs/FINAL_QA_CHECKLIST.md:79:- [ ] The charts' code loads as the chart area comes into view on a phone (network panel).
103	docs/FINAL_QA_CHECKLIST.md:90:Accessibility claims are limited by what has been tested: no screen reader or real device has been used. Do not record a screen reader result unless it was run.
104	docs/FINAL_QA_CHECKLIST.md:103:- Deployed commit:
105	docs/DEPLOYMENT.md:1:# Deployment
106	docs/DEPLOYMENT.md:3:Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author
107	docs/DEPLOYMENT.md:5:## What is deployed
108	docs/DEPLOYMENT.md:15:| Node version | 24, pinned by `engines` in `package.json`. This overrides Vercel's project setting, whose default for new projects is newer than the version tested here |
109	docs/DEPLOYMENT.md:18:| 404 page | The host's default. No rewrite sends unknown addresses to the page |
110	docs/DEPLOYMENT.md:27:2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
111	docs/DEPLOYMENT.md:29:4. Deploy by one of the two routes below.
112	docs/DEPLOYMENT.md:30:5. Open the public address in a private window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
113	docs/DEPLOYMENT.md:31:6. Record the address, the commit deployed and the results in `PROJECT_PROGRESS.md`.
114	docs/DEPLOYMENT.md:35:1. Push the repository to GitHub, public or private.
115	docs/DEPLOYMENT.md:36:2. In Vercel choose **Add New, Project**, then import the repository. Leave the root directory as it is.
116	docs/DEPLOYMENT.md:37:3. Check that the settings shown match the table above; they come from `vercel.json`. Add no environment variables.
117	docs/DEPLOYMENT.md:38:4. Deploy. Later pushes to `main` deploy again, and other branches get preview addresses.
118	docs/DEPLOYMENT.md:42:1. `npx vercel login`, then `npx vercel` for a preview deployment. This creates a `.vercel` folder, which Git ignores.
119	docs/DEPLOYMENT.md:43:2. Check the preview, then run `npx vercel --prod`.
120	docs/DEPLOYMENT.md:45:Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not (Project, Settings, Deployment Protection).
121	docs/DEPLOYMENT.md:49:`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:
122	docs/DEPLOYMENT.md:55:There is no Content-Security-Policy. The page uses inline style attributes, so a policy has to be tested against a real deployment first.
123	docs/DEPLOYMENT.md:63:Each deployment is a full static build. To roll back, promote the previous deployment on the host, or redeploy the previous commit. No data migration is involved.
124	docs/SECURITY_AND_PRIVACY_AUDIT.md:3:Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.
125	docs/SECURITY_AND_PRIVACY_AUDIT.md:9:1. **Every commit, every file version.** Searched for secret formats, personal identifiers, email addresses and local machine paths.
126	docs/SECURITY_AND_PRIVACY_AUDIT.md:10:2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
127	docs/SECURITY_AND_PRIVACY_AUDIT.md:19:| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
128	docs/SECURITY_AND_PRIVACY_AUDIT.md:20:| Personal email addresses | **None found**, in file content or commit metadata |
129	docs/SECURITY_AND_PRIVACY_AUDIT.md:21:| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
130	docs/SECURITY_AND_PRIVACY_AUDIT.md:36:- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
131	docs/SECURITY_AND_PRIVACY_AUDIT.md:43:- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
132	docs/SECURITY_AND_PRIVACY_AUDIT.md:50:- **Where:** every commit, every file version, and the working tree.
133	docs/SECURITY_AND_PRIVACY_AUDIT.md:57:- **Where:** every commit and the working tree.
134	docs/SECURITY_AND_PRIVACY_AUDIT.md:64:- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps, secrets or personal data. `coverage/` holds local coverage reports with source excerpts; it is not published.
135	docs/SECURITY_AND_PRIVACY_AUDIT.md:77:| Source maps | Not published |
136	docs/SECURITY_AND_PRIVACY_AUDIT.md:78:| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
137	docs/SECURITY_AND_PRIVACY_AUDIT.md:84:- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
138	docs/SECURITY_AND_PRIVACY_AUDIT.md:85:- No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.
139	docs/PERFORMANCE_REPORT.md:3:Phase 14, 26 December 2026. Measured with Lighthouse 13.9.1 in headless Microsoft Edge, on the production build (`npm run build`, served by `vite preview`). Mobile runs use Lighthouse's simulated phone: a 412×823 screen, a slow mobile network and a CPU slowed four times. **These are lab figures, not
140	docs/PERFORMANCE_REPORT.md:28:| Machine speed index recorded by Lighthouse (mobile runs) | 1203 to 1532 | 1878 to 2145 |
141	docs/PERFORMANCE_REPORT.md:34:**The mobile performance target of 90 was not met in the first set.** The median rose by one point, and the scores now range 80 to 85 (before: 77 to 86). Script evaluation roughly halved, and about 50 KiB of unused code was removed from the load. The largest paint is now 2.3 seconds in every run, un
142	docs/PERFORMANCE_REPORT.md:40:The chart library and the three charts were already in a separate file, but that file was requested as soon as the page's Money section drew, which is during the first paint. On a phone the charts are far below the first screen.
143	docs/PERFORMANCE_REPORT.md:47:- On a phone (412×823) the chart code is not requested at load. It is requested after scrolling into the chart area, and the charts appear about 0.8 seconds later on the local (unthrottled) preview.
144	docs/PERFORMANCE_REPORT.md:55:- Added `public/robots.txt` with `User-agent: *` and `Allow: /`. Before, the host served the page in place of the file, which Lighthouse reported as invalid. The file allows crawling; the `noindex` meta tag still asks search engines not to list the page (see the decision below).
145	docs/PERFORMANCE_REPORT.md:59:**CSS `content-visibility: auto` on the sections below the figures** (timeline, checks, filings, method, summing up). Lighthouse performance rose to 93–95 in five mobile runs, and desktop stayed at 100. Accessibility fell to 97 in all five runs: the `target-size` audit flagged two pairs of 44px ta
146	docs/PERFORMANCE_REPORT.md:82:Lighthouse reports about 50ms of forced reflow, attributed to React's commit step (`completeRootWhenReady` in the React DOM code), not to a single component. I did not isolate which layout read triggers it. It is not fixed.
147	docs/PERFORMANCE_REPORT.md:86:Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on a normal desktop, and about 110ms and 850ms with the processor slowed four times. No change 
148	docs/PERFORMANCE_REPORT.md:90:The score of 66 (up from 58) is limited by the `noindex` meta tag: Lighthouse marks the page as blocked from indexing. This is deliberate.
149	docs/PERFORMANCE_REPORT.md:93:- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.
150	docs/PERFORMANCE_REPORT.md:99:- Lighthouse 13.9.1 (run with `npx`; not a project dependency), headless Microsoft Edge, `--headless=new`.
151	docs/PERFORMANCE_REPORT.md:101:- Mobile uses Lighthouse's default simulated throttling. Desktop uses the desktop preset.
152	docs/PERFORMANCE_REPORT.md:102:- The Lighthouse result files are kept outside the repository.
153	docs/ACCEPTANCE_CRITERIA.md:3:Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
154	docs/ACCEPTANCE_CRITERIA.md:20:| D5 | FY2020-21 is `missing`, never 0, and the chart shows a labelled gap |
155	docs/ACCEPTANCE_CRITERIA.md:25:| D10 | An unknown unit or missing field raises an issue instead of producing a number |
156	docs/ACCEPTANCE_CRITERIA.md:43:| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
157	docs/ACCEPTANCE_CRITERIA.md:44:| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
158	docs/ACCEPTANCE_CRITERIA.md:53:| R2 | The public URL opens in a private window and matches the tested build |
159	docs/ACCEPTANCE_CRITERIA.md:54:| R3 | README explains data rules, assumptions, known limits and how to run it |
160	docs/ACCEPTANCE_CRITERIA.md:63:| C1 | Not tested | Nobody has done the timed read |
161	docs/ACCEPTANCE_CRITERIA.md:64:| C2 | Met for the opening answer | Browser checks at 1280×720 and 390×844; phones also at 320, 360 and 375px wide |
162	docs/ACCEPTANCE_CRITERIA.md:73:| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the l
163	docs/ACCEPTANCE_CRITERIA.md:74:| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
164	docs/ACCEPTANCE_CRITERIA.md:78:| R2 | Not met | Not deployed. Vercel configuration is ready |
165	docs/ACCEPTANCE_CRITERIA.md:79:| R3 | Met | `README.md`, written in Phase 14 |
166	docs/TECHNICAL_ARCHITECTURE.md:48:- Local state: filing filter, open rows and the unknown-filing message (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
167	docs/TECHNICAL_ARCHITECTURE.md:73:## 7. Errors and missing data
168	docs/TECHNICAL_ARCHITECTURE.md:90:| Browser: page | layout at six widths, axe, touch targets, keyboard, timeline, charts, findings, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
169	docs/TECHNICAL_ARCHITECTURE.md:91:| Browser: figures | every figure shown for every year, the tables, the tooltips and the height of every bar, against figures worked out separately from the raw file | build, `npm run preview`, then `node scripts/qa/check-figures.mjs` |
170	docs/TECHNICAL_ARCHITECTURE.md:92:| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, links opened in a new tab or window, missing sources, the first screen at 320, 360, 375 and 390px, the preview page absent from the build | build, `npm run preview`, then `node scripts/qa/c
171	docs/TECHNICAL_ARCHITECTURE.md:93:| Browser: responsive | every agreed width, zoom sizes, text spacing, 200% text, long values, minus signs kept with their amounts, tap areas, pinned panel | build, `npm run preview`, then `node scripts/qa/check-responsive.mjs` |
172	docs/TECHNICAL_ARCHITECTURE.md:94:| Browser: accessibility | axe, contrast, structure, unnamed groups, names and states, keyboard, motion, forced colours | build, `npm run preview`, then `node scripts/qa/check-accessibility.mjs` |
173	docs/TECHNICAL_ARCHITECTURE.md:95:| Browser: design system | the preview page | `npm run dev`, then `node scripts/qa/check-preview.mjs` |
174	docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of 
175	docs/TECHNICAL_ARCHITECTURE.md:103:- Below 48rem, the count of items to verify and missing years sits directly under the headline figures, so it is on the first screen. From 48rem it is the third of the opening answers. Only one copy is shown at any width.
176	docs/TECHNICAL_ARCHITECTURE.md:104:- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
177	docs/TECHNICAL_ARCHITECTURE.md:112:## 10. Build, deployment, configuration
178	docs/TECHNICAL_ARCHITECTURE.md:118:- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
179	docs/TECHNICAL_ARCHITECTURE.md:119:- Developed on Node 24.19; no version is pinned in `package.json`.
180	docs/TECHNICAL_ARCHITECTURE.md:131:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target of 90. Phase 14: charts load as their area nears the screen, which rou
181	docs/TECHNICAL_ARCHITECTURE.md:142:| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
182	docs/TECHNICAL_ARCHITECTURE.md:143:| R5 | Not a git repository | Initialised and committed locally |
183	docs/TECHNICAL_ARCHITECTURE.md:152:- A deployment.
184	docs/PRODUCT_REQUIREMENTS.md:7:A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.
185	docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Project requirement |
186	docs/PRODUCT_REQUIREMENTS.md:24:| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
187	docs/PRODUCT_REQUIREMENTS.md:27:| Submission format, required features, judging criteria | **Unknown: in the brief** |
188	docs/PRODUCT_REQUIREMENTS.md:34:| M2 | Revenue and profit by financial year, in one comparable unit, with 2020-21 shown as missing, never as zero |
189	docs/PRODUCT_REQUIREMENTS.md:36:| M4 | Data-quality issues visible on the page, grouped as "Confirmed in the records", "Needs verification" and "Missing information" |
190	docs/PRODUCT_REQUIREMENTS.md:44:| M12 | Works on phone and desktop, by keyboard and screen reader (WCAG 2.2 AA) |
191	docs/PRODUCT_REQUIREMENTS.md:66:- Do not state that a loan is outstanding or closed, or that a filing was late or missed.
192	docs/PRODUCT_REQUIREMENTS.md:79:| More scope than a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
193	docs/PRODUCT_REQUIREMENTS.md:100:4. Test, audit, deploy to a static host.
194	docs/PRODUCT_REQUIREMENTS.md:107:4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
195	
```

---

### 2755. Claude

*2026-12-26 21:30:12 IST · saved record 7498 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0912]`

`command`:

<!-- copy line=7498 part=0 field="input:command" bytes=491 fenced=1 -->
```bash
ls -l --time-style=full-iso [LOCAL_USER_PATH_REDACTED]/Downloads/filings.json | cut -c30-90; cd "[PROJECT_FOLDER]"; sha256sum [LOCAL_USER_PATH_REDACTED]/Downloads/filings.json data/raw/filings.json | cut -c1-20; git log --reverse --format='%h %aI' | head -1; echo "== first screen numbers in docs"; sed -n 55,82p docs/ACCEPTANCE_CRITERIA.md | cut -c1-260; sed -n 28,45p README.md; sed -n 1,12p docs/PERFORMANCE_REPORT.md | cut -c1-240; sed -n 58,100p docs/PERFORMANCE_REPORT.md | cut -c1-260
```

<!-- copy line=7498 part=0 field="input-rest" bytes=94 fenced=1 -->
```json
{
 "description": "Check the earliest project timestamps and read remaining status passages"
}
```

---

### 2756. Claude

*2026-12-26 21:30:17 IST · saved record 7499 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0913]`

`command`:

<!-- copy line=7499 part=0 field="input:command" bytes=1771 fenced=1 -->
```bash
cat > "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/live.mjs" <<'EOF'
import { createRequire } from 'node:module'
const pw = createRequire('file:///[PROJECT_FOLDER]/package.json')('playwright-core')
const L = 'https://filesure-company-story-silk.vercel.app/', b = await pw.chromium.launch({ channel: 'msedge' })
await Promise.all([['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]].map(async ([n, o]) => {
  const c = await b.newContext(o), p = await c.newPage(), logs = [], bad = [], hosts = new Set()
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text())); p.on('pageerror', (e) => logs.push(e.message))
  p.on('response', (r) => { hosts.add(new URL(r.url()).host); if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()) })
  await p.goto(L, { waitUntil: 'networkidle' })
  await p.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await p.locator('#money .recharts-surface').nth(2).waitFor()
  const d = await p.evaluate(() => ({ headline: document.querySelector('.t-display').innerText, side: document.documentElement.scrollWidth - innerWidth, records: document.querySelector('#filings p[role=status]').innerText, broken: /NaN|undefined|Infinity/.test(document.body.innerText) }))
  await p.goto(L + '#filing-S1171'); await p.waitForTimeout(500)
  console.log(n, JSON.stringify({ ...d, openRecord: await p.locator('#filings button[aria-expanded="true"]').innerText(), console: logs, failed: bad, hosts: [...hosts] })); await c.close()
})); await b.close()
EOF
node "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/live.mjs"
```

<!-- copy line=7499 part=0 field="input-rest" bytes=82 fenced=1 -->
```json
{
 "description": "Load the live site in fresh desktop and phone-sized sessions"
}
```

---

### 2757. Tool result

*2026-12-26 21:30:19 IST · saved record 7507*

Tool: **Bash** · call `[TOOL_CALL_0912]`

<!-- copy line=7507 part=0.0 field="result" bytes=6558 fenced=1 -->
````text
 2026-12-25 13:20:53.908467300 +0530 [PERSONAL_FILE_REDACTED]
ba2e47f2f4185975d3f3
ba2e47f2f4185975d3f3
02c45c5 2026-12-25T17:16:00+05:30
== first screen numbers in docs
| R4 | The page states the data is fictional and the project is not an official FileSure page |

## State at Phase 12

As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.

| ID | State | Evidence and gaps |
|---|---|---|
| C1 | Not tested | Nobody has done the timed read |
| C2 | Met for the opening answer | Browser checks at 1280×720 and 390×844; phones also at 320, 360 and 375px wide |
| D1 to D10 | Met | Unit tests; money figures are also compared with an independent Python calculation |
| T1 | Built, partly checked | Browser checks follow the main routes; not every item was audited |
| T2 | Partly | Margin, rupee conversions beside records and price per share are labelled. Growth percentages and “about ₹9 of every ₹100” are not |
| T3 | Met | Findings are grouped and worded by classification |
| U1 | Met | No horizontal scroll at any of the listed widths, or at 320, 375 and 430px |
| U2 | Met in Edge | Tab reaches every control with a visible outline; tap areas are 44×44px at touch sizes. No physical device |
| U3 | Met for design tokens | Contrast is unit-tested; axe reports no violations |
| U4 | Met | Charts have a table; status uses words or icons as well as colour |
| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The ta
| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
| U7 | Met in Edge | No console errors or warnings in browser checks; reduced-motion rule in place |
| U8 | Met | Unit-tested formatting |
| R1 | Met | Results in [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) |
| R2 | Not met | Not deployed. Vercel configuration is ready |
| R3 | Met | `README.md`, written in Phase 14 |
| R4 | Met | Stated in the opening and footer |
## Running it

Requirements: Node.js 24 (set in `package.json`), npm, and Python 3 for the dataset verifier. Browser checks use an installed Microsoft Edge.

```bash
npm install
npm run dev        # development server; also serves /design-system.html (not in the build)
npm run build      # type check, then production build into dist/
npm run preview    # serves dist/ at http://localhost:4173/
```

## Testing

```bash
npm run typecheck              # TypeScript, strict
npm run lint                   # ESLint
npm test                       # unit tests (Vitest)
npx vitest run --coverage      # unit tests with coverage
# Performance report

Phase 14, 26 December 2026. Measured with Lighthouse 13.9.1 in headless Microsoft Edge, on the production build (`npm run build`, served by `vite preview`). Mobile runs use Lighthouse's simulated phone: a 412×823 screen, a slow mobile netw

## Summary

| | Before (Phase 13) | After (Phase 14) | Target |
|---|---|---|---|
| Mobile performance | 77, 79, 85, 83, 86 (median 83) | 84, 84, 84, 80, 85 (median 84) | 90 |
| Mobile largest paint | 2.3, 3.2, 2.2, 2.2, 2.2 s | 2.3 s in all five runs | under 2.5 s |
| Mobile total blocking time | 919, 553, 530, 646, 513 ms (median 553) | 550, 580, 570, 730, 540 ms (median 571) | low |
| Mobile script evaluation | 1168, 871, 878, 921, 873 ms | 470, 468, 499, 579, 458 ms | lower |

**CSS `content-visibility: auto` on the sections below the figures** (timeline, checks, filings, method, summing up). Lighthouse performance rose to 93–95 in five mobile runs, and desktop stayed at 100. Accessibility fell to 97 in all five runs: the `target-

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

Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on a normal desktop, and about 110ms and 850ms with the

## SEO and indexing

The score of 66 (up from 58) is limited by the `noindex` meta tag: Lighthouse marks the page as blocked from indexing. This is deliberate.

- The project is an individual take-home submission about a fictional company, shared by link.
- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.

**Decision:** `noindex` stays. The page is shared by direct link.

## Measurement conditions

- Lighthouse 13.9.1 (run with `npx`; not a project dependency), headless Microsoft Edge, `--headless=new`.
- Same build, same machine, same command for both before and after: five mobile runs and three desktop runs each.
````

---

### 2758. Tool result

*2026-12-26 21:30:32 IST · saved record 7508*

Tool: **Bash** · call `[TOOL_CALL_0913]`

<!-- copy line=7508 part=0.0 field="result" bytes=641 fenced=1 -->
```text
desktop {"headline":"In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue.","side":0,"records":"Showing 19 of 19 records","broken":false,"openRecord":"Filed\n15 Dec 2022\nAccounts\nYear\n2021-22\nFiling\nS1171\nRevised accounts","console":[],"failed":[],"hosts":["filesure-company-story-silk.vercel.app"]}
phone {"headline":"In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue.","side":0,"records":"Showing 19 of 19 records","broken":false,"openRecord":"Filed\n15 Dec 2022\nAccounts\nYear\n2021-22\nFiling\nS1171\nRevised accounts","console":[],"failed":[],"hosts":["filesure-company-story-silk.vercel.app"]}
```

---

### 2759. Claude

*2026-12-26 21:30:44 IST · saved record 7518 · model claude-opus-5-6*

<!-- noreasoning line=7518 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2760. Claude

*2026-12-26 21:30:50 IST · saved record 7519 · model claude-opus-5-6*

<!-- copy line=7519 part=0 field="text" bytes=4094 fenced=0 -->
I couldn't get the original brief, so there is no compliance matrix. **Please send me the brief before we go further.** I changed, committed, pushed and deployed nothing.

## 1. The brief: not retrieved
- **Official page:** https://careers.filesure.in/project still returns 401: "Use the link in your email to get back to your application." I didn't try to get around it.
- **Local copies:** none in the project or its Git history. A filename search of Downloads, Desktop, Documents, OneDrive, Pictures and Videos found only unrelated coursework, which I didn't open.
- **Job posting:** public, but it isn't the brief. It says only "You get 72 hours and can use any AI tools you like. It takes about 3 hours."

**Check your deadline today.** The start time isn't recorded, but `filings.json` was in your Downloads at 13:20 on 25 December. If the 72 hours began around then, they end around **13:20 on 28 December**. Your FileSure email will have the real time.

## 2. Compliance matrix: not produced
The project's own documents can't stand in for the brief. That includes the AI share links, Markdown exports and demo video: I know of those only from your message.

## 3. Documentation inconsistencies
I checked the live site first. It serves the same files as the local build of `ce37f6b`. It loads without sign-in at desktop and phone sizes with no errors, all three security headers are present, and unknown pages return 404.

| File | Outdated or contradictory |
|---|---|
| `README.md` | Line 90 says not deployed, and there is no live link. Line 94 says the brief "was not available to the author", which is wrong if you have read it. |
| `PROJECT_PROGRESS.md` | Lines 57, 64, 68, 77 and 237 say not pushed, not deployed or not run on Vercel. Line 58 says Phase 15 is on hold. |
| `docs/ASSIGNMENT_COMPLIANCE.md` | Lists deployment as outstanding. Its tables still say README missing and Lighthouse not run, which its own update note contradicts. |
| `docs/FINAL_QA_CHECKLIST.md` | Says nothing has been run against a deployment; every box is empty. |
| `docs/DEPLOYMENT.md` | Says not deployed, with no hosting account. |
| `docs/SECURITY_AND_PRIVACY_AUDIT.md` | Says headers can't be verified until deployment. They now can, and they're present. |
| `docs/PERFORMANCE_REPORT.md` | Results are from the local build only; the live site hasn't been measured. Says the brief is unread. |
| `docs/ACCEPTANCE_CRITERIA.md` | Says "built, through Phase 12" and not deployed (lines 3 and 78). |
| `docs/TECHNICAL_ARCHITECTURE.md` | Says not deployed. Line 119 says Node isn't pinned; line 118 says it is. |

No document names an incorrect commit.

## 4. Missing deliverables
- **Confirmed missing:** the brief, and a compliance check against it.
- **Not started, if the brief requires them:** AI share links, Markdown exports and the demo video.

## 5. Outstanding verification
- The full checklist on the live site; I've only done a short check.
- A real phone, and Windows Narrator.
- One person trying the 60-second read.
- Lighthouse on the live address.
- The repeated WebKit test stall, still unexplained.

## 6. Proposed sequence
1. You send the brief and the deadline.
2. I build the matrix and report any gaps.
3. I run the full checklist on the live site while you do the phone and Narrator checks.
4. I correct the documents above in one commit for your approval. Pushing it will probably trigger a new Vercel deployment.
5. AI conversation exports, if required.
6. Demo video, if required.
7. Final check, then you submit.

**One conflict to settle before step 5:** you want the AI conversations complete and unedited, but also no personal information exposed. This conversation contains your personal email, local file paths and the private notes we removed from Git. The brief's exact wording on exports should decide how we handle that.

## What I need from you
Open the link in your FileSure email, then paste the full text of the brief or save the page as a PDF and give me its location. Please include the submission instructions and deadline, but not the personal link itself.
