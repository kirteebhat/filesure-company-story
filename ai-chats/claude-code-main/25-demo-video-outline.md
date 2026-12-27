# Claude Code main conversation: demo video outline

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 25. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 2911. User

*2026-12-26 22:11:31 IST · saved record 7976*

<!-- copy line=7976 part=0 field="text" bytes=4535 fenced=1 -->
```text


<pasted_content id="99dc">
I need to prepare a short project demonstration video for my FileSure take-home assignment.

Use the installed **Brag skill** to help me create a polished, authentic 5-minute project walkthrough.

### Project
FileSure — A Company’s Story

Live website: https://filesure-company-story-silk.vercel.app/

GitHub repository: https://github.com/kirteebhat/filesure-company-story

### Important instructions
First, read the Brag skill's complete instructions and understand how it should be used.

Then inspect the actual project implementation, README, project documentation, data-processing logic, tests and AI conversation exports where relevant.

Do not invent features, technical decisions, bugs, AI mistakes or achievements. Everything must be supported by the actual implementation or conversation history.

### Video objective

Create a short demonstration that makes the reviewer understand:
- What I built.
- How a business owner would use it.
- Why I made the important design and technical decisions.
- How I used AI during development.
- One genuine example of an AI mistake or incorrect assumption that I identified and corrected.
- How I verified the final result.

### Suggested 5-minute structure

**1. Introduction — 20 seconds**
Briefly introduce the project and explain the problem it solves.

**2. Live website demonstration — 90 seconds**
Open the deployed website and demonstrate:
- The company's year-by-year story.
- Revenue and profit trends.
- Filing records and source traceability.
- Data-quality issues and how they are communicated.
- Responsive experience on a phone-sized viewport.

Explain it from the perspective of a first-time business owner, not a developer.

**3. Design and technical decisions — 60 seconds**
Explain the actual decisions behind:
- Editorial-style company intelligence design.
- Typography, layout, spacing and visual hierarchy.
- Data validation and normalization.
- Handling missing, duplicate and inconsistent records.
- Preserving original filing information instead of silently correcting data.

**4. How I used AI — 60 seconds**
Use actual evidence from my Claude Code and ChatGPT conversations.

Show:
- How I gave AI project context and instructions.
- How I divided the work into phases.
- How I reviewed and corrected AI-generated work.
- One genuine example of an AI error or incorrect assumption and how I caught it.

Do not manufacture an AI mistake just to satisfy this requirement. Find a real example in the conversation history and identify the exact correction.

**5. Testing and conclusion — 50 seconds**
Briefly show actual verification evidence:
- Tests and build.
- Responsive checks.
- Accessibility checks.
- Performance measurements.
- Deployment.

Clearly distinguish automated checks from things not tested on a physical device or with a real screen reader.

End by explaining what you are most proud of and what you would improve next.

### Deliverables I want you to prepare

1. A concise video outline with approximate timings.
2. A list of exact browser pages and application sections I should open.
3. A list of terminal commands or files to show, if necessary.
4. Three to five short speaking points per section, in simple natural English.
5. One genuine AI mistake and correction, supported by original conversation evidence.
6. A recording checklist covering screen sharing, camera, microphone and video quality.

### Speaking style
- Natural, confident and conversational.
- Simple English.
- No corporate buzzwords.
- No exaggerated claims.
- Do not write a word-for-word speech or script.
- Do not make me sound like I am reading from AI-generated text.
- Keep the total video around five minutes and never exceed ten minutes.

### Strict restrictions
- Do not modify the website or application.
- Do not commit or push anything.
- Do not deploy anything.
- Do not fabricate evidence.
- Do not expose personal email addresses, private file paths, account identifiers or credentials on screen.
- Do not display unredacted private AI conversation exports.
- Do not show confidential sample-report material.
- Do not claim physical-device or screen-reader testing was completed when it was not.

### Final step
First inspect the Brag skill and the project evidence. Then present the proposed outline and supporting evidence for my approval.

Do not record or generate the final video automatically. I will record it myself, speaking naturally and demonstrating my understanding.
</pasted_content id="99dc">

```

---

### 2912. Claude

*2026-12-26 22:11:32 IST · saved record 7980 · model claude-opus-5-6*

<!-- noreasoning line=7980 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2913. Claude

*2026-12-26 22:11:32 IST · saved record 7981 · model claude-opus-5-6*

<!-- copy line=7981 part=0 field="text" bytes=160 fenced=0 -->
I'll start with the Brag skill. It isn't in the list of skills available to me in this session, so I'll look for it on disk while I gather the project evidence.

---

### 2914. Claude

*2026-12-26 22:11:35 IST · saved record 7982 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0883]`

`command`:

<!-- copy line=7982 part=0 field="input:command" bytes=909 fenced=1 -->
```bash
ls [PRIVATE LOCAL PATH REDACTED]/.claude/skills "[PROJECT FOLDER]/.claude" 2>&1; ls [PRIVATE LOCAL PATH REDACTED]/.claude/commands 2>&1 | head; echo "== names"; for d in [PRIVATE LOCAL PATH REDACTED]/.claude [PRIVATE LOCAL PATH REDACTED] [PRIVATE LOCAL PATH REDACTED]/.agents [PRIVATE LOCAL PATH REDACTED]/.codex [PRIVATE LOCAL PATH REDACTED]/.gemini [PRIVATE LOCAL PATH REDACTED]/.cursor [PRIVATE LOCAL PATH REDACTED]/Downloads "[PROJECT FOLDER]" [PRIVATE LOCAL PATH REDACTED]/AppData/Roaming/Claude; do [ -d "$d" ] && find "$d" -path '*/node_modules' -prune -o -iname '*brag*' -print 2>/dev/null; done | head -20; echo "== declared or mentioned in skill files"; grep -rliE '\bbrag\b' [PRIVATE LOCAL PATH REDACTED]/.claude/skills [PRIVATE LOCAL PATH REDACTED]/.claude/plugins [PRIVATE LOCAL PATH REDACTED]/.claude/settings.json [PRIVATE LOCAL PATH REDACTED] --include=*.md --include=*.json 2>/dev/null | head
```

<!-- copy line=7982 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "description": "Search this computer for the Brag skill",
 "timeout": 90000
}
```

---

### 2915. Claude

*2026-12-26 22:11:36 IST · saved record 7983 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0884]`

`command`:

<!-- copy line=7983 part=0 field="input:command" bytes=171 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; git status --short | wc -l; git log --oneline | head -3; cat README.md; ls docs scripts scripts/* src src/*; cat docs/ANOMALY* 2>/dev/null | head -5
```

<!-- copy line=7983 part=0 field="input-rest" bytes=56 fenced=1 -->
```json
{
 "description": "Read the README and project layout"
}
```

---

### 2916. Claude

*2026-12-26 22:11:38 IST · saved record 7984 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0885]`

`command`:

<!-- copy line=7984 part=0 field="input:command" bytes=290 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; cat docs/DESIGN_SYSTEM.md | head -120; echo; echo =====VERIF; grep -nE 'phone|Narrator|physical|real device|screen reader' docs/RESPONSIVE_AND_ACCESSIBILITY.md docs/PERFORMANCE_REPORT.md docs/FINAL_QA_CHECKLIST.md | head -40; echo; head -60 docs/PERFORMANCE_REPORT.md
```

<!-- copy line=7984 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "description": "Read design decisions and verification records"
}
```

---

### 2917. Claude

*2026-12-26 22:11:42 IST · saved record 7985 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0886]`

`command`:

<!-- copy line=7985 part=0 field="input:command" bytes=932 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/ai-chats/claude-code-main"; python -I - <<'EOF'
import re,glob,sys
sys.stdout.reconfigure(encoding='utf-8')
# Real corrections: what Claude itself reported as wrong, and what the user pushed back on.
P=re.compile(r"(?i)\b(I was wrong|my mistake|my earlier|I had (?:wrongly|said|assumed|claimed)|that was wrong|was incorrect|incorrectly|I misread|turned out to be|false claim|overstat|not true|I should have|mistaken|contradict)")
for f in sorted(glob.glob('*.md')):
    if f.startswith('99'): continue
    t=open(f,encoding='utf-8').read()
    for m in re.finditer(r'\n### (\d+)\. (Claude|User)\n\n\*([^\n]+)\*\n(.*?)(?=\n---\n\n### )',t,re.S):
        if 'field="text"' not in m[4]: continue
        body=re.search(r'field="text" bytes=\d+ fenced=\d -->\n(.*)',m[4],re.S)[1]
        for h in P.finditer(body): print(f[:12],m[1],m[2],m[3][11:16],'|',' '.join(body[max(0,h.start()-130):h.end()+190].split()))
EOF
```

<!-- copy line=7985 part=0 field="input-rest" bytes=83 fenced=1 -->
```json
{
 "description": "Search the conversations for genuine mistakes and corrections"
}
```

---

### 2918. Tool result

*2026-12-26 22:11:55 IST · saved record 7987*

Tool: **Bash** · call `[TOOL CALL 0883]`

<!-- copy line=7987 part=0.0 field="result" bytes=531 fenced=1 -->
```text
ls: cannot access '[PROJECT FOLDER]/.claude': No such file or directory
[PRIVATE LOCAL PATH REDACTED]/.claude/skills:
convex-create-component
design-taste-frontend
gsap-core
gsap-frameworks
gsap-performance
gsap-plugins
gsap-react
gsap-scrolltrigger
gsap-timeline
gsap-utils
synced
vercel-react-best-practices
vercel-react-native-skills
vercel-react-view-transitions
web-design-guidelines
ls: cannot access '[PRIVATE LOCAL PATH REDACTED]/.claude/commands': No such file or directory
== names
== declared or mentioned in skill files
```

---

### 2919. Tool result

*2026-12-26 22:11:56 IST · saved record 7989*

Tool: **Bash** · call `[TOOL CALL 0884]`

<!-- copy line=7989 part=0.0 field="result" bytes=9311 fenced=1 -->
````text
0
c1e96a2 docs: add privacy-sanitized AI conversation exports
ce37f6b chore: finalize project for submission
1bdf827 feat: improve responsive design and accessibility
# FileSure company story: Tarangini Packaging Private Limited

A public page that turns a company's raw filings into a story a first-time visitor can follow in about a minute: its history, revenue, profit or loss, important events, and the data problems that cannot yet be trusted.

**Fictional company, fictional figures.** Tarangini Packaging Private Limited and the data about it are invented for a take-home project. This is not an official FileSure page.

## Main features

- **Summary first.** A plain-language opening states the latest result, the direction over time, the profit record and how many things need checking.
- **Revenue and profit by year.** Three charts (revenue, profit or loss, and margin) share one year selection. Every year shows the figure as filed, the unit, the calculated rupee value and the filing it came from. A year with no accounts is shown as missing, never as zero.
- **Change from the year before.** Only comparable years are compared. Growth across a gap or a year that needs checking is not given, and the page says why.
- **Timeline.** Incorporation, share allotments, loans, director and shareholder changes, and filings, in date order.
- **Data checks.** Findings are grouped as *confirmed in the records*, *needs verification* and *missing information*. Each finding links to the records behind it.
- **Filing records.** All 19 records can be read as filed, including repeated and replaced ones. Each source reference opens the record it names.
- **Method and limits.** The page says how figures were worked out and what the filings do not show.

## Technology

- React 19, TypeScript 6 (strict), Vite 8
- Tailwind CSS 4 (design tokens in `src/styles/tokens.css`)
- Recharts 3 (loaded only when the chart area nears the screen)
- Lucide icons; Geist typefaces via `@fontsource-variable`
- Vitest 5 with coverage, ESLint 10, Playwright (`playwright-core`) with Microsoft Edge, `@axe-core/playwright`
- A Python 3 script (standard library only) checks the dataset audit

There is no backend, database, login or AI service at run time. The page is static.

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
python scripts/audit/verify.py # independent check of the dataset audit (74 checks)
npm audit                      # dependency vulnerabilities
```

Browser checks run against the production build (`npm run build` then `npm run preview`, which must be serving on port 4173):

| Script | What it checks |
|---|---|
| `node scripts/qa/check-story.mjs` | Page content, timeline, findings, charts, layout at six widths, accessibility |
| `node scripts/qa/check-figures.mjs` | Every figure, chart height and tooltip against values worked out separately from the raw file |
| `node scripts/qa/check-journeys.mjs` | Whole visitor journeys: links, Back and Forward, new tabs, filters, missing sources |
| `node scripts/qa/check-responsive.mjs` | Widths from 320 to 1920px, landscape, 200% text, long values, tap targets |
| `node scripts/qa/check-accessibility.mjs` | axe, contrast, names, keyboard, chart structure |

`scripts/qa/check-preview.mjs` checks the design-system preview page on the development server (`npm run dev`, port 5173).

## Data

- `data/raw/filings.json` is the supplied dataset, kept byte for byte. Its SHA-256 is `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`. No script changes it.
- The file is bundled when the page is built. The page does not fetch it at run time.
- Processing happens in layers: `src/services/validation` and `normalization` check and standardise records without changing their values; `financial` works out totals and margins; `anomalies` and `narrative` classify and describe the results. Rules are in [docs/CALCULATION_RULES.md](docs/CALCULATION_RULES.md).
- Money is stored as whole rupees. Units as filed (rupees, lakhs, crores) are kept and shown beside the converted value.
- A missing value is never treated as zero. A value that needs checking is shown as filed and labelled; no alternative reading replaces it.
- Every important statement on the page traces to a filing ID. The data source is <https://careers.filesure.in/public/data/filings.json>.

## Architecture

```
data/raw/filings.json      the original dataset (never edited)
src/data/                  the dataset, its models and the story built from it
src/services/              validation, normalization, financial, anomalies, narrative
src/components/            story sections, charts (chart/), shared parts (ui/)
src/lib/                   formatting, link handling, small hooks
src/styles/                tokens and styles
tests/unit/                unit tests, including an independent expected-values fixture
scripts/audit/             dataset audit generator and verifier
scripts/qa/                browser checks
docs/                      requirements, design, calculation rules, QA and performance reports
```

More detail: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) and [docs/DATA_FLOW.md](docs/DATA_FLOW.md).

## Deployment

The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Known limitations

- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIANCE.md).
- Tested in Microsoft Edge, with Firefox and WebKit checks run by hand. Not tested on a real phone, with a screen reader, or in Safari.
- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
- Chart tooltips follow the pointer, so they cannot be hovered onto. Their content is also in the year panel and table.
- Printing opens folded sections but not filing records.
- No accessibility conformance is claimed. Automated checks cover part of WCAG 2.2 AA.

## How AI tools were used

The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually run. Development transcripts are not part of this repository.

## Documents

- [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md): phase log, decisions and testing results
- [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md), [docs/USER_JOURNEYS.md](docs/USER_JOURNEYS.md), [docs/UX_ARCHITECTURE.md](docs/UX_ARCHITECTURE.md)
- [docs/DATA_ISSUES.md](docs/DATA_ISSUES.md), [docs/DATA_QUALITY.md](docs/DATA_QUALITY.md), [docs/SOURCE_TRACEABILITY.md](docs/SOURCE_TRACEABILITY.md), [docs/DATASET_AUDIT.md](docs/DATASET_AUDIT.md)
- [docs/CALCULATION_RULES.md](docs/CALCULATION_RULES.md), [docs/DATA_DICTIONARY.md](docs/DATA_DICTIONARY.md)
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/INTERACTION_SPECIFICATION.md](docs/INTERACTION_SPECIFICATION.md)
- [docs/RESPONSIVE_AND_ACCESSIBILITY.md](docs/RESPONSIVE_AND_ACCESSIBILITY.md), [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md)
- [docs/ACCEPTANCE_CRITERIA.md](docs/ACCEPTANCE_CRITERIA.md), [docs/FINAL_QA_CHECKLIST.md](docs/FINAL_QA_CHECKLIST.md)
- [docs/SECURITY_AND_PRIVACY_AUDIT.md](docs/SECURITY_AND_PRIVACY_AUDIT.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
src/App.tsx
src/main.tsx

docs:
ACCEPTANCE_CRITERIA.md
ASSIGNMENT_COMPLIANCE.md
CALCULATION_RULES.md
DATASET_AUDIT.md
DATA_DICTIONARY.md
DATA_FLOW.md
DATA_ISSUES.md
DATA_QUALITY.md
DEPLOYMENT.md
DESIGN_SYSTEM.md
FINAL_QA_CHECKLIST.md
INTERACTION_SPECIFICATION.md
PERFORMANCE_REPORT.md
PRODUCT_REQUIREMENTS.md
REFERENCE_ANALYSIS.md
RESPONSIVE_AND_ACCESSIBILITY.md
SECURITY_AND_PRIVACY_AUDIT.md
SOURCE_TRACEABILITY.md
TECHNICAL_ARCHITECTURE.md
USER_JOURNEYS.md
UX_ARCHITECTURE.md

scripts:
audit
qa

scripts/audit:
generate.mjs
verify.py

scripts/qa:
check-accessibility.mjs
check-figures.mjs
check-journeys.mjs
check-preview.mjs
check-responsive.mjs
check-story.mjs

src:
App.tsx
components
data
lib
main.tsx
preview
services
styles

src/components:
chart
story
ui

src/data:
dataset.ts
filings.ts
models.ts
story.ts

src/lib:
cx.ts
format.ts
links.ts
useArrivals.ts
useNearView.ts

src/preview:
DesignSystem.tsx
main.tsx

src/services:
anomalies
financial
narrative
normalization
validation

src/styles:
app.css
tokens.css
````

---

### 2920. Tool result

*2026-12-26 22:11:56 IST · saved record 7990*

Tool: **Bash** · call `[TOOL CALL 0885]`

<!-- copy line=7990 part=0.0 field="result" bytes=14317 fenced=1 -->
```text
# Design system: company story

Preview: `npm run dev`, then `/design-system.html`. Tokens: `src/styles/tokens.css`.

## 1. Where the values come from

| Source (read 25 Dec 2026) | Used for |
|---|---|
| careers.filesure.in `ds/tokens.css`, `ds/kit.css`, `careers.css` (generated from FileSure's web app styles) | Colours, type steps, spacing, radii, shadows, motion, buttons, chips, header |
| api.filesure.in `tokens.css` ("Source of truth: Filesure Design System.fig") | Confirms brand, rust and text colours; larger spacing steps |
| api.filesure.in `assets/filesure-logo.png`, careers favicon | Logo, favicon |
| Sample company report pages | Source lines under tables, "Calculated" marks, number style |

**Limit:** filesure.in itself refused automated access, so none of this has been compared with the live company page. Screenshots are still the open item.

**Labels:** *observed* = copied from the sources. *Proposed* = our extension.

## 2. Principles

1. **Every figure carries its filing.** The source reference is the signature element.
2. **Lavender means you can act on it.** Data uses its own colours.
3. **Editorial, not dashboard.** Headline numbers sit on the page; cards are for self-contained objects; sections are separated by space and hairlines.
4. **Doubt is visible and calm.** Words plus icon, never colour alone, no alarm styling for unproven problems.
5. **Little motion.** Hover, press and disclosure only. No entrance or scroll animation. Charts do not animate.

## 3. Colour

| Role token | Value | Origin | Contrast on white |
|---|---|---|---|
| `--color-text` | #192839 | observed | 14.96 |
| `--color-text-body` | #545454 | observed | 7.57 |
| `--color-text-muted` | #6b6e78 | observed | 5.09 |
| `--color-brand` | #a860b9 | observed | 4.17: large marks and focus outline only |
| `--color-action` | #864d94 | observed (FileSure's hover) | 6.00 |
| `--color-action-press` | #6b3d77 | **proposed** | |
| `--color-action-soft` / `-line` | #f6eff8 / #e4cee9 | observed | |
| `--color-check` / `-soft` / `-line` | #864606 / #fff6ed / #e4cbb2 | observed rust | |
| `--color-error` / `-soft` | #b42318 / #fef2f2 | observed | |
| `--color-surface`, `--color-line` | #fafafa, #e5e7eb | observed | |
| `--color-revenue` / `profit` / `loss` / `flag` | #3563c9 / #1f8a5b / #b42318 / #b26b00 | observed company-page chart tokens | 5.56 / 4.33 / 6.57 / 4.20 |

**Deliberate differences from FileSure**
- Filled buttons and links use #864d94, not #a860b9, because white 14px text on #a860b9 is 4.17:1.
- The focus indicator is a 2px #a860b9 outline. The app's #f2e7f5 ring is too faint to meet 3:1.
- #777777, #8a8d96 and #a4a4a4 text greys are not used.

Tailwind's default palette is removed, so only token colours exist. Light theme only.

## 4. Type

Geist (text) and Geist Mono (filing IDs, raw fields), self-hosted through Fontsource.

| Class | Phone | From 768px | Weight | Use |
|---|---|---|---|---|
| `t-display` | 32 | 40 | 600 | Company name |
| `t-headline` | 24 | 32 | 600 | Section |
| `t-title` | 20 | 24 | 600 | Finding |
| `t-subtitle` | 16 | 16 | 600 | Chart, record |
| `t-lead` | 18 | 20 | 400 | Plain summary, max 680px |
| body | 16 | 16 | 400 | Text |
| `t-small` / `t-caption` | 14 / 12 | 14 / 12 | 400 | Notes / units |
| `t-figure` | 40 | 56 | 600, tabular | Headline number |

Sizes are in rem. Headings are sentence case, as FileSure writes them (this overrides the Title Case rule in the web guidelines). No all-caps labels above headings.

## 5. Space, width, breakpoints

- 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96 (observed).
- Section gap 40px on phones, 64px from 768px (proposed). Gutter 16px then 24px.
- Widths: reading 680, story 960 (proposed), page 1200 (observed). Vary them: text narrow, charts and tables wider.
- Breakpoints 640, 768, 1024, 1200 (**proposed**, consolidating observed 640, 767, 1024 and the 1200px container).

## 6. Shape and depth

Radii: 6 controls, 10 fields, 14 cards, pill for chips. One card shadow (`0 2px 20px rgba(0,0,0,.04)`); a stronger one only for tooltips.

## 7. Components

| Component | Variants | Rules |
|---|---|---|
| `Button` | primary, secondary, soft, ghost; md 40px, lg 48px | One primary per view. 44px hit area on touch |
| `Card` | panel, aside, check | Do not wrap every item in a card |
| `Badge`, `StatusBadge` | confirmed, check, revised, missing, asFiled | Fixed words and icons for data status |
| `SourceRef` | | Filing ID and filed date; opens the raw record in place |
| `Figure` | | Label, value, note, then status and source |
| `TextField`, `Select`, `SegmentedControl` | | Visible labels; native controls |

Icons: Lucide, stroke 1.6, 14 to 16px, decorative ones hidden from screen readers (FileSure uses 1.5 to 1.6 line icons).

## 8. Charts

- One measure per chart, one y-axis. Revenue and profit are two charts.
- Values in ₹ crore on the axis; lists, tables and tooltips use lakh or crore.
- Round axis steps. The minus sign must be visible.
- Missing year: keeps its slot, dashed box "n/a", and a written line. Never a zero bar.
- Doubtful value: plotted as filed, amber hatch, "?" marker, written line. Never rescaled.
- Loss: below zero, red, and listed as "(loss)".
- Every chart has a table view. No animation. Bars at most 36px, 4px rounded ends.
- "Years ending March" assumes the April to March financial year.
- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.

## 9. Voice

Short sentences, plain words, "Filed on" for dates, "Needs verification" for doubt, "Missing information" for absence, "Confirmed in the records" for what the records themselves show.

=====VERIF
docs/RESPONSIVE_AND_ACCESSIBILITY.md:5:**No claim of WCAG conformance is made.** Automated checks cover part of the standard only, and no screen reader or physical device was used.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:18:## 2. Adaptations on phones and small screens
docs/RESPONSIVE_AND_ACCESSIBILITY.md:55:| A minus sign could end one line and its amount start the next, so a loss read as a profit. In the figures table this happened at every phone width | The sign and the amount stay together |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:57:| At 200% browser text, phones scrolled sideways by up to 140px and some text collided (1.4.4) | Text wraps; nothing scrolls sideways at 320 or 390px |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:113:The responsive check covers 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; phones on their side (667×375, 844×390); 640×512 and 320×256, standing in for 200% and 400% zoom of a 1280×1024 screen; wider text spacing; 200% browser text at 320 and 390px; and very long values.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:179:| Real phone | Not yet done |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:180:| Windows Narrator | Not yet done |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:184:- No screen reader (NVDA, Narrator, VoiceOver, TalkBack).
docs/RESPONSIVE_AND_ACCESSIBILITY.md:185:- No real Safari, on macOS or iOS. Touch, zoom and forced colours were emulated, on no physical device.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:186:- Lighthouse ran on the development machine with a simulated phone, not a real one.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:188:- On phones, the year panel is below the three charts.
docs/PERFORMANCE_REPORT.md:3:Phase 14, 26 December 2026. Measured with Lighthouse 13.9.1 in headless Microsoft Edge, on the production build (`npm run build`, served by `vite preview`). Mobile runs use Lighthouse's simulated phone: a 412×823 screen, a slow mobile network and a CPU slowed four times. **These are lab figures, not measurements on a real phone.**
docs/PERFORMANCE_REPORT.md:40:The chart library and the three charts were already in a separate file, but that file was requested as soon as the page's Money section drew, which is during the first paint. On a phone the charts are far below the first screen.
docs/PERFORMANCE_REPORT.md:47:- On a phone (412×823) the chart code is not requested at load. It is requested after scrolling into the chart area, and the charts appear about 0.8 seconds later on the local (unthrottled) preview.
docs/FINAL_QA_CHECKLIST.md:12:- [ ] The address also opens from a second device or network (a phone on mobile data).
docs/FINAL_QA_CHECKLIST.md:70:- [ ] The first screen on a phone shows the headline and the count of things to verify.
docs/FINAL_QA_CHECKLIST.md:71:- [ ] The year picker wraps to two rows on phones; the year panel sits below the charts on phones.
docs/FINAL_QA_CHECKLIST.md:79:- [ ] The charts' code loads as the chart area comes into view on a phone (network panel).
docs/FINAL_QA_CHECKLIST.md:90:Accessibility claims are limited by what has been tested: no screen reader or real device has been used. Do not record a screen reader result unless it was run.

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
```

---

### 2921. Tool result

*2026-12-26 22:11:57 IST · saved record 7997*

Tool: **Bash** · call `[TOOL CALL 0886]` · **reported an error**

<!-- copy line=7997 part=0.0 field="result" bytes=1114 fenced=1 -->
```text
Exit code 1
12-phase-11- 953 User 20:42 | curately without changing the original assignment requirements. 2. Search the project documentation for any other statements that incorrectly describe the application as unbuilt or Phase 11 as incomplete. Correct only genuinely outdated statements. 3. Run the documentation consistency check, typecheck, lint, tests and production
16-phase-14- 2387 Claude 18:57 | ideways scroll at any size. The image note you sent is only a size line, so I'm carrying on. The main script's hash changed after my earlier Lighthouse run, so I'll measure the final build again before reporting any numbers.
18-phase-15- 2740 User 21:29 | ocs/FINAL_QA_CHECKLIST.md - DEPLOYMENT.md - docs/SECURITY_AND_PRIVACY_AUDIT.md - docs/PERFORMANCE_REPORT.md Identify outdated or contradictory statements, especially: - Deployment status. - Public repository status. - Commit information. - Outstanding QA limitations. - Assignment requirements that have not been verified. Do no
Traceback (most recent call last):
  File "<stdin>", line 10, in <module>
TypeError: 'NoneType' object is not subscriptable
```

---

### 2922. Claude

*2026-12-26 22:12:04 IST · saved record 8001 · model claude-opus-5-6*

<!-- noreasoning line=8001 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2923. Claude

*2026-12-26 22:12:04 IST · saved record 8002 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8002 part=0 field="thinking" bytes=210 fenced=1 -->
```text
The Brag skill search isn't turning anything up, so I'll finish it properly, then fix my extraction script and go through your review messages. The strongest example is one you caught, not one I found myself.


```

---

### 2924. Claude

*2026-12-26 22:12:07 IST · saved record 8003 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0887]`

`command`:

<!-- copy line=8003 part=0 field="input:command" bytes=836 fenced=1 -->
```bash
find [PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced -maxdepth 3 2>/dev/null | head -40; echo "== wider"; (timeout 60 find [PRIVATE LOCAL PATH REDACTED] -maxdepth 7 \( -name node_modules -o -path '*/AppData/Local/Temp' -o -path '*/AppData/Local/Microsoft' -o -path '*/AppData/Local/Google' \) -prune -o -iname '*brag*' -print 2>/dev/null) | head; echo "find exit ${PIPESTATUS[0]}"; grep -rlE '^name:\s*"?brag' --include=SKILL.md [PRIVATE LOCAL PATH REDACTED]/.claude [PRIVATE LOCAL PATH REDACTED] [PRIVATE LOCAL PATH REDACTED]/Downloads 2>/dev/null | head; ls [PRIVATE LOCAL PATH REDACTED]/.claude/plugins [PRIVATE LOCAL PATH REDACTED]/.claude/plugins/marketplaces 2>/dev/null; python -c "
import json;d=json.load(open(r'[PRIVATE LOCAL PATH REDACTED]/.claude/plugins/installed_plugins.json'));print(list(d.get('plugins',d).keys()))"
```

<!-- copy line=8003 part=0 field="input-rest" bytes=115 fenced=1 -->
```json
{
 "description": "Finish the search for the Brag skill, including synced skills and plugins",
 "timeout": 100000
}
```

---

### 2925. Claude

*2026-12-26 22:12:13 IST · saved record 8004 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0888]`

`command`:

<!-- copy line=8004 part=0 field="input:command" bytes=1706 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/ai-chats/claude-code-main"; cat > [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.py <<'EOF'
import re,glob,sys,json
sys.stdout.reconfigure(encoding='utf-8')
M=[]
for f in sorted(glob.glob('*.md')):
    if f.startswith('99'): continue
    t=open(f,'rb').read()
    for m in re.finditer(rb'\n### (\d+)\. (Claude|User)\n\n\*([^\n]+)\*\n\n<!-- copy line=\d+ part=0 field="text" bytes=(\d+) fenced=([01]) -->\n',t):
        q=m.end(); q=t.index(b'\n',q)+1 if m[5]==b'1' else q; M.append((f[:2],int(m[1]),m[2].decode(),m[3].decode()[5:16],t[q:q+int(m[4])].decode()))
json.dump(M,open(sys.argv[1],'w',encoding='utf-8'))
print(len(M))
P=re.compile(r"(?i)\b(I was wrong|my mistake|my own (?:check|script|test)|my earlier|I had (?:wrongly|said|assumed|claimed|told)|I (?:said|told you|reported) .{0,40}(?:wrong|not)|that was wrong|was incorrect|incorrectly|I misread|turned out|was false|overstat|not true|I should have|mistaken|contradict|not accurate|inaccurate)")
for a,n,w,d,b in M:
    for h in P.finditer(b): print(a,n,w,d,'|',' '.join(b[max(0,h.start()-140):h.end()+200].split()))
EOF
python -I [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.py [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.json; python -I - <<'EOF'
import json,sys
sys.stdout.reconfigure(encoding='utf-8')
M=json.load(open('[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.json',encoding='utf-8'))
for i,(a,n,w,d,b) in enumerate(M):
    if w=='User' and a in('12','14','15','17') : print('\n#####',a,n,d,b.strip()[:2300])
EOF
```

<!-- copy line=8004 part=0 field="input-rest" bytes=100 fenced=1 -->
```json
{
 "description": "Extract messages, list correction language, and read the user's review prompts"
}
```

---

### 2926. Tool result

*2026-12-26 22:12:23 IST · saved record 8006*

Tool: **Bash** · call `[TOOL CALL 0887]`

<!-- copy line=8006 part=0.0 field="result" bytes=6083 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/.bucket-c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/.bucket-e1d39b4c-e937-4169-a534-0f93dd41e30f_3e9e4a2c-1d34-479b-bc93-c32f204d1b46
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/.last-complete-round
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/.staging
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/.staging/12316
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/.staging/13404
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/.staging/21424
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/.staging/6496
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/built-in-browser
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/built-in-browser/LICENSE.txt
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/built-in-browser/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/chrome-browser
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/chrome-browser/LICENSE.txt
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/chrome-browser/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/computer-use
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/computer-use/LICENSE.txt
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/computer-use/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/deep-research
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/deep-research/references
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/deep-research/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/docs
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/docs/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/docx
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/docx/LICENSE.txt
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/docx/scripts
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/docx/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/google-workspace
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/google-workspace/references
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/google-workspace/scripts
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/google-workspace/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/import-memory
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/import-memory/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/manifest.json
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/manifest.json.tmp.e5d6a520
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/morning
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/morning/assets
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/morning/SKILL.md
[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/c65d20f8-7a39-4687-bcbe-3b2da55ffd4e_ad4e0597-de8f-40e8-8a9b-b3a58160b9ed/pdf
== wider
find exit 1
[PRIVATE LOCAL PATH REDACTED]/.claude/plugins:
cache
installed_plugins.json
known_marketplaces.json
marketplaces
plugin-directory-bindings.json
plugin-directory-cache-v2.json
skill-text-index.json
store
synced

[PRIVATE LOCAL PATH REDACTED]/.claude/plugins/marketplaces:
claude-design-skillstack
ui-ux-pro-max-skill
['frontend-design@anthropic-plugin-directory', 'ui-ux-pro-max@ui-ux-pro-max-skill', 'core-3d-animation@claude-design-skillstack']
```

---

### 2927. Tool result

*2026-12-26 22:12:24 IST · saved record 8013*

Tool: **Bash** · call `[TOOL CALL 0888]`

<!-- copy line=8013 part=0.0 field="result" bytes=20963 fenced=1 -->
```text
339
12 953 User 12-25 20:42 | ntation accurately without changing the original assignment requirements. 2. Search the project documentation for any other statements that incorrectly describe the application as unbuilt or Phase 11 as incomplete. Correct only genuinely outdated statements. 3. Run the documentation consistency check, typecheck, lint, tests and production build. Con
13 1315 Claude 12-25 21:59 | othing was pushed (there's no remote) or deployed. Phase 13 stays on hold until you've reviewed the commit. The phone and Narrator steps in my earlier message still apply whenever you want to run them.
16 2186 User 12-26 18:24 | n. ### Optimization restrictions - No unnecessary dependencies. - No artificial performance tricks. - No removing important content. - No inaccurate chart simplification. - No weakening tests. - No hiding accessibility issues. - No optimization solely for Lighthouse scores. Record before-and-after measurements using comparable conditions. ## 4.
16 2387 Claude 12-26 18:57 | with no sideways scroll at any size. The image note you sent is only a size line, so I'm carrying on. The main script's hash changed after my earlier Lighthouse run, so I'll measure the final build again before reporting any numbers.
18 2740 User 12-26 21:29 | NCE.md - docs/FINAL_QA_CHECKLIST.md - DEPLOYMENT.md - docs/SECURITY_AND_PRIVACY_AUDIT.md - docs/PERFORMANCE_REPORT.md Identify outdated or contradictory statements, especially: - Deployment status. - Public repository status. - Commit information. - Outstanding QA limitations. - Assignment requirements that have not been verified. Do not change f
18 2760 Claude 12-26 21:30 | n-in at desktop and phone sizes with no errors, all three security headers are present, and unknown pages return 404. | File | Outdated or contradictory | |---|---| | `README.md` | Line 90 says not deployed, and there is no live link. Line 94 says the brief "was not available to the author", which is wrong if you have read it. | | `PROJECT_PROGRES
18 2760 Claude 12-26 21:30 | ENT_COMPLIANCE.md` | Lists deployment as outstanding. Its tables still say README missing and Lighthouse not run, which its own update note contradicts. | | `docs/FINAL_QA_CHECKLIST.md` | Says nothing has been run against a deployment; every box is empty. | | `docs/DEPLOYMENT.md` | Says not deployed, with no hosting account. | | `docs/SECURITY_AND_

##### 12 731 12-25 17:50 <pasted_content id="99dc">
# Phase 11 — Full Application Integration

Phases 8, 9 and 10 have been approved. Begin Phase 11.

## Objective

Integrate the complete Tarangini Packaging Private Limited company intelligence experience into one consistent, fully functional application.

The application must provide a coherent journey from company identity and financial overview through company history, financial performance, data-quality findings and source filings.

This phase is about integration, consistency and functional completeness—not redesigning approved work unnecessarily.

## 1. Inspect the complete application

Before changing code, inspect:

- `src/App.tsx`
- `src/main.tsx`
- `src/data/`
- `src/services/`
- `src/components/story/`
- `src/components/chart/`
- `src/components/ui/`
- `src/preview/`
- `tests/`
- `PROJECT_PROGRESS.md`
- All relevant documentation.

Understand how the current application is assembled and identify duplicate logic, disconnected components, inconsistent data dependencies and incomplete interactions.

Do not assume something is broken without testing it.

## 2. Establish one consistent data flow

Verify that the original JSON is the single source of truth.

The expected flow should be conceptually clear:

Original filings JSON
→ validation
→ normalization
→ financial calculations
→ anomaly and data-quality analysis
→ narrative and timeline generation
→ UI components.

Requirements:

- No hardcoded financial results in presentation components.
- No duplicated financial calculations.
- No separate competing anomaly rules.
- No independently maintained copies of filing information.
- No silent modification of original source records.
- Missing values must remain missing.
- Revised filings and duplicate records must retain their relationships.

Reuse the existing services and types wherever possible.

## 3. Integrate all page sections

Verify the complete experience in its intended reading order:

1. Header and company identity.
2. Opening company story.
3. Financial overview and key figures.
4. Revenue and profit charts.
5. Year-by-year financial details.
6. Company timeline.
7. Data-quality findings.
8. Source filing explorer.
9. Methodology and limitations.
10. Closing assessment and footer.

Adjust ordering only when it material

##### 12 817 12-25 19:18 <pasted_content id="99dc">
Phase 11 review: The core integration is accepted in principle, but do not commit yet. Please address the following items before requesting final approval.

1. **Fix the 390px mobile opening**
   - Ensure the complete missing-data sentence is visible and not clipped.
   - Check the first screen at 320px, 360px, 375px and 390px.
   - Preserve the approved visual hierarchy and spacing.

2. **Remove the inactive design-system preview from production**
   - Inspect how the preview page is included in the production build.
   - Exclude it from the public production experience if it is only an internal development tool.
   - Do not leave visible demo controls that do nothing.
   - Keep any useful internal design documentation and development workflow intact.

3. **Reconcile outdated documentation**
   - Search the project documentation for the old “needs checking” wording and outdated page order.
   - Update relevant documents to use “needs verification” and the currently approved reading order.
   - Do not rewrite unrelated approved decisions.

4. **Review test coverage**
   - Identify which meaningful interactions or branches account for the coverage reduction.
   - Ensure the financial, timeline, data-quality and source-navigation journeys have meaningful assertions.
   - Do not add superficial tests just to increase the percentage.

5. **Run final verification**
   - Typecheck, lint, all unit tests, production build, audit verifier, npm audit and the full browser journey suite.
   - Verify that the raw `filings.json` remains unchanged.
   - Confirm the production build does not expose the inactive preview page.
   - Recheck the mobile opening and all four journeys.

Do not start Phase 12. Do not commit or push anything yet.

Return a concise report with:
- Files changed
- Exact mobile widths checked
- How the preview page is excluded from production
- Test results and coverage
- Confirmation that the source JSON is unchanged
- Remaining limitations

Stop and wait for my approval.
</pasted_content id="99dc">

##### 12 953 12-25 20:42 <pasted_content id="99dc">
Phase 11 is approved.

The mobile sentence placement is accepted as a responsive adaptation. The production preview exclusion and strengthened browser journey checks are also accepted.

Before committing, make one final documentation correction:

1. Update `docs/ACCEPTANCE_CRITERIA.md` so it no longer says "nothing is built". Reflect the current implementation accurately without changing the original assignment requirements.
2. Search the project documentation for any other statements that incorrectly describe the application as unbuilt or Phase 11 as incomplete. Correct only genuinely outdated statements.
3. Run the documentation consistency check, typecheck, lint, tests and production build. Confirm `filings.json` remains unchanged.

Then commit **all approved Phase 11 changes** locally on `main` with this message:

`feat: integrate company intelligence experience`

Do not push, create a remote, or start Phase 12.

After committing, report:
- Commit hash and message
- Branch and working-tree status
- Files included
- Test and build results
- Confirmation that no remote push occurred

Stop and wait for further instructions.
</pasted_content id="99dc">

##### 14 1316 12-25 22:03 <pasted_content id="99dc">
# Phase 13 – Comprehensive Quality Assurance, Usability & Regression Testing

Phase 12 has been reviewed and committed locally. You are now authorised to begin Phase 13.

Your task is to perform a comprehensive quality-assurance pass on the existing FileSure application, identify issues, fix verified defects, and validate the complete experience.

## 1. First: Understand the existing project

Before making changes:

- Read the project brief and all relevant project documentation.
- Review `RESPONSIVE_AND_ACCESSIBILITY.md`.
- Review the progress log, acceptance criteria, interaction specification and technical architecture.
- Inspect the current Git branch, working tree and latest commit.
- Understand the existing application architecture, components, routes, data and test setup.
- Review all Phase 12 changes before proceeding.

Do not assume anything about the application without inspecting the actual implementation.

## 2. Complete user journey testing

Test the entire application from the user's perspective.

Cover:

- Initial page loading and navigation.
- Dashboard and financial summaries.
- Year selection and switching between financial years.
- Chart interactions and selected-year updates.
- Figures tables and their values.
- All filings listing and filtering.
- Individual filing record expansion and collapse.
- Links inside filing records.
- Browser back and forward navigation.
- Search and other available controls.
- Empty states and unavailable information.
- All other existing interactive features.

Verify that every interaction produces the correct result.

## 3. Responsive and layout testing

Test the application at:

- 320px
- 360px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

Also test landscape mobile layouts and zoom-related layouts where possible.

Check:

- No unintended horizontal page scrolling.
- No overlapping text, buttons or interactive elements.
- No clipped content.
- Correct spacing and alignment.
- Readable tables and charts.
- Proper touch-target spacing.
- Navigation usability at smaller widths.

Preserve the approved visual design.

## 4. Accessibility regression testing

Use the existing accessibility checks and extend them where necessary.

Verify:

- Semantic HTML and heading hierarch

##### 15 1700 12-26 16:09 continue the working

##### 15 1994 12-26 17:12 continue working

##### 15 2128 12-26 17:47 <pasted_content id="99dc">
Phase 13 review: The implementation and QA work are accepted in principle. Complete these final verification items before requesting approval.

1. Rerun Lighthouse against the final production build after all wrapping fixes.
   - Desktop and mobile separately.
   - Report Performance, Accessibility, Best Practices and SEO scores.
   - Include important failed audits and explain the mobile performance gap.
   - Do not make risky architectural changes merely to achieve a score.

2. Provide a browser failure breakdown:
   - Exact failed Firefox figure and journey checks.
   - Exact failed WebKit figure and journey checks.
   - Error messages and root cause for each.
   - Evidence supporting the conclusion that each failure belongs to the test tooling rather than the application.
   - State which behaviours were manually verified and which remain inconclusive.

3. Re-run the relevant browser checks after the final fixes. Preserve and report any failures rather than weakening assertions or hiding them.

4. Confirm:
   - `filings.json` SHA-256 remains unchanged.
   - Financial calculations and anomaly classifications remain unchanged.
   - Typecheck, lint, unit tests, build, audit verifier and dependency audit remain clean.
   - No changes have been committed, pushed or deployed.

Do not begin Phase 14. Return the additional evidence and stop for approval.
</pasted_content id="99dc">

##### 17 2440 12-26 19:20 <pasted_content id="99dc">
# Phase 14 — Final Corrections and Privacy-Safe Repository Preparation

I have reviewed the Phase 14 report. Proceed with the following approved decisions.

## Approved decisions

1. Rewrite Git history to remove F1, the private working notes in the first commit.
2. Rewrite historical author and committer email metadata (F4) to use an appropriate GitHub no-reply address.
3. Use the public author name: Kirtee Bhat.
4. Remove internal tool/process references from:
   - `docs/PRODUCT_REQUIREMENTS.md`
   - `docs/ASSIGNMENT_COMPLIANCE.md`
5. Keep `noindex`. This is an individual take-home submission shared by direct URL.
6. Accept the mobile Lighthouse performance range of 80–85. Do not make risky architectural changes merely to reach 90.
7. Vercel is the approved hosting platform for deployment preparation.

## 1. Git history cleanup

Before rewriting history:

- Confirm there is no remote configured.
- Confirm the exact current commit count and hashes.
- Preserve a local backup of the current repository state.
- Ensure the backup is not added to the public repository.
- Identify every occurrence of F1 and F4 across all commits.

Then rewrite history to:
- Remove the private working notes from historical files.
- Replace historical author and committer email addresses with the appropriate GitHub no-reply address.
- Preserve the public author name Kirtee Bhat.
- Preserve the original implementation and documentation changes.
- Preserve meaningful commit messages wherever possible.

After rewriting:
- Search all reachable Git history again for F1 and F4.
- Verify the final author and committer metadata.
- Verify the working tree and repository integrity.
- Report all new commit hashes.

Do not push or create a remote.

## 2. Current document cleanup

Remove the internal tool and process references from the two approved documents.

Preserve all actual assignment requirements, implementation decisions, technical information and useful project documentation.

Search the current tree for similar internal process notes and report any additional findings before removing unrelated content.

## 3. WebKit stall

Investigate the two incomplete WebKit journey runs.

- Reproduce the issue if possible.
- Inspect whether the page, test helper or browser

##### 17 2658 12-26 20:25 <pasted_content id="99dc">
My verified GitHub no-reply email is:

[GITHUB_NOREPLY_EMAIL_REDACTED]

I explicitly authorize you to:

1. Rewrite all five local commits so both author and committer emails use this exact no-reply address.
2. Preserve the author name as Kirtee Bhat.
3. Configure this email as the local repository's Git email for future commits.
4. Verify all five commits using `git log` and confirm no personal email remains in the rewritten Git history.
5. Run `git fsck --full` and confirm repository integrity.
6. Verify the working tree and all uncommitted work remain intact.
7. Confirm there is still no Git remote.

Do not create additional commits, push, publish, or deploy. Do not modify application code, financial calculations, source data or design.
</pasted_content id="99dc">

##### 17 2668 12-26 20:28 <pasted_content id="99dc">
I approve committing the remaining Phase 13 and Phase 14 work locally.

Before committing:

1. Review all 46 uncommitted changes and identify exactly which files will be included.
2. Check for secrets, personal information, local paths, environment files, private backups, temporary files and unrelated changes.
3. Ensure the private backup folder `[PRIVATE_BACKUP_PATH_REDACTED]` is NOT included.
4. Ensure all required application code, tests, documentation, README, deployment instructions and privacy audit documents are included.
5. Do not include AI chat exports yet; those belong to Phase 15.
6. Do not change application logic, financial calculations, source data or design.

If everything is safe, stage the intended project files and create one local commit with this message:

`chore: finalize project for submission`

After committing:
- Run `git status`.
- Show the new commit hash and files included.
- Confirm the working tree is clean.
- Confirm the no-reply email is still configured.
- Confirm no remote exists.
- Do not push, publish or deploy.

If you find any privacy concern or unexpected file, stop and report it instead of committing.
</pasted_content id="99dc">

##### 17 2694 12-26 20:31 <pasted_content id="99dc">
Before making the repository public, inspect `SECURITY_AND_PRIVACY_AUDIT.md` and the other submission-facing documentation.

1. Identify any wording that unnecessarily discusses private notes, personal email removal, Git history rewriting, private backup folders or internal cleanup procedures.
2. Remove only unnecessary internal security-cleanup history from public-facing documentation. Preserve meaningful security findings, actual application security information and relevant limitations.
3. Do not reveal any backup path, personal email or private historical content.
4. Do not modify application code, calculations, source data, design or tests.
5. Run the relevant documentation/privacy checks.
6. Commit the documentation-only correction locally with message: `docs: finalize public-facing audit documentation`.
7. Confirm clean working tree, no remote, and no push or deployment.

Report the exact files changed and the new commit hash.
</pasted_content id="99dc">

##### 17 2714 12-26 20:33 <pasted_content id="99dc">
The public GitHub repository `filesure-company-story` has already been created.

Complete the previously requested public-facing documentation cleanup first.

After that:

1. Verify the latest commit history and confirm all six existing commits use:
   - Author name: Kirtee Bhat
   - Author and committer email: [GITHUB_NOREPLY_EMAIL_REDACTED]
2. Confirm the working tree is clean.
3. Confirm no private backup, environment file, secrets, personal email or AI chat exports are included.
4. Confirm the repository has no remote configured yet.
5. Do not add a remote or push yet.
6. Do not deploy.

Return the final commit hash, exact documentation changes, Git status and privacy verification results.

Stop and wait for approval before connecting or pushing to GitHub.
</pasted_content id="99dc">

##### 17 2721 12-26 20:38 <pasted_content id="99dc">
I approve combining the two latest local commits:

- `e284be7` — chore: finalize project for submission
- `1294c6913ae30db768118a9bd85c45b4607ec4c7` — docs: finalize public-facing audit documentation

Replace them with one commit named exactly:

`chore: finalize project for submission`

Requirements:

1. Preserve the final file contents exactly.
2. Preserve the first five commit hashes.
3. Ensure the combined commit uses:
   - Author: Kirtee Bhat
   - Author email: [GITHUB_NOREPLY_EMAIL_REDACTED]
   - Committer email: [GITHUB_NOREPLY_EMAIL_REDACTED]
4. Remove the two old commit objects from the active repository history.
5. Run `git fsck --full`.
6. Verify no personal email, private notes, backup paths or secrets remain in reachable history.
7. Confirm the working tree is clean and there is still no remote.
8. Do not push, publish, deploy or create any additional commits.

Return the six-commit history and verification results.
</pasted_content id="99dc">

##### 17 2727 12-26 20:41 <pasted_content id="99dc">
The public GitHub repository is empty and ready:

https://github.com/kirteebhat/filesure-company-story

I authorize you to connect the existing local FileSure repository to this URL and push the cleaned `main` branch.

Perform these steps carefully:

1. Confirm the current directory is the correct FileSure project.
2. Verify the current branch is `main`.
3. Verify the working tree is clean.
4. Verify the six-commit history is exactly:
   - `ce37f6b` — chore: finalize project for submission
   - `1bdf827` — feat: improve responsive design and accessibility
   - `598ea7d` — feat: integrate company intelligence experience
   - `077b124` — feat: add data quality and source traceability
   - `6aec41b` — docs: update project progress and assignment compliance
   - `02c45c5` — Initial implementation: company intelligence story and financial analysis
5. Confirm all six commits use Kirtee Bhat and `[GITHUB_NOREPLY_EMAIL_REDACTED]` for author and committer.
6. Confirm there is no existing remote. Add the supplied URL as `origin`.
7. Verify the remote URL exactly before pushing.
8. Push `main` to `origin` without force-pushing.
9. Verify the remote branch and latest commit match the local branch.
10. Confirm the repository files are accessible on GitHub.

Do not create, amend or rewrite any commits. Do not deploy to Vercel yet. Do not upload the private backup or AI chat exports.

If any verification fails or GitHub reports an unexpected existing history, STOP and report the issue instead of forcing the push.

Return the push result, remote URL, branch, latest commit hash and public repository verification.
</pasted_content id="99dc">
```

---

### 2928. Claude

*2026-12-26 22:12:28 IST · saved record 8024 · model claude-opus-5-6*

<!-- noreasoning line=8024 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2929. Claude

*2026-12-26 22:12:28 IST · saved record 8025 · model claude-opus-5-6*

<!-- copy line=8025 part=0 field="text" bytes=197 fenced=0 -->
Phase 11 and the Phase 13 review look like the real thing: you pushed back and something changed. I need Claude's reports before and after each one to see exactly what was wrong and who spotted it.

---

### 2930. Claude

*2026-12-26 22:12:31 IST · saved record 8026 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0889]`

`command`:

<!-- copy line=8026 part=0 field="input:command" bytes=600 fenced=1 -->
```bash
python -I - <<'EOF'
import json,sys
sys.stdout.reconfigure(encoding='utf-8')
M=json.load(open('[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.json',encoding='utf-8'))
ui=[i for i,m in enumerate(M) if m[2]=='User']
for n in(817,953,2128,1316,731,2440):
    i=next(k for k,m in enumerate(M) if m[1]==n); p=M[i-1]; print('\n######## BEFORE',n,'=',p[1],p[3],p[4][:3800])
j=next(k for k,m in enumerate(M) if m[1]==817)
print('\n######## ALL CLAUDE MESSAGES AFTER 817')
for m in M[j+1:]:
    if m[2]=='User': break
    print(m[1],m[3],m[4][:900],'\n--')
EOF
```

<!-- copy line=8026 part=0 field="input-rest" bytes=85 fenced=1 -->
```json
{
 "description": "Read the reports before and after the user's review corrections"
}
```

---

### 2931. Claude

*2026-12-26 22:12:33 IST · saved record 8027 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0890]`

`command`:

<!-- copy line=8027 part=0 field="input:command" bytes=579 fenced=1 -->
```bash
python -I - <<'EOF'
import json,sys
sys.stdout.reconfigure(encoding='utf-8')
M=json.load(open('[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.json',encoding='utf-8'))
print('### Claude messages in the early phases that mention a fix, wrong or correction')
import re
for a,n,w,d,b in M:
    if w=='Claude' and a in('01','02','03','04','05','06','07','08','09','10','11','13','14','15') and re.search(r'(?i)\b(wrong|mistake|bug|incorrect|corrected|misleading|false|too strong|unsupported)\b',b): print('\n--',a,n,d,'|',b[:1100])
EOF
```

<!-- copy line=8027 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "List Claude's own reports of errors and fixes across phases"
}
```

---

### 2932. Tool result

*2026-12-26 22:12:34 IST · saved record 8029*

Tool: **Bash** · call `[TOOL CALL 0889]`

<!-- copy line=8029 part=0.0 field="result" bytes=22406 fenced=1 -->
````text
######## BEFORE 817 = 816 12-25 18:11 Phase 11 is ready for your review. The data already came from one source, but testing showed the parts did not connect properly, and those faults are fixed. Nothing is committed and I haven't started Phase 12.

**Changes to approved work**
- **Opening count:** it now says "3 things need verification" (was 2), matching the findings list.
- **Page order:** "Summing up" now comes after the filing list and method, as in your order. Fewer readers may reach it there; I can move it back.
- **Wording:** "needs checking" is now "needs verification" throughout.

## 1. What was integrated

| Problem found | Now |
|---|---|
| Direct links to a finding, timeline entry or section didn't scroll there | They arrive and open |
| Back after "Show in all filings" left you in the filing list | Returns to your place |
| After Back, the selected year could disagree with the address | They match |
| With no usable accounts, the money section vanished and left a dead link | It says there is nothing to show |
| A link to a nonexistent filing did nothing | It says so |

## 2. Data flow
```
filings.json → validate → normalise → calculate → check → words and timeline → page
          └→ records as filed → filing list and source panels
```

## 3. Reading order
Header → opening answer and key facts → charts and year details → timeline → findings → filings → method → summing up → footer.

The company story paragraphs still open the timeline; the top of the page serves as your opening and overview.

## 4. Interactions verified
All four of your journeys (financial, timeline, data-quality and source) passed on desktop and phone sizes, including the way back.

## 5. Duplicate logic removed
Rupee values beside records were converted a second time outside the calculation engine. There is now one conversion. I found no competing anomaly rules and no financial results typed into components.

## 6. Files (23)
- **New:** [check-journeys.mjs](../../scripts/qa/check-journeys.mjs), [app.test.ts](../../tests/unit/app.test.ts).
- **Main changes:** [useArrivals.ts](../../src/lib/useArrivals.ts), [Filings.tsx](../../src/components/story/Filings.tsx), [App.tsx](../../src/App.tsx), [Money.tsx](../../src/components/story/Money.tsx), [story.ts](../../src/services/narrative/story.ts).
- **Documents:** [DATA_FLOW.md](../../docs/DATA_FLOW.md), [TECHNICAL_ARCHITECTURE.md](../../docs/TECHNICAL_ARCHITECTURE.md), [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md).
- The rest are smaller wording, empty-state and test updates.

## 7. Test results

| Check | Result |
|---|---|
| Typecheck, lint | clean |
| Unit tests | 153 passed |
| Coverage | 88% lines and branches |
| Production build | succeeded |
| Audit verifier | 74/74 |
| npm audit | 0 vulnerabilities |
| Browser, Edge: journeys / story / preview | 82 / 77 / 37 passed |

Coverage fell from 98% because a new test loads the page components without operating them. The raw data file is unchanged.

## 8. Performance

| Choosing a year | Normal | Processor slowed 4× |
|---|---|---|
| Before: everything repainted | 111 ms | 586 ms |
| Now: year panel | 35 ms | 109 ms |
| Now: charts | 152 ms | 848 ms |

The page is about 99 kB of compressed JavaScript, plus 129 kB for charts, which load separately but straight away.

## 9. Remaining limitations
- On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen.
- The design-system preview page is still in the production build, with demo controls that do nothing. Decide before deploying.
- Some older design documents still use the earlier wording or order.
- Not tested: Firefox, Safari, real devices, a screen reader, Lighthouse, printing, or whether a real person understands it in 30–60 seconds.
- Damaged data is tested by rendering the page in unit tests

######## BEFORE 953 = 952 12-25 19:40 All five items are done. Nothing is committed or pushed, and I haven't started Phase 12.

**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px.

## Mobile widths checked

| Screen | Sentence ended before | Ends now |
|---|---|---|
| 320×568 | 944px | 541px |
| 360×640 | 944px | 541px |
| 375×667 | 918px | 515px |
| 390×844 | 853px | 450px |

The full sentence and its link now fit on the first screen at each size, with no horizontal scroll. To achieve this, **phones now show the sentence directly under the headline figures**, above "Direction" and "Profit record". Wider screens are unchanged. Please check you're happy with that change of order.

## Preview page

I removed it from the build inputs in [vite.config.ts](../../vite.config.ts), so only `index.html` is built. The built files contain no preview page. `npm run dev` still serves it, and its source and design documentation are kept.

The local production server shows the story page at the old preview address. A plain static host should return "not found", but nothing is deployed to confirm that.

## Test results

| Check | Result |
|---|---|
| Typecheck, lint | Clean |
| Unit tests | 154 passed |
| Coverage | 88.07% statements, 88.12% branches, 88.06% lines |
| Production build | Succeeded |
| Audit verifier | 74/74 |
| `npm audit` | 0 vulnerabilities |
| Journey checks (production build) | 132/132 |
| Story checks (production build) | 77/77 |
| Preview checks (development server) | 37/37 |

- **Coverage drop:** a whole-page test now loads the interface files but can't operate them. The untested code is mainly link arrival and Back, the filing list, the charts and year selection. The browser checks exercise these, but don't count towards coverage.
- **Journeys:** the financial, timeline, data-quality and source checks now assert exact figures, classifications and link destinations. I replaced two assertions that could pass without testing anything.
- **Added test:** one unit test for a rejected record, which the real data can't trigger.
- **Timeout:** one slow test timed out during a coverage run, so I raised its limit.

**Source data:** [filings.json](../../data/raw/filings.json) is unchanged from the last commit (SHA-256 `ba2e47f2…dadff1c`).

## Files changed in this round

- **Page and build:** [Opening.tsx](../../src/components/story/Opening.tsx), [vite.config.ts](../../vite.config.ts)
- **Tests and checks:** [check-journeys.mjs](../../scripts/qa/check-journeys.mjs), [check-preview.mjs](../../scripts/qa/check-preview.mjs), [app.test.ts](../../tests/unit/app.test.ts), [robustness.test.ts](../../tests/unit/robustness.test.ts), [narrative.test.ts](../../tests/unit/narrative.test.ts) (test title only)
- **Wording:** [generate.mjs](../../scripts/audit/generate.mjs), the regenerated [DATASET_AUDIT.md](../../docs/DATASET_AUDIT.md), and comments in [tokens.css](../../src/styles/tokens.css) and [MarginLine.tsx](../../src/components/chart/MarginLine.tsx)
- **Documents in [docs/](../../docs):** acceptance criteria, assignment compliance, data issues, product requirements, design system, interaction specification, user journeys, UX architecture, technical architecture
- **Progress log:** [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md)

Including the earlier Phase 11 work, 36 files are modified and 2 are new since the last commit.

## Remaining limitations

- **Small phones:** at 320×568 the link sits close to the bottom edge, so browser toolbars could push it, or the sentence, out of view.
- **Not tested:** real devices, Firefox, Safari, a screen reader, Lighthouse, printing, or whether a person understands the page within a minute.
- **Submission gaps:** no deployment or README, and the brief is still unre

######## BEFORE 2128 = 2127 12-26 17:45 **Phase 13: Quality Assurance, Usability and Regression Testing**

**Completed:**
- **User journeys:** I tested every journey on desktop and phone sizes, including Back/Forward, direct links, and links opened in new tabs or windows.
- **Layout:** I tested 320 to 1920px, landscape, zoom equivalents and 200% browser text.
- **Data:** every figure shown, and the height of every bar, was compared with values worked out separately from the raw file. I also tested nine altered versions of the data: empty, missing accounts, hostile text, very long IDs and similar.
- **Other tools:** this phase had the first runs in Firefox, WebKit (the engine behind Safari) and Lighthouse.
- **Screenshots:** I viewed phone, tablet, landscape and desktop screenshots.

**Issues found and fixes implemented:**

| Issue | Fix |
|---|---|
| **Most serious:** in the figures table, at every phone width, the 2019-20 loss was split from its minus sign, so it could read as a ₹22.6 lakh profit | Sign and amount stay together |
| Ctrl, Shift or middle click on in-page links also changed the current tab, or opened the wrong year | The current tab is left alone and the right year opens |
| The "no such filing" message was wrong or stale when the list was filtered | The filter resets and the message clears |
| 200% text on phones caused up to 140px of sideways scroll and colliding text | Text wraps |
| Long filing addresses or IDs widened the page; IDs with spaces or accents would not open (none in the real data) | They wrap, and their links work |
| Unnamed chart layers, and clicking a chart moved focus into it | Layers hidden from assistive technology; focus stays put |
| Years broke at the hyphen; the missing year had no tooltip; the change table could not be scrolled by keyboard when it overflowed | All fixed |
| One existing test read the page before it had updated | The test now waits; nothing was weakened |

**The 39 unnamed chart groups:** these were drawing layers inside the charts. With everything open I counted 55 on the Phase 12 build, and now there are none. The chart names, summaries, values, tables and year buttons still work.

**Files:** 33 are changed or new: 21 in `src`, 5 browser checks, 1 unit test file, 5 documents, and `PROJECT_PROGRESS.md`. There are no new dependencies.

**Testing results:**

| Check | Before | After |
|---|---|---|
| Type check, lint, build | Pass | Pass |
| Unit tests | 156 | 158 passed |
| Coverage (statements) | 88% | 86% (code that only runs in a browser was added) |
| Dataset audit | 74/74 | 74/74 |
| Dependency audit | 0 vulnerabilities | 0 vulnerabilities |
| Responsive | 85 | 105 passed |
| Accessibility | 45 | 52 passed |
| Journeys | 132 | 151 passed |
| Story page | 76 of 77 | 77 passed |
| Design preview page | 37 | 37 passed |
| Figures (new) | none | 73 passed |

- **New checks:** they fail on the Phase 12 build, so they do detect these faults.
- **Responsive:** no page-level sideways scroll at any tested size, in any of the three engines.
- **Firefox:** 72 of 73 figure checks and 148 of 149 journey checks passed.
- **WebKit:** 65 of 73 figure checks and 146 of 148 journey checks passed. I traced every Firefox and WebKit failure to the test tools, not the page.
- **Lighthouse:** accessibility and best practices scored 100, and desktop performance 100. I ran it before the last small wrapping fixes.
- **Data integrity:** the `filings.json` SHA-256 is the same before and after: `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`. Calculations were not changed.

**Remaining limitations:**
- **Mobile performance misses its target:** it scores 75–84 against 90, and the main content appears in 2.2–3.2s against 2.5s. Phase 12 scored about the same. Fixing it means changing how scripts load, so I left it for 

######## BEFORE 1316 = 1315 12-25 21:59 Phase 12 is committed locally on `main`.

**Commit:** `d6ced315ab043950512847533d1ac63b0820e54d` (26 files)

```
feat: improve responsive design and accessibility

Phase 12: fix overlapping touch areas, the year panel on short screens,
crowding at 320px and gaps in screen-reader names. Add responsive and
accessibility browser checks.

Real phone and Windows Narrator checks: not yet done. No WCAG conformance
is claimed.

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
```

**Working tree:** clean.

**Your conditions:**
- **Manual checks:** the real phone and Narrator checks read "Not yet done" in both the accessibility report and the progress log.
- **Limitations and claims:** the list of known limits is unchanged. No WCAG conformance is claimed, and manual accessibility verification is recorded as incomplete.
- **Data:** `filings.json` is unchanged.

**Before committing:** typecheck, lint, the 156 unit tests, the build and the 74 data audit checks passed. I didn't re-run the browser checks, as no source, test or script files have changed since they last passed.

Nothing was pushed (there's no remote) or deployed. Phase 13 stays on hold until you've reviewed the commit. The phone and Narrator steps in my earlier message still apply whenever you want to run them.

######## BEFORE 731 = 730 12-25 17:48 I committed Phase 10 locally on `main`. No remote exists, nothing was pushed or deployed, and I haven't started Phase 11.

- **Hash:** `c01af2c1ce51b326b0485936f83eb3afce5d843e`
- **Message:** `feat: add data quality and source traceability`, with the `Co-Authored-By: Claude Sonnet 5.6` line that the two earlier commits also carry
- **Git author:** Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>
- **Git status:** clean, nothing uncommitted or untracked

**Files included (34)**

| Group | Files |
|---|---|
| New (7) | `DATA_QUALITY.md`, `SOURCE_TRACEABILITY.md`, `FilingDetail.tsx`, `useArrivals.ts`, `findings.ts`, `trace.ts`, `quality.test.ts` |
| Removed (1) | `issues.ts`, replaced by `findings.ts` |
| Changed source (17) | `App.tsx`, `YearBars.tsx`, `Checks.tsx`, `Closing.tsx`, `FiguresTable.tsx`, `Filings.tsx`, `Money.tsx`, `RecordMap.tsx`, `Timeline.tsx`, `YearPicker.tsx`, `Badge.tsx`, `SourceRef.tsx`, `events.ts`, `chapters.ts`, `charts.ts`, `story.ts`, `types.ts` |
| Changed tests and checks (4) | `evidence.test.ts`, `narrative.test.ts`, `robustness.test.ts`, `check-story.mjs` |
| Changed documents (5) | `PROJECT_PROGRESS.md`, `ASSIGNMENT_COMPLIANCE.md`, `DATA_FLOW.md`, `DATA_ISSUES.md`, `TECHNICAL_ARCHITECTURE.md` |

**Review before committing**
- **Raw data:** `data/raw/filings.json` is unchanged; its checksum still starts `ba2e47f2` and ends `dff1c`.
- **Sensitive content:** I found no secrets, personal information, local paths or screenshots in the added lines.
- **Four documents:** the changes are limited to the new classification names, the replaced issue list and requirement M4 moving from "Partly" to "Met".
- **Three fixes made during review:** an outdated line in `DATA_FLOW.md`, two opening sentences missing from the "Not linked individually" list in `SOURCE_TRACEABILITY.md`, and Phase 10 now marked "Approved".
- **One narrowed test:** the loan tests in `evidence.test.ts` now check only the loan-order finding, because missing amounts now produce findings of their own.

**Final test results**

| Check | Result |
|---|---|
| Typecheck, lint | clean |
| Unit tests | 146 passed |
| Coverage | 98% lines, 95% branches |
| Production build | succeeded |
| Audit verifier | 74/74 |
| npm audit | 0 vulnerabilities |
| Story browser checks | 77 passed, 0 failed |
| Preview browser checks | 37 passed, 0 failed |

Phase 8 and 9 behaviour is intact: the 17 timeline entries, three charts, year selection, gap in the margin line and table fallback all passed.

**Still open**
- **Older wording:** `DESIGN_SYSTEM.md` and `INTERACTION_SPECIFICATION.md` still say "Needs checking" and "Not in the data", which no longer matches the status labels. A few planning documents do too. I left them out of this commit; updating the first two would be a small documentation commit.
- **Privacy audit:** kept separate. I didn't rewrite history or remove any AI development evidence.

######## BEFORE 2440 = 2439 12-26 19:18 ## Phase 14: final polish and deployment preparation

**Status: ready for your review, not ready for public visibility.** Nothing has been deployed, committed, pushed or made public, and Phase 15 has not been started. Public visibility depends on the privacy decisions in section 2.

### 1. Summary of final polish

- The chart code now loads when the chart area nears the screen, so it is no longer requested during the first paint. The opening figures, year picker, year panel, table and timeline are unchanged and available immediately.
- The chart frames match the drawn charts' heights and gaps. Layout shift while the charts arrive is at most 0.0016 at the widths tested.
- Added Open Graph and Twitter summary tags, and a valid `robots.txt`. The page stays `noindex`.
- Wrote the README, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md` and `docs/FINAL_QA_CHECKLIST.md`, and updated the progress log and related documents.
- The visual design, calculations, dataset and anomaly classifications are unchanged. Nothing in `src/services`, `src/data`, `data` or `scripts/audit` differs from the last commit.

### 2. Privacy and security audit

I scanned all five commits and every file version, the working tree, the runtime code and the production build.

- **Clear:** no secrets, no email addresses in file content, no personal identifiers, no local paths, no environment files, no analytics or storage, and no source maps in the build. The dataset states that the company and figures are invented.
- **F1, history (medium):** the first commit's `PROJECT_PROGRESS.md` contains a "Standing rules (from the master instructions)" section and a note that a tool server is not signed in. The current tree doesn't have it, but history does. **Removing it requires rewriting history, which needs your approval.**
- **F2, current document (medium):** `docs/PRODUCT_REQUIREMENTS.md` lists tool names and skipped skills, and cites "Master instructions". I recommend removing those lines. I haven't edited it.
- **F3, current documents (low to medium):** section 5 of `docs/ASSIGNMENT_COMPLIANCE.md` describes the private material. I recommend deleting it once F2 is fixed.
- **F4, commit metadata (medium):** all five commits carry a personal email address in the author and committer fields. The address is not in any file. Future commits can use a no-reply address through `git config`. Changing past commits **needs your approval**. Please also confirm that the name "Kirtee Bhat" is the one you want public.
- **Accepted:** the development preview page is excluded from the build. The dataset's names are fictional, and I found no real-looking identifiers.

### 3. Git-history risks

Rewriting history would be the only way to remove F1 and F4. That changes every later commit hash, so it needs your explicit approval. AI development transcripts are outside the repository and must be kept.

### 4. Performance: before and after

Lighthouse 13.9.1, headless Edge, simulated phone for mobile. These are lab results, not real-phone measurements.

| Mobile | Before (Phase 13) | After (final build) |
|---|---|---|
| Performance (5 runs) | 77, 79, 85, 83, 86 | 84, 84, 84, 80, 85 |
| Largest paint | 2.2–3.2 s | 2.3 s in every run |
| Blocking time, median | 553 ms | 571 ms (no improvement; within run-to-run spread) |
| Script evaluation | 871–1,168 ms | 458–579 ms |
| Unused JavaScript | 88 KiB | 37 KiB |
| Layout shift | 0.001 | 0.001 |

I tried one other change and reverted it: `content-visibility` on the sections below the figures. It raised performance to 93–95, but accessibility fell to 97 in every run, flagged by Lighthouse's `target-size` audit. I did not establish whether that flag is accurate, so I didn't keep the change.

The mobile score rema

######## ALL CLAUDE MESSAGES AFTER 817
819 12-25 19:20 I'll start by measuring, not guessing: where the missing-data sentence ends at each width, and how the preview page gets into the build. 
--
834 12-25 19:22 The build now contains only the story page. Tailwind scans the whole source tree, so next I'm checking whether preview-only styles still reach the stylesheet, then re-measuring the opening. 
--
846 12-25 19:24 The hierarchy holds: the headline still dominates and the source stays with its figures. Next is coverage, comparing runs with and without the whole-page test to pin down where the drop comes from. 
--
850 12-25 19:24 A unit test is now failing, in both runs. Finding out which. 
--
861 12-25 19:25 It takes about 3.5 seconds alone, and more when the other test files run alongside it. The test is deliberately exhaustive, so it gets a 30-second limit; nothing about what it checks changes. 
--
873 12-25 19:30 All 132 journey checks and 154 unit tests pass. Re-reading what I wrote, one assertion is empty: the record-map check looks for text that could never appear. Replacing it with a count that can fail. 
--
877 12-25 19:31 Several older documents still use the earlier wording, and `DATASET_AUDIT.md` is generated, so its generator needs the change. Reading them in full before editing. 
--
893 12-25 19:32 The preview checks passed, but the dev server I started reports exit code 1, so I need to know what those checks actually ran against. 
--
901 12-25 19:33 It is serving the current code, so the preview workflow is intact. Now the final verification, on a fresh build and a restarted preview server. 
--
936 12-25 19:39 Updating the last documents for this review round; next I'll re-run the checks those edits could affect and send the report. 
--
952 12-25 19:40 All five items are done. Nothing is committed or pushed, and I haven't started Phase 12.

**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px.

## Mobile widths checked

| Screen | Sentence ended before | Ends now |
|---|---|---|
| 320×568 | 944px | 541px |
| 360×640 | 944px | 541px |
| 375×667 | 918px | 515px |
| 390×844 | 853px | 450px |

The full sentence and its link now fit on the first screen at each size, with no horizontal scroll. To achieve this, **phones now show the sentence directly under the headline figures**, above "Direction" and "Profit record". Wider screens are unchanged. Please check you're happy with that change of order.

## Preview page

I removed it from the build inputs in [vite.config.ts](../../vite.config.ts), so only `index.html` is built. The built files contain no preview page. `np 
--
````

---

### 2933. Tool result

*2026-12-26 22:12:34 IST · saved record 8036*

Tool: **Bash** · call `[TOOL CALL 0890]`

<!-- copy line=8036 part=0.0 field="result" bytes=14751 fenced=1 -->
````text
### Claude messages in the early phases that mention a fix, wrong or correction

-- 02 116 12-25 13:53 | Written for: you, with the audit documents readable by a FileSure reviewer.

The audit is complete. The file has **19 records with 18 unique IDs** (S1081 appears twice), and all 19 are audited individually. An independent script passed all 74 checks against the audit, and caught a figure I deliberately corrupted to test it.

## The six items you asked about

| Item | Finding | Proposed treatment |
|---|---|---|
| **S1081 duplicate** | Identical except the date format; both mean 29 Oct 2019 | Count once, keep both rows |
| **S1166 and S1171** | The revision raises revenue by ₹10 lakh and lowers profit by ₹1.7 lakh | Use S1171, show the original |
| **2020-21 gap** | No accounts in the dataset; that doesn't prove none were filed | Show a labelled gap, never zero |
| **Units** | Rupees, lakhs and crores | Convert each record, show the original |
| **2023-24 revenue** | ₹8.91 lakh, between ₹6.38 crore and ₹11.25 crore | Keep as filed, flag it, give no one-year growth into or out of it |
| **Loan** | Repayment dated 204 days *before* registration | Show both dates; don't say whether the l

-- 03 154 12-25 14:01 | The script had a bug: its list of buttons shrank as it opened them. Fixing that.

-- 03 197 12-25 14:04 | Written for: you, with [DESIGN_SYSTEM.md](../../docs/DESIGN_SYSTEM.md) readable by a FileSure reviewer.

The design system and its preview page are built, and the company page isn't started. **I never got a Phase 3 prompt.** If it was the data layer, that still needs doing; send it if you skipped it by mistake.

To see the preview, run `npm run dev` and open `/design-system.html`.

## Brand source

filesure.in still refuses automated access, so I used two open FileSure sites. Their token files agree on the main lavender (#a860b9), rust and text colour, and the API site's file names FileSure's design system as its source. **Nothing has been compared with the live company page**, so screenshots would still help.

## Where I departed from FileSure

- **Buttons and links** use FileSure's darker lavender (#864d94), because the main one is too faint for small white text.
- **Focus outline** is stronger than FileSure's pale ring.
- **Light theme only**, since neither site has a dark one.

Our own additions, such as breakpoints and content widths, are marked "proposed".

## The design

- **S

-- 04 210 12-25 14:53 | Written for: you, with the three documents readable by a FileSure reviewer.

The UX is designed and ready for your review. I changed no code.

## The idea

The page **states the answer in a sentence, then lets the reader check it**:

> In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue.

Three short answers follow, and together these make up the 30-second read:

- **Direction:** revenue up 76.3% over two years.
- **Profit record:** profit in 6 of 8 reported years.
- **The records:** 2 things need checking and 1 year is missing.

## Page order

1. Company name and the opening sentence
2. The three answers
3. Revenue and profit, with a year selector and a panel for the chosen year
4. What happened (business events only)
5. Check before relying on this, with a grid showing which years have which records
6. All filings
7. How we read these filings

## Judgement calls to review

- **Sentence instead of large number tiles.** It reads faster for people without financial training, but looks less like a dashboard.
- **No one-year growth figure up front.** It would depend on the 

-- 06 301 12-25 15:14 | Written for: you, with [CALCULATION_RULES.md](../../docs/CALCULATION_RULES.md) readable by a FileSure reviewer or a CA.

The data engine is built. It takes the raw file and produces the financial summary, with integer rupees throughout and nothing filled in or corrected. **The page doesn't read it yet**: it still uses the hand-typed values, and a test now keeps their figures and statuses matching the engine's.

## Results on the real file
- **Records:** all 19 kept, 18 distinct, none rejected.
- **Latest year:** 2024-25, with revenue up 76.3% on 2022-23 (32.8% a year).
- **Losses:** 2016-17 and 2019-20.
- **Missing and doubtful:** 2020-21 is missing and 2023-24 is flagged.
- **Other issues found:** the loan date order, the duplicate and the revision.

## Rules you should be able to defend
- **Revisions:** a filing marked "Revised" wins. If versions can't be ordered and disagree, the year shows **no figure** instead of a guess.
- **Growth:** no one-year figure into or out of a missing or doubtful year.
- **Unusual values:** a year is flagged when revenue differs **10 times or more** f

-- 07 314 12-25 15:19 | Two failures. One is a mistake in my test's expected wording. The synthetic data also found a real grammar bug ("one directors"). Checking what the other failure is.

-- 07 318 12-25 15:19 | That failure is also my test's fault: it matched empty fields in the serialised data, not text on the page. I'll make it check only the strings, then fix the grammar bug.

-- 07 368 12-25 15:25 | Written for: first-time visitors to the page with no finance background.

**Phase 8, the company story and timeline, is built.** I've stopped here for your approval.

**What changed**
- **Story opening:** three short paragraphs covering the start, where the company is now, and what complicates the picture.
- **Timeline:** 17 entries in three chapters: "Starting out", "Growth, then a loss" and "A missing year, then higher figures".
- **Each entry:** opens to show why it matters, any related context and its source filings.
- **Four kinds of entry:** milestones, money, people and ownership, and "Check this", each marked with words and styling as well as colour.
- **Summing up:** keeps what the filings show separate from our reading of them, and says the filings don't explain why revenue or profit changed.
- **Data source:** the page now takes its figures from the calculation engine, and the hand-typed data file is gone.

The main code is in [narrative/](../../src/services/narrative), [Timeline.tsx](../../src/components/story/Timeline.tsx) and [Closing.tsx](../../src/components/story/Clo

-- 08 409 12-25 15:29 | Written for: you and a technical interviewer.

**Phase 3 is done, and Phase 9 can safely proceed with the current data file.** I changed no code. I recommend a small fix pass first, because the page is fragile if the data changes, which an interviewer might try.

**What exists**

A static React and TypeScript page with no server or external calls. The filings file is built into the app. Separate layers check the records, convert dates and money, run the calculations and anomaly checks, then write the story. Components display the result.

**How data flows**
- **Analysis:** filings → validation → conversion → duplicate and revision handling → yearly figures and checks → story → page.
- **Original records:** the "All filings" list and source panels read the file directly, so you see records as filed. This path skips validation.

**What works well**
- The calculation and narrative code doesn't depend on the interface, so it can be tested on its own.
- Money is stored as whole rupees, and missing values are never turned into zero.
- Findings in the analysis can be traced back to their fi

-- 09 467 12-25 15:40 | Written for: you, reviewing Phase 9.

**Phase 9 is built and all checks pass.** I've stopped here; Phase 10 isn't started.

**Charts and where their data comes from**

All figures come from the existing calculation engine; none are typed into the page.

| View | What it shows | Source |
|---|---|---|
| Revenue | Bars for each year | Yearly accounts, converted to rupees and plotted in crore |
| Profit or loss | Bars above and below zero; losses are hollow as well as red | Same accounts |
| Profit margin | A new line chart | The engine's margin, left blank when revenue is missing, zero or negative |
| Change from the year before | A table, since several years can't be compared | The engine's growth result, or the reason there isn't one |

Each chart has a one-sentence summary and shows the chosen year's value, so a tap on a phone gets an immediate answer.

**Missing, revised and doubtful years**
- **2020-21:** an empty "n/a" slot, and the margin line breaks there.
- **2021-22:** marked "R", with links to both the revised and first filings.
- **2023-24:** shown as filed and marked "?". 

-- 10 515 12-25 15:50 | Written for: you, reviewing the work before Phase 10.

**R1, R2 and R4 are fixed, and the project is ready for Phase 10.** None of them affected the page with the real data file. Git is set up with files staged but not committed.

## The three risks

All were rated **High**: none was Critical, because the current data never triggered them.

**R1.** Documented as: "`filings.ts` reads raw records without validation."
- **Impact:** an unreadable date or empty record could crash the filings list and likely blank the page. No wrong figures.
- **Files:** `filings.ts`, `Filings.tsx`, `SourceRef.tsx`, `main.tsx`, `index.html`.
- **Fix:** damaged records are still listed, with dates shown as filed. A drawing error now shows a message, and a loading error leaves a plain message with a link to the data.
- **Tested:** unit tests, plus temporary damaged builds opened in Edge.

**R2.** Documented as: "`SourceRef` always says repeated IDs have 'the same figures'."
- **Impact:** yes, misleading. It could call two different records identical.
- **Files:** `SourceRef.tsx`, `filings.ts`.
- **Fix:** the

-- 10 593 12-25 17:20 | **Committed locally as `630d3fe`.** The working tree is clean.

| Item | State |
|---|---|
| Commit | `630d3fef160c8058ceb44c491c944897464aa9bf` |
| Message | `docs: update project progress and assignment compliance`, plus the same `Co-Authored-By` line as before |
| Files | The three documents only |
| Git status | `nothing to commit, working tree clean` |
| Author | `Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>` |
| Remote | None; nothing pushed or deployed |

The first commit is now `96b17fc`, because you amended it to fix the author name; its files didn't change. I updated both places that cited the old hash and didn't amend it again.

**What I corrected before committing**
- **AI instructions and private tools:** removed from `PROJECT_PROGRESS.md`. Project principles, decisions, phase history and test evidence are kept.
- **Old notes:** history entries that read as current, such as removed files or unfixed risks, now say what happened later. The design and architecture decisions no longer say "not yet approved".
- **Technical details:** fixed the chart component count, what component

-- 11 692 12-25 17:41 | Phase 10 is built and ready for your review. I haven't committed it and haven't started Phase 11.

**Findings (10)**

| Classification | Finding | Filings |
|---|---|---|
| Needs verification | Loan repayment dated before registration | S1190, S1102 |
| Needs verification | 2023-24 figures far below neighbouring years | S1239, S1204, S1266 |
| Needs verification | First year probably short | S1014 |
| Missing information | No accounts for 2020-21 | S1129, S1171 (years either side) |
| Missing information | Annual returns for three years only | S1015, S1043, S1205 |
| Missing information | Profit basis, revenue definition, year months and event dates not stated | all accounts |
| Confirmed | One date written `29/10/2019` | S1081 |
| Confirmed | Accounts filed in three different units | all accounts |
| Confirmed | Same record listed twice | S1081 |
| Confirmed | 2021-22 accounts revised | S1166, S1171 |

- **One judgement to check:** I moved the loan conflict from "confirmed" to "needs verification". The dates are as filed, but they could belong to two separate loans.
- **Handling:** 

-- 13 1283 12-25 21:52 | I haven't committed anything yet. I couldn't do either check: I have no physical phone, and I can't hear Narrator. Your approval depends on both, so they're still yours to run.

**What I checked instead** (not a substitute for either):
- What Edge passes to screen readers includes names for the year options, filing rows and charts, and choosing FY24 includes "needs verification".
- The charts also contain 39 unnamed "group" layers. The Tab key can't reach them, but Narrator might read them out.
- Both checks are marked "Not yet done" in the accessibility report, and the progress file says the same. `filings.json` is unchanged.

**Start the page** in PowerShell, in the project folder:

```powershell
npm run build; npx vite preview --host --port 4173
```

**Phone:** open the "Network" address it prints, on a phone on the same Wi-Fi. If Windows asks about the firewall, allow private networks only. Press Ctrl+C when you're done, as others on that Wi-Fi can open the page while it runs.
- The first screen shows the profit sentence and "3 things need verification", with no sideways sliding.

-- 14 1343 12-25 22:03 | The charts pass `accessibilityLayer={false}` on the page, so nothing inside them takes keyboard input. Next I'll find where Recharts adds `tabindex` to those layers, which decides the fix.

-- 15 1912 12-26 16:50 | The failing call is the repeated-filing check on desktop, and the wait is for a chart that never became visible within 30 seconds. The timing points to load rather than a product bug: my Firefox and WebKit probes ran against the same machine during this run. I won't assume that, though. I'll rebuild with the two latest fixes and re-run the journey script on its own, with nothing else running.

-- 15 2127 12-26 17:45 | **Phase 13: Quality Assurance, Usability and Regression Testing**

**Completed:**
- **User journeys:** I tested every journey on desktop and phone sizes, including Back/Forward, direct links, and links opened in new tabs or windows.
- **Layout:** I tested 320 to 1920px, landscape, zoom equivalents and 200% browser text.
- **Data:** every figure shown, and the height of every bar, was compared with values worked out separately from the raw file. I also tested nine altered versions of the data: empty, missing accounts, hostile text, very long IDs and similar.
- **Other tools:** this phase had the first runs in Firefox, WebKit (the engine behind Safari) and Lighthouse.
- **Screenshots:** I viewed phone, tablet, landscape and desktop screenshots.

**Issues found and fixes implemented:**

| Issue | Fix |
|---|---|
| **Most serious:** in the figures table, at every phone width, the 2019-20 loss was split from its minus sign, so it could read as a ₹22.6 lakh profit | Sign and amount stay together |
| Ctrl, Shift or middle click on in-page links also changed the current tab, or opened the wr
````

---

### 2934. Claude

*2026-12-26 22:12:50 IST · saved record 8045 · model claude-opus-5-6*

<!-- noreasoning line=8045 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2935. Claude

*2026-12-26 22:12:50 IST · saved record 8046 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8046 part=0 field="thinking" bytes=240 fenced=1 -->
```text
Claude's own report in Phase 11 opens with "A correction to my last report", which is a clear example to confirm against the live site and pair with a backup example. I'm also re-running the checks for the demo so every number is current.


```

---

### 2936. Claude

*2026-12-26 22:12:54 IST · saved record 8047 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0891]`

`command`:

<!-- copy line=8047 part=0 field="input:command" bytes=1064 fenced=1 -->
```bash
python -I - <<'EOF'
import json,sys,re
sys.stdout.reconfigure(encoding='utf-8')
M=json.load(open('[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/msgs.json',encoding='utf-8'))
g=lambda n:next(m for m in M if m[1]==n)
print('952 tail:',g(952)[4][-1100:]); i=M.index(g(953))
for m in M[i+1:i+14]:
    if m[2]=='User': break
    print('\n--',m[1],m[3],m[4][:900])
print('\n===== minus sign trail')
for a,n,w,d,b in M:
    if re.search(r'(?i)minus sign|minus.{0,30}(split|line|wrap)|read as a .{0,20}profit',b) and a in('13','14','15'): print('--',a,n,w,d,' '.join(b.split())[:600])
import glob
for p in glob.glob('[PRIVATE LOCAL PATH REDACTED]/.claude/skills/synced/*/manifest.json'): s=open(p,encoding='utf-8').read(); print('\nsynced skill names:',sorted(set(re.findall(r'"name"\s*:\s*"([^"]+)"',s))),'brag' in s.lower())
EOF
cd "[PROJECT FOLDER]"; grep -niE 'minus|sign' src/lib/format.ts src/components/ui/KeepYears.tsx tests/unit/*.ts | head -12; grep -nE 'sm:|md:|order-|hidden' src/components/story/Opening.tsx | head
```

<!-- copy line=8047 part=0 field="input-rest" bytes=79 fenced=1 -->
```json
{
 "description": "Pull the full evidence trail for both correction examples"
}
```

---

### 2937. Claude

*2026-12-26 22:13:04 IST · saved record 8048 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0892]`

`command`:

<!-- copy line=8048 part=0 field="input:command" bytes=3059 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; (npm run -s typecheck > /tmp/a.txt 2>&1; echo "typecheck exit $?") & (npm run -s lint > /tmp/b.txt 2>&1; echo "lint exit $?") & (npx vitest run 2>&1 | tail -7) & (python scripts/audit/verify.py 2>&1 | tail -3) & wait; git status --short | wc -l; sha256sum data/raw/filings.json | cut -c1-16
cat > [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/probe.mjs <<'EOF'
import { createRequire } from 'module'
const { chromium } = createRequire('[PROJECT FOLDER]/package.json')('playwright-core'); const U='https://filesure-company-story-silk.vercel.app/'
const b = await chromium.launch({ channel:'msedge' })
const p = await (await b.newContext({viewport:{width:1280,height:800}})).newPage(); await p.goto(U,{waitUntil:'networkidle'})
console.log('title',await p.title()); console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName+' '+h.innerText.trim()+' #'+(h.closest('[id]')?.id||'')))))
console.log('ids',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('[id]')].map(x=>x.id).filter(x=>!/^(:|recharts|_)/.test(x)).slice(0,90))))
console.log('in-page links',JSON.stringify(await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.innerText.trim().replace(/\s+/g,' ')+' -> '+a.getAttribute('href')))].slice(0,60))))
for (const [w,h] of [[320,568],[360,640],[375,667],[390,844]]) { const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage(); await q.goto(U,{waitUntil:'networkidle'})
 console.log(w+'x'+h,await q.evaluate(()=>{const e=[...document.querySelectorAll('p,span,div')].filter(x=>/need verification and 1 year of accounts is missing/.test(x.innerText)&&x.getClientRects().length).sort((a,b)=>a.innerText.length-b.innerText.length)[0];const l=[...document.querySelectorAll('a')].find(a=>/See what needs verification/.test(a.innerText)&&a.getClientRects().length);return {sentenceEnds:Math.round(e.getBoundingClientRect().bottom),linkEnds:Math.round(l.getBoundingClientRect().bottom),screen:innerHeight}})) }
for (const r of ['finding','2023-24']) { }
const q=await (await b.newContext({viewport:{width:390,height:844}})).newPage(); await q.goto(U,{waitUntil:'networkidle'}); await q.locator('a',{hasText:'See what needs verification'}).first().click(); await q.waitForTimeout(700); console.log('after tapping: url',q.url(),'| scroll',await q.evaluate(()=>Math.round(scrollY)))
await b.close()
for (const f of ['12-phase-11-application-integration.md','04-phase-05-ux-architecture.md','15-phase-13-quality-assurance-continued.md']) { const t=await (await fetch('https://github.com/kirteebhat/filesure-company-story/blob/main/ai-chats/claude-code-main/'+f)).text(); console.log(f,'page bytes',t.length,'rendered text',/A correction to my last report|STORYTELLING UX|continue working/.test(t),'too big note',/too big|can.t show|Sorry about that|truncated/i.test(t)) }
EOF
node [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/probe.mjs
```

<!-- copy line=8048 part=0 field="input-rest" bytes=114 fenced=1 -->
```json
{
 "description": "Re-run the checks and map the live page's sections, links and phone view",
 "timeout": 200000
}
```

---

### 2938. Tool result

*2026-12-26 22:13:05 IST · saved record 8050*

Tool: **Bash** · call `[TOOL CALL 0891]`

<!-- copy line=8050 part=0.0 field="result" bytes=5178 fenced=1 -->
```text
952 tail: ents in [docs/](../../docs):** acceptance criteria, assignment compliance, data issues, product requirements, design system, interaction specification, user journeys, UX architecture, technical architecture
- **Progress log:** [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md)

Including the earlier Phase 11 work, 36 files are modified and 2 are new since the last commit.

## Remaining limitations

- **Small phones:** at 320×568 the link sits close to the bottom edge, so browser toolbars could push it, or the sentence, out of view.
- **Not tested:** real devices, Firefox, Safari, a screen reader, Lighthouse, printing, or whether a person understands the page within a minute.
- **Submission gaps:** no deployment or README, and the brief is still unread.
- **Still waiting on you:** the public-repository privacy audit corrections.
- **Still outdated:** [ACCEPTANCE_CRITERIA.md](../../docs/ACCEPTANCE_CRITERIA.md) says "nothing is built". That was outside this wording and page-order pass.

Do you approve Phase 11, and should I commit these changes locally on the main branch, without pushing?

-- 955 12-25 20:43 I'll start with the acceptance criteria, then sweep the other documents for stale statements.

-- 963 12-25 20:43 Before writing a state for each criterion, I'll check what the tests actually cover rather than copy the older compliance table.

-- 992 12-25 20:43 I'm checking each acceptance criterion against the tests and browser checks, so the updated document claims nothing unproven. Writing it now.

-- 1019 12-25 20:44 The documents are updated, and the one stale-phrase match is a deliberate historical note. Now running the final checks before committing.

-- 1029 12-25 20:45 Phase 11 is committed locally. Nothing was pushed, and I haven't started Phase 12.

## Commit

- **Hash:** `728be57` (`728be57c54d0d780b1fe03b194f0e34b85f8f4a3`)
- **Message:** `feat: integrate company intelligence experience`, with the same co-author line as the earlier commits
- **Branch:** `main`
- **Working tree:** clean, with no uncommitted or untracked files

## Documentation corrections

- [ACCEPTANCE_CRITERIA.md](../../docs/ACCEPTANCE_CRITERIA.md): "nothing is built" is gone, and a new table gives the state of each criterion. The criteria themselves are unchanged.
- [UX_ARCHITECTURE.md](../../docs/UX_ARCHITECTURE.md) and [DATA_DICTIONARY.md](../../docs/DATA_DICTIONARY.md): removed wording that presented built work as still awaiting review.
- [PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md): Phase 11 is marked approved.

## Files included

39 files: 37 modified and 2 added.

| Are

===== minus sign trail
-- 15 2088 Claude 12-26 17:32 I'll measure every minus sign in all three engines, to find each place where a line can break after one.
-- 15 2127 Claude 12-26 17:45 **Phase 13: Quality Assurance, Usability and Regression Testing** **Completed:** - **User journeys:** I tested every journey on desktop and phone sizes, including Back/Forward, direct links, and links opened in new tabs or windows. - **Layout:** I tested 320 to 1920px, landscape, zoom equivalents and 200% browser text. - **Data:** every figure shown, and the height of every bar, was compared with values worked out separately from the raw file. I also tested nine altered versions of the data: empty, missing accounts, hostile text, very long IDs and similar. - **Other tools:** this phase had the

synced skill names: ['built-in-browser', 'chrome-browser', 'computer-use', 'deep-research', 'docs', 'docx', 'google-workspace', 'import-memory', 'morning', 'pdf', 'pptx', 'skill-creator', 'xlsx'] False

synced skill names: ['artifact-emulator', 'built-in-browser', 'chrome-browser', 'computer-use', 'deep-research', 'docs', 'docx', 'google-workspace', 'import-memory', 'morning', 'pdf', 'pptx', 'skill-creator', 'xlsx'] False
src/lib/format.ts:8:  const sign = rupees < 0 ? '−' : ''
src/lib/format.ts:9:  if (size >= 1e7) return `${sign}₹${number.format(size / 1e7)}\u00a0crore`
src/lib/format.ts:10:  if (size >= 1e5) return `${sign}₹${number.format(size / 1e5)}\u00a0lakh`
src/lib/format.ts:11:  return `${sign}₹${number.format(size)}`
src/lib/format.ts:21:/** 0.091 -> "9.1%", with a true minus sign. */
src/components/ui/KeepYears.tsx:2:   parting from its minus sign, which would make a loss read as a profit. */
15:    <div className={cx('min-w-0 py-4 md:py-0', className)}>
17:        <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
30:/* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
51:      <div className="container-story pt-8 md:pt-16">
60:            <p className="t-display mt-8 max-w-3xl md:mt-10">
73:        <div className="mt-4 flex items-start gap-2 md:hidden">
74:          <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
84:      <div className="container-story py-8 md:py-12">
86:        <dl className="grid divide-y divide-line border-t border-line pt-2 md:grid-cols-3 md:gap-8 md:divide-y-0 md:pt-6">
90:          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord} className="max-md:border-b-0">
```

---

### 2939. Tool result

*2026-12-26 22:13:40 IST · saved record 8057*

Tool: **Bash** · call `[TOOL CALL 0892]`

<!-- copy line=8057 part=0.0 field="result" bytes=5363 fenced=1 -->
```text
74/74 checks passed
      Tests  158 passed (158)
   Start at  22:13:09
   Duration  4.26s (tests 65%, import 22%, transform 10%, worker 3%)

    Isolate  12 workers spawned · ~602ms startup each (spawn + environment, per file)
             at least ~430ms faster with isolate: false — reuses workers across files instead of one per file

typecheck exit 0
lint exit 0
0
ba2e47f2f4185975
title Tarangini Packaging Private Limited: company story
["H1 Tarangini Packaging Private Limited #main","H2 At a glance #main","H2 Revenue and profit #money-title","H3 Before reading the charts #money","H3 2024-25 #money","H3 Change from the year before #changes-title","H2 The story, year by year #events-title","H3 Starting out #chapter-2016-17-title","H3 Growth, then a loss #chapter-2018-19-title","H3 A missing year, then higher figures #chapter-2020-21-title","H2 Check before relying on this #checks-title","H3 Needs verification #checks","H3 Missing information #checks","H3 Confirmed in the records #checks","H2 All filings #filings-title","H2 How we read these filings #method-title","H2 Summing up #summing-up-title","H3 What the filings show #summing-up","H3 Our reading #summing-up","H3 Before relying on the trend, check #summing-up"]
ids ["root","main","money","money-title","flag-hatch","flag-hatch","changes-title","events","events-title","chapter-2016-17","chapter-2016-17-title","events-2016-17","event-start-0","event-results-2016-17","event-shareholders-2","events-2017-18","event-results-2017-18","chapter-2018-19","chapter-2018-19-title","events-2018-19","event-shares-5","event-results-2018-19","events-2019-20","event-loan-14","event-loan-8","event-results-2019-20","chapter-2020-21","chapter-2020-21-title","events-2020-21","event-directors-10","event-gap-2020-21","events-2021-22","event-results-2021-22","event-revision-2021-22","events-2022-23","event-results-2022-23","event-shareholders-16","events-2023-24","event-results-2023-24","events-2024-25","event-results-2024-25","checks","checks-title","record-map-title","finding-loan-order-14-8","finding-scale-outlier-17","finding-partial-first-year-1","finding-missing-year-2020-21","finding-missing-annual-return-all","finding-not-stated","finding-date-format-6","finding-mixed-units-1-3-6-7-9-12-13-15-17-18","finding-repeated-filing-6-7","finding-revised-accounts-12-13","filings","filings-title","row-18","record-18","row-17","record-17","row-16","record-16","row-15","record-15","row-13","record-13","row-12","record-12","row-9","record-9","row-11","record-11","row-10","record-10","row-8","record-8","row-7","record-7","row-6","record-6","row-14","record-14","row-5","record-5","row-4","record-4","row-3","record-3","row-2","record-2"]
in-page links ["Skip to content -> #main","Show in all filings: S1266 -> #filing-S1266","See what needs verification -> #checks","Show in all filings: S1204 -> #filing-S1204","See year by year -> #money","Show in all filings: S1129 -> #filing-S1129","Show in all filings: S1171 -> #filing-S1171","Show in all filings: S1166 -> #filing-S1166","Show in all filings: S1239 -> #filing-S1239","1 event this year : 2024-25 -> #events-2024-25","Filing S1014 -> #filing-S1014","Filing S1042 -> #filing-S1042","Filing S1081 -> #filing-S1081","Filing S1129 -> #filing-S1129","Filing S1171 -> #filing-S1171","Filing S1204 -> #filing-S1204","Filing S1239 -> #filing-S1239","Filing S1266 -> #filing-S1266"," -> #filing-S1014"," -> #filing-S1042"," -> #filing-S1081"," -> #filing-S1129"," -> #filing-S1171"," -> #filing-S1204"," -> #filing-S1239"," -> #filing-S1266","Show in all filings: S1014 -> #filing-S1014","Starting out -> #chapter-2016-17","Growth, then a loss -> #chapter-2018-19","A missing year, then higher figures -> #chapter-2020-21","Show in all filings: S1042 -> #filing-S1042"," -> #filing-S1001"," -> #filing-S1015"," -> #filing-S1043"," -> #filing-S1077"," -> #filing-S1190"," -> #filing-S1102"," -> #filing-S1130"," -> #filing-S1131"," -> #filing-S1166"," -> #filing-S1205","Accounts 2016-17: Filed, filing S1014 -> #filing-S1014","Accounts 2017-18: Filed, filing S1042 -> #filing-S1042","Accounts 2018-19: Filed, filing S1081 -> #filing-S1081","Accounts 2019-20: Filed, filing S1129 -> #filing-S1129","Accounts 2021-22: Revised, filing S1171 -> #filing-S1171","Accounts 2022-23: Filed, filing S1204 -> #filing-S1204","Accounts 2023-24: Needs verification, filing S1239 -> #filing-S1239","Accounts 2024-25: Filed, filing S1266 -> #filing-S1266","Annual return 2016-17: Filed, filing S1015 -> #filing-S1015","Annual return 2017-18: Filed, filing S1043 -> #filing-S1043","Annual return 2022-23: Filed, filing S1205 -> #filing-S1205"," -> #money","Show in all filings: S1081 -> #filing-S1081","See the detail of what needs verification -> #checks"]
320x568 { sentenceEnds: 525, linkEnds: 546, screen: 568 }
360x640 { sentenceEnds: 525, linkEnds: 546, screen: 640 }
375x667 { sentenceEnds: 499, linkEnds: 520, screen: 667 }
390x844 { sentenceEnds: 434, linkEnds: 455, screen: 844 }
after tapping: url https://filesure-company-story-silk.vercel.app/#checks | scroll 7309
12-phase-11-application-integration.md page bytes 322658 rendered text false too big note true
04-phase-05-ux-architecture.md page bytes 374226 rendered text true too big note true
15-phase-13-quality-assurance-continued.md page bytes 405781 rendered text false too big note true
```

---

### 2940. Claude

*2026-12-26 22:13:48 IST · saved record 8063 · model claude-opus-5-6*

<!-- noreasoning line=8063 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2941. Claude

*2026-12-26 22:13:52 IST · saved record 8064 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0893]`

`command`:

<!-- copy line=8064 part=0 field="input:command" bytes=753 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; f=ai-chats/claude-code-main/12-phase-11-application-integration.md; grep -nE '^### (816|817|952)\. |On a 390px phone, the missing-data|A correction to my last report|Fix the 390px mobile opening|^\| 390×844' $f; g=ai-chats/claude-code-main/15-phase-13-quality-assurance-continued.md; grep -nE '^### 2127\. |could read as a ₹22.6 lakh profit' $g | head -3; head -3 src/components/ui/KeepYears.tsx; grep -nE 'treated as zero|nothing is|never' docs/CALCULATION_RULES.md | head -5; ls src/services/*; sed -n 100,112p docs/RESPONSIVE_AND_ACCESSIBILITY.md; grep -nE '[A-Z]:\\|Users|@' PROJECT_PROGRESS.md docs/CALCULATION_RULES.md docs/RESPONSIVE_AND_ACCESSIBILITY.md docs/PERFORMANCE_REPORT.md | head -4; git log -3 --format='%h %s'
```

<!-- copy line=8064 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "description": "Get exact line numbers to open on camera and check those files are safe to show"
}
```

---

### 2942. Tool result

*2026-12-26 22:13:52 IST · saved record 8065*

Tool: **Bash** · call `[TOOL CALL 0893]`

<!-- copy line=8065 part=0.0 field="result" bytes=3056 fenced=1 -->
```text
7491:### 816. Claude
7561:- On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen.
7580:### 817. User
7591:1. **Fix the 390px mobile opening**
10402:1. **Fix the 390px mobile opening** - Ensure the complete missing-data sentence is visible and not clipped. - Check the first screen at 320px, 360px, 375px and 390px. - Preserve the approved visual hierarchy and spacing.
11516:### 952. Claude
11523:**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px.
11532:| 390×844 | 853px | 450px |
11027:### 2127. Claude
11045:| **Most serious:** in the figures table, at every phone width, the 2019-20 loss was split from its minus sign, so it could read as a ₹22.6 lakh profit | Sign and amount stay together |
/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen, and an amount from
   parting from its minus sign, which would make a loss read as a profit. */
export function KeepYears({ text }: { text: string }) {
75:The factor of 10 is a judgement. It catches unit-sized errors (lakh and crore differ by 100) without flagging fast growth (the largest real jump here is 5.2 times). It would not catch a smaller error, and it could flag a real collapse; that is why the figure is shown as filed and never corrected.
78:- Loan: a repayment dated before every registration with the same lender and amount is reported. No loan ID exists to pair them properly. A missing lender or amount never counts as a match, and the order is not judged if any date involved cannot be read.
91:`npm test`. Real-file results are compared with [expected.py](../tests/unit/fixtures/expected.py), a separate Decimal calculation. Rules the real file does not exercise use small invented filings in [builders.ts](../tests/unit/builders.ts), which never reach the page.
src/services/anomalies:
events.ts
scale.ts

src/services/financial:
duplicates.ts
metrics.ts
statements.ts
summary.ts
years.ts

src/services/narrative:
chapters.ts
charts.ts
events.ts
findings.ts
story.ts
trace.ts
types.ts
words.ts
years.ts

src/services/normalization:
dates.ts
money.ts
normalize.ts

src/services/validation:
validate.ts

| Check | Command | Result |
|---|---|---|
| Responsive | `node scripts/qa/check-responsive.mjs` | 105 of 105 |
| Accessibility | `node scripts/qa/check-accessibility.mjs` | 52 of 52; axe (WCAG 2.2 A and AA, and best practice) reported no violations at 320, 390, 768 and 1280px |
| Journeys | `node scripts/qa/check-journeys.mjs` | 151 of 151 |
| Page | `node scripts/qa/check-story.mjs` | 77 of 77 |
| Figures | `node scripts/qa/check-figures.mjs` | 73 of 73 |
| Preview page (development server) | `node scripts/qa/check-preview.mjs` | 37 of 37 |
| Unit | `npm test` | 158 of 158 |

All but the last two need `npm run build` then `npm run preview`.

c1e96a2 docs: add privacy-sanitized AI conversation exports
ce37f6b chore: finalize project for submission
1bdf827 feat: improve responsive design and accessibility
```

---

### 2943. Claude

*2026-12-26 22:14:04 IST · saved record 8073 · model claude-opus-5-6*

<!-- noreasoning line=8073 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2944. Claude

*2026-12-26 22:14:18 IST · saved record 8074 · model claude-opus-5-6*

<!-- copy line=8074 part=0 field="text" bytes=6713 fenced=0 -->
**I couldn't find a Brag skill, so this outline doesn't use one.** It isn't in my available skills, your Claude skill and plugin folders, or a wider search of your user folder. If you have it on claude.ai or as a download, paste its text or tell me where it is, and I'll rework this to follow it.

Everything below comes from the project and the saved conversations. I changed nothing.

## 1. Outline (about 4:40)

| Time | Section | On screen |
|---|---|---|
| 0:00–0:20 | Introduction | Top of the live site |
| 0:20–1:50 | Website demo | Live site, desktop then phone size |
| 1:50–2:50 | Decisions | Live site, then one code file |
| 2:50–3:50 | How I used AI | Two conversation excerpts |
| 3:50–4:40 | Testing and close | Terminal, two reports, live site |

## 2. What to open, in order

**Live site** (https://filesure-company-story-silk.vercel.app/)
1. The opening: "In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue."
2. **Revenue and profit:** choose 2019-20 (a loss), then 2023-24 (marked "?").
3. **The story, year by year:** open one entry.
4. **Check before relying on this:** open "2023-24 figures look far too small".
5. In that finding, open source S1239, then choose "Show in all filings".
6. Phone view: press F12, then Ctrl+Shift+M, and set 390 × 844. Reload and tap "See what needs verification".

**GitHub:** the repository's front page and `ai-chats/INDEX.md`. Don't scroll through the README yet (see section 7).

## 3. Files and commands
Open these in VS Code beforehand. GitHub may not display the large chat files in full.

| Show | Where |
|---|---|
| Your review request | `ai-chats/claude-code-main/12-phase-11-application-integration.md`, line 7591 |
| Claude's correction | Same file, line 11523 |
| Data steps | The `src/services` folder |
| Browser check results | `docs/RESPONSIVE_AND_ACCESSIBILITY.md`, line 102 |
| Performance | `docs/PERFORMANCE_REPORT.md`, "Repeat run" table |

```
npm test
python scripts/audit/verify.py
```
I ran both just now: **158 of 158** tests and **74 of 74** data checks passed. The tests took about 4 seconds.

## 4. Speaking points
These are prompts, not lines to read. Change any reason that isn't really yours.

**Introduction**
- Your name, and that this is a take-home project with a made-up company
- Filings are hard to read if you're not an accountant
- The page answers: how is this company doing, and can I trust the numbers?

**Website demo**
- The answer comes first, in one sentence
- 2019-20 was a loss; 2020-21 has no accounts, so it stays empty, not zero
- 2023-24 shows ₹8.91 lakh between ₹6.38 crore and ₹11.25 crore, so it's flagged, not fixed
- Any figure can be followed back to its filing
- On a phone size, the warning still appears on the first screen

**Decisions**
- It reads like an article, not a dashboard, because the reader may not know finance
- One typeface family, narrow text and wider charts; purple means you can click it
- Filings come in rupees, lakhs and crores: converted for comparison, with the original shown
- S1081 is listed twice: counted once, both rows kept. S1171 replaces S1166, and both stay visible
- No growth figure where a year is missing or doubtful

**How I used AI**
- Claude Code wrote the code and documents; you set the rules and approved each phase
- Rules came first: never invent figures, never treat missing as zero
- Work stopped after each phase for your review
- Then the mistake below

**Testing and close**
- Unit tests, plus a separate Python check of the data
- Browser checks: 105 responsive and 52 accessibility checks passed
- Performance: desktop 99–100; mobile 80–96 depending on the computer, against a target of 90
- **Not done:** a real phone, or a real screen reader
- What you're proudest of, and what's next

For the ending, choose what's true for you. *Proud of:* doubtful data is shown honestly, or every figure has a source. *Next:* test on a real phone and with a screen reader, or watch a business owner use it.

## 5. The genuine AI mistake
**Claude said a problem affected one phone size. It affected all four sizes checked.**

| When (25 Dec) | What happened |
|---|---|
| 18:11, message 816 | Claude called Phase 11 ready. It listed as a limitation that the missing-data sentence was cut off "on a 390px phone" |
| 19:18, message 817 | You wrote "do not commit yet" and asked for checks at 320, 360, 375 and 390px |
| 19:40, message 952 | Claude: "**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px" |

- **Fix:** on phones, the sentence moved directly under the headline figures. At 390px it ended at 853px down the page before and 450px after, on an 844px screen.
- **Today:** I measured the live site, and it fits at all four sizes.
- **Say it accurately:** Claude disclosed the 390px problem itself. You refused to accept it as a limitation, and your wider check showed the report was wrong.

**Backup example:** on phones, the 2019-20 loss could split from its minus sign and look like a ₹22.6 lakh profit. Claude found this during the Phase 13 testing you asked for, so don't say you spotted it (`15-phase-13-quality-assurance-continued.md`, line 11045).

## 6. Recording checklist
**Screen**
- [ ] Use a guest browser window: no bookmarks, profile picture or signed-in accounts
- [ ] Share one window, not the whole desktop; turn on Do Not Disturb
- [ ] Hide the Claude panel and close other VS Code tabs
- [ ] Never open the private originals or backup folders, email, or the Vercel or GitHub settings pages
- [ ] Skip `docs/REFERENCE_ANALYSIS.md`, which describes FileSure's sample report

**Camera, sound and quality**
- [ ] Camera at eye level, light in front of you
- [ ] Quiet room, headset or close microphone, 20-second sound test
- [ ] Record at 1080p; browser zoom 110–125%, larger editor text
- [ ] Practise twice from the points only, with a timer
- [ ] Watch it back once for private details, then test the video link in a guest window

## 7. Before you record
- **ChatGPT:** I have no ChatGPT conversations, so nothing here relies on them. Mention ChatGPT only if you can show the real chat.
- **README:** it still says the site "has not been deployed yet" and that AI transcripts "are not part of this repository". Both are now wrong, and a reviewer will notice. I recommend correcting them before you submit.
- **Brief:** I still haven't seen it, so please check its video length and format rules.

Do you approve this outline and the phone-screen example as your AI mistake? Separately, may I correct the outdated README and project documents locally, and show you the changes before anything is committed?

---

### 2945. User

*2026-12-26 22:15:04 IST · saved record 8077*

<!-- copy line=8077 part=0 field="text" bytes=1698 fenced=1 -->
```text


<pasted_content id="99dc">
I approve the approximately 5-minute video outline and the phone-screen example as the genuine AI mistake.

A few instructions:

### Video
1. Keep the five-minute structure.
2. Use the phone-screen example exactly as supported by the original conversation.
3. Explain that Claude initially underreported the scope of the issue, and that I requested wider testing across four phone widths.
4. Show the actual correction and its impact.
5. Keep the speaking points natural and conversational. Do not create a word-for-word script.
6. Do not exaggerate my contribution or claim that I personally discovered something Claude identified.
7. Clearly distinguish completed automated tests from physical-device and screen-reader testing that were not performed.

### Documentation cleanup
I also approve correcting the outdated README and project documentation locally.

Please:
- Identify every outdated statement about deployment, GitHub publication, AI transcripts and verification.
- Update only statements that are demonstrably incorrect.
- Preserve the original project history and technical facts.
- Do not change application source code, styling or functionality.
- Do not modify the published AI conversation exports.
- Do not make unsupported claims about assignment compliance.
- Do not expose private personal information.

### Before finishing
Show me:
1. Every file changed.
2. A before-and-after summary of each important correction.
3. The complete Git diff.
4. Any remaining outdated or uncertain statements.
5. Confirmation that no commit, push or deployment occurred.

Do not commit or push anything. Stop and wait for my review.
</pasted_content id="99dc">

```

---

### 2946. Claude

*2026-12-26 22:15:05 IST · saved record 8081 · model claude-opus-5-6*

<!-- noreasoning line=8081 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2947. Claude

*2026-12-26 22:15:06 IST · saved record 8082 · model claude-opus-5-6*

<!-- copy line=8082 part=0 field="text" bytes=106 fenced=0 -->
I'll start with a full sweep for outdated statements, so I'm not relying on the partial list from earlier.

---

### 2948. Claude

*2026-12-26 22:15:08 IST · saved record 8083 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0894]`

`command`:

<!-- copy line=8083 part=0 field="input:command" bytes=496 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; git status --short | wc -l; grep -nEi 'deploy|hosted|hosting|vercel|live (site|link|url)|github|remote|push(ed)?\b|public(ly)? repos|transcript|ai chat|ai-chats|conversation|not (yet )?(run|done|tested|verified|been|available|started|committed)|outstanding|pending|brief|unread|lighthouse|readme' README.md PROJECT_PROGRESS.md docs/*.md | grep -vE '^docs/(DEPLOYMENT|FINAL_QA_CHECKLIST|SECURITY_AND_PRIVACY_AUDIT|ASSIGNMENT_COMPLIANCE|PERFORMANCE_REPORT)\.md' | cut -c1-420
```

<!-- copy line=8083 part=0 field="input-rest" bytes=102 fenced=1 -->
```json
{
 "description": "Find every statement about deployment, publication, transcripts and verification"
}
```

---

### 2949. Claude

*2026-12-26 22:15:09 IST · saved record 8084 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0895]`

`command`:

<!-- copy line=8084 part=0 field="input:command" bytes=166 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; for f in ASSIGNMENT_COMPLIANCE DEPLOYMENT FINAL_QA_CHECKLIST SECURITY_AND_PRIVACY_AUDIT; do echo "################ $f"; cat -n docs/$f.md; done
```

<!-- copy line=8084 part=0 field="input-rest" bytes=59 fenced=1 -->
```json
{
 "description": "Read the four documents most affected"
}
```

---

### 2950. Claude

*2026-12-26 22:15:11 IST · saved record 8085 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0896]`

`command`:

<!-- copy line=8085 part=0 field="input:command" bytes=202 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; cat -n PROJECT_PROGRESS.md | sed -n '1,110p'; echo ...; cat -n PROJECT_PROGRESS.md | sed -n '215,300p'; echo "#### PERF tail"; cat -n docs/PERFORMANCE_REPORT.md | sed -n '66,140p'
```

<!-- copy line=8085 part=0 field="input-rest" bytes=82 fenced=1 -->
```json
{
 "description": "Read the progress log and the rest of the performance report"
}
```

---

### 2951. Tool result

*2026-12-26 22:15:11 IST · saved record 8093*

Tool: **Bash** · call `[TOOL CALL 0894]`

<!-- copy line=8093 part=0.0 field="result" bytes=15607 fenced=1 -->
```text
0
README.md:88:## Deployment
README.md:90:The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
README.md:94:- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIANCE.md).
README.md:95:- Tested in Microsoft Edge, with Firefox and WebKit checks run by hand. Not tested on a real phone, with a screen reader, or in Safari.
README.md:96:- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
README.md:103:The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually r
README.md:114:- [docs/SECURITY_AND_PRIVACY_AUDIT.md](docs/SECURITY_AND_PRIVACY_AUDIT.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
PROJECT_PROGRESS.md:8:- Brief: https://careers.filesure.in/project
PROJECT_PROGRESS.md:11:Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.
PROJECT_PROGRESS.md:36:- A test or deployment is recorded only if it happened.
PROJECT_PROGRESS.md:42:| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
PROJECT_PROGRESS.md:52:| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
PROJECT_PROGRESS.md:55:| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
PROJECT_PROGRESS.md:57:| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
PROJECT_PROGRESS.md:58:| 15 | Titles not yet provided | Not started; Phase 15 on hold |
PROJECT_PROGRESS.md:63:- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
PROJECT_PROGRESS.md:64:- Missing for submission: brief review, deployment, device and screen reader testing
PROJECT_PROGRESS.md:68:Preparation for deployment. Nothing is deployed, pushed or made public.
PROJECT_PROGRESS.md:72:- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
PROJECT_PROGRESS.md:75:- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
PROJECT_PROGRESS.md:77:- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
PROJECT_PROGRESS.md:101:First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md
PROJECT_PROGRESS.md:110:- Not done: screen reader, real devices, Firefox, Safari, Lighthouse
PROJECT_PROGRESS.md:146:- Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
PROJECT_PROGRESS.md:149:- Git repository on branch main; first commit made (local only, no remote)
PROJECT_PROGRESS.md:235:- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
PROJECT_PROGRESS.md:237:- Not deployed.
PROJECT_PROGRESS.md:238:- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
PROJECT_PROGRESS.md:241:- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections 8 and 9).
PROJECT_PROGRESS.md:245:Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105, story 77, figures 73, accessibility 52, preview 37 (development server); all passed. Fire
PROJECT_PROGRESS.md:247:Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: responsive 105, journeys 151, story 77, accessibility 52, figures 73, preview 37 (development s
PROJECT_PROGRESS.md:249:Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (
PROJECT_PROGRESS.md:251:Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below). Real phone check: Not yet done. Windows Narrator check: Not yet done.
PROJECT_PROGRESS.md:253:Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Browser checks passed in Edge: responsive 85, accessibility 45, journeys 132, story 77 (production build), preview 37 (development server). No screen reader, real device, Firefox, Safari 
PROJECT_PROGRESS.md:257:Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build), preview 37 (on the development server). One coverage run failed on a 5 second timeout be
PROJECT_PROGRESS.md:259:Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen si
PROJECT_PROGRESS.md:261:Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed a
PROJECT_PROGRESS.md:267:Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
PROJECT_PROGRESS.md:273:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one dupl
PROJECT_PROGRESS.md:275:Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, pr
PROJECT_PROGRESS.md:279:Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not 
docs/ACCEPTANCE_CRITERIA.md:3:Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
docs/ACCEPTANCE_CRITERIA.md:43:| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
docs/ACCEPTANCE_CRITERIA.md:44:| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
docs/ACCEPTANCE_CRITERIA.md:54:| R3 | README explains data rules, assumptions, known limits and how to run it |
docs/ACCEPTANCE_CRITERIA.md:63:| C1 | Not tested | Nobody has done the timed read |
docs/ACCEPTANCE_CRITERIA.md:73:| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the lower range is accepted for the submission |
docs/ACCEPTANCE_CRITERIA.md:74:| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
docs/ACCEPTANCE_CRITERIA.md:78:| R2 | Not met | Not deployed. Vercel configuration is ready |
docs/ACCEPTANCE_CRITERIA.md:79:| R3 | Met | `README.md`, written in Phase 14 |
docs/CALCULATION_RULES.md:20:- An unknown form is kept and reported. An unreadable file yields an empty result with `invalid-dataset`.
docs/CALCULATION_RULES.md:40:3. If the leading versions cannot be ordered (same or unreadable date) and differ, **none** is chosen and the year is `unresolved`.
docs/DATA_FLOW.md:75:- Filings with an unreadable date are left out of the timeline and reported as a finding.
docs/DATA_ISSUES.md:15:| DQ-08 | Annual returns for only 2016-17, 2017-18, 2022-23 | S1015, S1043, S1205 | Gap | Low | Absent from this dataset, which may be a selection | Show shareholders only for those years | Brief mention |
docs/DATA_ISSUES.md:36:- **Do not say:** revenue collapsed in 2023-24; the company has an outstanding or a repaid loan; a filing was late or missed; Farah Khan replaced Arvind Rao; the new shares created the new shareholders.
docs/DATA_QUALITY.md:49:| Unreadable or impossible date | Shown as written; left out of the timeline | Confirmed |
docs/DESIGN_SYSTEM.md:51:Geist (text) and Geist Mono (filing IDs, raw fields), self-hosted through Fontsource.
docs/INTERACTION_SPECIFICATION.md:15:| Selected year | latest with accounts (2024-25) | `?year=2023-24` (replace, not push) |
docs/PRODUCT_REQUIREMENTS.md:3:Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.
docs/PRODUCT_REQUIREMENTS.md:27:| Submission format, required features, judging criteria | **Unknown: in the brief** |
docs/PRODUCT_REQUIREMENTS.md:66:- Do not state that a loan is outstanding or closed, or that a filing was late or missed.
docs/PRODUCT_REQUIREMENTS.md:100:4. Test, audit, deploy to a static host.
docs/PRODUCT_REQUIREMENTS.md:104:1. What does the brief require? (Please paste or save it.)
docs/PRODUCT_REQUIREMENTS.md:107:4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
docs/REFERENCE_ANALYSIS.md:9:| careers.filesure.in/project (brief) | HTTP 401, "Open your link again. Use the link in your email" | **Brief not read** |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:132:| Three copies at once, other browsers running | 113 rounds: 28 clicks took 1.0 to 3.9s | Not run |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:142:### Lighthouse 13.9.1 (Phase 13 build)
docs/RESPONSIVE_AND_ACCESSIBILITY.md:157:Mobile performance misses the target of 90. Lighthouse reports these failing or weak audits on mobile:
docs/RESPONSIVE_AND_ACCESSIBILITY.md:164:A diagnostic only, not a score for the product: with the chart file blocked, mobile performance was 91 to 92 in three runs. The page then shows its figures table instead of charts, so it is not a valid measure of the real page. It shows the chart code is the main cost. Moving it off the start-up path would change when the charts appear, so it is not done here; it is for your d
docs/RESPONSIVE_AND_ACCESSIBILITY.md:175:Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:
docs/RESPONSIVE_AND_ACCESSIBILITY.md:179:| Real phone | Not yet done |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:180:| Windows Narrator | Not yet done |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:182:## 9. Not tested, and known limits
docs/RESPONSIVE_AND_ACCESSIBILITY.md:186:- Lighthouse ran on the development machine with a simulated phone, not a real one.
docs/TECHNICAL_ARCHITECTURE.md:17:| Icons, fonts | lucide-react; Geist and Geist Mono, self-hosted through Fontsource |
docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
docs/TECHNICAL_ARCHITECTURE.md:112:## 10. Build, deployment, configuration
docs/TECHNICAL_ARCHITECTURE.md:118:- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
docs/TECHNICAL_ARCHITECTURE.md:131:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target of 90. Phase 14: charts load as their area nears the screen, which roughly halved script evaluation on a phone; mobile performance was 80 to 85 in one set of ru
docs/TECHNICAL_ARCHITECTURE.md:145:Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.
docs/TECHNICAL_ARCHITECTURE.md:152:- A deployment.
docs/UX_ARCHITECTURE.md:189:4. The brief may require sections not listed here.
```

---

### 2952. Tool result

*2026-12-26 22:15:11 IST · saved record 8100*

Tool: **Bash** · call `[TOOL CALL 0895]`

<!-- copy line=8100 part=0.0 field="result" bytes=22467 fenced=1 -->
```text
################ ASSIGNMENT_COMPLIANCE
     1	# Assignment compliance
     2	
     3	Checked 25 December 2026 against the first commit.
     4	
     5	Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.
     6	
     7	## The brief has not been reviewed
     8	
     9	https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attempt was made to get around it.
    10	
    11	So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the public [job posting](https://careers.filesure.in/jobs/ai-builder-internship) and this project's own requirements ([PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md), [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)).
    12	
    13	## 1. Stated in the public job posting
    14	
    15	| Requirement | State |
    16	|---|---|
    17	| Build a project; any AI tools allowed | Built |
    18	| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
    19	| Apply by 10 January 2027 | Outstanding until submitted |
    20	| Ten short questions and applicant details (about 30 minutes) | Applicant to confirm |
    21	| 30-minute video call if the project is liked | Later |
    22	| Eligibility: engineering student or recent graduate, in India, full time for at least 3 months | Applicant to confirm |
    23	
    24	The posting's daily work mentions checking work "on desktop and phone" and clear written English. Both are relevant to how the project may be judged, though not stated as project requirements.
    25	
    26	## 2. Project requirements (our own, not the brief's)
    27	
    28	| ID | Requirement | State |
    29	|---|---|---|
    30	| M1 | Plain-language headline summary | Done. The data does not say what the company does, so the page does not either |
    31	| M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
    32	| M3 | Dated timeline of events | Done |
    33	| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
    34	| M5 | Figures traceable to filing, with original value and unit | Done |
    35	| M6 | Revised accounts used, original visible | Done |
    36	| M7 | Duplicate counted once, both viewable | Done |
    37	| M8 | Suspicious values shown as filed and flagged | Done |
    38	| M9 | No unexplained growth across gaps or flagged years | Done |
    39	| M10 | All 19 records viewable | Done |
    40	| M11 | Looks like FileSure | Partly. Uses tokens from the careers site; the main site was not seen |
    41	| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
    42	| M13 | States fictional data and unofficial project | Done |
    43	
    44	Optional: year and filing links (O1) done; print view (O4) partly built and untested; unit toggle, what-if view and data download (O2, O3, O5) not built.
    45	
    46	## 3. Acceptance criteria
    47	
    48	| Criteria | State |
    49	|---|---|
    50	| D1 to D10, data accuracy | Covered by unit tests (130 passing) |
    51	| T1 to T3, traceability | Built; checked in the browser, not audited item by item |
    52	| C1, understood in 60 seconds | **Not tested with a person** |
    53	| C2, summary on the first screen | Passes browser checks |
    54	| U1 to U4, U7, U8, layout, keyboard, contrast, console | Browser checks and tests pass at 360 to 1920px in Edge (1440px not among the widths) |
    55	| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
    56	| R1, checks pass and are recorded | Done |
    57	| R2, public address | **Missing: not deployed** |
    58	| R3, README | **Missing** |
    59	| R4, fictional and unofficial notice | Done |
    60	
    61	## 4. Outstanding before submission
    62	
    63	1. Read the brief and redo this comparison.
    64	2. Confirm the 72-hour deadline.
    65	3. Deploy to a public address and check it in a private window.
    66	4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
    67	5. Submit in whatever form the brief asks, and answer the application questions.
    68	6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
    69	7. Have one person try the 60-second test.
    70	
    71	## 5. Documents that were out of date
    72	
    73	A review found these differences between the documents and the build:
    74	
    75	- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
    76	- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
    77	- `DATA_DICTIONARY.md` proposes field names that differ from the code.
    78	- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
################ DEPLOYMENT
     1	# Deployment
     2	
     3	Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author's approval.
     4	
     5	## What is deployed
     6	
     7	A static build. There is no server code, database, login or environment variable.
     8	
     9	| Item | Value |
    10	|---|---|
    11	| Install command | `npm ci` (installs exactly what `package-lock.json` lists) |
    12	| Build command | `npm run build` (type check, then `vite build`) |
    13	| Output directory | `dist/` |
    14	| Framework preset | Vite (static) |
    15	| Node version | 24, pinned by `engines` in `package.json`. This overrides Vercel's project setting, whose default for new projects is newer than the version tested here |
    16	| Root path | `/`. Asset paths assume the site is served from the domain root |
    17	| Routing | No client-side routes. State is in the query string (`?year=`) and the hash (`#filing-…`), so no rewrite rules are needed |
    18	| 404 page | The host's default. No rewrite sends unknown addresses to the page |
    19	| Environment variables | None. The source does not read `import.meta.env` or `process.env` |
    20	| Source data | Bundled into the JavaScript at build time from `data/raw/filings.json` |
    21	
    22	The development preview (`design-system.html`) is not part of the build. `vite.config.ts` builds only `index.html`. Check that `dist/` contains no `design-system` file after every build.
    23	
    24	## Steps (when approved)
    25	
    26	1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.
    27	2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
    28	3. Confirm `dist/` contains `index.html`, `robots.txt`, `favicon.png`, `filesure-logo.png` and `assets/`, with no `design-system` file and no source maps.
    29	4. Deploy by one of the two routes below.
    30	5. Open the public address in a private window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
    31	6. Record the address, the commit deployed and the results in `PROJECT_PROGRESS.md`.
    32	
    33	### Route A: from a Git repository
    34	
    35	1. Push the repository to GitHub, public or private.
    36	2. In Vercel choose **Add New, Project**, then import the repository. Leave the root directory as it is.
    37	3. Check that the settings shown match the table above; they come from `vercel.json`. Add no environment variables.
    38	4. Deploy. Later pushes to `main` deploy again, and other branches get preview addresses.
    39	
    40	### Route B: from this folder, without a Git host
    41	
    42	1. `npx vercel login`, then `npx vercel` for a preview deployment. This creates a `.vercel` folder, which Git ignores.
    43	2. Check the preview, then run `npx vercel --prod`.
    44	
    45	Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not (Project, Settings, Deployment Protection).
    46	
    47	## Headers
    48	
    49	`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:
    50	
    51	- `X-Content-Type-Options: nosniff`
    52	- `Referrer-Policy: strict-origin-when-cross-origin`
    53	- `X-Frame-Options: DENY`
    54	
    55	There is no Content-Security-Policy. The page uses inline style attributes, so a policy has to be tested against a real deployment first.
    56	
    57	## Indexing
    58	
    59	The page sends `<meta name="robots" content="noindex">` and `robots.txt` allows crawling. This means search engines may read the page but are asked not to list it. This is the approved setting for a submission shared by direct link. See [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md#seo-and-indexing).
    60	
    61	## Rollback
    62	
    63	Each deployment is a full static build. To roll back, promote the previous deployment on the host, or redeploy the previous commit. No data migration is involved.
################ FINAL_QA_CHECKLIST
     1	# Final QA checklist (deployed site)
     2	
     3	Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.
     4	
     5	Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
     6	
     7	Record: the URL, the commit hash, the date, the browser and version, and the result of each line.
     8	
     9	## 1. Access
    10	
    11	- [ ] The public address opens without authentication in a private window.
    12	- [ ] The address also opens from a second device or network (a phone on mobile data).
    13	- [ ] Page title in the browser tab reads "Tarangini Packaging Private Limited: company story".
    14	- [ ] The favicon appears in the tab.
    15	- [ ] An unknown path shows the host's error page, not a blank page. (Example: `/no-such-page`.)
    16	- [ ] Static files load: `/favicon.png`, `/filesure-logo.png`, `/robots.txt`.
    17	- [ ] `/design-system.html` returns the host's 404 page (the preview is not deployed).
    18	
    19	## 2. Headers and indexing
    20	
    21	- [ ] Response for `/` has `<meta name="robots" content="noindex">` in the HTML (view source).
    22	- [ ] `/robots.txt` returns `User-agent: *` and `Allow: /`, as plain text.
    23	- [ ] Recommended headers are present (see [DEPLOYMENT.md](DEPLOYMENT.md)): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` or `frame-ancestors`.
    24	- [ ] No `X-Robots-Tag` header blocks the page unexpectedly.
    25	
    26	## 3. Figures and charts
    27	
    28	Compare with the source file (`data/raw/filings.json`), not with memory.
    29	
    30	- [ ] Headline: "In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue." and "About ₹9 of every ₹100 was profit."
    31	- [ ] Year 2020-21 shows as missing: "No accounts for 2020-21", with an empty dashed slot on each chart, never a zero bar.
    32	- [ ] 2023-24 shows as needing verification: labelled "check" or "?", and revenue as filed (₹8.91 lakh).
    33	- [ ] 2021-22 shows as revised: labelled "R"; the first version (S1166) is still viewable.
    34	- [ ] Each chart's selected-year readout matches the year panel.
    35	- [ ] A loss (2016-17, 2019-20) is drawn hollow below zero and written "loss of".
    36	- [ ] Hovering or tapping a column shows the value, the exact rupees, the number as filed and the filing ID.
    37	- [ ] "View as table" lists 9 years with the same values as the charts.
    38	- [ ] Choosing each year in turn updates the panel, the readouts and the announced status.
    39	
    40	## 4. Data checks and sources
    41	
    42	- [ ] "Check before relying on this" lists findings in three groups: confirmed in the records, needs verification, missing information.
    43	- [ ] Every "Source filing" control opens the record it names, with its values as filed.
    44	- [ ] The repeated record S1081 (listed twice, for 2018-19) is shown as repeated, and both rows are viewable.
    45	- [ ] The replaced accounts (S1166, replaced by S1171) are viewable, with the note.
    46	- [ ] No value reads NaN, undefined, null, Infinity or "₹0" where a figure is missing.
    47	
    48	## 5. Timeline and filings
    49	
    50	- [ ] Timeline entries are in date order, with incorporation first.
    51	- [ ] Opening a timeline entry and "Open all" / "Close all" work.
    52	- [ ] All 19 records are listed on the filings page, newest first, and each opens to its record as filed.
    53	- [ ] The filing-type filter changes the count ("Showing N of 19 records").
    54	
    55	## 6. Navigation
    56	
    57	- [ ] Links within the page scroll to their targets and move focus there (for example "See what needs verification").
    58	- [ ] Browser Back and Forward return to the previous year and section.
    59	- [ ] A direct link to a filing (`#filing-S1171`) opens that record.
    60	- [ ] A link to an unknown filing (`#filing-S9999`) says there is no such filing and lists all records.
    61	- [ ] Ctrl-click and middle-click on an in-page link open a new tab and leave this tab unchanged (desktop only).
    62	- [ ] The "Skip to content" link appears on the first Tab press and moves focus to the main content.
    63	- [ ] Every external link (the dataset link in the footer and the notes) leads to the intended address.
    64	
    65	## 7. Layout
    66	
    67	Check at these widths, in portrait and landscape: 320, 390, 430, 768, 1024, 1280, 1920.
    68	
    69	- [ ] No sideways scroll of the page at any width.
    70	- [ ] The first screen on a phone shows the headline and the count of things to verify.
    71	- [ ] The year picker wraps to two rows on phones; the year panel sits below the charts on phones.
    72	- [ ] Text at 200% browser zoom does not overlap or spill.
    73	- [ ] Long filing IDs wrap rather than widen the page.
    74	
    75	## 8. Console and assets
    76	
    77	- [ ] Browser console shows no errors or warnings after load, after choosing a year, and after scrolling to the charts.
    78	- [ ] Network: no request to a host other than the deployment and `careers.filesure.in` (the dataset link is only a link, so it is not loaded).
    79	- [ ] The charts' code loads as the chart area comes into view on a phone (network panel).
    80	- [ ] No 404 responses for assets.
    81	
    82	## 9. Accessibility spot checks
    83	
    84	- [ ] Tab order reaches every control, with a visible focus outline.
    85	- [ ] Year buttons are reachable by the arrow keys as one group.
    86	- [ ] Choosing a year is announced (the status text changes).
    87	- [ ] Text and chart colours meet contrast (spot check with a contrast tool on the headline and the revenue bars).
    88	- [ ] With reduced motion on the operating system, nothing animates.
    89	
    90	Accessibility claims are limited by what has been tested: no screen reader or real device has been used. Do not record a screen reader result unless it was run.
    91	
    92	## 10. Privacy
    93	
    94	- [ ] No personal information appears on the page beyond the fictional names in the dataset.
    95	- [ ] No local file path, email address, or repository-internal note appears in the page source or in any JSON or script loaded.
    96	- [ ] The page states that the company and figures are fictional, and that it is not an official FileSure page (footer and method).
    97	
    98	## 11. Sign-off
    99	
   100	- Tester:
   101	- Browser and version:
   102	- Device and screen width:
   103	- Deployed commit:
   104	- Date:
   105	- Result: [ ] All lines pass  [ ] Failures listed below
   106	- Failures and notes:
################ SECURITY_AND_PRIVACY_AUDIT
     1	# Security and privacy audit
     2	
     3	Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.
     4	
     5	This is not a penetration test, and the pattern scans below are not exhaustive.
     6	
     7	## Scope and method
     8	
     9	1. **Every commit, every file version.** Searched for secret formats, personal identifiers, email addresses and local machine paths.
    10	2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
    11	3. **Runtime code.** The source was searched for network calls, storage, HTML injection, analytics and external hosts.
    12	4. **Build output.** `dist/` was searched for secrets, personal data, source maps and development-page content.
    13	5. **Dataset.** `data/raw/filings.json` was checked for personal data.
    14	
    15	## Results at a glance
    16	
    17	| Area | Result |
    18	|---|---|
    19	| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
    20	| Personal email addresses | **None found**, in file content or commit metadata |
    21	| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
    22	| Local machine paths (`C:\Users…`) in content | **None found** |
    23	| `.env` or environment files | **None present**; `.gitignore` excludes them |
    24	| Runtime network calls, storage, cookies, analytics | **None** |
    25	| Development-only page in the production build | **Not present** |
    26	| Source maps in the production build | **None** |
    27	| AI development transcripts | Not included in this repository |
    28	
    29	## Findings
    30	
    31	Ratings: **High** must be resolved before release. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.
    32	
    33	### F1. Development preview page in the repository
    34	
    35	- **Where:** `design-system.html` and `src/preview/`. The page shows swatches, components and a placeholder search field.
    36	- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
    37	- **Recommendation:** keep it. It documents the design system and has its own browser check.
    38	- **Status:** accepted with note.
    39	
    40	### F2. Fictional names and bank in the dataset
    41	
    42	- **Where:** `data/raw/filings.json`. The file's own `note` field says "This company and every figure are made up." It names individuals (for example Meera Joshi, Arvind Rao and Farah Khan) and a lender, "Sample Bank".
    43	- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
    44	- **Recommendation:** keep the file byte for byte, as the project requires.
    45	- **Limit:** whether any of these invented names also belongs to a real person was not checked.
    46	- **Status:** accepted.
    47	
    48	### F3. Secret scan and sensitive file check
    49	
    50	- **Where:** every commit, every file version, and the working tree.
    51	- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are excluded by `.gitignore` and are not present in history.
    52	- **Limit:** pattern matching does not catch every secret. The repository has no credentials to rotate.
    53	- **Status:** clear.
    54	
    55	### F4. Local paths and machine details
    56	
    57	- **Where:** every commit and the working tree.
    58	- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
    59	- **Status:** clear.
    60	
    61	### F5. Build output and ignored folders
    62	
    63	- **Where:** `dist/`, `coverage/`, `node_modules/`, `tsconfig.tsbuildinfo`.
    64	- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps, secrets or personal data. `coverage/` holds local coverage reports with source excerpts; it is not published.
    65	- **Status:** clear.
    66	
    67	## Application security
    68	
    69	| Topic | Finding |
    70	|---|---|
    71	| Network requests at run time | None. The page does not fetch data, fonts or scripts from other hosts. Fonts are bundled from npm packages |
    72	| Storage | None. No cookies, `localStorage` or `sessionStorage` |
    73	| User input | The filter and the year selection change only the page. No form is submitted, and no input is sent anywhere |
    74	| HTML injection | None. The source does not use `innerHTML`, `dangerouslySetInnerHTML` or `eval` |
    75	| External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
    76	| Analytics and third-party scripts | None |
    77	| Source maps | Not published |
    78	| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
    79	| Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |
    80	
    81	## Limits
    82	
    83	- Pattern matching can miss a secret or identifier written in an unusual form.
    84	- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
    85	- No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.
    86	
    87	No finding is open.
```

---

### 2953. Tool result

*2026-12-26 22:15:11 IST · saved record 8101*

Tool: **Bash** · call `[TOOL CALL 0896]`

<!-- copy line=8101 part=0.0 field="result" bytes=21234 fenced=1 -->
```text
     1	# Project progress: FileSure company story
     2	
     3	Product: financial storytelling page for Tarangini Packaging Private Limited.
     4	
     5	## Sources
     6	
     7	- Dataset: https://careers.filesure.in/public/data/filings.json
     8	- Brief: https://careers.filesure.in/project
     9	- Reference site: https://www.filesure.in/
    10	
    11	Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.
    12	
    13	## Project principles
    14	
    15	Product
    16	- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
    17	- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
    18	- Production quality, not a generic dashboard or template.
    19	
    20	Data integrity
    21	- No invented figures, events or filing information.
    22	- Missing is never zero.
    23	- Never silently discard records or correct suspicious figures.
    24	- No growth across missing or incomparable periods without stating the limitation.
    25	- Every important insight traces to its filing.
    26	- Separate confirmed inconsistencies from possible anomalies needing human verification.
    27	
    28	Brand
    29	- Inspect the real FileSure site first and extend its identity.
    30	- Document measured design tokens. Never present an approximation as exact.
    31	
    32	Technical
    33	- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React.
    34	- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
    35	- No database, auth, external AI API or backend unless a real need appears.
    36	- A test or deployment is recorded only if it happened.
    37	
    38	## Phase status
    39	
    40	| Phase | Title | Status |
    41	|---|---|---|
    42	| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
    43	| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
    44	| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
    45	| 4 | FileSure design system | Approved |
    46	| 5 | Storytelling UX architecture | Approved |
    47	| 6 | High-fidelity UI | Approved |
    48	| 7 | Financial processing engine | Approved |
    49	| 8 | Company story and timeline | Approved |
    50	| 9 | Financial charts and visual storytelling | Approved |
    51	| Pre-10 | Architecture risks and git setup | Approved; first commit made |
    52	| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
    53	| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
    54	| 11 | Full application integration | Approved; committed |
    55	| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
    56	| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
    57	| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
    58	| 15 | Titles not yet provided | Not started; Phase 15 on hold |
    59	
    60	## Assignment compliance (25 Dec 2026)
    61	
    62	- docs/ASSIGNMENT_COMPLIANCE.md
    63	- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
    64	- Missing for submission: brief review, deployment, device and screen reader testing
    65	
    66	## Phase 14 output
    67	
    68	Preparation for deployment. Nothing is deployed, pushed or made public.
    69	
    70	- Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
    71	- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
    72	- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
    73	- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
    74	- Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
    75	- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
    76	- Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
    77	- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
    78	- `noindex` stays: the page is shared by direct link
    79	
    80	## Phase 13 output
    81	
    82	No new features, no redesign, no new dependencies. The data file, the calculations and the classifications are unchanged.
    83	
    84	Fixed
    85	- A loss could be split from its minus sign at the end of a line, so it read as a profit: the 2019-20 loss in the figures table, at every phone width
    86	- Ctrl, Shift or middle click on an in-page link also changed the current tab, or opened the wrong year in the new one
    87	- A link to an unknown filing left a wrong or stale message when the list was filtered
    88	- A very long filing address or ID widened the page; a filing ID with a space or accent would not have opened from its own link (no ID in this file is affected)
    89	- With 150 to 200% browser text on a phone, the page scrolled sideways by up to 140px and some text collided
    90	- Years such as 2020-21 could break at the hyphen across two lines
    91	- The missing year had no chart tooltip
    92	- Unnamed drawing layers inside the charts were exposed to assistive technology, and clicking a chart moved focus into it
    93	- The change table could not be scrolled by keyboard when large text made it overflow
    94	- check-story.mjs could read a value before the page had updated (fault in the test)
    95	
    96	Added
    97	- scripts/qa/check-figures.mjs: compares every figure on the page and the height of every bar with figures worked out separately from the raw file
    98	- tests/unit/links.test.ts, and new assertions in the journey, responsive and accessibility checks
    99	- src/components/ui/Amount.tsx, src/lib/links.ts
   100	
   101	First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md
   102	
   103	## Phase 12 output
   104	
   105	- docs/RESPONSIVE_AND_ACCESSIBILITY.md
   106	- Fixed: overlapping tap areas; filing links under 44px; year panel partly off short screens; figures colliding at 320px with wider text spacing; links told apart by colour only; long values widening the page
   107	- Screen readers: charts announced as one image each, status spoken when a year is chosen, fuller names for years, filing rows, links and buttons, real headings inside records, named tables
   108	- scripts/qa/check-responsive.mjs and check-accessibility.mjs (no new dependencies)
   109	- No redesign; no change to the data, the calculations or the classifications
   110	- Not done: screen reader, real devices, Firefox, Safari, Lighthouse
...
   215	
   216	## Phase 1 output
   217	
   218	- docs/PRODUCT_REQUIREMENTS.md (includes quality checks and recommended approach)
   219	- docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
   220	- docs/ACCEPTANCE_CRITERIA.md
   221	
   222	## Design decisions
   223	
   224	- FileSure's published tokens; #864d94 for actions where #a860b9 fails contrast. Light theme only.
   225	- FY2023-24 is shown as filed and marked, never corrected.
   226	
   227	## Architecture decisions
   228	
   229	- Static React + TypeScript + Vite; dataset bundled with the page.
   230	- Money stored as integer rupees.
   231	- Page wording comes from fixed templates fed by the calculations; no AI text at run time.
   232	
   233	## Known issues and open points
   234	
   235	- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
   236	- filesure.in company page, About page and navigation not seen.
   237	- Not deployed.
   238	- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
   239	- Two WebKit journey runs stopped early while other browsers were running. The stop itself was not reproduced and its cause is not established (docs/RESPONSIVE_AND_ACCESSIBILITY.md, "WebKit runs that stopped early").
   240	- `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.
   241	- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections 8 and 9).
   242	
   243	## Testing results
   244	
   245	Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105, story 77, figures 73, accessibility 52, preview 37 (development server); all passed. Firefox: journeys 150 of 151, figures 72 of 73. WebKit: journeys 148 of 150, figures 65 of 73. These failures are the same ones, from the test tools, as before. Lighthouse: mobile performance 94 to 96, desktop 100; accessibility and best practices 100; SEO 66 (deliberate noindex). Screenshots viewed: first screen and financial section at 390, 768 and 1280px. Real phone check: Not yet done. Windows Narrator check: Not yet done.
   246	
   247	Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: responsive 105, journeys 151, story 77, accessibility 52, figures 73, preview 37 (development server); all passed. Firefox: figures 72 of 73 and journeys 150 of 151 (the one failure is Playwright's own console warning; figures failure is the stroke measurement, both as in Phase 13). WebKit: figures 65 of 73 (the table text issue) and journeys 148 of 150 on the completed run (middle-click, as in Phase 13). Two other WebKit runs stopped early during a click in the desktop "everything open" step (not reproduced in the completed runs; cause not established). Lighthouse 13.9.1, final build, Edge: mobile performance 80–85, accessibility, best practices 100, SEO 66 (deliberate noindex); desktop performance 99–100. Real phone check: Not yet done. Windows Narrator check: Not yet done.
   248	
   249	Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (production build), preview 37 (development server). Before the fixes one check failed (story, 76 of 77, the test fault above). The new assertions fail on the Phase 12 build. Lighthouse (final build): accessibility 100 and best practices 100 on desktop and mobile; performance 97 to 100 on desktop and 77 to 86 on mobile; SEO 58 (deliberate noindex). Real phone check: Not yet done. Windows Narrator check: Not yet done.
   250	
   251	Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below). Real phone check: Not yet done. Windows Narrator check: Not yet done.
   252	
   253	Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Browser checks passed in Edge: responsive 85, accessibility 45, journeys 132, story 77 (production build), preview 37 (development server). No screen reader, real device, Firefox, Safari or Lighthouse testing.
   254	
   255	Phase 11 pre-commit (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below).
   256	
   257	Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: journeys 132, story 77 (both on the production build), preview 37 (on the development server). One coverage run failed on a 5 second timeout before the timeout was raised. Screenshots viewed at 320, 375 and 390px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   258	
   259	Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; browser checks passed in Edge: story 77, journeys 82, preview 37. The first journey run failed one check on each screen size, from a wrong filed value in the check itself. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   260	
   261	Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; story (77 checks) and preview browser checks passed in Edge at 360 to 1920px. Screenshots of findings and an opened record viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   262	
   263	Documentation review (25 Dec 2026): 130 unit tests passed; coverage of loaded files 99% lines, 96% branches; build succeeded; npm audit found no vulnerabilities.
   264	
   265	Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.
   266	
   267	Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   268	
   269	Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).
   270	
   271	Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.
   272	
   273	Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
   274	
   275	Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   276	
   277	Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.
   278	
   279	Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
#### PERF tail
    66	2. The page's script runs and React draws the headline. This is the element render delay of roughly 0.3s in the breakdown.
    67	3. The headline's own paint.
    68	
    69	Options that would close the gap, none done:
    70	
    71	| Option | Gain (estimate) | Cost and risk |
    72	|---|---|---|
    73	| Write the opening headline into `index.html` as static text, which React then replaces | Largest paint could fall by most of the render delay | A second copy of the headline to keep in step; needs a test that the two match |
    74	| Split the main script so the opening draws before the timeline and filings code loads | Less script evaluation before the first paint | More build complexity; changes how the page loads |
    75	| Reduce the DOM and styles of the sections below the figures without `content-visibility` | Less style and layout work | Considerable rework of markup and styles |
    76	| Pre-render the whole page at build time | Largest gain | An architectural change, which the phase rules this out |
    77	
    78	**Recommendation:** accept the mobile score, including the lower range of 80 to 85, for submission, with this report as the explanation. If a higher score matters, the first option is the smallest change, and it is for your decision.
    79	
    80	## Forced reflows
    81	
    82	Lighthouse reports about 50ms of forced reflow, attributed to React's commit step (`completeRootWhenReady` in the React DOM code), not to a single component. I did not isolate which layout read triggers it. It is not fixed.
    83	
    84	## Interaction responsiveness
    85	
    86	Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on a normal desktop, and about 110ms and 850ms with the processor slowed four times. No change in Phase 14 affects that path. Lighthouse's lab score does not include interaction latency beyond total blocking time.
    87	
    88	## SEO and indexing
    89	
    90	The score of 66 (up from 58) is limited by the `noindex` meta tag: Lighthouse marks the page as blocked from indexing. This is deliberate.
    91	
    92	- The project is an individual take-home submission about a fictional company, shared by link.
    93	- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.
    94	
    95	**Decision:** `noindex` stays. The page is shared by direct link.
    96	
    97	## Measurement conditions
    98	
    99	- Lighthouse 13.9.1 (run with `npx`; not a project dependency), headless Microsoft Edge, `--headless=new`.
   100	- Same build, same machine, same command for both before and after: five mobile runs and three desktop runs each.
   101	- Mobile uses Lighthouse's default simulated throttling. Desktop uses the desktop preset.
   102	- The Lighthouse result files are kept outside the repository.
   103	- Numbers vary between runs by about ±5 points on mobile, so differences of a point or two are not meaningful.
```

---

### 2954. Claude

*2026-12-26 22:15:31 IST · saved record 8110 · model claude-opus-5-6*

<!-- noreasoning line=8110 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2955. Claude

*2026-12-26 22:15:31 IST · saved record 8111 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8111 part=0 field="thinking" bytes=193 fenced=1 -->
```text
The sweep separates the claims that are actually false from dated history that should remain, and I'm gathering fresh evidence for each before touching the live site or published transcripts.


```

---

### 2956. Claude

*2026-12-26 22:15:35 IST · saved record 8112 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0897]`

`command`:

<!-- copy line=8112 part=0 field="input:command" bytes=1008 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; sed -n 48,80p docs/ACCEPTANCE_CRITERIA.md | cut -c1-330; echo ---- TECH; sed -n 110,155p docs/TECHNICAL_ARCHITECTURE.md; echo ---- PR; sed -n 96,110p docs/PRODUCT_REQUIREMENTS.md; echo ---- R\&A; sed -n 172,190p docs/RESPONSIVE_AND_ACCESSIBILITY.md
echo ==== tracked tree and history scans; git grep -nE 'C:\\+Users' -- . ':!ai-chats' | cut -c1-140; echo "C:\\Users literals inside ai-chats: $(git grep -hoE 'C:\\+Users.{0,3}' -- ai-chats | sort | uniq -c | sort -rn | head -5 | tr '\n' ';')"
git log --all -p --text | grep -ciE 'users[\\/]+[WINDOWS USERNAME REDACTED]|[PERSONAL EMAIL REDACTED]|[EMPLOYER REDACTED]|[PERSONAL NAME REDACTED]'
git grep -nIiE "(password|secret|api_?key|access_?token)[\"']?\s*[:=]\s*[\"'][^\"' ]{8,}" | cut -c1-160 | head; git grep -nIE 'gh[pousr]_[A-Za-z0-9]{30,}|AKIA[A-Z0-9]{16}|sk-ant-[A-Za-z0-9_-]{24,}|BEGIN [A-Z ]*PRIVATE KEY-----[^|]{20}' | cut -c1-120 | head -4; echo "env files: $(git ls-files | grep -cE '(^|/)\.env')"; npm audit 2>&1 | tail -1
```

<!-- copy line=8112 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Read remaining affected lines and re-verify the security statements"
}
```

---

### 2957. Claude

*2026-12-26 22:15:46 IST · saved record 8113 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0898]`

`command`:

<!-- copy line=8113 part=0 field="input:command" bytes=3327 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; cat > "$S/live.mjs" <<'EOF'
import { createRequire } from 'module'; const { chromium } = createRequire('[PROJECT FOLDER]/package.json')('playwright-core'); const U='https://filesure-company-story-silk.vercel.app'
const ok=(n,v,x='')=>console.log(v?'PASS':'FAIL',n,x)
const r=await fetch(U+'/'), h=r.headers, html=await r.text(); ok('200 no sign-in',r.status===200); for (const k of ['x-content-type-options','referrer-policy','x-frame-options','x-robots-tag']) console.log('  ',k,h.get(k)); ok('noindex',/name="robots" content="noindex"/.test(html))
for (const p of ['/favicon.png','/filesure-logo.png','/robots.txt','/no-such-page','/design-system.html','/ai-chats/INDEX.md']) { const q=await fetch(U+p); console.log('  ',p,q.status,q.headers.get('content-type'),p==='/robots.txt'?JSON.stringify(await q.text()):'') }
const b=await chromium.launch({channel:'msedge'}); console.log('Edge',b.version())
const run=async(w,hh)=>{ const c=await b.newContext({viewport:{width:w,height:hh}}), p=await c.newPage(), e=[], hosts=new Set(), bad=[]; p.on('console',m=>['error','warning'].includes(m.type())&&e.push(m.text())); p.on('pageerror',x=>e.push(String(x))); p.on('request',q=>hosts.add(new URL(q.url()).host)); p.on('response',q=>q.status()>=400&&bad.push(q.url()))
 await p.goto(U,{waitUntil:'networkidle'}); const chartsAtLoad=await p.evaluate(()=>performance.getEntriesByType('resource').some(x=>/Charts-/.test(x.name)))
 await p.locator('#money').scrollIntoViewIfNeeded(); for(let y=0;y<14000;y+=700){await p.evaluate(v=>scrollTo(0,v),y);await p.waitForTimeout(40)}; await p.waitForTimeout(1200)
 const t=await p.evaluate(()=>({side:document.documentElement.scrollWidth>innerWidth,svg:document.querySelectorAll('svg.recharts-surface').length,text:document.body.innerText,title:document.title}))
 ok(`${w}x${hh} no console errors or warnings`,!e.length,e.join('|').slice(0,200)); ok(`${w} no failed assets`,!bad.length,bad.join()); ok(`${w} no sideways scroll`,!t.side); ok(`${w} headline`,/In 2024-25 it made ₹1\.02 crore profit on ₹11\.25 crore of revenue\./.test(t.text)); ok(`${w} 19 of 19`,/19 of 19 records/.test(t.text)); ok(`${w} not official notice`,/not an official FileSure page/i.test(t.text)); console.log('   hosts',[...hosts],'charts at load',chartsAtLoad,'charts drawn',t.svg,'title',t.title); await c.close() }
await Promise.all([[320,568],[390,844],[430,932],[768,1024],[844,390],[1024,768],[1280,800],[1920,1080]].map(a=>run(...a)))
const p=await(await b.newContext({viewport:{width:1280,height:800}})).newPage(); await p.goto(U+'/#filing-S1171',{waitUntil:'networkidle'}); await p.waitForTimeout(800); ok('direct link opens S1171',await p.evaluate(()=>/2022-12-15/.test(document.body.innerText)&&scrollY>1000))
await p.goto('about:blank'); await p.goto(U+'/#filing-S9999',{waitUntil:'networkidle'}); await p.waitForTimeout(800); console.log('   unknown filing text:',await p.evaluate(()=>(document.body.innerText.match(/.*S9999.*/)||[''])[0]))
await b.close()
EOF
node "$S/live.mjs"; curl -s --max-time 30 "https://api.github.com/repos/kirteebhat/filesure-company-story/deployments?per_page=3" | python -c "import json,sys;[print(d['sha'][:7],d['environment'],d['created_at']) for d in json.load(sys.stdin)]"
```

<!-- copy line=8113 part=0 field="input-rest" bytes=122 fenced=1 -->
```json
{
 "description": "Check the live site against the deployment checklist items that can be automated",
 "timeout": 150000
}
```

---

### 2958. Tool result

*2026-12-26 22:15:51 IST · saved record 8115*

Tool: **Bash** · call `[TOOL CALL 0897]`

<!-- copy line=8115 part=0.0 field="result" bytes=8134 fenced=1 -->
```text
## Delivery

| ID | Criterion |
|---|---|
| R1 | Type check, lint, tests and production build pass, with output recorded in PROJECT_PROGRESS.md |
| R2 | The public URL opens in a private window and matches the tested build |
| R3 | README explains data rules, assumptions, known limits and how to run it |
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
| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the lower range is accepted for the 
| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
| U7 | Met in Edge | No console errors or warnings in browser checks; reduced-motion rule in place |
| U8 | Met | Unit-tested formatting |
| R1 | Met | Results in [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) |
| R2 | Not met | Not deployed. Vercel configuration is ready |
| R3 | Met | `README.md`, written in Phase 14 |
| R4 | Met | Stated in the opening and footer |
---- TECH
- Light theme only.

## 10. Build, deployment, configuration

- `npm run build` runs the type check, then builds `index.html` only. `design-system.html` is a development page, served by `npm run dev`. Its source stays in `src/preview/`.
- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts. The charts are a separate download, but the page asks for them as soon as it draws.
- No environment variables or secrets. The page is `noindex`.
- `npm audit` reports no vulnerabilities.
- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
- Developed on Node 24.19; no version is pinned in `package.json`.

### Performance, measured

Headless Edge on the development machine, then with the processor slowed four times.

| Measure | Normal | Slowed |
|---|---|---|
| Year chosen to first repaint, before Phase 11 | 111 ms | 586 ms |
| Year chosen to year panel repaint | 35 ms | 109 ms |
| Year chosen to charts repaint | 152 ms | 848 ms |

Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target of 90. Phase 14: charts load as their area nears the screen, which roughly halved script evaluation on a phone; mobile performance was 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90 (see [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md)). Nothing was measured on a real phone.

## 11. Risks

The audit's risks R1 to R5 are closed. None of R1 to R4 occurred with the real file.

| # | Was | Resolution |
|---|---|---|
| R1 | A damaged record could crash the filings list and blank the page | The list tolerates any record; a page boundary and a static fallback were added |
| R2 | Repeated IDs were always called "the same" | The wording follows the duplicate check |
| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
| R4 | Missing loan amounts printed as "NaN"; notes could share a React key | The amount is described as not stated; unknowns no longer match; keys are unique |
| R5 | Not a git repository | Initialised and committed locally |

Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.

**Still true:** a filing whose date cannot be read is left out of the timeline (it stays in the filings list and is noted).

### Optional

- Component interaction tests, and an npm script that builds, serves and runs the browser checks.
- A deployment.
- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
---- PR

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
---- R&A
- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each in Firefox and WebKit.
- Edge’s accessibility tree was read, which is not a screen-reader test. Year options, filing rows, source buttons and the three chart images had names, and choosing a year put its result and status in the live region. The 39 unnamed chart groups it held in Phase 12 are gone (section 5).

Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:

| Check | Result |
|---|---|
| Real phone | Not yet done |
| Windows Narrator | Not yet done |

## 9. Not tested, and known limits

- No screen reader (NVDA, Narrator, VoiceOver, TalkBack).
- No real Safari, on macOS or iOS. Touch, zoom and forced colours were emulated, on no physical device.
- Lighthouse ran on the development machine with a simulated phone, not a real one.
- Chart tooltips follow the pointer, so they cannot be moved onto (WCAG 1.4.13 asks for that). Their content is also in the year panel and table.
- On phones, the year panel is below the three charts.
- On wide screens many text links are under 24px tall and rely on the space around them; axe’s target-size rule passed.
- Printing opens folded sections but not filing records.
==== tracked tree and history scans
docs/SECURITY_AND_PRIVACY_AUDIT.md:22:| Local machine paths (`C:\Users…`) in content | **None found** |
docs/SECURITY_AND_PRIVACY_AUDIT.md:58:- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
C:\Users literals inside ai-chats:      10 C:\Users` p;      9 C:\Users…;      3 C:\\Users\\[;      2 C:\\\\Users|C:;      2 C:\\Users|/c;
0
env files: 0
found 0 vulnerabilities
```

---

### 2959. Tool result

*2026-12-26 22:16:13 IST · saved record 8122*

Tool: **Bash** · call `[TOOL CALL 0898]`

<!-- copy line=8122 part=0.0 field="result" bytes=3151 fenced=1 -->
```text
PASS 200 no sign-in 
   x-content-type-options nosniff
   referrer-policy strict-origin-when-cross-origin
   x-frame-options DENY
   x-robots-tag null
PASS noindex 
   /favicon.png 200 image/png 
   /filesure-logo.png 200 image/png 
   /robots.txt 200 text/plain; charset=utf-8 "User-agent: *\nAllow: /\n"
   /no-such-page 404 text/plain; charset=utf-8 
   /design-system.html 404 text/plain; charset=utf-8 
   /ai-chats/INDEX.md 404 text/plain; charset=utf-8 
Edge 159.0.4402.78
PASS 1024x768 no console errors or warnings 
PASS 1024 no failed assets 
PASS 1024 no sideways scroll 
PASS 1024 headline 
PASS 1024 19 of 19 
PASS 1024 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load true charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 768x1024 no console errors or warnings 
PASS 768 no failed assets 
PASS 768 no sideways scroll 
PASS 768 headline 
PASS 768 19 of 19 
PASS 768 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load true charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 844x390 no console errors or warnings 
PASS 844 no failed assets 
PASS 844 no sideways scroll 
PASS 844 headline 
PASS 844 19 of 19 
PASS 844 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load false charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 390x844 no console errors or warnings 
PASS 390 no failed assets 
PASS 390 no sideways scroll 
PASS 390 headline 
PASS 390 19 of 19 
PASS 390 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load false charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 1920x1080 no console errors or warnings 
PASS 1920 no failed assets 
PASS 1920 no sideways scroll 
PASS 1920 headline 
PASS 1920 19 of 19 
PASS 1920 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load true charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 430x932 no console errors or warnings 
PASS 430 no failed assets 
PASS 430 no sideways scroll 
PASS 430 headline 
PASS 430 19 of 19 
PASS 430 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load true charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 1280x800 no console errors or warnings 
PASS 1280 no failed assets 
PASS 1280 no sideways scroll 
PASS 1280 headline 
PASS 1280 19 of 19 
PASS 1280 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load true charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS 320x568 no console errors or warnings 
PASS 320 no failed assets 
PASS 320 no sideways scroll 
PASS 320 headline 
PASS 320 19 of 19 
PASS 320 not official notice 
   hosts [ 'filesure-company-story-silk.vercel.app' ] charts at load false charts drawn 3 title Tarangini Packaging Private Limited: company story
PASS direct link opens S1171 
   unknown filing text: There is no filing “S9999” in the supplied data. All records are listed below.
```

---

### 2960. Claude

*2026-12-26 22:16:44 IST · saved record 8126 · model claude-opus-5-6*

<!-- noreasoning line=8126 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2961. Claude

*2026-12-26 22:16:44 IST · saved record 8127 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8127 part=0 field="thinking" bytes=136 fenced=1 -->
```text
The live build differs from the tested one, so the documents need to say so. I'm making the edits as exact, single-match replacements.


```

---

### 2962. Claude

*2026-12-26 22:17:08 IST · saved record 8128 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0899]`

`command`:

<!-- copy line=8128 part=0 field="input:command" bytes=9410 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; git diff 1bdf827 ce37f6b -- docs/ACCEPTANCE_CRITERIA.md | grep -E '^[+-]\|' | cut -c1-60; for f in dist/assets/*.js; do echo "$f $(gzip -c "$f" | wc -c)"; done; grep -n 'near' src/lib/useNearView.ts | head -4
python -I - <<'EOF'
L='https://filesure-company-story-silk.vercel.app/'
E={
'README.md':[
("The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).",
 f"Live site: <{L}>. It is a static build of `dist/`, hosted on Vercel. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)."),
("Development transcripts are not part of this repository.",
 "The Claude Code conversations are in [ai-chats/](ai-chats/INDEX.md). They are copies with privacy redactions, not the unedited originals, and they stop on 26 December 2026 at 21:47 IST."),
],
'PROJECT_PROGRESS.md':[
("| 12 | Responsive design and accessibility | Approved; committed locally. Real","| 12 | Responsive design and accessibility | Approved; committed. Real"),
("| 13 | Quality assurance, usability and regression testing | Approved; committed locally |","| 13 | Quality assurance, usability and regression testing | Approved; committed |"),
("Approved; committed locally with final corrections. Not pushed, not deployed |","Approved; committed with final corrections. Pushed and deployed afterwards, in Phase 15 |"),
("| 15 | Titles not yet provided | Not started; Phase 15 on hold |","| 15 | Final documentation, assignment compliance and submission preparation | In progress |"),
("- Missing for submission: brief review, deployment, device and screen reader testing","- Missing for submission at that date: brief review, deployment, device and screen reader testing. Deployed since, on 26 December 2026"),
("## Phase 14 output\n\nPreparation for deployment. Nothing is deployed, pushed or made public.\n",
 f"## Phase 15 so far\n\n- Repository published on 26 December 2026: https://github.com/kirteebhat/filesure-company-story\n- Deployed on Vercel: {L}. The first deployment was checked against the local build of `ce37f6b`; the files were identical\n- AI conversations added in `ai-chats/` (`c1e96a2`), as copies with privacy redactions. That push deployed again. The style sheet grew from 37 to 41 KB, because Tailwind also reads those files and added 28 unused rules. Page text and screenshots at 390 and 1280px matched the earlier build\n- Part of the deployment checklist was run on the live site (docs/FINAL_QA_CHECKLIST.md)\n- Not done: real phone, screen reader\n\n## Phase 14 output\n\nPreparation for deployment. Nothing was deployed, pushed or made public during this phase.\n"),
("checked against the published schema but not run on Vercel. Node pinned","checked against the published schema but not run on Vercel in this phase. Node pinned"),
("- Not deployed.\n",""),
],
'docs/DEPLOYMENT.md':[
("Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author's approval.",
 f"Status: **deployed** on **Vercel** at <{L}>, 26 December 2026. The configuration is in [`vercel.json`](../vercel.json). A push to `main` on GitHub was followed by a new deployment, as in Route A below."),
("## Steps (when approved)","## Steps"),
("Verify them after deployment, for example with `curl -I <address>`:","All three were present on the live site on 26 December 2026. Verify them after each deployment, for example with `curl -I <address>`:"),
],
'docs/FINAL_QA_CHECKLIST.md':[
("Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.",
 """Status key: the boxes are left empty so that the list can be reused. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.

**Partial run, 26 December 2026.** Automated, in fresh headless Edge 159 sessions with no sign-in, on the live site at commit `c1e96a2`. These lines passed:

- **Access:** opens without authentication; page title; unknown path; static files; `/design-system.html` returns 404.
- **Headers and indexing:** all four lines.
- **Figures and filings:** the headline's profit and revenue sentence; "Showing 19 of 19 records".
- **Navigation:** direct link to S1171; link to the unknown filing S9999.
- **Layout:** no sideways scroll at 320, 390, 430, 768, 1024, 1280 and 1920px wide, or at 844×390. The headline and the count of things to verify fit the first screen at 320×568, 360×640, 375×667 and 390×844.
- **Console and assets:** no errors or warnings after loading and scrolling (choosing a year was not part of this run); no request to another host; no failed asset; chart code not requested at load at 390×844.
- **Privacy:** the page states that it is not an official FileSure page.

The other lines have not been run against the live site. No physical phone or screen reader was used."""),
],
'docs/SECURITY_AND_PRIVACY_AUDIT.md':[
("This is not a penetration test, and the pattern scans below are not exhaustive.",
 "Updated the same day, after deployment and after the AI conversations were added: the searches of commits and files were repeated, and the live site's headers were checked.\n\nThis is not a penetration test, and the pattern scans below are not exhaustive."),
("| Local machine paths (`C:\\Users…`) in content | **None found** |","| Local user folder paths in content | **None found** (see F4) |"),
("| AI development transcripts | Not included in this repository |","| AI development transcripts | Included in `ai-chats/` as copies with privacy redactions. What was changed is listed in [INDEX.md](../ai-chats/INDEX.md) |"),
("- **Result:** no `C:\\Users` paths and no user-directory names in any tracked content.","- **Result:** no user-directory names in any tracked content. The text `C:\\Users` appears without a user name in the AI conversations, for example in search patterns."),
("| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |","| Headers | Set in `vercel.json`. All three were present on the live site on 26 December 2026. See [DEPLOYMENT.md](DEPLOYMENT.md#headers) |"),
("- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.","- Response headers and the host's behaviour can change with each deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them."),
],
'docs/ASSIGNMENT_COMPLIANCE.md':[
("Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.",
 f"Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, the page has been checked in Firefox and WebKit, and it has been deployed to a [public address]({L}). Still outstanding: the brief, a real phone and a screen reader. The tables and lists below are the original check, so what they say about the README, Lighthouse, Firefox and deployment is out of date. Current states are in [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md#state-at-phase-12)."),
],
'docs/ACCEPTANCE_CRITERIA.md':[
("The application is built, through Phase 12. It is not deployed. Where",f"The application is built and [deployed]({L}). Where"),
("As of 25 December 2026. \"Browser checks\"","As of 25 December 2026, with U5, U6, R2 and R3 updated on 26 December. \"Browser checks\""),
("| R2 | Not met | Not deployed. Vercel configuration is ready |",f"| R2 | Met, with one difference | <{L}> opens without sign-in in a fresh browser session. The first deployment's files were identical to the tested build. The current one adds 28 unused style rules, because Tailwind also reads `ai-chats/`; page text and screenshots at 390 and 1280px matched the tested build |"),
],
'docs/TECHNICAL_ARCHITECTURE.md':[
("Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts.","Firefox, WebKit and Lighthouse were run by hand in Phases 13 and 14 and are not part of these scripts."),
("The charts are a separate download, but the page asks for them as soon as it draws.","The charts are a separate download, requested when the chart area nears the screen."),
("- **Not deployed.** `vercel.json` holds",f"- Deployed on Vercel at <{L}>. `vercel.json` holds"),
("- Developed on Node 24.19; no version is pinned in `package.json`.","- Developed on Node 24.19."),
("- A deployment.\n",""),
],
'docs/PRODUCT_REQUIREMENTS.md':[
("4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?","4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)? Answered on 26 December 2026: Vercel."),
]}
for f,rs in E.items():
    s=open(f,encoding='utf-8',newline='').read(); assert '\r\n' not in s,f
    for a,b in rs: assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(f,'w',encoding='utf-8',newline='').write(s)
print('edited',len(E),'files,',sum(map(len,E.values())),'replacements')
EOF
git diff --stat; git diff --check && echo "no whitespace errors"
```

<!-- copy line=8128 part=0 field="input-rest" bytes=92 fenced=1 -->
```json
{
 "description": "Apply the documentation corrections as exact single-match replacements"
}
```

---

### 2963. Tool result

*2026-12-26 22:17:11 IST · saved record 8135*

Tool: **Bash** · call `[TOOL CALL 0899]`

<!-- copy line=8135 part=0.0 field="result" bytes=1225 fenced=1 -->
```text
-| U5 | Partly | axe reports no violations for WCAG 2.2 A an
-| U6 | Not measured | Layout shift was 0.003 or less in hea
+| U5 | Partly | axe reports no violations for WCAG 2.2 A an
+| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s 
-| R2 | Not met | Not deployed |
-| R3 | Not met | No README |
+| R2 | Not met | Not deployed. Vercel configuration is read
+| R3 | Met | `README.md`, written in Phase 14 |
dist/assets/Charts-C5bdCiWW.js 125231
dist/assets/index-CsY3RrwV.js 97701
9:  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
13:    if (near || !element) return
25:  }, [near, margin])
27:  return { ref, near }
edited 9 files, 30 replacements
 PROJECT_PROGRESS.md                | 23 +++++++++++++++--------
 README.md                          |  4 ++--
 docs/ACCEPTANCE_CRITERIA.md        |  6 +++---
 docs/ASSIGNMENT_COMPLIANCE.md      |  2 +-
 docs/DEPLOYMENT.md                 |  6 +++---
 docs/FINAL_QA_CHECKLIST.md         | 14 +++++++++++++-
 docs/PRODUCT_REQUIREMENTS.md       |  2 +-
 docs/SECURITY_AND_PRIVACY_AUDIT.md | 12 +++++++-----
 docs/TECHNICAL_ARCHITECTURE.md     |  9 ++++-----
 9 files changed, 49 insertions(+), 29 deletions(-)
no whitespace errors
```

---

### 2964. CONTEXT RESET

*2026-12-26 22:18:03 IST · saved record 8142*

> Claude Code ran out of context here and condensed the conversation for itself. The original messages before this point are kept in full in this export.

<!-- copy line=8142 part=0 field="system" bytes=24 fenced=1 -->
```json
"Conversation compacted"
```

---

### 2965. CONTEXT-RESET SUMMARY (generated automatically, not typed by the user)

*2026-12-26 22:18:03 IST · saved record 8154*

<!-- copy line=8154 part=0 field="text" bytes=20611 fenced=1 -->
```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, Grep, Monitor, PowerShell, Read, Skill, SubagentHandback, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (pronouns unstated; use they/them) is building a take-home project for FileSure (AI Builder Internship hiring task). Account email [WORK EMAIL REDACTED] (private; never send to external services, never write into repo files). Public name: Kirtee Bhat; Git email for the repo: `[GITHUB NO-REPLY EMAIL REDACTED]` (local git config set). The personal gmail address must never be written into any repo file.

**Standing rules** (from the pasted "PROJECT MASTER INSTRUCTIONS"): production-quality company financial story page for Tarangini Packaging Private Limited (fictional); dataset https://careers.filesure.in/public/data/filings.json ; brief https://careers.filesure.in/project (401, never read); don't request www.filesure.in again (403).
- DATA INTEGRITY (verbatim): "Never invent figures, events or filing information. Never treat missing values as zero. Never silently discard original records. Never silently correct suspicious figures. Never calculate growth across incomparable or missing periods without explaining the limitation. Every important financial insight must be traceable to its underlying filing. Distinguish confirmed data inconsistencies from possible anomalies that require human verification."
- AI rule (verbatim): "Use AI as an engineering assistant, not as an authority. Verify every calculation, generated function and visual interaction. Do not claim a test passed unless it was actually executed. Do not fabricate successful deployment, test results or functionality."
- Process: "Do not skip phases. Do not silently move into the next phase. Stop after each phase and wait for my approval. Do not replace working functionality without a reason."
- Global CLAUDE.md: for frontend work follow [PRIVATE LOCAL PATH REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md; never activate paid 21st.dev features without approval.
- When handing over documents written for others, start the message with one short line naming the audience ("Written for: ..."); never put that line in the file.
- Harness: stop only programs I started, by id; run independent slow commands in parallel, measuring scripts about a minute, without overloading the machine, reducing reliability or dropping checks; before deleting something I didn't create, look at it and ask first if it holds anything the user didn't mention; approval requests go in a final paragraph of their own, naming each action in plain words without links.
- Commit attribution line: `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.

**Phase 15 working rules (verbatim, still in force):** "Do not assume a requirement is satisfied without evidence." "Do not invent assignment requirements, test results, AI conversations, share links or video completion." "Preserve all original AI conversations completely and unedited." "Never fabricate or reconstruct missing AI chat history." "Do not expose secrets, personal information or private backup contents." "Do not change financial calculations, source data, anomaly classifications or application design unless a verified assignment requirement requires it." "Do not push or deploy further changes without my approval." "Do not submit anything on my behalf." "Do not rewrite Git history or make unnecessary application changes."

**Publication restrictions (verbatim, still relevant):** "Never upload original unredacted exports." "Never modify the existing website or application functionality." "Do not change Tailwind configuration just to remove the extra CSS rules without my approval." "Do not fabricate missing conversation content." "Do not claim the public exports are unedited." "Do not include ChatGPT exports until I provide them separately." "Do not force-push or rewrite existing Git history."

**CURRENT TASK (latest user message): approved video outline + local documentation cleanup.** Verbatim key points:
- Video: "Keep the five-minute structure." "Use the phone-screen example exactly as supported by the original conversation." "Explain that Claude initially underreported the scope of the issue, and that I requested wider testing across four phone widths." "Show the actual correction and its impact." "Keep the speaking points natural and conversational. Do not create a word-for-word script." "Do not exaggerate my contribution or claim that I personally discovered something Claude identified." "Clearly distinguish completed automated tests from physical-device and screen-reader testing that were not performed." (Earlier video restrictions also apply: don't record/generate the video; don't expose personal emails, private paths, account identifiers or credentials on screen; don't display unredacted private exports; don't show confidential sample-report material; no fabricated evidence.)
- Documentation cleanup, approved locally: "Identify every outdated statement about deployment, GitHub publication, AI transcripts and verification. Update only statements that are demonstrably incorrect. Preserve the original project history and technical facts. Do not change application source code, styling or functionality. Do not modify the published AI conversation exports. Do not make unsupported claims about assignment compliance. Do not expose private personal information."
- Before finishing show: "1. Every file changed. 2. A before-and-after summary of each important correction. 3. The complete Git diff. 4. Any remaining outdated or uncertain statements. 5. Confirmation that no commit, push or deployment occurred."
- "**Do not commit or push anything. Stop and wait for my review.**"

## 2. Key Technical Concepts
Vite 8, React 19, TypeScript 6 strict, Tailwind 4 (auto-scans the repo, so `ai-chats/` adds 28 unused CSS rules: 37 KB → 41 KB), Recharts (lazy), Vitest 5, ESLint 10, playwright-core with Edge, axe; Vercel static hosting auto-deploys on push to main via `vercel.json`. `.gitattributes`: `* text=auto eol=lf`, `*.png binary`, `data/raw/filings.json -text`.

## 3. Files and State

**Repository** [PROJECT FOLDER]: branch main = origin/main = `c1e96a2fe32be501a844c44e94b7628e684eb7d2` ("docs: add privacy-sanitized AI conversation exports"), 7 commits (c1e96a2, ce37f6b, 1bdf827, 598ea7d, 077b124, 6aec41b, 02c45c5). Working tree was clean at last check; **no documentation edits have been made yet**. Remote https://github.com/kirteebhat/filesure-company-story (public). filings.json SHA-256 ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c.

**Public `ai-chats/`** (130 files, sanitized; must not be modified now): INDEX.md, claude-code-main (20 md), claude-code-helpers (8 md), assets/screenshots (87), assets/tool-outputs (14). Three images of FileSure's confidential sample report withheld.
**Private originals** (never publish): `[PRIVATE BACKUP REDACTED]` (133 files, verified intact). **Private backup** (never publish): `[PRIVATE BACKUP REDACTED]`. Memory notes `history-rewrite-status.md` and `ai-chats-export-status.md` updated. Exports stop at 26 Dec 2026, 21:47 IST.
**Scratch:** [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\ (aichats, public, msgs.json, live.mjs, probe.mjs).

**Outdated statements found (to correct) and planned edits:**
- `README.md` line 90: "The site is a static build of `dist/`. It has not been deployed yet." → deployed on Vercel with the live link https://filesure-company-story-silk.vercel.app/ .
- `README.md` line 103 (last sentence): "Development transcripts are not part of this repository." → privacy-redacted copies of the Claude Code conversations are in `ai-chats/` (link INDEX.md; not the unedited originals).
- `README.md` line 94 ("The take-home brief was not available to the author…"): **uncertain, not provable** → leave and report, ask the user whether they have read the brief.
- `PROJECT_PROGRESS.md`: line 55 & 56 "committed locally" (now pushed); line 57 "Not pushed, not deployed" → committed, pushed and deployed; line 58 "15 | Titles not yet provided | Not started; Phase 15 on hold" → title "Final documentation, assignment compliance and submission preparation", in progress; line 64 "Missing for submission: brief review, deployment, device and screen reader testing" (section dated 25 Dec; add that deployment is now done); line 68 "Nothing is deployed, pushed or made public."; line 77 "not run on Vercel"; line 237 "Not deployed."; optionally record deployed-site check results in Testing results. Historical entries (e.g. line 110, line 149 "local only, no remote", old test paragraphs) stay as history.
- `docs/ASSIGNMENT_COMPLIANCE.md` line 5: "Still outstanding: the brief, deployment, a real phone and a screen reader" → remove deployment, add deployed note; line 3 says tables are the original dated check (tables at 55, 57, 58, 65, 66 are historical; keep). Make no new compliance claims.
- `docs/DEPLOYMENT.md` line 3 Status "**not deployed.** Nothing has been published, and no hosting account…, has not been run on Vercel. Deployment waits for the author's approval" → deployed on Vercel at the address; line 24 "Steps (when approved)" heading; lines 49 headers now verified.
- `docs/FINAL_QA_CHECKLIST.md` line 5: "Nothing here has been run against a deployment yet" → false; add short dated note of what was checked on the live site and what wasn't; don't tick unverified items.
- `docs/SECURITY_AND_PRIVACY_AUDIT.md`: line 27 "AI development transcripts | Not included in this repository" → redacted copies included in ai-chats; line 58 "no `C:\Users` paths and no user-directory names in any tracked content" (and line 22) → literal `C:\Users` now appears in transcripts as search patterns/discussion only, no user-directory names; line 78 "Headers… not verifiable until deployed" → verified; line 84 "can only be checked after deployment" → checked.
- `docs/ACCEPTANCE_CRITERIA.md` line 3 "It is not deployed" ("built, through Phase 12") and line 78 "R2 | Not met | Not deployed. Vercel configuration is ready" → deployed; opens without sign-in (state the evidence: fresh automated session; R2 criterion is "The public URL opens in a private window and matches the tested build").
- `docs/TECHNICAL_ARCHITECTURE.md`: line 115 (charts requested "as soon as it draws" – outdated since Phase 14, charts load as area nears the screen; outside the four named topics, consider/report); line 118 "**Not deployed.**"; line 119 "Developed on Node 24.19; no version is pinned in `package.json`" (contradicts line 118; Node 24 is pinned); R5 row "Initialised and committed locally" (history; could leave); line 152 Optional: "- A deployment." → remove.
- `docs/PRODUCT_REQUIREMENTS.md` line 107 open question "Where should the page be deployed" (Phase 1 draft; answered: Vercel) → annotate minimally or report.
- Leave/uncertain: "brief not read" statements (PROJECT_PROGRESS 42, 52, 63, 235; PRODUCT_REQUIREMENTS 3, 27, 104; PERFORMANCE_REPORT line 93; ACCEPTANCE_CRITERIA line 3 "once the brief is read"; UX_ARCHITECTURE 189; REFERENCE_ANALYSIS 9); real phone and Narrator "Not yet done" remain true (RESPONSIVE_AND_ACCESSIBILITY 175–186).

**Evidence gathered just now (26 Dec 2026) for the edits:**
- Live site: 200 without sign-in; headers nosniff / strict-origin-when-cross-origin / DENY; no X-Robots-Tag; noindex present; favicon, logo, robots.txt (`User-agent: *`, `Allow: /`, text/plain) 200; `/no-such-page`, `/design-system.html`, `/ai-chats/INDEX.md` 404. Edge 159.0.4402.78, at 320×568, 390×844, 430×932, 768×1024, 844×390, 1024×768, 1280×800, 1920×1080: no console errors or warnings, no failed assets, no sideways scroll, headline correct, "19 of 19" records, "not an official FileSure page" notice, 3 charts drawn, only the site's own host contacted; chart code not requested at load at 320, 390 and 844×390 (was at 430×932 and wider). `#filing-S1171` opens the record; `#filing-S9999` shows "There is no filing "S9999" in the supplied data. All records are listed below." Correct title. Not tested on a second device/real phone/screen reader.
- The GitHub deployments API query printed nothing (no evidence of deployed commit from there). Earlier: live files matched local ce37f6b build; after pushing c1e96a2 the site redeployed with new CSS (index-VL1q_NhO.css, 40,743 bytes; index-DxyJbAVc.js); visual comparison: identical text, phone pixel-identical, desktop identical apart from rendering noise that the old build shows against itself.
- Tracked tree outside ai-chats: `C:\Users` only in SECURITY audit lines 22, 58; history scan for user folder/personal gmail/work names: 0; no secret assignments or token formats; 0 env files; npm audit 0 vulnerabilities.
- Re-run today: typecheck pass, lint pass, 158/158 unit tests, audit verifier 74/74.

## 4. Errors and fixes
- Moving `ai-chats` was denied by Windows (folder in use) → control builds done in a separate copy.
- Sanitizer missed a truncated path fragment `[PRIVATE LOCAL PATH REDACTED]\` → audit caught it, rule widened, rebuilt, zero hits.
- Audit false positives (own labels, "A26" SVG data, "https://filesure") → patterns tightened.
- Message-extraction script crashed on tool results containing `field="text"` → rewritten to parse by byte length.
- GitHub may not render the large chat files (Phase 11 file 629 KB) → show locally in VS Code.
- No corrections from the user in this stretch.

## 5. Problem Solving / results carried over
- Final recorded test results (build of ce37f6b): Edge 495/495 (journeys 151, responsive 105, story 77, figures 73, accessibility 52, preview 37); Firefox journeys 150/151, figures 72/73; WebKit journeys 148/150, figures 65/73 (test-tool faults); Lighthouse mobile 80–85 and 94–96 in two sets, desktop 99–100, accessibility and best practices 100, SEO 66; coverage 85/86/85.
- **Brag skill not found** anywhere (not in skills list, plugin/synced folders or user-folder search); user was told and has not supplied it.
- **Video outline delivered and approved** (≈4:40: intro 0:20, demo 1:30, decisions 1:00, AI 1:00, testing/close 0:50), with pages, files, commands (`npm test`, `python scripts/audit/verify.py`), speaking points, recording checklist.
- **Approved AI-mistake example** (all 25 Dec, `ai-chats/claude-code-main/12-phase-11-application-integration.md`): message 816, 18:11, line 7491/7561: Claude called Phase 11 ready and listed as a limitation "On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen"; message 817, 19:18, line 7580/7591: user "do not commit yet… Fix the 390px mobile opening… Check the first screen at 320px, 360px, 375px and 390px"; message 952, 19:40, line 11516/11523: "**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px." Sentence end before → after: 320×568 944→541px; 360×640 944→541; 375×667 918→515; 390×844 853→450. Fix: on phones the sentence sits directly under the headline figures (`src/components/story/Opening.tsx`). Live today: ends at 525/525/499/434px, link fits at all four. Accurate framing: Claude disclosed the 390px problem itself; the user refused to accept it as a limitation and their wider check request showed the report understated the scope. Backup example: minus sign/₹22.6 lakh loss, found by Claude in Phase 13 (`15-phase-13-quality-assurance-continued.md` line 11045).
- Deadline warning: 72 hours may end about 13:20 on 28 Dec 2026; true start is in the user's FileSure email. Job posting: apply by 10 Jan 2027.

## 6. All user messages
(1) Pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY". (2) PHASE 01. (3) PHASE 02. (4) PHASE 04. (5) PHASE 05. (6) PHASE 06. (7) PHASE 07. (8) PHASE 08. (9) PHASE 03 audit. (10) PHASE 09. (11) Pre-Phase 10 risks and Git setup. (12) Approved first commit. (13) Three doc changes and commit. (14) Privacy audit before Phase 10. (15) Phase 10. (16) Phase 10 approved, commit. (17) Phase 11. (18) Phase 11 review items. (19) Phase 11 approved and commit. (20) Phase 12. (21) Phase 12 approved subject to phone and Narrator checks. (22) Phase 12 commit. (23) Phase 13. (24) "continue the working". (25) image size notes. (26) /model haiku. (27) /model opus, "continue working". (28) Phase 13 review items; /model haiku. (29) Phase 14. (30) Phase 14 final corrections and privacy-safe repository preparation. (31) /model opus and image notes. (32) No-reply address and authorised email rewrite. (33) Approved commit `chore: finalize project for submission`. (34) Clean public-facing docs. (35) Verify before connecting GitHub. (36) Combine last two commits. (37) Repo URL, authorised push. (38) Phase 15 Step 1 audit. (39) AI conversation deliverables: audit only first.
(40) Approved creating complete, original exports in local `ai-chats` with 10 conditions (local only, no commit/push, no redaction of originals, verification) (done).
(41) Asked for privacy-sanitized public copies, audit, one commit `docs: add privacy-sanitized AI conversation exports`, normal push, anonymous verification, originals kept private (done; plus size-only image notes).
(42) Asked for a ~5-minute video outline using the "Brag skill", with evidence, one genuine AI mistake, recording checklist; no modifications, commits or deploys; no word-for-word script (done).
(43) CURRENT: approved the outline and phone-screen example with instructions; approved local documentation cleanup; show files changed, before/after, complete Git diff, remaining uncertain statements, confirmation; "Do not commit or push anything. Stop and wait for my review."

## 7. Pending Tasks
1. Make the documentation corrections locally (section 3 list), verify, and report with the complete `git diff`; no commit/push/deploy.
2. Include the refined video section (approved instructions applied, phone-screen example wording) in the same reply, briefly.
3. Waiting on user: brief text and whether they have read it; deadline; ChatGPT/Claude.ai exports and share links; Brag skill if they have it; whether FileSure accepts redacted chats; real phone and Narrator checks; later approval to commit/push docs; optional approval of a Tailwind setting to exclude `ai-chats/`.

## 8. Current Work
Finished the read-only sweep and evidence gathering (grep of all docs, full reads of README, PROJECT_PROGRESS, ASSIGNMENT_COMPLIANCE, DEPLOYMENT, FINAL_QA_CHECKLIST, SECURITY_AND_PRIVACY_AUDIT, relevant parts of ACCEPTANCE_CRITERIA, TECHNICAL_ARCHITECTURE, PRODUCT_REQUIREMENTS, RESPONSIVE_AND_ACCESSIBILITY, PERFORMANCE_REPORT; live-site check; security re-scan). No file has been edited yet.

## 9. Optional Next Step
Edit the listed documents with minimal, evidence-backed wording (keep dated history; don't touch `src/`, styling, or `ai-chats/`), then run typecheck/lint/tests or a doc link check as appropriate, confirm `git status` shows only the intended docs, scan the diff for private information, and deliver: files changed, before/after table, complete Git diff, remaining uncertain statements (especially the README "brief was not available to the author" line), refined video AI-section points, and confirmation of no commit/push/deployment. User's words: "I also approve correcting the outdated README and project documentation locally… Do not commit or push anything. Stop and wait for my review."

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED].jsonl

Of the tools listed above, you can't call these directly unless your tool list has them: WebFetch.
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

---

### 2966. Claude

*2026-12-26 22:18:07 IST · saved record 8187 · model claude-opus-5-6*

<!-- noreasoning line=8187 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2967. Claude

*2026-12-26 22:18:07 IST · saved record 8188 · model claude-opus-5-6*

<!-- copy line=8188 part=0 field="text" bytes=109 fenced=0 -->
The edits are in place. Next I'm checking links, private information, leftover statements and the test suite.

---

### 2968. Claude

*2026-12-26 22:18:08 IST · saved record 8189 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0900]`

<!-- copy line=8189 part=0 field="input-rest" bytes=118 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\"; git --no-pager diff",
 "description": "Show the complete documentation diff"
}
```

---

### 2969. Claude

*2026-12-26 22:18:14 IST · saved record 8190 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0901]`

`command`:

<!-- copy line=8190 part=0 field="input:command" bytes=1797 fenced=1 -->
````bash
cd "[PROJECT FOLDER]"; echo "--- status"; git status --short; git fetch -q origin; git rev-parse HEAD origin/main; git diff --cached --stat
echo "--- leftovers"; git ls-files | grep -v '^ai-chats/' | grep -E '\.(md|html|json)$' | grep -v package-lock | xargs grep -nEi 'not (yet )?(been )?(deployed|pushed|published)|nothing is (deployed|pushed)|until deployed|after deployment|when approved|local only|no remote|committed locally|transcripts?|not pushed|before deploy|once deployed|on hold|no README|R[23] \|' | cut -c1-230
echo "--- private scan of added lines"; git diff -U0 | grep '^+' | grep -niE 'gmail|[EMPLOYER REDACTED]|[PERSONAL NAME REDACTED]|[WINDOWS USERNAME REDACTED]|C:[\\/]Users[\\/][a-z]|C--FileSure|backup|token|secret' || echo none
echo "--- links"
python -I - <<'EOF'
import re,os,subprocess
def slug(h):
    h=re.sub(r'[`*]','',h.strip().lower()); h=re.sub(r'\[([^\]]*)\]\([^)]*\)',r'\1',h)
    return re.sub(r'[^\w\- ]','',h).replace(' ','-')
fs=[f for f in subprocess.check_output(['git','ls-files','*.md'],text=True).split('\n') if f and not f.startswith('ai-chats/')]
bad=n=0
for f in fs:
    t=re.sub(r'```.*?```','',open(f,encoding='utf-8').read(),flags=re.S)
    for l in re.findall(r'\]\(([^)\s]+)\)',t):
        if l.startswith(('http','mailto')): continue
        n+=1; p,_,a=l.partition('#'); q=os.path.normpath(os.path.join(os.path.dirname(f),p)) if p else f
        if not os.path.exists(q): bad+=1; print('MISSING',f,l); continue
        if a and q.endswith('.md') and a not in [slug(x) for x in re.findall(r'^#+ (.*)$',open(q,encoding='utf-8').read(),flags=re.M)]: bad+=1; print('ANCHOR',f,l)
print(n,'relative links checked,',bad,'bad')
EOF
echo "--- live"; curl -sI https://filesure-company-story-silk.vercel.app/ | grep -iE '^HTTP|x-content|referrer|x-frame'
````

<!-- copy line=8190 part=0 field="input-rest" bytes=93 fenced=1 -->
```json
{
 "description": "Check status, leftover statements, private data, links and live headers"
}
```

---

### 2970. Claude

*2026-12-26 22:18:16 IST · saved record 8191 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0902]`

`command`:

<!-- copy line=8191 part=0 field="input:command" bytes=176 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; npm run typecheck 2>&1 | tail -4; npm run lint 2>&1 | tail -4; npm test 2>&1 | tail -7; python scripts/audit/verify.py 2>&1 | tail -3; git status --short
```

<!-- copy line=8191 part=0 field="input-rest" bytes=97 fenced=1 -->
```json
{
 "description": "Run type check, lint, unit tests and the audit verifier",
 "timeout": 300000
}
```

---

### 2971. Tool result

*2026-12-26 22:18:16 IST · saved record 8193*

Tool: **Bash** · call `[TOOL CALL 0900]`

<!-- copy line=8193 part=0.0 field="result" bytes=20884 fenced=1 -->
```text
diff --git a/PROJECT_PROGRESS.md b/PROJECT_PROGRESS.md
index b33275c..b2a7197 100644
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
@@ -52,20 +52,28 @@ Technical
 | Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
 | 10 | Data quality, anomaly detection and source traceability | Approved; committed |
 | 11 | Full application integration | Approved; committed |
-| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
-| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
-| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
-| 15 | Titles not yet provided | Not started; Phase 15 on hold |
+| 12 | Responsive design and accessibility | Approved; committed. Real phone check: Not yet done. Windows Narrator check: Not yet done |
+| 13 | Quality assurance, usability and regression testing | Approved; committed |
+| 14 | Final polish, performance and deployment preparation | Approved; committed with final corrections. Pushed and deployed afterwards, in Phase 15 |
+| 15 | Final documentation, assignment compliance and submission preparation | In progress |
 
 ## Assignment compliance (25 Dec 2026)
 
 - docs/ASSIGNMENT_COMPLIANCE.md
 - The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
-- Missing for submission: brief review, deployment, device and screen reader testing
+- Missing for submission at that date: brief review, deployment, device and screen reader testing. Deployed since, on 26 December 2026
+
+## Phase 15 so far
+
+- Repository published on 26 December 2026: https://github.com/kirteebhat/filesure-company-story
+- Deployed on Vercel: https://filesure-company-story-silk.vercel.app/. The first deployment was checked against the local build of `ce37f6b`; the files were identical
+- AI conversations added in `ai-chats/` (`c1e96a2`), as copies with privacy redactions. That push deployed again. The style sheet grew from 37 to 41 KB, because Tailwind also reads those files and added 28 unused rules. Page text and screenshots at 390 and 1280px matched the earlier build
+- Part of the deployment checklist was run on the live site (docs/FINAL_QA_CHECKLIST.md)
+- Not done: real phone, screen reader
 
 ## Phase 14 output
 
-Preparation for deployment. Nothing is deployed, pushed or made public.
+Preparation for deployment. Nothing was deployed, pushed or made public during this phase.
 
 - Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
 - Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
@@ -74,7 +82,7 @@ Preparation for deployment. Nothing is deployed, pushed or made public.
 - Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
 - New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
 - Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
-- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
+- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel in this phase. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
 - `noindex` stays: the page is shared by direct link
 
 ## Phase 13 output
@@ -234,7 +242,6 @@ After review (approved)
 
 - Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
 - filesure.in company page, About page and navigation not seen.
-- Not deployed.
 - Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
 - Two WebKit journey runs stopped early while other browsers were running. The stop itself was not reproduced and its cause is not established (docs/RESPONSIVE_AND_ACCESSIBILITY.md, "WebKit runs that stopped early").
 - `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.
diff --git a/README.md b/README.md
index 807b2e3..f5b33d4 100644
--- a/README.md
+++ b/README.md
@@ -87,7 +87,7 @@ More detail: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) an
 
 ## Deployment
 
-The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
+Live site: <https://filesure-company-story-silk.vercel.app/>. It is a static build of `dist/`, hosted on Vercel. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
 
 ## Known limitations
 
@@ -100,7 +100,7 @@ The site is a static build of `dist/`. It has not been deployed yet. See [docs/D
 
 ## How AI tools were used
 
-The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually run. Development transcripts are not part of this repository.
+The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually run. The Claude Code conversations are in [ai-chats/](ai-chats/INDEX.md). They are copies with privacy redactions, not the unedited originals, and they stop on 26 December 2026 at 21:47 IST.
 
 ## Documents
 
diff --git a/docs/ACCEPTANCE_CRITERIA.md b/docs/ACCEPTANCE_CRITERIA.md
index 8c5e3c7..d627b64 100644
--- a/docs/ACCEPTANCE_CRITERIA.md
+++ b/docs/ACCEPTANCE_CRITERIA.md
@@ -1,6 +1,6 @@
 # Acceptance criteria
 
-Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
+Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built and [deployed](https://filesure-company-story-silk.vercel.app/). Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
 
 ## Comprehension
 
@@ -56,7 +56,7 @@ Criteria: draft 1 (Phase 1), to be revised once the brief is read. The applicati
 
 ## State at Phase 12
 
-As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.
+As of 25 December 2026, with U5, U6, R2 and R3 updated on 26 December. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.
 
 | ID | State | Evidence and gaps |
 |---|---|---|
@@ -75,6 +75,6 @@ As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by
 | U7 | Met in Edge | No console errors or warnings in browser checks; reduced-motion rule in place |
 | U8 | Met | Unit-tested formatting |
 | R1 | Met | Results in [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) |
-| R2 | Not met | Not deployed. Vercel configuration is ready |
+| R2 | Met, with one difference | <https://filesure-company-story-silk.vercel.app/> opens without sign-in in a fresh browser session. The first deployment's files were identical to the tested build. The current one adds 28 unused style rules, because Tailwind also reads `ai-chats/`; page text and screenshots at 390 and 1280px matched the tested build |
 | R3 | Met | `README.md`, written in Phase 14 |
 | R4 | Met | Stated in the opening and footer |
diff --git a/docs/ASSIGNMENT_COMPLIANCE.md b/docs/ASSIGNMENT_COMPLIANCE.md
index 2913fb8..84bb891 100644
--- a/docs/ASSIGNMENT_COMPLIANCE.md
+++ b/docs/ASSIGNMENT_COMPLIANCE.md
@@ -2,7 +2,7 @@
 
 Checked 25 December 2026 against the first commit.
 
-Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.
+Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, the page has been checked in Firefox and WebKit, and it has been deployed to a [public address](https://filesure-company-story-silk.vercel.app/). Still outstanding: the brief, a real phone and a screen reader. The tables and lists below are the original check, so what they say about the README, Lighthouse, Firefox and deployment is out of date. Current states are in [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md#state-at-phase-12).
 
 ## The brief has not been reviewed
 
diff --git a/docs/DEPLOYMENT.md b/docs/DEPLOYMENT.md
index 202b8d6..9085cad 100644
--- a/docs/DEPLOYMENT.md
+++ b/docs/DEPLOYMENT.md
@@ -1,6 +1,6 @@
 # Deployment
 
-Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author's approval.
+Status: **deployed** on **Vercel** at <https://filesure-company-story-silk.vercel.app/>, 26 December 2026. The configuration is in [`vercel.json`](../vercel.json). A push to `main` on GitHub was followed by a new deployment, as in Route A below.
 
 ## What is deployed
 
@@ -21,7 +21,7 @@ A static build. There is no server code, database, login or environment variable
 
 The development preview (`design-system.html`) is not part of the build. `vite.config.ts` builds only `index.html`. Check that `dist/` contains no `design-system` file after every build.
 
-## Steps (when approved)
+## Steps
 
 1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.
 2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
@@ -46,7 +46,7 @@ Use the production address for the submission. Preview addresses can ask visitor
 
 ## Headers
 
-`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:
+`vercel.json` sets these on every response. All three were present on the live site on 26 December 2026. Verify them after each deployment, for example with `curl -I <address>`:
 
 - `X-Content-Type-Options: nosniff`
 - `Referrer-Policy: strict-origin-when-cross-origin`
diff --git a/docs/FINAL_QA_CHECKLIST.md b/docs/FINAL_QA_CHECKLIST.md
index dc2cf43..ffc2259 100644
--- a/docs/FINAL_QA_CHECKLIST.md
+++ b/docs/FINAL_QA_CHECKLIST.md
@@ -2,7 +2,19 @@
 
 Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.
 
-Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
+Status key: the boxes are left empty so that the list can be reused. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
+
+**Partial run, 26 December 2026.** Automated, in fresh headless Edge 159 sessions with no sign-in, on the live site at commit `c1e96a2`. These lines passed:
+
+- **Access:** opens without authentication; page title; unknown path; static files; `/design-system.html` returns 404.
+- **Headers and indexing:** all four lines.
+- **Figures and filings:** the headline's profit and revenue sentence; "Showing 19 of 19 records".
+- **Navigation:** direct link to S1171; link to the unknown filing S9999.
+- **Layout:** no sideways scroll at 320, 390, 430, 768, 1024, 1280 and 1920px wide, or at 844×390. The headline and the count of things to verify fit the first screen at 320×568, 360×640, 375×667 and 390×844.
+- **Console and assets:** no errors or warnings after loading and scrolling (choosing a year was not part of this run); no request to another host; no failed asset; chart code not requested at load at 390×844.
+- **Privacy:** the page states that it is not an official FileSure page.
+
+The other lines have not been run against the live site. No physical phone or screen reader was used.
 
 Record: the URL, the commit hash, the date, the browser and version, and the result of each line.
 
diff --git a/docs/PRODUCT_REQUIREMENTS.md b/docs/PRODUCT_REQUIREMENTS.md
index af1786b..39d3a61 100644
--- a/docs/PRODUCT_REQUIREMENTS.md
+++ b/docs/PRODUCT_REQUIREMENTS.md
@@ -104,5 +104,5 @@ Not used: animation and 3D libraries. Motion is minimal and CSS is enough.
 1. What does the brief require? (Please paste or save it.)
 2. When did the 72-hour window start?
 3. Can you share screenshots of filesure.in: home, About, one company page including its financials?
-4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
+4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)? Answered on 26 December 2026: Vercel.
 5. Does "profit" mean profit after tax? Default: label it "Profit" and do not say which.
diff --git a/docs/SECURITY_AND_PRIVACY_AUDIT.md b/docs/SECURITY_AND_PRIVACY_AUDIT.md
index bc063aa..764c8f0 100644
--- a/docs/SECURITY_AND_PRIVACY_AUDIT.md
+++ b/docs/SECURITY_AND_PRIVACY_AUDIT.md
@@ -2,6 +2,8 @@
 
 Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.
 
+Updated the same day, after deployment and after the AI conversations were added: the searches of commits and files were repeated, and the live site's headers were checked.
+
 This is not a penetration test, and the pattern scans below are not exhaustive.
 
 ## Scope and method
@@ -19,12 +21,12 @@ This is not a penetration test, and the pattern scans below are not exhaustive.
 | Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
 | Personal email addresses | **None found**, in file content or commit metadata |
 | Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
-| Local machine paths (`C:\Users…`) in content | **None found** |
+| Local user folder paths in content | **None found** (see F4) |
 | `.env` or environment files | **None present**; `.gitignore` excludes them |
 | Runtime network calls, storage, cookies, analytics | **None** |
 | Development-only page in the production build | **Not present** |
 | Source maps in the production build | **None** |
-| AI development transcripts | Not included in this repository |
+| AI development transcripts | Included in `ai-chats/` as copies with privacy redactions. What was changed is listed in [INDEX.md](../ai-chats/INDEX.md) |
 
 ## Findings
 
@@ -55,7 +57,7 @@ Ratings: **High** must be resolved before release. **Medium** should be resolved
 ### F4. Local paths and machine details
 
 - **Where:** every commit and the working tree.
-- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
+- **Result:** no user-directory names in any tracked content. The text `C:\Users` appears without a user name in the AI conversations, for example in search patterns.
 - **Status:** clear.
 
 ### F5. Build output and ignored folders
@@ -75,13 +77,13 @@ Ratings: **High** must be resolved before release. **Medium** should be resolved
 | External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
 | Analytics and third-party scripts | None |
 | Source maps | Not published |
-| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
+| Headers | Set in `vercel.json`. All three were present on the live site on 26 December 2026. See [DEPLOYMENT.md](DEPLOYMENT.md#headers) |
 | Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |
 
 ## Limits
 
 - Pattern matching can miss a secret or identifier written in an unusual form.
-- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
+- Response headers and the host's behaviour can change with each deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
 - No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.
 
 No finding is open.
diff --git a/docs/TECHNICAL_ARCHITECTURE.md b/docs/TECHNICAL_ARCHITECTURE.md
index 82f4d39..256d940 100644
--- a/docs/TECHNICAL_ARCHITECTURE.md
+++ b/docs/TECHNICAL_ARCHITECTURE.md
@@ -95,7 +95,7 @@ The year panel once calculated margin itself (risk R3); since Phase 9 it shows t
 | Browser: design system | the preview page | `npm run dev`, then `node scripts/qa/check-preview.mjs` |
 | Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |
 
-Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
+Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run by hand in Phases 13 and 14 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
 
 ## 9. Responsive design and accessibility
 
@@ -112,11 +112,11 @@ Unit coverage now includes the page components, which are drawn to HTML but not
 ## 10. Build, deployment, configuration
 
 - `npm run build` runs the type check, then builds `index.html` only. `design-system.html` is a development page, served by `npm run dev`. Its source stays in `src/preview/`.
-- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts. The charts are a separate download, but the page asks for them as soon as it draws.
+- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts. The charts are a separate download, requested when the chart area nears the screen.
 - No environment variables or secrets. The page is `noindex`.
 - `npm audit` reports no vulnerabilities.
-- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
-- Developed on Node 24.19; no version is pinned in `package.json`.
+- Deployed on Vercel at <https://filesure-company-story-silk.vercel.app/>. `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
+- Developed on Node 24.19.
 
 ### Performance, measured
 
@@ -149,6 +149,5 @@ Found while fixing: a loan registration with an unreadable date stopped the whol
 ### Optional
 
 - Component interaction tests, and an npm script that builds, serves and runs the browser checks.
-- A deployment.
 - Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
 - Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
```

---

### 2972. Tool result

*2026-12-26 22:18:19 IST · saved record 8201*

Tool: **Bash** · call `[TOOL CALL 0901]`

<!-- copy line=8201 part=0.0 field="result" bytes=2645 fenced=1 -->
```text
--- status
 M PROJECT_PROGRESS.md
 M README.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DEPLOYMENT.md
 M docs/FINAL_QA_CHECKLIST.md
 M docs/PRODUCT_REQUIREMENTS.md
 M docs/SECURITY_AND_PRIVACY_AUDIT.md
 M docs/TECHNICAL_ARCHITECTURE.md
c1e96a2fe32be501a844c44e94b7628e684eb7d2
c1e96a2fe32be501a844c44e94b7628e684eb7d2
--- leftovers
PROJECT_PROGRESS.md:157:- Git repository on branch main; first commit made (local only, no remote)
docs/ACCEPTANCE_CRITERIA.md:53:| R2 | The public URL opens in a private window and matches the tested build |
docs/ACCEPTANCE_CRITERIA.md:54:| R3 | README explains data rules, assumptions, known limits and how to run it |
docs/ACCEPTANCE_CRITERIA.md:78:| R2 | Met, with one difference | <https://filesure-company-story-silk.vercel.app/> opens without sign-in in a fresh browser session. The first deployment's files were identical to the tested build. 
docs/ACCEPTANCE_CRITERIA.md:79:| R3 | Met | `README.md`, written in Phase 14 |
docs/ASSIGNMENT_COMPLIANCE.md:57:| R2, public address | **Missing: not deployed** |
docs/FINAL_QA_CHECKLIST.md:29:- [ ] `/design-system.html` returns the host's 404 page (the preview is not deployed).
docs/SECURITY_AND_PRIVACY_AUDIT.md:5:Updated the same day, after deployment and after the AI conversations were added: the searches of commits and files were repeated, and the live site's headers were checked.
docs/SECURITY_AND_PRIVACY_AUDIT.md:12:2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
docs/SECURITY_AND_PRIVACY_AUDIT.md:29:| AI development transcripts | Included in `ai-chats/` as copies with privacy redactions. What was changed is listed in [INDEX.md](../ai-chats/INDEX.md) |
docs/SECURITY_AND_PRIVACY_AUDIT.md:66:- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps, secrets or personal data. `coverage/` holds local coverage reports with source excerpts; it is not published.
docs/SECURITY_AND_PRIVACY_AUDIT.md:79:| Source maps | Not published |
docs/TECHNICAL_ARCHITECTURE.md:140:| R2 | Repeated IDs were always called "the same" | The wording follows the duplicate check |
docs/TECHNICAL_ARCHITECTURE.md:141:| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
docs/TECHNICAL_ARCHITECTURE.md:143:| R5 | Not a git repository | Initialised and committed locally |
--- private scan of added lines
none
--- links
58 relative links checked, 0 bad
--- live
HTTP/1.1 200 OK
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
```

---

### 2973. Tool result

*2026-12-26 22:18:34 IST · saved record 8202*

Tool: **Bash** · call `[TOOL CALL 0902]`

<!-- copy line=8202 part=0.0 field="result" bytes=526 fenced=1 -->
```text
> filesure-company-story@0.1.0 typecheck
> tsc -b


> filesure-company-story@0.1.0 lint
> eslint .



 Test Files  12 passed (12)
      Tests  158 passed (158)
   Start at  22:18:32
   Duration  2.25s (tests 66%, import 25%, transform 7%, worker 2%)

74/74 checks passed
 M PROJECT_PROGRESS.md
 M README.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DEPLOYMENT.md
 M docs/FINAL_QA_CHECKLIST.md
 M docs/PRODUCT_REQUIREMENTS.md
 M docs/SECURITY_AND_PRIVACY_AUDIT.md
 M docs/TECHNICAL_ARCHITECTURE.md
```

---

### 2974. Claude

*2026-12-26 22:18:39 IST · saved record 8216 · model claude-opus-5-6*

<!-- noreasoning line=8216 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2975. Claude

*2026-12-26 22:18:41 IST · saved record 8217 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0903]`

`command`:

<!-- copy line=8217 part=0 field="input:command" bytes=382 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; sed -n 19,90p docs/FINAL_QA_CHECKLIST.md; echo ----; sed -n 90,102p README.md; echo ----; sed -n 28,45p docs/DEPLOYMENT.md; echo ----; grep -niE 'redact|replaced|removed|withheld|21:47' ai-chats/INDEX.md | cut -c1-260 | head -20; echo ---; git diff --name-only -- src ai-chats public package.json vercel.json data scripts tests | wc -l; git stash list | wc -l
```

<!-- copy line=8217 part=0 field="input-rest" bytes=85 fenced=1 -->
```json
{
 "description": "Compare the recorded checklist results with the checklist lines"
}
```

---

### 2976. Claude

*2026-12-26 22:18:42 IST · saved record 8218 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0904]`

`command`:

<!-- copy line=8218 part=0 field="input:command" bytes=192 fenced=1 -->
```bash
cd "[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad"; ls -la live.mjs probe.mjs; cat live.mjs | head -120; echo; echo =====; cat probe.mjs | head -60
```

<!-- copy line=8218 part=0 field="input-rest" bytes=78 fenced=1 -->
```json
{
 "description": "Re-read what the live-site check scripts actually tested"
}
```

---

### 2977. Tool result

*2026-12-26 22:18:43 IST · saved record 8219*

Tool: **Bash** · call `[TOOL CALL 0903]`

<!-- copy line=8219 part=0.0 field="result" bytes=8433 fenced=1 -->
```text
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
----
Live site: <https://filesure-company-story-silk.vercel.app/>. It is a static build of `dist/`, hosted on Vercel. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Known limitations

- The take-home brief was not available to the author, so the page is checked against the public job posting and the project's own requirements. See [docs/ASSIGNMENT_COMPLIANCE.md](docs/ASSIGNMENT_COMPLIANCE.md).
- Tested in Microsoft Edge, with Firefox and WebKit checks run by hand. Not tested on a real phone, with a screen reader, or in Safari.
- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
- Chart tooltips follow the pointer, so they cannot be hovered onto. Their content is also in the year panel and table.
- Printing opens folded sections but not filing records.
- No accessibility conformance is claimed. Automated checks cover part of WCAG 2.2 AA.

## How AI tools were used

----
3. Confirm `dist/` contains `index.html`, `robots.txt`, `favicon.png`, `filesure-logo.png` and `assets/`, with no `design-system` file and no source maps.
4. Deploy by one of the two routes below.
5. Open the public address in a private window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
6. Record the address, the commit deployed and the results in `PROJECT_PROGRESS.md`.

### Route A: from a Git repository

1. Push the repository to GitHub, public or private.
2. In Vercel choose **Add New, Project**, then import the repository. Leave the root directory as it is.
3. Check that the settings shown match the table above; they come from `vercel.json`. Add no environment variables.
4. Deploy. Later pushes to `main` deploy again, and other branches get preview addresses.

### Route B: from this folder, without a Git host

1. `npx vercel login`, then `npx vercel` for a preview deployment. This creates a `.vercel` folder, which Git ignores.
2. Check the preview, then run `npx vercel --prod`.

Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not (Project, Settings, Deployment Protection).
----
1:# Claude Code conversations: public copies with privacy redactions
3:**These are not the unedited originals.** Personal and account details were replaced with labels before publication. The complete, unedited exports are kept privately by the author.
7:The project was built in one Claude Code conversation. These files cover it from 25 December 2026, 13:46 IST to 26 December 2026, 21:47 IST. Claude also started four helper agents for separate checks. Work after that time, including the preparation of these 
47:## What was redacted
51:| Personal email address | `[PERSONAL_EMAIL_REDACTED]` | 71 |
52:| Work email address | `[WORK_EMAIL_REDACTED]` | 17 |
53:| Work domain and work connector names | `[WORK_DOMAIN_REDACTED]`, `[WORK_CONNECTOR_REDACTED]` | 34 |
54:| Personal name from an account | `[PERSONAL_NAME_REDACTED]` | 14 |
55:| GitHub no-reply address | `[GITHUB_NOREPLY_EMAIL_REDACTED]` | 74 |
56:| Windows user folder and login name | `[LOCAL_USER_PATH_REDACTED]`, `[LOCAL_USERNAME_REDACTED]` | 1,015 |
57:| Other local folders | `[PROJECT_FOLDER]`, `[LOCAL_PATH_REDACTED]` | 1,375 |
58:| Private backup location and files | `[PRIVATE_BACKUP_PATH_REDACTED]`, `[PRIVATE_BACKUP_FILE_REDACTED]` | 33 |
59:| Unrelated personal files and projects | `[PERSONAL_FILE_REDACTED]`, `[OTHER_PROJECT_REDACTED]` | 43 |
60:| Session, account, request and other identifiers | `[SESSION_IDENTIFIER_REDACTED]`, `[ACCOUNT_IDENTIFIER_REDACTED]`, `[REQUEST_IDENTIFIER_REDACTED]`, `[IDENTIFIER_REDACTED]` | 832 |
67:- **Three images withheld:** records 161, 163 and 165 showed pages of FileSure's own sample report, which carries a confidentiality notice. A note marks each place.
85:| Screenshots (3 of the main ones withheld) | 88 | 0 | 2 | 0 | 0 |
---
0
0
```

---

### 2978. Tool result

*2026-12-26 22:18:43 IST · saved record 8226*

Tool: **Bash** · call `[TOOL CALL 0904]`

<!-- copy line=8226 part=0.0 field="result" bytes=5675 fenced=1 -->
```text
-rw-r--r-- 1 [WINDOWS USERNAME REDACTED] 197121 2960 Dec 26 22:15 live.mjs
-rw-r--r-- 1 [WINDOWS USERNAME REDACTED] 197121 2524 Dec 26 22:13 probe.mjs
import { createRequire } from 'module'; const { chromium } = createRequire('[PROJECT FOLDER]/package.json')('playwright-core'); const U='https://filesure-company-story-silk.vercel.app'
const ok=(n,v,x='')=>console.log(v?'PASS':'FAIL',n,x)
const r=await fetch(U+'/'), h=r.headers, html=await r.text(); ok('200 no sign-in',r.status===200); for (const k of ['x-content-type-options','referrer-policy','x-frame-options','x-robots-tag']) console.log('  ',k,h.get(k)); ok('noindex',/name="robots" content="noindex"/.test(html))
for (const p of ['/favicon.png','/filesure-logo.png','/robots.txt','/no-such-page','/design-system.html','/ai-chats/INDEX.md']) { const q=await fetch(U+p); console.log('  ',p,q.status,q.headers.get('content-type'),p==='/robots.txt'?JSON.stringify(await q.text()):'') }
const b=await chromium.launch({channel:'msedge'}); console.log('Edge',b.version())
const run=async(w,hh)=>{ const c=await b.newContext({viewport:{width:w,height:hh}}), p=await c.newPage(), e=[], hosts=new Set(), bad=[]; p.on('console',m=>['error','warning'].includes(m.type())&&e.push(m.text())); p.on('pageerror',x=>e.push(String(x))); p.on('request',q=>hosts.add(new URL(q.url()).host)); p.on('response',q=>q.status()>=400&&bad.push(q.url()))
 await p.goto(U,{waitUntil:'networkidle'}); const chartsAtLoad=await p.evaluate(()=>performance.getEntriesByType('resource').some(x=>/Charts-/.test(x.name)))
 await p.locator('#money').scrollIntoViewIfNeeded(); for(let y=0;y<14000;y+=700){await p.evaluate(v=>scrollTo(0,v),y);await p.waitForTimeout(40)}; await p.waitForTimeout(1200)
 const t=await p.evaluate(()=>({side:document.documentElement.scrollWidth>innerWidth,svg:document.querySelectorAll('svg.recharts-surface').length,text:document.body.innerText,title:document.title}))
 ok(`${w}x${hh} no console errors or warnings`,!e.length,e.join('|').slice(0,200)); ok(`${w} no failed assets`,!bad.length,bad.join()); ok(`${w} no sideways scroll`,!t.side); ok(`${w} headline`,/In 2024-25 it made ₹1\.02 crore profit on ₹11\.25 crore of revenue\./.test(t.text)); ok(`${w} 19 of 19`,/19 of 19 records/.test(t.text)); ok(`${w} not official notice`,/not an official FileSure page/i.test(t.text)); console.log('   hosts',[...hosts],'charts at load',chartsAtLoad,'charts drawn',t.svg,'title',t.title); await c.close() }
await Promise.all([[320,568],[390,844],[430,932],[768,1024],[844,390],[1024,768],[1280,800],[1920,1080]].map(a=>run(...a)))
const p=await(await b.newContext({viewport:{width:1280,height:800}})).newPage(); await p.goto(U+'/#filing-S1171',{waitUntil:'networkidle'}); await p.waitForTimeout(800); ok('direct link opens S1171',await p.evaluate(()=>/2022-12-15/.test(document.body.innerText)&&scrollY>1000))
await p.goto('about:blank'); await p.goto(U+'/#filing-S9999',{waitUntil:'networkidle'}); await p.waitForTimeout(800); console.log('   unknown filing text:',await p.evaluate(()=>(document.body.innerText.match(/.*S9999.*/)||[''])[0]))
await b.close()

=====
import { createRequire } from 'module'
const { chromium } = createRequire('[PROJECT FOLDER]/package.json')('playwright-core'); const U='https://filesure-company-story-silk.vercel.app/'
const b = await chromium.launch({ channel:'msedge' })
const p = await (await b.newContext({viewport:{width:1280,height:800}})).newPage(); await p.goto(U,{waitUntil:'networkidle'})
console.log('title',await p.title()); console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('h1,h2,h3')].map(h=>h.tagName+' '+h.innerText.trim()+' #'+(h.closest('[id]')?.id||'')))))
console.log('ids',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('[id]')].map(x=>x.id).filter(x=>!/^(:|recharts|_)/.test(x)).slice(0,90))))
console.log('in-page links',JSON.stringify(await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.innerText.trim().replace(/\s+/g,' ')+' -> '+a.getAttribute('href')))].slice(0,60))))
for (const [w,h] of [[320,568],[360,640],[375,667],[390,844]]) { const q=await (await b.newContext({viewport:{width:w,height:h}})).newPage(); await q.goto(U,{waitUntil:'networkidle'})
 console.log(w+'x'+h,await q.evaluate(()=>{const e=[...document.querySelectorAll('p,span,div')].filter(x=>/need verification and 1 year of accounts is missing/.test(x.innerText)&&x.getClientRects().length).sort((a,b)=>a.innerText.length-b.innerText.length)[0];const l=[...document.querySelectorAll('a')].find(a=>/See what needs verification/.test(a.innerText)&&a.getClientRects().length);return {sentenceEnds:Math.round(e.getBoundingClientRect().bottom),linkEnds:Math.round(l.getBoundingClientRect().bottom),screen:innerHeight}})) }
for (const r of ['finding','2023-24']) { }
const q=await (await b.newContext({viewport:{width:390,height:844}})).newPage(); await q.goto(U,{waitUntil:'networkidle'}); await q.locator('a',{hasText:'See what needs verification'}).first().click(); await q.waitForTimeout(700); console.log('after tapping: url',q.url(),'| scroll',await q.evaluate(()=>Math.round(scrollY)))
await b.close()
for (const f of ['12-phase-11-application-integration.md','04-phase-05-ux-architecture.md','15-phase-13-quality-assurance-continued.md']) { const t=await (await fetch('https://github.com/kirteebhat/filesure-company-story/blob/main/ai-chats/claude-code-main/'+f)).text(); console.log(f,'page bytes',t.length,'rendered text',/A correction to my last report|STORYTELLING UX|continue working/.test(t),'too big note',/too big|can.t show|Sorry about that|truncated/i.test(t)) }
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 2979. Claude

*2026-12-26 22:18:52 IST · saved record 8229 · model claude-opus-5-6*

<!-- noreasoning line=8229 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2980. Claude

*2026-12-26 22:18:54 IST · saved record 8230 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0905]`

`command`:

<!-- copy line=8230 part=0 field="input:command" bytes=345 fenced=1 -->
```bash
cd "[PROJECT FOLDER]"; f=ai-chats/claude-code-main/12-phase-11-application-integration.md; grep -nE 'cut off at the bottom of the first screen|320px, 360px, 375px|A correction to my last report' $f | cut -c1-330; grep -nE '495|158/158|158 unit' PROJECT_PROGRESS.md | cut -c1-200 | head; git status --short | wc -l; git rev-parse HEAD origin/main
```

<!-- copy line=8230 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Confirm the video example's line numbers and final repository state"
}
```

---

### 2981. Tool result

*2026-12-26 22:18:54 IST · saved record 8231*

Tool: **Bash** · call `[TOOL CALL 0905]`

<!-- copy line=8231 part=0.0 field="result" bytes=1229 fenced=1 -->
```text
7561:- On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen.
7593:   - Check the first screen at 320px, 360px, 375px and 390px.
10402:1. **Fix the 390px mobile opening** - Ensure the complete missing-data sentence is visible and not clipped. - Check the first screen at 320px, 360px, 375px and 390px. - Preserve the approved visual hierarchy and spacing.
11523:**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px.
252:Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifi
254:Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm a
256:Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build
9
c1e96a2fe32be501a844c44e94b7628e684eb7d2
c1e96a2fe32be501a844c44e94b7628e684eb7d2
```

---

### 2982. Claude

*2026-12-26 22:19:01 IST · saved record 8233 · model claude-opus-5-6*

<!-- noreasoning line=8233 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2983. Claude

*2026-12-26 22:20:02 IST · saved record 8234 · model claude-opus-5-6*

<!-- copy line=8234 part=0 field="text" bytes=26016 fenced=1 -->
```text
Written for: FileSure's reviewers and developers opening the repository. The video notes are for you.

The documentation corrections are done locally. After the edits, type check and lint passed, along with 158/158 unit tests and the 74/74 data audit. All 58 relative links in the documents work, and the added lines contain no private information.

## 1. Files changed

Nine files, all documentation: `README.md`, `PROJECT_PROGRESS.md`, and these seven in `docs/`:
- `ACCEPTANCE_CRITERIA.md`
- `ASSIGNMENT_COMPLIANCE.md`
- `DEPLOYMENT.md`
- `FINAL_QA_CHECKLIST.md`
- `PRODUCT_REQUIREMENTS.md`
- `SECURITY_AND_PRIVACY_AUDIT.md`
- `TECHNICAL_ARCHITECTURE.md`

## 2. Important corrections

| File | Before | After |
|---|---|---|
| README | "It has not been deployed yet" | Live site link, hosted on Vercel |
| README | "Development transcripts are not part of this repository" | Links `ai-chats/` and says they are redacted copies, not the originals |
| Progress | Phases 12–14 "committed locally"; Phase 14 "Not pushed, not deployed"; Phase 15 "on hold" | Committed, pushed and deployed; Phase 15 in progress, with a short new section |
| Deployment | "not deployed… has not been run on Vercel" | Deployed; the three headers were seen on the live site |
| QA checklist | "Nothing here has been run against a deployment" | Lists the lines that passed live and says the rest were not run; the boxes stay empty |
| Security audit | Transcripts "not included"; headers "not verifiable until deployed"; no `C:\Users` text anywhere | Redacted copies included; headers seen live; `C:\Users` appears in the chats, but without a user name |
| Acceptance criteria | R2 (public address) "Not met" | "Met, with one difference": 28 unused style rules |
| Compliance | Deployment "still outstanding" | Deployed; the brief, a real phone and a screen reader are still outstanding |
| Architecture | "Not deployed"; charts load "as soon as it draws"; no Node version pinned; Firefox, WebKit and Lighthouse run once, in Phase 13 | Deployed; charts load when their area nears the screen; the wrong Node statement is removed; run in Phases 13 and 14 |
| Requirements | Hosting question left open | Answered: Vercel |

- **Beyond your four topics:** three of the architecture corrections (chart loading, Node version, browser test runs) were also demonstrably wrong, so I fixed them.
- **R2 is this project's own criterion,** not a FileSure requirement. Please check you agree with "Met, with one difference".

## 3. Remaining outdated or uncertain statements

- **README, Known limitations:** "The take-home brief was not available to the author". I never could read the brief, but I don't know whether you have. If you have, this line is false.
- **Other "brief not read" statements** remain in several documents for the same reason.
- **Kept as dated history:** the original tables in the compliance check (including "Missing: not deployed"), "local only, no remote" in an early progress entry, and "committed locally" in an architecture risk table.
- **Deployed commit:** the checklist says the live site is at `c1e96a2`. I inferred that from the site changing after that push; I did not see it in Vercel.
- **AI chat exports:** they stop at 21:47 IST on 26 December, so this work is not in them.

## 4. Video: the AI section (about 1 minute)

**Show**, from the public copy `ai-chats/claude-code-main/12-phase-11-application-integration.md`:
- **Line 7561:** Claude's report lists the cut-off sentence as a limitation on a 390px phone.
- **Line 7593:** your request to check 320, 360, 375 and 390px.
- **Line 11523:** "A correction to my last report… at all four phone widths, not only 390px."
- **The live page** at 360×640.

**Points to make in your own words:**
- Claude found the problem and told me about it, but called it a limitation at one phone size.
- I didn't accept that. I asked for a fix and for checks at four widths.
- The wider check showed the first report had understated it: the sentence was off the first screen at all four.
- It matters because that sentence tells readers a year of accounts is missing.
- The fix moved it directly under the headline figures. On a 360×640 screen, it went from ending at 944px, below the screen, to 541px.
- What I took from it: ask how widely a problem was checked, not just whether it was found.

**Testing, in the closing section:**
- **Completed, automated:** 158 unit tests, 74 data checks and 495 browser checks in Edge. Firefox and WebKit were also run; a few of their checks failed, and we traced those to the test tools.
- **Not done:** a physical phone, a screen reader and Safari itself. The phone sizes were simulated in a desktop browser.

The rest of the approved five-minute structure is unchanged.

## 5. Confirmation

I made no commit, push or deployment. Local `main` and GitHub are both still at `c1e96a2`, and the nine files are uncommitted. Source code, styling, data, tests and `ai-chats/` are untouched.

## 6. Complete Git diff

~~~diff
diff --git a/PROJECT_PROGRESS.md b/PROJECT_PROGRESS.md
index b33275c..b2a7197 100644
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
@@ -52,20 +52,28 @@ Technical
 | Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
 | 10 | Data quality, anomaly detection and source traceability | Approved; committed |
 | 11 | Full application integration | Approved; committed |
-| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
-| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
-| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
-| 15 | Titles not yet provided | Not started; Phase 15 on hold |
+| 12 | Responsive design and accessibility | Approved; committed. Real phone check: Not yet done. Windows Narrator check: Not yet done |
+| 13 | Quality assurance, usability and regression testing | Approved; committed |
+| 14 | Final polish, performance and deployment preparation | Approved; committed with final corrections. Pushed and deployed afterwards, in Phase 15 |
+| 15 | Final documentation, assignment compliance and submission preparation | In progress |
 
 ## Assignment compliance (25 Dec 2026)
 
 - docs/ASSIGNMENT_COMPLIANCE.md
 - The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
-- Missing for submission: brief review, deployment, device and screen reader testing
+- Missing for submission at that date: brief review, deployment, device and screen reader testing. Deployed since, on 26 December 2026
+
+## Phase 15 so far
+
+- Repository published on 26 December 2026: https://github.com/kirteebhat/filesure-company-story
+- Deployed on Vercel: https://filesure-company-story-silk.vercel.app/. The first deployment was checked against the local build of `ce37f6b`; the files were identical
+- AI conversations added in `ai-chats/` (`c1e96a2`), as copies with privacy redactions. That push deployed again. The style sheet grew from 37 to 41 KB, because Tailwind also reads those files and added 28 unused rules. Page text and screenshots at 390 and 1280px matched the earlier build
+- Part of the deployment checklist was run on the live site (docs/FINAL_QA_CHECKLIST.md)
+- Not done: real phone, screen reader
 
 ## Phase 14 output
 
-Preparation for deployment. Nothing is deployed, pushed or made public.
+Preparation for deployment. Nothing was deployed, pushed or made public during this phase.
 
 - Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
 - Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
@@ -74,7 +82,7 @@ Preparation for deployment. Nothing is deployed, pushed or made public.
 - Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
 - New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
 - Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
-- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
+- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel in this phase. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
 - `noindex` stays: the page is shared by direct link
 
 ## Phase 13 output
@@ -234,7 +242,6 @@ After review (approved)
 
 - Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
 - filesure.in company page, About page and navigation not seen.
-- Not deployed.
 - Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
 - Two WebKit journey runs stopped early while other browsers were running. The stop itself was not reproduced and its cause is not established (docs/RESPONSIVE_AND_ACCESSIBILITY.md, "WebKit runs that stopped early").
 - `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.
diff --git a/README.md b/README.md
index 807b2e3..f5b33d4 100644
--- a/README.md
+++ b/README.md
@@ -87,7 +87,7 @@ More detail: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) an
 
 ## Deployment
 
-The site is a static build of `dist/`. It has not been deployed yet. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
+Live site: <https://filesure-company-story-silk.vercel.app/>. It is a static build of `dist/`, hosted on Vercel. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
 
 ## Known limitations
 
@@ -100,7 +100,7 @@ The site is a static build of `dist/`. It has not been deployed yet. See [docs/D
 
 ## How AI tools were used
 
-The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually run. Development transcripts are not part of this repository.
+The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fixtures/expected.py`), and browser results were recorded only when the checks had actually run. The Claude Code conversations are in [ai-chats/](ai-chats/INDEX.md). They are copies with privacy redactions, not the unedited originals, and they stop on 26 December 2026 at 21:47 IST.
 
 ## Documents
 
diff --git a/docs/ACCEPTANCE_CRITERIA.md b/docs/ACCEPTANCE_CRITERIA.md
index 8c5e3c7..d627b64 100644
--- a/docs/ACCEPTANCE_CRITERIA.md
+++ b/docs/ACCEPTANCE_CRITERIA.md
@@ -1,6 +1,6 @@
 # Acceptance criteria
 
-Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
+Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built and [deployed](https://filesure-company-story-silk.vercel.app/). Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
 
 ## Comprehension
 
@@ -56,7 +56,7 @@ Criteria: draft 1 (Phase 1), to be revised once the brief is read. The applicati
 
 ## State at Phase 12
 
-As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.
+As of 25 December 2026, with U5, U6, R2 and R3 updated on 26 December. "Browser checks" are the scripts in `scripts/qa`, run by hand in headless Microsoft Edge.
 
 | ID | State | Evidence and gaps |
 |---|---|---|
@@ -75,6 +75,6 @@ As of 25 December 2026. "Browser checks" are the scripts in `scripts/qa`, run by
 | U7 | Met in Edge | No console errors or warnings in browser checks; reduced-motion rule in place |
 | U8 | Met | Unit-tested formatting |
 | R1 | Met | Results in [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) |
-| R2 | Not met | Not deployed. Vercel configuration is ready |
+| R2 | Met, with one difference | <https://filesure-company-story-silk.vercel.app/> opens without sign-in in a fresh browser session. The first deployment's files were identical to the tested build. The current one adds 28 unused style rules, because Tailwind also reads `ai-chats/`; page text and screenshots at 390 and 1280px matched the tested build |
 | R3 | Met | `README.md`, written in Phase 14 |
 | R4 | Met | Stated in the opening and footer |
diff --git a/docs/ASSIGNMENT_COMPLIANCE.md b/docs/ASSIGNMENT_COMPLIANCE.md
index 2913fb8..84bb891 100644
--- a/docs/ASSIGNMENT_COMPLIANCE.md
+++ b/docs/ASSIGNMENT_COMPLIANCE.md
@@ -2,7 +2,7 @@
 
 Checked 25 December 2026 against the first commit.
 
-Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.
+Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, the page has been checked in Firefox and WebKit, and it has been deployed to a [public address](https://filesure-company-story-silk.vercel.app/). Still outstanding: the brief, a real phone and a screen reader. The tables and lists below are the original check, so what they say about the README, Lighthouse, Firefox and deployment is out of date. Current states are in [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md#state-at-phase-12).
 
 ## The brief has not been reviewed
 
diff --git a/docs/DEPLOYMENT.md b/docs/DEPLOYMENT.md
index 202b8d6..9085cad 100644
--- a/docs/DEPLOYMENT.md
+++ b/docs/DEPLOYMENT.md
@@ -1,6 +1,6 @@
 # Deployment
 
-Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author's approval.
+Status: **deployed** on **Vercel** at <https://filesure-company-story-silk.vercel.app/>, 26 December 2026. The configuration is in [`vercel.json`](../vercel.json). A push to `main` on GitHub was followed by a new deployment, as in Route A below.
 
 ## What is deployed
 
@@ -21,7 +21,7 @@ A static build. There is no server code, database, login or environment variable
 
 The development preview (`design-system.html`) is not part of the build. `vite.config.ts` builds only `index.html`. Check that `dist/` contains no `design-system` file after every build.
 
-## Steps (when approved)
+## Steps
 
 1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.
 2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
@@ -46,7 +46,7 @@ Use the production address for the submission. Preview addresses can ask visitor
 
 ## Headers
 
-`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:
+`vercel.json` sets these on every response. All three were present on the live site on 26 December 2026. Verify them after each deployment, for example with `curl -I <address>`:
 
 - `X-Content-Type-Options: nosniff`
 - `Referrer-Policy: strict-origin-when-cross-origin`
diff --git a/docs/FINAL_QA_CHECKLIST.md b/docs/FINAL_QA_CHECKLIST.md
index dc2cf43..ffc2259 100644
--- a/docs/FINAL_QA_CHECKLIST.md
+++ b/docs/FINAL_QA_CHECKLIST.md
@@ -2,7 +2,19 @@
 
 Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.
 
-Status key: `[ ]` not yet run against a deployment. Nothing here has been run against a deployment yet. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
+Status key: the boxes are left empty so that the list can be reused. Local preview results are in `PROJECT_PROGRESS.md`; they do not replace this checklist.
+
+**Partial run, 26 December 2026.** Automated, in fresh headless Edge 159 sessions with no sign-in, on the live site at commit `c1e96a2`. These lines passed:
+
+- **Access:** opens without authentication; page title; unknown path; static files; `/design-system.html` returns 404.
+- **Headers and indexing:** all four lines.
+- **Figures and filings:** the headline's profit and revenue sentence; "Showing 19 of 19 records".
+- **Navigation:** direct link to S1171; link to the unknown filing S9999.
+- **Layout:** no sideways scroll at 320, 390, 430, 768, 1024, 1280 and 1920px wide, or at 844×390. The headline and the count of things to verify fit the first screen at 320×568, 360×640, 375×667 and 390×844.
+- **Console and assets:** no errors or warnings after loading and scrolling (choosing a year was not part of this run); no request to another host; no failed asset; chart code not requested at load at 390×844.
+- **Privacy:** the page states that it is not an official FileSure page.
+
+The other lines have not been run against the live site. No physical phone or screen reader was used.
 
 Record: the URL, the commit hash, the date, the browser and version, and the result of each line.
 
diff --git a/docs/PRODUCT_REQUIREMENTS.md b/docs/PRODUCT_REQUIREMENTS.md
index af1786b..39d3a61 100644
--- a/docs/PRODUCT_REQUIREMENTS.md
+++ b/docs/PRODUCT_REQUIREMENTS.md
@@ -104,5 +104,5 @@ Not used: animation and 3D libraries. Motion is minimal and CSS is enough.
 1. What does the brief require? (Please paste or save it.)
 2. When did the 72-hour window start?
 3. Can you share screenshots of filesure.in: home, About, one company page including its financials?
-4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
+4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)? Answered on 26 December 2026: Vercel.
 5. Does "profit" mean profit after tax? Default: label it "Profit" and do not say which.
diff --git a/docs/SECURITY_AND_PRIVACY_AUDIT.md b/docs/SECURITY_AND_PRIVACY_AUDIT.md
index bc063aa..764c8f0 100644
--- a/docs/SECURITY_AND_PRIVACY_AUDIT.md
+++ b/docs/SECURITY_AND_PRIVACY_AUDIT.md
@@ -2,6 +2,8 @@
 
 Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.
 
+Updated the same day, after deployment and after the AI conversations were added: the searches of commits and files were repeated, and the live site's headers were checked.
+
 This is not a penetration test, and the pattern scans below are not exhaustive.
 
 ## Scope and method
@@ -19,12 +21,12 @@ This is not a penetration test, and the pattern scans below are not exhaustive.
 | Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
 | Personal email addresses | **None found**, in file content or commit metadata |
 | Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
-| Local machine paths (`C:\Users…`) in content | **None found** |
+| Local user folder paths in content | **None found** (see F4) |
 | `.env` or environment files | **None present**; `.gitignore` excludes them |
 | Runtime network calls, storage, cookies, analytics | **None** |
 | Development-only page in the production build | **Not present** |
 | Source maps in the production build | **None** |
-| AI development transcripts | Not included in this repository |
+| AI development transcripts | Included in `ai-chats/` as copies with privacy redactions. What was changed is listed in [INDEX.md](../ai-chats/INDEX.md) |
 
 ## Findings
 
@@ -55,7 +57,7 @@ Ratings: **High** must be resolved before release. **Medium** should be resolved
 ### F4. Local paths and machine details
 
 - **Where:** every commit and the working tree.
-- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
+- **Result:** no user-directory names in any tracked content. The text `C:\Users` appears without a user name in the AI conversations, for example in search patterns.
 - **Status:** clear.
 
 ### F5. Build output and ignored folders
@@ -75,13 +77,13 @@ Ratings: **High** must be resolved before release. **Medium** should be resolved
 | External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
 | Analytics and third-party scripts | None |
 | Source maps | Not published |
-| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
+| Headers | Set in `vercel.json`. All three were present on the live site on 26 December 2026. See [DEPLOYMENT.md](DEPLOYMENT.md#headers) |
 | Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |
 
 ## Limits
 
 - Pattern matching can miss a secret or identifier written in an unusual form.
-- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
+- Response headers and the host's behaviour can change with each deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
 - No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.
 
 No finding is open.
diff --git a/docs/TECHNICAL_ARCHITECTURE.md b/docs/TECHNICAL_ARCHITECTURE.md
index 82f4d39..256d940 100644
--- a/docs/TECHNICAL_ARCHITECTURE.md
+++ b/docs/TECHNICAL_ARCHITECTURE.md
@@ -95,7 +95,7 @@ The year panel once calculated margin itself (risk R3); since Phase 9 it shows t
 | Browser: design system | the preview page | `npm run dev`, then `node scripts/qa/check-preview.mjs` |
 | Audit | dataset findings (74 checks) | `python scripts/audit/verify.py` |
 
-Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
+Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run by hand in Phases 13 and 14 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
 
 ## 9. Responsive design and accessibility
 
@@ -112,11 +112,11 @@ Unit coverage now includes the page components, which are drawn to HTML but not
 ## 10. Build, deployment, configuration
 
 - `npm run build` runs the type check, then builds `index.html` only. `design-system.html` is a development page, served by `npm run dev`. Its source stays in `src/preview/`.
-- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts. The charts are a separate download, but the page asks for them as soon as it draws.
+- Gzipped JavaScript: about 98 kB for the page, plus 127 kB for charts. The charts are a separate download, requested when the chart area nears the screen.
 - No environment variables or secrets. The page is `noindex`.
 - `npm audit` reports no vulnerabilities.
-- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
-- Developed on Node 24.19; no version is pinned in `package.json`.
+- Deployed on Vercel at <https://filesure-company-story-silk.vercel.app/>. `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
+- Developed on Node 24.19.
 
 ### Performance, measured
 
@@ -149,6 +149,5 @@ Found while fixing: a loan registration with an unreadable date stopped the whol
 ### Optional
 
 - Component interaction tests, and an npm script that builds, serves and runs the browser checks.
-- A deployment.
 - Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
 - Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
~~~

I'm stopping here for your review. One question affects the README: have you read FileSure's take-home brief yourself?
```
