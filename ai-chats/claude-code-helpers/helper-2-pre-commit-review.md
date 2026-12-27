# Claude Code helper: Pre-commit review of staged files

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Claude started this helper during the main conversation. The user did not type in it.

---

### 1. Automatic notification, delivered while Claude was working

*2026-12-25 15:32:04 IST · saved record 1*

<!-- copy line=1 part=0 field="queued" bytes=90 fenced=1 -->
```text
Earlier messages of this conversation are not shown here, and they may limit what follows.
```

---

### 2. Automatic notification, delivered while Claude was working

*2026-12-25 15:44:29 IST · saved record 2*

<!-- copy line=2 part=0 field="queued" bytes=2409 fenced=1 -->
```text
<pasted_content id="99dc">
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
</pasted_content id="99dc">
```

---

### 3. Automatic notification, delivered while Claude was working

*2026-12-25 17:08:38 IST · saved record 3*

<!-- copy line=3 part=0 field="queued" bytes=1278 fenced=1 -->
```text
<pasted_content id="99dc">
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
</pasted_content id="99dc">
```

---

### 4. Task given to the helper by Claude

*2026-12-25 17:09:01 IST · saved record 4*

<!-- copy line=4 part=0 field="text" bytes=1428 fenced=1 -->
```text
Read-only pre-commit review of a first Git commit. Repository: "[PROJECT FOLDER]" (branch main, no commits yet; everything is staged). Do NOT edit, stage, unstage, commit or create any file, do not add remotes, do not access the network.

Read the COMPLETE staged diff (`git diff --cached`), in chunks so nothing is truncated. You may skip reading line by line only: package-lock.json (instead check every "resolved" URL points at registry.npmjs.org and that it holds no tokens), data/raw/filings.json and the two PNGs (look at the images once). Read everything else in full, including docs.

Report:
1. Secrets or credentials.
2. Personal information about real people (names, emails, phone numbers, usernames, local machine paths, private notes about the author). The company and its directors in the dataset are fictional.
3. Temporary, debug or generated files or leftovers that should not be committed (probe scripts, commented-out junk, console debugging).
4. Content unrelated to this project (a company financial-story web page for a hiring take-home).
5. Anything in a committed document that would be embarrassing or unsuitable if an employer reviewing the take-home read it, or that is factually stale/contradicts the code.
For each finding give file, line and a short quote, and say whether it should block the commit. State clearly which files you read in full and which you did not. If a category is clean, say so.
```

---

### 5. Automatic note

*2026-12-25 17:09:01 IST · saved record 6*

<!-- copy line=6 part=0 field="text" bytes=419 fenced=1 -->
```text
<system-reminder>
Your final report is delivered through SubagentHandback: when your work is complete, call SubagentHandback({message: <your full report>}). The call ends your run, so make it your last step. Only a SubagentHandback call reaches your caller as your result; plain text you write at the end is not delivered. Do not also send the report with SendMessage: your caller would get it twice.
</system-reminder>
```

---

### 6. Claude

*2026-12-25 17:09:02 IST · saved record 20 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 1029]`

`command`:

<!-- copy line=20 part=0 field="input:command" bytes=174 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git status --short && git diff --cached --stat=200 && git diff --cached | wc -l -c && git remote -v; git config user.name >/dev/null && echo name-set
```

<!-- copy line=20 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 7. Tool result

*2026-12-25 17:09:04 IST · saved record 21*

Tool: **Bash** · call `[TOOL CALL 1029]`

<!-- copy line=21 part=0.0 field="result" bytes=8675 fenced=1 -->
```text
A  .gitattributes
A  .gitignore
A  PROJECT_PROGRESS.md
A  data/raw/filings.json
A  design-system.html
A  docs/ACCEPTANCE_CRITERIA.md
A  docs/CALCULATION_RULES.md
A  docs/DATASET_AUDIT.md
A  docs/DATA_DICTIONARY.md
A  docs/DATA_FLOW.md
A  docs/DATA_ISSUES.md
A  docs/DESIGN_SYSTEM.md
A  docs/INTERACTION_SPECIFICATION.md
A  docs/PRODUCT_REQUIREMENTS.md
A  docs/REFERENCE_ANALYSIS.md
A  docs/TECHNICAL_ARCHITECTURE.md
A  docs/USER_JOURNEYS.md
A  docs/UX_ARCHITECTURE.md
A  eslint.config.js
A  index.html
A  package-lock.json
A  package.json
A  public/favicon.png
A  public/filesure-logo.png
A  scripts/audit/generate.mjs
A  scripts/audit/verify.py
A  scripts/qa/check-preview.mjs
A  scripts/qa/check-story.mjs
A  src/App.tsx
A  src/components/chart/MarginLine.tsx
A  src/components/chart/YearBars.tsx
A  src/components/chart/chartTheme.ts
A  src/components/story/Changes.tsx
A  src/components/story/ChartBoundary.tsx
A  src/components/story/Charts.tsx
A  src/components/story/Checks.tsx
A  src/components/story/Closing.tsx
A  src/components/story/FiguresTable.tsx
A  src/components/story/Filings.tsx
A  src/components/story/Footer.tsx
A  src/components/story/Header.tsx
A  src/components/story/Method.tsx
A  src/components/story/Money.tsx
A  src/components/story/Opening.tsx
A  src/components/story/RecordMap.tsx
A  src/components/story/Section.tsx
A  src/components/story/Timeline.tsx
A  src/components/story/YearPanel.tsx
A  src/components/story/YearPicker.tsx
A  src/components/ui/Badge.tsx
A  src/components/ui/Button.tsx
A  src/components/ui/Card.tsx
A  src/components/ui/Fields.tsx
A  src/components/ui/Figure.tsx
A  src/components/ui/KeepYears.tsx
A  src/components/ui/PageBoundary.tsx
A  src/components/ui/RawFields.tsx
A  src/components/ui/SourceRef.tsx
A  src/data/dataset.ts
A  src/data/filings.ts
A  src/data/models.ts
A  src/data/story.ts
A  src/lib/cx.ts
A  src/lib/format.ts
A  src/main.tsx
A  src/preview/DesignSystem.tsx
A  src/preview/main.tsx
A  src/services/anomalies/events.ts
A  src/services/anomalies/scale.ts
A  src/services/financial/duplicates.ts
A  src/services/financial/metrics.ts
A  src/services/financial/statements.ts
A  src/services/financial/summary.ts
A  src/services/financial/years.ts
A  src/services/narrative/chapters.ts
A  src/services/narrative/charts.ts
A  src/services/narrative/events.ts
A  src/services/narrative/issues.ts
A  src/services/narrative/story.ts
A  src/services/narrative/types.ts
A  src/services/narrative/words.ts
A  src/services/narrative/years.ts
A  src/services/normalization/dates.ts
A  src/services/normalization/money.ts
A  src/services/normalization/normalize.ts
A  src/services/validation/validate.ts
A  src/styles/app.css
A  src/styles/tokens.css
A  tests/unit/builders.ts
A  tests/unit/charts.test.ts
A  tests/unit/evidence.test.ts
A  tests/unit/fixtures/expected.json
A  tests/unit/fixtures/expected.py
A  tests/unit/format.test.ts
A  tests/unit/narrative.test.ts
A  tests/unit/parsing.test.ts
A  tests/unit/robustness.test.ts
A  tests/unit/rules.test.ts
A  tests/unit/summary.test.ts
A  tests/unit/tokens.test.ts
A  tsconfig.json
A  vite.config.ts
 .gitattributes                          |    4 +
 .gitignore                              |   17 +
 PROJECT_PROGRESS.md                     |  171 +++++++
 data/raw/filings.json                   |  167 +++++++
 design-system.html                      |   15 +
 docs/ACCEPTANCE_CRITERIA.md             |   55 +++
 docs/CALCULATION_RULES.md               |   95 ++++
 docs/DATASET_AUDIT.md                   |  365 ++++++++++++++
 docs/DATA_DICTIONARY.md                 |   61 +++
 docs/DATA_FLOW.md                       |   81 +++
 docs/DATA_ISSUES.md                     |   45 ++
 docs/DESIGN_SYSTEM.md                   |  104 ++++
 docs/INTERACTION_SPECIFICATION.md       |   91 ++++
 docs/PRODUCT_REQUIREMENTS.md            |  108 ++++
 docs/REFERENCE_ANALYSIS.md              |  122 +++++
 docs/TECHNICAL_ARCHITECTURE.md          |  134 +++++
 docs/USER_JOURNEYS.md                   |   54 ++
 docs/UX_ARCHITECTURE.md                 |  180 +++++++
 eslint.config.js                        |   13 +
 index.html                              |   24 +
 package-lock.json                       | 4060 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 package.json                            |   41 ++
 public/favicon.png                      |  Bin 0 -> 3683 bytes
 public/filesure-logo.png                |  Bin 0 -> 15104 bytes
 scripts/audit/generate.mjs              |  218 +++++++++
 scripts/audit/verify.py                 |   90 ++++
 scripts/qa/check-preview.mjs            |   76 +++
 scripts/qa/check-story.mjs              |  162 ++++++
 src/App.tsx                             |   53 ++
 src/components/chart/MarginLine.tsx     |   84 ++++
 src/components/chart/YearBars.tsx       |  213 ++++++++
 src/components/chart/chartTheme.ts      |   12 +
 src/components/story/Changes.tsx        |   48 ++
 src/components/story/ChartBoundary.tsx  |   20 +
 src/components/story/Charts.tsx         |   36 ++
 src/components/story/Checks.tsx         |   73 +++
 src/components/story/Closing.tsx        |   42 ++
 src/components/story/FiguresTable.tsx   |   36 ++
 src/components/story/Filings.tsx        |  111 +++++
 src/components/story/Footer.tsx         |   19 +
 src/components/story/Header.tsx         |   11 +
 src/components/story/Method.tsx         |   26 +
 src/components/story/Money.tsx          |   79 +++
 src/components/story/Opening.tsx        |   72 +++
 src/components/story/RecordMap.tsx      |  100 ++++
 src/components/story/Section.tsx        |   30 ++
 src/components/story/Timeline.tsx       |  145 ++++++
 src/components/story/YearPanel.tsx      |   73 +++
 src/components/story/YearPicker.tsx     |   38 ++
 src/components/ui/Badge.tsx             |   40 ++
 src/components/ui/Button.tsx            |   31 ++
 src/components/ui/Card.tsx              |   17 +
 src/components/ui/Fields.tsx            |   83 ++++
 src/components/ui/Figure.tsx            |   13 +
 src/components/ui/KeepYears.tsx         |   12 +
 src/components/ui/PageBoundary.tsx      |   22 +
 src/components/ui/RawFields.tsx         |   15 +
 src/components/ui/SourceRef.tsx         |   60 +++
 src/data/dataset.ts                     |    5 +
 src/data/filings.ts                     |   69 +++
 src/data/models.ts                      |   87 ++++
 src/data/story.ts                       |    4 +
 src/lib/cx.ts                           |    1 +
 src/lib/format.ts                       |   26 +
 src/main.tsx                            |   13 +
 src/preview/DesignSystem.tsx            |  183 +++++++
 src/preview/main.tsx                    |   10 +
 src/services/anomalies/events.ts        |   50 ++
 src/services/anomalies/scale.ts         |   34 ++
 src/services/financial/duplicates.ts    |   49 ++
 src/services/financial/metrics.ts       |   81 +++
 src/services/financial/statements.ts    |   49 ++
 src/services/financial/summary.ts       |   87 ++++
 src/services/financial/years.ts         |   85 ++++
 src/services/narrative/chapters.ts      |   49 ++
 src/services/narrative/charts.ts        |  105 ++++
 src/services/narrative/events.ts        |  186 +++++++
 src/services/narrative/issues.ts        |   84 ++++
 src/services/narrative/story.ts         |  119 +++++
 src/services/narrative/types.ts         |   90 ++++
 src/services/narrative/words.ts         |   22 +
 src/services/narrative/years.ts         |   98 ++++
 src/services/normalization/dates.ts     |   29 ++
 src/services/normalization/money.ts     |   19 +
 src/services/normalization/normalize.ts |   46 ++
 src/services/validation/validate.ts     |   85 ++++
 src/styles/app.css                      |  172 +++++++
 src/styles/tokens.css                   |  203 ++++++++
 tests/unit/builders.ts                  |    9 +
 tests/unit/charts.test.ts               |   98 ++++
 tests/unit/evidence.test.ts             |   70 +++
 tests/unit/fixtures/expected.json       |  101 ++++
 tests/unit/fixtures/expected.py         |   55 +++
 tests/unit/format.test.ts               |   21 +
 tests/unit/narrative.test.ts            |  149 ++++++
 tests/unit/parsing.test.ts              |   96 ++++
 tests/unit/robustness.test.ts           |   55 +++
 tests/unit/rules.test.ts                |  164 +++++++
 tests/unit/summary.test.ts              |   75 +++
 tests/unit/tokens.test.ts               |   52 ++
 tsconfig.json                           |   19 +
 vite.config.ts                          |   15 +
 102 files changed, 11286 insertions(+)
  11894  517528
name-set
```

---

### 8. Claude

*2026-12-25 17:09:07 IST · saved record 29 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 1030]`

`command`:

<!-- copy line=29 part=0 field="input:command" bytes=755 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git diff --cached -- . ':!package-lock.json' ':!data/raw/filings.json' > "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/review.diff" && wc -l -c "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/review.diff" && grep -n "^diff --git" "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/review.diff" | awk -F' b/' '{split($1,a,":"); print a[1], $2}'
echo ---lock
grep -o '"resolved": "[^"]*"' package-lock.json | grep -vc 'https://registry.npmjs.org/'; grep -c '"resolved"' package-lock.json; grep -niE 'token|_auth|password|secret|@[a-z0-9.]+\.(com|org|io)|file:|git\+|Users' package-lock.json | head -30
```

<!-- copy line=29 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 9. Tool result

*2026-12-25 17:09:09 IST · saved record 30*

Tool: **Bash** · call `[TOOL CALL 1030]`

<!-- copy line=30 part=0.0 field="result" bytes=3733 fenced=1 -->
```text
  7655 368955 [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/review.diff
1 .gitattributes
11 .gitignore
34 PROJECT_PROGRESS.md
211 design-system.html
232 docs/ACCEPTANCE_CRITERIA.md
293 docs/CALCULATION_RULES.md
394 docs/DATASET_AUDIT.md
765 docs/DATA_DICTIONARY.md
832 docs/DATA_FLOW.md
919 docs/DATA_ISSUES.md
970 docs/DESIGN_SYSTEM.md
1080 docs/INTERACTION_SPECIFICATION.md
1177 docs/PRODUCT_REQUIREMENTS.md
1291 docs/REFERENCE_ANALYSIS.md
1419 docs/TECHNICAL_ARCHITECTURE.md
1559 docs/USER_JOURNEYS.md
1619 docs/UX_ARCHITECTURE.md
1805 eslint.config.js
1824 index.html
1854 package.json
1901 public/favicon.png
1905 public/filesure-logo.png
1909 scripts/audit/generate.mjs
2133 scripts/audit/verify.py
2229 scripts/qa/check-preview.mjs
2311 scripts/qa/check-story.mjs
2479 src/App.tsx
2538 src/components/chart/MarginLine.tsx
2628 src/components/chart/YearBars.tsx
2847 src/components/chart/chartTheme.ts
2865 src/components/story/Changes.tsx
2919 src/components/story/ChartBoundary.tsx
2945 src/components/story/Charts.tsx
2987 src/components/story/Checks.tsx
3066 src/components/story/Closing.tsx
3114 src/components/story/FiguresTable.tsx
3156 src/components/story/Filings.tsx
3273 src/components/story/Footer.tsx
3298 src/components/story/Header.tsx
3315 src/components/story/Method.tsx
3347 src/components/story/Money.tsx
3432 src/components/story/Opening.tsx
3510 src/components/story/RecordMap.tsx
3616 src/components/story/Section.tsx
3652 src/components/story/Timeline.tsx
3803 src/components/story/YearPanel.tsx
3882 src/components/story/YearPicker.tsx
3926 src/components/ui/Badge.tsx
3972 src/components/ui/Button.tsx
4009 src/components/ui/Card.tsx
4032 src/components/ui/Fields.tsx
4121 src/components/ui/Figure.tsx
4140 src/components/ui/KeepYears.tsx
4158 src/components/ui/PageBoundary.tsx
4186 src/components/ui/RawFields.tsx
4207 src/components/ui/SourceRef.tsx
4273 src/data/dataset.ts
4284 src/data/filings.ts
4359 src/data/models.ts
4452 src/data/story.ts
4462 src/lib/cx.ts
4469 src/lib/format.ts
4501 src/main.tsx
4520 src/preview/DesignSystem.tsx
4709 src/preview/main.tsx
4725 src/services/anomalies/events.ts
4781 src/services/anomalies/scale.ts
4821 src/services/financial/duplicates.ts
4876 src/services/financial/metrics.ts
4963 src/services/financial/statements.ts
5018 src/services/financial/summary.ts
5111 src/services/financial/years.ts
5202 src/services/narrative/chapters.ts
5257 src/services/narrative/charts.ts
5368 src/services/narrative/events.ts
5560 src/services/narrative/issues.ts
5650 src/services/narrative/story.ts
5775 src/services/narrative/types.ts
5871 src/services/narrative/words.ts
5899 src/services/narrative/years.ts
6003 src/services/normalization/dates.ts
6038 src/services/normalization/money.ts
6063 src/services/normalization/normalize.ts
6115 src/services/validation/validate.ts
6206 src/styles/app.css
6384 src/styles/tokens.css
6593 tests/unit/builders.ts
6608 tests/unit/charts.test.ts
6712 tests/unit/evidence.test.ts
6788 tests/unit/fixtures/expected.json
6895 tests/unit/fixtures/expected.py
6956 tests/unit/format.test.ts
6983 tests/unit/narrative.test.ts
7138 tests/unit/parsing.test.ts
7240 tests/unit/robustness.test.ts
7301 tests/unit/rules.test.ts
7471 tests/unit/summary.test.ts
7552 tests/unit/tokens.test.ts
7610 tsconfig.json
7635 vite.config.ts
---lock
0
274
62:        "js-tokens": "^4.0.0",
1903:        "js-tokens": "^10.0.2"
1906:    "node_modules/ast-v8-to-istanbul/node_modules/js-tokens": {
1908:      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-10.0.3.tgz",
2740:    "node_modules/js-tokens": {
2742:      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
```

---

### 10. Claude

*2026-12-25 17:09:11 IST · saved record 32 · model claude-sonnet-5-6*

<!-- noreasoning line=32 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 11. Claude

*2026-12-25 17:09:11 IST · saved record 33 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1031]`

<!-- copy line=33 part=0 field="input-rest" bytes=145 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "limit": 400
}
```

---

### 12. Tool result

*2026-12-25 17:09:11 IST · saved record 34*

Tool: **Read** · call `[TOOL CALL 1031]`

<!-- copy line=34 part=0.0 field="result" bytes=23127 fenced=1 -->
```text
1	diff --git a/.gitattributes b/.gitattributes
2	new file mode 100644
3	index 0000000..0cbd6fb
4	--- /dev/null
5	+++ b/.gitattributes
6	@@ -0,0 +1,4 @@
7	+* text=auto eol=lf
8	+*.png binary
9	+# The original dataset is kept byte for byte.
10	+data/raw/filings.json -text
11	diff --git a/.gitignore b/.gitignore
12	new file mode 100644
13	index 0000000..8fcf14d
14	--- /dev/null
15	+++ b/.gitignore
16	@@ -0,0 +1,17 @@
17	+# Dependencies and build output
18	+node_modules
19	+dist
20	+coverage
21	+*.tsbuildinfo
22	+
23	+# Environment files and local settings
24	+.env
25	+.env.*
26	+.claude/settings.local.json
27	+
28	+# Temporary files
29	+*.log
30	+*.tmp
31	+__pycache__/
32	+.DS_Store
33	+Thumbs.db
34	diff --git a/PROJECT_PROGRESS.md b/PROJECT_PROGRESS.md
35	new file mode 100644
36	index 0000000..91a43dd
37	--- /dev/null
38	+++ b/PROJECT_PROGRESS.md
39	@@ -0,0 +1,171 @@
40	+# Project progress: FileSure company story
41	+
42	+Product: financial storytelling page for Tarangini Packaging Private Limited.
43	+
44	+## Sources
45	+
46	+- Dataset: https://careers.filesure.in/public/data/filings.json
47	+- Brief: https://careers.filesure.in/project
48	+- Reference site: https://www.filesure.in/
49	+
50	+Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.
51	+
52	+## Standing rules (from the master instructions)
53	+
54	+Process
55	+- 15 phases, one prompt at a time. Stop after each and wait for approval.
56	+- Per phase: understand, inspect code and skills, plan, implement, test, fix, report (changes and why, files, commands with actual results, known issues, open decisions, readiness).
57	+- Do not replace working functionality without a reason.
58	+- Never claim a test or deployment that did not happen.
59	+- The result must be explainable and modifiable in a live technical interview.
60	+
61	+Product
62	+- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
63	+- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
64	+- Production quality, not a generic dashboard or template.
65	+
66	+Data integrity
67	+- No invented figures, events or filing information.
68	+- Missing is never zero.
69	+- Never silently discard records or correct suspicious figures.
70	+- No growth across missing or incomparable periods without stating the limitation.
71	+- Every important insight traces to its filing.
72	+- Separate confirmed inconsistencies from possible anomalies needing human verification.
73	+
74	+Brand
75	+- Inspect the real FileSure site first and extend its identity.
76	+- Document measured design tokens. Never present an approximation as exact.
77	+
78	+Technical
79	+- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React where appropriate.
80	+- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
81	+- No database, auth, external AI API or backend unless a real need appears.
82	+- Frontend work also follows [PRIVATE LOCAL PATH REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md.
83	+
84	+## Phase status
85	+
86	+| Phase | Title | Status |
87	+|---|---|---|
88	+| 0 | Master instructions received | Done |
89	+| 1 | Project discovery | Approved (Phase 2 issued). Gaps remain: brief and main site not read |
90	+| 2 | Dataset audit | Approved (next phase issued); decisions A to D not explicitly confirmed |
91	+| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved (Phase 9 issued) |
92	+| 4 | FileSure design system | Approved (next phase issued) |
93	+| 5 | Storytelling UX architecture | Approved (next phase issued) |
94	+| 6 | High-fidelity UI | Approved (next phase issued) |
95	+| 7 | Financial processing engine | Approved (next phase issued) |
96	+| 8 | Company story and timeline | Approved (moving on to Phase 9) |
97	+| 9 | Financial charts and visual storytelling | Approved |
98	+| Pre-10 | Architecture risks and git setup | Delivered; awaiting approval |
99	+| 10-15 | Titles not yet provided | Not started |
100	+
101	+## Pre-Phase 10 output
102	+
103	+- Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
104	+- src/data/filings.ts, SourceRef, Filings, loan rules, timeline wording, PageBoundary, static fallback in index.html
105	+- tests/unit/evidence.test.ts and robustness.test.ts
106	+- Git repository initialised on branch main; files staged, no commit yet, no remote
107	+
108	+## Phase 9 output
109	+
110	+- Money section: revenue, profit or loss and profit margin charts, notes to read first, change-from-the-year-before table
111	+- src/services/narrative/charts.ts, src/components/chart/MarginLine.tsx, src/components/story/Changes.tsx
112	+- Engine: added profitDelta. The year panel now shows the engine's margin (audit risk R3 fixed)
113	+- Panel and tooltips show exact rupees, the number as filed and the filing
114	+- tests/unit/charts.test.ts; chart checks added to scripts/qa/check-story.mjs
115	+- Audit risks R1, R2, R4, R5 were closed before Phase 10
116	+
117	+## Phase 3 output (retrospective, done after Phase 8)
118	+
119	+- docs/TECHNICAL_ARCHITECTURE.md, docs/DATA_FLOW.md
120	+- No code changed
121	+- With the real data file the page has no known blocking fault. With altered data it can go blank or misstate things: risks R1 to R4, fixes proposed and not made
122	+- R5: the folder is not a git repository
123	+
124	+## Phase 8 output
125	+
126	+- src/services/narrative/ (types, words, years, events, chapters, issues, story), src/data/story.ts
127	+- src/components/story/Timeline.tsx (replaces Events.tsx) and Closing.tsx; other sections now read the generated story
128	+- src/components/ui/KeepYears.tsx, src/styles/app.css (reveal animation)
129	+- tests/unit/narrative.test.ts; timeline checks added to scripts/qa/check-story.mjs
130	+- Removed: src/data/view.ts and its test. The page now reads the engine
131	+- Judgements to review: a year's results sit at 31 March of that year, other events at filing date; the two loan entries show as "Check this"; chapters break after the first profit and at the first missing year
132	+
133	+## Phase 7 output
134	+
135	+- src/services/{validation,normalization,financial,anomalies}, src/data/models.ts, src/data/dataset.ts
136	+- tests/unit/ (existing tests moved here), fixtures/expected.py and expected.json
137	+- docs/CALCULATION_RULES.md
138	+- src/data/filings.ts now uses the engine's date and money functions
139	+- Judgement to review: a year is flagged at 10 times or more from both neighbours
140	+- The page was pointed at the engine in Phase 8
141	+
142	+## Phase 6 output
143	+
144	+- src/App.tsx, src/components/story, src/components/ui, src/data, index.html
145	+- scripts/qa/check-story.mjs, tests/view.test.ts (replaces specimen.test.ts)
146	+- src/data/view.ts is hand-written from the audit (real values, tested against raw). The data layer must replace it
147	+- Charts load separately (about 119 kB gzipped; rest of the page about 84 kB)
148	+- Not yet built from the interaction spec: handling of records that fail validation (needs the data layer); printing does not open filing records
149	+
150	+## Phase 5 output
151	+
152	+- docs/UX_ARCHITECTURE.md, docs/USER_JOURNEYS.md, docs/INTERACTION_SPECIFICATION.md
153	+- Proposed: opening sentence instead of metric tiles; year panel for money, separate event list; record map instead of a reliability score; no number-format switch on the story page
154	+- Dependency: the page templates need the data layer (normalisation, calculations, issue detection), which no phase so far has covered
155	+- No code changed
156	+
157	+## Phase 4 output
158	+
159	+- docs/DESIGN_SYSTEM.md, src/styles/tokens.css, src/styles/app.css
160	+- src/components (ui, chart), src/preview, design-system.html
161	+- Vite, React, TypeScript, Tailwind 4, Recharts, Lucide scaffold; index.html is a placeholder
162	+- tests/, scripts/qa/check-preview.mjs
163	+- Decisions: light theme only; #864d94 for actions; charts plot FY2023-24 as filed (recommendation A)
164	+- To do later: lazy-load the chart (preview bundle is about 660 kB, 195 kB gzipped); replace src/preview/specimen.ts with the data layer
165	+
166	+## Phase 2 output
167	+
168	+- data/raw/filings.json (original, SHA-256 ba2e47f2…dadff1c)
169	+- docs/DATASET_AUDIT.md (generated), docs/DATA_DICTIONARY.md, docs/DATA_ISSUES.md
170	+- scripts/audit/generate.mjs, scripts/audit/verify.py
171	+- 19 records, 18 unique IDs. Four decisions (A to D) are listed in docs/DATA_ISSUES.md
172	+
173	+## Phase 1 output
174	+
175	+- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
176	+- docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
177	+- docs/ACCEPTANCE_CRITERIA.md
178	+
179	+## Design decisions
180	+
181	+Proposed, not yet approved: use FileSure's published tokens; use #864d94 where #a860b9 fails contrast.
182	+
183	+## Architecture decisions
184	+
185	+Proposed, not yet approved: static React + TypeScript + Vite; money stored as integer rupees; dataset bundled locally.
186	+
187	+## Known issues and open points
188	+
189	+- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
190	+- filesure.in company page, About page and navigation not seen. Screenshots needed.
191	+- The global design standards say each project gets its own identity; this project extends FileSure's. Project requirements win, per the standards' own section 1.9.
192	+- The 21st MCP server is not signed in. Not currently needed.
193	+
194	+## Testing results
195	+
196	+Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.
197	+
198	+Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
199	+
200	+Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).
201	+
202	+Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.
203	+
204	+Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
205	+
206	+Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
207	+
208	+Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.
209	+
210	+Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
211	diff --git a/design-system.html b/design-system.html
212	new file mode 100644
213	index 0000000..7af9bc4
214	--- /dev/null
215	+++ b/design-system.html
216	@@ -0,0 +1,15 @@
217	+<!doctype html>
218	+<html lang="en">
219	+  <head>
220	+    <meta charset="utf-8" />
221	+    <meta name="viewport" content="width=device-width, initial-scale=1" />
222	+    <meta name="robots" content="noindex" />
223	+    <meta name="theme-color" content="#ffffff" />
224	+    <title>Design system preview</title>
225	+    <link rel="icon" href="/favicon.png" type="image/png" />
226	+  </head>
227	+  <body>
228	+    <div id="root"></div>
229	+    <script type="module" src="/src/preview/main.tsx"></script>
230	+  </body>
231	+</html>
232	diff --git a/docs/ACCEPTANCE_CRITERIA.md b/docs/ACCEPTANCE_CRITERIA.md
233	new file mode 100644
234	index 0000000..eb64611
235	--- /dev/null
236	+++ b/docs/ACCEPTANCE_CRITERIA.md
237	@@ -0,0 +1,55 @@
238	+# Acceptance criteria
239	+
240	+Status: draft 1 (Phase 1). To be revised once the brief is read. None has been tested; nothing is built.
241	+
242	+## Comprehension
243	+
244	+| ID | Criterion | How to check |
245	+|---|---|---|
246	+| C1 | A person new to the page answers, within 60 seconds: latest revenue, whether it made a profit, which years had losses, one major event, one data problem. Target 4 of 5 | Timed read with 1 to 3 people |
247	+| C2 | The summary is visible without scrolling at 1280×720 and within one scroll at 390×844 | Screenshots |
248	+
249	+## Data accuracy (unit tests)
250	+
251	+| ID | Criterion |
252	+|---|---|
253	+| D1 | All 19 raw records load; the raw input is unchanged after processing |
254	+| D2 | S1081 is counted once and reported as a duplicate; both records remain viewable |
255	+| D3 | Both date formats parse to 2019-10-29; an unparseable date raises an issue, not a guess |
256	+| D4 | Every account converts to the rupee values in REFERENCE_ANALYSIS.md section 6 |
257	+| D5 | FY2020-21 is `missing`, never 0, and the chart shows a labelled gap |
258	+| D6 | FY2021-22 uses S1171 and links to S1166 |
259	+| D7 | S1239 stays 8,91,000 as filed and carries a "needs checking" flag |
260	+| D8 | S1190 before S1102 is reported |
261	+| D9 | No year-on-year percentage for 2021-22 (gap) without explanation, or for 2023-24 and 2024-25 (flagged); 2016-17 to 2017-18 is marked as possibly part-year |
262	+| D10 | An unknown unit or missing field raises an issue instead of producing a number |
263	+
264	+## Traceability
265	+
266	+| ID | Criterion |
267	+|---|---|
268	+| T1 | Every figure, event and insight on the page reaches its filing (ID, form, filed date, original value and unit) in at most 2 actions |
269	+| T2 | Calculated values are labelled as calculated |
270	+| T3 | Confirmed inconsistencies and possible anomalies are visually and verbally distinct |
271	+
272	+## Usability, accessibility, performance
273	+
274	+| ID | Criterion |
275	+|---|---|
276	+| U1 | No horizontal page scroll at 360, 390, 768, 1024, 1280, 1440, 1920 |
277	+| U2 | Every control works by keyboard with a visible focus indicator; touch targets at least 44×44px |
278	+| U3 | Text contrast at least 4.5:1 (3:1 large text and chart marks) |
279	+| U4 | Chart values are available as a table; meaning never depends on colour alone |
280	+| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
281	+| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
282	+| U7 | Reduced motion is respected; no console errors or warnings |
283	+| U8 | Numbers use ₹ with lakh or crore and Indian digit grouping, consistently |
284	+
285	+## Delivery
286	+
287	+| ID | Criterion |
288	+|---|---|
289	+| R1 | Type check, lint, tests and production build pass, with output recorded in PROJECT_PROGRESS.md |
290	+| R2 | The public URL opens in a private window and matches the tested build |
291	+| R3 | README explains data rules, assumptions, known limits and how to run it |
292	+| R4 | The page states the data is fictional and the project is not an official FileSure page |
293	diff --git a/docs/CALCULATION_RULES.md b/docs/CALCULATION_RULES.md
294	new file mode 100644
295	index 0000000..44ea08c
296	--- /dev/null
297	+++ b/docs/CALCULATION_RULES.md
298	@@ -0,0 +1,95 @@
299	+# Calculation rules
300	+
301	+The engine is `buildFinancialSummary(input)` in [summary.ts](../src/services/financial/summary.ts). It is a pure function: same input, same output, no clock, no network, input unchanged.
302	+
303	+## Pipeline
304	+
305	+| Step | Module | Does |
306	+|---|---|---|
307	+| Parse and validate | `services/validation/validate.ts` | Reads the file, checks each record |
308	+| Normalise | `services/normalization/` | Integer rupees, ISO dates, "revised" mark |
309	+| Repeats | `services/financial/duplicates.ts` | Groups identical filings |
310	+| Choose accounts | `services/financial/statements.ts` | One set per year, history kept |
311	+| Year series | `services/financial/years.ts` | Gaps, margin, growth, limitations |
312	+| Metrics | `services/financial/metrics.ts` | Margin, growth, comparisons |
313	+| Checks | `services/anomalies/` | Scale, loans, board |
314	+
315	+## 1. Validation
316	+- A record needs a text `id`, `form` and `filed`. Without them it is set aside in `rejected` with a reason.
317	+- A missing or wrong-typed field is left empty and reported. Text such as `"100"` is **not** turned into a number.
318	+- An unknown form is kept and reported. An unreadable file yields an empty result with `invalid-dataset`.
319	+
320	+## 2. Money
321	+- Stored as integer rupees. Lakhs move the decimal point 5 places, crores 7. No floating-point multiplication.
322	+- A value that is not a whole number of rupees, or too large to hold exactly, becomes `null` and is reported. Never rounded.
323	+
324	+## 3. Dates
325	+- `YYYY-MM-DD` and `DD/MM/YYYY` (day first). Impossible dates and other formats become `null` and are reported.
326	+- Financial year April to March (assumed; the data does not say).
327	+
328	+## 4. Repeats
329	+| Case | Rule |
330	+|---|---|
331	+| Same ID, same content after normalisation | Counted once. The standard-date row represents it. All rows kept |
332	+| Same ID, different content | All kept, `conflicting-id` |
333	+| Different IDs, same content | All kept, `possible-duplicate` |
334	+
335	+## 5. Original and revised accounts
336	+1. A filing whose note says "Revised" beats one that does not, whatever the dates.
337	+2. Among equals, the later filing date wins.
338	+3. If the leading versions cannot be ordered (same or unreadable date) and differ, **none** is chosen and the year is `unresolved`.
339	+4. Several versions with no "Revised" mark: the latest is used with low confidence and reported.
340	+5. Every other version stays in the year's `history`.
341	+
342	+## 6. Missing, zero, negative
343	+| Value | Meaning | Effect |
344	+|---|---|---|
345	+| Missing (`null`) | Unknown | No margin, growth or loss flag. Never zero |
346	+| Zero revenue | A real value | No margin; no growth from it; reported |
347	+| Zero profit | Break-even | Margin 0; not a loss |
348	+| Negative profit | Loss | `loss: true`; margin negative |
349	+| Negative revenue | Suspect | Kept as filed; no margin or growth; reported |
350	+
351	+## 7. Years
352	+The series runs from the first to the last year that has accounts. A year inside it without accounts is `missing`. Nothing is interpolated.
353	+
354	+## 8. Profit margin
355	+`profit ÷ revenue`, only when both exist and revenue is above zero. Otherwise `null` with a reason.
356	+
357	+## 9. Revenue growth (year on year)
358	+`(this − previous) ÷ previous`, only against the financial year immediately before. Unavailable, with the reason, when:
359	+
360	+`first-year` · `missing-value` · `previous-missing` · `previous-unresolved` · `zero-or-negative-base` · `flagged` (either year is doubtful; the as-filed change is returned separately so it can be explained, not headlined).
361	+
362	+Growth from a probably short first year carries the caveat `from-partial-year`.
363	+
364	+## 10. Longer comparison
365	+The latest trusted year against the nearest earlier trusted year. It states the number of years, the total change, the compound yearly rate and the years it skipped.
366	+
367	+## 11. Profit change
368	+Words, not percentages: turned to profit, turned to loss, higher, lower, unchanged. Not stated if either year is not `reported`.
369	+
370	+## 12. Unusual changes
371	+A year is `flagged` when its revenue is at least **10 times** smaller or larger than both neighbouring reported years. The first and last years are compared with the nearest unflagged neighbour. Zero and negative revenue are left out.
372	+
373	+The factor of 10 is a judgement. It catches unit-sized errors (lakh and crore differ by 100) without flagging fast growth (the largest real jump here is 5.2 times). It would not catch a smaller error, and it could flag a real collapse; that is why the figure is shown as filed and never corrected.
374	+
375	+## 13. Events
376	+- Loan: a repayment dated before every registration with the same lender and amount is reported. No loan ID exists to pair them properly. A missing lender or amount never counts as a match, and the order is not judged if any date involved cannot be read.
377	+- Board: incorporation list, then departures and appointments in date order. An impossible change is reported.
378	+- Annual returns: years without one are listed, noting the data may be a selection.
379	+
380	+## 14. Confidence
381	+| Level | Used for |
382	+|---|---|
383	+| confirmed | Visible in the data; a known absence |
384	+| high | A single set of accounts, or a marked revision |
385	+| medium | An inference a person should check |
386	+| low | Flagged, unresolved or unmarked competing accounts |
387	+
388	+## Tests
389	+`npm test`. Real-file results are compared with [expected.py](../tests/unit/fixtures/expected.py), a separate Decimal calculation. Rules the real file does not exercise use small invented filings in [builders.ts](../tests/unit/builders.ts), which never reach the page.
390	+
391	+## Limits
392	+- The "Revised" mark is the only revision signal.
393	+- The page reads the engine through `src/services/narrative` and `src/data/story.ts`. No figure on the page is typed in by hand.
394	diff --git a/docs/DATASET_AUDIT.md b/docs/DATASET_AUDIT.md
395	new file mode 100644
396	index 0000000..a7a8e0d
397	--- /dev/null
398	+++ b/docs/DATASET_AUDIT.md
399	@@ -0,0 +1,365 @@
400	+# Dataset audit: Tarangini Packaging Private Limited
```

---

### 13. Claude

*2026-12-25 17:09:12 IST · saved record 35 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1032]`

<!-- copy line=35 part=0 field="input-rest" bytes=161 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 401,
 "limit": 600
}
```

---

### 14. Tool result

*2026-12-25 17:09:12 IST · saved record 36*

Tool: **Read** · call `[TOOL CALL 1032]`

<!-- copy line=36 part=0.0 field="result" bytes=33740 fenced=1 -->
````text
401	+
402	+Generated by `scripts/audit/generate.mjs`; do not edit by hand. Independently checked by `scripts/audit/verify.py`.
403	+
404	+- Source: https://careers.filesure.in/public/data/filings.json
405	+- Preserved copy: `data/raw/filings.json`, 3164 bytes, SHA-256 `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`
406	+- The file's own note: "This company and every figure are made up."
407	+- **19 records, 18 unique IDs** (S1081 appears twice)
408	+
409	+Issue codes (DQ-nn) are explained in [DATA_ISSUES.md](DATA_ISSUES.md).
410	+
411	+## Coverage
412	+
413	+- Filing types: Incorporation (1), Accounts (10), Annual return (3), Share allotment (1), Loan registered (1), Director left (1), Director joined (1), Loan repaid (1)
414	+- Financial years named: 2016-17, 2017-18, 2018-19, 2019-20, 2021-22, 2022-23, 2023-24, 2024-25
415	+- Units on account records: rupees (1), lakhs (8), crores (1)
416	+- Date formats: ISO `YYYY-MM-DD` (18), `DD/MM/YYYY` (1)
417	+- Duplicate IDs: S1081. Revised filings: S1171.
418	+- Missing values: no account record lacks revenue, profit or unit. `financial_year` is `null` on the six event forms, which is expected. Accounts for 2020-21 are absent altogether.
419	+
420	+## Revenue and profit by year (current figures)
421	+
422	+| Year | Filing | Revenue | Profit | Margin | Revenue change on year before | Flag |
423	+|---|---|---|---|---|---|---|
424	+| 2016-17 | S1014 | ₹18,40,000 | -₹3,10,000 | -16.8% | first year |  |
425	+| 2017-18 | S1042 | ₹96,40,000 | ₹4,10,000 | 4.3% | +423.9% (from a probable part year) |  |
426	+| 2018-19 | S1081 | ₹2,14,70,000 | ₹18,20,000 | 8.5% | +122.7% |  |
427	+| 2019-20 | S1129 | ₹1,98,30,000 | -₹22,60,000 | -11.4% | -7.6% |  |
428	+| 2020-21 | no accounts | | | | | |
429	+| 2021-22 | S1171 | ₹4,12,90,000 | ₹29,80,000 | 7.2% | none: 2020-21 missing |  |
430	+| 2022-23 | S1204 | ₹6,38,00,000 | ₹54,00,000 | 8.5% | +54.5% |  |
431	+| 2023-24 | S1239 | ₹8,91,000 | ₹77,000 | 8.6% | withheld (as filed: -98.6%) | needs checking |
432	+| 2024-25 | S1266 | ₹11,24,60,000 | ₹1,02,30,000 | 9.1% | withheld (as filed: +12521.8%) |  |
433	+
434	+Longer comparisons, where a single-year change is unavailable:
435	+
436	+| From → to | Revenue change | Per year (compound) |
437	+|---|---|---|
438	+| 2019-20 → 2021-22 | +108.2% | +44.3% |
439	+| 2022-23 → 2024-25 | +76.3% | +32.8% |
440	+
441	+## Investigations
442	+
443	+### S1081: repeated record
444	+Rows 7 and 8 match in ID, form, year, unit, revenue and profit. Only the date is written differently (`29/10/2019`, `2019-10-29`), and both mean 29 October 2019. The evidence does not show why it appears twice (re-submission or export fault). Treatment: one logical filing with two source rows, both viewable.
445	+
446	+### S1166 and S1171: revised accounts for 2021-22
447	+
448	+| | S1166, filed 2022-10-27 | S1171, filed 2022-12-15, "Revised" | Difference |
449	+|---|---|---|---|
450	+| Revenue | ₹4,02,90,000 | ₹4,12,90,000 | +₹10,00,000 (+2.5%) |
451	+| Profit | ₹31,50,000 | ₹29,80,000 | -₹1,70,000 (-5.4%) |
452	+| Margin | 7.8% | 7.2% | |
453	+
454	+Revenue went up while profit went down, so the revision changed more than one line. The reason is not in the data.
455	+
456	+### FY2020-21 gap
457	+No account or annual return names 2020-21. The dataset runs from FY2019-20 (S1129) to FY2021-22 (S1166). The S1129 → S1130/S1131 → S1166 sequence shows other filings in the period, but not why the year is absent. It may be missing from this extract rather than never filed.
458	+
459	+### Monetary units
460	+Accounts use rupees (S1014), lakhs, and crores (S1204). Event amounts (`*_inr`) are rupees. The unit is a per-record field, so every conversion must read it; there is no file-wide unit.
461	+
462	+### FY2023-24 (S1239)
463	+
464	+| Reading | Revenue | Profit | From 2022-23 | To 2024-25 |
465	+|---|---|---|---|---|
466	+| As filed (lakhs) | ₹8,91,000 | ₹77,000 | -98.6% | +12521.8% |
467	+| Hypothesis: crores | ₹8,91,00,000 | ₹77,00,000 | +39.7% | +26.2% |
468	+
469	+- For a unit error: the scale is out by about two orders of magnitude on both sides; the year before was filed in crores.
470	+- Not evidence either way: the 8.6% margin. A margin is the same in any unit; it only suggests revenue and profit share one scale.
471	+- Against assuming it: nothing in the dataset states the figure is wrong, and a real collapse and recovery cannot be ruled out.
472	+
473	+Verdict: possible anomaly, needs the original accounts. The filed value stays.
474	+
475	+### Loan chronology
476	+
477	+| Event | Filing | Date | Lender | Amount |
478	+|---|---|---|---|---|
479	+| Repaid | S1190 | 2019-06-30 | Sample Bank | ₹1,20,00,000 |
480	+| Registered | S1102 | 2020-01-20 | Sample Bank | ₹1,20,00,000 |
481	+
482	+The repayment is dated 204 days before the registration. Possible explanations, none provable here: (a) the repayment year is wrong (S1190's ID falls between filings of December 2022 and October 2023); (b) it repays an earlier loan of the same size whose registration is not in the dataset; (c) the registration was filed long after the loan was taken and repaid. The data gives filing dates only, and no loan identifier to pair the two records.
483	+
484	+## Directors, shareholders, capital
485	+
486	+| Date filed | Filing | Event |
487	+|---|---|---|
488	+| 2016-07-11 | S1001 | Incorporated. Directors Meera Joshi, Arvind Rao. Capital ₹1,00,000 |
489	+| 2017-11-26 | S1015 | 2 shareholders (FY2016-17) |
490	+| 2018-11-29 | S1043 | 2 shareholders (FY2017-18) |
491	+| 2019-02-15 | S1077 | 15,000 shares allotted, ₹45,00,000 raised |
492	+| 2020-12-02 | S1130 | Arvind Rao left |
493	+| 2020-12-02 | S1131 | Farah Khan joined |
494	+| 2023-11-28 | S1205 | 5 shareholders (FY2022-23) |
495	+
496	+On these records the board is Meera Joshi and Farah Khan. "No later change in the dataset" is the accurate wording.
497	+
498	+## Filing inventory (all 19 rows, in file order)
499	+
500	+### Row 1: S1001, Incorporation
501	+
502	+| Field | Value |
503	+|---|---|
504	+| 1. Filing ID | S1001 |
505	+| 2. Filing date (as written) | `2016-07-11` |
506	+| 3. Financial year | not applicable (`null`) |
507	+| 4. Raw values and units | directors: ["Meera Joshi","Arvind Rao"], capital_inr: 100000 |
508	+| 5. Normalised values | date 2016-07-11; capital ₹1,00,000 |
509	+| 6. Issue identified | First financial year starts at incorporation, so FY2016-17 is probably a part year (DQ-11). `financial_year` is null, as expected for this form |
510	+| 7. Severity / confidence | Medium / Medium |
511	+| 8. Proposed treatment | Use as the start of the story. Capital shown as filed |
512	+| 9. Impact on calculations and story | Growth from FY2016-17 is not like-for-like |
513	+
514	+### Row 2: S1014, Accounts
515	+
516	+| Field | Value |
517	+|---|---|
518	+| 1. Filing ID | S1014 |
519	+| 2. Filing date (as written) | `2017-10-28` |
520	+| 3. Financial year | 2016-17 |
521	+| 4. Raw values and units | unit: "rupees", revenue: 1840000, profit: -310000 |
522	+| 5. Normalised values | date 2017-10-28; revenue ₹18,40,000; profit -₹3,10,000; margin -16.8%; filed 211 days after year end |
523	+| 6. Issue identified | Only account filed in `rupees` (DQ-03) |
524	+| 7. Severity / confidence | Low / Confirmed |
525	+| 8. Proposed treatment | Convert ×1; show original unit |
526	+| 9. Impact on calculations and story | First loss year. Likely part year |
527	+
528	+### Row 3: S1015, Annual return
529	+
530	+| Field | Value |
531	+|---|---|
532	+| 1. Filing ID | S1015 |
533	+| 2. Filing date (as written) | `2017-11-26` |
534	+| 3. Financial year | 2016-17 |
535	+| 4. Raw values and units | shareholders: 2 |
536	+| 5. Normalised values | date 2017-11-26 |
537	+| 6. Issue identified | None |
538	+| 7. Severity / confidence | Info / Confirmed |
539	+| 8. Proposed treatment | Use as filed |
540	+| 9. Impact on calculations and story | Shareholder baseline: 2 |
541	+
542	+### Row 4: S1042, Accounts
543	+
544	+| Field | Value |
545	+|---|---|
546	+| 1. Filing ID | S1042 |
547	+| 2. Filing date (as written) | `2018-10-30` |
548	+| 3. Financial year | 2017-18 |
549	+| 4. Raw values and units | unit: "lakhs", revenue: 96.4, profit: 4.1 |
550	+| 5. Normalised values | date 2018-10-30; revenue ₹96,40,000; profit ₹4,10,000; margin 4.3%; filed 213 days after year end |
551	+| 6. Issue identified | Unit changes to `lakhs` (DQ-03) |
552	+| 7. Severity / confidence | High if ignored / Confirmed |
553	+| 8. Proposed treatment | Convert ×1,00,000 |
554	+| 9. Impact on calculations and story | First profitable year |
555	+
556	+### Row 5: S1043, Annual return
557	+
558	+| Field | Value |
559	+|---|---|
560	+| 1. Filing ID | S1043 |
561	+| 2. Filing date (as written) | `2018-11-29` |
562	+| 3. Financial year | 2017-18 |
563	+| 4. Raw values and units | shareholders: 2 |
564	+| 5. Normalised values | date 2018-11-29 |
565	+| 6. Issue identified | None |
566	+| 7. Severity / confidence | Info / Confirmed |
567	+| 8. Proposed treatment | Use as filed |
568	+| 9. Impact on calculations and story | Shareholders still 2 |
569	+
570	+### Row 6: S1077, Share allotment
571	+
572	+| Field | Value |
573	+|---|---|
574	+| 1. Filing ID | S1077 |
575	+| 2. Filing date (as written) | `2019-02-15` |
576	+| 3. Financial year | not applicable (`null`) |
577	+| 4. Raw values and units | shares: 15000, raised_inr: 4500000 |
578	+| 5. Normalised values | date 2019-02-15; raised ₹45,00,000; ₹300 per share |
579	+| 6. Issue identified | Number of earlier shares and face value not given, so ownership cannot be derived (DQ-13) |
580	+| 7. Severity / confidence | Low / Confirmed |
581	+| 8. Proposed treatment | Timeline event. Show ₹300 per share as calculated |
582	+| 9. Impact on calculations and story | Do not add ₹45 lakh to the ₹1 lakh capital |
583	+
584	+### Row 7: S1081, Accounts
585	+
586	+| Field | Value |
587	+|---|---|
588	+| 1. Filing ID | S1081 |
589	+| 2. Filing date (as written) | `29/10/2019` |
590	+| 3. Financial year | 2018-19 |
591	+| 4. Raw values and units | unit: "lakhs", revenue: 214.7, profit: 18.2 |
592	+| 5. Normalised values | date 2019-10-29; revenue ₹2,14,70,000; profit ₹18,20,000; margin 8.5%; filed 212 days after year end |
593	+| 6. Issue identified | Repeated ID (DQ-01); date written DD/MM/YYYY (DQ-02) |
594	+| 7. Severity / confidence | Medium / Confirmed |
595	+| 8. Proposed treatment | Keep the record; group it with the other S1081 row and count the year once |
596	+| 9. Impact on calculations and story | Counting both would double FY2018-19 |
597	+
598	+### Row 8: S1081, Accounts
599	+
600	+| Field | Value |
601	+|---|---|
602	+| 1. Filing ID | S1081 |
603	+| 2. Filing date (as written) | `2019-10-29` |
604	+| 3. Financial year | 2018-19 |
605	+| 4. Raw values and units | unit: "lakhs", revenue: 214.7, profit: 18.2 |
606	+| 5. Normalised values | date 2019-10-29; revenue ₹2,14,70,000; profit ₹18,20,000; margin 8.5%; filed 212 days after year end |
607	+| 6. Issue identified | Repeated ID (DQ-01) |
608	+| 7. Severity / confidence | Medium / Confirmed |
609	+| 8. Proposed treatment | Use as the representative record (ISO date); link to the other |
610	+| 9. Impact on calculations and story | None once grouped |
611	+
612	+### Row 9: S1102, Loan registered
613	+
614	+| Field | Value |
615	+|---|---|
616	+| 1. Filing ID | S1102 |
617	+| 2. Filing date (as written) | `2020-01-20` |
618	+| 3. Financial year | not applicable (`null`) |
619	+| 4. Raw values and units | lender: "Sample Bank", amount_inr: 12000000 |
620	+| 5. Normalised values | date 2020-01-20; amount ₹1,20,00,000 |
621	+| 6. Issue identified | Registered after the recorded repayment of the same lender and amount (DQ-07) |
622	+| 7. Severity / confidence | High / Confirmed order; cause unknown |
623	+| 8. Proposed treatment | Show as filed with a "needs checking" mark |
624	+| 9. Impact on calculations and story | Cannot say whether this loan is open or repaid |
625	+
626	+### Row 10: S1129, Accounts
627	+
628	+| Field | Value |
629	+|---|---|
630	+| 1. Filing ID | S1129 |
631	+| 2. Filing date (as written) | `2021-01-12` |
632	+| 3. Financial year | 2019-20 |
633	+| 4. Raw values and units | unit: "lakhs", revenue: 198.3, profit: -22.6 |
634	+| 5. Normalised values | date 2021-01-12; revenue ₹1,98,30,000; profit -₹22,60,000; margin -11.4%; filed 287 days after year end |
635	+| 6. Issue identified | Filed later in the year than other accounts (DQ-09) |
636	+| 7. Severity / confidence | Info / Confirmed |
637	+| 8. Proposed treatment | Use as filed; make no lateness claim |
638	+| 9. Impact on calculations and story | Loss year. Next year's accounts are absent (DQ-04) |
639	+
640	+### Row 11: S1130, Director left
641	+
642	+| Field | Value |
643	+|---|---|
644	+| 1. Filing ID | S1130 |
645	+| 2. Filing date (as written) | `2020-12-02` |
646	+| 3. Financial year | not applicable (`null`) |
647	+| 4. Raw values and units | name: "Arvind Rao" |
648	+| 5. Normalised values | date 2020-12-02 |
649	+| 6. Issue identified | None |
650	+| 7. Severity / confidence | Info / Confirmed |
651	+| 8. Proposed treatment | Timeline event |
652	+| 9. Impact on calculations and story | Arvind Rao leaves the board |
653	+
654	+### Row 12: S1131, Director joined
655	+
656	+| Field | Value |
657	+|---|---|
658	+| 1. Filing ID | S1131 |
659	+| 2. Filing date (as written) | `2020-12-02` |
660	+| 3. Financial year | not applicable (`null`) |
661	+| 4. Raw values and units | name: "Farah Khan" |
662	+| 5. Normalised values | date 2020-12-02 |
663	+| 6. Issue identified | None |
664	+| 7. Severity / confidence | Info / Confirmed |
665	+| 8. Proposed treatment | Timeline event, same date as S1130 |
666	+| 9. Impact on calculations and story | Farah Khan joins. Do not state that they replaced Rao |
667	+
668	+### Row 13: S1166, Accounts
669	+
670	+| Field | Value |
671	+|---|---|
672	+| 1. Filing ID | S1166 |
673	+| 2. Filing date (as written) | `2022-10-27` |
674	+| 3. Financial year | 2021-22 |
675	+| 4. Raw values and units | unit: "lakhs", revenue: 402.9, profit: 31.5 |
676	+| 5. Normalised values | date 2022-10-27; revenue ₹4,02,90,000; profit ₹31,50,000; margin 7.8%; filed 210 days after year end |
677	+| 6. Issue identified | Later revised by S1171 (DQ-05) |
678	+| 7. Severity / confidence | Medium / High |
679	+| 8. Proposed treatment | Keep and show as "original"; exclude from totals and growth |
680	+| 9. Impact on calculations and story | Superseded figures |
681	+
682	+### Row 14: S1171, Accounts
683	+
684	+| Field | Value |
685	+|---|---|
686	+| 1. Filing ID | S1171 |
687	+| 2. Filing date (as written) | `2022-12-15` |
688	+| 3. Financial year | 2021-22 |
689	+| 4. Raw values and units | unit: "lakhs", revenue: 412.9, profit: 29.8, note: "Revised" |
690	+| 5. Normalised values | date 2022-12-15; revenue ₹4,12,90,000; profit ₹29,80,000; margin 7.2%; filed 259 days after year end |
691	+| 6. Issue identified | Marked `Revised`; does not name the filing it revises (DQ-05) |
692	+| 7. Severity / confidence | Medium / High |
693	+| 8. Proposed treatment | Use as current for FY2021-22; show the differences |
694	+| 9. Impact on calculations and story | FY2021-22 figures come from here |
695	+
696	+### Row 15: S1190, Loan repaid
697	+
698	+| Field | Value |
699	+|---|---|
700	+| 1. Filing ID | S1190 |
701	+| 2. Filing date (as written) | `2019-06-30` |
702	+| 3. Financial year | not applicable (`null`) |
703	+| 4. Raw values and units | lender: "Sample Bank", amount_inr: 12000000 |
704	+| 5. Normalised values | date 2019-06-30; amount ₹1,20,00,000 |
705	+| 6. Issue identified | Repayment dated before the registration (DQ-07); ID sits among 2022–23 filings (DQ-10) |
706	+| 7. Severity / confidence | High / Confirmed order; cause unknown |
707	+| 8. Proposed treatment | Keep the filed date; mark "needs checking" |
708	+| 9. Impact on calculations and story | Do not sort it into a confident loan story |
709	+
710	+### Row 16: S1204, Accounts
711	+
712	+| Field | Value |
713	+|---|---|
714	+| 1. Filing ID | S1204 |
715	+| 2. Filing date (as written) | `2023-10-29` |
716	+| 3. Financial year | 2022-23 |
717	+| 4. Raw values and units | unit: "crores", revenue: 6.38, profit: 0.54 |
718	+| 5. Normalised values | date 2023-10-29; revenue ₹6,38,00,000; profit ₹54,00,000; margin 8.5%; filed 212 days after year end |
719	+| 6. Issue identified | Unit changes to `crores` (DQ-03) |
720	+| 7. Severity / confidence | High if ignored / Confirmed |
721	+| 8. Proposed treatment | Convert ×1,00,00,000 |
722	+| 9. Impact on calculations and story | Revenue +54.5% on revised FY2021-22 |
723	+
724	+### Row 17: S1205, Annual return
725	+
726	+| Field | Value |
727	+|---|---|
728	+| 1. Filing ID | S1205 |
729	+| 2. Filing date (as written) | `2023-11-28` |
730	+| 3. Financial year | 2022-23 |
731	+| 4. Raw values and units | shareholders: 5 |
732	+| 5. Normalised values | date 2023-11-28 |
733	+| 6. Issue identified | Shareholders 5, up from 2; date of change unknown (DQ-13) |
734	+| 7. Severity / confidence | Low / Confirmed |
735	+| 8. Proposed treatment | Show as a change seen between two annual returns |
736	+| 9. Impact on calculations and story | Do not link it to the 2019 allotment |
737	+
738	+### Row 18: S1239, Accounts
739	+
740	+| Field | Value |
741	+|---|---|
742	+| 1. Filing ID | S1239 |
743	+| 2. Filing date (as written) | `2024-10-30` |
744	+| 3. Financial year | 2023-24 |
745	+| 4. Raw values and units | unit: "lakhs", revenue: 8.91, profit: 0.77 |
746	+| 5. Normalised values | date 2024-10-30; revenue ₹8,91,000; profit ₹77,000; margin 8.6%; filed 213 days after year end |
747	+| 6. Issue identified | Revenue about 1/72 of the year before and 1/126 of the year after (DQ-06) |
748	+| 7. Severity / confidence | High / Medium (possible anomaly) |
749	+| 8. Proposed treatment | Keep ₹8,91,000 as filed; flag; no percentage growth into or out of it |
750	+| 9. Impact on calculations and story | Would read as a 98.6% collapse if unflagged |
751	+
752	+### Row 19: S1266, Accounts
753	+
754	+| Field | Value |
755	+|---|---|
756	+| 1. Filing ID | S1266 |
757	+| 2. Filing date (as written) | `2025-10-30` |
758	+| 3. Financial year | 2024-25 |
759	+| 4. Raw values and units | unit: "lakhs", revenue: 1124.6, profit: 102.3 |
760	+| 5. Normalised values | date 2025-10-30; revenue ₹11,24,60,000; profit ₹1,02,30,000; margin 9.1%; filed 213 days after year end |
761	+| 6. Issue identified | Unit is `lakhs` with a four-digit value; consistent in scale with S1204 |
762	+| 7. Severity / confidence | Info / Confirmed |
763	+| 8. Proposed treatment | Convert ×1,00,000 |
764	+| 9. Impact on calculations and story | Latest year; headline figures |
765	diff --git a/docs/DATA_DICTIONARY.md b/docs/DATA_DICTIONARY.md
766	new file mode 100644
767	index 0000000..08b3f3e
768	--- /dev/null
769	+++ b/docs/DATA_DICTIONARY.md
770	@@ -0,0 +1,61 @@
771	+# Data dictionary
772	+
773	+Source: `data/raw/filings.json` (never edited).
774	+
775	+## Top level
776	+
777	+| Field | Type | Meaning |
778	+|---|---|---|
779	+| `note` | string | "This company and every figure are made up." Must be shown on the page |
780	+| `company` | string | Company name |
781	+| `filings` | array (19) | Filing records, roughly but not strictly in date order |
782	+
783	+## Fields on every record
784	+
785	+| Field | Type | Meaning | Notes |
786	+|---|---|---|---|
787	+| `id` | string | Filing reference | **Not unique** (S1081 twice). Use the array position as the row key |
788	+| `form` | string | Filing type | 8 values, below |
789	+| `filed` | string | Date filed | ISO, except one `DD/MM/YYYY`. Not the date the event happened |
790	+| `financial_year` | string or null | `"2016-17"` style | Null on event forms. April to March is assumed (Indian convention), not stated in the data |
791	+
792	+## Fields by form
793	+
794	+| Form (count) | Field | Type | Unit | Meaning and limits |
795	+|---|---|---|---|---|
796	+| Incorporation (1) | `directors` | string[] | | Directors at incorporation |
797	+| | `capital_inr` | number | rupees | "Capital". Authorised or paid-up is not stated |
798	+| Accounts (10) | `unit` | `rupees` \| `lakhs` \| `crores` | | Applies to `revenue` and `profit` of that record only |
799	+| | `revenue` | number | `unit` | Basis (operations or total) not stated |
800	+| | `profit` | number | `unit` | Negative means loss. Before or after tax not stated |
801	+| | `note` | string, only on S1171 | | `"Revised"` |
802	+| Annual return (3) | `shareholders` | number | count | As at that year's return |
803	+| Share allotment (1) | `shares` | number | count | Shares allotted |
804	+| | `raised_inr` | number | rupees | Money raised. May include premium; not the same as capital |
805	+| Loan registered (1), Loan repaid (1) | `lender` | string | | |
806	+| | `amount_inr` | number | rupees | No loan identifier links the two |
807	+| Director left (1), Director joined (1) | `name` | string | | |
808	+
809	+## Units
810	+
811	+| Unit | Rupees |
812	+|---|---|
813	+| rupees | 1 |
814	+| lakhs | 1,00,000 |
815	+| crores | 1,00,00,000 (100 lakhs) |
816	+
817	+## Proposed derived fields (for Phase 3 approval)
818	+
819	+| Field | Type | Rule |
820	+|---|---|---|
821	+| `sourceIndex` | integer | Position in `filings`; the unique key |
822	+| `filedOn` | ISO date | Parsed from `filed`; unparseable raises an issue |
823	+| `revenueInr`, `profitInr` | integer rupees | `value × unit`, without floating-point error |
824	+| `margin` | ratio | `profit / revenue`; absent if revenue is zero or missing |
825	+| `status` | `current` \| `superseded` \| `repeat` | S1171 current, S1166 superseded; the second S1081 row current, the first a repeat |
826	+| `issues` | DQ code[] | See [DATA_ISSUES.md](DATA_ISSUES.md) |
827	+| year `availability` | `reported` \| `missing` | A missing year carries no numbers, not zeros |
828	+
829	+## Not in the dataset
830	+
831	+CIN, registered address, company status, industry, balance sheet, cash flow, tax, share face value, ownership percentages, loan terms or identifiers, event effective dates.
832	diff --git a/docs/DATA_FLOW.md b/docs/DATA_FLOW.md
833	new file mode 100644
834	index 0000000..9558ee1
835	--- /dev/null
836	+++ b/docs/DATA_FLOW.md
837	@@ -0,0 +1,81 @@
838	+# Data flow
839	+
840	+From the filings file to the screen, as built. Companion to [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md). Rules are in [CALCULATION_RULES.md](CALCULATION_RULES.md).
841	+
842	+## Two paths from one file
843	+
844	+```
845	+data/raw/filings.json   (bundled at build time)
846	+│
847	+├── Path A: analysis ─────────────────────────────────────────────
848	+│   validateDataset      ValidRecord[] + rejected + issues
849	+│   normalize            Filing[]  (ISO dates, integer rupees)
850	+│   findDuplicates       distinct filings; repeats remembered by row
851	+│   buildYears           one YearRecord per year, gaps included
852	+│     ├ selectStatement    which version of the accounts counts
853	+│     ├ findScaleOutliers  flags, never changes
854	+│     └ margin, growth     or the reason there is none
855	+│   checkLoans, reconstructBoard, annual-return gaps
856	+│   = FinancialSummary            src/data/dataset.ts
857	+│        │
858	+│   buildStory
859	+│     ├ yearViews          chart, table, year panel
860	+│     ├ buildChartStory    chart summaries, notes, year-on-year rows
861	+│     ├ buildEvents        timeline entries
862	+│     ├ buildChapters      grouping
863	+│     ├ buildIssues        "Check before relying on this"
864	+│     └ headline, opening, record map, filing notes, closing
865	+│   = Story                       src/data/story.ts
866	+│
867	+└── Path B: evidence ─────────────────────────────────────────────
868	+    filingRows             every record as filed, damaged ones included
869	+                           src/data/filings.ts
870	+                           → "All filings" and source panels
871	+```
872	+
873	+Path B exists so the reader sees the original record, not our version of it. It does not require a record to pass validation, so a damaged one is still listed. It takes one thing from Path A: whether repeated rows are identical.
874	+
875	+The two are joined by the **filing ID** (in every timeline entry and issue) and the **row number** (in engine issues and filing notes). The ID is not unique in the file; the row is.
876	+
877	+## What each section reads
878	+
879	+| Section | Reads |
880	+|---|---|
881	+| Opening | `story.headline`, `story.latest`, company name |
882	+| Revenue and profit | `story.years`, `story.charts`, `story.headline.moneyIntro`, event counts from `story.chapters` |
883	+| Timeline | `story.opening`, `story.chapters` |
884	+| Checks | `story.recordMap`, `story.issues`, `story.notes` |
885	+| Summing up | `story.closing` |
886	+| All filings | `filingRows`, `story.filingNotes` |
887	+| Method, header, footer | fixed text, dataset note |
888	+
889	+The only value that changes while the page is open is the selected year: `?year=` → `App` → chart, picker and panel.
890	+
891	+## Timeline dependencies
892	+
893	+- Entries come from `FinancialSummary`: filings (registration, shares, loans, directors), shareholder counts, years (results, revisions, gaps) and loan-order issues.
894	+- A year's results are placed at 31 March of that year; other events at their filing date.
895	+- Filings with an unreadable date are left out of the timeline and listed under smaller notes.
896	+- Chapters depend on the first profitable year and the first missing year.
897	+- Links from the year panel rely on anchors named `events-{year}`.
898	+
899	+## One figure, end to end: FY2023-24 revenue
900	+
901	+1. Filed in `S1239` as a number of lakhs.
902	+2. `validateDataset` accepts the number and unit.
903	+3. `toRupees` moves the decimal point in the text: ₹8,91,000.
904	+4. `selectStatement` picks it as the only accounts for the year.
905	+5. `findScaleOutliers` finds it at least 10 times below both neighbours, so the year is `flagged`.
906	+6. `yearOnYear` withholds growth into and out of the year.
907	+7. `buildStory` turns this into a "Check this" timeline entry, an issue, a filing note and a map cell.
908	+8. The page shows the figure as filed, marked, with `S1239` one click away.
909	+
910	+## Where derived values are made
911	+
912	+| Value | Made in |
913	+|---|---|
914	+| Rupees | `normalization/money.ts` (also restated beside raw records by `data/filings.ts`, using the same function) |
915	+| Growth, comparison, margin | `financial/metrics.ts` |
916	+| Rupee change in profit | `financial/years.ts` |
917	+| Price per share, revision differences, days between loan dates | `narrative/` |
918	+| Chart heights (crore) | `chart/YearBars.tsx`, display only |
919	diff --git a/docs/DATA_ISSUES.md b/docs/DATA_ISSUES.md
920	new file mode 100644
921	index 0000000..4671740
922	--- /dev/null
923	+++ b/docs/DATA_ISSUES.md
924	@@ -0,0 +1,45 @@
925	+# Data issue register
926	+
927	+**Class:** *Confirmed* = visible in the data itself. *Possible* = looks wrong but needs a human to check the original filing. *Gap* = something is absent. *Note* = context that limits interpretation.
928	+**Severity:** how much a reader would be misled if it were ignored.
929	+
930	+| Code | Issue | Records | Class | Severity | Confidence | Treatment | Show on page |
931	+|---|---|---|---|---|---|---|---|
932	+| DQ-01 | Same filing ID twice, identical content | S1081 ×2 | Confirmed | Medium | Confirmed it repeats; cause unknown | Count once, keep both rows | Yes, quietly |
933	+| DQ-02 | Date written `29/10/2019` | S1081 | Confirmed | Low | Confirmed | Parse as day/month/year (29 cannot be a month) | Source view only |
934	+| DQ-03 | Three units: rupees, lakhs, crores | S1014, S1042–S1266 | Confirmed | High if ignored | Confirmed | Convert per record; show original | Source view and a short note |
935	+| DQ-04 | No accounts for 2020-21 | none | Gap | High | Confirmed absent from dataset | Show a labelled gap; no one-year growth across it | Yes |
936	+| DQ-05 | 2021-22 accounts revised | S1166, S1171 | Confirmed | Medium | High that S1171 revises S1166 (same form and year, marked Revised, filed later) | Use S1171; show both and the differences | Yes |
937	+| DQ-06 | 2023-24 figures far below neighbouring years | S1239 | Possible | High | Medium that the unit is wrong | Keep as filed, flag, withhold growth into and out of the year | Yes, prominently |
938	+| DQ-07 | Loan repaid before it was registered | S1190, S1102 | Confirmed (order); cause Possible | High | Order confirmed; cause unknown | Keep dates; say outcome cannot be determined | Yes |
939	+| DQ-08 | Annual returns for only 2016-17, 2017-18, 2022-23 | S1015, S1043, S1205 | Gap | Low | Absent from this dataset, which may be a selection | Show shareholders only for those years | Brief mention |
940	+| DQ-09 | 2019-20 accounts filed 287 days after year end; most others 210–214 | S1129 (S1171, the revision, 259) | Note | Info | Confirmed timing | No claim of lateness | No |
941	+| DQ-10 | ID order disagrees with date order | S1190; also S1129 vs S1130–S1131 | Note | Low | ID numbering rules unknown | Supporting hint for DQ-07 only | No |
942	+| DQ-11 | First year probably shorter than 12 months (incorporation filed 11 July 2016) | S1001, S1014 | Note | Medium | Medium | Label growth from 2016-17 | Yes, as a footnote |
943	+| DQ-12 | Profit basis, revenue basis and event dates are not stated | all | Note | Medium | Confirmed absent | Say "Profit", "Filed on" | Wording |
944	+| DQ-13 | Shareholders 2 → 5 and ₹45 lakh raise cannot be connected or reconciled with capital | S1077, S1205 | Note | Low | Confirmed absent | Report separately; no ownership claims | No |
945	+
946	+**Engine codes** (`src/services`): DQ-01 `repeated-filing`, DQ-02 `date-format`, DQ-03 `mixed-units`, DQ-04 `missing-year`, DQ-05 `revised-accounts`, DQ-06 `scale-outlier`, DQ-07 `loan-order`, DQ-08 `missing-annual-return`, DQ-11 `partial-first-year`. DQ-09, DQ-10, DQ-12 and DQ-13 are notes for readers of this register and are not detected by code.
947	+
948	+## What to verify at source
949	+
950	+1. S1239: the unit and figures in the original 2023-24 accounts.
951	+2. S1190 and S1102: the actual loan and repayment dates, and whether they are the same loan.
952	+3. Whether 2020-21 accounts were filed.
953	+4. Why S1081 appears twice.
954	+5. What S1171 changed and why.
955	+
956	+## Story impact
957	+
958	+- **Safe to say:** revenue was ₹11.25 crore with ₹1.02 crore profit in 2024-25; losses in 2016-17 and 2019-20; revenue up 76.3% from 2022-23 to 2024-25 (two years).
959	+- **Say with a caveat:** growth from 2016-17 (part year); 2019-20 to 2021-22 (+108.2% over two years, gap between).
960	+- **Do not say:** revenue collapsed in 2023-24; the company has an outstanding or a repaid loan; a filing was late or missed; Farah Khan replaced Arvind Rao; the new shares created the new shareholders.
961	+
962	+## Decisions needed
963	+
964	+| # | Question | Recommendation |
965	+|---|---|---|
966	+| A | How to draw FY2023-24 | Plot as filed, with a visible "needs checking" marker and its value written; no rescaling |
967	+| B | Offer a "what if it is crores" view? | Not in the main chart; one sentence in the issue's detail |
968	+| C | Show the 2022-23 → 2024-25 comparison that skips the flagged year? | Yes, labelled "over two years" |
969	+| D | Representative row for S1081 | The ISO-dated row |
970	diff --git a/docs/DESIGN_SYSTEM.md b/docs/DESIGN_SYSTEM.md
971	new file mode 100644
972	index 0000000..c191d8c
973	--- /dev/null
974	+++ b/docs/DESIGN_SYSTEM.md
975	@@ -0,0 +1,104 @@
976	+# Design system: company story
977	+
978	+Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.
979	+
980	+## 1. Where the values come from
981	+
982	+| Source (read 25 Dec 2026) | Used for |
983	+|---|---|
984	+| careers.filesure.in `ds/tokens.css`, `ds/kit.css`, `careers.css` (generated from FileSure's web app styles) | Colours, type steps, spacing, radii, shadows, motion, buttons, chips, header |
985	+| api.filesure.in `tokens.css` ("Source of truth: Filesure Design System.fig") | Confirms brand, rust and text colours; larger spacing steps |
986	+| api.filesure.in `assets/filesure-logo.png`, careers favicon | Logo, favicon |
987	+| Sample company report pages | Source lines under tables, "Calculated" marks, number style |
988	+
989	+**Limit:** filesure.in itself refused automated access, so none of this has been compared with the live company page. Screenshots are still the open item.
990	+
991	+**Labels:** *observed* = copied from the sources. *Proposed* = our extension.
992	+
993	+## 2. Principles
994	+
995	+1. **Every figure carries its filing.** The source reference is the signature element.
996	+2. **Lavender means you can act on it.** Data uses its own colours.
997	+3. **Editorial, not dashboard.** Headline numbers sit on the page; cards are for self-contained objects; sections are separated by space and hairlines.
998	+4. **Doubt is visible and calm.** Words plus icon, never colour alone, no alarm styling for unproven problems.
999	+5. **Little motion.** Hover, press and disclosure only. No entrance or scroll animation. Charts do not animate.
1000	+
````

---

### 15. Claude

*2026-12-25 17:09:13 IST · saved record 37 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1033]`

<!-- copy line=37 part=0 field="input-rest" bytes=162 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 1001,
 "limit": 600
}
```

---

### 16. Tool result

*2026-12-25 17:09:13 IST · saved record 38*

Tool: **Read** · call `[TOOL CALL 1033]`

<!-- copy line=38 part=0.0 field="result" bytes=37207 fenced=1 -->
````text
1001	+## 3. Colour
1002	+
1003	+| Role token | Value | Origin | Contrast on white |
1004	+|---|---|---|---|
1005	+| `--color-text` | #192839 | observed | 14.96 |
1006	+| `--color-text-body` | #545454 | observed | 7.57 |
1007	+| `--color-text-muted` | #6b6e78 | observed | 5.09 |
1008	+| `--color-brand` | #a860b9 | observed | 4.17: large marks and focus outline only |
1009	+| `--color-action` | #864d94 | observed (FileSure's hover) | 6.00 |
1010	+| `--color-action-press` | #6b3d77 | **proposed** | |
1011	+| `--color-action-soft` / `-line` | #f6eff8 / #e4cee9 | observed | |
1012	+| `--color-check` / `-soft` / `-line` | #864606 / #fff6ed / #e4cbb2 | observed rust | |
1013	+| `--color-error` / `-soft` | #b42318 / #fef2f2 | observed | |
1014	+| `--color-surface`, `--color-line` | #fafafa, #e5e7eb | observed | |
1015	+| `--color-revenue` / `profit` / `loss` / `flag` | #3563c9 / #1f8a5b / #b42318 / #b26b00 | observed company-page chart tokens | 5.56 / 4.33 / 6.57 / 4.20 |
1016	+
1017	+**Deliberate differences from FileSure**
1018	+- Filled buttons and links use #864d94, not #a860b9, because white 14px text on #a860b9 is 4.17:1.
1019	+- The focus indicator is a 2px #a860b9 outline. The app's #f2e7f5 ring is too faint to meet 3:1.
1020	+- #777777, #8a8d96 and #a4a4a4 text greys are not used.
1021	+
1022	+Tailwind's default palette is removed, so only token colours exist. Light theme only.
1023	+
1024	+## 4. Type
1025	+
1026	+Geist (text) and Geist Mono (filing IDs, raw fields), self-hosted through Fontsource.
1027	+
1028	+| Class | Phone | From 768px | Weight | Use |
1029	+|---|---|---|---|---|
1030	+| `t-display` | 32 | 40 | 600 | Company name |
1031	+| `t-headline` | 24 | 32 | 600 | Section |
1032	+| `t-title` | 20 | 24 | 600 | Finding |
1033	+| `t-subtitle` | 16 | 16 | 600 | Chart, record |
1034	+| `t-lead` | 18 | 20 | 400 | Plain summary, max 680px |
1035	+| body | 16 | 16 | 400 | Text |
1036	+| `t-small` / `t-caption` | 14 / 12 | 14 / 12 | 400 | Notes / units |
1037	+| `t-figure` | 40 | 56 | 600, tabular | Headline number |
1038	+
1039	+Sizes are in rem. Headings are sentence case, as FileSure writes them (this overrides the Title Case rule in the web guidelines). No all-caps labels above headings.
1040	+
1041	+## 5. Space, width, breakpoints
1042	+
1043	+- 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96 (observed).
1044	+- Section gap 40px on phones, 64px from 768px (proposed). Gutter 16px then 24px.
1045	+- Widths: reading 680, story 960 (proposed), page 1200 (observed). Vary them: text narrow, charts and tables wider.
1046	+- Breakpoints 640, 768, 1024, 1200 (**proposed**, consolidating observed 640, 767, 1024 and the 1200px container).
1047	+
1048	+## 6. Shape and depth
1049	+
1050	+Radii: 6 controls, 10 fields, 14 cards, pill for chips. One card shadow (`0 2px 20px rgba(0,0,0,.04)`); a stronger one only for tooltips.
1051	+
1052	+## 7. Components
1053	+
1054	+| Component | Variants | Rules |
1055	+|---|---|---|
1056	+| `Button` | primary, secondary, soft, ghost; md 40px, lg 48px | One primary per view. 44px hit area on touch |
1057	+| `Card` | panel, aside, check | Do not wrap every item in a card |
1058	+| `Badge`, `StatusBadge` | confirmed, check, revised, missing, asFiled | Fixed words and icons for data status |
1059	+| `SourceRef` | | Filing ID and filed date; opens the raw record in place |
1060	+| `Figure` | | Label, value, note, then status and source |
1061	+| `TextField`, `Select`, `SegmentedControl` | | Visible labels; native controls |
1062	+
1063	+Icons: Lucide, stroke 1.6, 14 to 16px, decorative ones hidden from screen readers (FileSure uses 1.5 to 1.6 line icons).
1064	+
1065	+## 8. Charts
1066	+
1067	+- One measure per chart, one y-axis. Revenue and profit are two charts.
1068	+- Values in ₹ crore on the axis; lists, tables and tooltips use lakh or crore.
1069	+- Round axis steps. The minus sign must be visible.
1070	+- Missing year: keeps its slot, dashed box "n/a", and a written line. Never a zero bar.
1071	+- Doubtful value: plotted as filed, amber hatch, "?" marker, written line. Never rescaled.
1072	+- Loss: below zero, red, and listed as "(loss)".
1073	+- Every chart has a table view. No animation. Bars at most 36px, 4px rounded ends.
1074	+- "Years ending March" assumes the April to March financial year.
1075	+- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
1076	+
1077	+## 9. Voice
1078	+
1079	+Short sentences, plain words, "Filed on" for dates, "Needs checking" for doubt, "Not in the data" for absence.
1080	diff --git a/docs/INTERACTION_SPECIFICATION.md b/docs/INTERACTION_SPECIFICATION.md
1081	new file mode 100644
1082	index 0000000..b3cc12a
1083	--- /dev/null
1084	+++ b/docs/INTERACTION_SPECIFICATION.md
1085	@@ -0,0 +1,91 @@
1086	+# Interaction specification
1087	+
1088	+## Rules for everything
1089	+
1090	+- The answer to each of the seven questions is visible without any interaction. Interaction only adds evidence.
1091	+- Nothing depends on hover.
1092	+- Targets at least 44px on touch. Visible focus outline.
1093	+- Motion: 120ms hover, 180ms open. None under reduced motion. No entrance or scroll animation.
1094	+- Opening something never moves what the reader is looking at.
1095	+
1096	+## State
1097	+
1098	+| State | Default | In the address |
1099	+|---|---|---|
1100	+| Selected year | latest with accounts (2024-25) | `?year=2023-24` (replace, not push) |
1101	+| Linked filing | none | `#filing-S1171` |
1102	+| Filing type filter | All | no |
1103	+| Open disclosures | closed | no |
1104	+
1105	+An unknown year or filing in the address is ignored and the default used.
1106	+
1107	+## Components
1108	+
1109	+### 1. "See what" link (The records)
1110	+Ordinary link to the checks section. Focus moves to its heading.
1111	+
1112	+### 2. Source reference
1113	+- **Trigger:** click, tap, Enter or Space on the button showing filing ID (and filed date where there is room).
1114	+- **Result:** raw record opens in place, with exact rupee values beside the filed values, and a "Show in all filings" link.
1115	+- **Again:** closes. Several may be open.
1116	+- **Screen reader:** button with expanded state, "Source filing S1266".
1117	+- **S1081:** one reference, shows both rows and says they match.
1118	+
1119	+### 3. Year selector
1120	+- Nine radio buttons, one group. One row on wide screens, two rows on phones.
1121	+- Arrow keys move and select. Tab enters and leaves the group.
1122	+- 2020-21 is selectable and explains the gap. 2023-24 carries a "?" in its label, read as "needs checking".
1123	+- Drives the chart highlight and the year panel.
1124	+
1125	+### 4. Charts
1126	+| Input | Behaviour |
1127	+|---|---|
1128	+| Hover | Tooltip: year, value, status. Both charts mark the same year |
1129	+| Click or tap a year column (whole column, not only the bar) | Selects that year |
1130	+| Keyboard | Handled by the year selector, so the charts add no tab stops |
1131	+| Screen reader | Short chart description; values from the table |
1132	+
1133	+Selected year: a lavender band behind its column; bars keep full strength. No tooltip on touch screens.
1134	+
1135	+### 5. Year panel
1136	+- Shows revenue, profit or loss, margin ("calculated"), one sentence, status badges, source references, and a link to that year's events if any.
1137	+- 2021-22 also shows "Original" figures and differences, collapsed under "What changed".
1138	+- 2020-21 shows no numbers and no zeros.
1139	+- Updates announced politely. Keeps a minimum height so the page does not jump.
1140	+- On phones it sits under the year buttons.
1141	+
1142	+### 6. View as table
1143	+Native disclosure under the charts. Columns: year, revenue, profit, margin, status, source.
1144	+
1145	+### 7. Event item
1146	+- Always shows year, one line, and status.
1147	+- Events needing explanation (loan, revision) expand for dates, detail and sources. Simple events show sources directly with no expander.
1148	+
1149	+### 8. Issue (anomaly explanation)
1150	+- Closed: title and status badge.
1151	+- Open, in fixed order: **What we see**, **Why it matters**, **What this page does**, **To confirm**, sources.
1152	+- The 2023-24 item states the crores possibility here only, labelled as a possibility.
1153	+
1154	+### 9. Record map
1155	+- A real table (years by record type) with a symbol and hidden text in each cell: Filed, Revised, Needs checking, Not in the data. A visible key.
1156	+- A cell with a record is a link to that filing; empty cells are not interactive.
1157	+- On phones the table turns: years as rows.
1158	+
1159	+### 10. All filings
1160	+- One control: filing type.
1161	+- Newest first. All 19 rows, including both S1081 rows, each with a note ("Repeat of the row below", "Replaced by S1171").
1162	+- A row expands to the raw record.
1163	+- Arriving by `#filing-…` clears the filter, scrolls to the row, opens it and moves focus there.
1164	+- Result count announced when the filter changes.
1165	+
1166	+## Loading, failure, empty
1167	+
1168	+| Case | Behaviour |
1169	+|---|---|
1170	+| Data | Bundled with the page: no loading spinner, no network error |
1171	+| Chart code (loaded separately) | Fixed-height placeholder; the text answers are already there |
1172	+| Chart fails to load | Table shown in its place, with "The chart could not load. Here are the figures." |
1173	+| A record fails validation in the data layer | Listed in All filings as "Could not be read", excluded from figures, counted in The records |
1174	+| Filter gives no rows | Not reachable (only types present are offered) |
1175	+| JavaScript off | A `noscript` message linking to the source data |
1176	+| Print | All disclosures open; controls hidden |
1177	diff --git a/docs/PRODUCT_REQUIREMENTS.md b/docs/PRODUCT_REQUIREMENTS.md
1178	new file mode 100644
1179	index 0000000..7898960
1180	--- /dev/null
1181	+++ b/docs/PRODUCT_REQUIREMENTS.md
1182	@@ -0,0 +1,108 @@
1183	+# Product requirements: Tarangini Packaging company story
1184	+
1185	+Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.
1186	+
1187	+## 1. Goal
1188	+
1189	+A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.
1190	+
1191	+## 2. Audience
1192	+
1193	+| Reader | Main question |
1194	+|---|---|
1195	+| Owner or business professional | Is it growing and making money? |
1196	+| Lawyer | What changed (directors, loans, shares) and which filing shows it? |
1197	+| CA | What are the exact figures, units and revisions, and what looks wrong? |
1198	+
1199	+No financial or technical knowledge is assumed.
1200	+
1201	+## 3. What the submission has to be
1202	+
1203	+| Expectation | Source |
1204	+|---|---|
1205	+| A public web page built on the supplied static dataset | Master instructions |
1206	+| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
1207	+| Likely discussed in a 30-minute video call ("If we like your project, you choose a time") | Job posting |
1208	+| Explainable and modifiable live | Master instructions |
1209	+| Submission format, required features, judging criteria | **Unknown: in the brief** |
1210	+
1211	+## 4. Mandatory requirements
1212	+
1213	+| ID | Requirement |
1214	+|---|---|
1215	+| M1 | A headline summary in plain language: what the company is, latest revenue and profit, direction over time, and how many data issues exist |
1216	+| M2 | Revenue and profit by financial year, in one comparable unit, with 2020-21 shown as missing, never as zero |
1217	+| M3 | A dated timeline of incorporation, shares, loans, director changes and filings that matter |
1218	+| M4 | Data-quality issues visible on the page, split into "confirmed" and "needs checking" |
1219	+| M5 | Every figure and insight traceable to filing ID, form and filed date, including the original values and unit |
1220	+| M6 | Revised accounts used by default, with the original still visible |
1221	+| M7 | Duplicates counted once, both records still viewable |
1222	+| M8 | Suspicious values shown as filed and flagged; any alternative reading is labelled as a possibility |
1223	+| M9 | No growth figure across a gap or a flagged year without saying why |
1224	+| M10 | A way to see all 19 original records |
1225	+| M11 | Looks and reads like FileSure (tokens in REFERENCE_ANALYSIS.md) |
1226	+| M12 | Works on phone and desktop, by keyboard and screen reader (WCAG 2.2 AA) |
1227	+| M13 | States that the company and figures are fictional, and that this is a take-home project rather than an official FileSure page |
1228	+
1229	+## 5. Optional enhancements (only after M1 to M13)
1230	+
1231	+| ID | Enhancement |
1232	+|---|---|
1233	+| O1 | Deep link to a year or a filing |
1234	+| O2 | Toggle between lakhs and crores |
1235	+| O3 | Show how the chart would look if the flagged FY2023-24 reading were crores, clearly marked as hypothetical |
1236	+| O4 | Print-friendly view for lawyers and CAs |
1237	+| O5 | Download of the normalised data |
1238	+
1239	+Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D or heavy scroll animation.
1240	+
1241	+## 6. Data rules
1242	+
1243	+- Keep raw records unchanged; normalisation produces new objects that point back to them.
1244	+- Store money as integer rupees; format only at display.
1245	+- "Filed on" is not "happened on"; label event dates as filing dates.
1246	+- FY2016-17 starts at incorporation (filed July 2016), so it is likely a part year. Mark growth from it as not like-for-like.
1247	+- Narrative sentences come from fixed templates fed by calculations, with no free text generation.
1248	+- Do not state that a loan is outstanding or closed, or that a filing was late or missed.
1249	+
1250	+## 7. Product and UX risks
1251	+
1252	+| Risk | Why it matters | Response |
1253	+|---|---|---|
1254	+| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "unit needs checking", keep the filed value, keep neighbours readable |
1255	+| Silently "fixing" that value | Breaks the trust rules | M8 |
1256	+| Too many warnings make the company look unreliable | Unfair and noisy | Two severity levels, short wording, detail on demand |
1257	+| Financial jargon | Audience is mixed | Plain labels, lakh/crore with one-line explanation |
1258	+| One-minute target versus showing everything | Overload | Summary first, evidence lower down |
1259	+| Brand purple fails contrast for small text (4.17:1) | Accessibility | Use #864d94 for small text and button fills; #a860b9 for large or decorative use. Confirm visually |
1260	+| Main site not seen | Page may not match the real company profile | Ask for screenshots before visual design |
1261	+| 15 phases against a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
1262	+| Page carrying the FileSure logo mistaken for official | Trust | M13 |
1263	+
1264	+## 8. Tools for later phases
1265	+
1266	+| Role | Choice | Why |
1267	+|---|---|---|
1268	+| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
1269	+| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
1270	+| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
1271	+| React quality | `vercel-react-best-practices` | Required for React by the standards |
1272	+| Final audit | `web-design-guidelines` | Required by the standards |
1273	+| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
1274	+
1275	+Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex and React Native skills (not applicable).
1276	+
1277	+## 9. Recommended approach
1278	+
1279	+1. Data layer first (types, validation, normalisation, calculations, issue detection) with unit tests.
1280	+2. Page built top-down: summary, revenue and profit, timeline, issues, filings.
1281	+3. Static React + TypeScript + Vite site with Tailwind reading FileSure's tokens; Recharts for the chart; dataset bundled locally so the page does not depend on the source URL.
1282	+4. Test, audit, deploy to a static host.
1283	+
1284	+## 10. Open questions
1285	+
1286	+1. What does the brief require? (Please paste or save it.)
1287	+2. When did the 72-hour window start?
1288	+3. Can you share screenshots of filesure.in: home, About, one company page including its financials?
1289	+4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
1290	+5. Does "profit" mean profit after tax? Default: label it "Profit" and do not say which.
1291	diff --git a/docs/REFERENCE_ANALYSIS.md b/docs/REFERENCE_ANALYSIS.md
1292	new file mode 100644
1293	index 0000000..a3de33f
1294	--- /dev/null
1295	+++ b/docs/REFERENCE_ANALYSIS.md
1296	@@ -0,0 +1,122 @@
1297	+# Reference analysis
1298	+
1299	+Inspected 25 December 2026 (Phase 1).
1300	+
1301	+## 1. What was and was not accessible
1302	+
1303	+| Source | Result | Consequence |
1304	+|---|---|---|
1305	+| careers.filesure.in/project (brief) | HTTP 401, "Open your link again. Use the link in your email" | **Brief not read** |
1306	+| filesure.in home and About | HTTP 403 (Cloudflare challenge), for both a script request and the live page fetcher. Not bypassed | **Main site, its company page and About page not seen** |
1307	+| careers.filesure.in (home, job posting, stylesheets, logo, font) | Open | Primary design evidence |
1308	+| Three sample report pages published on the careers home | Open | Evidence for how FileSure presents company data |
1309	+| Public web search | Thin third-party listings | Little usable beyond scale figures |
1310	+| filings.json | Open (200) | Fully profiled, section 6 |
1311	+
1312	+Nothing below describes the layout or navigation of filesure.in company pages from direct observation.
1313	+
1314	+## 2. Design tokens (observed)
1315	+
1316	+Source: `https://careers.filesure.in/public/ds/tokens.css`. Its header says it is generated from the main web app's styles (`apps/web/src/styles/`), so these are FileSure's own values. It is a copy published on the careers site, so it could lag the live product.
1317	+
1318	+**Colour**
1319	+
1320	+| Token | Value | Role | Contrast on white |
1321	+|---|---|---|---|
1322	+| `--lavender-500` (`--brand`) | #a860b9 | Brand, primary button | 4.17 (below 4.5) |
1323	+| `--lavender-600` | #864d94 | Hover, links | 6.00 |
1324	+| `--lavender-200` / `300` / `400` | #f6eff8 / #f2e7f5 / #e4cee9 | Tints, soft button, focus ring | decorative |
1325	+| `--rust-500` | #a75707 | Secondary, warning chip text | 5.24 |
1326	+| `--text-primary` | #192839 | Headings, figures | 14.96 |
1327	+| `--text-secondary` | #545454 | Body | 7.57 |
1328	+| `--text-muted` | #6b6e78 | Labels | 5.09 |
1329	+| `--text-faint` | #777777 | Faint text | 4.48 (below 4.5) |
1330	+| `--text-note` / `--text-hint` | #8a8d96 / #a4a4a4 | By-lines, hints | 3.32 / 2.49 (fail) |
1331	+| `--surface-1`, `--border` | #fafafa, #e5e7eb | Surfaces, lines | n/a |
1332	+| `--chart-green` / `blue` / `amber` / `red` | #1f8a5b / #3563c9 / #b26b00 / #b42318 | Company-page chart series | 4.33 / 5.56 / 4.20 / 6.57 |
1333	+| `--ink-bg` | #0a0d12 | Footer band | n/a |
1334	+
1335	+Contrast ratios were computed from the hex values (WCAG 2.x formula).
1336	+
1337	+**Type**
1338	+- Geist for text, Geist Mono for identifiers and code.
1339	+- Data-page scale (size/line): 12/18, 14/20, 16/24, 20/26, 24/32, 32/38. Weights 400 to 700.
1340	+- Display tracking -0.02em. Company name is medium weight 24px; section titles 20px.
1341	+
1342	+**Shape, space, motion**
1343	+- Radii: 6px controls, 10px company-page fields, 14px cards, pill chips.
1344	+- Spacing on a 4px grid: 4, 8, 12, 16, 24, 32, 40, 48.
1345	+- Shadow: `0 2px 20px rgba(0,0,0,.04)` on cards. Focus ring `0 0 0 3px #f2e7f5`.
1346	+- Hover 120ms, open 180ms, move 200ms, reveal 240ms, `cubic-bezier(0.23,1,0.32,1)`; all reduced to 1ms under reduced motion.
1347	+
1348	+**Logo:** `/public/logo-dark.png`, lavender mark and wordmark, shown at 163×24.
1349	+
1350	+**Second source (read in Phase 4):** `https://api.filesure.in/tokens.css` names "Filesure Design System.fig" as its source. Lavender 500/600, rust 500 and text #192839 match the careers tokens, so these are confirmed. Its other greys differ slightly (#717171, #828282), and it loads an extra "Iris" purple (#8A2BB2) only as an override on its own marketing page. Iris is not used here.
1351	+
1352	+Neither source defines a dark theme.
1353	+
1354	+## 3. Components and navigation (careers site)
1355	+
1356	+- Header: 60px, white, bottom hairline, logo left, pill text links, one primary button. The stylesheet states this is the same bar as filesure.in's header.
1357	+- Footer: ink band, logo and line "Instant access to business intelligence", ruled columns, company name and CIN.
1358	+- Buttons (`kit.css`): primary, secondary, soft, ghost; 32px high (40px large); scale 0.97 on press.
1359	+- Chips: 24px pill; neutral, success, error, warning, brand.
1360	+- The token file's comments mention company-page features we have not seen: an identity band with an "Active" badge, a sticky identity bar, an "On this page" side navigation, an Overview tab, financial charts and an export button. Treat as hints to verify, not as a spec.
1361	+
1362	+## 4. How FileSure presents company data (sample report, Reliance Industries)
1363	+
1364	+- Cover: company name, CIN in monospace, status chips, two key–value panels, then "Five years at a glance" with a "vs year before" column.
1365	+- Financials: the unit is stated once in the table's first header cell ("₹ crore"), newest year on the left, figures right-aligned with Indian digit grouping.
1366	+- Plain-language group names: "What the company owns", "How it is funded".
1367	+- Derived values carry a "Calculated" tag.
1368	+- **Every table ends with a "Source:" line** naming the form, filing dates and numbered filing references.
1369	+- Negative values use a minus sign and red. Missing values show a dash.
1370	+- Dates read "8 May, 1973" or "23 Mar, 2022".
1371	+- A footer states when data was collected and that it should be checked against the cited filing.
1372	+
1373	+The sample is a PDF report, not the web company page.
1374	+
1375	+## 5. Content tone
1376	+
1377	+Short, plain, concrete. The careers page lists "Say it plainly: short, clear words" and "Finish what you start: done means live and checked". Its headline: "We read every Indian company's records, so nobody else has to."
1378	+
1379	+## 6. Dataset profile (computed from filings.json)
1380	+
1381	+The file states: **"This company and every figure are made up."**
1382	+
1383	+19 records: 10 Accounts, 3 Annual returns, 1 each of Incorporation, Share allotment, Loan registered, Loan repaid, Director left, Director joined. 10 account records reduce to 8 financial years.
1384	+
1385	+**Accounts, converted to rupees** (1 lakh = 100,000; 1 crore = 10,000,000)
1386	+
1387	+| Filing | Year | Filed unit | Revenue (₹) | Profit (₹) | Margin |
1388	+|---|---|---|---|---|---|
1389	+| S1014 | 2016-17 | rupees | 18,40,000 | -3,10,000 | -16.8% |
1390	+| S1042 | 2017-18 | lakhs | 96,40,000 | 4,10,000 | 4.3% |
1391	+| S1081 (×2) | 2018-19 | lakhs | 2,14,70,000 | 18,20,000 | 8.5% |
1392	+| S1129 | 2019-20 | lakhs | 1,98,30,000 | -22,60,000 | -11.4% |
1393	+| none | 2020-21 | | not in dataset | not in dataset | |
1394	+| S1166 | 2021-22 original | lakhs | 4,02,90,000 | 31,50,000 | 7.8% |
1395	+| S1171 | 2021-22 revised | lakhs | 4,12,90,000 | 29,80,000 | 7.2% |
1396	+| S1204 | 2022-23 | crores | 6,38,00,000 | 54,00,000 | 8.5% |
1397	+| S1239 | 2023-24 | lakhs | 8,91,000 (as filed) | 77,000 (as filed) | 8.6% |
1398	+| S1266 | 2024-25 | lakhs | 11,24,60,000 | 1,02,30,000 | 9.1% |
1399	+
1400	+**Confirmed from the data itself**
1401	+1. S1081 appears twice. All fields match except the date format (`29/10/2019` and `2019-10-29`, the same day).
1402	+2. Three different units are used: rupees, lakhs, crores.
1403	+3. There are no accounts for 2020-21.
1404	+4. FY2021-22 has two versions; the later one is marked "Revised" (revenue +₹10 lakh, profit -₹1.7 lakh).
1405	+5. The loan repayment (S1190) is dated 30 June 2019, before the loan registration (S1102, 20 January 2020) for the same lender and amount.
1406	+
1407	+**Possible anomalies needing human verification**
1408	+1. S1239 (FY2023-24): taken as filed, revenue falls 98.6% and then rises about 126 times. Reading the figures as crores gives ₹8.91 crore, a plausible scale. (The margin is the same in any unit, so it is not evidence.) A wrong unit label is possible but **not proven**.
1409	+2. S1190: could be a wrong year (its ID sits between filings from late 2022 and 2023), or a repayment of an earlier loan that is not in the dataset.
1410	+3. Annual returns exist only for 2016-17, 2017-18 and 2022-23. The dataset may be a sample, so absence is not proof of non-filing.
1411	+4. S1129 (FY2019-20) is filed in January 2021, later in the year than the other accounts. No lateness claim should be made.
1412	+
1413	+**Other facts**
1414	+- Incorporated (filed) 11 July 2016; directors Meera Joshi and Arvind Rao; capital ₹1,00,000.
1415	+- 15 February 2019: 15,000 shares, ₹45,00,000 raised (₹300 per share, calculated).
1416	+- 2 December 2020: Arvind Rao left, Farah Khan joined.
1417	+- Shareholders: 2 (2016-17, 2017-18), 5 (2022-23).
1418	+- Not in the dataset: CIN, address, status, balance sheet, the meaning of "profit" (before or after tax), event effective dates.
1419	diff --git a/docs/TECHNICAL_ARCHITECTURE.md b/docs/TECHNICAL_ARCHITECTURE.md
1420	new file mode 100644
1421	index 0000000..ad89ecc
1422	--- /dev/null
1423	+++ b/docs/TECHNICAL_ARCHITECTURE.md
1424	@@ -0,0 +1,134 @@
1425	+# Technical architecture
1426	+
1427	+What the repository contains as of 25 December 2026, updated after the pre-Phase 10 fixes. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).
1428	+
1429	+## 1. In one paragraph
1430	+
1431	+A static, client-only React page. The filings file is bundled into the JavaScript at build time. Pure TypeScript functions turn it into a financial summary, then into the page's words. React components display that result. There is no server, database, router, state library, environment variable or external API call.
1432	+
1433	+## 2. Stack
1434	+
1435	+| Concern | Choice |
1436	+|---|---|
1437	+| UI | React 19, TypeScript 6 (`strict`, `noUncheckedIndexedAccess`) |
1438	+| Build | Vite 8 |
1439	+| Styling | Tailwind 4, with design tokens in `src/styles/tokens.css` |
1440	+| Charts | Recharts 3, loaded on demand |
1441	+| Icons, fonts | lucide-react; Geist and Geist Mono, self-hosted through Fontsource |
1442	+| Tests | Vitest 5; browser checks with playwright-core (installed Edge) and axe |
1443	+| Lint | ESLint 10, typescript-eslint, react-hooks |
1444	+
1445	+## 3. Structure
1446	+
1447	+```
1448	+data/raw/filings.json      original data, never edited
1449	+src/data/                  types (models.ts) and the three build-once values:
1450	+                           financialSummary, story, filingRows
1451	+src/services/validation/   is each record usable?
1452	+src/services/normalization/ dates to ISO, money to integer rupees
1453	+src/services/financial/    duplicates, version choice, years, growth, summary
1454	+src/services/anomalies/    scale outliers, loan order, board consistency
1455	+src/services/narrative/    plain-English sentences, timeline, chapters, issues
1456	+src/components/story/      page sections
1457	+src/components/ui/         small shared pieces
1458	+src/components/chart/      the one chart component and its theme
1459	+src/lib/                   formatting and class names
1460	+src/preview/               design system page (second build entry)
1461	+tests/unit/                unit tests and an independent expected-value script
1462	+scripts/audit/             dataset audit generator and verifier
1463	+scripts/qa/                browser checks
1464	+```
1465	+
1466	+**Dependency direction:** components → data → services. Services import no React, components or bundled data, so they can be tested with any input. Components import only types from services.
1467	+
1468	+## 4. React and components
1469	+
1470	+- `App.tsx` lays out the sections and owns the only shared state: the selected year, mirrored to `?year=` in the address.
1471	+- Local state: filing filter and open rows (`Filings`), source panel open (`SourceRef`), narrow-chart labels (`YearBars`).
1472	+- Expandable content mostly uses native `<details>`, which gives keyboard and screen-reader behaviour for free.
1473	+- Two places use the DOM directly: "Open all / Close all" in the timeline, and opening everything before printing.
1474	+- Links to `#filing-ID` are picked up by one document-level listener in `Filings`, so any section can link to a record without passing callbacks.
1475	+- `story`, `filingRows` and the timeline anchors are computed once when their module loads.
1476	+
1477	+## 5. Calculation and narrative boundaries
1478	+
1479	+| Layer | May do | Must not do |
1480	+|---|---|---|
1481	+| Validation | drop unusable fields, reject records, report | guess or repair values |
1482	+| Normalization | convert units and dates exactly | round, assume a unit |
1483	+| Financial | choose versions, compare years, flag | change a filed figure |
1484	+| Narrative | word the results | state a cause |
1485	+| Components | format and lay out | calculate financial facts |
1486	+
1487	+The year panel once calculated margin itself (risk R3); since Phase 9 it shows the engine’s value.
1488	+
1489	+## 6. Types and validation
1490	+
1491	+- Runtime validation is hand-written (`validate.ts`); there is no schema library.
1492	+- `ValidRecord` → `Filing` → `YearRecord` → `FinancialSummary` → `Story` are all typed.
1493	+- `src/data/filings.ts` lists every record without requiring it to pass validation, and tolerates damaged ones.
1494	+- A few non-null assertions (`!`) in the narrative code rely on rules enforced elsewhere (risk R4).
1495	+
1496	+## 7. Errors and missing data
1497	+
1498	+- Money that is absent is `null` throughout, shown as "—", "No figures" or "n/a", never zero.
1499	+- A rejected or incomplete record becomes an issue with its row number.
1500	+- No growth figure is produced across a gap or to or from a flagged year; the reason travels with the result.
1501	+- `ChartBoundary` replaces a failed chart with the figures table.
1502	+- `PageBoundary` replaces a page that fails while drawing with a message and a link to the source.
1503	+- A failure while the data loads happens before React starts, so the boundary cannot catch it. The static message in `index.html` stays instead.
1504	+
1505	+## 8. Testing
1506	+
1507	+| Kind | What it covers | How to run |
1508	+|---|---|---|
1509	+| Unit (130) | parsing, rules, summary against an independent Python calculation, narrative, charts, evidence views, every field of every record damaged in turn, format, colour contrast | `npm test` |
1510	+| Coverage | of the files the tests load: 99% lines, 89% branches | `npx vitest run --coverage` |
1511	+| Browser | layout at six widths, axe, touch targets, keyboard, deep links, chart failure | build, `npm run preview`, then `node scripts/qa/check-story.mjs` |
1512	+| Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |
1513	+
1514	+The coverage figure does **not** include components; they are only exercised by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.
1515	+
1516	+## 9. Responsive design and accessibility
1517	+
1518	+- Mobile-first utilities; main layout changes at 48rem and 64rem. Three container widths (680, 960, 1200px).
1519	+- The record map is transposed on phones so nothing scrolls sideways; the filings list reflows into two lines.
1520	+- Touch targets reach 44px through `.hit-area` and `pointer-coarse` rules.
1521	+- Skip link, visible focus outline, reduced-motion override, heading order, `aria-live` announcement of the chosen year.
1522	+- Charts have a table alternative; status is shown by icon or word as well as colour.
1523	+- Colour contrast of the tokens is unit-tested.
1524	+- Light theme only.
1525	+
1526	+## 10. Build, deployment, configuration
1527	+
1528	+- `npm run build` runs the type check, then builds two pages: `index.html` and `design-system.html`.
1529	+- Gzipped JavaScript: about 85 kB for the page, plus 119 kB for charts, loaded on demand.
1530	+- No environment variables or secrets. Both pages are `noindex`.
1531	+- `npm audit` reports no vulnerabilities.
1532	+- **Not deployed, and no deployment configuration.** Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
1533	+- Developed on Node 24.19; no version is pinned in `package.json`.
1534	+
1535	+## 11. Risks
1536	+
1537	+The audit's risks R1 to R5 are closed. None of R1 to R4 occurred with the real file.
1538	+
1539	+| # | Was | Resolution |
1540	+|---|---|---|
1541	+| R1 | A damaged record could crash the filings list and blank the page | The list tolerates any record; a page boundary and a static fallback were added |
1542	+| R2 | Repeated IDs were always called "the same" | The wording follows the duplicate check |
1543	+| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
1544	+| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
1545	+| R5 | Not a git repository | Initialised, files staged |
1546	+
1547	+Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.
1548	+
1549	+**Still true:** a filing whose date cannot be read is left out of the timeline (it stays in the filings list and is noted).
1550	+
1551	+### Optional
1552	+
1553	+- Component tests, and an npm script that builds, serves and runs the browser checks.
1554	+- A README and a deployment target.
1555	+- Leave `design-system.html` out of the production build, if it should not be public.
1556	+- Pin the Node version.
1557	+- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
1558	+- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
1559	diff --git a/docs/USER_JOURNEYS.md b/docs/USER_JOURNEYS.md
1560	new file mode 100644
1561	index 0000000..c5662f4
1562	--- /dev/null
1563	+++ b/docs/USER_JOURNEYS.md
1564	@@ -0,0 +1,54 @@
1565	+# User journeys
1566	+
1567	+These are design assumptions, not research with real users.
1568	+
1569	+## J1. Business owner, first visit, phone (30 to 60 seconds)
1570	+
1571	+| Step | Sees or does | Learns |
1572	+|---|---|---|
1573	+| 1 | Name and identity line | Who: a private company incorporated 2016, fictional data |
1574	+| 2 | Opening sentence | Profitable in 2024-25: ₹1.02 crore on ₹11.25 crore |
1575	+| 3 | Direction | Growing over two years, with one doubtful year |
1576	+| 4 | Profit record | Two loss years |
1577	+| 5 | The records | Something needs checking |
1578	+| 6 | Scrolls to charts | The shape: rise, dip, gap, rise |
1579	+
1580	+**Done when:** without tapping, they can say latest revenue, whether it is profitable, and that one figure is doubtful (C1, C2).
1581	+
1582	+## J2. Chartered accountant checking figures, desktop
1583	+
1584	+1. Reads the answer, follows "See what" to the checks.
1585	+2. Opens "2023-24 figures look far too small": sees filed values, unit, and what would need verifying.
1586	+3. Opens the source reference S1239: raw fields `unit: "lakhs"`, `revenue: 8.91`.
1587	+4. Selects 2021-22: panel shows revised figures and the original side by side.
1588	+5. In All filings, filters to Accounts and confirms 10 rows for 8 years.
1589	+
1590	+**Done when:** each figure reaches its raw record in two actions or fewer (T1), and can be quoted by filing ID.
1591	+
1592	+## J3. Lawyer looking for changes, desktop or tablet
1593	+
1594	+1. Jumps to What happened.
1595	+2. Reads director change (2020-21) and opens S1130 and S1131.
1596	+3. Opens the loan item: repayment filed 30 June 2019, registration 20 January 2020, with possible explanations.
1597	+4. Copies the page address for the filing to send a colleague.
1598	+
1599	+**Done when:** dates, names and references are found, and the page does not assert whether the loan is open.
1600	+
````

---

### 17. Claude

*2026-12-25 17:09:13 IST · saved record 39 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1034]`

<!-- copy line=39 part=0 field="input-rest" bytes=162 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 1601,
 "limit": 900
}
```

---

### 18. Tool result

*2026-12-25 17:09:13 IST · saved record 40*

Tool: **Read** · call `[TOOL CALL 1034]`

<!-- copy line=40 part=0.0 field="result" bytes=56677 fenced=1 -->
````text
1601	+## J4. Keyboard and screen reader user
1602	+
1603	+1. Skip link to the content.
1604	+2. Headings list gives the seven sections in order.
1605	+3. Opening sentence and three answers are plain text, read in order.
1606	+4. Charts: moves to the year buttons; arrow keys change the year; the panel change is announced once. "View as table" gives every value.
1607	+5. Status is read as words ("Needs checking").
1608	+
1609	+**Done when:** nothing available by pointer is missing by keyboard (U2, U4).
1610	+
1611	+## J5. Sceptical visitor: "Can I trust this?"
1612	+
1613	+1. Sees the fictional-data line at the top.
1614	+2. Reads the record map: what exists, year by year.
1615	+3. Reads How we read these filings.
1616	+4. Spot-checks any figure through its source reference.
1617	+
1618	+**Done when:** they can tell a confirmed problem from a suspected one (T3).
1619	diff --git a/docs/UX_ARCHITECTURE.md b/docs/UX_ARCHITECTURE.md
1620	new file mode 100644
1621	index 0000000..dc8d4fe
1622	--- /dev/null
1623	+++ b/docs/UX_ARCHITECTURE.md
1624	@@ -0,0 +1,180 @@
1625	+# UX architecture: company story page
1626	+
1627	+Status: proposed in Phase 5, for review. Figures are from [DATASET_AUDIT.md](DATASET_AUDIT.md). Behaviour is in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md), reader paths in [USER_JOURNEYS.md](USER_JOURNEYS.md).
1628	+
1629	+## 1. The idea
1630	+
1631	+**Say the answer in a sentence, then let the reader check it.** The page opens with what a knowledgeable person would tell you, not a row of metric tiles. Everything below is evidence for it, and every figure carries its filing reference.
1632	+
1633	+One page, one column of reading, no tabs, no side navigation.
1634	+
1635	+## 2. Structure
1636	+
1637	+| # | Section (heading on page) | Answers | Width | Weight |
1638	+|---|---|---|---|---|
1639	+| 0 | Header: FileSure logo, "Company story" | | page | |
1640	+| 1 | Opening: name, identity line, the answer in a sentence | 1, 2 | reading | largest type |
1641	+| 2 | Three short answers: Direction, Profit record, The records | 2, 3, 7 | story | the 30-second read |
1642	+| 3 | Revenue and profit | 2, 3, 4 | story | main visual |
1643	+| 4 | What happened | 4, 5 | reading | quiet list |
1644	+| 5 | Check before relying on this | 6, 7 | story | tinted, calm |
1645	+| 6 | All filings | 7 | story | dense, reference |
1646	+| 7 | How we read these filings (and footer) | 7 | reading | small |
1647	+
1648	+Questions: 1 who, 2 financial position, 3 growing or declining, 4 over the years, 5 events, 6 needs attention, 7 reliability.
1649	+
1650	+**Choices made**
1651	+- "Executive summary" and "financial highlights" are one thing (sections 1 and 2), so no figure is repeated in two styles.
1652	+- "Year-by-year narrative" lives beside the chart (money). "What happened" holds events only. Neither repeats the other.
1653	+- "Filing source explorer" is section 6; "methodology and disclosures" is section 7.
1654	+- No reliability score. A score would be invented. We show which years have records and what is wrong with them.
1655	+- No short/exact number switch: short form in text, exact rupees wherever a filing is opened.
1656	+
1657	+**As built (Phase 8).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, check this), and a "Summing up" section follows it. Where the wireframes below differ, the built page is current.
1658	+
1659	+## 3. Wireframes
1660	+
1661	+### Desktop (1280px)
1662	+
1663	+```
1664	+┌──────────────────────────────────────────────────────────────────────────┐
1665	+│ FILESURE │ Company story                                                 │
1666	+├──────────────────────────────────────────────────────────────────────────┤
1667	+│          Tarangini Packaging Private Limited                             │
1668	+│          Incorporated 2016 · Figures and company are fictional           │
1669	+│                                                                          │
1670	+│          In 2024-25 it made ₹1.02 crore profit                           │
1671	+│          on ₹11.25 crore of revenue.                                     │
1672	+│          About ₹9 of every ₹100 was profit.            [S1266]           │
1673	+│                                                                          │
1674	+│     ─────────────────────────────────────────────────────────────        │
1675	+│     Direction            Profit record          The records              │
1676	+│     Revenue up 76%       Profit in 6 of 8       2 things need checking   │
1677	+│     over two years,      reported years.        and 1 year is missing.   │
1678	+│     from ₹6.38 crore.    Losses in 2016-17      See what →               │
1679	+│     [S1204][S1266]       and 2019-20.                                    │
1680	+├──────────────────────────────────────────────────────────────────────────┤
1681	+│     Revenue and profit                                                   │
1682	+│     ┌ Revenue (₹ crore) ─────────────┐  ┌ 2024-25 ────────────────┐      │
1683	+│     │  ▁ ▂ ▃ ▃ ┆n/a┆ ▅ ▆  ?  █     │  │ Revenue  ₹11.25 crore   │      │
1684	+│     ├ Profit or loss (₹ crore) ──────┤  │ Profit   ₹1.02 crore    │      │
1685	+│     │  ▪ ▁ ▂ ▼ ┆n/a┆ ▃ ▅  ?  █     │  │ Margin   9.1%           │      │
1686	+│     └────────────────────────────────┘  │ One sentence.           │      │
1687	+│     (17)(18)(19)(20)(21)(22)(23)(24)(25)│ [S1266 filed 30 Oct 25] │      │
1688	+│     View as table                       └─────────────────────────┘      │
1689	+├──────────────────────────────────────────────────────────────────────────┤
1690	+│          What happened                                                   │
1691	+│          2016-17  ● Company incorporated, 2 directors          [S1001]   │
1692	+│          2018-19  ● Raised ₹45 lakh by issuing shares          [S1077]   │
1693	+│          2019-20  ● Loan records disagree on dates   ? check  ▸          │
1694	+│          2020-21  ● One director left, one joined      [S1130][S1131]    │
1695	+│                   ○ No accounts for this year in the data                │
1696	+│          2021-22  ● Accounts revised                  ▸                  │
1697	+│          2022-23  ● 5 shareholders, up from 2                  [S1205]   │
1698	+├──────────────────────────────────────────────────────────────────────────┤
1699	+│     Check before relying on this                                         │
1700	+│     Record map   17   18   19   20   21   22   23   24   25             │
1701	+│       Accounts   ■    ■    ■    ■    □    ◆    ■    ?    ■              │
1702	+│       Annual ret ■    ■    □    □    □    □    ■    □    □              │
1703	+│     ▸ 2023-24 figures look far too small              Needs checking     │
1704	+│     ▸ Loan repaid before it was registered            Needs checking     │
1705	+│     ▸ No accounts for 2020-21                         Not in the data    │
1706	+│     ▸ Smaller notes (4)                                                  │
1707	+├──────────────────────────────────────────────────────────────────────────┤
1708	+│     All filings (19 records)                       Type: [All types ▾]   │
1709	+│     Filed       Form       Year      Ref     Note                        │
1710	+│     11 Jul 2016 Incorp.    —         S1001                           ▸   │
1711	+├──────────────────────────────────────────────────────────────────────────┤
1712	+│          How we read these filings · disclosures                         │
1713	+└──────────────────────────────────────────────────────────────────────────┘
1714	+```
1715	+
1716	+### Phone (390×844, first screen)
1717	+
1718	+```
1719	+┌────────────────────────────┐
1720	+│ FILESURE │ Company story   │
1721	+│                            │
1722	+│ Tarangini Packaging        │
1723	+│ Private Limited            │
1724	+│ Incorporated 2016          │
1725	+│ Fictional company and data │
1726	+│                            │
1727	+│ In 2024-25 it made         │
1728	+│ ₹1.02 crore profit on      │
1729	+│ ₹11.25 crore of revenue.   │
1730	+│ [S1266]                    │
1731	+│ ────────────────────────── │
1732	+│ Direction                  │
1733	+│ Revenue up 76% over two    │
1734	+│ years                      │
1735	+│ Profit record              │
1736	+│ Profit in 6 of 8 years     │
1737	+│ The records                │
1738	+│ 2 to check, 1 year missing │
1739	+└────────────────────────────┘
1740	+```
1741	+
1742	+Below the fold on a phone:
1743	+
1744	+```
1745	+Revenue and profit
1746	+  [ revenue chart, full width ]
1747	+  [ profit chart, full width  ]
1748	+  [17][18][19][20][21]      ← year buttons, two rows, 44px
1749	+  [22][23][24][25]
1750	+  ┌ selected year panel ┐
1751	+What happened        (single column, year as a subheading)
1752	+Check before relying on this
1753	+  record map turns sideways: one row per year, two columns
1754	+All filings          (table becomes a list of rows)
1755	+How we read these filings
1756	+```
1757	+
1758	+## 4. Words on the page
1759	+
1760	+All sentences come from fixed templates filled by the data layer. A template is skipped if its inputs are missing or flagged.
1761	+
1762	+**Opening:** "In {latest year} it made {profit} profit on {revenue} of revenue." A loss reads "it lost {amount}". Then: "About ₹{margin} of every ₹100 was profit."
1763	+
1764	+**Three answers**
1765	+
1766	+| Label | Sentence | Why this wording |
1767	+|---|---|---|
1768	+| Direction | Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking. | A one-year change would rest on the doubtful 2023-24 figure |
1769	+| Profit record | Profit in 6 of 8 reported years. Losses in 2016-17 and 2019-20. | "Reported" excludes the missing year |
1770	+| The records | 2 things need checking and 1 year is missing. | Count of issues, no score |
1771	+
1772	+**Year panel sentences**
1773	+
1774	+| Year | Sentence |
1775	+|---|---|
1776	+| 2016-17 | First year, probably shorter than 12 months. Made a loss. |
1777	+| 2017-18 | First profit. Revenue ₹96.4 lakh, up from ₹18.4 lakh in the shorter first year. |
1778	+| 2018-19 | Revenue more than doubled, up 122.7%. |
1779	+| 2019-20 | Revenue fell 7.6% and the company made a loss of ₹22.6 lakh. |
1780	+| 2020-21 | No accounts for this year in the data. |
1781	+| 2021-22 | Back to profit. Revenue about double 2019-20 (+108.2% over two years). Figures are from revised accounts. |
1782	+| 2022-23 | Revenue up 54.5% to ₹6.38 crore. |
1783	+| 2023-24 | Filed as ₹8.91 lakh, far below the years either side. Treat with caution. |
1784	+| 2024-25 | Highest revenue and profit reported. Up 76.3% on 2022-23. |
1785	+
1786	+**Events:** wording must not claim more than the filing. "One director left, one joined" (not "replaced"). "Loan records disagree on dates" (not "loan repaid"). Dates are labelled "Filed".
1787	+
1788	+**Grouping rule for events:** a record with a financial year sits in that year; any other sits in the April-to-March year containing its filing date.
1789	+
1790	+## 5. Visual references
1791	+
1792	+- FileSure report: "Source:" under every table, "Calculated" marks, plain group names ("What the company owns"). We follow the same habits.
1793	+- Design system preview (`/design-system.html`): the components used here. One change: on the story page the two charts stack, so years line up.
1794	+
1795	+## 6. Signature and restraint
1796	+
1797	+The memorable elements are the opening sentence and the **record map**, a small grid showing which years have which records. Everything else is plain type, hairlines and two charts. No decorative imagery, no scroll effects.
1798	+
1799	+## 7. Open points for review
1800	+
1801	+1. Is the three-answer row right, or should revenue and profit appear as large numbers instead?
1802	+2. Events oldest first (story order). FileSure tables run newest first. "All filings" follows FileSure.
1803	+3. Should the record map appear higher, next to "The records"?
1804	+4. The brief may require sections not listed here.
1805	diff --git a/eslint.config.js b/eslint.config.js
1806	new file mode 100644
1807	index 0000000..84f5d20
1808	--- /dev/null
1809	+++ b/eslint.config.js
1810	@@ -0,0 +1,13 @@
1811	+import js from '@eslint/js'
1812	+import reactHooks from 'eslint-plugin-react-hooks'
1813	+import globals from 'globals'
1814	+import tseslint from 'typescript-eslint'
1815	+
1816	+export default tseslint.config(
1817	+  { ignores: ['dist'] },
1818	+  js.configs.recommended,
1819	+  ...tseslint.configs.recommended,
1820	+  reactHooks.configs.flat.recommended,
1821	+  { files: ['src/**', 'tests/**'], languageOptions: { globals: globals.browser } },
1822	+  { files: ['scripts/**'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
1823	+)
1824	diff --git a/index.html b/index.html
1825	new file mode 100644
1826	index 0000000..c533523
1827	--- /dev/null
1828	+++ b/index.html
1829	@@ -0,0 +1,24 @@
1830	+<!doctype html>
1831	+<html lang="en">
1832	+  <head>
1833	+    <meta charset="utf-8" />
1834	+    <meta name="viewport" content="width=device-width, initial-scale=1" />
1835	+    <meta name="robots" content="noindex" />
1836	+    <meta name="theme-color" content="#ffffff" />
1837	+    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
1838	+    <title>Tarangini Packaging Private Limited: company story</title>
1839	+    <link rel="icon" href="/favicon.png" type="image/png" />
1840	+  </head>
1841	+  <body>
1842	+    <noscript>
1843	+      <p>This page needs JavaScript. You can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.</p>
1844	+    </noscript>
1845	+    <div id="root">
1846	+      <!-- Replaced when the page draws. It stays if the data fails while loading, before React can catch it. -->
1847	+      <p style="padding: 2rem 1rem; text-align: center">
1848	+        Loading the company story. If nothing appears, you can read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
1849	+      </p>
1850	+    </div>
1851	+    <script type="module" src="/src/main.tsx"></script>
1852	+  </body>
1853	+</html>
1854	diff --git a/package.json b/package.json
1855	new file mode 100644
1856	index 0000000..fe84298
1857	--- /dev/null
1858	+++ b/package.json
1859	@@ -0,0 +1,41 @@
1860	+{
1861	+  "name": "filesure-company-story",
1862	+  "private": true,
1863	+  "version": "0.1.0",
1864	+  "type": "module",
1865	+  "scripts": {
1866	+    "dev": "vite",
1867	+    "build": "tsc -b && vite build",
1868	+    "preview": "vite preview",
1869	+    "typecheck": "tsc -b",
1870	+    "lint": "eslint .",
1871	+    "test": "vitest run"
1872	+  },
1873	+  "dependencies": {
1874	+    "@fontsource-variable/geist": "^5.3.1",
1875	+    "@fontsource-variable/geist-mono": "^5.3.1",
1876	+    "lucide-react": "^1.96.0",
1877	+    "react": "^19.3.1",
1878	+    "react-dom": "^19.3.1",
1879	+    "recharts": "^3.11.3"
1880	+  },
1881	+  "devDependencies": {
1882	+    "@axe-core/playwright": "^4.14.1",
1883	+    "@eslint/js": "^10.0.1",
1884	+    "@tailwindcss/vite": "^4.3.5",
1885	+    "@types/node": "^26.6.12",
1886	+    "@types/react": "^19.3.4",
1887	+    "@types/react-dom": "^19.3.0",
1888	+    "@vitejs/plugin-react": "^6.4.0",
1889	+    "@vitest/coverage-v8": "^5.1.2",
1890	+    "eslint": "^10.17.0",
1891	+    "eslint-plugin-react-hooks": "^7.1.1",
1892	+    "globals": "^17.15.1",
1893	+    "playwright-core": "^1.66.1",
1894	+    "tailwindcss": "^4.3.5",
1895	+    "typescript": "^6.0.3",
1896	+    "typescript-eslint": "^8.77.0",
1897	+    "vite": "^8.4.6",
1898	+    "vitest": "^5.1.2"
1899	+  }
1900	+}
1901	diff --git a/public/favicon.png b/public/favicon.png
1902	new file mode 100644
1903	index 0000000..c96fdab
1904	Binary files /dev/null and b/public/favicon.png differ
1905	diff --git a/public/filesure-logo.png b/public/filesure-logo.png
1906	new file mode 100644
1907	index 0000000..4d10a65
1908	Binary files /dev/null and b/public/filesure-logo.png differ
1909	diff --git a/scripts/audit/generate.mjs b/scripts/audit/generate.mjs
1910	new file mode 100644
1911	index 0000000..6d4ac7a
1912	--- /dev/null
1913	+++ b/scripts/audit/generate.mjs
1914	@@ -0,0 +1,218 @@
1915	+// Writes docs/DATASET_AUDIT.md from data/raw/filings.json.
1916	+// Figures are computed here with integer (BigInt) arithmetic; the judgements are written by hand below.
1917	+// Run: node scripts/audit/generate.mjs
1918	+import { readFileSync, writeFileSync } from 'node:fs'
1919	+import { createHash } from 'node:crypto'
1920	+
1921	+const root = new URL('../../', import.meta.url)
1922	+const bytes = readFileSync(new URL('data/raw/filings.json', root))
1923	+const data = JSON.parse(bytes)
1924	+const records = data.filings
1925	+
1926	+const UNIT = { rupees: 1n, lakhs: 100000n, crores: 10000000n }
1927	+
1928	+/** "96.4" lakhs -> 9640000n, with no floating-point step. */
1929	+function toRupees(value, unit) {
1930	+  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(value))
1931	+  if (!m || !(unit in UNIT)) throw new Error(`cannot convert ${value} ${unit}`)
1932	+  const [, sign, int, frac = ''] = m
1933	+  const scaled = BigInt(int + frac) * UNIT[unit]
1934	+  const div = 10n ** BigInt(frac.length)
1935	+  if (scaled % div !== 0n) throw new Error(`fraction of a rupee: ${value} ${unit}`)
1936	+  return (sign ? -1n : 1n) * (scaled / div)
1937	+}
1938	+
1939	+function isoDate(s) {
1940	+  const slash = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s)
1941	+  const iso = slash ? `${slash[3]}-${slash[2]}-${slash[1]}` : s
1942	+  if (new Date(`${iso}T00:00:00Z`).toISOString().slice(0, 10) !== iso) throw new Error(`bad date ${s}`)
1943	+  return iso
1944	+}
1945	+
1946	+const inr = (n) => `${n < 0n ? '-' : ''}₹${new Intl.NumberFormat('en-IN').format(n < 0n ? -n : n)}`
1947	+const pct = (part, whole) => `${((Number(part) / Number(whole)) * 100).toFixed(1)}%`
1948	+const change = (from, to) => `${to >= from ? '+' : ''}${pct(to - from, from)}`
1949	+/** Days from 31 March closing the financial year (April–March is an assumption). */
1950	+const daysAfterYearEnd = (fy, iso) => (Date.parse(iso) - Date.parse(`${Number(fy.slice(0, 4)) + 1}-03-31`)) / 864e5
1951	+
1952	+// Hand-written judgement per array position. [issues, severity, confidence, treatment, impact]
1953	+const NOTES = [
1954	+  ['First financial year starts at incorporation, so FY2016-17 is probably a part year (DQ-11). `financial_year` is null, as expected for this form', 'Medium', 'Medium', 'Use as the start of the story. Capital shown as filed', 'Growth from FY2016-17 is not like-for-like'],
1955	+  ['Only account filed in `rupees` (DQ-03)', 'Low', 'Confirmed', 'Convert ×1; show original unit', 'First loss year. Likely part year'],
1956	+  ['None', 'Info', 'Confirmed', 'Use as filed', 'Shareholder baseline: 2'],
1957	+  ['Unit changes to `lakhs` (DQ-03)', 'High if ignored', 'Confirmed', 'Convert ×1,00,000', 'First profitable year'],
1958	+  ['None', 'Info', 'Confirmed', 'Use as filed', 'Shareholders still 2'],
1959	+  ['Number of earlier shares and face value not given, so ownership cannot be derived (DQ-13)', 'Low', 'Confirmed', 'Timeline event. Show ₹300 per share as calculated', 'Do not add ₹45 lakh to the ₹1 lakh capital'],
1960	+  ['Repeated ID (DQ-01); date written DD/MM/YYYY (DQ-02)', 'Medium', 'Confirmed', 'Keep the record; group it with the other S1081 row and count the year once', 'Counting both would double FY2018-19'],
1961	+  ['Repeated ID (DQ-01)', 'Medium', 'Confirmed', 'Use as the representative record (ISO date); link to the other', 'None once grouped'],
1962	+  ['Registered after the recorded repayment of the same lender and amount (DQ-07)', 'High', 'Confirmed order; cause unknown', 'Show as filed with a "needs checking" mark', 'Cannot say whether this loan is open or repaid'],
1963	+  ['Filed later in the year than other accounts (DQ-09)', 'Info', 'Confirmed', 'Use as filed; make no lateness claim', 'Loss year. Next year\'s accounts are absent (DQ-04)'],
1964	+  ['None', 'Info', 'Confirmed', 'Timeline event', 'Arvind Rao leaves the board'],
1965	+  ['None', 'Info', 'Confirmed', 'Timeline event, same date as S1130', 'Farah Khan joins. Do not state that they replaced Rao'],
1966	+  ['Later revised by S1171 (DQ-05)', 'Medium', 'High', 'Keep and show as "original"; exclude from totals and growth', 'Superseded figures'],
1967	+  ['Marked `Revised`; does not name the filing it revises (DQ-05)', 'Medium', 'High', 'Use as current for FY2021-22; show the differences', 'FY2021-22 figures come from here'],
1968	+  ['Repayment dated before the registration (DQ-07); ID sits among 2022–23 filings (DQ-10)', 'High', 'Confirmed order; cause unknown', 'Keep the filed date; mark "needs checking"', 'Do not sort it into a confident loan story'],
1969	+  ['Unit changes to `crores` (DQ-03)', 'High if ignored', 'Confirmed', 'Convert ×1,00,00,000', 'Revenue +54.5% on revised FY2021-22'],
1970	+  ['Shareholders 5, up from 2; date of change unknown (DQ-13)', 'Low', 'Confirmed', 'Show as a change seen between two annual returns', 'Do not link it to the 2019 allotment'],
1971	+  ['Revenue about 1/72 of the year before and 1/126 of the year after (DQ-06)', 'High', 'Medium (possible anomaly)', 'Keep ₹8,91,000 as filed; flag; no percentage growth into or out of it', 'Would read as a 98.6% collapse if unflagged'],
1972	+  ['Unit is `lakhs` with a four-digit value; consistent in scale with S1204', 'Info', 'Confirmed', 'Convert ×1,00,000', 'Latest year; headline figures'],
1973	+]
1974	+if (NOTES.length !== records.length) throw new Error('every record needs a note')
1975	+
1976	+const KNOWN = ['id', 'form', 'filed', 'financial_year']
1977	+const inventory = records.map((r, i) => {
1978	+  const [issue, severity, confidence, treatment, impact] = NOTES[i]
1979	+  const raw = Object.entries(r).filter(([k]) => !KNOWN.includes(k)).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(', ')
1980	+  const norm = [`date ${isoDate(r.filed)}`]
1981	+  if (r.form === 'Accounts') {
1982	+    const revenue = toRupees(r.revenue, r.unit)
1983	+    const profit = toRupees(r.profit, r.unit)
1984	+    norm.push(`revenue ${inr(revenue)}`, `profit ${inr(profit)}`, `margin ${pct(profit, revenue)}`,
1985	+      `filed ${daysAfterYearEnd(r.financial_year, isoDate(r.filed))} days after year end`)
1986	+  }
1987	+  if (r.capital_inr !== undefined) norm.push(`capital ${inr(BigInt(r.capital_inr))}`)
1988	+  if (r.raised_inr !== undefined) norm.push(`raised ${inr(BigInt(r.raised_inr))}`, `${inr(BigInt(r.raised_inr) / BigInt(r.shares))} per share`)
1989	+  if (r.amount_inr !== undefined) norm.push(`amount ${inr(BigInt(r.amount_inr))}`)
1990	+  return `### Row ${i + 1}: ${r.id}, ${r.form}
1991	+
1992	+| Field | Value |
1993	+|---|---|
1994	+| 1. Filing ID | ${r.id} |
1995	+| 2. Filing date (as written) | \`${r.filed}\` |
1996	+| 3. Financial year | ${r.financial_year ?? 'not applicable (`null`)'} |
1997	+| 4. Raw values and units | ${raw} |
1998	+| 5. Normalised values | ${norm.join('; ')} |
1999	+| 6. Issue identified | ${issue} |
2000	+| 7. Severity / confidence | ${severity} / ${confidence} |
2001	+| 8. Proposed treatment | ${treatment} |
2002	+| 9. Impact on calculations and story | ${impact} |
2003	+`
2004	+})
2005	+
2006	+// Year series: one current account per year (revised wins, identical repeats count once).
2007	+const byYear = new Map()
2008	+for (const r of records.filter((r) => r.form === 'Accounts')) {
2009	+  const seen = byYear.get(r.financial_year)
2010	+  if (!seen || isoDate(r.filed) >= isoDate(seen.filed)) byYear.set(r.financial_year, r)
2011	+}
2012	+const FLAGGED = '2023-24'
2013	+const years = Array.from({ length: 9 }, (_, i) => `${2016 + i}-${String(17 + i).padStart(2, '0')}`)
2014	+let prev = null
2015	+const series = years.map((fy) => {
2016	+  const r = byYear.get(fy)
2017	+  if (!r) { prev = null; return `| ${fy} | no accounts | | | | | |` }
2018	+  const revenue = toRupees(r.revenue, r.unit)
2019	+  const profit = toRupees(r.profit, r.unit)
2020	+  let growth = 'first year'
2021	+  if (fy === '2021-22') growth = 'none: 2020-21 missing'
2022	+  else if (prev && (fy === FLAGGED || prev.fy === FLAGGED)) growth = `withheld (as filed: ${change(prev.revenue, revenue)})`
2023	+  else if (prev) growth = change(prev.revenue, revenue) + (prev.fy === '2016-17' ? ' (from a probable part year)' : '')
2024	+  prev = { fy, revenue }
2025	+  return `| ${fy} | ${r.id} | ${inr(revenue)} | ${inr(profit)} | ${pct(profit, revenue)} | ${growth} | ${fy === FLAGGED ? 'needs checking' : ''} |`
2026	+})
2027	+
2028	+const rupees = (id) => {
2029	+  const r = records.find((r) => r.id === id)
2030	+  return { revenue: toRupees(r.revenue, r.unit), profit: toRupees(r.profit, r.unit) }
2031	+}
2032	+const [orig, rev, fy20, fy22, fy23, latest] = ['S1166', 'S1171', 'S1129', 'S1204', 'S1239', 'S1266'].map(rupees)
2033	+const cagr2 = (from, to) => `+${((Math.sqrt(Number(to) / Number(from)) - 1) * 100).toFixed(1)}%`
2034	+
2035	+const count = (key) => Object.entries(records.reduce((a, r) => ((a[key(r)] = (a[key(r)] ?? 0) + 1), a), {}))
2036	+  .map(([k, v]) => `${k} (${v})`).join(', ')
2037	+
2038	+writeFileSync(new URL('docs/DATASET_AUDIT.md', root), `# Dataset audit: Tarangini Packaging Private Limited
2039	+
2040	+Generated by \`scripts/audit/generate.mjs\`; do not edit by hand. Independently checked by \`scripts/audit/verify.py\`.
2041	+
2042	+- Source: https://careers.filesure.in/public/data/filings.json
2043	+- Preserved copy: \`data/raw/filings.json\`, ${bytes.length} bytes, SHA-256 \`${createHash('sha256').update(bytes).digest('hex')}\`
2044	+- The file's own note: "${data.note}"
2045	+- **${records.length} records, ${new Set(records.map((r) => r.id)).size} unique IDs** (S1081 appears twice)
2046	+
2047	+Issue codes (DQ-nn) are explained in [DATA_ISSUES.md](DATA_ISSUES.md).
2048	+
2049	+## Coverage
2050	+
2051	+- Filing types: ${count((r) => r.form)}
2052	+- Financial years named: ${[...new Set(records.map((r) => r.financial_year).filter(Boolean))].join(', ')}
2053	+- Units on account records: ${count((r) => r.unit ?? 'none').replace(/, none \(\d+\)|none \(\d+\), /, '')}
2054	+- Date formats: ISO \`YYYY-MM-DD\` (${records.filter((r) => r.filed.includes('-')).length}), \`DD/MM/YYYY\` (${records.filter((r) => r.filed.includes('/')).length})
2055	+- Duplicate IDs: S1081. Revised filings: S1171.
2056	+- Missing values: no account record lacks revenue, profit or unit. \`financial_year\` is \`null\` on the six event forms, which is expected. Accounts for 2020-21 are absent altogether.
2057	+
2058	+## Revenue and profit by year (current figures)
2059	+
2060	+| Year | Filing | Revenue | Profit | Margin | Revenue change on year before | Flag |
2061	+|---|---|---|---|---|---|---|
2062	+${series.join('\n')}
2063	+
2064	+Longer comparisons, where a single-year change is unavailable:
2065	+
2066	+| From → to | Revenue change | Per year (compound) |
2067	+|---|---|---|
2068	+| 2019-20 → 2021-22 | ${change(fy20.revenue, rev.revenue)} | ${cagr2(fy20.revenue, rev.revenue)} |
2069	+| 2022-23 → 2024-25 | ${change(fy22.revenue, latest.revenue)} | ${cagr2(fy22.revenue, latest.revenue)} |
2070	+
2071	+## Investigations
2072	+
2073	+### S1081: repeated record
2074	+Rows 7 and 8 match in ID, form, year, unit, revenue and profit. Only the date is written differently (\`29/10/2019\`, \`2019-10-29\`), and both mean 29 October 2019. The evidence does not show why it appears twice (re-submission or export fault). Treatment: one logical filing with two source rows, both viewable.
2075	+
2076	+### S1166 and S1171: revised accounts for 2021-22
2077	+
2078	+| | S1166, filed 2022-10-27 | S1171, filed 2022-12-15, "Revised" | Difference |
2079	+|---|---|---|---|
2080	+| Revenue | ${inr(orig.revenue)} | ${inr(rev.revenue)} | +${inr(rev.revenue - orig.revenue)} (${change(orig.revenue, rev.revenue)}) |
2081	+| Profit | ${inr(orig.profit)} | ${inr(rev.profit)} | ${inr(rev.profit - orig.profit)} (${change(orig.profit, rev.profit)}) |
2082	+| Margin | ${pct(orig.profit, orig.revenue)} | ${pct(rev.profit, rev.revenue)} | |
2083	+
2084	+Revenue went up while profit went down, so the revision changed more than one line. The reason is not in the data.
2085	+
2086	+### FY2020-21 gap
2087	+No account or annual return names 2020-21. The dataset runs from FY2019-20 (S1129) to FY2021-22 (S1166). The S1129 → S1130/S1131 → S1166 sequence shows other filings in the period, but not why the year is absent. It may be missing from this extract rather than never filed.
2088	+
2089	+### Monetary units
2090	+Accounts use rupees (S1014), lakhs, and crores (S1204). Event amounts (\`*_inr\`) are rupees. The unit is a per-record field, so every conversion must read it; there is no file-wide unit.
2091	+
2092	+### FY2023-24 (S1239)
2093	+
2094	+| Reading | Revenue | Profit | From 2022-23 | To 2024-25 |
2095	+|---|---|---|---|---|
2096	+| As filed (lakhs) | ${inr(fy23.revenue)} | ${inr(fy23.profit)} | ${change(fy22.revenue, fy23.revenue)} | ${change(fy23.revenue, latest.revenue)} |
2097	+| Hypothesis: crores | ${inr(fy23.revenue * 100n)} | ${inr(fy23.profit * 100n)} | ${change(fy22.revenue, fy23.revenue * 100n)} | ${change(fy23.revenue * 100n, latest.revenue)} |
2098	+
2099	+- For a unit error: the scale is out by about two orders of magnitude on both sides; the year before was filed in crores.
2100	+- Not evidence either way: the ${pct(fy23.profit, fy23.revenue)} margin. A margin is the same in any unit; it only suggests revenue and profit share one scale.
2101	+- Against assuming it: nothing in the dataset states the figure is wrong, and a real collapse and recovery cannot be ruled out.
2102	+
2103	+Verdict: possible anomaly, needs the original accounts. The filed value stays.
2104	+
2105	+### Loan chronology
2106	+
2107	+| Event | Filing | Date | Lender | Amount |
2108	+|---|---|---|---|---|
2109	+| Repaid | S1190 | 2019-06-30 | Sample Bank | ₹1,20,00,000 |
2110	+| Registered | S1102 | 2020-01-20 | Sample Bank | ₹1,20,00,000 |
2111	+
2112	+The repayment is dated 204 days before the registration. Possible explanations, none provable here: (a) the repayment year is wrong (S1190's ID falls between filings of December 2022 and October 2023); (b) it repays an earlier loan of the same size whose registration is not in the dataset; (c) the registration was filed long after the loan was taken and repaid. The data gives filing dates only, and no loan identifier to pair the two records.
2113	+
2114	+## Directors, shareholders, capital
2115	+
2116	+| Date filed | Filing | Event |
2117	+|---|---|---|
2118	+| 2016-07-11 | S1001 | Incorporated. Directors Meera Joshi, Arvind Rao. Capital ₹1,00,000 |
2119	+| 2017-11-26 | S1015 | 2 shareholders (FY2016-17) |
2120	+| 2018-11-29 | S1043 | 2 shareholders (FY2017-18) |
2121	+| 2019-02-15 | S1077 | 15,000 shares allotted, ₹45,00,000 raised |
2122	+| 2020-12-02 | S1130 | Arvind Rao left |
2123	+| 2020-12-02 | S1131 | Farah Khan joined |
2124	+| 2023-11-28 | S1205 | 5 shareholders (FY2022-23) |
2125	+
2126	+On these records the board is Meera Joshi and Farah Khan. "No later change in the dataset" is the accurate wording.
2127	+
2128	+## Filing inventory (all ${records.length} rows, in file order)
2129	+
2130	+${inventory.join('\n')}`)
2131	+
2132	+console.log(`wrote docs/DATASET_AUDIT.md (${records.length} records)`)
2133	diff --git a/scripts/audit/verify.py b/scripts/audit/verify.py
2134	new file mode 100644
2135	index 0000000..8f241d4
2136	--- /dev/null
2137	+++ b/scripts/audit/verify.py
2138	@@ -0,0 +1,90 @@
2139	+"""Independent check of docs/DATASET_AUDIT.md. Shares no code with generate.mjs.
2140	+
2141	+Recomputes from data/raw/filings.json with Decimal and datetime, then asserts that the
2142	+document states the same figures. Run: python scripts/audit/verify.py
2143	+"""
2144	+import json
2145	+import re
2146	+import sys
2147	+from collections import Counter
2148	+from datetime import date, datetime
2149	+from decimal import Decimal, ROUND_HALF_UP
2150	+from pathlib import Path
2151	+
2152	+ROOT = Path(__file__).resolve().parents[2]
2153	+data = json.loads((ROOT / "data/raw/filings.json").read_text(encoding="utf-8"), parse_float=Decimal)
2154	+doc = (ROOT / "docs/DATASET_AUDIT.md").read_text(encoding="utf-8")
2155	+F = data["filings"]
2156	+UNIT = {"rupees": 1, "lakhs": 10**5, "crores": 10**7}
2157	+checks, failures = 0, []
2158	+
2159	+
2160	+def check(name, condition):
2161	+    global checks
2162	+    checks += 1
2163	+    if not condition:
2164	+        failures.append(name)
2165	+
2166	+
2167	+def indian(n):
2168	+    s, sign = str(abs(int(n))), "-" if n < 0 else ""
2169	+    head, tail = s[:-3], s[-3:]
2170	+    head = re.sub(r"(?<=\d)(?=(\d\d)+$)", ",", head)
2171	+    return f"{sign}₹{head + ',' if head else ''}{tail}"
2172	+
2173	+
2174	+def percent(a, b):
2175	+    return f"{(Decimal(a) * 100 / Decimal(b)).quantize(Decimal('0.1'), ROUND_HALF_UP)}%"
2176	+
2177	+
2178	+def change(a, b):
2179	+    return ("+" if b >= a else "") + percent(b - a, a)
2180	+
2181	+
2182	+def day(s):
2183	+    return datetime.strptime(s, "%d/%m/%Y" if "/" in s else "%Y-%m-%d").date()
2184	+
2185	+
2186	+# Counts
2187	+check("19 records", len(F) == 19)
2188	+check("18 unique ids", len({f["id"] for f in F}) == 18)
2189	+check("only S1081 repeats", [k for k, v in Counter(f["id"] for f in F).items() if v > 1] == ["S1081"])
2190	+check("form counts", Counter(f["form"] for f in F) == Counter({"Accounts": 10, "Annual return": 3, "Incorporation": 1, "Share allotment": 1, "Loan registered": 1, "Loan repaid": 1, "Director left": 1, "Director joined": 1}))
2191	+check("one slash date", sum("/" in f["filed"] for f in F) == 1)
2192	+dupes = [f for f in F if f["id"] == "S1081"]
2193	+check("S1081 differs only in date text", {k for k in dupes[0] if dupes[0][k] != dupes[1][k]} == {"filed"} and day(dupes[0]["filed"]) == day(dupes[1]["filed"]))
2194	+accounts = [f for f in F if f["form"] == "Accounts"]
2195	+check("accounts complete", all(f.get(k) is not None for f in accounts for k in ("unit", "revenue", "profit", "financial_year")))
2196	+check("no 2020-21", all(f.get("financial_year") != "2020-21" for f in F))
2197	+check("null year only on event forms", {f["form"] for f in F if f["financial_year"] is None}.isdisjoint({"Accounts", "Annual return"}))
2198	+
2199	+# Every account row: money, margin and filing lag as printed in its inventory block
2200	+blocks = re.split(r"^### Row ", doc, flags=re.M)[1:]
2201	+check("19 inventory blocks", len(blocks) == 19)
2202	+for f, block in zip(F, blocks):
2203	+    check(f"{f['id']} heading", block.split("\n")[0].endswith(f"{f['id']}, {f['form']}"))
2204	+    check(f"{f['id']} date", f"date {day(f['filed']).isoformat()}" in block)
2205	+    if f["form"] == "Accounts":
2206	+        r, p = (Decimal(str(f[k])) * UNIT[f["unit"]] for k in ("revenue", "profit"))
2207	+        lag = (day(f["filed"]) - date(int(f["financial_year"][:4]) + 1, 3, 31)).days
2208	+        want = f"revenue {indian(r)}; profit {indian(p)}; margin {percent(p, r)}; filed {lag} days after year end"
2209	+        check(f"{f['id']} figures: {want}", want in block)
2210	+
2211	+# Comparisons
2212	+money = {f["id"]: tuple(Decimal(str(f[k])) * UNIT[f["unit"]] for k in ("revenue", "profit")) for f in accounts}
2213	+rev = {k: v[0] for k, v in money.items()}
2214	+for a, b in [("S1014", "S1042"), ("S1042", "S1081"), ("S1081", "S1129"), ("S1129", "S1171"), ("S1171", "S1204"), ("S1204", "S1239"), ("S1239", "S1266"), ("S1204", "S1266"), ("S1166", "S1171")]:
2215	+    check(f"change {a}->{b} {change(rev[a], rev[b])}", change(rev[a], rev[b]) in doc)
2216	+check("revision profit change", change(money["S1166"][1], money["S1171"][1]) in doc)
2217	+check("revision differences", indian(rev["S1171"] - rev["S1166"]) == "₹10,00,000" and indian(money["S1171"][1] - money["S1166"][1]) == "-₹1,70,000")
2218	+for a, b in [("S1129", "S1171"), ("S1204", "S1266")]:
2219	+    yearly = ((rev[b] / rev[a]).sqrt() - 1) * 100
2220	+    check(f"compound {a}->{b}", f"+{yearly.quantize(Decimal('0.1'), ROUND_HALF_UP)}%" in doc)
2221	+check("crores hypothesis", indian(rev["S1239"] * 100) in doc and change(rev["S1204"], rev["S1239"] * 100) in doc and change(rev["S1239"] * 100, rev["S1266"]) in doc)
2222	+check("loan gap 204 days", (day("2020-01-20") - day("2019-06-30")).days == 204 and "204 days" in doc)
2223	+check("price per share", 4500000 / 15000 == 300 and "₹300 per share" in doc)
2224	+
2225	+print(f"{checks - len(failures)}/{checks} checks passed")
2226	+for name in failures:
2227	+    print("FAIL:", name)
2228	+sys.exit(1 if failures else 0)
2229	diff --git a/scripts/qa/check-preview.mjs b/scripts/qa/check-preview.mjs
2230	new file mode 100644
2231	index 0000000..0964cd2
2232	--- /dev/null
2233	+++ b/scripts/qa/check-preview.mjs
2234	@@ -0,0 +1,76 @@
2235	+// Browser checks for the design-system preview, using the installed Microsoft Edge.
2236	+// Start the server first: npm run build && npm run preview
2237	+// Run: node scripts/qa/check-preview.mjs [screenshotDir]
2238	+import { AxeBuilder } from '@axe-core/playwright'
2239	+import { chromium } from 'playwright-core'
2240	+
2241	+const url = 'http://localhost:4173/design-system.html'
2242	+const shots = process.argv[2]
2243	+const browser = await chromium.launch({ channel: 'msedge' })
2244	+let problems = 0
2245	+const report = (ok, message) => {
2246	+  if (!ok) problems++
2247	+  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
2248	+}
2249	+
2250	+for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 800, false], [1920, 1080, false]]) {
2251	+  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
2252	+  const page = await context.newPage()
2253	+  const logs = []
2254	+  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
2255	+  page.on('pageerror', (e) => logs.push(e.message))
2256	+  await page.goto(url, { waitUntil: 'networkidle' })
2257	+  await page.locator('.recharts-surface').first().waitFor()
2258	+
2259	+  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
2260	+  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
2261	+  report(overflow <= 0, `${width}px: no horizontal scroll (${overflow}px)`)
2262	+
2263	+  const axis = (await page.locator('.recharts-yAxis-tick-labels').allTextContents()).join(' ')
2264	+  report(axis.includes('−'), `${width}px: profit axis keeps its minus sign`)
2265	+  const clipped = await page.locator('.recharts-yAxis-tick-labels text').evaluateAll(
2266	+    (labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length,
2267	+  )
2268	+  report(clipped === 0, `${width}px: no clipped axis labels`)
2269	+
2270	+  // Open every disclosure so axe sees the hidden content too.
2271	+  const closed = page.locator('button[aria-expanded="false"]')
2272	+  while (await closed.count()) await closed.first().click()
2273	+  for (const summary of await page.locator('summary').all()) await summary.click()
2274	+  const axe = await new AxeBuilder({ page }).analyze()
2275	+  report(axe.violations.length === 0, `${width}px: axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].target}`).join('; ') || 'no violations'})`)
2276	+
2277	+  if (touch) {
2278	+    const small = await page.evaluate(() =>
2279	+      [...document.querySelectorAll('button, summary, select, input:not([type=radio]), fieldset label')]
2280	+        .filter((el) => el.offsetParent)
2281	+        .map((el) => {
2282	+          const after = getComputedStyle(el, '::after')
2283	+          const height = Math.max(el.getBoundingClientRect().height, el.classList.contains('hit-area') ? parseFloat(after.height) || 0 : 0)
2284	+          return { text: (el.textContent || el.getAttribute('name') || el.tagName).trim().slice(0, 30), height }
2285	+        })
2286	+        .filter((x) => x.height < 43.5),
2287	+    )
2288	+    report(small.length === 0, `${width}px: touch targets at least 44px high ${JSON.stringify(small.slice(0, 4))}`)
2289	+  }
2290	+  if (shots) await page.screenshot({ path: `${shots}/preview-${width}.png`, fullPage: true })
2291	+  await context.close()
2292	+}
2293	+
2294	+// Keyboard: the source reference must open with Enter and the number format must change with arrow keys.
2295	+const page = await browser.newPage()
2296	+await page.goto(url, { waitUntil: 'networkidle' })
2297	+const ref = page.getByRole('button', { name: /S1266/ })
2298	+await ref.focus()
2299	+await page.keyboard.press('Enter')
2300	+report((await ref.getAttribute('aria-expanded')) === 'true', 'keyboard: Enter opens a source reference')
2301	+await page.getByRole('radio', { name: 'Short' }).focus()
2302	+await page.keyboard.press('ArrowRight')
2303	+report(await page.getByRole('radio', { name: 'Exact' }).isChecked(), 'keyboard: arrow keys change the number format')
2304	+report(await page.getByText('₹11,24,60,000').first().isVisible(), 'exact figure shown after switching')
2305	+await page.locator('.recharts-surface').first().hover({ position: { x: 200, y: 100 } })
2306	+report(await page.getByText(/^Year 20/).first().isVisible(), 'chart tooltip appears on hover')
2307	+
2308	+await browser.close()
2309	+console.log(problems ? `${problems} problem(s)` : 'all checks passed')
2310	+process.exit(problems ? 1 : 0)
2311	diff --git a/scripts/qa/check-story.mjs b/scripts/qa/check-story.mjs
2312	new file mode 100644
2313	index 0000000..54f1260
2314	--- /dev/null
2315	+++ b/scripts/qa/check-story.mjs
2316	@@ -0,0 +1,162 @@
2317	+// Browser checks for the company story page, using the installed Microsoft Edge.
2318	+// Start the server first: npm run build && npm run preview
2319	+// Run: node scripts/qa/check-story.mjs [screenshotDir]
2320	+import { AxeBuilder } from '@axe-core/playwright'
2321	+import { chromium } from 'playwright-core'
2322	+
2323	+const url = 'http://localhost:4173/'
2324	+const shots = process.argv[2]
2325	+const browser = await chromium.launch({ channel: 'msedge' })
2326	+let problems = 0
2327	+const report = (ok, message) => {
2328	+  if (!ok) problems++
2329	+  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
2330	+}
2331	+const watch = (page) => {
2332	+  const logs = []
2333	+  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
2334	+  page.on('pageerror', (e) => logs.push(e.message))
2335	+  return logs
2336	+}
2337	+const ready = async (page, target = url) => {
2338	+  await page.goto(target, { waitUntil: 'networkidle' })
2339	+  await page.locator('#money .recharts-surface').nth(1).waitFor()
2340	+}
2341	+
2342	+for (const [width, height, touch] of [[360, 740, true], [390, 844, true], [768, 1024, true], [1024, 768, false], [1280, 720, false], [1920, 1080, false]]) {
2343	+  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
2344	+  const page = await context.newPage()
2345	+  const logs = watch(page)
2346	+  await ready(page)
2347	+  if (shots) {
2348	+    await page.screenshot({ path: `${shots}/story-fold-${width}.png` })
2349	+    await page.screenshot({ path: `${shots}/story-${width}.png`, fullPage: true })
2350	+  }
2351	+  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
2352	+  report(overflow <= 0, `${width}px: no horizontal scroll (${overflow}px)`)
2353	+  const answerTop = await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)
2354	+  report(answerTop < height, `${width}px: the opening answer is on the first screen (${Math.round(answerTop)} of ${height})`)
2355	+
2356	+  // Open everything, then check accessibility and target sizes on the fullest version of the page.
2357	+  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
2358	+  const closed = page.locator('button[aria-expanded="false"]:visible')
2359	+  while (await closed.count()) await closed.first().click()
2360	+  const axe = await new AxeBuilder({ page }).analyze()
2361	+  report(axe.violations.length === 0, `${width}px: axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.nodes[0].target}`).join('; ') || 'no violations'})`)
2362	+  const overflowOpen = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
2363	+  report(overflowOpen <= 0, `${width}px: no horizontal scroll with everything open (${overflowOpen}px)`)
2364	+
2365	+  if (touch) {
2366	+    const small = await page.evaluate(() =>
2367	+      [...document.querySelectorAll('button, summary, select, fieldset label, a')]
2368	+        .filter((el) => el.offsetParent && !el.closest('noscript') && !el.className.toString().includes('sr-only'))
2369	+        // Links inside a sentence or a table cell of text are exempt from the target-size rule.
2370	+        .filter((el) => !(el.tagName === 'A' && el.closest('td.font-mono')))
2371	+        .map((el) => {
2372	+          const after = el.classList.contains('hit-area') ? parseFloat(getComputedStyle(el, '::after').height) || 0 : 0
2373	+          return { text: (el.textContent || el.tagName).trim().slice(0, 30), height: Math.max(el.getBoundingClientRect().height, after) }
2374	+        })
2375	+        .filter((x) => x.height < 43.5),
2376	+    )
2377	+    report(small.length === 0, `${width}px: touch targets at least 44px high ${JSON.stringify(small.slice(0, 5))}`)
2378	+  }
2379	+  const clipped = await page.locator('#money .recharts-yAxis-tick-labels text').evaluateAll((labels) => labels.filter((l) => l.getBoundingClientRect().left < l.ownerSVGElement.getBoundingClientRect().left - 0.5).length)
2380	+  report(clipped === 0, `${width}px: no clipped axis labels`)
2381	+  report(logs.length === 0, `${width}px: console clean ${logs.join(' | ')}`)
2382	+  await context.close()
2383	+}
2384	+
2385	+// Interactions, by pointer and keyboard.
2386	+const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
2387	+const logs = watch(page)
2388	+await ready(page)
2389	+const panel = page.locator('#money [data-panel] h3')
2390	+report((await panel.textContent()) === '2024-25', 'latest year selected by default')
2391	+
2392	+await page.getByRole('radio', { name: /FY24/ }).check()
2393	+report((await panel.textContent()) === '2023-24', 'year button selects a year')
2394	+report(page.url().includes('year=2023-24'), 'selected year is kept in the address')
2395	+await page.keyboard.press('ArrowLeft')
2396	+report((await panel.textContent()) === '2022-23', 'arrow keys move between years')
2397	+
2398	+// Near the top of the column, well above the bar itself.
2399	+await page.locator('#money rect[data-year="2019-20"]').first().click({ position: { x: 8, y: 12 } })
2400	+report((await panel.textContent()) === '2019-20', 'clicking anywhere in a chart column selects the year')
2401	+
2402	+await page.getByRole('radio', { name: /FY21/ }).check()
2403	+report(await page.locator('#money').getByText('No figures').isVisible(), 'missing year shows no figures, not zeros')
2404	+
2405	+await ready(page, `${url}?year=banana`)
2406	+report((await panel.textContent()) === '2024-25', 'an unknown year in the address is ignored')
2407	+
2408	+await page.getByLabel('Filing type').selectOption('Accounts')
2409	+report(await page.getByText('Showing 10 of 19 records').isVisible(), 'filter shows the 10 account records')
2410	+
2411	+await page.locator('#money [data-panel]').getByRole('button', { name: /S1266/ }).click()
2412	+await page.locator('#money [data-panel]').getByRole('link', { name: 'Show in all filings' }).first().click()
2413	+await page.waitForTimeout(200)
2414	+const focused = await page.evaluate(() => ({ text: document.activeElement?.textContent ?? '', expanded: document.activeElement?.getAttribute('aria-expanded') }))
2415	+report(focused.text.includes('S1266') && focused.expanded === 'true', 'a source link clears the filter, opens and focuses the record')
2416	+
2417	+await ready(page, `${url}#filing-S1081`)
2418	+await page.waitForTimeout(200)
2419	+report((await page.locator('#filings button[aria-expanded="true"]').count()) === 2, 'a shared link to S1081 opens both rows')
2420	+
2421	+await page.getByRole('link', { name: 'See what needs checking' }).click()
2422	+await page.waitForTimeout(200)
2423	+report(await page.evaluate(() => document.activeElement?.id === 'checks-title'), '"See what needs checking" moves focus to the section')
2424	+
2425	+await ready(page)
2426	+await page.keyboard.press('Tab')
2427	+report(await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'), 'first Tab reaches the skip link')
2428	+report(logs.length === 0, `interactions: console clean ${logs.join(' | ')}`)
2429	+
2430	+// Timeline: order, keyboard expand, open and close all, and year links.
2431	+await ready(page)
2432	+const titles = await page.locator('#events ol > li summary .font-semibold').allTextContents()
2433	+report(titles[0] === 'The company is registered' && titles.at(-1) === 'Highest revenue on record' && titles.length === 17, `timeline runs from registration to the latest year (${titles.length} entries)`)
2434	+const firstEntry = page.locator('#events summary').first()
2435	+await firstEntry.focus()
2436	+await page.keyboard.press('Enter')
2437	+report(await page.locator('#events details').first().evaluate((d) => d.open), 'keyboard: Enter opens a timeline entry')
2438	+await page.keyboard.press('Space')
2439	+report(await page.locator('#events details').first().evaluate((d) => !d.open), 'keyboard: Space closes it again')
2440	+await page.getByRole('button', { name: 'Open all' }).click()
2441	+report((await page.locator('#events details[open]').count()) === 17, '"Open all" opens every entry')
2442	+await page.getByRole('button', { name: 'Close all' }).click()
2443	+report((await page.locator('#events details[open]').count()) === 0, '"Close all" closes every entry')
2444	+const missingLinks = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter((id) => !id.startsWith('filing-') && !document.getElementById(id)))
2445	+report(missingLinks.length === 0, `every in-page link has a target ${missingLinks.join()}`)
2446	+
2447	+// A first tap on a phone, with no hover before it, must select the year.
2448	+const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
2449	+await ready(phone)
2450	+await phone.locator('#money rect[data-year="2018-19"]').first().tap()
2451	+report((await phone.locator('#money [data-panel] h3').textContent()) === '2018-19', 'phone: tapping a chart column selects the year')
2452	+
2453	+// Charts: three of them, the gap drawn as a gap, and a selection echoed beside each.
2454	+await ready(page)
2455	+report((await page.locator('#money figure').count()) === 3, 'three charts are drawn')
2456	+report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).match(/M/g).length === 2, 'the margin line breaks at the missing year')
2457	+report((await page.locator('#money figure').nth(2).locator('path.recharts-line-curve').getAttribute('d')).length > 0, 'the margin line is drawn')
2458	+await page.getByRole('radio', { name: /FY20/ }).check()
2459	+const readouts = await page.locator('#money [data-readout]').allTextContents()
2460	+report(readouts.length === 3 && readouts[1].includes('loss of') && readouts[2].includes('−'), `the chosen year reads out on each chart (${readouts.join(' | ')})`)
2461	+await page.locator('#money rect[data-year="2023-24"]').nth(2).click({ position: { x: 8, y: 12 } })
2462	+report((await panel.textContent()) === '2023-24', 'clicking the margin chart selects the year')
2463	+report(await page.locator('#money [data-panel]').getByText('Filed as 8.91 lakhs').isVisible(), 'the panel shows the number as filed')
2464	+await page.locator('#money rect[data-year="2022-23"]').first().hover()
2465	+report(await page.locator('#money').getByText('Filing S1204').first().isVisible(), 'the tooltip names the source filing')
2466	+await page.locator('#money table a[href="#filing-S1129"]').first().click()
2467	+await page.waitForTimeout(200)
2468	+report(await page.evaluate(() => document.activeElement?.textContent?.includes('S1129') ?? false), 'a filing link in the change table opens that record')
2469	+
2470	+// Failure state: block the chart code and expect the table instead.
2471	+const broken = await browser.newPage()
2472	+await broken.route('**/Charts-*.js', (route) => route.abort())
2473	+await broken.goto(url, { waitUntil: 'networkidle' })
2474	+report(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'chart failure falls back to the table')
2475	+
2476	+await browser.close()
2477	+console.log(problems ? `${problems} problem(s)` : 'all checks passed')
2478	+process.exit(problems ? 1 : 0)
2479	diff --git a/src/App.tsx b/src/App.tsx
2480	new file mode 100644
2481	index 0000000..01837a8
2482	--- /dev/null
2483	+++ b/src/App.tsx
2484	@@ -0,0 +1,53 @@
2485	+import { useEffect, useState } from 'react'
2486	+import { Checks } from './components/story/Checks'
2487	+import { Closing } from './components/story/Closing'
2488	+import { Filings } from './components/story/Filings'
2489	+import { Footer } from './components/story/Footer'
2490	+import { Header } from './components/story/Header'
2491	+import { Method } from './components/story/Method'
2492	+import { Money } from './components/story/Money'
2493	+import { Opening } from './components/story/Opening'
2494	+import { Timeline } from './components/story/Timeline'
2495	+import { story } from './data/story'
2496	+
2497	+const initialYear = () => {
2498	+  const requested = new URLSearchParams(window.location.search).get('year')
2499	+  return story.years.some((y) => y.year === requested) ? requested! : (story.latest?.year ?? story.years.at(-1)?.year ?? '')
2500	+}
````

---

### 19. Claude

*2026-12-25 17:09:15 IST · saved record 44 · model claude-sonnet-5-6*

<!-- noreasoning line=44 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 20. Claude

*2026-12-25 17:09:15 IST · saved record 45 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1035]`

<!-- copy line=45 part=0 field="input-rest" bytes=163 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 2501,
 "limit": 1300
}
```

---

### 21. Tool result

*2026-12-25 17:09:15 IST · saved record 46*

Tool: **Read** · call `[TOOL CALL 1035]`

<!-- copy line=46 part=0.0 field="result" bytes=62916 fenced=1 -->
```text
2501	+
2502	+export function App() {
2503	+  const [year, setYear] = useState(initialYear)
2504	+
2505	+  const selectYear = (next: string) => {
2506	+    setYear(next)
2507	+    const url = new URL(window.location.href)
2508	+    url.searchParams.set('year', next)
2509	+    window.history.replaceState(null, '', url)
2510	+  }
2511	+
2512	+  // Printing should include what is folded away.
2513	+  useEffect(() => {
2514	+    const openAll = () => document.querySelectorAll('details').forEach((details) => (details.open = true))
2515	+    window.addEventListener('beforeprint', openAll)
2516	+    return () => window.removeEventListener('beforeprint', openAll)
2517	+  }, [])
2518	+
2519	+  return (
2520	+    <>
2521	+      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
2522	+        Skip to content
2523	+      </a>
2524	+      <Header />
2525	+      <main id="main">
2526	+        <Opening />
2527	+        <Money selected={year} onSelect={selectYear} />
2528	+        <Timeline />
2529	+        <Checks />
2530	+        <Closing />
2531	+        <Filings />
2532	+        <Method />
2533	+      </main>
2534	+      <Footer />
2535	+    </>
2536	+  )
2537	+}
2538	diff --git a/src/components/chart/MarginLine.tsx b/src/components/chart/MarginLine.tsx
2539	new file mode 100644
2540	index 0000000..62ebb1f
2541	--- /dev/null
2542	+++ b/src/components/chart/MarginLine.tsx
2543	@@ -0,0 +1,84 @@
2544	+import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
2545	+import { formatPercent } from '../../lib/format'
2546	+import { chart } from './chartTheme'
2547	+import { axisWidth, YearColumns, type BarDatum } from './YearBars'
2548	+
2549	+type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }
2550	+
2551	+const canHover = () => window.matchMedia('(hover: hover)').matches
2552	+
2553	+/* Profit divided by revenue, one point a year. The line stops at a year with no value. */
2554	+export function MarginLine({ data, title, summary, selected, onSelect, syncId }: Props) {
2555	+  const plotted = data.map((point) => ({ ...point, percent: point.value === null ? null : point.value * 100 }))
2556	+  const chosen = data.find((point) => point.year === selected)
2557	+
2558	+  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need checking.
2559	+  const dot = ({ cx, cy, payload }: DotItemDotProps) => {
2560	+    const { year, value, flagged } = payload as BarDatum
2561	+    if (value === null || cx === undefined || cy === undefined) return <g key={year} />
2562	+    if (flagged) {
2563	+      return (
2564	+        <g key={year}>
2565	+          <circle cx={cx} cy={cy} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
2566	+          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
2567	+            ?
2568	+          </text>
2569	+        </g>
2570	+      )
2571	+    }
2572	+    return <circle key={year} cx={cx} cy={cy} r={4.5} fill={value < 0 ? 'var(--color-page)' : chart.profit} stroke={value < 0 ? chart.loss : chart.profit} strokeWidth={2} />
2573	+  }
2574	+
2575	+  return (
2576	+    <figure className="min-w-0">
2577	+      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
2578	+        <span className="t-subtitle">{title}</span>
2579	+        <span className="t-caption">Profit as % of revenue</span>
2580	+      </figcaption>
2581	+      <p className="t-small mt-1">{summary}</p>
2582	+      {chosen && (
2583	+        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
2584	+          {chosen.year}: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
2585	+        </p>
2586	+      )}
2587	+      <div className="mt-3 h-48">
2588	+        <ResponsiveContainer width="100%" height="100%">
2589	+          <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
2590	+            <CartesianGrid vertical={false} stroke={chart.grid} />
2591	+            <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
2592	+            {/* A band scale puts each point in the middle of the same column as the bars. */}
2593	+            <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
2594	+            <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
2595	+            {data
2596	+              .filter((point) => point.value === null)
2597	+              .map((point) => (
2598	+                <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
2599	+              ))}
2600	+            <ReferenceLine y={0} stroke="var(--color-line-input)" />
2601	+            {canHover() && (
2602	+              <Tooltip
2603	+                content={({ active, payload, label }) => {
2604	+                  const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
2605	+                  if (!active || !point) return null
2606	+                  return (
2607	+                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
2608	+                      <p className="text-muted">Year {point.year}</p>
2609	+                      <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
2610	+                      {point.detail?.map((line) => (
2611	+                        <p key={line} className="t-num text-muted">
2612	+                          {line}
2613	+                        </p>
2614	+                      ))}
2615	+                    </div>
2616	+                  )
2617	+                }}
2618	+              />
2619	+            )}
2620	+            <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
2621	+            <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
2622	+          </LineChart>
2623	+        </ResponsiveContainer>
2624	+      </div>
2625	+    </figure>
2626	+  )
2627	+}
2628	diff --git a/src/components/chart/YearBars.tsx b/src/components/chart/YearBars.tsx
2629	new file mode 100644
2630	index 0000000..5b591d7
2631	--- /dev/null
2632	+++ b/src/components/chart/YearBars.tsx
2633	@@ -0,0 +1,213 @@
2634	+import { useState } from 'react'
2635	+import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, usePlotArea, XAxis, YAxis, ZIndexLayer, type BarShapeProps } from 'recharts'
2636	+import { formatInrShort } from '../../lib/format'
2637	+import { chart } from './chartTheme'
2638	+
2639	+export type BarDatum = {
2640	+  year: string
2641	+  value: number | null
2642	+  flagged?: boolean
2643	+  revised?: boolean
2644	+  /** Extra tooltip lines: exact value, how it was filed, which filing. */
2645	+  detail?: string[]
2646	+}
2647	+
2648	+/*
2649	+ * Room for the longest axis label, worked out from the data. Twice the largest value allows for
2650	+ * the rounded-up top tick and a minus sign. Recharts' own "auto" width clipped labels.
2651	+ */
2652	+export const axisWidth = (values: Array<number | null>, suffix = '') => {
2653	+  const largest = Math.ceil(Math.max(0, ...values.map((v) => Math.abs(v ?? 0))) * 2)
2654	+  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
2655	+}
2656	+const shortYear = (year: string) => `FY${year.slice(5)}`
2657	+// Plotted in crore so the axis gets round steps; labels still format the exact rupee value.
2658	+const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
2659	+const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')
2660	+
2661	+function describe(value: number | null, flagged?: boolean) {
2662	+  if (value === null) return 'No accounts in the data'
2663	+  return `${formatInrShort(value)}${flagged ? ', needs checking' : ''}`
2664	+}
2665	+
2666	+/*
2667	+ * A full-height click target for each year. Recharts' own click state is empty when nothing was
2668	+ * hovered first, which is what a tap on a phone does.
2669	+ */
2670	+export function YearColumns({ years, onSelect }: { years: string[]; onSelect: (year: string) => void }) {
2671	+  const plot = usePlotArea()
2672	+  if (!plot) return null
2673	+  const width = plot.width / years.length
2674	+  return (
2675	+    <ZIndexLayer zIndex={2000}>
2676	+      {years.map((year, i) => (
2677	+        <rect key={year} data-year={year} x={plot.x + i * width} y={plot.y} width={width} height={plot.height + 24} fill="transparent" onClick={() => onSelect(year)} />
2678	+      ))}
2679	+    </ZIndexLayer>
2680	+  )
2681	+}
2682	+
2683	+/** One measure per chart, one y-axis, in ₹ crore. A missing year keeps its slot and says so. */
2684	+type Props = {
2685	+  data: BarDatum[]
2686	+  title: string
2687	+  tone: 'revenue' | 'profit'
2688	+  /** Highlights a year and lets a tap on any column choose it. */
2689	+  selected?: string
2690	+  onSelect?: (year: string) => void
2691	+  /** Charts that share an id highlight the same year on hover. */
2692	+  syncId?: string
2693	+  /** Off when the page supplies its own notes and table. */
2694	+  standalone?: boolean
2695	+  /** One sentence saying what the chart shows, for readers who cannot take it in by eye. */
2696	+  summary?: string
2697	+}
2698	+
2699	+// Tooltips are for pointers that hover; on touch a tap selects the year instead.
2700	+const canHover = () => window.matchMedia('(hover: hover)').matches
2701	+
2702	+export function YearBars({ data, title, tone, selected, onSelect, syncId, standalone = true, summary }: Props) {
2703	+  // Below this plot width "FY17" labels touch each other, so they shorten to "’17".
2704	+  const [narrow, setNarrow] = useState(false)
2705	+  const chosen = data.find((point) => point.year === selected)
2706	+  const plotted = data.map((point) => ({ ...point, crore: point.value === null ? null : point.value / 1e7 }))
2707	+
2708	+  const shape = ({ x, y, width, height, payload }: BarShapeProps) => {
2709	+    const { value, flagged, revised } = payload as BarDatum
2710	+    if (value === null) return <g />
2711	+    const fill = flagged ? 'url(#flag-hatch)' : value < 0 ? chart.loss : chart[tone]
2712	+    // Recharts gives losses a negative height; normalise so corners round away from the zero line.
2713	+    const top = Math.min(y, y + height)
2714	+    const size = Math.max(Math.abs(height), 3)
2715	+    const r = Math.min(chart.barRadius, size)
2716	+    const barTop = value >= 0 && Math.abs(height) < 3 ? top + Math.abs(height) - size : top
2717	+    // A loss is hollow as well as red and below zero, so it never depends on colour.
2718	+    const paint = value < 0 && !flagged ? { fill: 'var(--color-page)', stroke: chart.loss, strokeWidth: 2 } : { fill }
2719	+    return (
2720	+      <g>
2721	+        <Rectangle x={x} y={barTop} width={width} height={size} {...paint} radius={value < 0 ? [0, 0, r, r] : [r, r, 0, 0]} />
2722	+        {revised && !flagged && (
2723	+          <g aria-hidden="true">
2724	+            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-action-soft)" stroke="var(--color-action)" strokeWidth={1.5} />
2725	+            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-action)">
2726	+              R
2727	+            </text>
2728	+          </g>
2729	+        )}
2730	+        {flagged && (
2731	+          // A doubtful value can be too small to see, so it gets a marker above it.
2732	+          <g aria-hidden="true">
2733	+            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
2734	+            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
2735	+              ?
2736	+            </text>
2737	+          </g>
2738	+        )}
2739	+      </g>
2740	+    )
2741	+  }
2742	+
2743	+  return (
2744	+    <figure className="min-w-0">
2745	+      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
2746	+        <span className="t-subtitle">{title}</span>
2747	+        <span className="t-caption">₹ crore, years ending March</span>
2748	+      </figcaption>
2749	+      {summary && <p className="t-small mt-1">{summary}</p>}
2750	+      {/* Answers a tap straight away, wherever the year panel happens to be. */}
2751	+      {chosen && (
2752	+        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
2753	+          {chosen.year}: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
2754	+        </p>
2755	+      )}
2756	+      <div className="mt-3 h-56 md:h-64">
2757	+        <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
2758	+          <BarChart
2759	+            data={plotted}
2760	+            syncId={syncId}
2761	+            accessibilityLayer={!onSelect}
2762	+            style={onSelect && { cursor: 'pointer' }}
2763	+            margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
2764	+            <defs>
2765	+              <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
2766	+                <rect width="6" height="6" fill="var(--color-check-soft)" />
2767	+                <rect width="3" height="6" fill={chart.flag} />
2768	+              </pattern>
2769	+            </defs>
2770	+            <CartesianGrid vertical={false} stroke={chart.grid} />
2771	+            {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
2772	+            <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
2773	+            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
2774	+            {data
2775	+              .filter((point) => point.value === null)
2776	+              .map((point) => (
2777	+                <ReferenceArea
2778	+                  key={point.year}
2779	+                  x1={point.year}
2780	+                  x2={point.year}
2781	+                  fill="var(--color-surface)"
2782	+                  stroke="var(--color-line-input)"
2783	+                  strokeDasharray="4 3"
2784	+                  label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
2785	+                />
2786	+              ))}
2787	+            <ReferenceLine y={0} stroke="var(--color-line-input)" />
2788	+            {canHover() && <Tooltip
2789	+              cursor={{ fill: 'var(--color-surface-strong)' }}
2790	+              content={({ active, payload }) => {
2791	+                const point = payload?.[0]?.payload as BarDatum | undefined
2792	+                if (!active || !point) return null
2793	+                return (
2794	+                  <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
2795	+                    <p className="text-muted">Year {point.year}</p>
2796	+                    <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
2797	+                    {point.detail?.map((line) => (
2798	+                      <p key={line} className="t-num text-muted">
2799	+                        {line}
2800	+                      </p>
2801	+                    ))}
2802	+                  </div>
2803	+                )
2804	+              }}
2805	+            />}
2806	+            <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
2807	+            {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
2808	+          </BarChart>
2809	+        </ResponsiveContainer>
2810	+      </div>
2811	+      {/* Exceptions are written out, so they never depend on colour, hatching or hovering. */}
2812	+      {standalone && <>
2813	+      <ul className="t-caption mt-2 space-y-1">
2814	+        {data
2815	+          .filter((point) => point.value === null || point.flagged || (point.value ?? 0) < 0)
2816	+          .map((point) => (
2817	+            <li key={point.year}>
2818	+              <span className="font-medium text-ink">{shortYear(point.year)}:</span> {describe(point.value, point.flagged)}
2819	+              {(point.value ?? 0) < 0 && ' (loss)'}
2820	+            </li>
2821	+          ))}
2822	+      </ul>
2823	+      <details className="mt-3">
2824	+        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">View as table</summary>
2825	+        <table className="t-small mt-2 w-full border-collapse">
2826	+          <caption className="sr-only">{title} by financial year</caption>
2827	+          <thead>
2828	+            <tr className="border-b border-line text-left text-muted">
2829	+              <th scope="col" className="py-1 font-medium">Year</th>
2830	+              <th scope="col" className="py-1 text-right font-medium">{title}</th>
2831	+            </tr>
2832	+          </thead>
2833	+          <tbody>
2834	+            {data.map((point) => (
2835	+              <tr key={point.year} className="border-b border-line">
2836	+                <th scope="row" className="py-1 text-left font-normal">{point.year}</th>
2837	+                <td className="t-num py-1 text-right text-ink">{describe(point.value, point.flagged)}</td>
2838	+              </tr>
2839	+            ))}
2840	+          </tbody>
2841	+        </table>
2842	+      </details>
2843	+      </>}
2844	+    </figure>
2845	+  )
2846	+}
2847	diff --git a/src/components/chart/chartTheme.ts b/src/components/chart/chartTheme.ts
2848	new file mode 100644
2849	index 0000000..83f9297
2850	--- /dev/null
2851	+++ b/src/components/chart/chartTheme.ts
2852	@@ -0,0 +1,12 @@
2853	+/* One place for chart styling, so every chart follows the same rules (docs/DESIGN_SYSTEM.md, "Charts"). */
2854	+export const chart = {
2855	+  revenue: 'var(--color-revenue)',
2856	+  profit: 'var(--color-profit)',
2857	+  loss: 'var(--color-loss)',
2858	+  flag: 'var(--color-flag)',
2859	+  grid: 'var(--color-line)',
2860	+  axis: { fill: 'var(--color-text-muted)', fontSize: 12 },
2861	+  label: { fill: 'var(--color-text)', fontSize: 12, fontWeight: 500 },
2862	+  maxBarSize: 36,
2863	+  barRadius: 4,
2864	+} as const
2865	diff --git a/src/components/story/Changes.tsx b/src/components/story/Changes.tsx
2866	new file mode 100644
2867	index 0000000..71aa31f
2868	--- /dev/null
2869	+++ b/src/components/story/Changes.tsx
2870	@@ -0,0 +1,48 @@
2871	+import { story } from '../../data/story'
2872	+
2873	+const Filing = ({ id }: { id: string }) => (
2874	+  <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
2875	+    {id}
2876	+  </a>
2877	+)
2878	+
2879	+/* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
2880	+export function Changes() {
2881	+  return (
2882	+    <div className="mt-10">
2883	+      <h3 className="t-subtitle">Change from the year before</h3>
2884	+      <p className="t-small mt-1 max-w-(--width-reading)">
2885	+        Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
2886	+      </p>
2887	+      <table className="t-small mt-3 w-full border-collapse">
2888	+        <thead>
2889	+          <tr className="border-b border-line-input text-left text-muted">
2890	+            <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
2891	+            <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
2892	+            <th scope="col" className="py-2 font-medium">Profit</th>
2893	+          </tr>
2894	+        </thead>
2895	+        <tbody>
2896	+          {story.charts.changes.map((row) => (
2897	+            <tr key={row.year} className="border-b border-line align-top">
2898	+              <th scope="row" className="py-2 pr-3 text-left font-normal">
2899	+                <span className="t-num block whitespace-nowrap">{row.year}</span>
2900	+                <span className="flex flex-wrap gap-x-2 text-muted">
2901	+                  {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
2902	+                </span>
2903	+              </th>
2904	+              {row.revenue === null && row.profit === null ? (
2905	+                <td colSpan={2} className="py-2 text-muted">Not compared. {row.revenueBlocked}.</td>
2906	+              ) : (
2907	+                <>
2908	+                  <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? <span className="text-muted">Not compared. {row.revenueBlocked}.</span>}</td>
2909	+                  <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
2910	+                </>
2911	+              )}
2912	+            </tr>
2913	+          ))}
2914	+        </tbody>
2915	+      </table>
2916	+    </div>
2917	+  )
2918	+}
2919	diff --git a/src/components/story/ChartBoundary.tsx b/src/components/story/ChartBoundary.tsx
2920	new file mode 100644
2921	index 0000000..5275762
2922	--- /dev/null
2923	+++ b/src/components/story/ChartBoundary.tsx
2924	@@ -0,0 +1,20 @@
2925	+import { Component, type ReactNode } from 'react'
2926	+import { FiguresTable } from './FiguresTable'
2927	+
2928	+export class ChartBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
2929	+  state = { failed: false }
2930	+
2931	+  static getDerivedStateFromError() {
2932	+    return { failed: true }
2933	+  }
2934	+
2935	+  render() {
2936	+    if (!this.state.failed) return this.props.children
2937	+    return (
2938	+      <div role="alert">
2939	+        <p className="mb-3 text-ink">The chart could not load. Here are the figures.</p>
2940	+        <FiguresTable />
2941	+      </div>
2942	+    )
2943	+  }
2944	+}
2945	diff --git a/src/components/story/Charts.tsx b/src/components/story/Charts.tsx
2946	new file mode 100644
2947	index 0000000..f4a7ece
2948	--- /dev/null
2949	+++ b/src/components/story/Charts.tsx
2950	@@ -0,0 +1,36 @@
2951	+import { story } from '../../data/story'
2952	+import { formatInrExact } from '../../lib/format'
2953	+import { chartSeries } from '../../services/narrative/charts'
2954	+import type { YearView } from '../../services/narrative/types'
2955	+import { MarginLine } from '../chart/MarginLine'
2956	+import { YearBars } from '../chart/YearBars'
2957	+
2958	+/** Exact rupees, the number as filed, and the filing: what a tooltip needs to be traceable. */
2959	+function detail(year: YearView, measure: 'revenue' | 'profit' | 'margin'): string[] {
2960	+  if (!year.filing) return []
2961	+  const lines: string[] = []
2962	+  if (measure !== 'margin') {
2963	+    const value = year[measure]
2964	+    if (value !== null) lines.push(formatInrExact(value))
2965	+    if (year.asFiled) lines.push(`Filed as ${String(year.asFiled[measure])} ${year.asFiled.unit}`)
2966	+  } else if (year.revenue !== null && year.profit !== null) {
2967	+    lines.push(`${formatInrExact(year.profit)} of ${formatInrExact(year.revenue)}`)
2968	+  }
2969	+  lines.push(`Filing ${year.filing}${year.status === 'revised' ? ', revised' : ''}`)
2970	+  return lines
2971	+}
2972	+
2973	+const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))
2974	+
2975	+/** Loaded on demand: the charting library is the largest part of the page. */
2976	+export default function Charts({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
2977	+  const { summaries } = story.charts
2978	+  const shared = { selected, onSelect, syncId: 'years' }
2979	+  return (
2980	+    <div className="space-y-8">
2981	+      <YearBars title="Revenue" tone="revenue" data={data('revenue')} summary={summaries.revenue} standalone={false} {...shared} />
2982	+      <YearBars title="Profit or loss" tone="profit" data={data('profit')} summary={summaries.profit} standalone={false} {...shared} />
2983	+      <MarginLine title="Profit margin" data={data('margin')} summary={summaries.margin} {...shared} />
2984	+    </div>
2985	+  )
2986	+}
2987	diff --git a/src/components/story/Checks.tsx b/src/components/story/Checks.tsx
2988	new file mode 100644
2989	index 0000000..a212878
2990	--- /dev/null
2991	+++ b/src/components/story/Checks.tsx
2992	@@ -0,0 +1,73 @@
2993	+import { ChevronDown } from 'lucide-react'
2994	+import { story } from '../../data/story'
2995	+import type { Issue } from '../../services/narrative/types'
2996	+import { StatusBadge } from '../ui/Badge'
2997	+import { SourceList } from '../ui/SourceRef'
2998	+import { RecordMap } from './RecordMap'
2999	+import { Section } from './Section'
3000	+
3001	+const summaryStyle = 'flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden'
3002	+const chevron = <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
3003	+
3004	+function IssueItem({ issue }: { issue: Issue }) {
3005	+  const parts = [
3006	+    ['What we see', issue.see],
3007	+    ['Why it matters', issue.matters],
3008	+    ['What this page does', issue.handling],
3009	+    ['To confirm', issue.confirm],
3010	+  ] as const
3011	+  return (
3012	+    <li className="border-b border-line">
3013	+      <details className="group">
3014	+        <summary className={summaryStyle}>
3015	+          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
3016	+            <span className="font-medium text-ink">{issue.title}</span>
3017	+            <StatusBadge status={issue.status} />
3018	+          </span>
3019	+          {chevron}
3020	+        </summary>
3021	+        <dl className="max-w-(--width-reading) space-y-3 pb-4">
3022	+          {parts.map(([term, text]) => (
3023	+            <div key={term}>
3024	+              <dt className="t-small font-semibold text-ink">{term}</dt>
3025	+              <dd className="t-small">{text}</dd>
3026	+            </div>
3027	+          ))}
3028	+        </dl>
3029	+        <div className="pb-4">
3030	+          <SourceList ids={issue.sources} />
3031	+        </div>
3032	+      </details>
3033	+    </li>
3034	+  )
3035	+}
3036	+
3037	+export function Checks() {
3038	+  return (
3039	+    <Section id="checks" title="Check before relying on this" tinted intro="Some records disagree or are missing. Nothing has been corrected or filled in.">
3040	+      <RecordMap />
3041	+      <ul className="mt-8 border-t border-line">
3042	+        {story.issues.map((issue) => (
3043	+          <IssueItem key={issue.id} issue={issue} />
3044	+        ))}
3045	+        <li className="border-b border-line">
3046	+          <details className="group">
3047	+            <summary className={summaryStyle}>
3048	+              <span className="font-medium text-ink">Smaller notes ({story.notes.length})</span>
3049	+              {chevron}
3050	+            </summary>
3051	+            <ul className="max-w-(--width-reading) space-y-4 pb-4">
3052	+              {story.notes.map((note, index) => (
3053	+                <li key={index}>
3054	+                  <p className="t-small font-semibold text-ink">{note.title}</p>
3055	+                  <p className="t-small mb-2">{note.text}</p>
3056	+                  <SourceList ids={note.sources} showDate={false} />
3057	+                </li>
3058	+              ))}
3059	+            </ul>
3060	+          </details>
3061	+        </li>
3062	+      </ul>
3063	+    </Section>
3064	+  )
3065	+}
3066	diff --git a/src/components/story/Closing.tsx b/src/components/story/Closing.tsx
3067	new file mode 100644
3068	index 0000000..61d7d95
3069	--- /dev/null
3070	+++ b/src/components/story/Closing.tsx
3071	@@ -0,0 +1,42 @@
3072	+import { story } from '../../data/story'
3073	+import { KeepYears } from '../ui/KeepYears'
3074	+import { Section } from './Section'
3075	+
3076	+const Points = ({ items }: { items: string[] }) => (
3077	+  <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-muted">
3078	+    {items.map((item, index) => (
3079	+      <li key={index}>
3080	+        <KeepYears text={item} />
3081	+      </li>
3082	+    ))}
3083	+  </ul>
3084	+)
3085	+
3086	+export function Closing() {
3087	+  const { facts, reading, checkFirst } = story.closing
3088	+  return (
3089	+    <Section id="summing-up" title="Summing up" width="reading">
3090	+      <h3 className="t-subtitle">What the filings show</h3>
3091	+      <Points items={facts} />
3092	+
3093	+      <h3 className="t-subtitle mt-8">Our reading</h3>
3094	+      {reading.map((line) => (
3095	+        <p key={line} className="mt-2">
3096	+          <KeepYears text={line} />
3097	+        </p>
3098	+      ))}
3099	+
3100	+      {checkFirst.length > 0 && (
3101	+        <>
3102	+          <h3 className="t-subtitle mt-8">Before relying on the trend, check</h3>
3103	+          <Points items={checkFirst} />
3104	+          <p className="mt-3">
3105	+            <a href="#checks" className="hit-area t-small font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
3106	+              See the detail
3107	+            </a>
3108	+          </p>
3109	+        </>
3110	+      )}
3111	+    </Section>
3112	+  )
3113	+}
3114	diff --git a/src/components/story/FiguresTable.tsx b/src/components/story/FiguresTable.tsx
3115	new file mode 100644
3116	index 0000000..d8bce2e
3117	--- /dev/null
3118	+++ b/src/components/story/FiguresTable.tsx
3119	@@ -0,0 +1,36 @@
3120	+import { story } from '../../data/story'
3121	+import type { YearView } from '../../services/narrative/types'
3122	+import { formatInrShort, formatPercent } from '../../lib/format'
3123	+
3124	+const statusWords: Record<YearView['status'], string> = { asFiled: '', check: 'Needs checking', revised: 'Revised', missing: 'Not in the data' }
3125	+const money = (value: number | null) => (value === null ? '—' : formatInrShort(value))
3126	+
3127	+export function FiguresTable() {
3128	+  return (
3129	+    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
3130	+      <table className="t-small w-full border-collapse">
3131	+        <thead>
3132	+          <tr className="border-b border-line-input text-muted">
3133	+            {['Year', 'Revenue', 'Profit or loss', 'Margin', 'Filing', 'Note'].map((heading, i) => (
3134	+              <th key={heading} scope="col" className={`py-2 pr-3 font-medium last:pr-0 ${i >= 1 && i <= 3 ? 'text-right' : 'text-left'}`}>
3135	+                {heading}
3136	+              </th>
3137	+            ))}
3138	+          </tr>
3139	+        </thead>
3140	+        <tbody>
3141	+          {story.years.map((year) => (
3142	+            <tr key={year.year} className="border-b border-line align-top">
3143	+              <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
3144	+              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
3145	+              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
3146	+              <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? '—' : formatPercent(year.margin)}</td>
3147	+              <td className="py-2 pr-3 font-mono text-xs">{year.filing ? <a href={`#filing-${year.filing}`}>{year.filing}</a> : '—'}</td>
3148	+              <td className="py-2">{statusWords[year.status]}</td>
3149	+            </tr>
3150	+          ))}
3151	+        </tbody>
3152	+      </table>
3153	+    </div>
3154	+  )
3155	+}
3156	diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
3157	new file mode 100644
3158	index 0000000..8957939
3159	--- /dev/null
3160	+++ b/src/components/story/Filings.tsx
3161	@@ -0,0 +1,111 @@
3162	+import { ChevronDown } from 'lucide-react'
3163	+import { useEffect, useState } from 'react'
3164	+import { filingRows, inRupees } from '../../data/filings'
3165	+import { story } from '../../data/story'
3166	+import { cx } from '../../lib/cx'
3167	+import { Select } from '../ui/Fields'
3168	+import { RawFields } from '../ui/RawFields'
3169	+import { Section } from './Section'
3170	+
3171	+const ALL = 'All types'
3172	+const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
3173	+const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)
3174	+
3175	+const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'
3176	+
3177	+export function Filings() {
3178	+  const [type, setType] = useState(ALL)
3179	+  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
3180	+  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
3181	+
3182	+  // A link to #filing-ID, from anywhere on the page or from the address bar, opens that record.
3183	+  useEffect(() => {
3184	+    const show = (hash: string) => {
3185	+      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash)
3186	+      if (!matches.length) return
3187	+      setType(ALL)
3188	+      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
3189	+      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
3190	+    }
3191	+    const onClick = (event: MouseEvent) => {
3192	+      const link = (event.target as Element).closest?.('a[href^="#filing-"]')
3193	+      if (link) show(link.getAttribute('href')!)
3194	+    }
3195	+    const onHash = () => show(window.location.hash)
3196	+    onHash()
3197	+    document.addEventListener('click', onClick)
3198	+    window.addEventListener('hashchange', onHash)
3199	+    return () => {
3200	+      document.removeEventListener('click', onClick)
3201	+      window.removeEventListener('hashchange', onHash)
3202	+    }
3203	+  }, [])
3204	+
3205	+  useEffect(() => {
3206	+    if (!target) return
3207	+    const row = document.getElementById(`row-${target.index}`)
3208	+    row?.scrollIntoView({ block: 'center' })
3209	+    row?.focus({ preventScroll: true })
3210	+  }, [target])
3211	+
3212	+  const shown = newestFirst.filter((row) => type === ALL || row.form === type)
3213	+
3214	+  const toggle = (index: number) =>
3215	+    setOpen((current) => {
3216	+      const next = new Set(current)
3217	+      if (!next.delete(index)) next.add(index)
3218	+      return next
3219	+    })
3220	+
3221	+  return (
3222	+    <Section id="filings" title="All filings" intro="Every record in the source file, newest first, including the repeated and replaced ones.">
3223	+      <div className="flex flex-wrap items-end justify-between gap-3">
3224	+        <div className="w-full max-w-64 print:hidden">
3225	+          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
3226	+        </div>
3227	+        <p role="status" className="t-caption">
3228	+          Showing {shown.length} of {filingRows.length} records
3229	+        </p>
3230	+      </div>
3231	+
3232	+      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
3233	+        <span>Filed</span>
3234	+        <span>Form</span>
3235	+        <span>Year</span>
3236	+        <span>Filing</span>
3237	+        <span>Note</span>
3238	+      </div>
3239	+      <ul className="mt-4 border-t border-line md:mt-0 md:border-t-0">
3240	+        {shown.map((row) => {
3241	+          const expanded = open.has(row.index)
3242	+          return (
3243	+            <li key={row.index} className="border-b border-line">
3244	+              <button
3245	+                type="button"
3246	+                id={`row-${row.index}`}
3247	+                aria-expanded={expanded}
3248	+                aria-controls={`record-${row.index}`}
3249	+                onClick={() => toggle(row.index)}
3250	+                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
3251	+              >
3252	+                <span className="t-num order-3 text-muted md:order-none md:text-body">{row.filedLabel}</span>
3253	+                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
3254	+                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">{row.financialYear ?? '—'}</span>
3255	+                <span className="order-2 text-right font-mono text-xs md:order-none md:text-left" translate="no">{row.id}</span>
3256	+                <span className="order-5 col-span-2 text-check md:order-none md:col-span-1">{story.filingNotes.get(row.index) ?? ''}</span>
3257	+                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
3258	+              </button>
3259	+              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
3260	+                <div className="rounded-field bg-surface p-3">
3261	+                  <p className="t-small font-semibold text-ink">As filed</p>
3262	+                  <RawFields record={row.raw} />
3263	+                  {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
3264	+                </div>
3265	+              </div>
3266	+            </li>
3267	+          )
3268	+        })}
3269	+      </ul>
3270	+    </Section>
3271	+  )
3272	+}
3273	diff --git a/src/components/story/Footer.tsx b/src/components/story/Footer.tsx
3274	new file mode 100644
3275	index 0000000..f227382
3276	--- /dev/null
3277	+++ b/src/components/story/Footer.tsx
3278	@@ -0,0 +1,19 @@
3279	+import { fictionalNote } from '../../data/filings'
3280	+
3281	+export function Footer() {
3282	+  return (
3283	+    <footer className="bg-footer text-footer-text">
3284	+      <div className="container-story py-10">
3285	+        <p className="t-subtitle text-footer-strong!">{fictionalNote}</p>
3286	+        <p className="t-small mt-2 max-w-(--width-reading)">
3287	+          This is a take-home project built for FileSure’s hiring process. It is not an official FileSure page and should not be used for any decision about a real company.
3288	+        </p>
3289	+        <p className="t-small mt-4">
3290	+          <a href="https://careers.filesure.in/public/data/filings.json" className="hit-area text-footer-strong! underline">
3291	+            Source data (JSON)
3292	+          </a>
3293	+        </p>
3294	+      </div>
3295	+    </footer>
3296	+  )
3297	+}
3298	diff --git a/src/components/story/Header.tsx b/src/components/story/Header.tsx
3299	new file mode 100644
3300	index 0000000..2b4b3f3
3301	--- /dev/null
3302	+++ b/src/components/story/Header.tsx
3303	@@ -0,0 +1,11 @@
3304	+export function Header() {
3305	+  return (
3306	+    <header className="border-b border-line">
3307	+      <div className="container-page flex h-15 items-center gap-3">
3308	+        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
3309	+        <span aria-hidden="true" className="h-5 w-px bg-line" />
3310	+        <span className="t-small font-medium text-ink">Company story</span>
3311	+      </div>
3312	+    </header>
3313	+  )
3314	+}
3315	diff --git a/src/components/story/Method.tsx b/src/components/story/Method.tsx
3316	new file mode 100644
3317	index 0000000..cf88968
3318	--- /dev/null
3319	+++ b/src/components/story/Method.tsx
3320	@@ -0,0 +1,26 @@
3321	+import { Section } from './Section'
3322	+
3323	+const rules = [
3324	+  ['Money', 'Accounts are filed in rupees, lakhs or crores. We convert each to rupees and keep the original beside it. 1 lakh is ₹1,00,000 and 1 crore is ₹1,00,00,000.'],
3325	+  ['Years', 'A financial year is taken to run from April to March. The data does not say so.'],
3326	+  ['Revisions', 'When accounts are revised we use the newer figures and keep the older ones visible.'],
3327	+  ['Repeats', 'A filing listed twice is counted once. Both rows stay in the list.'],
3328	+  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs checking.'],
3329	+  ['Profit', 'The data does not say whether profit is before or after tax.'],
3330	+  ['Dates', '“Filed” is when a record reached the register, not when the event happened.'],
3331	+]
3332	+
3333	+export function Method() {
3334	+  return (
3335	+    <Section id="method" title="How we read these filings" width="reading">
3336	+      <dl className="divide-y divide-line">
3337	+        {rules.map(([term, text]) => (
3338	+          <div key={term} className="grid gap-x-6 py-3 first:pt-0 sm:grid-cols-[6rem_minmax(0,1fr)]">
3339	+            <dt className="t-small font-semibold text-ink">{term}</dt>
3340	+            <dd className="t-small">{text}</dd>
3341	+          </div>
3342	+        ))}
3343	+      </dl>
3344	+    </Section>
3345	+  )
3346	+}
3347	diff --git a/src/components/story/Money.tsx b/src/components/story/Money.tsx
3348	new file mode 100644
3349	index 0000000..1a8ec77
3350	--- /dev/null
3351	+++ b/src/components/story/Money.tsx
3352	@@ -0,0 +1,79 @@
3353	+import { lazy, Suspense } from 'react'
3354	+import { story } from '../../data/story'
3355	+import { formatInrShort } from '../../lib/format'
3356	+import { KeepYears } from '../ui/KeepYears'
3357	+import { SourceList } from '../ui/SourceRef'
3358	+import { Changes } from './Changes'
3359	+import { ChartBoundary } from './ChartBoundary'
3360	+import { FiguresTable } from './FiguresTable'
3361	+import { Section } from './Section'
3362	+import { YearPanel } from './YearPanel'
3363	+import { YearPicker } from './YearPicker'
3364	+
3365	+const Charts = lazy(() => import('./Charts'))
3366	+
3367	+function ChartPlaceholder() {
3368	+  return (
3369	+    <div role="status" className="space-y-6">
3370	+      <span className="sr-only">Loading charts…</span>
3371	+      {[0, 1, 2].map((i) => (
3372	+        <div key={i} className="h-72 rounded-field bg-surface md:h-80" />
3373	+      ))}
3374	+    </div>
3375	+  )
3376	+}
3377	+
3378	+export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
3379	+  const year = story.years.find((y) => y.year === selected) ?? story.years.at(-1)
3380	+  if (!year) return null
3381	+  const spoken =
3382	+    year.revenue === null || year.profit === null
3383	+      ? `${year.year}: no accounts in the data`
3384	+      : `${year.year}: revenue ${formatInrShort(year.revenue)}, ${year.profit < 0 ? 'loss' : 'profit'} ${formatInrShort(Math.abs(year.profit))}`
3385	+
3386	+  return (
3387	+    <Section id="money" title="Revenue and profit" intro={story.headline.moneyIntro}>
3388	+      <p aria-live="polite" className="sr-only">
3389	+        {spoken}
3390	+      </p>
3391	+      {story.charts.readingNotes.length > 0 && (
3392	+        <div className="mb-8 max-w-(--width-reading)">
3393	+          <h3 className="t-subtitle">Before reading the charts</h3>
3394	+          <ul className="mt-2 space-y-3">
3395	+            {story.charts.readingNotes.map((note) => (
3396	+              <li key={note.text}>
3397	+                <p className="t-small mb-2">
3398	+                  <KeepYears text={note.text} />
3399	+                </p>
3400	+                <SourceList ids={note.sources} showDate={false} />
3401	+              </li>
3402	+            ))}
3403	+          </ul>
3404	+        </div>
3405	+      )}
3406	+      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8">
3407	+        <div className="min-w-0 space-y-6">
3408	+          <YearPicker value={selected} onChange={onSelect} />
3409	+          <p className="t-caption">
3410	+            {story.charts.unitsNote} On the charts, “?” needs checking, “R” is revised, “n/a” is not in the data and a hollow shape is a loss.
3411	+          </p>
3412	+          <ChartBoundary>
3413	+            <Suspense fallback={<ChartPlaceholder />}>
3414	+              <Charts selected={selected} onSelect={onSelect} />
3415	+            </Suspense>
3416	+          </ChartBoundary>
3417	+        </div>
3418	+        <div className="lg:sticky lg:top-4" data-panel>
3419	+          <YearPanel year={year} />
3420	+        </div>
3421	+      </div>
3422	+      <Changes />
3423	+      <details className="mt-6">
3424	+        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">View as table</summary>
3425	+        <div className="mt-3">
3426	+          <FiguresTable />
3427	+        </div>
3428	+      </details>
3429	+    </Section>
3430	+  )
3431	+}
3432	diff --git a/src/components/story/Opening.tsx b/src/components/story/Opening.tsx
3433	new file mode 100644
3434	index 0000000..951e0cc
3435	--- /dev/null
3436	+++ b/src/components/story/Opening.tsx
3437	@@ -0,0 +1,72 @@
3438	+import { CircleHelp, IndianRupee, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'
3439	+import type { ReactNode } from 'react'
3440	+import { companyName } from '../../data/filings'
3441	+import { story } from '../../data/story'
3442	+import { formatDate, formatInrShort } from '../../lib/format'
3443	+import { Badge } from '../ui/Badge'
3444	+import { SourceList, SourceRef } from '../ui/SourceRef'
3445	+
3446	+function Answer({ icon: Icon, label, text, children }: { icon: LucideIcon; label: string; text: string; children?: ReactNode }) {
3447	+  return (
3448	+    <div className="min-w-0 py-4 md:py-0">
3449	+      <dt className="flex items-center gap-2 text-sm text-muted">
3450	+        <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
3451	+        {label}
3452	+      </dt>
3453	+      <dd className="mt-2">
3454	+        <p className="text-ink">{text}</p>
3455	+        {children && <div className="mt-3">{children}</div>}
3456	+      </dd>
3457	+    </div>
3458	+  )
3459	+}
3460	+
3461	+export function Opening() {
3462	+  const { headline, latest } = story
3463	+  const { revenue, profit, filing, year } = latest ?? { revenue: null, profit: null, filing: null, year: '' }
3464	+
3465	+  return (
3466	+    <>
3467	+      <div className="container-story pt-8 md:pt-16">
3468	+        <h1 className="t-title" translate="no">{companyName}</h1>
3469	+        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
3470	+          {headline.incorporated && <span>Incorporated {formatDate(headline.incorporated)}</span>}
3471	+          <Badge>Fictional company and figures</Badge>
3472	+        </div>
3473	+
3474	+        {revenue !== null && profit !== null && (
3475	+          <>
3476	+            <p className="t-display mt-8 max-w-3xl md:mt-10">
3477	+              In {year} it {profit >= 0 ? 'made' : 'lost'} <span className="whitespace-nowrap">{formatInrShort(Math.abs(profit))}</span>
3478	+              {profit >= 0 ? ' profit on ' : ' on '}
3479	+              <span className="whitespace-nowrap">{formatInrShort(revenue)}</span> of revenue.
3480	+            </p>
3481	+            <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
3482	+              {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
3483	+              {filing && <SourceRef id={filing} />}
3484	+            </div>
3485	+          </>
3486	+        )}
3487	+      </div>
3488	+
3489	+      <div className="container-story py-8 md:py-12">
3490	+        <h2 className="sr-only">At a glance</h2>
3491	+        <dl className="grid divide-y divide-line border-t border-line pt-2 md:grid-cols-3 md:gap-8 md:divide-y-0 md:pt-6">
3492	+          <Answer icon={headline.rising ? TrendingUp : TrendingDown} label="Direction" text={headline.direction ?? 'There are not two comparable years to show a direction.'}>
3493	+            <SourceList ids={headline.directionSources} showDate={false} />
3494	+          </Answer>
3495	+          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord}>
3496	+            <a href="#money" className="hit-area text-sm font-medium">
3497	+              See year by year
3498	+            </a>
3499	+          </Answer>
3500	+          <Answer icon={CircleHelp} label="The records" text={headline.records}>
3501	+            <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
3502	+              See what needs checking
3503	+            </a>
3504	+          </Answer>
3505	+        </dl>
3506	+      </div>
3507	+    </>
3508	+  )
3509	+}
3510	diff --git a/src/components/story/RecordMap.tsx b/src/components/story/RecordMap.tsx
3511	new file mode 100644
3512	index 0000000..02ced76
3513	--- /dev/null
3514	+++ b/src/components/story/RecordMap.tsx
3515	@@ -0,0 +1,100 @@
3516	+import { CircleHelp, FilePenLine, Minus, Square, type LucideIcon } from 'lucide-react'
3517	+import { story } from '../../data/story'
3518	+import type { MapState } from '../../services/narrative/types'
3519	+import { cx } from '../../lib/cx'
3520	+
3521	+const states: Record<MapState, { icon: LucideIcon; word: string; style: string }> = {
3522	+  filed: { icon: Square, word: 'Filed', style: 'bg-action-soft text-action [&_svg]:fill-current' },
3523	+  revised: { icon: FilePenLine, word: 'Revised', style: 'bg-action-soft text-action' },
3524	+  check: { icon: CircleHelp, word: 'Needs checking', style: 'bg-check-soft text-check' },
3525	+  absent: { icon: Minus, word: 'Not in the data', style: 'text-muted' },
3526	+}
3527	+
3528	+const { recordMap, years } = story
3529	+
3530	+type Cell = (typeof recordMap)[number]['cells'][number]
3531	+
3532	+function Mark({ cell, label }: { cell: Cell; label: string }) {
3533	+  const { icon: Icon, word, style } = states[cell.state]
3534	+  const box = cx('mx-auto flex size-11 items-center justify-center rounded-control', style)
3535	+  const icon = <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
3536	+  return cell.filing ? (
3537	+    <a href={`#filing-${cell.filing}`} className={cx(box, 'hover:outline-1 hover:outline-action')} title={`${word}: ${cell.filing}`}>
3538	+      {icon}
3539	+      <span className="sr-only">
3540	+        {label} {cell.year}: {word}, filing {cell.filing}
3541	+      </span>
3542	+    </a>
3543	+  ) : (
3544	+    <span className={box} title={word}>
3545	+      {icon}
3546	+      <span className="sr-only">{word}</span>
3547	+    </span>
3548	+  )
3549	+}
3550	+
3551	+export function RecordMap() {
3552	+  return (
3553	+    <figure>
3554	+      <figcaption className="t-subtitle">Which years have records</figcaption>
3555	+
3556	+      {/* Wide screens: years across. Phones: years down, so nothing scrolls sideways. */}
3557	+      <table className="mt-3 hidden w-full table-fixed border-collapse md:table">
3558	+        <thead>
3559	+          <tr>
3560	+            <td className="w-32" />
3561	+            {years.map((y) => (
3562	+              <th key={y.year} scope="col" className="t-caption pb-1 font-normal">{y.year}</th>
3563	+            ))}
3564	+          </tr>
3565	+        </thead>
3566	+        <tbody>
3567	+          {recordMap.map((row) => (
3568	+            <tr key={row.label}>
3569	+              <th scope="row" className="t-small text-left font-medium text-ink">{row.label}</th>
3570	+              {row.cells.map((cell) => (
3571	+                <td key={cell.year} className="p-0.5">
3572	+                  <Mark cell={cell} label={row.label} />
3573	+                </td>
3574	+              ))}
3575	+            </tr>
3576	+          ))}
3577	+        </tbody>
3578	+      </table>
3579	+
3580	+      <table className="mt-3 w-full border-collapse md:hidden">
3581	+        <thead>
3582	+          <tr>
3583	+            <th scope="col" className="t-caption text-left font-normal">Year</th>
3584	+            {recordMap.map((row) => (
3585	+              <th key={row.label} scope="col" className="t-caption font-normal">{row.label}</th>
3586	+            ))}
3587	+          </tr>
3588	+        </thead>
3589	+        <tbody>
3590	+          {years.map((y, i) => (
3591	+            <tr key={y.year}>
3592	+              <th scope="row" className="t-small t-num text-left font-normal">{y.year}</th>
3593	+              {recordMap.map((row) => (
3594	+                <td key={row.label} className="p-0.5">
3595	+                  <Mark cell={row.cells[i]!} label={row.label} />
3596	+                </td>
3597	+              ))}
3598	+            </tr>
3599	+          ))}
3600	+        </tbody>
3601	+      </table>
3602	+
3603	+      <ul className="t-caption mt-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="Key">
3604	+        {Object.values(states).map(({ icon: Icon, word, style }) => (
3605	+          <li key={word} className="flex items-center gap-1.5">
3606	+            <span className={cx('flex size-5 items-center justify-center rounded-control', style)}>
3607	+              <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
3608	+            </span>
3609	+            {word}
3610	+          </li>
3611	+        ))}
3612	+      </ul>
3613	+    </figure>
3614	+  )
3615	+}
3616	diff --git a/src/components/story/Section.tsx b/src/components/story/Section.tsx
3617	new file mode 100644
3618	index 0000000..8c04d0f
3619	--- /dev/null
3620	+++ b/src/components/story/Section.tsx
3621	@@ -0,0 +1,30 @@
3622	+import type { ReactNode } from 'react'
3623	+import { cx } from '../../lib/cx'
3624	+
3625	+export function Section({
3626	+  id,
3627	+  title,
3628	+  intro,
3629	+  width = 'story',
3630	+  tinted = false,
3631	+  children,
3632	+}: {
3633	+  id: string
3634	+  title: string
3635	+  intro?: ReactNode
3636	+  width?: 'reading' | 'story'
3637	+  tinted?: boolean
3638	+  children: ReactNode
3639	+}) {
3640	+  return (
3641	+    <section aria-labelledby={`${id}-title`} id={id} className={cx('border-t border-line py-(--section-gap)', tinted && 'bg-surface')}>
3642	+      <div className={width === 'reading' ? 'container-reading' : 'container-story'}>
3643	+        <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
3644	+          {title}
3645	+        </h2>
3646	+        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
3647	+        <div className="mt-6">{children}</div>
3648	+      </div>
3649	+    </section>
3650	+  )
3651	+}
3652	diff --git a/src/components/story/Timeline.tsx b/src/components/story/Timeline.tsx
3653	new file mode 100644
3654	index 0000000..8b48191
3655	--- /dev/null
3656	+++ b/src/components/story/Timeline.tsx
3657	@@ -0,0 +1,145 @@
3658	+import { Building2, ChevronDown, CircleDashed, Coins, FilePenLine, IndianRupee, Landmark, Users, type LucideIcon } from 'lucide-react'
3659	+import { useRef } from 'react'
3660	+import { story } from '../../data/story'
3661	+import type { Category, Chapter, EventKind, StoryEvent } from '../../services/narrative/types'
3662	+import { cx } from '../../lib/cx'
3663	+import { StatusBadge } from '../ui/Badge'
3664	+import { Button } from '../ui/Button'
3665	+import { KeepYears } from '../ui/KeepYears'
3666	+import { SourceList } from '../ui/SourceRef'
3667	+import { Section } from './Section'
3668	+
3669	+const icons: Record<EventKind, LucideIcon> = {
3670	+  start: Building2,
3671	+  results: IndianRupee,
3672	+  shares: Coins,
3673	+  loan: Landmark,
3674	+  directors: Users,
3675	+  shareholders: Users,
3676	+  revision: FilePenLine,
3677	+  gap: CircleDashed,
3678	+}
3679	+
3680	+/* Word, colour and fill differ, so the four kinds never depend on colour alone. */
3681	+const categories: Record<Category, { word: string; marker: string }> = {
3682	+  milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
3683	+  financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
3684	+  corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
3685	+  concern: { word: 'Check this', marker: 'border-flag bg-check-soft text-check border-dashed' },
3686	+}
3687	+
3688	+function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
3689	+  return (
3690	+    <span className={cx('relative flex size-8 shrink-0 items-center justify-center rounded-pill border', categories[category].marker)}>
3691	+      <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
3692	+    </span>
3693	+  )
3694	+}
3695	+
3696	+function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
3697	+  return (
3698	+    <li id={anchor} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
3699	+      <span className="mt-2">
3700	+        <Marker category={event.category} icon={icons[event.kind]} />
3701	+      </span>
3702	+      <details className="group min-w-0 flex-1">
3703	+        <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
3704	+          <span className="min-w-0 flex-1">
3705	+            <span className="t-caption block">
3706	+              {categories[event.category].word}. {event.when}
3707	+            </span>
3708	+            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
3709	+              <span className="font-semibold text-ink">{event.title}</span>
3710	+              {event.status && <StatusBadge status={event.status} />}
3711	+            </span>
3712	+            <span className="t-small mt-1 block">{event.what}</span>
3713	+          </span>
3714	+          <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
3715	+        </summary>
3716	+        <div className="reveal space-y-3 px-2 pt-1 pb-4">
3717	+          <div>
3718	+            <p className="t-small font-semibold text-ink">Why it matters</p>
3719	+            <p className="t-small">{event.why}</p>
3720	+          </div>
3721	+          {event.context && (
3722	+            <div>
3723	+              <p className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</p>
3724	+              <p className="t-small">{event.context}</p>
3725	+            </div>
3726	+          )}
3727	+          <SourceList ids={event.sources} />
3728	+        </div>
3729	+      </details>
3730	+    </li>
3731	+  )
3732	+}
3733	+
3734	+function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: ReadonlyMap<string, string> }) {
3735	+  return (
3736	+    <section aria-labelledby={`${chapter.id}-title`} id={chapter.id} className="mt-10 scroll-mt-4">
3737	+      <h3 id={`${chapter.id}-title`} className="t-title">
3738	+        {chapter.title}
3739	+      </h3>
3740	+      <p className="t-small mt-1 text-muted">
3741	+        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
3742	+      </p>
3743	+      <ol className="mt-4">
3744	+        {chapter.events.map((event) => (
3745	+          <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
3746	+        ))}
3747	+      </ol>
3748	+    </section>
3749	+  )
3750	+}
3751	+
3752	+// The first entry of each year is where "events this year" links land.
3753	+const anchors = new Map<string, string>()
3754	+const seen = new Set<string>()
3755	+for (const event of story.chapters.flatMap((chapter) => chapter.events)) {
3756	+  if (!seen.has(event.year)) anchors.set(event.key, `events-${event.year}`)
3757	+  seen.add(event.year)
3758	+}
3759	+
3760	+export function Timeline() {
3761	+  const list = useRef<HTMLDivElement>(null)
3762	+  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))
3763	+
3764	+  return (
3765	+    <Section id="events" title="The story, year by year" width="reading">
3766	+      <div className="space-y-3">
3767	+        {story.opening.map((paragraph) => (
3768	+          <p key={paragraph} className="t-lead">
3769	+            <KeepYears text={paragraph} />
3770	+          </p>
3771	+        ))}
3772	+      </div>
3773	+      <p className="t-small mt-4 text-muted">
3774	+        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
3775	+      </p>
3776	+
3777	+      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
3778	+        <nav aria-label="Chapters" className="flex flex-wrap gap-x-4 gap-y-2">
3779	+          {story.chapters.map((chapter) => (
3780	+            <a key={chapter.id} href={`#${chapter.id}`} className="hit-area t-small font-medium">
3781	+              {chapter.title}
3782	+            </a>
3783	+          ))}
3784	+        </nav>
3785	+        <div className="flex gap-2">
3786	+          <Button variant="ghost" onClick={() => setAll(true)}>
3787	+            Open all
3788	+          </Button>
3789	+          <Button variant="ghost" onClick={() => setAll(false)}>
3790	+            Close all
3791	+          </Button>
3792	+        </div>
3793	+      </div>
3794	+
3795	+      <div ref={list}>
3796	+        {story.chapters.map((chapter) => (
3797	+          <ChapterBlock key={chapter.id} chapter={chapter} anchors={anchors} />
3798	+        ))}
3799	+      </div>
3800	+    </Section>
```

---

### 22. Claude

*2026-12-25 17:09:16 IST · saved record 47 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1036]`

<!-- copy line=47 part=0 field="input-rest" bytes=163 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 3801,
 "limit": 1200
}
```

---

### 23. Tool result

*2026-12-25 17:09:16 IST · saved record 48*

Tool: **Read** · call `[TOOL CALL 1036]`

<!-- copy line=48 part=0.0 field="result" bytes=57396 fenced=1 -->
```text
3801	+  )
3802	+}
3803	diff --git a/src/components/story/YearPanel.tsx b/src/components/story/YearPanel.tsx
3804	new file mode 100644
3805	index 0000000..0ad4ba4
3806	--- /dev/null
3807	+++ b/src/components/story/YearPanel.tsx
3808	@@ -0,0 +1,73 @@
3809	+import { story } from '../../data/story'
3810	+import type { YearView } from '../../services/narrative/types'
3811	+import { formatInrExact, formatInrShort, formatPercent } from '../../lib/format'
3812	+import { StatusBadge } from '../ui/Badge'
3813	+import { Card } from '../ui/Card'
3814	+import { SourceRef } from '../ui/SourceRef'
3815	+
3816	+export function YearPanel({ year }: { year: YearView }) {
3817	+  const { revenue, profit, filing, status, original } = year
3818	+  const eventCount = story.chapters.flatMap((chapter) => chapter.events).filter((event) => event.year === year.year).length
3819	+  const { margin, marginNote, asFiled } = year
3820	+  const filedAs = (value: unknown) => asFiled && <dd className="t-caption t-num">Filed as {String(value)} {asFiled.unit}</dd>
3821	+
3822	+  return (
3823	+    <Card className="lg:min-h-[28rem]">
3824	+      <h3 className="t-title">{year.year}</h3>
3825	+      <p className="t-caption">Year ending March {Number(year.year.slice(0, 4)) + 1}</p>
3826	+      {status !== 'asFiled' && (
3827	+        <div className="mt-2">
3828	+          <StatusBadge status={status} />
3829	+        </div>
3830	+      )}
3831	+
3832	+      {revenue !== null && profit !== null ? (
3833	+        <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-1">
3834	+          <div>
3835	+            <dt className="t-small text-muted">Revenue</dt>
3836	+            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
3837	+            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
3838	+            {filedAs(asFiled?.revenue)}
3839	+          </div>
3840	+          <div>
3841	+            <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
3842	+            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>{formatInrShort(Math.abs(profit))}</dd>
3843	+            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
3844	+            {filedAs(asFiled?.profit)}
3845	+          </div>
3846	+          <div>
3847	+            <dt className="t-small text-muted">Profit margin (calculated)</dt>
3848	+            <dd className={margin === null ? 't-small' : 't-subtitle t-num'}>{margin === null ? marginNote : formatPercent(margin)}</dd>
3849	+          </div>
3850	+        </dl>
3851	+      ) : (
3852	+        <p className="t-title mt-4 text-muted!">No figures</p>
3853	+      )}
3854	+
3855	+      <p className="t-small mt-4 text-ink">{year.sentence}</p>
3856	+
3857	+      {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
3858	+        <details className="mt-3">
3859	+          <summary className="hit-area t-small inline-block font-medium text-action">What changed</summary>
3860	+          <p className="t-small mt-2">
3861	+            First filed: revenue {formatInrExact(original.revenue)}, profit {formatInrExact(original.profit)}. Revised: revenue {formatInrExact(revenue)}, profit{' '}
3862	+            {formatInrExact(profit)}.
3863	+          </p>
3864	+          <div className="mt-2">
3865	+            <SourceRef id={original.filing} />
3866	+          </div>
3867	+        </details>
3868	+      )}
3869	+
3870	+      <div className="mt-4 flex flex-col items-start gap-3">
3871	+        {/* Keyed so an open record closes when the year changes. */}
3872	+        {filing && <SourceRef key={filing} id={filing} />}
3873	+        {eventCount > 0 && (
3874	+          <a href={`#events-${year.year}`} className="hit-area t-small font-medium">
3875	+            {eventCount === 1 ? '1 event this year' : `${eventCount} events this year`}
3876	+          </a>
3877	+        )}
3878	+      </div>
3879	+    </Card>
3880	+  )
3881	+}
3882	diff --git a/src/components/story/YearPicker.tsx b/src/components/story/YearPicker.tsx
3883	new file mode 100644
3884	index 0000000..67f90dc
3885	--- /dev/null
3886	+++ b/src/components/story/YearPicker.tsx
3887	@@ -0,0 +1,38 @@
3888	+import { story } from '../../data/story'
3889	+import { cx } from '../../lib/cx'
3890	+
3891	+export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
3892	+  return (
3893	+    <fieldset className="print:hidden">
3894	+      <legend className="t-small font-semibold text-ink">Choose a year</legend>
3895	+      <div className="mt-2 grid grid-cols-5 gap-1 md:grid-cols-9">
3896	+        {story.years.map((year) => (
3897	+          <label
3898	+            key={year.year}
3899	+            className={cx(
3900	+              'relative flex min-h-11 min-w-0 cursor-pointer flex-col items-center justify-center rounded-control border text-sm leading-tight',
3901	+              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
3902	+              year.year === value ? 'border-action bg-action-soft font-semibold text-action' : 'border-line text-body hover:border-line-input hover:bg-surface',
3903	+              year.status === 'missing' && 'border-dashed',
3904	+            )}
3905	+          >
3906	+            <input type="radio" name="year" value={year.year} checked={year.year === value} onChange={() => onChange(year.year)} className="absolute inset-0 cursor-pointer opacity-0" />
3907	+            <span className="t-num">FY{year.year.slice(5)}</span>
3908	+            {year.status === 'check' && (
3909	+              <span className="text-xs font-semibold text-check">
3910	+                <span aria-hidden="true">check</span>
3911	+                <span className="sr-only">needs checking</span>
3912	+              </span>
3913	+            )}
3914	+            {year.status === 'missing' && (
3915	+              <span className="text-xs text-muted">
3916	+                <span aria-hidden="true">n/a</span>
3917	+                <span className="sr-only">no accounts</span>
3918	+              </span>
3919	+            )}
3920	+          </label>
3921	+        ))}
3922	+      </div>
3923	+    </fieldset>
3924	+  )
3925	+}
3926	diff --git a/src/components/ui/Badge.tsx b/src/components/ui/Badge.tsx
3927	new file mode 100644
3928	index 0000000..d31a547
3929	--- /dev/null
3930	+++ b/src/components/ui/Badge.tsx
3931	@@ -0,0 +1,40 @@
3932	+import { CircleCheck, CircleDashed, CircleHelp, FilePenLine, TriangleAlert, type LucideIcon } from 'lucide-react'
3933	+import type { ReactNode } from 'react'
3934	+import { cx } from '../../lib/cx'
3935	+
3936	+const tones = {
3937	+  neutral: 'bg-surface-strong text-body',
3938	+  brand: 'bg-action-soft text-action',
3939	+  success: 'bg-success-soft text-success',
3940	+  error: 'bg-error-soft text-error',
3941	+  check: 'bg-check-soft text-check',
3942	+}
3943	+
3944	+export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
3945	+  return (
3946	+    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 text-xs font-medium whitespace-nowrap', tones[tone])}>
3947	+      {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
3948	+      {children}
3949	+    </span>
3950	+  )
3951	+}
3952	+
3953	+/* Data status has fixed words, icons and colours, so it reads the same everywhere and never by colour alone. */
3954	+const statuses = {
3955	+  confirmed: { tone: 'error', icon: TriangleAlert, label: 'Confirmed inconsistency' },
3956	+  check: { tone: 'check', icon: CircleHelp, label: 'Needs checking' },
3957	+  revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
3958	+  missing: { tone: 'neutral', icon: CircleDashed, label: 'Not in the data' },
3959	+  asFiled: { tone: 'success', icon: CircleCheck, label: 'No issue found' },
3960	+} as const
3961	+
3962	+export type DataStatus = keyof typeof statuses
3963	+
3964	+export function StatusBadge({ status }: { status: DataStatus }) {
3965	+  const { tone, icon, label } = statuses[status]
3966	+  return (
3967	+    <Badge tone={tone} icon={icon}>
3968	+      {label}
3969	+    </Badge>
3970	+  )
3971	+}
3972	diff --git a/src/components/ui/Button.tsx b/src/components/ui/Button.tsx
3973	new file mode 100644
3974	index 0000000..eedcdfc
3975	--- /dev/null
3976	+++ b/src/components/ui/Button.tsx
3977	@@ -0,0 +1,31 @@
3978	+import type { ButtonHTMLAttributes } from 'react'
3979	+import { cx } from '../../lib/cx'
3980	+
3981	+const variants = {
3982	+  primary: 'bg-action text-page hover:bg-action-press',
3983	+  secondary: 'border-line-input bg-page text-ink hover:bg-surface',
3984	+  soft: 'border-action-soft-line bg-action-soft text-action hover:border-action',
3985	+  ghost: 'text-body hover:bg-surface-strong hover:text-ink',
3986	+}
3987	+
3988	+type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
3989	+  variant?: keyof typeof variants
3990	+  size?: 'md' | 'lg'
3991	+}
3992	+
3993	+export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...props }: Props) {
3994	+  return (
3995	+    <button
3996	+      type={type}
3997	+      className={cx(
3998	+        'inline-flex items-center justify-center gap-2 rounded-control border border-transparent font-medium whitespace-nowrap',
3999	+        'transition-[background-color,border-color,color,scale] duration-(--motion-hover) ease-(--ease-out-soft) active:scale-[0.97]',
4000	+        'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
4001	+        size === 'lg' ? 'h-12 px-6 text-base' : 'h-10 px-4 text-sm pointer-coarse:h-11',
4002	+        variants[variant],
4003	+        className,
4004	+      )}
4005	+      {...props}
4006	+    />
4007	+  )
4008	+}
4009	diff --git a/src/components/ui/Card.tsx b/src/components/ui/Card.tsx
4010	new file mode 100644
4011	index 0000000..65560cf
4012	--- /dev/null
4013	+++ b/src/components/ui/Card.tsx
4014	@@ -0,0 +1,17 @@
4015	+import type { HTMLAttributes } from 'react'
4016	+import { cx } from '../../lib/cx'
4017	+
4018	+/*
4019	+ * panel:  a self-contained object (chart, filing record). The only card with a shadow.
4020	+ * aside:  supporting material, set back on a tinted surface.
4021	+ * check:  something a person needs to verify.
4022	+ */
4023	+const variants = {
4024	+  panel: 'rounded-card border border-line bg-page shadow-card',
4025	+  aside: 'rounded-card bg-surface',
4026	+  check: 'rounded-field border border-check-line bg-check-soft',
4027	+}
4028	+
4029	+export function Card({ variant = 'panel', className, ...props }: HTMLAttributes<HTMLDivElement> & { variant?: keyof typeof variants }) {
4030	+  return <div className={cx('min-w-0 p-4 md:p-6', variants[variant], className)} {...props} />
4031	+}
4032	diff --git a/src/components/ui/Fields.tsx b/src/components/ui/Fields.tsx
4033	new file mode 100644
4034	index 0000000..050c0ef
4035	--- /dev/null
4036	+++ b/src/components/ui/Fields.tsx
4037	@@ -0,0 +1,83 @@
4038	+import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'
4039	+import { cx } from '../../lib/cx'
4040	+
4041	+const control =
4042	+  'h-11 w-full rounded-field border bg-page px-3 text-base text-ink transition-colors duration-(--motion-hover) hover:border-muted disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted'
4043	+
4044	+export function TextField({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
4045	+  const id = useId()
4046	+  const message = error ?? hint
4047	+  return (
4048	+    <div>
4049	+      <label htmlFor={id} className="t-small font-semibold text-ink">
4050	+        {label}
4051	+      </label>
4052	+      <input
4053	+        id={id}
4054	+        aria-invalid={error ? true : undefined}
4055	+        aria-describedby={message ? `${id}-message` : undefined}
4056	+        className={cx(control, 'mt-1', error ? 'border-error' : 'border-line-input')}
4057	+        {...props}
4058	+      />
4059	+      {message && (
4060	+        <p id={`${id}-message`} className={cx('t-caption mt-1', error && 'text-error!')}>
4061	+          {message}
4062	+        </p>
4063	+      )}
4064	+    </div>
4065	+  )
4066	+}
4067	+
4068	+export function Select({ label, options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: readonly string[] }) {
4069	+  const id = useId()
4070	+  return (
4071	+    <div>
4072	+      <label htmlFor={id} className="t-small font-semibold text-ink">
4073	+        {label}
4074	+      </label>
4075	+      <select id={id} className={cx(control, 'mt-1 border-line-input')} {...props}>
4076	+        {options.map((option) => (
4077	+          <option key={option}>{option}</option>
4078	+        ))}
4079	+      </select>
4080	+    </div>
4081	+  )
4082	+}
4083	+
4084	+/** Two to four exclusive choices. Native radios, so arrow keys work without extra code. */
4085	+export function SegmentedControl<T extends string>({
4086	+  legend,
4087	+  options,
4088	+  value,
4089	+  onChange,
4090	+}: {
4091	+  legend: string
4092	+  options: readonly T[]
4093	+  value: T
4094	+  onChange: (value: T) => void
4095	+}) {
4096	+  const name = useId()
4097	+  return (
4098	+    <fieldset>
4099	+      <legend className="t-small font-semibold text-ink">{legend}</legend>
4100	+      <div className="mt-1 inline-flex flex-wrap gap-1 rounded-field bg-surface-strong p-1">
4101	+        {options.map((option) => (
4102	+          <label
4103	+            key={option}
4104	+            className="relative flex min-h-9 cursor-pointer items-center rounded-control px-3 text-sm font-medium hover:text-ink has-checked:bg-page has-checked:text-ink has-checked:shadow-card has-focus-visible:outline-2 has-focus-visible:outline-brand pointer-coarse:min-h-11"
4105	+          >
4106	+            <input
4107	+              type="radio"
4108	+              name={name}
4109	+              value={option}
4110	+              checked={option === value}
4111	+              onChange={() => onChange(option)}
4112	+              className="absolute inset-0 cursor-pointer opacity-0"
4113	+            />
4114	+            {option}
4115	+          </label>
4116	+        ))}
4117	+      </div>
4118	+    </fieldset>
4119	+  )
4120	+}
4121	diff --git a/src/components/ui/Figure.tsx b/src/components/ui/Figure.tsx
4122	new file mode 100644
4123	index 0000000..89db63b
4124	--- /dev/null
4125	+++ b/src/components/ui/Figure.tsx
4126	@@ -0,0 +1,13 @@
4127	+import type { ReactNode } from 'react'
4128	+
4129	+/** A headline number. Set on the page itself, not inside a card. */
4130	+export function Figure({ label, value, note, children }: { label: string; value: string; note?: ReactNode; children?: ReactNode }) {
4131	+  return (
4132	+    <div className="min-w-0">
4133	+      <p className="t-small text-muted">{label}</p>
4134	+      <p className="t-figure mt-1">{value}</p>
4135	+      {note && <p className="t-small mt-1">{note}</p>}
4136	+      {children && <div className="mt-3 flex flex-wrap items-start gap-2">{children}</div>}
4137	+    </div>
4138	+  )
4139	+}
4140	diff --git a/src/components/ui/KeepYears.tsx b/src/components/ui/KeepYears.tsx
4141	new file mode 100644
4142	index 0000000..9b8ecd1
4143	--- /dev/null
4144	+++ b/src/components/ui/KeepYears.tsx
4145	@@ -0,0 +1,12 @@
4146	+/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
4147	+export function KeepYears({ text }: { text: string }) {
4148	+  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
4149	+    index % 2 === 1 ? (
4150	+      <span key={index} className="whitespace-nowrap">
4151	+        {part}
4152	+      </span>
4153	+    ) : (
4154	+      part
4155	+    ),
4156	+  )
4157	+}
4158	diff --git a/src/components/ui/PageBoundary.tsx b/src/components/ui/PageBoundary.tsx
4159	new file mode 100644
4160	index 0000000..7d4d63b
4161	--- /dev/null
4162	+++ b/src/components/ui/PageBoundary.tsx
4163	@@ -0,0 +1,22 @@
4164	+import { Component, type ReactNode } from 'react'
4165	+
4166	+/* Last resort: if anything fails to draw, say so and point at the source instead of going blank. */
4167	+export class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
4168	+  state = { failed: false }
4169	+
4170	+  static getDerivedStateFromError() {
4171	+    return { failed: true }
4172	+  }
4173	+
4174	+  render() {
4175	+    if (!this.state.failed) return this.props.children
4176	+    return (
4177	+      <main role="alert" className="container-reading py-16">
4178	+        <h1 className="t-title">This page could not be shown</h1>
4179	+        <p className="mt-3">
4180	+          Something went wrong while drawing it. You can still read the <a href="https://careers.filesure.in/public/data/filings.json">source data</a>.
4181	+        </p>
4182	+      </main>
4183	+    )
4184	+  }
4185	+}
4186	diff --git a/src/components/ui/RawFields.tsx b/src/components/ui/RawFields.tsx
4187	new file mode 100644
4188	index 0000000..6435da7
4189	--- /dev/null
4190	+++ b/src/components/ui/RawFields.tsx
4191	@@ -0,0 +1,15 @@
4192	+/** A filing record exactly as it appears in the source file. */
4193	+export function RawFields({ record }: { record: object }) {
4194	+  return (
4195	+    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
4196	+      {Object.entries(record).map(([key, value]) => (
4197	+        <div key={key} className="col-span-2 grid grid-cols-subgrid">
4198	+          <dt className="font-mono text-muted" translate="no">
4199	+            {key}
4200	+          </dt>
4201	+          <dd className="font-mono break-words text-ink">{JSON.stringify(value)}</dd>
4202	+        </div>
4203	+      ))}
4204	+    </dl>
4205	+  )
4206	+}
4207	diff --git a/src/components/ui/SourceRef.tsx b/src/components/ui/SourceRef.tsx
4208	new file mode 100644
4209	index 0000000..99ca8d3
4210	--- /dev/null
4211	+++ b/src/components/ui/SourceRef.tsx
4212	@@ -0,0 +1,60 @@
4213	+import { ChevronDown, FileText } from 'lucide-react'
4214	+import { useId, useState } from 'react'
4215	+import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
4216	+import { cx } from '../../lib/cx'
4217	+import { RawFields } from './RawFields'
4218	+
4219	+/** The filing reference attached to a figure. Opens the original record in place. */
4220	+export function SourceRef({ id, showDate = true }: { id: string; showDate?: boolean }) {
4221	+  const [open, setOpen] = useState(false)
4222	+  const panelId = useId()
4223	+  const rows = rowsFor(id)
4224	+  const first = rows.at(-1)
4225	+  const repeated = repeatedNote(rows)
4226	+
4227	+  if (!first) return <span className="t-caption">Filing {id} not found</span>
4228	+
4229	+  return (
4230	+    <div className={cx('min-w-0', open && 'w-full')}>
4231	+      <button
4232	+        type="button"
4233	+        aria-expanded={open}
4234	+        aria-controls={panelId}
4235	+        onClick={() => setOpen((value) => !value)}
4236	+        className="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
4237	+      >
4238	+        <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
4239	+        <span className="sr-only">Source filing</span>
4240	+        <span className="font-mono font-medium" translate="no">
4241	+          {id}
4242	+        </span>
4243	+        {showDate && <span>filed {first.filedLabel}</span>}
4244	+        <ChevronDown aria-hidden="true" className={cx('size-3.5', open && 'rotate-180')} strokeWidth={1.6} />
4245	+      </button>
4246	+      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left">
4247	+        {repeated && <p className="t-caption">{repeated}</p>}
4248	+        {rows.map((row) => (
4249	+          <div key={row.index}>
4250	+            <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
4251	+            <RawFields record={row.raw} />
4252	+            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
4253	+          </div>
4254	+        ))}
4255	+        <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
4256	+          Show in all filings
4257	+        </a>
4258	+      </div>
4259	+    </div>
4260	+  )
4261	+}
4262	+
4263	+export function SourceList({ ids, showDate }: { ids: readonly string[]; showDate?: boolean }) {
4264	+  if (!ids.length) return null
4265	+  return (
4266	+    <div className="flex flex-wrap items-start gap-2">
4267	+      {ids.map((id) => (
4268	+        <SourceRef key={id} id={id} showDate={showDate} />
4269	+      ))}
4270	+    </div>
4271	+  )
4272	+}
4273	diff --git a/src/data/dataset.ts b/src/data/dataset.ts
4274	new file mode 100644
4275	index 0000000..403638f
4276	--- /dev/null
4277	+++ b/src/data/dataset.ts
4278	@@ -0,0 +1,5 @@
4279	+/* The company's financial summary, computed once from the bundled filings. */
4280	+import raw from '../../data/raw/filings.json'
4281	+import { buildFinancialSummary } from '../services/financial/summary'
4282	+
4283	+export const financialSummary = buildFinancialSummary(raw)
4284	diff --git a/src/data/filings.ts b/src/data/filings.ts
4285	new file mode 100644
4286	index 0000000..da5c0b0
4287	--- /dev/null
4288	+++ b/src/data/filings.ts
4289	@@ -0,0 +1,69 @@
4290	+/*
4291	+ * Every record exactly as filed, for the evidence views. It does not rely on validation having
4292	+ * passed: a damaged record must still be listed, with what it does say.
4293	+ */
4294	+import raw from '../../data/raw/filings.json'
4295	+import { formatDate, formatInrExact } from '../lib/format'
4296	+import { parseFiledDate } from '../services/normalization/dates'
4297	+import { toRupees } from '../services/normalization/money'
4298	+import { UNITS, type Unit } from './models'
4299	+import { financialSummary } from './dataset'
4300	+
4301	+export type FilingRow = {
4302	+  /** Position in the file: the only unique key, because an ID repeats. */
4303	+  index: number
4304	+  id: string
4305	+  form: string
4306	+  /** ISO date for sorting, or '' when the filed date cannot be read. */
4307	+  filedOn: string
4308	+  /** The date to show: formatted, or the text as filed. */
4309	+  filedLabel: string
4310	+  financialYear: string | null
4311	+  raw: Readonly<Record<string, unknown>>
4312	+}
4313	+
4314	+const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
4315	+const text = (value: unknown) => (typeof value === 'string' && value.trim() !== '' ? value : null)
4316	+
4317	+export function toFilingRows(records: unknown): FilingRow[] {
4318	+  if (!Array.isArray(records)) return []
4319	+  return records.map((entry: unknown, index) => {
4320	+    const record = isObject(entry) ? entry : { record: entry }
4321	+    const filed = text(record.filed)
4322	+    const date = filed ? parseFiledDate(filed) : null
4323	+    return {
4324	+      index,
4325	+      id: text(record.id) ?? 'No ID',
4326	+      form: text(record.form) ?? 'Unknown form',
4327	+      filedOn: date?.iso ?? '',
4328	+      filedLabel: date ? formatDate(date.iso) : (filed ?? 'date not given'),
4329	+      financialYear: text(record.financial_year),
4330	+      raw: record,
4331	+    }
4332	+  })
4333	+}
4334	+
4335	+export const filingRows = toFilingRows(raw.filings)
4336	+
4337	+export const companyName = raw.company
4338	+export const fictionalNote = raw.note
4339	+
4340	+export const rowsFor = (id: string) => filingRows.filter((row) => row.id === id)
4341	+
4342	+/** What to say when one ID covers several rows. "Same" only if the duplicate check found them identical. */
4343	+export function repeatedNote(rows: readonly FilingRow[], repeatOf: ReadonlyMap<number, number> = financialSummary.repeatOf): string | null {
4344	+  if (rows.length < 2) return null
4345	+  const distinct = rows.filter((row) => !repeatOf.has(row.index)).length
4346	+  const count = `This ID appears ${rows.length} times in the data`
4347	+  return distinct === 1 ? `${count}, with the same content.` : `${count}, and the records are not all the same. Compare them below.`
4348	+}
4349	+
4350	+const isUnit = (unit: unknown): unit is Unit => UNITS.includes(unit as Unit)
4351	+
4352	+/** Filed values restated in exact rupees, shown beside the originals. */
4353	+export function inRupees({ raw: filing }: FilingRow): string | null {
4354	+  const { revenue, profit, unit } = filing
4355	+  if (typeof revenue !== 'number' || typeof profit !== 'number' || !isUnit(unit)) return null
4356	+  const [a, b] = [toRupees(revenue, unit), toRupees(profit, unit)]
4357	+  return a === null || b === null ? null : `Revenue ${formatInrExact(a)}, profit ${formatInrExact(b)}`
4358	+}
4359	diff --git a/src/data/models.ts b/src/data/models.ts
4360	new file mode 100644
4361	index 0000000..0f24a7f
4362	--- /dev/null
4363	+++ b/src/data/models.ts
4364	@@ -0,0 +1,87 @@
4365	+/* Data models shared by validation, normalization, calculations and anomaly detection. */
4366	+
4367	+export const UNITS = ['rupees', 'lakhs', 'crores'] as const
4368	+export type Unit = (typeof UNITS)[number]
4369	+
4370	+export const FORMS = ['Incorporation', 'Accounts', 'Annual return', 'Share allotment', 'Loan registered', 'Loan repaid', 'Director left', 'Director joined'] as const
4371	+export type Form = (typeof FORMS)[number]
4372	+
4373	+/** How sure we are of what a statement says. */
4374	+export type Confidence = 'confirmed' | 'high' | 'medium' | 'low'
4375	+
4376	+/** confirmed: visible in the data. possible: needs a human. gap: absent. note: limits interpretation. */
4377	+export type IssueKind = 'confirmed' | 'possible' | 'gap' | 'note'
4378	+export type Severity = 'high' | 'medium' | 'low' | 'info'
4379	+
4380	+export type IssueCode =
4381	+  | 'invalid-dataset'
4382	+  | 'invalid-record'
4383	+  | 'missing-field'
4384	+  | 'invalid-field'
4385	+  | 'unknown-form'
4386	+  | 'unparsed-date'
4387	+  | 'date-format'
4388	+  | 'mixed-units'
4389	+  | 'repeated-filing'
4390	+  | 'conflicting-id'
4391	+  | 'possible-duplicate'
4392	+  | 'revised-accounts'
4393	+  | 'unmarked-multiple-accounts'
4394	+  | 'unresolved-accounts'
4395	+  | 'missing-year'
4396	+  | 'scale-outlier'
4397	+  | 'negative-revenue'
4398	+  | 'zero-revenue'
4399	+  | 'partial-first-year'
4400	+  | 'loan-order'
4401	+  | 'unmatched-repayment'
4402	+  | 'director-mismatch'
4403	+  | 'missing-annual-return'
4404	+
4405	+export type Issue = {
4406	+  code: IssueCode
4407	+  kind: IssueKind
4408	+  severity: Severity
4409	+  confidence: Confidence
4410	+  message: string
4411	+  /** Positions in the source array, so every issue traces to records. */
4412	+  rows: number[]
4413	+  filings: string[]
4414	+  year?: string
4415	+}
4416	+
4417	+/** A record that passed structural validation. Unusable fields are left out, never guessed. */
4418	+export type ValidRecord = {
4419	+  row: number
4420	+  id: string
4421	+  form: string
4422	+  filed: string
4423	+  financialYear: string | null
4424	+  unit?: Unit
4425	+  revenue?: number
4426	+  profit?: number
4427	+  note?: string
4428	+  directors?: string[]
4429	+  name?: string
4430	+  lender?: string
4431	+  amountInr?: number
4432	+  capitalInr?: number
4433	+  raisedInr?: number
4434	+  shares?: number
4435	+  shareholders?: number
4436	+  /** The original object, untouched. */
4437	+  raw: Readonly<Record<string, unknown>>
4438	+}
4439	+
4440	+export type RejectedRecord = { row: number; raw: unknown; reason: string }
4441	+
4442	+/** A valid record with dates in ISO form and money in integer rupees. null means "not available". */
4443	+export type Filing = Omit<ValidRecord, 'form' | 'revenue' | 'profit'> & {
4444	+  form: Form | null
4445	+  formText: string
4446	+  filedOn: string | null
4447	+  dateFormat: 'iso' | 'day-month-year' | null
4448	+  revenueInr: number | null
4449	+  profitInr: number | null
4450	+  revised: boolean
4451	+}
4452	diff --git a/src/data/story.ts b/src/data/story.ts
4453	new file mode 100644
4454	index 0000000..75ebeb9
4455	--- /dev/null
4456	+++ b/src/data/story.ts
4457	@@ -0,0 +1,4 @@
4458	+import { buildStory } from '../services/narrative/story'
4459	+import { financialSummary } from './dataset'
4460	+
4461	+export const story = buildStory(financialSummary)
4462	diff --git a/src/lib/cx.ts b/src/lib/cx.ts
4463	new file mode 100644
4464	index 0000000..45c9c3b
4465	--- /dev/null
4466	+++ b/src/lib/cx.ts
4467	@@ -0,0 +1 @@
4468	+export const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')
4469	diff --git a/src/lib/format.ts b/src/lib/format.ts
4470	new file mode 100644
4471	index 0000000..78be9c5
4472	--- /dev/null
4473	+++ b/src/lib/format.ts
4474	@@ -0,0 +1,26 @@
4475	+const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
4476	+const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
4477	+const rupeesExact = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
4478	+
4479	+/** Short form for reading: ₹11.25 crore, ₹18.4 lakh. A space that cannot wrap joins number and unit. */
4480	+export function formatInrShort(rupees: number): string {
4481	+  const size = Math.abs(rupees)
4482	+  const sign = rupees < 0 ? '−' : ''
4483	+  if (size >= 1e7) return `${sign}₹${number.format(size / 1e7)}\u00a0crore`
4484	+  if (size >= 1e5) return `${sign}₹${number.format(size / 1e5)}\u00a0lakh`
4485	+  return `${sign}₹${number.format(size)}`
4486	+}
4487	+
4488	+/** Full figure with Indian digit grouping, for tables and evidence. */
4489	+export function formatInrExact(rupees: number): string {
4490	+  return rupeesExact.format(rupees).replace('-', '−')
4491	+}
4492	+
4493	+const percentage = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
4494	+
4495	+/** 0.091 -> "9.1%", with a true minus sign. */
4496	+export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`
4497	+
4498	+export function formatDate(isoDate: string): string {
4499	+  return date.format(new Date(`${isoDate}T00:00:00Z`))
4500	+}
4501	diff --git a/src/main.tsx b/src/main.tsx
4502	new file mode 100644
4503	index 0000000..e367423
4504	--- /dev/null
4505	+++ b/src/main.tsx
4506	@@ -0,0 +1,13 @@
4507	+import { StrictMode } from 'react'
4508	+import { createRoot } from 'react-dom/client'
4509	+import { App } from './App'
4510	+import { PageBoundary } from './components/ui/PageBoundary'
4511	+import './styles/app.css'
4512	+
4513	+createRoot(document.getElementById('root')!).render(
4514	+  <StrictMode>
4515	+    <PageBoundary>
4516	+      <App />
4517	+    </PageBoundary>
4518	+  </StrictMode>,
4519	+)
4520	diff --git a/src/preview/DesignSystem.tsx b/src/preview/DesignSystem.tsx
4521	new file mode 100644
4522	index 0000000..79a2756
4523	--- /dev/null
4524	+++ b/src/preview/DesignSystem.tsx
4525	@@ -0,0 +1,183 @@
4526	+import { ArrowRight, Download } from 'lucide-react'
4527	+import { useState, type ReactNode } from 'react'
4528	+import { YearBars } from '../components/chart/YearBars'
4529	+import { Badge, StatusBadge } from '../components/ui/Badge'
4530	+import { Button } from '../components/ui/Button'
4531	+import { Card } from '../components/ui/Card'
4532	+import { Figure } from '../components/ui/Figure'
4533	+import { SegmentedControl, Select, TextField } from '../components/ui/Fields'
4534	+import { SourceRef } from '../components/ui/SourceRef'
4535	+import { formatInrExact, formatInrShort } from '../lib/format'
4536	+import { story } from '../data/story'
4537	+
4538	+const swatches = [
4539	+  ['Text', '--color-text'],
4540	+  ['Body', '--color-text-body'],
4541	+  ['Muted', '--color-text-muted'],
4542	+  ['Brand', '--color-brand'],
4543	+  ['Action', '--color-action'],
4544	+  ['Action soft', '--color-action-soft'],
4545	+  ['Check', '--color-check'],
4546	+  ['Check soft', '--color-check-soft'],
4547	+  ['Surface', '--color-surface'],
4548	+  ['Line', '--color-line'],
4549	+  ['Revenue', '--color-revenue'],
4550	+  ['Profit', '--color-profit'],
4551	+  ['Loss', '--color-loss'],
4552	+  ['Flag', '--color-flag'],
4553	+] as const
4554	+
4555	+const spacing = [1, 2, 3, 4, 6, 8, 12, 16, 24]
4556	+const units = ['Short', 'Exact'] as const
4557	+
4558	+function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
4559	+  return (
4560	+    <section className="border-t border-line py-(--section-gap)">
4561	+      <div className="container-story">
4562	+        <h2 className="t-headline">{title}</h2>
4563	+        {intro && <p className="t-small mt-2 max-w-(--width-reading) text-muted">{intro}</p>}
4564	+        <div className="mt-6">{children}</div>
4565	+      </div>
4566	+    </section>
4567	+  )
4568	+}
4569	+
4570	+export function DesignSystem() {
4571	+  const [unit, setUnit] = useState<(typeof units)[number]>('Short')
4572	+  const money = unit === 'Short' ? formatInrShort : formatInrExact
4573	+
4574	+  return (
4575	+    <>
4576	+      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
4577	+        Skip to content
4578	+      </a>
4579	+      <header className="border-b border-line">
4580	+        <div className="container-page flex h-15 items-center gap-3">
4581	+          <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
4582	+          <span aria-hidden="true" className="h-5 w-px bg-line" />
4583	+          <span className="t-small font-medium text-ink">Design system</span>
4584	+        </div>
4585	+      </header>
4586	+
4587	+      <main id="main">
4588	+        <div className="container-story py-(--section-gap)">
4589	+          <h1 className="t-display">Company story, built from filings</h1>
4590	+          <p className="t-lead mt-3">
4591	+            Components for review before the company page is assembled. Figures are real values from the fictional dataset.
4592	+          </p>
4593	+        </div>
4594	+
4595	+        <Section title="Colour" intro="Lavender marks things you can act on. Data uses its own four series colours.">
4596	+          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
4597	+            {swatches.map(([name, token]) => (
4598	+              <li key={token}>
4599	+                <div className="h-14 rounded-field border border-line" style={{ background: `var(${token})` }} />
4600	+                <p className="t-small mt-1 font-medium text-ink">{name}</p>
4601	+                <p className="t-caption font-mono break-words" translate="no">{token}</p>
4602	+              </li>
4603	+            ))}
4604	+          </ul>
4605	+        </Section>
4606	+
4607	+        <Section title="Type" intro="Geist throughout. Geist Mono only for filing IDs and raw fields.">
4608	+          <div className="space-y-4">
4609	+            <p className="t-display">Display: company name and page opening</p>
4610	+            <p className="t-headline">Headline: a section of the story</p>
4611	+            <p className="t-title">Title: a finding within a section</p>
4612	+            <p className="t-subtitle">Subtitle: chart and record headings</p>
4613	+            <p className="t-lead">Lead: the plain-language summary that opens a section, kept to a readable width.</p>
4614	+            <p className="max-w-(--width-reading)">Body: explanations in short sentences. “Filed on” is the date a document reached the register, not the date the event happened.</p>
4615	+            <p className="t-small">Small: notes under figures.</p>
4616	+            <p className="t-caption">Caption: units and provenance.</p>
4617	+          </div>
4618	+        </Section>
4619	+
4620	+        <Section title="Spacing and widths" intro="4px grid. Reading 680px, story 960px, page 1200px.">
4621	+          <ul className="space-y-2">
4622	+            {spacing.map((step) => (
4623	+              <li key={step} className="flex items-center gap-3">
4624	+                <span className="t-caption w-24 font-mono">--space-{step}</span>
4625	+                <span className="h-3 rounded-sm bg-brand" style={{ width: `var(--space-${step})` }} />
4626	+              </li>
4627	+            ))}
4628	+          </ul>
4629	+        </Section>
4630	+
4631	+        <Section title="Figures and sources" intro="Headline numbers sit on the page. Each carries its filing reference, which opens the original record.">
4632	+          <div className="mb-6">
4633	+            <SegmentedControl legend="Number format" options={units} value={unit} onChange={setUnit} />
4634	+          </div>
4635	+          <div className="grid gap-8 md:grid-cols-2">
4636	+            <Figure label="Revenue, 2024-25" value={money(112_460_000)} note="The latest year filed">
4637	+              <SourceRef id="S1266" />
4638	+            </Figure>
4639	+            <Figure label="Revenue as filed, 2023-24" value={money(891_000)} note="Far below the years either side">
4640	+              <StatusBadge status="check" />
4641	+              <SourceRef id="S1239" />
4642	+            </Figure>
4643	+          </div>
4644	+        </Section>
4645	+
4646	+        <Section title="Buttons">
4647	+          <div className="flex flex-wrap items-center gap-3">
4648	+            <Button variant="primary">View all filings</Button>
4649	+            <Button>
4650	+              <Download aria-hidden="true" className="size-4" strokeWidth={1.6} /> Download data
4651	+            </Button>
4652	+            <Button variant="soft">
4653	+              See the evidence <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
4654	+            </Button>
4655	+            <Button variant="ghost">Close</Button>
4656	+            <Button variant="primary" size="lg">Large button</Button>
4657	+            <Button variant="primary" disabled>Disabled</Button>
4658	+          </div>
4659	+        </Section>
4660	+
4661	+        <Section title="Badges and status" intro="Data status always has an icon and words.">
4662	+          <div className="flex flex-wrap gap-3">
4663	+            <StatusBadge status="confirmed" />
4664	+            <StatusBadge status="check" />
4665	+            <StatusBadge status="revised" />
4666	+            <StatusBadge status="missing" />
4667	+            <StatusBadge status="asFiled" />
4668	+            <Badge>Private company</Badge>
4669	+          </div>
4670	+        </Section>
4671	+
4672	+        <Section title="Surfaces" intro="Used sparingly: most content is separated by space and hairlines.">
4673	+          <div className="grid gap-4 md:grid-cols-3">
4674	+            <Card>
4675	+              <h3 className="t-subtitle">Panel</h3>
4676	+              <p className="t-small mt-1">A self-contained object: a chart or a filing record.</p>
4677	+            </Card>
4678	+            <Card variant="aside">
4679	+              <h3 className="t-subtitle">Aside</h3>
4680	+              <p className="t-small mt-1">Supporting context that can be skipped.</p>
4681	+            </Card>
4682	+            <Card variant="check">
4683	+              <h3 className="t-subtitle">Check</h3>
4684	+              <p className="t-small mt-1">Something to verify against the original filing.</p>
4685	+            </Card>
4686	+          </div>
4687	+        </Section>
4688	+
4689	+        <Section title="Forms" intro="Included for completeness. The story page needs few inputs.">
4690	+          <div className="grid gap-4 md:grid-cols-3">
4691	+            <TextField label="Search filings" name="search" type="search" autoComplete="off" placeholder="e.g. S1171…" />
4692	+            <Select label="Filing type" name="type" options={['All types', 'Accounts', 'Annual return']} />
4693	+            <TextField label="Year" name="year" autoComplete="off" inputMode="numeric" defaultValue="20x4" error="Enter a year like 2024-25." />
4694	+          </div>
4695	+        </Section>
4696	+
4697	+        <Section title="Charts" intro="Two measures, two charts, one axis each. A missing year keeps its place; a doubtful value is hatched and written out.">
4698	+          <Card>
4699	+            <div className="grid gap-8 lg:grid-cols-2">
4700	+              <YearBars title="Revenue" tone="revenue" data={story.years.map((y) => ({ year: y.year, value: y.revenue, flagged: y.status === 'check' }))} />
4701	+              <YearBars title="Profit or loss" tone="profit" data={story.years.map((y) => ({ year: y.year, value: y.profit, flagged: y.status === 'check' }))} />
4702	+            </div>
4703	+          </Card>
4704	+        </Section>
4705	+      </main>
4706	+    </>
4707	+  )
4708	+}
4709	diff --git a/src/preview/main.tsx b/src/preview/main.tsx
4710	new file mode 100644
4711	index 0000000..4af588a
4712	--- /dev/null
4713	+++ b/src/preview/main.tsx
4714	@@ -0,0 +1,10 @@
4715	+import { StrictMode } from 'react'
4716	+import { createRoot } from 'react-dom/client'
4717	+import '../styles/app.css'
4718	+import { DesignSystem } from './DesignSystem'
4719	+
4720	+createRoot(document.getElementById('root')!).render(
4721	+  <StrictMode>
4722	+    <DesignSystem />
4723	+  </StrictMode>,
4724	+)
4725	diff --git a/src/services/anomalies/events.ts b/src/services/anomalies/events.ts
4726	new file mode 100644
4727	index 0000000..daf2caa
4728	--- /dev/null
4729	+++ b/src/services/anomalies/events.ts
4730	@@ -0,0 +1,50 @@
4731	+/* Consistency checks on the non-financial filings. */
4732	+import type { Filing, Issue } from '../../data/models'
4733	+
4734	+const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row
4735	+
4736	+/** A repayment should not be dated before every matching registration (same lender and amount). */
4737	+export function checkLoans(filings: readonly Filing[]): Issue[] {
4738	+  // Two unknowns are not a match.
4739	+  const known = (f: Filing) => !!f.lender && f.amountInr !== undefined
4740	+  const same = (a: Filing, b: Filing) => a.lender === b.lender && a.amountInr === b.amountInr
4741	+  const registrations = filings.filter((f) => f.form === 'Loan registered')
4742	+  return filings
4743	+    .filter((f) => f.form === 'Loan repaid')
4744	+    .flatMap((repaid): Issue[] => {
4745	+      const gap = (message: string): Issue[] => [{ code: 'unmatched-repayment', kind: 'gap', severity: 'low', confidence: 'confirmed', message, rows: [repaid.row], filings: [repaid.id] }]
4746	+      if (!known(repaid)) return gap(`${repaid.id} repays a loan but its lender or amount is missing, so it cannot be matched to a registration.`)
4747	+      const matches = registrations.filter((r) => same(r, repaid))
4748	+      if (!matches.length) {
4749	+        return gap(`${repaid.id} repays a loan with no matching registration in the data.`)
4750	+      }
4751	+      // The order can only be judged when every date involved can be read.
4752	+      if (!repaid.filedOn || matches.some((r) => !r.filedOn || r.filedOn <= repaid.filedOn!)) return []
4753	+      const first = [...matches].sort(byDate)[0]!
4754	+      // The order is a fact of the data; what caused it is not known.
4755	+      return [{ code: 'loan-order', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
4756	+    })
4757	+}
4758	+
4759	+export type Board = { directors: string[]; issues: Issue[] }
4760	+
4761	+/** Replays appointments and departures in date order, departures first on the same day. */
4762	+export function reconstructBoard(filings: readonly Filing[]): Board {
4763	+  const events = filings
4764	+    .filter((f) => f.form === 'Incorporation' || f.form === 'Director left' || f.form === 'Director joined')
4765	+    .sort((a, b) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || Number(a.form === 'Director joined') - Number(b.form === 'Director joined') || a.row - b.row)
4766	+  const directors = new Set<string>()
4767	+  const issues: Issue[] = []
4768	+  for (const event of events) {
4769	+    if (event.form === 'Incorporation') event.directors?.forEach((name) => directors.add(name))
4770	+    else if (event.name) {
4771	+      const joining = event.form === 'Director joined'
4772	+      if (joining === directors.has(event.name)) {
4773	+        issues.push({ code: 'director-mismatch', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${event.id}: ${event.name} ${joining ? 'joins but is already a director' : 'leaves but was not listed as a director'}.`, rows: [event.row], filings: [event.id] })
4774	+      }
4775	+      if (joining) directors.add(event.name)
4776	+      else directors.delete(event.name)
4777	+    }
4778	+  }
4779	+  return { directors: [...directors], issues }
4780	+}
4781	diff --git a/src/services/anomalies/scale.ts b/src/services/anomalies/scale.ts
4782	new file mode 100644
4783	index 0000000..5ed68d2
4784	--- /dev/null
4785	+++ b/src/services/anomalies/scale.ts
4786	@@ -0,0 +1,34 @@
4787	+/** A year is unusual when its revenue differs from its neighbours by at least this factor. */
4788	+export const SCALE_FACTOR = 10
4789	+
4790	+export type ScalePoint = { year: string; revenue: number | null }
4791	+export type ScaleOutlier = { year: string; direction: 'far-below' | 'far-above'; neighbours: string[] }
4792	+
4793	+const compare = (value: number, other: number) => (value * SCALE_FACTOR <= other ? 'far-below' : value >= other * SCALE_FACTOR ? 'far-above' : null)
4794	+
4795	+/**
4796	+ * Looks for revenue out of scale with the reported years around it. Zero and negative values
4797	+ * have no meaningful ratio and are left to other rules.
4798	+ * Years with a neighbour on both sides must differ from both, in the same direction.
4799	+ * The first and last years are then compared with their nearest neighbour not already flagged.
4800	+ */
4801	+export function findScaleOutliers(points: readonly ScalePoint[]): ScaleOutlier[] {
4802	+  const reported = points.filter((p): p is { year: string; revenue: number } => p.revenue !== null && p.revenue > 0)
4803	+  const outliers: ScaleOutlier[] = []
4804	+
4805	+  for (let i = 1; i < reported.length - 1; i++) {
4806	+    const [before, here, after] = [reported[i - 1]!, reported[i]!, reported[i + 1]!]
4807	+    const direction = compare(here.revenue, before.revenue)
4808	+    if (direction && direction === compare(here.revenue, after.revenue)) outliers.push({ year: here.year, direction, neighbours: [before.year, after.year] })
4809	+  }
4810	+
4811	+  if (reported.length > 2) {
4812	+    const flagged = new Set(outliers.map((o) => o.year))
4813	+    for (const [edge, others] of [[reported[0]!, reported.slice(1)], [reported.at(-1)!, reported.slice(0, -1).reverse()]] as const) {
4814	+      const neighbour = others.find((p) => !flagged.has(p.year))
4815	+      const direction = neighbour && compare(edge.revenue, neighbour.revenue)
4816	+      if (direction) outliers.push({ year: edge.year, direction, neighbours: [neighbour.year] })
4817	+    }
4818	+  }
4819	+  return outliers
4820	+}
4821	diff --git a/src/services/financial/duplicates.ts b/src/services/financial/duplicates.ts
4822	new file mode 100644
4823	index 0000000..bdb95a3
4824	--- /dev/null
4825	+++ b/src/services/financial/duplicates.ts
4826	@@ -0,0 +1,49 @@
4827	+import type { Filing, Issue } from '../../data/models'
4828	+
4829	+/** Everything a filing says, after normalization. Two records with the same key say the same thing. */
4830	+function contentKey(filing: Filing): string {
4831	+  return JSON.stringify([
4832	+    filing.formText, filing.financialYear, filing.filedOn ?? filing.filed, filing.revenueInr, filing.profitInr, filing.revised,
4833	+    filing.directors, filing.name, filing.lender, filing.amountInr, filing.capitalInr, filing.raisedInr, filing.shares, filing.shareholders,
4834	+  ])
4835	+}
4836	+
4837	+export type Duplicates = {
4838	+  /** One record per distinct filing, in source order. */
4839	+  distinct: Filing[]
4840	+  /** Row of a repeat -> row of the record that stands for it. Repeats stay in the source list. */
4841	+  repeatOf: Map<number, number>
4842	+  issues: Issue[]
4843	+}
4844	+
4845	+/** Only an identical ID and identical content counts as a repeat. Anything less is kept and reported. */
4846	+export function findDuplicates(filings: readonly Filing[]): Duplicates {
4847	+  const repeatOf = new Map<number, number>()
4848	+  const issues: Issue[] = []
4849	+  const groupBy = (key: (filing: Filing) => string) => {
4850	+    const groups = new Map<string, Filing[]>()
4851	+    for (const filing of filings) groups.set(key(filing), [...(groups.get(key(filing)) ?? []), filing])
4852	+    return [...groups.values()].filter((group) => group.length > 1)
4853	+  }
4854	+
4855	+  for (const group of groupBy((f) => `${f.id}|${contentKey(f)}`)) {
4856	+    // Prefer the record written in the standard date format.
4857	+    const kept = group.find((f) => f.dateFormat === 'iso') ?? group[0]!
4858	+    for (const filing of group) if (filing !== kept) repeatOf.set(filing.row, kept.row)
4859	+    issues.push({ code: 'repeated-filing', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${kept.id} is listed ${group.length} times with the same content. It is counted once.`, rows: group.map((f) => f.row), filings: [kept.id] })
4860	+  }
4861	+
4862	+  for (const group of groupBy((f) => f.id)) {
4863	+    if (new Set(group.map(contentKey)).size > 1) {
4864	+      issues.push({ code: 'conflicting-id', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `The ID ${group[0]!.id} is used for records that say different things. All are kept.`, rows: group.map((f) => f.row), filings: [group[0]!.id] })
4865	+    }
4866	+  }
4867	+
4868	+  for (const group of groupBy(contentKey)) {
4869	+    if (new Set(group.map((f) => f.id)).size > 1) {
4870	+      issues.push({ code: 'possible-duplicate', kind: 'possible', severity: 'low', confidence: 'medium', message: `${group.map((f) => f.id).join(' and ')} have the same content under different IDs. Both are kept.`, rows: group.map((f) => f.row), filings: group.map((f) => f.id) })
4871	+    }
4872	+  }
4873	+
4874	+  return { distinct: filings.filter((filing) => !repeatOf.has(filing.row)), repeatOf, issues }
4875	+}
4876	diff --git a/src/services/financial/metrics.ts b/src/services/financial/metrics.ts
4877	new file mode 100644
4878	index 0000000..0cb9420
4879	--- /dev/null
4880	+++ b/src/services/financial/metrics.ts
4881	@@ -0,0 +1,81 @@
4882	+/* Margin, growth and comparisons. Every "no answer" carries its reason. */
4883	+
4884	+export type YearStatus = 'reported' | 'flagged' | 'missing' | 'unresolved'
4885	+
4886	+export type Comparable = {
4887	+  year: string
4888	+  status: YearStatus
4889	+  revenue: number | null
4890	+  profit: number | null
4891	+  /** The company did not exist for the whole year. */
4892	+  partial: boolean
4893	+}
4894	+
4895	+export type Margin = { ratio: number; reason: null } | { ratio: null; reason: 'missing' | 'zero-revenue' | 'negative-revenue' }
4896	+
4897	+export function profitMargin(revenue: number | null, profit: number | null): Margin {
4898	+  if (revenue === null || profit === null) return { ratio: null, reason: 'missing' }
4899	+  if (revenue === 0) return { ratio: null, reason: 'zero-revenue' }
4900	+  if (revenue < 0) return { ratio: null, reason: 'negative-revenue' }
4901	+  return { ratio: profit / revenue, reason: null }
4902	+}
4903	+
4904	+export const isLoss = (profit: number | null) => profit !== null && profit < 0
4905	+
4906	+export type GrowthBlock = 'first-year' | 'missing-value' | 'previous-missing' | 'previous-unresolved' | 'zero-or-negative-base' | 'flagged'
4907	+
4908	+export type Growth =
4909	+  | { available: true; change: number; from: string; caveats: Array<'from-partial-year'> }
4910	+  | { available: false; reason: GrowthBlock; asFiled: number | null }
4911	+
4912	+/** Change from the financial year immediately before. Never reaches across a gap. */
4913	+export function yearOnYear(previous: Comparable | undefined, current: Comparable): Growth {
4914	+  const block = (reason: GrowthBlock, asFiled: number | null = null): Growth => ({ available: false, reason, asFiled })
4915	+  if (!previous) return block('first-year')
4916	+  if (current.revenue === null) return block('missing-value')
4917	+  if (previous.status === 'unresolved') return block('previous-unresolved')
4918	+  if (previous.revenue === null) return block('previous-missing')
4919	+  if (previous.revenue <= 0 || current.revenue < 0) return block('zero-or-negative-base')
4920	+  const change = (current.revenue - previous.revenue) / previous.revenue
4921	+  if (previous.status === 'flagged' || current.status === 'flagged') return block('flagged', change)
4922	+  return { available: true, change, from: previous.year, caveats: previous.partial ? ['from-partial-year'] : [] }
4923	+}
4924	+
4925	+export type Comparison = {
4926	+  from: string
4927	+  to: string
4928	+  years: number
4929	+  change: number
4930	+  /** Compound rate per year, when the span is longer than one year. */
4931	+  perYear: number
4932	+  skipped: string[]
4933	+}
4934	+
4935	+/** The latest year against the nearest earlier year that can be trusted, naming what it skips. */
4936	+export function latestComparison(series: readonly Comparable[]): Comparison | null {
4937	+  const usable = (y: Comparable) => y.status === 'reported' && y.revenue !== null && y.revenue > 0
4938	+  const toIndex = series.findLastIndex(usable)
4939	+  const fromIndex = series.slice(0, Math.max(toIndex, 0)).findLastIndex(usable)
4940	+  if (toIndex < 0 || fromIndex < 0) return null
4941	+  const from = series[fromIndex]!
4942	+  const to = series[toIndex]!
4943	+  const years = toIndex - fromIndex
4944	+  return {
4945	+    from: from.year,
4946	+    to: to.year,
4947	+    years,
4948	+    change: to.revenue! / from.revenue! - 1,
4949	+    perYear: (to.revenue! / from.revenue!) ** (1 / years) - 1,
4950	+    skipped: series.slice(fromIndex + 1, toIndex).map((y) => y.year),
4951	+  }
4952	+}
4953	+
4954	+export type ProfitChange = 'turned-to-profit' | 'turned-to-loss' | 'higher' | 'lower' | 'unchanged' | null
4955	+
4956	+/** Words rather than a percentage: a percentage between a loss and a profit has no meaning. */
4957	+export function profitChange(previous: number | null | undefined, current: number | null): ProfitChange {
4958	+  if (previous === null || previous === undefined || current === null) return null
4959	+  if (previous <= 0 && current > 0) return 'turned-to-profit'
4960	+  if (previous >= 0 && current < 0) return 'turned-to-loss'
4961	+  return current > previous ? 'higher' : current < previous ? 'lower' : 'unchanged'
4962	+}
4963	diff --git a/src/services/financial/statements.ts b/src/services/financial/statements.ts
4964	new file mode 100644
4965	index 0000000..1f33b79
4966	--- /dev/null
4967	+++ b/src/services/financial/statements.ts
4968	@@ -0,0 +1,49 @@
4969	+import type { Confidence, Filing, Issue } from '../../data/models'
4970	+
4971	+export type Selection = {
4972	+  /** The accounts used for the year, or null when they cannot be chosen safely. */
4973	+  current: Filing | null
4974	+  /** Every other version, oldest first. Nothing is discarded. */
4975	+  superseded: Filing[]
4976	+  confidence: Confidence
4977	+  issues: Issue[]
4978	+}
4979	+
4980	+const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row
4981	+const sameFigures = (a: Filing, b: Filing) => a.revenueInr === b.revenueInr && a.profitInr === b.profitInr
4982	+
4983	+/**
4984	+ * Chooses the accounts for one financial year.
4985	+ * 1. A filing marked "Revised" beats one that is not.
4986	+ * 2. Among equals, the later filing date wins.
4987	+ * 3. If the latest two share a date (or a date is unreadable) and their figures differ, choose none.
4988	+ */
4989	+export function selectStatement(year: string, accounts: readonly Filing[]): Selection {
4990	+  if (!accounts.length) return { current: null, superseded: [], confidence: 'confirmed', issues: [] }
4991	+  const ordered = [...accounts].sort(byDate)
4992	+  if (ordered.length === 1) return { current: ordered[0]!, superseded: [], confidence: 'high', issues: [] }
4993	+
4994	+  const revised = ordered.filter((f) => f.revised)
4995	+  const pool = revised.length ? revised : ordered
4996	+  const latest = pool.at(-1)!
4997	+  const rows = ordered.map((f) => f.row)
4998	+  const filings = ordered.map((f) => f.id)
4999	+
5000	+  const unresolved = pool.some(
```

---

### 24. Claude

*2026-12-25 17:09:16 IST · saved record 49 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1037]`

<!-- copy line=49 part=0 field="input-rest" bytes=163 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 5001,
 "limit": 1200
}
```

---

### 25. Tool result

*2026-12-25 17:09:16 IST · saved record 50*

Tool: **Read** · call `[TOOL CALL 1037]`

<!-- copy line=50 part=0.0 field="result" bytes=69110 fenced=1 -->
```text
5001	+    (other) => other !== latest && !sameFigures(other, latest) && (!other.filedOn || !latest.filedOn || other.filedOn === latest.filedOn),
5002	+  )
5003	+  if (unresolved) {
5004	+    return {
5005	+      current: null,
5006	+      superseded: ordered,
5007	+      confidence: 'low',
5008	+      issues: [{ code: 'unresolved-accounts', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${year} has different accounts and no way to tell which is current. No figure is shown.`, rows, filings, year }],
5009	+    }
5010	+  }
5011	+
5012	+  const issue: Issue = revised.length
5013	+    ? { code: 'revised-accounts', kind: 'confirmed', severity: 'medium', confidence: 'high', message: `${year} accounts were revised. ${latest.id} is used; earlier versions are kept.`, rows, filings, year }
5014	+    : { code: 'unmarked-multiple-accounts', kind: 'possible', severity: 'medium', confidence: 'low', message: `${year} has more than one set of accounts and none is marked as revised. The latest, ${latest.id}, is used.`, rows, filings, year }
5015	+
5016	+  return { current: latest, superseded: ordered.filter((f) => f !== latest), confidence: revised.length ? 'high' : 'low', issues: [issue] }
5017	+}
5018	diff --git a/src/services/financial/summary.ts b/src/services/financial/summary.ts
5019	new file mode 100644
5020	index 0000000..9db714e
5021	--- /dev/null
5022	+++ b/src/services/financial/summary.ts
5023	@@ -0,0 +1,87 @@
5024	+import type { Filing, Issue, RejectedRecord } from '../../data/models'
5025	+import { checkLoans, reconstructBoard } from '../anomalies/events'
5026	+import { normalize } from '../normalization/normalize'
5027	+import { validateDataset } from '../validation/validate'
5028	+import { findDuplicates } from './duplicates'
5029	+import { latestComparison, type Comparison } from './metrics'
5030	+import { buildYears, type YearRecord } from './years'
5031	+
5032	+export type FinancialSummary = {
5033	+  company: string | null
5034	+  note: string | null
5035	+  counts: { records: number; uniqueIds: number; rejected: number; distinct: number }
5036	+  /** Every readable record, including repeats and superseded versions. */
5037	+  filings: Filing[]
5038	+  rejected: RejectedRecord[]
5039	+  repeatOf: Map<number, number>
5040	+  years: YearRecord[]
5041	+  /** Most recent year with a trusted figure. */
5042	+  latest: YearRecord | null
5043	+  comparison: Comparison | null
5044	+  reportedYears: string[]
5045	+  profitYears: string[]
5046	+  lossYears: string[]
5047	+  missingYears: string[]
5048	+  flaggedYears: string[]
5049	+  revisedYears: string[]
5050	+  incorporatedOn: string | null
5051	+  directors: string[]
5052	+  shareholders: Array<{ year: string; count: number; filing: string }>
5053	+  annualReturnGaps: string[]
5054	+  issues: Issue[]
5055	+}
5056	+
5057	+const severityOrder = { high: 0, medium: 1, low: 2, info: 3 } as const
5058	+
5059	+/** The whole pipeline: validate, normalize, deduplicate, select, calculate, check. Pure and repeatable. */
5060	+export function buildFinancialSummary(input: unknown): FinancialSummary {
5061	+  const validation = validateDataset(input)
5062	+  const { filings, issues: normalizationIssues } = normalize(validation.records)
5063	+  const { distinct, repeatOf, issues: duplicateIssues } = findDuplicates(filings)
5064	+  const { years, issues: yearIssues } = buildYears(distinct)
5065	+  const board = reconstructBoard(distinct)
5066	+
5067	+  const shareholders = distinct
5068	+    .filter((f) => f.form === 'Annual return' && f.financialYear && f.shareholders !== undefined)
5069	+    .map((f) => ({ year: f.financialYear!, count: f.shareholders!, filing: f.id }))
5070	+    .sort((a, b) => a.year.localeCompare(b.year))
5071	+
5072	+  const returnYears = new Set(shareholders.map((s) => s.year))
5073	+  const annualReturnGaps = years.map((y) => y.year).filter((year) => !returnYears.has(year))
5074	+  const returnIssues: Issue[] = annualReturnGaps.length
5075	+    ? [{ code: 'missing-annual-return', kind: 'gap', severity: 'low', confidence: 'confirmed', message: `No annual return in the data for ${annualReturnGaps.join(', ')}. The data may be a selection.`, rows: [], filings: [] }]
5076	+    : []
5077	+
5078	+  const yearsWhere = (test: (year: YearRecord) => boolean) => years.filter(test).map((y) => y.year)
5079	+  const hasFigures = (y: YearRecord) => y.revenue !== null && y.profit !== null
5080	+  const issues = [...validation.issues, ...normalizationIssues, ...duplicateIssues, ...yearIssues, ...checkLoans(distinct), ...board.issues, ...returnIssues]
5081	+
5082	+  return {
5083	+    company: validation.company,
5084	+    note: validation.note,
5085	+    counts: {
5086	+      records: filings.length + validation.rejected.length,
5087	+      uniqueIds: new Set(filings.map((f) => f.id)).size,
5088	+      rejected: validation.rejected.length,
5089	+      distinct: distinct.length,
5090	+    },
5091	+    filings,
5092	+    rejected: validation.rejected,
5093	+    repeatOf,
5094	+    years,
5095	+    latest: years.findLast((y) => y.status === 'reported' && hasFigures(y)) ?? null,
5096	+    comparison: latestComparison(years),
5097	+    reportedYears: yearsWhere(hasFigures),
5098	+    profitYears: yearsWhere((y) => y.profit !== null && y.profit > 0),
5099	+    lossYears: yearsWhere((y) => y.loss),
5100	+    missingYears: yearsWhere((y) => y.status === 'missing'),
5101	+    flaggedYears: yearsWhere((y) => y.status === 'flagged'),
5102	+    revisedYears: yearsWhere((y) => y.revised),
5103	+    incorporatedOn: distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0] ?? null,
5104	+    directors: board.directors,
5105	+    shareholders,
5106	+    annualReturnGaps,
5107	+    issues: issues.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]),
5108	+  }
5109	+}
5110	+
5111	diff --git a/src/services/financial/years.ts b/src/services/financial/years.ts
5112	new file mode 100644
5113	index 0000000..a269f56
5114	--- /dev/null
5115	+++ b/src/services/financial/years.ts
5116	@@ -0,0 +1,85 @@
5117	+import type { Confidence, Filing, Issue } from '../../data/models'
5118	+import { findScaleOutliers, SCALE_FACTOR } from '../anomalies/scale'
5119	+import { yearRange, yearStart } from '../normalization/dates'
5120	+import { isLoss, profitChange, profitMargin, yearOnYear, type Comparable, type Margin, type Growth, type ProfitChange } from './metrics'
5121	+import { selectStatement } from './statements'
5122	+
5123	+export type YearRecord = Comparable & {
5124	+  source: Filing | null
5125	+  /** Earlier or competing versions of the same year. */
5126	+  history: Filing[]
5127	+  revised: boolean
5128	+  margin: Margin
5129	+  loss: boolean
5130	+  growth: Growth
5131	+  profitChange: ProfitChange
5132	+  /** Rupee change in profit, under the same conditions as profitChange. */
5133	+  profitDelta: number | null
5134	+  confidence: Confidence
5135	+  limitations: string[]
5136	+}
5137	+
5138	+export function buildYears(distinct: readonly Filing[]): { years: YearRecord[]; issues: Issue[] } {
5139	+  const issues: Issue[] = []
5140	+  const accounts = distinct.filter((f) => f.form === 'Accounts' && f.financialYear)
5141	+  const incorporated = distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0]
5142	+
5143	+  const selected = yearRange(accounts.map((f) => f.financialYear!)).map((year) => {
5144	+    const selection = selectStatement(year, accounts.filter((f) => f.financialYear === year))
5145	+    issues.push(...selection.issues)
5146	+    return { year, ...selection }
5147	+  })
5148	+
5149	+  const outliers = new Map(findScaleOutliers(selected.map((s) => ({ year: s.year, revenue: s.current?.revenueInr ?? null }))).map((o) => [o.year, o]))
5150	+
5151	+  const years: YearRecord[] = []
5152	+  for (const { year, current, superseded, confidence } of selected) {
5153	+    const revenue = current?.revenueInr ?? null
5154	+    const profit = current?.profitInr ?? null
5155	+    const unresolved = !current && superseded.length > 0
5156	+    const outlier = outliers.get(year)
5157	+    const limitations: string[] = []
5158	+    const at = current ? { rows: [current.row], filings: [current.id], year } : { rows: [], filings: [], year }
5159	+
5160	+    if (!current && !unresolved) {
5161	+      issues.push({ code: 'missing-year', kind: 'gap', severity: 'high', confidence: 'confirmed', message: `There are no accounts for ${year} in the data.`, ...at })
5162	+      limitations.push('No accounts in the data. Figures are unknown, not zero.')
5163	+    }
5164	+    if (unresolved) limitations.push('Competing accounts: none can be chosen.')
5165	+    if (current && (revenue === null || profit === null)) limitations.push('A figure is missing or unreadable in the filing.')
5166	+    if (outlier) {
5167	+      const message = `${year} revenue is ${outlier.direction === 'far-below' ? 'far below' : 'far above'} ${outlier.neighbours.join(' and ')} (at least ${SCALE_FACTOR} times). The unit or figure may be wrong; it is shown as filed.`
5168	+      issues.push({ code: 'scale-outlier', kind: 'possible', severity: 'high', confidence: 'medium', message, ...at })
5169	+      limitations.push(message)
5170	+    }
5171	+    if (revenue !== null && revenue < 0) issues.push({ code: 'negative-revenue', kind: 'possible', severity: 'high', confidence: 'medium', message: `${year} revenue is filed as negative.`, ...at })
5172	+    if (revenue === 0) issues.push({ code: 'zero-revenue', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `${year} revenue is filed as zero.`, ...at })
5173	+
5174	+    // Incorporated after the year began, so the company did not trade for all of it.
5175	+    const partial = !!incorporated && incorporated > yearStart(year) && incorporated <= `${Number(year.slice(0, 4)) + 1}-03-31`
5176	+    if (partial) {
5177	+      issues.push({ code: 'partial-first-year', kind: 'note', severity: 'medium', confidence: 'medium', message: `The company was incorporated during ${year}, so that year is probably shorter than 12 months.`, ...at })
5178	+      limitations.push('Probably shorter than 12 months.')
5179	+    }
5180	+
5181	+    const status = unresolved ? 'unresolved' : !current ? 'missing' : outlier ? 'flagged' : 'reported'
5182	+    const base: Comparable = { year, status, revenue, profit, partial }
5183	+    const previous = years.at(-1)
5184	+    const comparable = status === 'reported' && previous?.status === 'reported'
5185	+    years.push({
5186	+      ...base,
5187	+      source: current,
5188	+      history: superseded,
5189	+      revised: !!current?.revised,
5190	+      margin: profitMargin(revenue, profit),
5191	+      loss: isLoss(profit),
5192	+      growth: yearOnYear(previous, base),
5193	+      // Not stated against or from a doubtful figure.
5194	+      profitChange: comparable ? profitChange(previous.profit, profit) : null,
5195	+      profitDelta: comparable && previous.profit !== null && profit !== null ? profit - previous.profit : null,
5196	+      confidence: status === 'reported' ? confidence : status === 'missing' ? 'confirmed' : 'low',
5197	+      limitations,
5198	+    })
5199	+  }
5200	+  return { years, issues }
5201	+}
5202	diff --git a/src/services/narrative/chapters.ts b/src/services/narrative/chapters.ts
5203	new file mode 100644
5204	index 0000000..4bfde6f
5205	--- /dev/null
5206	+++ b/src/services/narrative/chapters.ts
5207	@@ -0,0 +1,49 @@
5208	+/* Groups the timeline by what the figures show, not by fixed dates. */
5209	+import type { FinancialSummary } from '../financial/summary'
5210	+import type { Chapter, StoryEvent } from './types'
5211	+import { money } from './words'
5212	+import { trusted, yearFacts } from './years'
5213	+
5214	+export function buildChapters(summary: FinancialSummary, events: readonly StoryEvent[]): Chapter[] {
5215	+  const facts = yearFacts(summary)
5216	+  const firstProfit = facts.firstProfit?.year
5217	+  const firstGap = summary.missingYears[0]
5218	+
5219	+  // Boundaries: the year after the first profit, and the first year with no accounts.
5220	+  const starts = [...new Set([events[0]?.year, firstProfit && nextYear(firstProfit), firstGap].filter((y): y is string => !!y))].sort()
5221	+
5222	+  return starts.flatMap((start, i) => {
5223	+    const end = starts[i + 1]
5224	+    const inside = events.filter((e) => e.year >= start && (!end || e.year < end))
5225	+    if (!inside.length) return []
5226	+    const years = summary.years.filter((y) => y.year >= start && (!end || y.year < end))
5227	+    const good = years.filter(trusted)
5228	+    // Measured from the last reliable year before the chapter, so a rise at its start is not lost.
5229	+    const before = summary.years.filter((y) => y.year < start && trusted(y)).at(-1)
5230	+    const [from, to] = [before ?? good[0], good.at(-1)]
5231	+    const rose = !!from && !!to && to.revenue! > from.revenue!
5232	+    const hasLoss = good.some((y) => y.loss)
5233	+
5234	+    const title =
5235	+      i === 0 && firstProfit && start < firstProfit
5236	+        ? 'Starting out'
5237	+        : start === firstGap
5238	+          ? rose ? 'A missing year, then higher figures' : 'After a missing year'
5239	+          : rose && hasLoss && to!.loss ? 'Growth, then a loss' : rose ? 'Growth' : hasLoss ? 'A harder period' : 'The next years'
5240	+
5241	+    const intro = !from
5242	+      ? 'No year in this period has figures that can be relied on.'
5243	+      : from === to
5244	+        ? `One year of reliable figures: revenue of ${money(from.revenue!)} in ${from.year}.`
5245	+        : `Revenue went from ${money(from.revenue!)} in ${from.year} to ${money(to!.revenue!)} in ${to!.year}.`
5246	+
5247	+    const first = inside[0]!.year
5248	+    const last = inside.at(-1)!.year
5249	+    return [{ id: `chapter-${first}`, title, period: first === last ? first : `${first} to ${last}`, intro, events: inside }]
5250	+  })
5251	+}
5252	+
5253	+const nextYear = (year: string) => {
5254	+  const start = Number(year.slice(0, 4)) + 1
5255	+  return `${start}-${String((start + 1) % 100).padStart(2, '0')}`
5256	+}
5257	diff --git a/src/services/narrative/charts.ts b/src/services/narrative/charts.ts
5258	new file mode 100644
5259	index 0000000..caae9d0
5260	--- /dev/null
5261	+++ b/src/services/narrative/charts.ts
5262	@@ -0,0 +1,105 @@
5263	+/* The words around the charts, and the series they plot. All figures come from the engine. */
5264	+import type { FinancialSummary } from '../financial/summary'
5265	+import type { YearRecord } from '../financial/years'
5266	+import type { ChangeRow, ChartStory, YearView } from './types'
5267	+import { list, money, percent } from './words'
5268	+
5269	+/**
5270	+ * One point for every financial year, absent ones included. A year without a value stays null,
5271	+ * which the charts draw as an empty slot and a break in the line, never as zero.
5272	+ */
5273	+export const chartSeries = (years: readonly YearView[], measure: 'revenue' | 'profit' | 'margin') =>
5274	+  years.map((y) => ({ year: y.year, value: y[measure], flagged: y.status === 'check', revised: y.status === 'revised' }))
5275	+
5276	+export const signedPercent = (ratio: number) => `${ratio < 0 ? '−' : ''}${percent(ratio)}`
5277	+
5278	+type Valued = { year: string; value: number; flagged: boolean }
5279	+
5280	+function extremes(series: ReturnType<typeof chartSeries>) {
5281	+  const valued = series.filter((p): p is typeof p & Valued => p.value !== null)
5282	+  if (!valued.length) return null
5283	+  const sorted = [...valued].sort((a, b) => a.value - b.value)
5284	+  return { valued, low: sorted[0]!, high: sorted.at(-1)! }
5285	+}
5286	+
5287	+const caution = (p: Valued) => (p.flagged ? ' (needs checking)' : '')
5288	+const at = (p: Valued, text = money(p.value)) => `${text} in ${p.year}${caution(p)}`
5289	+
5290	+function summaries(summary: FinancialSummary, years: readonly YearView[]): ChartStory['summaries'] {
5291	+  const gaps = summary.missingYears.length ? ` No accounts for ${list(summary.missingYears)}.` : ''
5292	+  const revenue = extremes(chartSeries(years, 'revenue'))
5293	+  const profit = extremes(chartSeries(years, 'profit'))
5294	+  const margin = extremes(chartSeries(years, 'margin'))
5295	+  const losses = profit?.valued.filter((p) => p.value < 0) ?? []
5296	+  const flagged = margin?.valued.filter((p) => p.flagged).map((p) => p.year) ?? []
5297	+
5298	+  return {
5299	+    revenue: revenue ? `Highest ${at(revenue.high)}, lowest ${at(revenue.low)}.${gaps}` : 'No revenue figures.',
5300	+    profit: profit
5301	+      ? `${losses.length ? `Losses in ${list(losses.map((p) => p.year))}, the largest ${money(-profit.low.value)}.` : 'No losses.'}${profit.high.value > 0 ? ` Largest profit ${at(profit.high)}.` : ''}${gaps}`
5302	+      : 'No profit figures.',
5303	+    margin: margin
5304	+      ? `From ${at(margin.low, signedPercent(margin.low.value))} to ${at(margin.high, signedPercent(margin.high.value))}.${flagged.length ? ` ${list(flagged)} comes from figures that need checking.` : ''}${gaps}`
5305	+      : 'No year has the figures needed for a margin.',
5306	+  }
5307	+}
5308	+
5309	+function changeRow(year: YearRecord, previous: YearRecord): ChangeRow {
5310	+  const { growth, profitChange, profitDelta } = year
5311	+  const flagged = [previous, year].filter((y) => y.status === 'flagged').map((y) => y.year)
5312	+  const blocked = {
5313	+    'first-year': 'No year before it',
5314	+    'missing-value': `No usable accounts for ${year.year}`,
5315	+    'previous-missing': `No usable accounts for ${previous.year}`,
5316	+    'previous-unresolved': `${previous.year} has competing accounts`,
5317	+    'zero-or-negative-base': 'Revenue is zero or negative',
5318	+    flagged: `${list(flagged)} needs checking`,
5319	+  }
5320	+  const amount = profitDelta === null ? '' : money(Math.abs(profitDelta))
5321	+  const profitWords = {
5322	+    'turned-to-profit': `Loss to profit, up ${amount}`,
5323	+    'turned-to-loss': `Profit to loss, down ${amount}`,
5324	+    higher: `Up ${amount}`,
5325	+    lower: `Down ${amount}`,
5326	+    unchanged: 'No change',
5327	+  }
5328	+  return {
5329	+    year: year.year,
5330	+    filing: year.source?.id ?? null,
5331	+    previousFiling: previous.source?.id ?? null,
5332	+    revenue: growth.available
5333	+      ? `${growth.change > 0 ? 'Up' : growth.change < 0 ? 'Down' : 'No change,'} ${percent(growth.change)}${growth.caveats.includes('from-partial-year') ? ', from a shorter first year' : ''}`
5334	+      : null,
5335	+    revenueBlocked: growth.available ? null : blocked[growth.reason],
5336	+    profit: profitChange && profitWords[profitChange],
5337	+  }
5338	+}
5339	+
5340	+function readingNotes(summary: FinancialSummary): ChartStory['readingNotes'] {
5341	+  const { years } = summary
5342	+  const usable = (y: YearRecord) => y.status === 'reported' && y.revenue !== null
5343	+  return years.flatMap((year, i) => {
5344	+    if (year.status === 'flagged') {
5345	+      const around = [years.slice(0, i).findLast(usable), years.slice(i + 1).find(usable)].filter((y) => !!y)
5346	+      return [{
5347	+        text: `${year.year} revenue is filed as ${money(year.revenue!)}, against ${list(around.map((y) => `${money(y.revenue!)} in ${y.year}`))}. The data cannot show whether business changed that sharply or the figure or unit is wrong.`,
5348	+        sources: [year, ...around].flatMap((y) => (y.source ? [y.source.id] : [])),
5349	+      }]
5350	+    }
5351	+    if (year.status === 'missing') return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: [] }]
5352	+    if (year.revised && year.source && year.history.length) {
5353	+      return [{ text: `${year.year} shows the revised accounts. The first version is kept.`, sources: [year.source.id, ...year.history.map((f) => f.id)] }]
5354	+    }
5355	+    return []
5356	+  })
5357	+}
5358	+
5359	+export function buildChartStory(summary: FinancialSummary, years: readonly YearView[]): ChartStory {
5360	+  const units = [...new Set(years.flatMap((y) => (y.asFiled ? [y.asFiled.unit] : [])))]
5361	+  return {
5362	+    summaries: summaries(summary, years),
5363	+    readingNotes: readingNotes(summary),
5364	+    unitsNote: units.length > 1 ? `Accounts were filed in ${list(units)}. All are converted to the same scale here.` : units.length ? `Accounts were filed in ${units[0]}.` : '',
5365	+    changes: summary.years.slice(1).map((year, i) => changeRow(year, summary.years[i]!)),
5366	+  }
5367	+}
5368	diff --git a/src/services/narrative/events.ts b/src/services/narrative/events.ts
5369	new file mode 100644
5370	index 0000000..8c0548a
5371	--- /dev/null
5372	+++ b/src/services/narrative/events.ts
5373	@@ -0,0 +1,186 @@
5374	+/* One timeline entry for each thing the filings record, placed in time. */
5375	+import type { Filing } from '../../data/models'
5376	+import type { FinancialSummary } from '../financial/summary'
5377	+import type { YearRecord } from '../financial/years'
5378	+import { financialYearOf } from '../normalization/dates'
5379	+import type { StoryEvent } from './types'
5380	+import { capitalise, date, figures, inWords, list, money, plural } from './words'
5381	+import { statusOf, trusted, yearFacts, yearSentence, yearTitle } from './years'
5382	+
5383	+const yearEnd = (year: string) => `${Number(year.slice(0, 4)) + 1}-03-31`
5384	+const filedPhrase = (filing: Filing) => (filing.filedOn ? `filed ${date(filing.filedOn)}` : 'filing date unreadable')
5385	+const filed = (filing: Filing) => capitalise(filedPhrase(filing))
5386	+
5387	+function sameYearContext(years: readonly YearRecord[], year: string): string | null {
5388	+  const record = years.find((y) => y.year === year)
5389	+  if (!record) return null
5390	+  if (record.status === 'missing') return `There are no accounts for ${year} to set this against.`
5391	+  if (!trusted(record)) return null
5392	+  return `For ${year} as a whole, ${figures(record.revenue!, record.profit!)}. The filings do not link the two.`
5393	+}
5394	+
5395	+export function buildEvents(summary: FinancialSummary): StoryEvent[] {
5396	+  const { years } = summary
5397	+  const facts = yearFacts(summary)
5398	+  const events: StoryEvent[] = []
5399	+  const distinct = summary.filings.filter((f) => !summary.repeatOf.has(f.row))
5400	+  const dated = distinct.filter((f): f is Filing & { filedOn: string } => !!f.filedOn)
5401	+  const loanConcerns = summary.issues.filter((i) => i.code === 'loan-order')
5402	+
5403	+  /** An event that happens on the day its filing was made. */
5404	+  const onFiling = (filing: Filing & { filedOn: string }, rest: Pick<StoryEvent, 'category' | 'kind' | 'title' | 'what' | 'why'> & Partial<StoryEvent>) => {
5405	+    const year = financialYearOf(filing.filedOn)
5406	+    events.push({ key: `${rest.kind}-${filing.row}`, date: filing.filedOn, year, when: filed(filing), context: sameYearContext(years, year), sources: [filing.id], ...rest })
5407	+  }
5408	+
5409	+  for (const filing of dated) {
5410	+    const amount = filing.amountInr === undefined ? null : money(filing.amountInr)
5411	+    if (filing.form === 'Incorporation') {
5412	+      const directors = filing.directors ?? []
5413	+      onFiling(filing, {
5414	+        category: 'milestone',
5415	+        kind: 'start',
5416	+        title: 'The company is registered',
5417	+        what: `${directors.length ? `It began with ${inWords(directors.length)} ${directors.length === 1 ? 'director' : 'directors'}, ${list(directors)}` : 'No directors are named'}${filing.capitalInr === undefined ? '.' : `, and capital of ${money(filing.capitalInr)}.`}`,
5418	+        why: 'This is the start of the company’s public record.',
5419	+        context: null,
5420	+      })
5421	+    } else if (filing.form === 'Share allotment') {
5422	+      const each = filing.shares && filing.raisedInr ? ` That is about ${money(Math.round(filing.raisedInr / filing.shares))} a share (calculated).` : ''
5423	+      onFiling(filing, {
5424	+        category: 'financial',
5425	+        kind: 'shares',
5426	+        title: filing.raisedInr === undefined ? 'New shares are issued' : `${money(filing.raisedInr)} raised by issuing shares`,
5427	+        what: `${filing.shares === undefined ? 'Shares' : `${filing.shares.toLocaleString('en-IN')} shares`} were issued.${each}`,
5428	+        why: 'Issuing shares brings in money without taking a loan. The data does not say who bought them or how the money was used.',
5429	+      })
5430	+    } else if (filing.form === 'Loan registered' || filing.form === 'Loan repaid') {
5431	+      const concern = loanConcerns.find((issue) => issue.rows.includes(filing.row))
5432	+      const repaid = filing.form === 'Loan repaid'
5433	+      onFiling(filing, {
5434	+        category: concern ? 'concern' : 'financial',
5435	+        kind: 'loan',
5436	+        status: concern ? 'check' : undefined,
5437	+        title: `${amount ? `A ${amount} loan` : 'A loan'} is ${repaid ? 'recorded as repaid' : 'registered'}`,
5438	+        what: `${repaid ? 'A repayment to' : 'A loan from'} ${filing.lender ?? 'an unnamed lender'}${amount ? ` of ${amount}.` : '. The amount is not stated.'}`,
5439	+        why: concern
5440	+          ? 'The repayment is dated before the registration. A date may be wrong, or these may be two different loans, so the data cannot show whether this money is still owed.'
5441	+          : repaid
5442	+            ? 'A repayment means the loan is recorded as paid back.'
5443	+            : 'A registered loan shows the company borrowed from this lender. The terms are not in the data.',
5444	+        sources: concern ? [...new Set([filing.id, ...concern.filings])] : [filing.id],
5445	+      })
5446	+    }
5447	+  }
5448	+
5449	+  // Departures and appointments filed on the same day are one change to the board.
5450	+  const moves = dated.filter((f) => (f.form === 'Director left' || f.form === 'Director joined') && f.name)
5451	+  for (const day of [...new Set(moves.map((f) => f.filedOn))]) {
5452	+    const sameDay = moves.filter((f) => f.filedOn === day)
5453	+    const left = sameDay.filter((f) => f.form === 'Director left').map((f) => f.name!)
5454	+    const joined = sameDay.filter((f) => f.form === 'Director joined').map((f) => f.name!)
5455	+    const count = (names: string[]) => (names.length === 1 ? 'A director' : plural(names.length, 'director'))
5456	+    onFiling(sameDay[0]!, {
5457	+      category: 'corporate',
5458	+      kind: 'directors',
5459	+      title: left.length && joined.length ? 'The board changes' : left.length ? `${count(left)} leaves` : `${count(joined)} joins`,
5460	+      what: capitalise([left.length ? `${list(left)} left` : '', joined.length ? `${list(joined)} joined` : ''].filter(Boolean).join(' and ')) + '.',
5461	+      why: 'Directors run the company and answer for what it files.',
5462	+      sources: sameDay.map((f) => f.id),
5463	+    })
5464	+  }
5465	+
5466	+  // One entry for the first shareholder count, and one for each change.
5467	+  let holders: StoryEvent | null = null
5468	+  let count: number | null = null
5469	+  for (const record of summary.shareholders) {
5470	+    if (record.count === count && holders) {
5471	+      holders.sources.push(record.filing)
5472	+      holders.what = `${plural(record.count, 'shareholder')}, unchanged up to the ${record.year} annual return.`
5473	+      continue
5474	+    }
5475	+    const filing = distinct.find((f) => f.id === record.filing && f.form === 'Annual return')!
5476	+    holders = {
5477	+      key: `shareholders-${filing.row}`,
5478	+      date: yearEnd(record.year),
5479	+      year: record.year,
5480	+      category: 'corporate',
5481	+      kind: 'shareholders',
5482	+      title: count === null ? `${plural(record.count, 'shareholder')} on record` : `Shareholders go from ${count} to ${record.count}`,
5483	+      when: `Annual return for ${record.year}, ${filedPhrase(filing)}`,
5484	+      what: `${plural(record.count, 'shareholder')} in the ${record.year} annual return.`,
5485	+      why: count === null ? 'Shareholders are the owners. The data does not show how much each one holds.' : 'Ownership is spread over a different number of people. The date of the change and each holding are not in the data.',
5486	+      context: null,
5487	+      sources: [record.filing],
5488	+    }
5489	+    count = record.count
5490	+    events.push(holders)
5491	+  }
5492	+
5493	+  for (const year of years) {
5494	+    if (year.status === 'missing') {
5495	+      const around = [years.filter((y) => y.year < year.year && y.source).at(-1), years.find((y) => y.year > year.year && y.source)]
5496	+      events.push({
5497	+        key: `gap-${year.year}`,
5498	+        date: yearEnd(year.year),
5499	+        year: year.year,
5500	+        category: 'concern',
5501	+        kind: 'gap',
5502	+        status: 'missing',
5503	+        title: `No accounts for ${year.year}`,
5504	+        when: `Year ending March ${yearEnd(year.year).slice(0, 4)}`,
5505	+        what: 'The data has accounts before and after this year, but none for it.',
5506	+        why: 'Revenue and profit for the year are unknown. They are not zero.',
5507	+        context: null,
5508	+        sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])),
5509	+      })
5510	+      continue
5511	+    }
5512	+    const source = year.source
5513	+    if (!source) continue
5514	+    const status = statusOf(year)
5515	+    const flagged = year.status === 'flagged'
5516	+    events.push({
5517	+      key: `results-${year.year}`,
5518	+      date: yearEnd(year.year),
5519	+      year: year.year,
5520	+      category: flagged ? 'concern' : year === facts.first || year === facts.firstProfit || (year === summary.latest && year.revenue === facts.highestRevenue) ? 'milestone' : 'financial',
5521	+      kind: 'results',
5522	+      status: status === 'asFiled' ? undefined : status,
5523	+      title: yearTitle(summary, year),
5524	+      when: `Year ending March ${yearEnd(year.year).slice(0, 4)}, ${filedPhrase(source)}`,
5525	+      what: year.revenue !== null && year.profit !== null ? `${capitalise(figures(year.revenue, year.profit))}.` : 'A figure is missing from this filing.',
5526	+      why: flagged
5527	+        ? 'If the figure is right, revenue fell steeply and then recovered. If the unit is wrong, it did not. Check before relying on it.'
5528	+        : year.loss
5529	+          ? 'A loss means costs were higher than revenue. The filings do not say why.'
5530	+          : 'Revenue shows how much business was done. Profit is what was left after costs.',
5531	+      context: yearSentence(summary, year),
5532	+      sources: [source.id],
5533	+    })
5534	+    if (year.revised && year.history.length) {
5535	+      const original = year.history[0]!
5536	+      const moved = (label: string, from: number | null, to: number | null) =>
5537	+        from === null || to === null || from === to ? null : `${label} ${to > from ? 'went up' : 'went down'} by ${money(Math.abs(to - from))}`
5538	+      const changes = [moved('revenue', original.revenueInr, year.revenue), moved('profit', original.profitInr, year.profit)].filter((c): c is string => !!c)
5539	+      events.push({
5540	+        key: `revision-${year.year}`,
5541	+        date: yearEnd(year.year),
5542	+        year: year.year,
5543	+        category: 'concern',
5544	+        kind: 'revision',
5545	+        status: 'revised',
5546	+        title: `${year.year} accounts were revised`,
5547	+        when: `${filed(source)}, after the first version`,
5548	+        what: changes.length ? `${capitalise(changes.join(' and '))}.` : 'The revenue and profit did not change.',
5549	+        why: 'The newer figures replace the earlier ones. The data gives no reason for the change.',
5550	+        context: null,
5551	+        sources: [source.id, ...year.history.map((f) => f.id)],
5552	+      })
5553	+    }
5554	+  }
5555	+
5556	+  // Oldest first. Within a year's end: results, then its revision, then the annual return.
5557	+  const rank: Partial<Record<StoryEvent['kind'], number>> = { gap: 1, results: 1, revision: 2, shareholders: 3 }
5558	+  return events.sort((a, b) => a.date.localeCompare(b.date) || (rank[a.kind] ?? 0) - (rank[b.kind] ?? 0) || a.key.localeCompare(b.key))
5559	+}
5560	diff --git a/src/services/narrative/issues.ts b/src/services/narrative/issues.ts
5561	new file mode 100644
5562	index 0000000..3b5c508
5563	--- /dev/null
5564	+++ b/src/services/narrative/issues.ts
5565	@@ -0,0 +1,84 @@
5566	+/* The engine's findings in plain language. */
5567	+import { toRupees } from '../normalization/money'
5568	+import type { FinancialSummary } from '../financial/summary'
5569	+import type { Issue, Note } from './types'
5570	+import { date, list, money, percent } from './words'
5571	+
5572	+const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)
5573	+
5574	+export function buildIssues(summary: FinancialSummary): { issues: Issue[]; notes: Note[] } {
5575	+  const issues: Issue[] = []
5576	+  const notes: Note[] = []
5577	+  const { years, filings } = summary
5578	+  const byRow = (row: number) => filings.find((f) => f.row === row)!
5579	+
5580	+  for (const year of years.filter((y) => y.status === 'flagged')) {
5581	+    const index = years.indexOf(year)
5582	+    const before = years.slice(0, index).filter((y) => y.status === 'reported' && y.revenue !== null).at(-1)
5583	+    const after = years.slice(index + 1).find((y) => y.status === 'reported' && y.revenue !== null)
5584	+    const low = (before ?? after)!.revenue! > year.revenue!
5585	+    const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
5586	+    // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
5587	+    const asCrores = year.source?.unit === 'lakhs' && low && year.source.raw.revenue !== undefined ? toRupees(Number(year.source.raw.revenue), 'crores') : null
5588	+    const fits = asCrores !== null && [before, after].every((y) => !y || (asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3))
5589	+    const around = [before && `${money(before.revenue!)} in ${before.year}`, after && `${money(after.revenue!)} in ${after.year}`].filter((s): s is string => !!s)
5590	+
5591	+    issues.push({
5592	+      id: `scale-${year.year}`,
5593	+      title: `${year.year} figures look far too ${low ? 'small' : 'large'}`,
5594	+      status: 'check',
5595	+      see: `Revenue is filed as ${money(year.revenue!)}, against ${list(around)}.`,
5596	+      matters: fall === null ? 'The trend depends heavily on whether this figure is right.' : `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}.`,
5597	+      handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.',
5598	+      confirm: `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`,
5599	+      sources: [year.source, before?.source, after?.source].flatMap((f) => (f ? [f.id] : [])),
5600	+    })
5601	+  }
5602	+
5603	+  for (const found of summary.issues) {
5604	+    const sources = [...new Set(found.filings)]
5605	+    if (found.code === 'loan-order') {
5606	+      const [repaid, ...registrations] = found.rows.map(byRow)
5607	+      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
5608	+      issues.push({
5609	+        id: `loan-order-${repaid!.row}`,
5610	+        title: 'Loan repaid before it was registered',
5611	+        status: 'check',
5612	+        see: `The repayment of ${money(repaid!.amountInr!)} is dated ${days(repaid!.filedOn!, registered)} days before the registration of a loan of the same amount from the same lender.`,
5613	+        matters: 'It is not possible to say whether the company still owes this money.',
5614	+        handling: `Shows both dates as filed (${date(repaid!.filedOn!)} and ${date(registered)}) and draws no conclusion.`,
5615	+        confirm: 'Check the loan and repayment dates with the lender or the original filings.',
5616	+        sources,
5617	+      })
5618	+    } else if (['unresolved-accounts', 'conflicting-id', 'unmarked-multiple-accounts', 'director-mismatch', 'negative-revenue'].includes(found.code)) {
5619	+      issues.push({ id: `${found.code}-${found.rows.join('-')}`, title: 'Records disagree', status: 'check', see: found.message, matters: 'Figures or facts that depend on these records may be wrong.', handling: 'Keeps every record and does not choose between them unless a rule allows it.', confirm: 'Check the original filings.', sources })
5620	+    } else if (found.code === 'revised-accounts') {
5621	+      notes.push({ title: `${found.year} accounts were revised`, text: 'The revised figures are used. The first version stays visible.', sources })
5622	+    } else if (found.code === 'repeated-filing') {
5623	+      notes.push({ title: 'One filing appears more than once', text: `${found.filings[0]} is listed ${found.rows.length} times with the same content. It is counted once.`, sources })
5624	+    } else if (found.code === 'missing-annual-return') {
5625	+      const held = summary.shareholders.map((s) => s.year)
5626	+      notes.push({ title: 'Few annual returns', text: `Returns appear for ${list(held)} only. This data may be a selection.`, sources: summary.shareholders.map((s) => s.filing) })
5627	+    } else if (found.code === 'partial-first-year') {
5628	+      notes.push({ title: 'The first year is short', text: `The company was registered during ${found.year}, so growth from that year is not like-for-like.`, sources })
5629	+    } else if (['missing-field', 'invalid-field', 'invalid-record', 'unknown-form', 'unparsed-date'].includes(found.code)) {
5630	+      notes.push({ title: 'A record could not be fully read', text: found.message, sources })
5631	+    }
5632	+  }
5633	+
5634	+  for (const year of summary.missingYears) {
5635	+    const index = years.findIndex((y) => y.year === year)
5636	+    const around = [years.slice(0, index).filter((y) => y.source).at(-1), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
5637	+    issues.push({
5638	+      id: `gap-${year}`,
5639	+      title: `No accounts for ${year}`,
5640	+      status: 'missing',
5641	+      see: `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`,
5642	+      matters: 'Performance in that year is unknown and one-year growth cannot be worked out.',
5643	+      handling: 'Leaves a marked gap. It is never shown as zero.',
5644	+      confirm: `Check whether ${year} accounts were filed.`,
5645	+      sources: [],
5646	+    })
5647	+  }
5648	+  return { issues, notes }
5649	+}
5650	diff --git a/src/services/narrative/story.ts b/src/services/narrative/story.ts
5651	new file mode 100644
5652	index 0000000..1d3efbb
5653	--- /dev/null
5654	+++ b/src/services/narrative/story.ts
5655	@@ -0,0 +1,119 @@
5656	+/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
5657	+import type { FinancialSummary } from '../financial/summary'
5658	+import { buildChapters } from './chapters'
5659	+import { buildChartStory } from './charts'
5660	+import { buildEvents } from './events'
5661	+import { buildIssues } from './issues'
5662	+import type { MapRow, Story } from './types'
5663	+import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
5664	+import { statusOf, trusted, yearViews } from './years'
5665	+
5666	+export function buildStory(summary: FinancialSummary): Story {
5667	+  const years = yearViews(summary)
5668	+  const events = buildEvents(summary)
5669	+  const { issues, notes } = buildIssues(summary)
5670	+  const good = summary.years.filter(trusted)
5671	+  const [first, latest] = [good[0], summary.latest]
5672	+  const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
5673	+  const toCheck = issues.filter((i) => i.status === 'check')
5674	+
5675	+  const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
5676	+  const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
5677	+  const direction = comparison
5678	+    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs checking.' : ''}`
5679	+    : null
5680	+
5681	+  const profitRecord = reportedYears.length
5682	+    ? `Profit in ${profitYears.length} of ${reportedYears.length} reported years.${lossYears.length ? ` Losses in ${list(lossYears)}.` : ' No losses.'}`
5683	+    : 'No year has both revenue and profit.'
5684	+
5685	+  const recordParts = [
5686	+    toCheck.length ? `${plural(toCheck.length, 'thing')} ${toCheck.length === 1 ? 'needs' : 'need'} checking` : '',
5687	+    missingYears.length ? `${plural(missingYears.length, 'year')} of accounts ${missingYears.length === 1 ? 'is' : 'are'} missing` : '',
5688	+  ].filter(Boolean)
5689	+  const records = recordParts.length ? `${recordParts.join(' and ')}.` : 'No gaps or conflicts were found.'
5690	+
5691	+  const opening: string[] = []
5692	+  if (summary.incorporatedOn) opening.push(`${summary.company ?? 'The company'} was registered in ${monthYear(summary.incorporatedOn)}.`)
5693	+  if (first && latest && first !== latest) {
5694	+    opening.push(`In ${first.year}, its first year of accounts, it ${result(first.profit!)} on ${money(first.revenue!)} of revenue. By ${latest.year} revenue was ${money(latest.revenue!)} and it ${result(latest.profit!)}.`)
5695	+  }
5696	+  const bumps = [
5697	+    lossYears.filter((y) => y !== first?.year).length ? `a loss in ${list(lossYears.filter((y) => y !== first?.year))}` : '',
5698	+    missingYears.length ? `no accounts for ${list(missingYears)}` : '',
5699	+    flaggedYears.length ? `${list(flaggedYears)} figures that need checking` : '',
5700	+  ].filter(Boolean)
5701	+  if (bumps.length) opening.push(`The way there was not straight: ${list(bumps)}.`)
5702	+
5703	+  const facts: string[] = []
5704	+  if (first && latest && first !== latest) {
5705	+    facts.push(`Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`)
5706	+  }
5707	+  facts.push(profitRecord)
5708	+  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push(`In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`)
5709	+
5710	+  const reading: string[] = []
5711	+  if (first && latest && first !== latest) {
5712	+    const bigger = latest.revenue! > first.revenue!
5713	+    reading.push(`On these filings the company does ${bigger ? 'much more' : 'less'} business than when it started${latest.profit! > 0 ? ' and was profitable in its latest year' : ' and lost money in its latest year'}.`)
5714	+  }
5715	+  reading.push('The filings do not say why revenue or profit changed.')
5716	+
5717	+  const recordMap: MapRow[] = [
5718	+    {
5719	+      label: 'Accounts',
5720	+      cells: summary.years.map((y) => {
5721	+        const status = statusOf(y)
5722	+        return { year: y.year, filing: y.source?.id, state: status === 'missing' ? 'absent' : status === 'asFiled' ? 'filed' : status }
5723	+      }),
5724	+    },
5725	+    {
5726	+      label: 'Annual return',
5727	+      cells: summary.years.map((y) => {
5728	+        const filing = summary.shareholders.find((s) => s.year === y.year)?.filing
5729	+        return { year: y.year, filing, state: filing ? 'filed' : 'absent' }
5730	+      }),
5731	+    },
5732	+  ]
5733	+
5734	+  // Later entries win, so the most important note for a row is set last.
5735	+  const filingNotes = new Map<number, string>()
5736	+  for (const year of summary.years) {
5737	+    for (const old of year.history) filingNotes.set(old.row, `Replaced by ${year.source?.id ?? 'no filing'}`)
5738	+    if (year.source && year.revised) filingNotes.set(year.source.row, 'Revised accounts')
5739	+    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs checking')
5740	+  }
5741	+  for (const issue of summary.issues) {
5742	+    if (issue.code === 'repeated-filing') for (const row of issue.rows) filingNotes.set(row, 'Listed twice')
5743	+    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs checking')
5744	+  }
5745	+
5746	+  const moneyIntro = [
5747	+    'Choose a year to see what was filed.',
5748	+    missingYears.length ? `${list(missingYears)} ${missingYears.length === 1 ? 'has' : 'have'} no accounts.` : '',
5749	+    flaggedYears.length ? `${list(flaggedYears)} ${flaggedYears.length === 1 ? 'needs' : 'need'} checking.` : '',
5750	+  ].filter(Boolean).join(' ')
5751	+
5752	+  return {
5753	+    years,
5754	+    charts: buildChartStory(summary, years),
5755	+    latest: years.find((y) => y.year === latest?.year) ?? null,
5756	+    headline: {
5757	+      incorporated: summary.incorporatedOn,
5758	+      marginPerHundred: latest?.margin.ratio != null ? Math.round(latest.margin.ratio * 100) : null,
5759	+      direction,
5760	+      directionSources: comparison ? [comparison.from, comparison.to].flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? []) : [],
5761	+      rising: (comparison?.change ?? 0) >= 0,
5762	+      profitRecord,
5763	+      records,
5764	+      moneyIntro,
5765	+    },
5766	+    opening,
5767	+    chapters: buildChapters(summary, events),
5768	+    issues,
5769	+    notes,
5770	+    recordMap,
5771	+    filingNotes,
5772	+    closing: { facts, reading, checkFirst: issues.map((i) => capitalise(i.title)) },
5773	+  }
5774	+}
5775	diff --git a/src/services/narrative/types.ts b/src/services/narrative/types.ts
5776	new file mode 100644
5777	index 0000000..3c75e89
5778	--- /dev/null
5779	+++ b/src/services/narrative/types.ts
5780	@@ -0,0 +1,90 @@
5781	+export type YearStatus = 'asFiled' | 'check' | 'revised' | 'missing'
5782	+
5783	+export type YearView = {
5784	+  year: string
5785	+  filing: string | null
5786	+  revenue: number | null
5787	+  profit: number | null
5788	+  status: YearStatus
5789	+  sentence: string
5790	+  /** Profit as a share of revenue, from the engine. null comes with the reason. */
5791	+  margin: number | null
5792	+  marginNote: string | null
5793	+  /** The numbers and unit exactly as filed. */
5794	+  asFiled: { unit: string; revenue: unknown; profit: unknown } | null
5795	+  /** The figures first filed, when the year was later revised. */
5796	+  original: { filing: string; revenue: number | null; profit: number | null } | null
5797	+}
5798	+
5799	+export type Category = 'milestone' | 'financial' | 'corporate' | 'concern'
5800	+export type EventKind = 'start' | 'results' | 'shares' | 'loan' | 'directors' | 'shareholders' | 'revision' | 'gap'
5801	+
5802	+export type StoryEvent = {
5803	+  key: string
5804	+  /** Position in time: the filing date, or the end of the year the figures cover. */
5805	+  date: string
5806	+  year: string
5807	+  category: Category
5808	+  kind: EventKind
5809	+  title: string
5810	+  /** When, in words. Only filing dates are known. */
5811	+  when: string
5812	+  /** What the filing says. */
5813	+  what: string
5814	+  /** Our explanation, never a claim of cause. */
5815	+  why: string
5816	+  /** Figures from the same year, for orientation only. */
5817	+  context: string | null
5818	+  status?: Exclude<YearStatus, 'asFiled'>
5819	+  sources: string[]
5820	+}
5821	+
5822	+export type Chapter = { id: string; title: string; period: string; intro: string; events: StoryEvent[] }
5823	+
5824	+export type Issue = { id: string; title: string; status: Exclude<YearStatus, 'asFiled'>; see: string; matters: string; handling: string; confirm: string; sources: string[] }
5825	+export type Note = { title: string; text: string; sources: string[] }
5826	+
5827	+export type MapState = 'filed' | 'revised' | 'check' | 'absent'
5828	+export type MapRow = { label: string; cells: Array<{ year: string; state: MapState; filing?: string }> }
5829	+
5830	+/** One year set against the year before. Each side is either a change or the reason there is none. */
5831	+export type ChangeRow = {
5832	+  year: string
5833	+  filing: string | null
5834	+  previousFiling: string | null
5835	+  revenue: string | null
5836	+  revenueBlocked: string | null
5837	+  profit: string | null
5838	+}
5839	+
5840	+export type ChartStory = {
5841	+  summaries: { revenue: string; profit: string; margin: string }
5842	+  /** What the charts cannot show by shape alone. */
5843	+  readingNotes: Array<{ text: string; sources: string[] }>
5844	+  unitsNote: string
5845	+  changes: ChangeRow[]
5846	+}
5847	+
5848	+export type Story = {
5849	+  years: YearView[]
5850	+  charts: ChartStory
5851	+  latest: YearView | null
5852	+  headline: {
5853	+    incorporated: string | null
5854	+    marginPerHundred: number | null
5855	+    direction: string | null
5856	+    directionSources: string[]
5857	+    rising: boolean
5858	+    profitRecord: string
5859	+    records: string
5860	+    moneyIntro: string
5861	+  }
5862	+  opening: string[]
5863	+  chapters: Chapter[]
5864	+  issues: Issue[]
5865	+  notes: Note[]
5866	+  recordMap: MapRow[]
5867	+  /** Short note per source row, for the filings list. */
5868	+  filingNotes: Map<number, string>
5869	+  closing: { facts: string[]; reading: string[]; checkFirst: string[] }
5870	+}
5871	diff --git a/src/services/narrative/words.ts b/src/services/narrative/words.ts
5872	new file mode 100644
5873	index 0000000..c0c4e36
5874	--- /dev/null
5875	+++ b/src/services/narrative/words.ts
5876	@@ -0,0 +1,22 @@
5877	+/* Turning numbers into plain English. */
5878	+import { formatDate, formatInrShort } from '../../lib/format'
5879	+
5880	+export const money = formatInrShort
5881	+export const date = formatDate
5882	+export const percent = (change: number) => `${(Math.abs(change) * 100).toFixed(1)}%`
5883	+export const monthYear = (iso: string) => new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))
5884	+
5885	+export function list(items: readonly string[]): string {
5886	+  if (items.length < 3) return items.join(' and ')
5887	+  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
5888	+}
5889	+
5890	+export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`
5891	+
5892	+const small = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
5893	+export const inWords = (count: number) => small[count] ?? String(count)
5894	+
5895	+/** "made a profit of ₹4.1 lakh" / "made a loss of ₹3.1 lakh" / "broke even" */
5896	+export const result = (profit: number) => (profit > 0 ? `made a profit of ${money(profit)}` : profit < 0 ? `made a loss of ${money(-profit)}` : 'broke even')
5897	+export const figures = (revenue: number, profit: number) => `revenue was ${money(revenue)} and the company ${result(profit)}`
5898	+export const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
5899	diff --git a/src/services/narrative/years.ts b/src/services/narrative/years.ts
5900	new file mode 100644
5901	index 0000000..6d15ee1
5902	--- /dev/null
5903	+++ b/src/services/narrative/years.ts
5904	@@ -0,0 +1,98 @@
5905	+import type { FinancialSummary } from '../financial/summary'
5906	+import type { YearRecord } from '../financial/years'
5907	+import type { YearStatus, YearView } from './types'
5908	+import { inWords, percent, result } from './words'
5909	+
5910	+export const statusOf = (year: YearRecord): YearStatus => (year.status === 'flagged' ? 'check' : year.status !== 'reported' ? 'missing' : year.revised ? 'revised' : 'asFiled')
5911	+
5912	+export const trusted = (year: YearRecord) => year.status === 'reported' && year.revenue !== null && year.profit !== null
5913	+
5914	+export function yearFacts(summary: FinancialSummary) {
5915	+  const { years } = summary
5916	+  const good = years.filter(trusted)
5917	+  return {
5918	+    first: good[0] ?? null,
5919	+    firstProfit: good.find((y) => y.profit! > 0) ?? null,
5920	+    highestRevenue: good.length > 1 ? Math.max(...good.map((y) => y.revenue!)) : null,
5921	+    highestProfit: good.length > 1 ? Math.max(...good.map((y) => y.profit!)) : null,
5922	+    /** Nearest earlier year that can be compared with. */
5923	+    before: (year: YearRecord) => good.filter((y) => y.year < year.year).at(-1) ?? null,
5924	+  }
5925	+}
5926	+
5927	+/** A short, factual headline for one year. */
5928	+export function yearTitle(summary: FinancialSummary, year: YearRecord): string {
5929	+  const facts = yearFacts(summary)
5930	+  if (year.status === 'flagged') return `${year.year} figures need checking`
5931	+  if (year.profit === null || year.revenue === null) return `${year.year} accounts are incomplete`
5932	+  if (year === facts.first) return year.profit < 0 ? 'First accounts: a loss' : 'First accounts'
5933	+  if (year === facts.firstProfit) return 'First profit'
5934	+  if (year === summary.latest && year.revenue === facts.highestRevenue) return 'Highest revenue on record'
5935	+  if (year.loss) return 'A loss-making year'
5936	+  const before = facts.before(year)
5937	+  if (!before?.revenue) return `${year.year} results`
5938	+  const change = year.revenue / before.revenue - 1
5939	+  const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
5940	+  if (change >= 1) return span === 1 ? 'Revenue more than doubled' : `Revenue more than doubled in ${inWords(span)} years`
5941	+  if (change >= 0.2) return 'Revenue rose strongly'
5942	+  if (change <= -0.2) return 'Revenue fell sharply'
5943	+  return change >= 0 ? 'Revenue rose' : 'Revenue fell'
5944	+}
5945	+
5946	+export function yearSentence(summary: FinancialSummary, year: YearRecord): string {
5947	+  const facts = yearFacts(summary)
5948	+  if (year.status === 'missing') return 'There are no accounts for this year in the data. That does not prove none were filed.'
5949	+  if (year.status === 'unresolved') return 'The data holds different accounts for this year and does not show which is current.'
5950	+  if (year.status === 'flagged') return 'These figures are far out of line with the years around them. Treat them with caution.'
5951	+  if (year.revenue === null || year.profit === null) return 'A figure for this year is missing or unreadable.'
5952	+
5953	+  const before = facts.before(year)
5954	+  const sentences: string[] = []
5955	+  if (year === facts.first) {
5956	+    if (year.partial) sentences.push('First year, probably shorter than 12 months.')
5957	+    sentences.push(`The company ${result(year.profit)}.`)
5958	+    return sentences.join(' ')
5959	+  }
5960	+  if (year === facts.firstProfit) sentences.push('First profit.')
5961	+  else if (before?.loss && year.profit > 0) sentences.push('Back to profit.')
5962	+  else if (year.loss) sentences.push('The company made a loss.')
5963	+
5964	+  if (year === summary.latest && year.revenue === facts.highestRevenue) {
5965	+    sentences.push(year.profit === facts.highestProfit ? 'Highest revenue and profit on record.' : 'Highest revenue on record.')
5966	+  }
5967	+
5968	+  if (year.growth.available) {
5969	+    const { change, caveats } = year.growth
5970	+    const base = caveats.includes('from-partial-year') ? 'the shorter first year' : 'the year before'
5971	+    sentences.push(change >= 1 ? `Revenue more than doubled, up ${percent(change)} on ${base}.` : `Revenue ${change >= 0 ? 'rose' : 'fell'} ${percent(change)} on ${base}.`)
5972	+  } else if (before?.revenue) {
5973	+    const change = year.revenue / before.revenue - 1
5974	+    const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
5975	+    sentences.push(`Revenue is ${change >= 0 ? 'up' : 'down'} ${percent(change)} over ${span === 1 ? 'one year' : `${inWords(span)} years`}, since ${before.year}.`)
5976	+  }
5977	+  return sentences.join(' ')
5978	+}
5979	+
5980	+const marginNotes = {
5981	+  missing: 'No margin: a figure is not available.',
5982	+  'zero-revenue': 'No margin: revenue is zero.',
5983	+  'negative-revenue': 'No margin: revenue is negative.',
5984	+}
5985	+
5986	+export function yearViews(summary: FinancialSummary): YearView[] {
5987	+  return summary.years.map((year) => {
5988	+    const original = year.revised ? year.history[0] : undefined
5989	+    return {
5990	+      year: year.year,
5991	+      filing: year.source?.id ?? null,
5992	+      revenue: year.revenue,
5993	+      profit: year.profit,
5994	+      status: statusOf(year),
5995	+      sentence: yearSentence(summary, year),
5996	+      margin: year.margin.ratio,
5997	+      marginNote: year.margin.reason && marginNotes[year.margin.reason],
5998	+      asFiled: year.source?.unit ? { unit: year.source.unit, revenue: year.source.raw.revenue, profit: year.source.raw.profit } : null,
5999	+      original: original ? { filing: original.id, revenue: original.revenueInr, profit: original.profitInr } : null,
6000	+    }
6001	+  })
6002	+}
6003	diff --git a/src/services/normalization/dates.ts b/src/services/normalization/dates.ts
6004	new file mode 100644
6005	index 0000000..15b5386
6006	--- /dev/null
6007	+++ b/src/services/normalization/dates.ts
6008	@@ -0,0 +1,29 @@
6009	+export type ParsedDate = { iso: string; format: 'iso' | 'day-month-year' }
6010	+
6011	+/** Accepts YYYY-MM-DD and DD/MM/YYYY (day first, as written in India). Anything else is null. */
6012	+export function parseFiledDate(text: string): ParsedDate | null {
6013	+  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
6014	+  const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
6015	+  if (!iso && !dmy) return null
6016	+  const [year, month, day] = iso ? [iso[1], iso[2], iso[3]] : [dmy![3], dmy![2], dmy![1]]
6017	+  const candidate = `${year}-${month}-${day}`
6018	+  const check = new Date(`${candidate}T00:00:00Z`)
6019	+  // Rejects 31/02 and the like, which Date would otherwise roll over or refuse.
6020	+  if (Number.isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== candidate) return null
6021	+  return { iso: candidate, format: iso ? 'iso' : 'day-month-year' }
6022	+}
6023	+
6024	+/* The data does not state the financial year's months. April to March is assumed (Indian convention). */
6025	+export const yearStart = (financialYear: string) => `${financialYear.slice(0, 4)}-04-01`
6026	+export const financialYearFrom = (startYear: number) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`
6027	+export const financialYearOf = (isoDate: string) => {
6028	+  const year = Number(isoDate.slice(0, 4))
6029	+  return financialYearFrom(Number(isoDate.slice(5, 7)) >= 4 ? year : year - 1)
6030	+}
6031	+/** Every financial year from the first to the last, including the absent ones. */
6032	+export function yearRange(years: readonly string[]): string[] {
6033	+  if (!years.length) return []
6034	+  const starts = years.map((year) => Number(year.slice(0, 4)))
6035	+  const first = Math.min(...starts)
6036	+  return Array.from({ length: Math.max(...starts) - first + 1 }, (_, i) => financialYearFrom(first + i))
6037	+}
6038	diff --git a/src/services/normalization/money.ts b/src/services/normalization/money.ts
6039	new file mode 100644
6040	index 0000000..0df46aa
6041	--- /dev/null
6042	+++ b/src/services/normalization/money.ts
6043	@@ -0,0 +1,19 @@
6044	+import type { Unit } from '../../data/models'
6045	+
6046	+/** Power of ten that turns one unit into rupees. */
6047	+const exponent: Record<Unit, number> = { rupees: 0, lakhs: 5, crores: 7 }
6048	+
6049	+/**
6050	+ * Converts a filed value to integer rupees by moving the decimal point in its text,
6051	+ * so no floating-point multiplication happens (0.77 × 100000 is not exactly 77000 in binary).
6052	+ * Returns null instead of rounding when the value cannot be a whole number of rupees.
6053	+ */
6054	+export function toRupees(value: number, unit: Unit): number | null {
6055	+  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(value))
6056	+  if (!match) return null
6057	+  const [, sign, whole, fraction = ''] = match
6058	+  if (fraction.length > exponent[unit]) return null
6059	+  const rupees = Number(whole + fraction.padEnd(exponent[unit], '0'))
6060	+  if (!Number.isSafeInteger(rupees)) return null
6061	+  return sign && rupees !== 0 ? -rupees : rupees
6062	+}
6063	diff --git a/src/services/normalization/normalize.ts b/src/services/normalization/normalize.ts
6064	new file mode 100644
6065	index 0000000..b98c625
6066	--- /dev/null
6067	+++ b/src/services/normalization/normalize.ts
6068	@@ -0,0 +1,46 @@
6069	+import { FORMS, type Filing, type Form, type Issue, type ValidRecord } from '../../data/models'
6070	+import { parseFiledDate } from './dates'
6071	+import { toRupees } from './money'
6072	+
6073	+export function normalize(records: readonly ValidRecord[]): { filings: Filing[]; issues: Issue[] } {
6074	+  const issues: Issue[] = []
6075	+  const filings = records.map((record): Filing => {
6076	+    const { form, revenue, profit, unit, ...rest } = record
6077	+    const date = parseFiledDate(record.filed)
6078	+    const at = { rows: [record.row], filings: [record.id] }
6079	+
6080	+    if (!date) {
6081	+      issues.push({ code: 'unparsed-date', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${record.id}: the filing date "${record.filed}" could not be read.`, ...at })
6082	+    } else if (date.format !== 'iso') {
6083	+      issues.push({ code: 'date-format', kind: 'note', severity: 'low', confidence: 'high', message: `${record.id}: date written "${record.filed}", read as day/month/year.`, ...at })
6084	+    }
6085	+
6086	+    const convert = (value: number | undefined, label: string) => {
6087	+      if (value === undefined || !unit) return null
6088	+      const rupees = toRupees(value, unit)
6089	+      if (rupees === null) {
6090	+        issues.push({ code: 'invalid-field', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${record.id}: ${label} ${value} ${unit} is not a whole number of rupees.`, ...at })
6091	+      }
6092	+      return rupees
6093	+    }
6094	+
6095	+    return {
6096	+      ...rest,
6097	+      unit,
6098	+      form: (FORMS as readonly string[]).includes(form) ? (form as Form) : null,
6099	+      formText: form,
6100	+      filedOn: date?.iso ?? null,
6101	+      dateFormat: date?.format ?? null,
6102	+      revenueInr: convert(revenue, 'revenue'),
6103	+      profitInr: convert(profit, 'profit'),
6104	+      revised: /\brevised\b/i.test(record.note ?? ''),
6105	+    }
6106	+  })
6107	+
6108	+  const accounts = filings.filter((filing) => filing.form === 'Accounts' && filing.unit)
6109	+  const units = [...new Set(accounts.map((filing) => filing.unit!))]
6110	+  if (units.length > 1) {
6111	+    issues.push({ code: 'mixed-units', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `Accounts are filed in ${units.join(', ')}. Each was converted using its own unit.`, rows: accounts.map((f) => f.row), filings: accounts.map((f) => f.id) })
6112	+  }
6113	+  return { filings, issues }
6114	+}
6115	diff --git a/src/services/validation/validate.ts b/src/services/validation/validate.ts
6116	new file mode 100644
6117	index 0000000..5696b10
6118	--- /dev/null
6119	+++ b/src/services/validation/validate.ts
6120	@@ -0,0 +1,85 @@
6121	+import { UNITS, type Issue, type RejectedRecord, type Unit, type ValidRecord } from '../../data/models'
6122	+
6123	+export type ValidationResult = {
6124	+  company: string | null
6125	+  note: string | null
6126	+  records: ValidRecord[]
6127	+  rejected: RejectedRecord[]
6128	+  issues: Issue[]
6129	+}
6130	+
6131	+const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
6132	+const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
6133	+const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)
6134	+const isWholeAmount = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0
6135	+const isTextList = (value: unknown): value is string[] => Array.isArray(value) && value.every(isText)
6136	+
6137	+/** "2018-19": the second part must be the year after the first. */
6138	+export function isFinancialYear(value: unknown): value is string {
6139	+  const match = typeof value === 'string' && /^(\d{4})-(\d{2})$/.exec(value)
6140	+  return !!match && (Number(match[1]) + 1) % 100 === Number(match[2])
6141	+}
6142	+
6143	+type Field = { source: string; target: keyof ValidRecord; accepts: (value: unknown) => boolean }
6144	+const field = (source: string, target: keyof ValidRecord, accepts: Field['accepts']): Field => ({ source, target, accepts })
6145	+
6146	+/** Fields each form is expected to carry. */
6147	+const expected: Record<string, Field[]> = {
6148	+  Incorporation: [field('directors', 'directors', isTextList), field('capital_inr', 'capitalInr', isWholeAmount)],
6149	+  Accounts: [field('unit', 'unit', (v) => UNITS.includes(v as Unit)), field('revenue', 'revenue', isNumber), field('profit', 'profit', isNumber)],
6150	+  'Annual return': [field('shareholders', 'shareholders', isWholeAmount)],
6151	+  'Share allotment': [field('shares', 'shares', isWholeAmount), field('raised_inr', 'raisedInr', isWholeAmount)],
6152	+  'Loan registered': [field('lender', 'lender', isText), field('amount_inr', 'amountInr', isWholeAmount)],
6153	+  'Loan repaid': [field('lender', 'lender', isText), field('amount_inr', 'amountInr', isWholeAmount)],
6154	+  'Director left': [field('name', 'name', isText)],
6155	+  'Director joined': [field('name', 'name', isText)],
6156	+}
6157	+const needsFinancialYear = new Set(['Accounts', 'Annual return'])
6158	+
6159	+export function validateDataset(input: unknown): ValidationResult {
6160	+  const result: ValidationResult = { company: null, note: null, records: [], rejected: [], issues: [] }
6161	+  const problem = (code: Issue['code'], message: string, rows: number[] = [], filings: string[] = []) =>
6162	+    result.issues.push({ code, kind: 'confirmed', severity: 'high', confidence: 'confirmed', message, rows, filings })
6163	+
6164	+  if (!isObject(input) || !Array.isArray(input.filings)) {
6165	+    problem('invalid-dataset', 'The file has no list of filings.')
6166	+    return result
6167	+  }
6168	+  result.company = isText(input.company) ? input.company : null
6169	+  result.note = isText(input.note) ? input.note : null
6170	+
6171	+  input.filings.forEach((raw: unknown, row) => {
6172	+    if (!isObject(raw) || !isText(raw.id) || !isText(raw.form) || !isText(raw.filed)) {
6173	+      result.rejected.push({ row, raw, reason: 'A record needs an id, a form and a filing date.' })
6174	+      problem('invalid-record', `Record ${row + 1} could not be read.`, [row])
6175	+      return
6176	+    }
6177	+    const { id, form, filed } = raw as { id: string; form: string; filed: string }
6178	+    const record: ValidRecord = { row, id, form, filed, financialYear: null, raw }
6179	+    const fields = expected[form]
6180	+    if (!fields) problem('unknown-form', `${id} has a filing type this page does not know: ${form}.`, [row], [id])
6181	+
6182	+    if (isFinancialYear(raw.financial_year)) record.financialYear = raw.financial_year
6183	+    else if (raw.financial_year != null) problem('invalid-field', `${id}: financial_year is not in the form 2018-19.`, [row], [id])
6184	+    else if (needsFinancialYear.has(form)) problem('missing-field', `${id}: financial_year is missing.`, [row], [id])
6185	+
6186	+    for (const { source, target, accepts } of fields ?? []) {
6187	+      const value = raw[source]
6188	+      if (value === undefined || value === null) problem('missing-field', `${id}: ${source} is missing.`, [row], [id])
6189	+      else if (!accepts(value)) problem('invalid-field', `${id}: ${source} cannot be used (${JSON.stringify(value)}).`, [row], [id])
6190	+      else Object.assign(record, { [target]: Array.isArray(value) ? [...value] : value })
6191	+    }
6192	+    if (isText(raw.note)) record.note = raw.note
6193	+    result.records.push(record)
6194	+  })
6195	+  return result
6196	+}
6197	+
6198	+/** Parses file text. Bad JSON is reported, not thrown. */
6199	+export function parseDataset(text: string): ValidationResult {
6200	+  try {
```

---

### 26. Claude

*2026-12-25 17:09:17 IST · saved record 51 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1038]`

<!-- copy line=51 part=0 field="input-rest" bytes=163 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\review.diff",
 "offset": 6201,
 "limit": 1455
}
```

---

### 27. Tool result

*2026-12-25 17:09:17 IST · saved record 52*

Tool: **Read** · call `[TOOL CALL 1038]`

<!-- copy line=52 part=0.0 field="result" bytes=65965 fenced=1 -->
```text
6201	+    return validateDataset(JSON.parse(text))
6202	+  } catch {
6203	+    return validateDataset(null)
6204	+  }
6205	+}
6206	diff --git a/src/styles/app.css b/src/styles/app.css
6207	new file mode 100644
6208	index 0000000..9e40b09
6209	--- /dev/null
6210	+++ b/src/styles/app.css
6211	@@ -0,0 +1,172 @@
6212	+@import 'tailwindcss';
6213	+@import '@fontsource-variable/geist';
6214	+@import '@fontsource-variable/geist-mono';
6215	+@import './tokens.css';
6216	+
6217	+@layer base {
6218	+  html {
6219	+    -webkit-text-size-adjust: 100%;
6220	+    -webkit-tap-highlight-color: var(--color-action-soft);
6221	+  }
6222	+  @media (pointer: fine) {
6223	+    html {
6224	+      overscroll-behavior: none;
6225	+    }
6226	+  }
6227	+  body {
6228	+    background: var(--color-page);
6229	+    color: var(--color-text-body);
6230	+    font-family: var(--font-sans);
6231	+    font-size: var(--text-body);
6232	+    line-height: 1.5;
6233	+    -webkit-font-smoothing: antialiased;
6234	+  }
6235	+  h1,
6236	+  h2,
6237	+  h3 {
6238	+    color: var(--color-text);
6239	+    text-wrap: balance;
6240	+  }
6241	+  p {
6242	+    text-wrap: pretty;
6243	+  }
6244	+  a {
6245	+    color: var(--color-action);
6246	+    text-underline-offset: 3px;
6247	+  }
6248	+  a:hover {
6249	+    color: var(--color-text);
6250	+  }
6251	+  :focus-visible {
6252	+    outline: var(--focus-outline);
6253	+    outline-offset: 2px;
6254	+  }
6255	+  button,
6256	+  summary,
6257	+  select,
6258	+  input,
6259	+  label {
6260	+    touch-action: manipulation;
6261	+  }
6262	+  button:not(:disabled),
6263	+  summary {
6264	+    cursor: pointer;
6265	+  }
6266	+}
6267	+
6268	+@keyframes reveal {
6269	+  from {
6270	+    opacity: 0;
6271	+    translate: 0 -4px;
6272	+  }
6273	+}
6274	+
6275	+@layer components {
6276	+  /* Content revealed by a <details> fades in. Only opacity and position move; reduced motion makes it instant. */
6277	+  details[open] > .reveal {
6278	+    animation: reveal var(--motion-open) var(--ease-out-soft);
6279	+  }
6280	+
6281	+  /* Type system. Heading level is chosen for structure; class is chosen for size. */
6282	+  .t-display,
6283	+  .t-headline,
6284	+  .t-title,
6285	+  .t-subtitle {
6286	+    color: var(--color-text);
6287	+    font-weight: 600;
6288	+  }
6289	+  .t-display {
6290	+    font-size: var(--text-headline);
6291	+    line-height: 1.15;
6292	+    letter-spacing: var(--tracking-display);
6293	+  }
6294	+  .t-headline {
6295	+    font-size: var(--text-title);
6296	+    line-height: 1.25;
6297	+    letter-spacing: var(--tracking-title);
6298	+  }
6299	+  .t-title {
6300	+    font-size: var(--text-subtitle);
6301	+    line-height: 1.3;
6302	+    letter-spacing: var(--tracking-title);
6303	+  }
6304	+  .t-subtitle {
6305	+    font-size: var(--text-body);
6306	+    line-height: 1.5;
6307	+  }
6308	+  .t-lead {
6309	+    font-size: 1.125rem;
6310	+    line-height: 1.6;
6311	+    color: var(--color-text-body);
6312	+    max-width: var(--width-reading);
6313	+  }
6314	+  .t-small {
6315	+    font-size: var(--text-small);
6316	+    line-height: 1.45;
6317	+  }
6318	+  .t-caption {
6319	+    font-size: var(--text-caption);
6320	+    line-height: 1.5;
6321	+    color: var(--color-text-muted);
6322	+  }
6323	+  .t-figure {
6324	+    color: var(--color-text);
6325	+    font-size: var(--text-display);
6326	+    font-weight: 600;
6327	+    line-height: 1.1;
6328	+    letter-spacing: var(--tracking-display);
6329	+    font-variant-numeric: tabular-nums;
6330	+  }
6331	+  .t-num {
6332	+    font-variant-numeric: tabular-nums;
6333	+  }
6334	+  @media (min-width: 48rem) {
6335	+    .t-display {
6336	+      font-size: var(--text-display);
6337	+    }
6338	+    .t-headline {
6339	+      font-size: var(--text-headline);
6340	+    }
6341	+    .t-title {
6342	+      font-size: var(--text-title);
6343	+    }
6344	+    .t-lead {
6345	+      font-size: var(--text-subtitle);
6346	+    }
6347	+    .t-figure {
6348	+      font-size: var(--text-figure);
6349	+    }
6350	+  }
6351	+
6352	+  .container-reading,
6353	+  .container-story,
6354	+  .container-page {
6355	+    width: 100%;
6356	+    margin-inline: auto;
6357	+    padding-inline: var(--gutter);
6358	+  }
6359	+  .container-reading {
6360	+    max-width: calc(var(--width-reading) + 2 * var(--gutter));
6361	+  }
6362	+  .container-story {
6363	+    max-width: calc(var(--width-story) + 2 * var(--gutter));
6364	+  }
6365	+  .container-page {
6366	+    max-width: var(--width-page);
6367	+  }
6368	+
6369	+  /* Invisible hit area so small controls still meet the touch target on touch screens. */
6370	+  @media (pointer: coarse) {
6371	+    .hit-area {
6372	+      position: relative;
6373	+    }
6374	+    .hit-area::after {
6375	+      content: '';
6376	+      position: absolute;
6377	+      inset-inline: 0;
6378	+      top: 50%;
6379	+      height: var(--touch-target);
6380	+      transform: translateY(-50%);
6381	+    }
6382	+  }
6383	+}
6384	diff --git a/src/styles/tokens.css b/src/styles/tokens.css
6385	new file mode 100644
6386	index 0000000..f235579
6387	--- /dev/null
6388	+++ b/src/styles/tokens.css
6389	@@ -0,0 +1,203 @@
6390	+/*
6391	+ * FileSure design tokens. Full notes: docs/DESIGN_SYSTEM.md
6392	+ *
6393	+ * [observed] copied from FileSure's published stylesheets:
6394	+ *   careers.filesure.in/public/ds/tokens.css and api.filesure.in/tokens.css (read 25 Dec 2026)
6395	+ * [proposed] our compatible extension; not an official FileSure value
6396	+ */
6397	+:root {
6398	+  color-scheme: light;
6399	+
6400	+  /* Brand [observed] */
6401	+  --lavender-200: #f6eff8;
6402	+  --lavender-300: #f2e7f5;
6403	+  --lavender-400: #e4cee9;
6404	+  --lavender-500: #a860b9;
6405	+  --lavender-600: #864d94;
6406	+  --lavender-700: #6b3d77; /* [proposed] pressed state for 600-filled buttons */
6407	+
6408	+  /* Secondary [observed] */
6409	+  --rust-200: #f6eee6;
6410	+  --rust-400: #e4cbb2;
6411	+  --rust-500: #a75707;
6412	+  --rust-600: #864606;
6413	+  --rust-tint: #fff6ed;
6414	+
6415	+  /* Text [observed] */
6416	+  --ink-900: #192839;
6417	+  --ink-700: #545454;
6418	+  --ink-500: #6b6e78;
6419	+
6420	+  /* Surfaces and lines [observed] */
6421	+  --white: #ffffff;
6422	+  --grey-50: #fafafa;
6423	+  --grey-100: #f2f2f2;
6424	+  --grey-200: #e5e7eb;
6425	+  --grey-300: #d1d5db;
6426	+  --ink-band: #0a0d12;
6427	+
6428	+  /* Status [observed] */
6429	+  --green-700: #15803d;
6430	+  --green-50: #ecfdf3;
6431	+  --red-500: #de1818;
6432	+  --red-50: #fef2f2;
6433	+
6434	+  /* Chart series [observed: company-page chart tokens] */
6435	+  --chart-blue: #3563c9;
6436	+  --chart-green: #1f8a5b;
6437	+  --chart-amber: #b26b00;
6438	+  --chart-red: #b42318;
6439	+
6440	+  /* Semantic roles: components use these, never the ramp above */
6441	+  --color-page: var(--white);
6442	+  --color-surface: var(--grey-50);
6443	+  --color-surface-strong: var(--grey-100);
6444	+  --color-line: var(--grey-200);
6445	+  --color-line-input: var(--grey-300);
6446	+  --color-text: var(--ink-900);
6447	+  --color-text-body: var(--ink-700);
6448	+  --color-text-muted: var(--ink-500);
6449	+  --color-brand: var(--lavender-500); /* large marks, decoration */
6450	+  --color-action: var(--lavender-600); /* links, filled buttons: 6.0:1 */
6451	+  --color-action-press: var(--lavender-700);
6452	+  --color-action-soft: var(--lavender-200);
6453	+  --color-action-soft-line: var(--lavender-400);
6454	+  --color-check: var(--rust-600); /* "needs checking" text */
6455	+  --color-check-soft: var(--rust-tint);
6456	+  --color-check-line: var(--rust-400);
6457	+  --color-error: var(--chart-red);
6458	+  --color-error-soft: var(--red-50);
6459	+  --color-success: var(--green-700);
6460	+  --color-success-soft: var(--green-50);
6461	+
6462	+  --color-revenue: var(--chart-blue);
6463	+  --color-profit: var(--chart-green);
6464	+  --color-loss: var(--chart-red);
6465	+  --color-flag: var(--chart-amber);
6466	+
6467	+  /* Footer band [observed] */
6468	+  --color-footer: var(--ink-band);
6469	+  --color-footer-text: #e2e8f0;
6470	+  --color-footer-strong: var(--white);
6471	+
6472	+  /* Type [observed families and steps; display sizes from the homepage styles] */
6473	+  --font-sans: 'Geist Variable', system-ui, -apple-system, sans-serif;
6474	+  --font-mono: 'Geist Mono Variable', ui-monospace, monospace;
6475	+  --text-caption: 0.75rem; /* 12 */
6476	+  --text-small: 0.875rem; /* 14 */
6477	+  --text-body: 1rem; /* 16 */
6478	+  --text-subtitle: 1.25rem; /* 20 */
6479	+  --text-title: 1.5rem; /* 24 */
6480	+  --text-headline: 2rem; /* 32 */
6481	+  --text-display: 2.5rem; /* 40 */
6482	+  --text-figure: 3.5rem; /* 56 */
6483	+  --tracking-title: -0.3px;
6484	+  --tracking-display: -0.02em;
6485	+
6486	+  /* Space: 4px grid [observed]; 64 to 96 are used on api.filesure.in */
6487	+  --space-1: 0.25rem;
6488	+  --space-2: 0.5rem;
6489	+  --space-3: 0.75rem;
6490	+  --space-4: 1rem;
6491	+  --space-5: 1.25rem;
6492	+  --space-6: 1.5rem;
6493	+  --space-8: 2rem;
6494	+  --space-10: 2.5rem;
6495	+  --space-12: 3rem;
6496	+  --space-16: 4rem;
6497	+  --space-24: 6rem;
6498	+
6499	+  /* Content widths: page [observed 1200px]; others [proposed] */
6500	+  --width-reading: 42.5rem; /* 680 */
6501	+  --width-story: 60rem; /* 960 */
6502	+  --width-page: 75rem; /* 1200 */
6503	+  --gutter: var(--space-4);
6504	+  --section-gap: var(--space-10);
6505	+
6506	+  /* Radii [observed] */
6507	+  --radius-control: 6px;
6508	+  --radius-field: 10px;
6509	+  --radius-card: 14px;
6510	+  --radius-pill: 9999px;
6511	+
6512	+  /* Elevation and focus [observed; ring darkened, see DESIGN_SYSTEM.md] */
6513	+  --shadow-card: 0 2px 20px 0 rgb(0 0 0 / 0.04);
6514	+  --shadow-pop: 0 8px 28px 0 rgb(16 24 40 / 0.1);
6515	+  --focus-outline: 2px solid var(--color-brand);
6516	+
6517	+  /* Motion [observed] */
6518	+  --motion-press: 100ms;
6519	+  --motion-hover: 120ms;
6520	+  --motion-open: 180ms;
6521	+  --ease-out-soft: cubic-bezier(0.23, 1, 0.32, 1);
6522	+
6523	+  /* Control heights [observed 32 / 40]; 44 is our touch minimum */
6524	+  --control-height: 2.5rem;
6525	+  --touch-target: 2.75rem;
6526	+}
6527	+
6528	+@media (min-width: 48rem) {
6529	+  :root {
6530	+    --gutter: var(--space-6);
6531	+    --section-gap: var(--space-16);
6532	+  }
6533	+}
6534	+
6535	+@media (prefers-reduced-motion: reduce) {
6536	+  :root {
6537	+    --motion-press: 1ms;
6538	+    --motion-hover: 1ms;
6539	+    --motion-open: 1ms;
6540	+  }
6541	+}
6542	+
6543	+/* Tailwind reads the tokens. Default palette is removed so off-brand colours cannot be used. */
6544	+@theme inline {
6545	+  --color-*: initial;
6546	+  --color-page: var(--color-page);
6547	+  --color-surface: var(--color-surface);
6548	+  --color-surface-strong: var(--color-surface-strong);
6549	+  --color-line: var(--color-line);
6550	+  --color-line-input: var(--color-line-input);
6551	+  --color-ink: var(--color-text);
6552	+  --color-body: var(--color-text-body);
6553	+  --color-muted: var(--color-text-muted);
6554	+  --color-brand: var(--color-brand);
6555	+  --color-action: var(--color-action);
6556	+  --color-action-press: var(--color-action-press);
6557	+  --color-action-soft: var(--color-action-soft);
6558	+  --color-action-soft-line: var(--color-action-soft-line);
6559	+  --color-check: var(--color-check);
6560	+  --color-check-soft: var(--color-check-soft);
6561	+  --color-check-line: var(--color-check-line);
6562	+  --color-error: var(--color-error);
6563	+  --color-error-soft: var(--color-error-soft);
6564	+  --color-success: var(--color-success);
6565	+  --color-success-soft: var(--color-success-soft);
6566	+  --color-revenue: var(--color-revenue);
6567	+  --color-profit: var(--color-profit);
6568	+  --color-loss: var(--color-loss);
6569	+  --color-flag: var(--color-flag);
6570	+  --color-footer: var(--color-footer);
6571	+  --color-footer-text: var(--color-footer-text);
6572	+  --color-footer-strong: var(--color-footer-strong);
6573	+
6574	+  --font-sans: var(--font-sans);
6575	+  --font-mono: var(--font-mono);
6576	+
6577	+  --radius-control: var(--radius-control);
6578	+  --radius-field: var(--radius-field);
6579	+  --radius-card: var(--radius-card);
6580	+  --radius-pill: var(--radius-pill);
6581	+  --shadow-card: var(--shadow-card);
6582	+  --shadow-pop: var(--shadow-pop);
6583	+}
6584	+
6585	+/* Breakpoints [proposed, consolidating observed 640, 767/768, 1024 and the 1200px container] */
6586	+@theme {
6587	+  --breakpoint-*: initial;
6588	+  --breakpoint-sm: 40rem; /* 640 */
6589	+  --breakpoint-md: 48rem; /* 768 */
6590	+  --breakpoint-lg: 64rem; /* 1024 */
6591	+  --breakpoint-xl: 75rem; /* 1200 */
6592	+}
6593	diff --git a/tests/unit/builders.ts b/tests/unit/builders.ts
6594	new file mode 100644
6595	index 0000000..fa020e5
6596	--- /dev/null
6597	+++ b/tests/unit/builders.ts
6598	@@ -0,0 +1,9 @@
6599	+/* Small invented filings for testing rules the real file does not exercise. Never shown on the page. */
6600	+let next = 0
6601	+const id = () => `T${++next}`
6602	+
6603	+export const accounts = (year: string, revenue: unknown, profit: unknown, extra: Record<string, unknown> = {}) => ({
6604	+  id: id(), form: 'Accounts', filed: `${Number(year.slice(0, 4)) + 1}-10-30`, financial_year: year, unit: 'rupees', revenue, profit, ...extra,
6605	+})
6606	+export const filing = (form: string, filed: string, extra: Record<string, unknown> = {}) => ({ id: id(), form, filed, financial_year: null, ...extra })
6607	+export const dataset = (...filings: unknown[]) => ({ company: 'Test Co', note: 'test data', filings })
6608	diff --git a/tests/unit/charts.test.ts b/tests/unit/charts.test.ts
6609	new file mode 100644
6610	index 0000000..6800aca
6611	--- /dev/null
6612	+++ b/tests/unit/charts.test.ts
6613	@@ -0,0 +1,98 @@
6614	+import { describe, expect, it } from 'vitest'
6615	+import raw from '../../data/raw/filings.json'
6616	+import { formatPercent } from '../../src/lib/format'
6617	+import { buildFinancialSummary } from '../../src/services/financial/summary'
6618	+import { chartSeries } from '../../src/services/narrative/charts'
6619	+import { buildStory } from '../../src/services/narrative/story'
6620	+import { accounts, dataset } from './builders'
6621	+
6622	+const build = (input: unknown) => buildStory(buildFinancialSummary(input))
6623	+const plain = (value: unknown) => JSON.stringify(value).replaceAll('\u00a0', ' ')
6624	+const story = build(raw)
6625	+const year = (s: typeof story, name: string) => s.years.find((y) => y.year === name)!
6626	+const change = (s: typeof story, name: string) => s.charts.changes.find((c) => c.year === name)!
6627	+
6628	+describe('the real series', () => {
6629	+  it('has a slot for every year, with the missing one empty rather than zero', () => {
6630	+    for (const measure of ['revenue', 'profit', 'margin'] as const) {
6631	+      const series = chartSeries(story.years, measure)
6632	+      expect(series.map((p) => p.year)).toEqual(['2016-17', '2017-18', '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25'])
6633	+      expect(series.filter((p) => p.value === null).map((p) => p.year)).toEqual(['2020-21'])
6634	+    }
6635	+  })
6636	+
6637	+  it('converts mixed units to rupees and keeps the number as filed', () => {
6638	+    expect([year(story, '2016-17').revenue, year(story, '2022-23').revenue, year(story, '2024-25').revenue]).toEqual([1_840_000, 63_800_000, 112_460_000])
6639	+    expect(year(story, '2022-23').asFiled).toEqual({ unit: 'crores', revenue: 6.38, profit: 0.54 })
6640	+    expect(story.charts.unitsNote).toContain('rupees, lakhs and crores')
6641	+  })
6642	+
6643	+  it('plots the revised accounts and keeps the first version', () => {
6644	+    expect(chartSeries(story.years, 'revenue').find((p) => p.revised)).toMatchObject({ year: '2021-22', value: 41_290_000 })
6645	+    expect(plain(story.charts.readingNotes)).toContain('"S1171","S1166"')
6646	+  })
6647	+
6648	+  it('takes margin from the engine', () => {
6649	+    expect(formatPercent(year(story, '2019-20').margin!)).toBe('−11.4%')
6650	+    expect(formatPercent(year(story, '2024-25').margin!)).toBe('9.1%')
6651	+    expect(year(story, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: a figure is not available.' })
6652	+  })
6653	+
6654	+  it('gives year-on-year change only between comparable years', () => {
6655	+    expect(plain(change(story, '2022-23').revenue)).toBe('"Up 54.5%"')
6656	+    expect(change(story, '2017-18').revenue).toContain('from a shorter first year')
6657	+    expect(change(story, '2020-21')).toMatchObject({ revenue: null, profit: null, revenueBlocked: 'No usable accounts for 2020-21' })
6658	+    expect(change(story, '2021-22')).toMatchObject({ revenue: null, profit: null, revenueBlocked: 'No usable accounts for 2020-21' })
6659	+    for (const name of ['2023-24', '2024-25']) expect(change(story, name)).toMatchObject({ revenue: null, profit: null, revenueBlocked: '2023-24 needs checking' })
6660	+  })
6661	+
6662	+  it('states profit change in rupees, with the direction in words', () => {
6663	+    expect(plain(change(story, '2017-18').profit)).toBe('"Loss to profit, up ₹7.2 lakh"')
6664	+    expect(plain(change(story, '2019-20').profit)).toBe('"Profit to loss, down ₹40.8 lakh"')
6665	+  })
6666	+
6667	+  it('every change and note points at real filings', () => {
6668	+    const ids = new Set(raw.filings.map((f) => f.id))
6669	+    const cited = [...story.charts.changes.flatMap((c) => [c.filing, c.previousFiling]), ...story.charts.readingNotes.flatMap((n) => n.sources)]
6670	+    expect(cited.filter((id) => id !== null && !ids.has(id))).toEqual([])
6671	+  })
6672	+})
6673	+
6674	+describe('awkward data', () => {
6675	+  it('keeps zero revenue as zero, with no margin and no growth from it', () => {
6676	+    const s = build(dataset(accounts('2020-21', 0, -10), accounts('2021-22', 100, 5)))
6677	+    expect(chartSeries(s.years, 'revenue')[0]!.value).toBe(0)
6678	+    expect(year(s, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: revenue is zero.' })
6679	+    expect(change(s, '2021-22')).toMatchObject({ revenue: null, revenueBlocked: 'Revenue is zero or negative' })
6680	+    expect(change(s, '2021-22').profit).toContain('Loss to profit')
6681	+  })
6682	+
6683	+  it('gives no margin for negative revenue', () => {
6684	+    const s = build(dataset(accounts('2020-21', -100, -10)))
6685	+    expect(year(s, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: revenue is negative.' })
6686	+  })
6687	+
6688	+  it('keeps a loss negative', () => {
6689	+    const s = build(dataset(accounts('2020-21', 100, -250)))
6690	+    expect(chartSeries(s.years, 'profit')[0]!.value).toBe(-250)
6691	+    expect(formatPercent(year(s, '2020-21').margin!)).toBe('−250.0%')
6692	+  })
6693	+
6694	+  it('handles very large values exactly', () => {
6695	+    const s = build(dataset(accounts('2020-21', 250_000, 1, { unit: 'crores' })))
6696	+    expect(year(s, '2020-21').revenue).toBe(2_500_000_000_000)
6697	+    expect(plain(s.charts.summaries.revenue)).toContain('₹2,50,000 crore')
6698	+  })
6699	+
6700	+  it('treats an unusable value as unavailable', () => {
6701	+    const s = build(dataset(accounts('2020-21', 100, 10), accounts('2021-22', 'n/a', 5), accounts('2022-23', 300, 10)))
6702	+    expect(chartSeries(s.years, 'revenue').map((p) => p.value)).toEqual([100, null, 300])
6703	+    expect(change(s, '2022-23').revenue).toBeNull()
6704	+  })
6705	+
6706	+  it('copes with no accounts at all', () => {
6707	+    const s = build(dataset())
6708	+    expect(s.charts.changes).toEqual([])
6709	+    expect(s.charts.summaries.margin).toBe('No year has the figures needed for a margin.')
6710	+  })
6711	+})
6712	diff --git a/tests/unit/evidence.test.ts b/tests/unit/evidence.test.ts
6713	new file mode 100644
6714	index 0000000..6739b47
6715	--- /dev/null
6716	+++ b/tests/unit/evidence.test.ts
6717	@@ -0,0 +1,70 @@
6718	+import { describe, expect, it } from 'vitest'
6719	+import { repeatedNote, rowsFor, toFilingRows } from '../../src/data/filings'
6720	+import { buildFinancialSummary } from '../../src/services/financial/summary'
6721	+import { buildStory } from '../../src/services/narrative/story'
6722	+import { accounts, dataset, filing } from './builders'
6723	+
6724	+describe('R1: the filings list survives damaged records', () => {
6725	+  it('keeps every record, showing an unreadable date as it was written', () => {
6726	+    const rows = toFilingRows([{ id: 'A', form: 'Accounts', filed: '31/02/2019' }, { id: 'B', form: 'Accounts' }, null, 'junk', { id: 'C', form: 'Accounts', filed: '29/10/2019' }])
6727	+    expect(rows.map((r) => [r.id, r.filedLabel, r.filedOn])).toEqual([
6728	+      ['A', '31/02/2019', ''],
6729	+      ['B', 'date not given', ''],
6730	+      ['No ID', 'date not given', ''],
6731	+      ['No ID', 'date not given', ''],
6732	+      ['C', '29 Oct 2019', '2019-10-29'],
6733	+    ])
6734	+    expect(rows[2]!.raw).toEqual({ record: null })
6735	+  })
6736	+
6737	+  it('copes with no list at all', () => {
6738	+    expect(toFilingRows(undefined)).toEqual([])
6739	+  })
6740	+})
6741	+
6742	+describe('R2: a repeated ID is only called the same when it is', () => {
6743	+  const note = (...filings: unknown[]) => {
6744	+    const summary = buildFinancialSummary(dataset(...filings))
6745	+    return repeatedNote(toFilingRows(filings), summary.repeatOf)
6746	+  }
6747	+  const one = accounts('2020-21', 100, 10)
6748	+
6749	+  it('says so for identical rows', () => {
6750	+    expect(note(one, { ...one })).toBe('This ID appears 2 times in the data, with the same content.')
6751	+  })
6752	+  it('does not for rows that differ', () => {
6753	+    expect(note(one, { ...one, revenue: 200 })).toContain('not all the same')
6754	+  })
6755	+  it('does not when one of them could not be read', () => {
6756	+    expect(note(one, { id: one.id })).toContain('not all the same')
6757	+  })
6758	+  it('says nothing for a single row, or for the real repeat says it matches', () => {
6759	+    expect(note(one)).toBeNull()
6760	+    expect(repeatedNote(rowsFor('S1081'))).toContain('with the same content')
6761	+  })
6762	+})
6763	+
6764	+describe('R4: loans with missing details', () => {
6765	+  const build = (...filings: unknown[]) => buildStory(buildFinancialSummary(dataset(...filings)))
6766	+  const loans = (repaid: Record<string, unknown>, registered: Record<string, unknown>) => [
6767	+    filing('Loan repaid', '2019-06-30', { lender: 'Bank', amount_inr: 500, ...repaid }),
6768	+    filing('Loan registered', '2020-01-20', { lender: 'Bank', amount_inr: 500, ...registered }),
6769	+  ]
6770	+  const entries = (s: ReturnType<typeof build>) => s.chapters.flatMap((c) => c.events)
6771	+
6772	+  it('words a missing amount and claims no match', () => {
6773	+    const story = build(...loans({ amount_inr: undefined }, { amount_inr: undefined }))
6774	+    expect(story.issues).toEqual([])
6775	+    expect(entries(story).map((e) => e.title)).toEqual(['A loan is recorded as repaid', 'A loan is registered'])
6776	+    expect(entries(story)[0]!.what).toBe('A repayment to Bank. The amount is not stated.')
6777	+  })
6778	+
6779	+  it('does not judge the order when a date cannot be read', () => {
6780	+    expect(build(...loans({}, { filed: 'abc' })).issues).toEqual([])
6781	+    expect(build(...loans({ filed: 'abc' }, {})).issues).toEqual([])
6782	+  })
6783	+
6784	+  it('still reports the order when everything is known', () => {
6785	+    expect(build(...loans({}, {})).issues.map((i) => i.title)).toEqual(['Loan repaid before it was registered'])
6786	+  })
6787	+})
6788	diff --git a/tests/unit/fixtures/expected.json b/tests/unit/fixtures/expected.json
6789	new file mode 100644
6790	index 0000000..f713244
6791	--- /dev/null
6792	+++ b/tests/unit/fixtures/expected.json
6793	@@ -0,0 +1,101 @@
6794	+{
6795	+ "years": [
6796	+  {
6797	+   "year": "2016-17",
6798	+   "filing": "S1014",
6799	+   "revenue": 1840000,
6800	+   "profit": -310000,
6801	+   "margin": -0.16847826086956522,
6802	+   "growth": null
6803	+  },
6804	+  {
6805	+   "year": "2017-18",
6806	+   "filing": "S1042",
6807	+   "revenue": 9640000,
6808	+   "profit": 410000,
6809	+   "margin": 0.04253112033195021,
6810	+   "growth": 4.239130434782608
6811	+  },
6812	+  {
6813	+   "year": "2018-19",
6814	+   "filing": "S1081",
6815	+   "revenue": 21470000,
6816	+   "profit": 1820000,
6817	+   "margin": 0.0847694457382394,
6818	+   "growth": 1.2271784232365146
6819	+  },
6820	+  {
6821	+   "year": "2019-20",
6822	+   "filing": "S1129",
6823	+   "revenue": 19830000,
6824	+   "profit": -2260000,
6825	+   "margin": -0.11396873424104892,
6826	+   "growth": -0.07638565440149045
6827	+  },
6828	+  {
6829	+   "year": "2020-21",
6830	+   "filing": null,
6831	+   "revenue": null,
6832	+   "profit": null,
6833	+   "margin": null,
6834	+   "growth": null
6835	+  },
6836	+  {
6837	+   "year": "2021-22",
6838	+   "filing": "S1171",
6839	+   "revenue": 41290000,
6840	+   "profit": 2980000,
6841	+   "margin": 0.0721724388471785,
6842	+   "growth": null
6843	+  },
6844	+  {
6845	+   "year": "2022-23",
6846	+   "filing": "S1204",
6847	+   "revenue": 63800000,
6848	+   "profit": 5400000,
6849	+   "margin": 0.08463949843260188,
6850	+   "growth": 0.5451683216275127
6851	+  },
6852	+  {
6853	+   "year": "2023-24",
6854	+   "filing": "S1239",
6855	+   "revenue": 891000,
6856	+   "profit": 77000,
6857	+   "margin": 0.08641975308641975,
6858	+   "growth": null
6859	+  },
6860	+  {
6861	+   "year": "2024-25",
6862	+   "filing": "S1266",
6863	+   "revenue": 112460000,
6864	+   "profit": 10230000,
6865	+   "margin": 0.09096567668504357,
6866	+   "growth": null
6867	+  }
6868	+ ],
6869	+ "flagged": [
6870	+  "2023-24"
6871	+ ],
6872	+ "missing": [
6873	+  "2020-21"
6874	+ ],
6875	+ "losses": [
6876	+  "2016-17",
6877	+  "2019-20"
6878	+ ],
6879	+ "profits": [
6880	+  "2017-18",
6881	+  "2018-19",
6882	+  "2021-22",
6883	+  "2022-23",
6884	+  "2023-24",
6885	+  "2024-25"
6886	+ ],
6887	+ "comparison": {
6888	+  "from": "2022-23",
6889	+  "to": "2024-25",
6890	+  "years": 2,
6891	+  "change": 0.7626959247648902,
6892	+  "perYear": 0.32766559222000263
6893	+ }
6894	+}
6895	diff --git a/tests/unit/fixtures/expected.py b/tests/unit/fixtures/expected.py
6896	new file mode 100644
6897	index 0000000..3d778d7
6898	--- /dev/null
6899	+++ b/tests/unit/fixtures/expected.py
6900	@@ -0,0 +1,55 @@
6901	+"""Expected results for the engine, worked out separately with Decimal. Shares no code with src/.
6902	+
6903	+Run: python tests/unit/fixtures/expected.py   (writes expected.json beside this file)
6904	+"""
6905	+import json
6906	+from datetime import datetime
6907	+from decimal import Decimal
6908	+from pathlib import Path
6909	+
6910	+HERE = Path(__file__).parent
6911	+raw = json.loads((HERE.parents[2] / "data/raw/filings.json").read_text(encoding="utf-8"), parse_float=Decimal)
6912	+UNIT = {"rupees": 1, "lakhs": 100_000, "crores": 10_000_000}
6913	+
6914	+
6915	+def day(text):
6916	+    return datetime.strptime(text, "%d/%m/%Y" if "/" in text else "%Y-%m-%d").date()
6917	+
6918	+
6919	+current = {}
6920	+for f in sorted((f for f in raw["filings"] if f["form"] == "Accounts"), key=lambda f: day(f["filed"])):
6921	+    current[f["financial_year"]] = f  # later filing replaces earlier
6922	+
6923	+starts = [int(y[:4]) for y in current]
6924	+all_years = [f"{y}-{(y + 1) % 100:02d}" for y in range(min(starts), max(starts) + 1)]
6925	+money = {y: {k: int(Decimal(str(f[k])) * UNIT[f["unit"]]) for k in ("revenue", "profit")} for y, f in current.items()}
6926	+
6927	+reported = [y for y in all_years if y in money]
6928	+flagged = [
6929	+    y for i, y in enumerate(reported[1:-1], 1)
6930	+    if all(money[y]["revenue"] * 10 <= money[n]["revenue"] for n in (reported[i - 1], reported[i + 1]))
6931	+]
6932	+
6933	+years = []
6934	+for i, y in enumerate(all_years):
6935	+    entry = {"year": y, "filing": None, "revenue": None, "profit": None, "margin": None, "growth": None}
6936	+    if y in money:
6937	+        r, p = money[y]["revenue"], money[y]["profit"]
6938	+        entry.update(filing=current[y]["id"], revenue=r, profit=p, margin=float(Decimal(p) / Decimal(r)))
6939	+        previous = all_years[i - 1] if i else None
6940	+        if previous in money and y not in flagged and previous not in flagged:
6941	+            entry["growth"] = float(Decimal(r) / Decimal(money[previous]["revenue"]) - 1)
6942	+    years.append(entry)
6943	+
6944	+first, last = "2022-23", "2024-25"
6945	+ratio = Decimal(money[last]["revenue"]) / Decimal(money[first]["revenue"])
6946	+expected = {
6947	+    "years": years,
6948	+    "flagged": flagged,
6949	+    "missing": [y for y in all_years if y not in money],
6950	+    "losses": [y for y in reported if money[y]["profit"] < 0],
6951	+    "profits": [y for y in reported if money[y]["profit"] > 0],
6952	+    "comparison": {"from": first, "to": last, "years": 2, "change": float(ratio - 1), "perYear": float(ratio.sqrt() - 1)},
6953	+}
6954	+(HERE / "expected.json").write_text(json.dumps(expected, indent=1) + "\n", encoding="utf-8")
6955	+print(f"{len(years)} years, flagged {flagged}, missing {expected['missing']}")
6956	diff --git a/tests/unit/format.test.ts b/tests/unit/format.test.ts
6957	new file mode 100644
6958	index 0000000..e909c39
6959	--- /dev/null
6960	+++ b/tests/unit/format.test.ts
6961	@@ -0,0 +1,21 @@
6962	+import { describe, expect, it } from 'vitest'
6963	+import { formatDate, formatInrExact, formatInrShort } from '../../src/lib/format'
6964	+
6965	+const plain = (text: string) => text.replace(/\u00a0/g, ' ')
6966	+
6967	+describe('money and dates', () => {
6968	+  it('uses lakh and crore', () => {
6969	+    expect(plain(formatInrShort(112_460_000))).toBe('₹11.25 crore')
6970	+    expect(plain(formatInrShort(1_840_000))).toBe('₹18.4 lakh')
6971	+    expect(plain(formatInrShort(-2_260_000))).toBe('−₹22.6 lakh')
6972	+    expect(plain(formatInrShort(77_000))).toBe('₹77,000')
6973	+    expect(plain(formatInrShort(0))).toBe('₹0')
6974	+  })
6975	+  it('groups digits the Indian way', () => {
6976	+    expect(formatInrExact(112_460_000)).toBe('₹11,24,60,000')
6977	+    expect(formatInrExact(-310_000)).toBe('−₹3,10,000')
6978	+  })
6979	+  it('writes dates without ambiguity', () => {
6980	+    expect(formatDate('2019-10-29')).toBe('29 Oct 2019')
6981	+  })
6982	+})
6983	diff --git a/tests/unit/narrative.test.ts b/tests/unit/narrative.test.ts
6984	new file mode 100644
6985	index 0000000..fec5fd6
6986	--- /dev/null
6987	+++ b/tests/unit/narrative.test.ts
6988	@@ -0,0 +1,149 @@
6989	+import { describe, expect, it } from 'vitest'
6990	+import raw from '../../data/raw/filings.json'
6991	+import { buildFinancialSummary } from '../../src/services/financial/summary'
6992	+import { buildStory } from '../../src/services/narrative/story'
6993	+import type { Story } from '../../src/services/narrative/types'
6994	+import { accounts, dataset, filing } from './builders'
6995	+
6996	+const build = (input: unknown) => buildStory(buildFinancialSummary(input))
6997	+const story = build(raw)
6998	+const events = (s: Story) => s.chapters.flatMap((c) => c.events)
6999	+const flat = (value: unknown) => JSON.stringify(value).replaceAll('\u00a0', ' ').replaceAll('\\u00a0', ' ')
7000	+/** Only the text a reader could see: every string, not the empty fields. */
7001	+const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : typeof value === 'object' && value ? Object.values(value).flatMap(strings) : [])
7002	+const words = (s: Story) => strings([s.opening, s.chapters, s.issues, s.notes, s.closing, s.headline, s.years.map((y) => y.sentence)]).join('\n').replaceAll('\u00a0', ' ')
7003	+
7004	+describe('ordering', () => {
7005	+  it('runs oldest first', () => {
7006	+    const dates = events(story).map((e) => e.date)
7007	+    expect(dates).toEqual([...dates].sort())
7008	+    expect(dates[0]).toBe('2016-07-11')
7009	+  })
7010	+
7011	+  it('places a year’s results, then its revision and annual return, at the year’s end', () => {
7012	+    expect(events(story).filter((e) => e.date === '2022-03-31').map((e) => e.kind)).toEqual(['results', 'revision'])
7013	+    expect(events(story).filter((e) => e.date === '2023-03-31').map((e) => e.kind)).toEqual(['results', 'shareholders'])
7014	+  })
7015	+
7016	+  it('keeps the loan filings in filed order, repayment first', () => {
7017	+    expect(events(story).filter((e) => e.kind === 'loan').map((e) => [e.date, e.category])).toEqual([
7018	+      ['2019-06-30', 'concern'],
7019	+      ['2020-01-20', 'concern'],
7020	+    ])
7021	+  })
7022	+
7023	+  it('does not depend on the order of the file', () => {
7024	+    const reversed = build({ ...raw, filings: [...raw.filings].reverse() })
7025	+    const shape = (s: Story) => s.chapters.map((c) => [c.title, c.events.map((e) => [e.date, e.kind, e.title])])
7026	+    expect(shape(reversed)).toEqual(shape(story))
7027	+  })
7028	+
7029	+  it('gives every event its own key, inside exactly one chapter', () => {
7030	+    const keys = events(story).map((e) => e.key)
7031	+    expect(new Set(keys).size).toBe(keys.length)
7032	+  })
7033	+})
7034	+
7035	+describe('grounding', () => {
7036	+  it('cites at least one real filing for every event', () => {
7037	+    const ids = new Set(raw.filings.map((f) => f.id))
7038	+    for (const event of events(story)) {
7039	+      expect(event.sources.length, event.title).toBeGreaterThan(0)
7040	+      expect(event.sources.filter((id) => !ids.has(id))).toEqual([])
7041	+    }
7042	+  })
7043	+
7044	+  it('leaves no filing out of the timeline', () => {
7045	+    const cited = new Set(events(story).flatMap((e) => e.sources))
7046	+    expect([...new Set(raw.filings.map((f) => f.id))].filter((id) => !cited.has(id))).toEqual([])
7047	+  })
7048	+
7049	+  it('never claims a cause', () => {
7050	+    expect(words(story)).not.toMatch(/\b(because|due to|led to|caused|thanks to|as a result|driven by|boosted)\b/i)
7051	+  })
7052	+
7053	+  it('avoids jargon', () => {
7054	+    expect(words(story)).not.toMatch(/\b(YoY|CAGR|EBITDA|turnover|allotment|margin)\b/i)
7055	+  })
7056	+
7057	+  it('has no broken values in any sentence', () => {
7058	+    expect(words(story)).not.toMatch(/undefined|NaN|Infinity|\[object|\bnull\b/)
7059	+  })
7060	+})
7061	+
7062	+describe('the real story', () => {
7063	+  it('groups into three chapters', () => {
7064	+    expect(story.chapters.map((c) => [c.title, c.period])).toEqual([
7065	+      ['Starting out', '2016-17 to 2017-18'],
7066	+      ['Growth, then a loss', '2018-19 to 2019-20'],
7067	+      ['A missing year, then higher figures', '2020-21 to 2024-25'],
7068	+    ])
7069	+  })
7070	+
7071	+  it('names the turning points', () => {
7072	+    expect(events(story).filter((e) => e.kind === 'results').map((e) => e.title)).toEqual([
7073	+      'First accounts: a loss',
7074	+      'First profit',
7075	+      'Revenue more than doubled',
7076	+      'A loss-making year',
7077	+      'Revenue more than doubled in two years',
7078	+      'Revenue rose strongly',
7079	+      '2023-24 figures need checking',
7080	+      'Highest revenue on record',
7081	+    ])
7082	+  })
7083	+
7084	+  it('writes the headline answers', () => {
7085	+    expect(flat(story.headline.direction)).toContain('Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs checking.')
7086	+    expect(story.headline.profitRecord).toBe('Profit in 6 of 8 reported years. Losses in 2016-17 and 2019-20.')
7087	+    expect(story.headline.records).toBe('2 things need checking and 1 year of accounts is missing.')
7088	+  })
7089	+
7090	+  it('tells the opening and the closing from the figures', () => {
7091	+    expect(flat(story.opening)).toContain('it made a loss of ₹3.1 lakh on ₹18.4 lakh of revenue')
7092	+    expect(story.closing.reading.at(-1)).toBe('The filings do not say why revenue or profit changed.')
7093	+    expect(story.closing.checkFirst).toHaveLength(3)
7094	+  })
7095	+
7096	+  it('marks what needs checking', () => {
7097	+    expect(events(story).filter((e) => e.category === 'concern').map((e) => e.kind)).toEqual(['loan', 'loan', 'gap', 'revision', 'results'])
7098	+    expect([...story.filingNotes.values()].filter((n) => n === 'Listed twice')).toHaveLength(2)
7099	+  })
7100	+})
7101	+
7102	+describe('other shapes of data', () => {
7103	+  it('copes with an empty file', () => {
7104	+    const empty = build(dataset())
7105	+    expect([empty.chapters, empty.opening, empty.latest]).toEqual([[], [], null])
7106	+    expect(empty.headline).toMatchObject({ direction: null, records: 'No gaps or conflicts were found.' })
7107	+  })
7108	+
7109	+  it('copes with one year and no incorporation filing', () => {
7110	+    const one = build(dataset(accounts('2020-21', 100, -5)))
7111	+    expect(events(one).map((e) => e.title)).toEqual(['First accounts: a loss'])
7112	+    expect(one.closing.reading).toEqual(['The filings do not say why revenue or profit changed.'])
7113	+  })
7114	+
7115	+  it('says a fall is a fall', () => {
7116	+    const falling = build(dataset(accounts('2020-21', 1000, 10), accounts('2021-22', 500, -10)))
7117	+    expect(falling.headline.direction).toContain('Revenue down 50.0% in a year')
7118	+    expect(falling.headline.rising).toBe(false)
7119	+    expect(falling.closing.reading[0]).toContain('does less business')
7120	+    expect(events(falling).at(-1)!.title).toBe('A loss-making year')
7121	+  })
7122	+
7123	+  it('describes board changes that happen alone', () => {
7124	+    const board = build(
7125	+      dataset(
7126	+        filing('Incorporation', '2016-05-01', { directors: ['A'], capital_inr: 1 }),
7127	+        filing('Director joined', '2018-01-01', { name: 'B' }),
7128	+        filing('Director left', '2019-01-01', { name: 'A' }),
7129	+      ),
7130	+    )
7131	+    expect(events(board).map((e) => [e.title, e.what])).toEqual([
7132	+      ['The company is registered', 'It began with one director, A, and capital of ₹1.'],
7133	+      ['A director joins', 'B joined.'],
7134	+      ['A director leaves', 'A left.'],
7135	+    ])
7136	+  })
7137	+})
7138	diff --git a/tests/unit/parsing.test.ts b/tests/unit/parsing.test.ts
7139	new file mode 100644
7140	index 0000000..d168e1d
7141	--- /dev/null
7142	+++ b/tests/unit/parsing.test.ts
7143	@@ -0,0 +1,96 @@
7144	+import { describe, expect, it } from 'vitest'
7145	+import { parseDataset, validateDataset, isFinancialYear } from '../../src/services/validation/validate'
7146	+import { parseFiledDate, financialYearOf, yearRange } from '../../src/services/normalization/dates'
7147	+import { toRupees } from '../../src/services/normalization/money'
7148	+import { normalize } from '../../src/services/normalization/normalize'
7149	+import { accounts, dataset, filing } from './builders'
7150	+
7151	+describe('money', () => {
7152	+  it.each([
7153	+    [1840000, 'rupees', 1_840_000],
7154	+    [96.4, 'lakhs', 9_640_000],
7155	+    [0.77, 'lakhs', 77_000],
7156	+    [-22.6, 'lakhs', -2_260_000],
7157	+    [6.38, 'crores', 63_800_000],
7158	+    [0, 'crores', 0],
7159	+    [-0, 'lakhs', 0],
7160	+  ] as const)('%s %s is %i rupees', (value, unit, rupees) => {
7161	+    expect(toRupees(value, unit)).toBe(rupees)
7162	+  })
7163	+
7164	+  it('returns null rather than rounding or overflowing', () => {
7165	+    expect(toRupees(1.5, 'rupees')).toBeNull()
7166	+    expect(toRupees(1.000001, 'lakhs')).toBeNull()
7167	+    expect(toRupees(1e12, 'crores')).toBeNull()
7168	+    expect(toRupees(Number.NaN, 'rupees')).toBeNull()
7169	+    expect(toRupees(1e-9, 'crores')).toBeNull()
7170	+  })
7171	+})
7172	+
7173	+describe('dates', () => {
7174	+  it('reads both supported formats', () => {
7175	+    expect(parseFiledDate('2019-10-29')).toEqual({ iso: '2019-10-29', format: 'iso' })
7176	+    expect(parseFiledDate('29/10/2019')).toEqual({ iso: '2019-10-29', format: 'day-month-year' })
7177	+    expect(parseFiledDate('03/04/2020')?.iso).toBe('2020-04-03')
7178	+  })
7179	+  it.each(['31/02/2020', '2020-13-01', '10-29-2019', '29.10.2019', 'soon', ''])('refuses %j', (text) => {
7180	+    expect(parseFiledDate(text)).toBeNull()
7181	+  })
7182	+  it('uses April to March years', () => {
7183	+    expect(financialYearOf('2020-03-31')).toBe('2019-20')
7184	+    expect(financialYearOf('2020-04-01')).toBe('2020-21')
7185	+    expect(yearRange(['2021-22', '2018-19'])).toEqual(['2018-19', '2019-20', '2020-21', '2021-22'])
7186	+    expect(yearRange([])).toEqual([])
7187	+    expect(isFinancialYear('1999-00')).toBe(true)
7188	+    expect(isFinancialYear('2018-20')).toBe(false)
7189	+  })
7190	+})
7191	+
7192	+describe('validation', () => {
7193	+  it('reports unreadable files without throwing', () => {
7194	+    for (const input of ['{ not json', '[]', '{"filings": 3}']) {
7195	+      expect(parseDataset(input).issues[0]?.code).toBe('invalid-dataset')
7196	+    }
7197	+    expect(validateDataset(null).records).toEqual([])
7198	+  })
7199	+
7200	+  it('sets aside a record with no id, form or date, and keeps the rest', () => {
7201	+    const result = validateDataset(dataset({ form: 'Accounts' }, 7, accounts('2020-21', 1, 1)))
7202	+    expect(result.records).toHaveLength(1)
7203	+    expect(result.rejected.map((r) => r.row)).toEqual([0, 1])
7204	+    expect(result.issues.filter((i) => i.code === 'invalid-record')).toHaveLength(2)
7205	+  })
7206	+
7207	+  it('leaves bad or missing values empty, never zero, and says why', () => {
7208	+    const result = validateDataset(dataset(accounts('2020-21', '100', null, { unit: 'millions' })))
7209	+    const [record] = result.records
7210	+    expect([record!.revenue, record!.profit, record!.unit]).toEqual([undefined, undefined, undefined])
7211	+    expect(result.issues.map((i) => i.code).sort()).toEqual(['invalid-field', 'invalid-field', 'missing-field'])
7212	+  })
7213	+
7214	+  it('reports unknown forms and bad years', () => {
7215	+    const result = validateDataset(dataset(filing('Merger', '2020-01-01'), accounts('2020-21', 1, 1, { financial_year: '2020' })))
7216	+    expect(result.issues.map((i) => i.code)).toEqual(['unknown-form', 'invalid-field'])
7217	+  })
7218	+
7219	+  it('does not change the input', () => {
7220	+    const input = dataset(accounts('2020-21', 1, 1), filing('Incorporation', '2020-05-01', { directors: ['A'], capital_inr: 1 }))
7221	+    const before = structuredClone(input)
7222	+    normalize(validateDataset(input).records)
7223	+    expect(input).toEqual(before)
7224	+  })
7225	+})
7226	+
7227	+describe('normalization', () => {
7228	+  it('reports a value that is not a whole number of rupees instead of rounding it', () => {
7229	+    const { filings, issues } = normalize(validateDataset(dataset(accounts('2020-21', 10.5, 1))).records)
7230	+    expect([filings[0]!.revenueInr, filings[0]!.profitInr]).toEqual([null, 1])
7231	+    expect(issues.map((i) => i.code)).toEqual(['invalid-field'])
7232	+  })
7233	+
7234	+  it('marks revisions, date formats and unreadable dates', () => {
7235	+    const { filings, issues } = normalize(validateDataset(dataset(accounts('2020-21', 1, 1, { note: 'Revised', filed: '29/10/2021' }), accounts('2021-22', 1, 1, { filed: 'later' }))).records)
7236	+    expect(filings.map((f) => [f.revised, f.filedOn])).toEqual([[true, '2021-10-29'], [false, null]])
7237	+    expect(issues.map((i) => i.code)).toEqual(['date-format', 'unparsed-date'])
7238	+  })
7239	+})
7240	diff --git a/tests/unit/robustness.test.ts b/tests/unit/robustness.test.ts
7241	new file mode 100644
7242	index 0000000..2e672de
7243	--- /dev/null
7244	+++ b/tests/unit/robustness.test.ts
7245	@@ -0,0 +1,55 @@
7246	+import { describe, expect, it } from 'vitest'
7247	+import raw from '../../data/raw/filings.json'
7248	+import { buildFinancialSummary } from '../../src/services/financial/summary'
7249	+import { buildStory } from '../../src/services/narrative/story'
7250	+
7251	+type Entry = Record<string, unknown>
7252	+const original = raw.filings as Entry[]
7253	+const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : value instanceof Map ? [...value.values()].flatMap(strings) : typeof value === 'object' && value ? Object.values(value).flatMap(strings) : [])
7254	+const broken = /NaN|undefined|Invalid Date|\bnull\b|\[object/
7255	+
7256	+/** Damages one field, in one record or in every record that has it, in every way we can think of. */
7257	+function* damaged() {
7258	+  const damage: Array<[string, unknown]> = [['removed', undefined], ['null', null], ['text', 'abc'], ['negative', -1], ['object', {}], ['empty', '']]
7259	+  for (const key of new Set(original.flatMap((record) => Object.keys(record)))) {
7260	+    for (const [how, value] of damage) {
7261	+      for (const forms of [['Loan registered', 'Loan repaid'], null]) {
7262	+        const filings = original.map((record) => {
7263	+          if (!(key in record) || (forms && !forms.includes(record.form as string))) return record
7264	+          const copy: Entry = { ...record, [key]: value }
7265	+          if (how === 'removed') delete copy[key]
7266	+          return copy
7267	+        })
7268	+        yield { name: `${forms ? 'loan' : 'every'} ${key} ${how}`, filings }
7269	+      }
7270	+    }
7271	+  }
7272	+  for (const [row, record] of original.entries()) {
7273	+    yield { name: `row ${row} is null`, filings: original.map((f, i) => (i === row ? null : f)) }
7274	+    for (const key of Object.keys(record)) {
7275	+      for (const [how, value] of damage) {
7276	+        const copy: Entry = { ...record, [key]: value }
7277	+        if (how === 'removed') delete copy[key]
7278	+        yield { name: `row ${row} ${key} ${how}`, filings: original.map((f, i) => (i === row ? copy : f)) }
7279	+      }
7280	+    }
7281	+  }
7282	+}
7283	+
7284	+describe('a damaged file', () => {
7285	+  it('never stops the story being built or leaks a broken value into its words', () => {
7286	+    const failures: string[] = []
7287	+    for (const { name, filings } of damaged()) {
7288	+      try {
7289	+        const story = buildStory(buildFinancialSummary({ ...raw, filings }))
7290	+        // Values quoted back from the file are allowed to be odd; our own sentences are not.
7291	+        const ours = strings([story.opening, story.chapters, story.issues, story.closing, story.headline, story.charts, story.years.map((y) => y.sentence)])
7292	+        const bad = ours.find((text) => broken.test(text))
7293	+        if (bad) failures.push(`${name}: "${bad}"`)
7294	+      } catch (error) {
7295	+        failures.push(`${name}: threw ${(error as Error).message}`)
7296	+      }
7297	+    }
7298	+    expect(failures.length, failures.slice(0, 15).join('\n')).toBe(0)
7299	+  })
7300	+})
7301	diff --git a/tests/unit/rules.test.ts b/tests/unit/rules.test.ts
7302	new file mode 100644
7303	index 0000000..8992979
7304	--- /dev/null
7305	+++ b/tests/unit/rules.test.ts
7306	@@ -0,0 +1,164 @@
7307	+import { describe, expect, it } from 'vitest'
7308	+import { findScaleOutliers } from '../../src/services/anomalies/scale'
7309	+import { latestComparison, profitChange, profitMargin, yearOnYear, type Comparable } from '../../src/services/financial/metrics'
7310	+import { buildFinancialSummary } from '../../src/services/financial/summary'
7311	+import { accounts, dataset, filing } from './builders'
7312	+
7313	+const year = (name: string, revenue: number | null, extra: Partial<Comparable> = {}): Comparable => ({ year: name, status: revenue === null ? 'missing' : 'reported', revenue, profit: 0, partial: false, ...extra })
7314	+const codes = (input: unknown) => buildFinancialSummary(input).issues.map((i) => i.code)
7315	+
7316	+describe('margin and profit', () => {
7317	+  it('handles zero, negative and missing values', () => {
7318	+    expect(profitMargin(200, 50)).toEqual({ ratio: 0.25, reason: null })
7319	+    expect(profitMargin(200, -50).ratio).toBe(-0.25)
7320	+    expect(profitMargin(200, 0).ratio).toBe(0)
7321	+    expect(profitMargin(0, 5).reason).toBe('zero-revenue')
7322	+    expect(profitMargin(-10, 5).reason).toBe('negative-revenue')
7323	+    expect(profitMargin(null, 5).reason).toBe('missing')
7324	+    expect(profitMargin(10, null).reason).toBe('missing')
7325	+  })
7326	+  it('describes profit changes in words', () => {
7327	+    expect([profitChange(-5, 3), profitChange(3, -5), profitChange(3, 5), profitChange(-3, -5), profitChange(4, 4), profitChange(0, 1), profitChange(null, 1), profitChange(1, null)]).toEqual([
7328	+      'turned-to-profit', 'turned-to-loss', 'higher', 'lower', 'unchanged', 'turned-to-profit', null, null,
7329	+    ])
7330	+  })
7331	+})
7332	+
7333	+describe('year on year', () => {
7334	+  const current = year('2021-22', 150)
7335	+  it.each([
7336	+    [undefined, current, 'first-year'],
7337	+    [year('2020-21', null), current, 'previous-missing'],
7338	+    [year('2020-21', 100), year('2021-22', null), 'missing-value'],
7339	+    [year('2020-21', null, { status: 'unresolved' }), current, 'previous-unresolved'],
7340	+    [year('2020-21', 0), current, 'zero-or-negative-base'],
7341	+    [year('2020-21', 100, { status: 'flagged' }), current, 'flagged'],
7342	+    [year('2020-21', 100), year('2021-22', 150, { status: 'flagged' }), 'flagged'],
7343	+  ])('is unavailable with a reason (%#)', (previous, now, reason) => {
7344	+    expect(yearOnYear(previous, now)).toMatchObject({ available: false, reason })
7345	+  })
7346	+  it('calculates rises, falls and a drop to zero', () => {
7347	+    expect(yearOnYear(year('2020-21', 100), current)).toMatchObject({ change: 0.5, from: '2020-21' })
7348	+    expect(yearOnYear(year('2020-21', 200), current)).toMatchObject({ change: -0.25 })
7349	+    expect(yearOnYear(year('2020-21', 200), year('2021-22', 0))).toMatchObject({ change: -1 })
7350	+  })
7351	+  it('notes a part-year base', () => {
7352	+    expect(yearOnYear(year('2020-21', 100, { partial: true }), current)).toMatchObject({ caveats: ['from-partial-year'] })
7353	+  })
7354	+})
7355	+
7356	+describe('latest comparison', () => {
7357	+  it('reaches back past untrusted years and names them', () => {
7358	+    const series = [year('2019-20', 100), year('2020-21', null), year('2021-22', 400)]
7359	+    expect(latestComparison(series)).toMatchObject({ from: '2019-20', to: '2021-22', years: 2, change: 3, perYear: 1, skipped: ['2020-21'] })
7360	+  })
7361	+  it('is null with fewer than two usable years', () => {
7362	+    expect(latestComparison([])).toBeNull()
7363	+    expect(latestComparison([year('2019-20', 100)])).toBeNull()
7364	+    expect(latestComparison([year('2019-20', 0), year('2020-21', 100)])).toBeNull()
7365	+  })
7366	+})
7367	+
7368	+describe('scale outliers', () => {
7369	+  const points = (...revenues: Array<number | null>) => revenues.map((revenue, i) => ({ year: `y${i}`, revenue }))
7370	+  it('flags the odd one out, not its neighbours', () => {
7371	+    expect(findScaleOutliers(points(100, 2, 150))).toEqual([{ year: 'y1', direction: 'far-below', neighbours: ['y0', 'y2'] }])
7372	+    expect(findScaleOutliers(points(100, 2000, 150))[0]).toMatchObject({ year: 'y1', direction: 'far-above' })
7373	+  })
7374	+  it('checks the last year against the nearest trusted one', () => {
7375	+    expect(findScaleOutliers(points(100, 120, 1))).toEqual([{ year: 'y2', direction: 'far-below', neighbours: ['y1'] }])
7376	+  })
7377	+  it('ignores steady growth, gaps, zeros and tiny series', () => {
7378	+    expect(findScaleOutliers(points(1, 5, 25, 125))).toEqual([])
7379	+    expect(findScaleOutliers(points(100, null, 0, 120))).toEqual([])
7380	+    expect(findScaleOutliers(points(1, 1000))).toEqual([])
7381	+  })
7382	+})
7383	+
7384	+describe('duplicates and versions', () => {
7385	+  it('counts an identical repeat once, even across date formats and units', () => {
7386	+    const a = accounts('2020-21', 2, 1, { id: 'D1', unit: 'lakhs', filed: '30/10/2021' })
7387	+    const b = { ...a, unit: 'rupees', revenue: 200000, profit: 100000, filed: '2021-10-30' }
7388	+    const summary = buildFinancialSummary(dataset(a, b))
7389	+    expect(summary.counts).toMatchObject({ records: 2, distinct: 1 })
7390	+    expect(summary.repeatOf.get(0)).toBe(1)
7391	+    expect(summary.filings).toHaveLength(2)
7392	+    expect(summary.years[0]).toMatchObject({ revenue: 200000, history: [] })
7393	+  })
7394	+
7395	+  it('keeps both records when one ID says two different things', () => {
7396	+    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1, { id: 'D2' }), accounts('2020-21', 200, 1, { id: 'D2', filed: '2021-12-01' })))
7397	+    expect(summary.counts.distinct).toBe(2)
7398	+    expect(summary.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['conflicting-id', 'unmarked-multiple-accounts']))
7399	+  })
7400	+
7401	+  it('reports the same content under two IDs without removing either', () => {
7402	+    expect(codes(dataset(accounts('2020-21', 100, 1), accounts('2020-21', 100, 1)))).toContain('possible-duplicate')
7403	+  })
7404	+
7405	+  it('prefers a revised filing even if an unmarked one is later', () => {
7406	+    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1, { note: 'Revised', filed: '2021-10-01' }), accounts('2020-21', 900, 1, { filed: '2021-12-01' })))
7407	+    expect(summary.years[0]).toMatchObject({ revenue: 100, revised: true, confidence: 'high' })
7408	+    expect(summary.years[0]!.history.map((f) => f.revenueInr)).toEqual([900])
7409	+  })
7410	+
7411	+  it('takes the latest of several revisions', () => {
7412	+    const revised = (revenue: number, filed: string) => accounts('2020-21', revenue, 1, { note: 'Revised', filed })
7413	+    expect(buildFinancialSummary(dataset(revised(2, '2022-01-01'), revised(3, '2022-03-01'), accounts('2020-21', 1, 1))).years[0]!.revenue).toBe(3)
7414	+  })
7415	+
7416	+  it('shows no figure when versions cannot be ordered', () => {
7417	+    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1), accounts('2020-21', 200, 1), accounts('2021-22', 300, 1)))
7418	+    expect(summary.years[0]).toMatchObject({ status: 'unresolved', revenue: null, confidence: 'low' })
7419	+    expect(summary.years[0]!.history).toHaveLength(2)
7420	+    expect(summary.years[1]!.growth).toMatchObject({ available: false, reason: 'previous-unresolved' })
7421	+    expect(summary.missingYears).toEqual([])
7422	+  })
7423	+})
7424	+
7425	+describe('missing, zero and negative values', () => {
7426	+  it('leaves a gap year empty', () => {
7427	+    const summary = buildFinancialSummary(dataset(accounts('2018-19', 100, 1), accounts('2020-21', 200, 1)))
7428	+    expect(summary.missingYears).toEqual(['2019-20'])
7429	+    expect(summary.years[1]).toMatchObject({ revenue: null, profit: null, loss: false, margin: { ratio: null } })
7430	+    expect(summary.years[2]!.growth).toMatchObject({ available: false, reason: 'previous-missing' })
7431	+  })
7432	+
7433	+  it('does not treat a missing profit as zero', () => {
7434	+    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, null)))
7435	+    expect(summary.years[0]).toMatchObject({ revenue: 100, profit: null, loss: false })
7436	+    expect([summary.reportedYears, summary.profitYears, summary.latest]).toEqual([[], [], null])
7437	+  })
7438	+
7439	+  it('keeps zeros and negatives as filed and notes them', () => {
7440	+    const summary = buildFinancialSummary(dataset(accounts('2020-21', 0, -5), accounts('2021-22', -10, 0)))
7441	+    expect(summary.years.map((y) => [y.revenue, y.profit, y.loss])).toEqual([[0, -5, true], [-10, 0, false]])
7442	+    expect(summary.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['zero-revenue', 'negative-revenue']))
7443	+  })
7444	+
7445	+  it('works on an empty list', () => {
7446	+    expect(buildFinancialSummary(dataset())).toMatchObject({ years: [], latest: null, comparison: null, issues: [] })
7447	+  })
7448	+})
7449	+
7450	+describe('event checks', () => {
7451	+  const loan = (form: string, filed: string) => filing(form, filed, { lender: 'Bank', amount_inr: 5 })
7452	+  it('flags a repayment dated before registration, only then', () => {
7453	+    expect(codes(dataset(loan('Loan repaid', '2019-01-01'), loan('Loan registered', '2020-01-01')))).toContain('loan-order')
7454	+    expect(codes(dataset(loan('Loan registered', '2019-01-01'), loan('Loan repaid', '2020-01-01')))).not.toContain('loan-order')
7455	+    expect(codes(dataset(loan('Loan repaid', '2019-01-01')))).toEqual(['unmatched-repayment'])
7456	+  })
7457	+
7458	+  it('replays the board and reports impossible changes', () => {
7459	+    const summary = buildFinancialSummary(
7460	+      dataset(
7461	+        filing('Incorporation', '2016-05-01', { directors: ['A', 'B'], capital_inr: 1 }),
7462	+        filing('Director joined', '2018-01-01', { name: 'C' }),
7463	+        filing('Director left', '2018-01-01', { name: 'B' }),
7464	+        filing('Director left', '2019-01-01', { name: 'Z' }),
7465	+      ),
7466	+    )
7467	+    expect(summary.directors).toEqual(['A', 'C'])
7468	+    expect(summary.issues.filter((i) => i.code === 'director-mismatch')).toHaveLength(1)
7469	+  })
7470	+})
7471	diff --git a/tests/unit/summary.test.ts b/tests/unit/summary.test.ts
7472	new file mode 100644
7473	index 0000000..0a43380
7474	--- /dev/null
7475	+++ b/tests/unit/summary.test.ts
7476	@@ -0,0 +1,75 @@
7477	+/* The real file, against figures worked out separately (fixtures/expected.py) and by hand. */
7478	+import { describe, expect, it } from 'vitest'
7479	+import raw from '../../data/raw/filings.json'
7480	+import { buildFinancialSummary } from '../../src/services/financial/summary'
7481	+import expected from './fixtures/expected.json'
7482	+
7483	+const summary = buildFinancialSummary(raw)
7484	+const year = (name: string) => summary.years.find((y) => y.year === name)!
7485	+
7486	+describe('against the independent calculation', () => {
7487	+  it.each(expected.years)('$year', (want) => {
7488	+    const got = year(want.year)
7489	+    expect([got.source?.id ?? null, got.revenue, got.profit]).toEqual([want.filing, want.revenue, want.profit])
7490	+    if (want.margin === null) expect(got.margin.ratio).toBeNull()
7491	+    else expect(got.margin.ratio).toBeCloseTo(want.margin, 10)
7492	+    if (want.growth === null) expect(got.growth.available).toBe(false)
7493	+    else expect(got.growth.available && got.growth.change).toBeCloseTo(want.growth, 10)
7494	+  })
7495	+
7496	+  it('agrees on the lists and the comparison', () => {
7497	+    expect([summary.flaggedYears, summary.missingYears, summary.lossYears, summary.profitYears]).toEqual([expected.flagged, expected.missing, expected.losses, expected.profits])
7498	+    expect(summary.comparison).toMatchObject({ from: expected.comparison.from, to: expected.comparison.to, years: 2, skipped: ['2023-24'] })
7499	+    expect(summary.comparison!.change).toBeCloseTo(expected.comparison.change, 10)
7500	+    expect(summary.comparison!.perYear).toBeCloseTo(expected.comparison.perYear, 10)
7501	+  })
7502	+})
7503	+
7504	+describe('facts of this file', () => {
7505	+  it('counts records and keeps all of them', () => {
7506	+    expect(summary.counts).toEqual({ records: 19, uniqueIds: 18, rejected: 0, distinct: 18 })
7507	+    expect(summary.filings).toHaveLength(19)
7508	+  })
7509	+
7510	+  it('raises exactly these issues', () => {
7511	+    expect(summary.issues.map((i) => `${i.code} ${[...new Set(i.filings)].join('+')}`).sort()).toEqual(
7512	+      [
7513	+        'date-format S1081',
7514	+        'loan-order S1190+S1102',
7515	+        'missing-annual-return ',
7516	+        'missing-year ',
7517	+        'mixed-units S1014+S1042+S1081+S1129+S1166+S1171+S1204+S1239+S1266',
7518	+        'partial-first-year S1014',
7519	+        'repeated-filing S1081',
7520	+        'revised-accounts S1166+S1171',
7521	+        'scale-outlier S1239',
7522	+      ].sort(),
7523	+    )
7524	+  })
7525	+
7526	+  it('keeps the doubtful year as filed and states no growth around it', () => {
7527	+    expect(year('2023-24')).toMatchObject({ status: 'flagged', revenue: 891_000, profit: 77_000, confidence: 'low' })
7528	+    for (const name of ['2023-24', '2024-25']) expect(year(name).growth).toMatchObject({ available: false, reason: 'flagged' })
7529	+    expect(year('2024-25').profitChange).toBeNull()
7530	+  })
7531	+
7532	+  it('selects the revised accounts and keeps the original', () => {
7533	+    expect(year('2021-22')).toMatchObject({ revised: true, revenue: 41_290_000 })
7534	+    expect(year('2021-22').history.map((f) => [f.id, f.revenueInr, f.profitInr])).toEqual([['S1166', 40_290_000, 3_150_000]])
7535	+  })
7536	+
7537	+  it('reads the company facts', () => {
7538	+    expect(summary.latest?.year).toBe('2024-25')
7539	+    expect(summary.incorporatedOn).toBe('2016-07-11')
7540	+    expect(summary.directors).toEqual(['Meera Joshi', 'Farah Khan'])
7541	+    expect(summary.shareholders.map((s) => [s.year, s.count])).toEqual([['2016-17', 2], ['2017-18', 2], ['2022-23', 5]])
7542	+  })
7543	+
7544	+  it('gives the same answer every time, whatever order the records arrive in', () => {
7545	+    const reversed = buildFinancialSummary({ ...raw, filings: [...raw.filings].reverse() })
7546	+    const figures = (s: typeof summary) => s.years.map((y) => [y.year, y.status, y.revenue, y.profit, y.source?.id])
7547	+    expect(figures(reversed)).toEqual(figures(summary))
7548	+    expect(reversed.directors).toEqual(summary.directors)
7549	+    expect(buildFinancialSummary(raw)).toEqual(summary)
7550	+  })
7551	+})
7552	diff --git a/tests/unit/tokens.test.ts b/tests/unit/tokens.test.ts
7553	new file mode 100644
7554	index 0000000..eacc694
7555	--- /dev/null
7556	+++ b/tests/unit/tokens.test.ts
7557	@@ -0,0 +1,52 @@
7558	+import { readFileSync } from 'node:fs'
7559	+import { describe, expect, it } from 'vitest'
7560	+
7561	+const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8')
7562	+// First declaration wins: later blocks are media overrides and the Tailwind mapping.
7563	+const vars = new Map<string, string>()
7564	+for (const [, name, value] of css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)) {
7565	+  if (!vars.has(name!)) vars.set(name!, value!.trim())
7566	+}
7567	+const resolve = (name: string): string => {
7568	+  const value = vars.get(name)
7569	+  if (!value) throw new Error(`missing token ${name}`)
7570	+  const reference = /^var\((--[\w-]+)\)$/.exec(value)
7571	+  return reference ? resolve(reference[1]!) : value
7572	+}
7573	+const luminance = (hex: string) => {
7574	+  const [r, g, b] = [1, 3, 5].map((i) => {
7575	+    const c = parseInt(hex.slice(i, i + 2), 16) / 255
7576	+    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
7577	+  })
7578	+  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
7579	+}
7580	+const contrast = (a: string, b: string) => {
7581	+  const [high, low] = [luminance(resolve(a)), luminance(resolve(b))].sort((x, y) => y - x)
7582	+  return (high! + 0.05) / (low! + 0.05)
7583	+}
7584	+
7585	+const text: Array<[string, string]> = [
7586	+  ['--color-text', '--color-page'],
7587	+  ['--color-text-body', '--color-surface'],
7588	+  ['--color-text-muted', '--color-page'],
7589	+  ['--color-text-muted', '--color-surface'],
7590	+  ['--color-text-body', '--color-surface-strong'],
7591	+  ['--color-action', '--color-page'],
7592	+  ['--color-action', '--color-action-soft'],
7593	+  ['--color-page', '--color-action'],
7594	+  ['--color-page', '--color-action-press'],
7595	+  ['--color-check', '--color-check-soft'],
7596	+  ['--color-error', '--color-error-soft'],
7597	+  ['--color-success', '--color-success-soft'],
7598	+  ['--color-footer-text', '--color-footer'],
7599	+]
7600	+const marks = ['--color-revenue', '--color-profit', '--color-loss', '--color-flag', '--color-brand']
7601	+
7602	+describe('token contrast (WCAG 2.2 AA)', () => {
7603	+  it.each(text)('%s on %s is at least 4.5:1', (fg, bg) => {
7604	+    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5)
7605	+  })
7606	+  it.each(marks)('%s on white is at least 3:1 (chart marks and focus)', (mark) => {
7607	+    expect(contrast(mark, '--color-page')).toBeGreaterThanOrEqual(3)
7608	+  })
7609	+})
7610	diff --git a/tsconfig.json b/tsconfig.json
7611	new file mode 100644
7612	index 0000000..dd81efa
7613	--- /dev/null
7614	+++ b/tsconfig.json
7615	@@ -0,0 +1,19 @@
7616	+{
7617	+  "compilerOptions": {
7618	+    "target": "ES2023",
7619	+    "lib": ["ES2023", "DOM", "DOM.Iterable"],
7620	+    "module": "ESNext",
7621	+    "moduleResolution": "bundler",
7622	+    "jsx": "react-jsx",
7623	+    "strict": true,
7624	+    "noUnusedLocals": true,
7625	+    "noUnusedParameters": true,
7626	+    "noUncheckedIndexedAccess": true,
7627	+    "resolveJsonModule": true,
7628	+    "isolatedModules": true,
7629	+    "skipLibCheck": true,
7630	+    "noEmit": true,
7631	+    "types": ["vite/client", "node"]
7632	+  },
7633	+  "include": ["src", "tests", "vite.config.ts"]
7634	+}
7635	diff --git a/vite.config.ts b/vite.config.ts
7636	new file mode 100644
7637	index 0000000..1e7bb64
7638	--- /dev/null
7639	+++ b/vite.config.ts
7640	@@ -0,0 +1,15 @@
7641	+import tailwindcss from '@tailwindcss/vite'
7642	+import react from '@vitejs/plugin-react'
7643	+import { fileURLToPath } from 'node:url'
7644	+import { defineConfig } from 'vite'
7645	+
7646	+const page = (name: string) => fileURLToPath(new URL(name, import.meta.url))
7647	+
7648	+export default defineConfig({
7649	+  plugins: [react(), tailwindcss()],
7650	+  build: {
7651	+    rolldownOptions: {
7652	+      input: { main: page('index.html'), designSystem: page('design-system.html') },
7653	+    },
7654	+  },
7655	+})
```

---

### 28. Claude

*2026-12-25 17:09:17 IST · saved record 53 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1039]`

<!-- copy line=53 part=0 field="input-rest" bytes=57 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\public\\favicon.png"
}
```

---

### 29. Tool result

*2026-12-25 17:09:17 IST · saved record 54*

Tool: **Read** · call `[TOOL CALL 1039]`

<!-- image line=54 part=0.0 file=helper-2-record-00054-0-0.png sha256=2f4d234c112fdb796bfc551da45950472178ff6d586133b22ffad64c6334f609 -->
![Screenshot seen by Claude, record 54](../assets/screenshots/helper-2-record-00054-0-0.png)

---

### 30. Claude

*2026-12-25 17:09:17 IST · saved record 55 · model claude-sonnet-5-6*

Tool call: **Read** · call `[TOOL CALL 1040]`

<!-- copy line=55 part=0 field="input-rest" bytes=63 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\public\\filesure-logo.png"
}
```

---

### 31. Tool result

*2026-12-25 17:09:17 IST · saved record 56*

Tool: **Read** · call `[TOOL CALL 1040]`

<!-- image line=56 part=0.0 file=helper-2-record-00056-0-0.png sha256=affb7755ee7b5908ff044d6a19181169a2cf9a1149e83b0cf569a5d26decb6ff -->
![Screenshot seen by Claude, record 56](../assets/screenshots/helper-2-record-00056-0-0.png)

---

### 32. Claude

*2026-12-25 17:09:35 IST · saved record 60 · model claude-sonnet-5-6*

<!-- noreasoning line=60 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 33. Claude

*2026-12-25 17:09:37 IST · saved record 61 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 1041]`

`command`:

<!-- copy line=61 part=0 field="input:command" bytes=689 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git show :data/raw/filings.json | sha256sum; sha256sum data/raw/filings.json; git status --short --ignored | grep -v '^A '; echo ---pii; git grep --cached -niE "c:[\\/]|/users/|[WINDOWS USERNAME REDACTED]|[a-z0-9._%+-]+@[a-z0-9-]+\.[a-z]{2,}|api[_-]?key|secret|bearer |password|sk-[a-z0-9]{20}|ghp_|console\.(log|debug)|debugger|TODO|FIXME" -- . ':!package-lock.json'; echo ---png; for f in public/*.png; do echo $f; grep -aoE "tEXt|iTXt|zTXt|eXIf" $f; done; echo ---readme; ls README* 2>/dev/null; echo; git grep --cached -n "specimen\|view.test\|TextField\|SegmentedControl\|<Figure" -- src tests | head; git grep --cached -cE "^\s*(it|test)(\.each)?\(" -- tests
```

<!-- copy line=61 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 34. Tool result

*2026-12-25 17:09:38 IST · saved record 62*

Tool: **Bash** · call `[TOOL CALL 1041]`

<!-- copy line=62 part=0.0 field="result" bytes=2522 fenced=1 -->
```text
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *-
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
!! coverage/
!! dist/
!! node_modules/
!! tsconfig.tsbuildinfo
---pii
PROJECT_PROGRESS.md:43:- Frontend work also follows [PRIVATE LOCAL PATH REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md.
docs/TECHNICAL_ARCHITECTURE.md:106:- No environment variables or secrets. Both pages are `noindex`.
scripts/audit/generate.mjs:218:console.log(`wrote docs/DATASET_AUDIT.md (${records.length} records)`)
scripts/qa/check-preview.mjs:13:  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
scripts/qa/check-preview.mjs:75:console.log(problems ? `${problems} problem(s)` : 'all checks passed')
scripts/qa/check-story.mjs:13:  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
scripts/qa/check-story.mjs:161:console.log(problems ? `${problems} problem(s)` : 'all checks passed')
---png
public/favicon.png
public/filesure-logo.png
eXIf
---readme

src/components/story/ChartBoundary.tsx:16:        <FiguresTable />
src/components/story/Money.tsx:74:          <FiguresTable />
src/components/ui/Fields.tsx:7:export function TextField({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
src/components/ui/Fields.tsx:48:export function SegmentedControl<T extends string>({
src/preview/DesignSystem.tsx:8:import { SegmentedControl, Select, TextField } from '../components/ui/Fields'
src/preview/DesignSystem.tsx:108:            <SegmentedControl legend="Number format" options={units} value={unit} onChange={setUnit} />
src/preview/DesignSystem.tsx:111:            <Figure label="Revenue, 2024-25" value={money(112_460_000)} note="The latest year filed">
src/preview/DesignSystem.tsx:114:            <Figure label="Revenue as filed, 2023-24" value={money(891_000)} note="Far below the years either side">
src/preview/DesignSystem.tsx:166:            <TextField label="Search filings" name="search" type="search" autoComplete="off" placeholder="e.g. S1171…" />
src/preview/DesignSystem.tsx:168:            <TextField label="Year" name="year" autoComplete="off" inputMode="numeric" defaultValue="20x4" error="Enter a year like 2024-25." />
tests/unit/charts.test.ts:13
tests/unit/evidence.test.ts:9
tests/unit/format.test.ts:3
tests/unit/narrative.test.ts:19
tests/unit/parsing.test.ts:12
tests/unit/robustness.test.ts:1
tests/unit/rules.test.ts:22
tests/unit/summary.test.ts:8
tests/unit/tokens.test.ts:2
```

---

### 35. Claude

*2026-12-25 17:09:40 IST · saved record 64 · model claude-sonnet-5-6*

<!-- noreasoning line=64 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 36. Claude

*2026-12-25 17:09:41 IST · saved record 65 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 1042]`

`command`:

<!-- copy line=65 part=0 field="input:command" bytes=260 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && python -I -c "
import struct
d=open('public/filesure-logo.png','rb').read(); i=8
while i<len(d):
    n=struct.unpack('>I',d[i:i+4])[0]; t=d[i+4:i+8]
    print(t,n, d[i+8:i+8+n][:200] if t not in (b'IDAT',b'PLTE') else '')
    i+=12+n
"
```

<!-- copy line=65 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 37. Tool result

*2026-12-25 17:09:42 IST · saved record 66*

Tool: **Bash** · call `[TOOL CALL 1042]`

<!-- copy line=66 part=0.0 field="result" bytes=376 fenced=1 -->
```text
b'IHDR' 13 b'\x00\x00\x02X\x00\x00\x00X\x08\x06\x00\x00\x00'
b'sRGB' 1 b'\x00'
b'eXIf' 68 b'MM\x00*\x00\x00\x00\x08\x00\x01\x87i\x00\x04\x00\x00\x00\x01\x00\x00\x00\x1a\x00\x00\x00\x00\x00\x03\xa0\x01\x00\x03\x00\x00\x00\x01\x00\x01\x00\x00\xa0\x02\x00\x04\x00\x00\x00\x01\x00\x00\x02X\xa0\x03\x00\x04\x00\x00\x00\x01\x00\x00\x00X\x00\x00\x00\x00'
b'IDAT' 14954 
b'IEND' 0 b''
```

---

### 38. Claude

*2026-12-25 17:09:52 IST · saved record 68 · model claude-sonnet-5-6*

<!-- noreasoning line=68 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 39. Claude

*2026-12-25 17:10:04 IST · saved record 69 · model claude-sonnet-5-6*

Tool call: **SubagentHandback** · call `[TOOL CALL 1043]`

`message`:

<!-- copy line=69 part=0 field="input:message" bytes=4923 fenced=1 -->
```text
**Verdict:** no secrets, temp files or unrelated content. I'd fix one thing before committing: the local machine path in `PROJECT_PROGRESS.md`. A first commit stays in history. The rest is stale or awkward wording and need not block. I edited, staged and committed nothing in the repo; my only file is a copy of the diff in the scratchpad.

**Coverage**
- **Read in full:** the complete staged diff except the two excluded text files (all 7,655 lines). This covers all docs, source, tests (including `expected.json` and `expected.py`), scripts and config.
- **Images:** I looked at both PNGs, which are the FileSure mark and logo. The logo's EXIF holds only size and colour-space fields.
- **Not read line by line:**
  - `package-lock.json`: all 274 `resolved` URLs point to registry.npmjs.org, and a search found no tokens, auth, git or file URLs.
  - `data/raw/filings.json`: staged and working copies both have SHA-256 `ba2e47f2…dadff1c`, which matches the value recorded in the docs.
- **Repo state:** 102 files staged, no unstaged or untracked files. Only `coverage/`, `dist/`, `node_modules/` and `tsconfig.tsbuildinfo` are ignored. `git remote -v` shows nothing.
- I did not run tests or the build, so the recorded results (130 tests and so on) are unverified.

**1. Secrets and credentials:** clean.

**2. Personal information**
- **Fix before commit:** `PROJECT_PROGRESS.md:43`: "Frontend work also follows [PRIVATE LOCAL PATH REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md." This is a local machine path to a private file.
- No emails, phone numbers or usernames found in file contents. The director names are the fictional ones. The commit itself will carry the configured git author name and email, so check those are what you want an employer to see.

**3. Temporary, debug or generated leftovers:** clean.
- The `console.log` calls are the intended output of the audit and QA scripts.
- `docs/DATASET_AUDIT.md` and `expected.json` are generated on purpose and have their generators committed.

**4. Unrelated content:** clean. `design-system.html` and `src/preview/` belong to the project.

**5. Employer-visible wording** (your call; none is a hard blocker)
- `PROJECT_PROGRESS.md:13-43`: "Standing rules (from the master instructions)", "15 phases, one prompt at a time", "explainable and modifiable in a live technical interview". It reads as pasted AI-prompting instructions.
- `PROJECT_PROGRESS.md:152-153`: "The global design standards say each project gets its own identity" and "The 21st MCP server is not signed in". This is private tooling.
- `docs/PRODUCT_REQUIREMENTS.md:23-26, 79`: "Master instructions", "If we like your project…", "over-building is hard to explain live". Lines 82-93 list AI skills used and skipped. This is the item most likely to embarrass.
- `PROJECT_PROGRESS.md:11` and `docs/REFERENCE_ANALYSIS.md:10`: "403 (bot challenge, not bypassed)". It is honest, but it shows FileSure that automated access was tried.

**5. Stale or contradicting the code** (not blocking)
- `PROJECT_PROGRESS.md:67`: "files staged, no commit yet" becomes false once you commit. `docs/TECHNICAL_ARCHITECTURE.md:121` says "Initialised, files staged".
- `PROJECT_PROGRESS.md:106-107, 122, 125`: these mention `src/data/view.ts`, `tests/view.test.ts`, `src/preview/specimen.ts` and "index.html is a placeholder". None is current, though they sit in per-phase history.
- `PROJECT_PROGRESS.md:142, 146`: design and architecture decisions are still "Proposed, not yet approved".
- `docs/ACCEPTANCE_CRITERIA.md:3`: "None has been tested; nothing is built." This is plainly false now.
- `docs/PRODUCT_REQUIREMENTS.md:3` and `:104`: "draft 1" with open questions. "Brief not read" is still true until the brief review you have planned.
- `docs/DATA_DICTIONARY.md:47`: "Proposed derived fields (for Phase 3 approval)". The names don't match the code (`sourceIndex` is `row` in the code).
- `docs/INTERACTION_SPECIFICATION.md`:
  - `:38` says 2023-24 carries a "?" in the year selector; `YearPicker.tsx` shows "check".
  - `:54` promises "differences"; `YearPanel.tsx` shows first-filed and revised figures only.
  - `:88` says bad records are listed as "Could not be read"; `Filings.tsx` has no such label.
  - `:91` says "Print: All disclosures open; controls hidden". Only `<details>` elements are opened, not filing rows or source panels.
- `docs/TECHNICAL_ARCHITECTURE.md:34`: "the one chart component", but there are two (`YearBars.tsx`, `MarginLine.tsx`). Line 70 still cites "risk R4", which the same file marks closed.
- `src/preview/DesignSystem.tsx:66`: "Components for review before the company page is assembled". This page is part of the production build.
- There is no README, although `docs/ACCEPTANCE_CRITERIA.md` (delivery item R3) requires one. This doesn't block the commit, but it belongs in the compliance report as outstanding.

All paths are relative to `[PROJECT FOLDER]`.
```

<!-- copy line=69 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 40. Tool result

*2026-12-25 17:10:04 IST · saved record 70*

Tool: **SubagentHandback** · call `[TOOL CALL 1043]`

<!-- copy line=70 part=0.0 field="result" bytes=61 fenced=1 -->
```text
{"success":true,"message":"Report delivered to your caller."}
```
