# Claude Code main conversation: phase 14 corrections and repository

> **Public copy with privacy redactions.** Personal details were replaced by labels in square brackets, such as `[PERSONAL_EMAIL_REDACTED]`. The rest of the message text was not rewritten. See [INDEX.md](../INDEX.md) for what was changed. The complete original is kept privately.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this public copy.
>
> Part 17 of 19, in the original order.

---

### 2440. User

*2026-12-26 19:20:40 IST · saved record 6632*

<!-- copy line=6632 part=0 field="text" bytes=3882 fenced=1 -->
```text


<pasted_content id="99dc">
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
- Inspect whether the page, test helper or browser engine causes the stall.
- Do not weaken assertions or silently increase timeouts.
- If unresolved, document it as inconclusive and retain the failure history.

## 4. Visual review

Open and inspect all six final screenshots:
- Desktop 1280px: first screen and financial section.
- Tablet 768px: first screen and financial section.
- Mobile 390px: first screen and financial section.

Confirm there are no clipping, alignment, overflow or visual regression issues.

## 5. Final verification

Run:
- Typecheck.
- Lint.
- Unit tests.
- Production build.
- Dataset audit verifier.
- Dependency audit.
- Edge journey and responsive checks.
- Firefox and WebKit checks.
- Lighthouse desktop and mobile.

Confirm:
- `filings.json` SHA-256 remains unchanged.
- Financial calculations and anomaly classifications remain unchanged.
- Chart lazy loading works.
- `noindex` remains configured.
- No private information remains in the current tree or reachable Git history.

## 6. Stop before deployment

Prepare the Vercel deployment configuration and instructions, but do not deploy yet.

Do not:
- Push to GitHub.
- Create a public repository.
- Change repository visibility.
- Create a hosting account.
- Deploy publicly.
- Start Phase 15.

Return:
- Old and new commit hashes.
- Confirmation of Git history cleanup.
- Confirmation of author/committer metadata.
- Files cleaned.
- WebKit investigation outcome.
- Screenshot review findings.
- Full test results.
- Final privacy audit results.
- Deployment readiness.

Stop and wait for my final approval.
</pasted_content id="99dc">

```

---

### 2441. Claude

*2026-12-26 19:21:18 IST · saved record 6637 · model claude-haiku-5-5*

<!-- noreasoning line=6637 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2442. Claude

*2026-12-26 19:21:18 IST · saved record 6638 · model claude-haiku-5-5*

<!-- copy line=6638 part=0 field="text" bytes=302 fenced=0 -->
This needs careful handling, because rewriting history is destructive. I'll start by confirming the repository state: remotes, commits, hashes, and where the private notes appear in each version. I'll also check which tools are available and look for the GitHub account needed for the no-reply address.

---

### 2443. Claude

*2026-12-26 19:21:19 IST · saved record 6639 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL_CALL_0824]`

`command`:

<!-- copy line=6639 part=0 field="input:command" bytes=486 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && echo "== remotes"; git remote -v; echo "== branches/tags/stash"; git branch -a; git tag; git stash list; echo "== commits"; git log --all --format='%H %h %an <%ae> | %cn <%ce> | %s'; echo "== tools"; git filter-repo --version 2>&1 | head -1; python -m git_filter_repo --version 2>&1 | head -1; gh --version 2>&1 | head -1; gh auth status 2>&1 | head -4; echo "== working tree changes"; git status --short | wc -l; echo "== refs/original"; git for-each-ref | cat
```

<!-- copy line=6639 part=0 field="input-rest" bytes=94 fenced=1 -->
```json
{
 "description": "Confirm remotes, commits, identities and available history-rewrite tools"
}
```

---

### 2444. Tool result

*2026-12-26 19:21:21 IST · saved record 6646*

Tool: **Bash** · call `[TOOL_CALL_0824]`

<!-- copy line=6646 part=0.0 field="result" bytes=1368 fenced=1 -->
```text
== remotes
== branches/tags/stash
* main
== commits
d6ced315ab043950512847533d1ac63b0820e54d d6ced31 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | feat: improve responsive design and accessibility
728be57c54d0d780b1fe03b194f0e34b85f8f4a3 728be57 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | feat: integrate company intelligence experience
c01af2c1ce51b326b0485936f83eb3afce5d843e c01af2c Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | feat: add data quality and source traceability
630d3fef160c8058ceb44c491c944897464aa9bf 630d3fe Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | docs: update project progress and assignment compliance
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291 96b17fc Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Initial implementation: company intelligence story and financial analysis
== tools
git: 'filter-repo' is not a git command. See 'git --help'.
[LOCAL_USER_PATH_REDACTED]\AppData\Local\Python\pythoncore-3.14-64\python.exe: No module named git_filter_repo
/usr/bin/bash: line 1: gh: command not found
/usr/bin/bash: line 1: gh: command not found
== working tree changes
41
== refs/original
d6ced315ab043950512847533d1ac63b0820e54d commit	refs/heads/main
```

---

### 2445. CONTEXT RESET

*2026-12-26 19:22:29 IST · saved record 6654*

> Claude Code ran out of context here and condensed the conversation for itself. The original messages before this point are kept in full in these files.

<!-- copy line=6654 part=0 field="system" bytes=24 fenced=1 -->
```json
"Conversation compacted"
```

---

### 2446. CONTEXT-RESET SUMMARY (generated automatically, not typed by the user)

*2026-12-26 19:22:29 IST · saved record 6664*

<!-- copy line=6664 part=0 field="text" bytes=26299 fenced=1 -->
```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, Grep, PowerShell, Read, Skill, SubagentHandback, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (pronouns unstated; use they/them) is building a take-home project for FileSure (AI Builder Internship hiring task). Account email [WORK_EMAIL_REDACTED] (private; never send to external services, never write into repo files). Git identity on the machine is `Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>` (user set it; the gmail address must not be written into any repo file).

Standing rules from the pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY":
- Role: senior product designer, UX architect, frontend engineer, data engineer, accessibility specialist, QA. Product: company financial storytelling page for Tarangini Packaging Private Limited (fictional). Dataset https://careers.filesure.in/public/data/filings.json ; brief https://careers.filesure.in/project (401, never read); reference https://www.filesure.in/ (403; don't request again).
- First-time visitor understands the story in about one minute; non-experts. Production quality. Don't invent official brand colours. React, TypeScript, Vite, Tailwind, Recharts, Lucide; separated layers. No unnecessary database, auth, external AI API or backend.
- DATA INTEGRITY (verbatim): "Never invent figures, events or filing information. Never treat missing values as zero. Never silently discard original records. Never silently correct suspicious figures. Never calculate growth across incomparable or missing periods without explaining the limitation. Every important financial insight must be traceable to its underlying filing. Distinguish confirmed data inconsistencies from possible anomalies that require human verification."
- AI rule (verbatim): "Use AI as an engineering assistant, not as an authority. Verify every calculation, generated function and visual interaction. Do not claim a test passed unless it was actually executed. Do not fabricate successful deployment, test results or functionality."
- Process: phases approved one at a time; "Do not skip phases. Do not silently move into the next phase. Stop after each phase and wait for my approval. Do not replace working functionality without a reason." Maintain PROJECT_PROGRESS.md. "The final product must be something I can explain, defend and modify confidently in a live technical interview."

Global CLAUDE.md: for frontend work follow [LOCAL_PATH_REDACTED]\frontend-toolkit\FRONTEND_DESIGN_STANDARDS.md (already read); never activate paid 21st.dev features without explicit approval.

Commit attribution (latest reminder): "Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>" (PRs: "🤖 Generated with [Claude Code](https://claude.com/claude-code)"). Commit or push only when the user asks.

When handing over documents/content for others, start the message with one short line naming the audience ("Written for: ...").

**CURRENT TASK — "Phase 14 — Final Corrections and Privacy-Safe Repository Preparation"** (latest user message; full text in section 6, item 30). Approved decisions, verbatim:
1. "Rewrite Git history to remove F1, the private working notes in the first commit."
2. "Rewrite historical author and committer email metadata (F4) to use an appropriate GitHub no-reply address."
3. "Use the public author name: Kirtee Bhat."
4. "Remove internal tool/process references from: `docs/PRODUCT_REQUIREMENTS.md`, `docs/ASSIGNMENT_COMPLIANCE.md`"
5. "Keep `noindex`. This is an individual take-home submission shared by direct URL."
6. "Accept the mobile Lighthouse performance range of 80–85. Do not make risky architectural changes merely to reach 90."
7. "Vercel is the approved hosting platform for deployment preparation."

Constraints of this task, verbatim: "Preserve a local backup of the current repository state." "Ensure the backup is not added to the public repository." "Do not push or create a remote." "Do not weaken assertions or silently increase timeouts." "If unresolved, document it as inconclusive and retain the failure history." "Search the current tree for similar internal process notes and report any additional findings before removing unrelated content." "Preserve all actual assignment requirements, implementation decisions, technical information and useful project documentation." "Prepare the Vercel deployment configuration and instructions, but do not deploy yet." "Do not: - Push to GitHub. - Create a public repository. - Change repository visibility. - Create a hosting account. - Deploy publicly. - Start Phase 15." "Stop and wait for my final approval."

Older constraints still in force (history rewrite is now specifically approved as above): "Do not create a public repository or push anything without my approval." "Do not delete or overwrite existing files." "Do not delete required AI-chat evidence..." "Do not remove AI development evidence without approval." From Phase 14: "Do not include private prompts, credentials, personal machine paths or confidential internal instructions" (README); "Do not claim deployment or public accessibility until a real deployment has been completed and verified in a fresh browser session." Phase 13: "Do not modify `filings.json` unless a verified defect requires it..." "Do not weaken, remove or bypass tests merely to achieve a passing result." "Do not hide failures or silently skip checks." Committing: the user has not approved committing Phase 13/14 work; keep it uncommitted (only the history rewrite itself is approved).

Harness instructions: stop only programs I started, by task/process id. Make slow commands finish sooner: split independent parts and run in parallel in one tool call, measuring scripts about a minute, without overloading the machine, reducing reliability or dropping any check; before deleting anything I didn't create, inspect it and ask first if it holds anything the user didn't mention. If asking the user to approve something, end with that question in its own paragraph.

## 2. Key Technical Concepts

Vite 8.4, React 19.3, TypeScript 6 strict, Tailwind 4, Recharts 3.11.3 (lazy), lucide-react, Vitest 5 + coverage-v8, ESLint 10, playwright-core with installed Edge (`channel: 'msedge'`), @axe-core/playwright. Browser checks hard-code http://localhost:4173/ (production preview); check-preview uses the user's dev server http://localhost:5173/design-system.html (not mine; leave running). Firefox/WebKit Playwright builds under scratch p13/browsers via executablePath. Lighthouse 13.9.1 via npx (CHROME_PATH=Edge). Scratch inside node must use C:/ paths, not /c/ or $PWD.

git filter-repo not installed; gh CLI not installed (so the GitHub username/ID for `<id>+<username>@users.noreply.github.com` is unknown). Plan: `git filter-branch` (env-filter for emails, tree-filter with a Python scrub script), then remove refs/original, expire reflog, `git gc --prune=now`.

## 3. Files and Code Sections (workspace [PROJECT_FOLDER])

Git: branch main, HEAD d6ced31, no remote, no tags, no stash, only refs/heads/main. Working tree: 41 changed/untracked entries (all Phase 13 + Phase 14 work, uncommitted). Old commits (all author+committer `Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>`):
- 96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291 "Initial implementation: company intelligence story and financial analysis"
- 630d3fef160c8058ceb44c491c944897464aa9bf "docs: update project progress and assignment compliance"
- c01af2c1ce51b326b0485936f83eb3afce5d843e "feat: add data quality and source traceability"
- 728be57c54d0d780b1fe03b194f0e34b85f8f4a3 "feat: integrate company intelligence experience"
- d6ced315ab043950512847533d1ac63b0820e54d "feat: improve responsive design and accessibility"

Private-note locations found so far:
- F1: 96b17fc:PROJECT_PROGRESS.md section "## Standing rules (from the master instructions)" (line 13 onward; line 16 "15 phases, one prompt at a time. Stop after each and wait for approval.", line 17 "Per phase: understand, inspect code and skills…"; the section also has Product/Data integrity/… bullets), line 49 "| 0 | Master instructions received | Done |", line 153 "The 21st MCP server is not signed in. Not currently needed." Later commits' PROJECT_PROGRESS.md don't contain it.
- F2: docs/PRODUCT_REQUIREMENTS.md in all five commits and current tree: lines 23 and 26 source "Master instructions"; line 79 "| 15 phases against a task sized at 3 hours inside 72 hours |…"; tool-selection table ~lines 84–91 (`frontend-design`, `dataviz`, `ui-ux-pro-max`, `vercel-react-best-practices`, `web-design-guidelines`, shadcn MCP); line 93 "Skipped: `design-taste-frontend`… GSAP and 3D skills… 21st (not signed in…), Convex and React Native skills…". Section 9 "Recommended approach" follows and must be kept (check for tool mentions).
- F3: docs/ASSIGNMENT_COMPLIANCE.md section "## 5. Tidy-up if the repository will be shared" (from 630d3fe onward and current tree).
- .gitignore pattern `.claude/settings.local.json` is harmless.
- PRD and ASSIGNMENT_COMPLIANCE are NOT modified in the working tree (same as HEAD), so scrubbing them in history and then restoring the working tree shouldn't conflict.

Phase 14 changes (all mine, uncommitted):
- src/lib/useNearView.ts (new): IntersectionObserver hook `useNearView<T>(margin)` returning `{ref, near}`; true at once without IntersectionObserver.
- src/components/story/Money.tsx: `ChartFrames` (aria-hidden, three `h-84` frames, `space-y-8`), `ChartPlaceholder` (role="status", "Loading charts…"), gate `<div ref={chartArea} data-charts-gate>` around ChartBoundary; charts load when within `'700px 0px'`.
- index.html: added og:type, og:title, og:description, twitter:card=summary; `noindex` meta kept. public/robots.txt (new: `User-agent: *` / `Allow: /`).
- scripts/qa/check-{accessibility,figures,journeys,responsive,story}.mjs: scroll `[data-charts-gate]` into view before waiting for charts; journeys `open()` saves `window.scrollY` and restores it after; the "chart that cannot load" check scrolls and waits for the message (assertion unchanged).
- src/styles/app.css: content-visibility experiment added then reverted (identical to Phase 13 version).
- New docs: README.md, docs/DEPLOYMENT.md, docs/SECURITY_AND_PRIVACY_AUDIT.md (findings F1–F10), docs/PERFORMANCE_REPORT.md, docs/FINAL_QA_CHECKLIST.md. Updated: PROJECT_PROGRESS.md (rows 14/15, "## Phase 14 output", known issue, testing entry), docs/ACCEPTANCE_CRITERIA.md (U5 not met, U6 met in lab runs), docs/TECHNICAL_ARCHITECTURE.md, docs/RESPONSIVE_AND_ACCESSIBILITY.md.
Phase 13 changes (also uncommitted): src/lib/links.ts, src/components/ui/Amount.tsx, KeepYears minus-sign handling, FiguresTable nowrap, useArrivals.ts etc., scripts/qa/check-figures.mjs, tests/unit/links.test.ts.

Scratch: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\s\[SESSION_IDENTIFIER_REDACTED]\scratchpad\
- p13\: suite3.mjs (`node suite3.mjs <label>`: build, coverage, typecheck, lint, audits, six Edge checks, Firefox/WebKit figures+journeys, two at a time; logs in runs/<label>; takes ~10+ min — run without a 590s outer limit, e.g. in background), gen.mjs (regenerates xb/ copies from current checks; rerun after editing check-figures/check-journeys), browsers/, xb/.
- p14\: lh-final.mjs (Lighthouse mobile×5 + desktop×3 → p14/final/), affected.mjs / engines-final.mjs / webkit-rerun.mjs (serve dist on 4173 and run chosen checks; logs runs-<name>.log), shots.mjs (writes shots/), shots\{desktop-1280,tablet-768,mobile-390}-{first,money}.png, baseline/, after/, cv/, final/.

## 4. Errors and fixes

- Chart-wait helper in journeys left the page scrolled (20 Edge failures) → scrolling back to top broke `#hash` arrivals (15 failures) → fixed by saving/restoring scroll position; Edge journeys 151/151.
- Firefox/WebKit copies were stale → regenerated with gen.mjs.
- content-visibility raised mobile performance to 93–95 but accessibility fell to 97 (`target-size`) → reverted.
- I had written a "manual check" claim in PERFORMANCE_REPORT that wasn't done → corrected.
- Main bundle hash differed from the earlier measured one (build verified deterministic) → remeasured Lighthouse on the final build.
- Outer 590s timeout killed a suite's Firefox journeys → reran alone.
- FINAL_QA_CHECKLIST misattributed S1081 to 2019-20 → fixed to 2018-19.

No corrections from the user in this stretch.

## 5. Problem Solving / Results (latest, before this task)

Final suite: typecheck, lint, build, audit 74/74, npm audit 0, 158 unit tests, coverage 85.42/85.96/85.42%; Edge: journeys 151, responsive 105, story 77, accessibility 52, figures 73, preview 37, all pass. Firefox figures 72/73 (stroke included in bounding box), journeys 150/151 (juggler console warning). WebKit figures 65/73 (innerText drops the space after hidden text), journeys 148/150 on completed runs (middle-click opens no tab in the Playwright build).

Lighthouse final build: mobile performance 84,84,84,80,85; LCP 2.3s all runs; accessibility 100; best practices 100; SEO 66; desktop 100,99,99. Phase 13 baseline mobile 77,79,85,83,86.

WebKit stall (to investigate): during Phase 14, WebKit journey runs: earlier affected.mjs runs completed (148 ok/2 fail); the final suite run stopped after 86 ok/2 fail with "Target page, context or browser has been closed" in the axe scan after the desktop "everything open" step; engines-final run stopped after 85 ok/2 fail with `locator.click: Timeout 30000ms exceeded` on `button[aria-expanded="false"]:visible` first (row-11, "waiting for element to be visible, enabled and stable") in the desktop "everything open" loop (check-journeys line ~305–307: `while (await closed.count()) await closed.first().click()`); webkit-rerun completed 148 ok/2 fail. Both incomplete runs happened with other browsers running at the same time (contention); the one alone completed. Ideas: check `scroll-behavior: smooth` and animations in app.css; run WebKit journeys alone several times vs. alongside another browser; run only the "everything open" loop repeatedly on the committed build and a control page.

Screenshots viewed so far this phase: desktop-1280-first, mobile-390-first, mobile-390-money (all fine). Not yet viewed: desktop-1280-money, tablet-768-first, tablet-768-money.

SHA-256 of data/raw/filings.json: ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c (unchanged at last check). No diffs vs HEAD in src/services, src/data, data, scripts/audit.

## 6. All user messages

(1) Pasted "PROJECT MASTER INSTRUCTIONS — FILESURE COMPANY STORY".
(2) PHASE 01 — PROJECT DISCOVERY.
(3) PHASE 02 — COMPLETE DATASET AUDIT ("Do not assume an anomaly is an error. Do not automatically remove duplicate records without preserving source provenance. Do not silently correct any value.").
(4) PHASE 04 — FILESURE DESIGN SYSTEM ("Do not guess official brand colours").
(5) PHASE 05 — STORYTELLING UX ARCHITECTURE.
(6) PHASE 06 — HIGH-FIDELITY UI ("Avoid placeholder controls that appear functional but do nothing"; "Never present mock figures as actual company data").
(7) PHASE 07 — FINANCIAL PROCESSING ENGINE ("Never silently interpolate missing data. Never invent replacement figures.").
(8) PHASE 08 — COMPANY STORY AND TIMELINE.
(9) PHASE 03 — Technical Architecture Audit (Retrospective); STOP.
(10) PHASE 09 — Financial Charts and Visual Storytelling; STOP.
(11) Pre-Phase 10 — resolve R1, R2, R4; set up Git ("Do not delete or overwrite existing files. Do not create a public repository or push anything without my approval."); STOP.
(12) "Approved: create the first Git commit locally on `main`." ... "Do not create a remote repository or push anything."; STOP before Phase 10.
(13) Review three doc changes; commit "docs: update project progress and assignment compliance"; "Do not amend the initial commit again." "Do not push, deploy or start Phase 10."
(14) "The documentation commit `630d3fe` is approved. Before Phase 10, perform a public-repository privacy audit." ("Do not delete required AI-chat evidence, rewrite Git history, amend commits or push anything without my approval. STOP after the report.")
(15) Phase 10 — Data Quality, Anomaly Detection & Source Traceability ("Stop after Phase 10.")
(16) "Phase 10 is approved. You may commit the implementation locally on `main`, without pushing." ("Keep the outstanding public-repository privacy audit separate. Do not rewrite Git history or remove AI development evidence without approval.")
(17) Phase 11 — Full Application Integration ("Stop after Phase 11... Do not commit or push unless I approve it separately.")
(18) "Phase 11 review: ... do not commit yet." (five items). "Do not start Phase 12. Do not commit or push anything yet."
(19) "Phase 11 is approved..." commit "feat: integrate company intelligence experience"; "Do not push, create a remote, or start Phase 12."
(20) Phase 12 — Responsive Design & Accessibility ("Do not commit, push, deploy, or start Phase 13.")
(21) "Phase 12 looks good. I approve the implementation, subject to a final manual check on a real phone and with Windows Narrator..."
(22) "Proceed with the local Phase 12 commit on the main branch..." (mark phone/Narrator "Not yet done"; no WCAG claim; "Do not push, deploy or begin Phase 13.") (done: d6ced31)
(23) "# Phase 13 – Comprehensive Quality Assurance, Usability & Regression Testing" (constraints in section 1; wait for approval).
(24) "continue the working"
(25) Image size-only note.
(26) Ran /model haiku. (27) Ran /model opus, then "continue working". Later size-only image notes.
(28) Pasted "Phase 13 review: The implementation and QA work are accepted in principle. Complete these final verification items before requesting approval." (Lighthouse rerun; browser failure breakdown with evidence; rerun browser checks preserving failures; confirmations; "Do not begin Phase 14. Return the additional evidence and stop for approval.") (Done.) Then /model haiku.
(29) Pasted "# Phase 14 — Final Polish, Performance & Production Deployment" (inspect project; privacy/security audit with history; performance incl. chart lazy loading with restrictions; SEO decision; polish; deployment prep; production verification checklist; docs README/DEPLOYMENT/SECURITY_AND_PRIVACY_AUDIT/PERFORMANCE_REPORT/FINAL_QA_CHECKLIST/PROGRESS; final verification; 14-item report; "Do not commit, push, create a public repository, change repository visibility, rewrite history, or deploy publicly. Do not begin Phase 15. Stop after Phase 14 and wait for my review and explicit approval.") (Done; report delivered.)
(30) Pasted "# Phase 14 — Final Corrections and Privacy-Safe Repository Preparation" — CURRENT TASK. Sections: approved decisions 1–7 (quoted in section 1); "1. Git history cleanup" (before: confirm no remote, exact commit count and hashes, local backup not added to the public repository, identify every occurrence of F1 and F4 across all commits; rewrite: remove private working notes from historical files, replace historical author and committer email with the appropriate GitHub no-reply address, preserve name Kirtee Bhat, original implementation and documentation changes, and meaningful commit messages; after: search all reachable history again for F1 and F4, verify author/committer metadata, verify working tree and repository integrity, report all new hashes; "Do not push or create a remote."); "2. Current document cleanup"; "3. WebKit stall" (reproduce, find whether page, helper or engine causes it, don't weaken assertions or silently raise timeouts; if unresolved document as inconclusive and keep failure history); "4. Visual review" (open and inspect all six final screenshots: desktop 1280, tablet 768, mobile 390, first screen and financial section each; confirm no clipping, alignment, overflow or visual regression); "5. Final verification" (typecheck, lint, unit, build, dataset verifier, dependency audit, Edge journey and responsive, Firefox and WebKit, Lighthouse desktop and mobile; confirm filings.json SHA, calculations and classifications unchanged, chart lazy loading works, noindex remains, no private information in current tree or reachable history); "6. Stop before deployment" (prepare Vercel configuration and instructions, do not deploy). Return: old and new commit hashes; confirmation of Git history cleanup; confirmation of author/committer metadata; files cleaned; WebKit investigation outcome; screenshot review findings; full test results; final privacy audit results; deployment readiness. "Stop and wait for my final approval."

## 7. Pending Tasks

1. **No-reply address:** gh isn't installed, so the GitHub username/ID is unknown. The exact address (`<id>+<username>@users.noreply.github.com`, from GitHub Settings → Emails) must come from the user; don't invent one that could belong to someone else. Do everything else first where possible, and ask for it (final paragraph question) or do the email rewrite when known. Best to do the history rewrite once, with both F1 and F4.
2. **Backup** outside the project: `git bundle create` of all refs plus a copy of the full project (without node_modules/dist/coverage), e.g. in scratch p14/backup or another durable local folder outside the repo (scratch can be cleared, so tell the user the path); record old hashes.
3. **History rewrite:** preserve uncommitted work first (e.g. `git stash push -u`, later pop and drop, or copy); filter-branch on `main` with env-filter (author/committer email, name Kirtee Bhat; keep dates and messages) and a tree-filter scrub script removing the F1 notes from PROJECT_PROGRESS.md in 96b17fc, and (recommended for consistency, state it in the report) the same F2/F3 lines from PRODUCT_REQUIREMENTS.md and ASSIGNMENT_COMPLIANCE.md in every commit; read each historical version's relevant sections first. Then delete refs/original, drop stash, expire reflog, gc prune; `git fsck`; compare each old/new commit tree so only the intended lines differ; grep all history for "Standing rules", "Master instructions", "MCP", "21st", "shadcn", "design-taste", "skills", the gmail address; verify metadata and commit messages; report new hashes. Consider setting local `git config user.email` to the no-reply address for future commits (tell the user). Docs mentioning old hashes (e.g. PROJECT_PROGRESS table, ASSIGNMENT_COMPLIANCE "against commit 96b17fc", SECURITY audit) will become stale: update in the working tree and note references in history.
4. **Document cleanup** of the two docs in the working tree (keep requirements, decisions, technical content; replace "Master instructions" source with neutral wording); search the current tree for similar internal notes ("phase", "approval", "MCP", "skill", "prompt", "Claude", "master", etc.) and report extra findings without removing them; update SECURITY_AND_PRIVACY_AUDIT.md (F1–F4 status) without quoting private lines or the email address.
5. **WebKit stall** investigation (see section 5).
6. **Screenshots:** regenerate if needed (`node shots.mjs`) and view all six.
7. **Vercel preparation:** e.g. `vercel.json` (framework vite, buildCommand `npm run build`, outputDirectory `dist`, headers X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY) and update docs/DEPLOYMENT.md with exact steps; mark as not verified on Vercel; no account, no deploy.
8. **Final verification:** full suite (suite3 with a new label, no 590s kill), Lighthouse (lh-final.mjs) alone, lazy loading check, noindex in dist, dist scan, SHA-256, diff of services/data against HEAD.
9. Update PROJECT_PROGRESS.md and related docs; confirm no servers of mine are running (ports 4173–4199); do not commit; deliver the report in the requested "Return" list; stop. Phase 15 on hold.

## 8. Current Work

I had just started the current task. The only command run confirmed: no remotes, no tags, no stash, only branch main with the five commits listed in section 3 (all with the gmail address as author and committer); git filter-repo and gh are not available; 41 working-tree entries. Nothing has been rewritten, backed up or edited for this task yet.

## 9. Optional Next Step

Make the local backup outside the project (bundle + project copy) and inspect every historical version of PROJECT_PROGRESS.md, docs/PRODUCT_REQUIREMENTS.md and docs/ASSIGNMENT_COMPLIANCE.md to define the exact lines to scrub, in line with the user's instruction: "Before rewriting history: - Confirm there is no remote configured. - Confirm the exact current commit count and hashes. - Preserve a local backup of the current repository state. - Ensure the backup is not added to the public repository. - Identify every occurrence of F1 and F4 across all commits." My last stated intent: "I'll start by confirming the repository state: remotes, commits, hashes, and where the private notes appear in each version. I'll also check which tools are available and look for the GitHub account needed for the no-reply address." The GitHub no-reply address can't be determined locally, so it must be requested from the user (or left as the one open item) without blocking the other sections.

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: [LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED].jsonl

Of the tools listed above, you can't call these directly unless your tool list has them: WebFetch.
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

---

### 2447. Claude

*2026-12-26 19:22:33 IST · saved record 6697 · model claude-opus-5-6*

<!-- noreasoning line=6697 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2448. Claude

*2026-12-26 19:22:33 IST · saved record 6698 · model claude-opus-5-6*

<!-- copy line=6698 part=0 field="text" bytes=129 fenced=0 -->
First, the backup, stored outside the project folder. Alongside it, I'll read every historical version of the affected documents.

---

### 2449. Claude

*2026-12-26 19:22:37 IST · saved record 6699 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0825]`

`command`:

<!-- copy line=6699 part=0 field="input:command" bytes=738 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && B="[PRIVATE_BACKUP_PATH_REDACTED]" && ls -d "$B" 2>/dev/null; mkdir -p "$B" && git bundle create "$B/[PRIVATE_BACKUP_FILE_REDACTED]" --all 2>&1 | tail -1 && git bundle verify "$B/[PRIVATE_BACKUP_FILE_REDACTED]" 2>&1 | tail -2; git log --all --format='%H|%an|%ae|%aI|%cn|%ce|%cI|%s' > "$B/commits-before.txt"; mkdir -p "$B/project" && tar --exclude=./node_modules --exclude=./dist --exclude=./coverage -cf - . | tar -xf - -C "$B/project"; echo "copied:"; du -sh "$B/project"; git -C "$B/project" rev-parse HEAD; git -C "$B/project" status --short | wc -l; git -C "$B/project" fsck 2>&1 | tail -2; diff -rq . "$B/project" -x node_modules -x dist -x coverage | head; cat "$B/commits-before.txt" | cut -d'|' -f1,4,7,8
```

<!-- copy line=6699 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "description": "Back up full history and working tree outside the project, then verify the copy"
}
```

---

### 2450. Claude

*2026-12-26 19:22:38 IST · saved record 6700 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0826]`

`command`:

<!-- copy line=6700 part=0 field="input:command" bytes=462 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && for c in $(git rev-list --reverse HEAD); do echo "##### ${c:0:7}"; git grep -n -i -E 'standing rules|master instruction|MCP|21st|shadcn|design-taste|\bskills?\b|ui-ux-pro|frontend-design|dataviz|web-design-guidelines|vercel-react|FRONTEND_DESIGN_STANDARDS|C:\\|[LOCAL_USERNAME_REDACTED]|[WORK_DOMAIN_REDACTED]|gmail|wait for approval|one prompt|claude|anthropic' $c -- . ':!package-lock.json' ':!data' ':!public/data' | cut -c1-260; done
```

<!-- copy line=6700 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Search every commit for private notes, tool names, paths and emails"
}
```

---

### 2451. Claude

*2026-12-26 19:22:40 IST · saved record 6701 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0827]`

`command`:

<!-- copy line=6701 part=0 field="input:command" bytes=229 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git show 96b17fc:PROJECT_PROGRESS.md | cat -n | sed -n 1,60p; echo ------; git show 96b17fc:PROJECT_PROGRESS.md | cat -n | sed -n 135,175p; echo; echo "== commit bodies"; git log --format='--%h%n%B' | cat
```

<!-- copy line=6701 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "description": "Read the private notes in the first commit and all commit messages"
}
```

---

### 2452. Claude

*2026-12-26 19:22:42 IST · saved record 6702 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0828]`

`command`:

<!-- copy line=6702 part=0 field="input:command" bytes=312 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && echo "PRD versions:"; for c in $(git rev-list --reverse HEAD); do echo "${c:0:7} $(git rev-parse $c:docs/PRODUCT_REQUIREMENTS.md) $(git rev-parse $c:docs/ASSIGNMENT_COMPLIANCE.md 2>/dev/null)"; done; cat -n docs/PRODUCT_REQUIREMENTS.md; echo =======; cat -n docs/ASSIGNMENT_COMPLIANCE.md
```

<!-- copy line=6702 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Read the two documents and compare their versions across commits"
}
```

---

### 2453. Tool result

*2026-12-26 19:22:45 IST · saved record 6704*

Tool: **Bash** · call `[TOOL_CALL_0825]`

<!-- copy line=6704 part=0.0 field="result" bytes=1051 fenced=1 -->
```text
The bundle records a complete history.
The bundle uses this hash algorithm: sha1
copied:
1.4M	[PRIVATE_BACKUP_PATH_REDACTED]/project
d6ced315ab043950512847533d1ac63b0820e54d
41
dangling blob 91a43ddd6146751a2f0cf846ea4fad260a4b8c4f
Files ./.git/index and [PRIVATE_BACKUP_PATH_REDACTED]/project/.git/index differ
d6ced315ab043950512847533d1ac63b0820e54d|2026-12-25T21:58:52+05:30|2026-12-25T21:58:52+05:30|feat: improve responsive design and accessibility
728be57c54d0d780b1fe03b194f0e34b85f8f4a3|2026-12-25T20:45:31+05:30|2026-12-25T20:45:31+05:30|feat: integrate company intelligence experience
c01af2c1ce51b326b0485936f83eb3afce5d843e|2026-12-25T17:48:10+05:30|2026-12-25T17:48:10+05:30|feat: add data quality and source traceability
630d3fef160c8058ceb44c491c944897464aa9bf|2026-12-25T17:20:12+05:30|2026-12-25T17:20:12+05:30|docs: update project progress and assignment compliance
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291|2026-12-25T17:16:00+05:30|2026-12-25T17:16:00+05:30|Initial implementation: company intelligence story and financial analysis
```

---

### 2454. Tool result

*2026-12-26 19:22:46 IST · saved record 6706*

Tool: **Bash** · call `[TOOL_CALL_0826]`

<!-- copy line=6706 part=0.0 field="result" bytes=9881 fenced=1 -->
```text
##### 96b17fc
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:.gitignore:10:.claude/settings.local.json
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:PROJECT_PROGRESS.md:13:## Standing rules (from the master instructions)
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:PROJECT_PROGRESS.md:16:- 15 phases, one prompt at a time. Stop after each and wait for approval.
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:PROJECT_PROGRESS.md:17:- Per phase: understand, inspect code and skills, plan, implement, test, fix, report (changes and why, files, commands with actual results, known issues, open decisions, readiness).
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:PROJECT_PROGRESS.md:49:| 0 | Master instructions received | Done |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:PROJECT_PROGRESS.md:153:- The 21st MCP server is not signed in. Not currently needed.
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Master instructions |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:26:| Explainable and modifiable live | Master instructions |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:86:| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:87:| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:88:| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:89:| React quality | `vercel-react-best-practices` | Required for React by the standards |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:90:| Final audit | `web-design-guidelines` | Required by the standards |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:91:| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex a
##### 630d3fe
630d3fef160c8058ceb44c491c944897464aa9bf:.gitignore:10:.claude/settings.local.json
630d3fef160c8058ceb44c491c944897464aa9bf:docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Master instructions |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:26:| Explainable and modifiable live | Master instructions |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:86:| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:87:| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:88:| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:89:| React quality | `vercel-react-best-practices` | Required for React by the standards |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:90:| Final audit | `web-design-guidelines` | Required by the standards |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:91:| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
630d3fef160c8058ceb44c491c944897464aa9bf:docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex a
##### c01af2c
c01af2c1ce51b326b0485936f83eb3afce5d843e:.gitignore:10:.claude/settings.local.json
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Master instructions |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:26:| Explainable and modifiable live | Master instructions |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:86:| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:87:| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:88:| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:89:| React quality | `vercel-react-best-practices` | Required for React by the standards |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:90:| Final audit | `web-design-guidelines` | Required by the standards |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:91:| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex a
##### 728be57
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:.gitignore:10:.claude/settings.local.json
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Master instructions |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:26:| Explainable and modifiable live | Master instructions |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:86:| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:87:| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:88:| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:89:| React quality | `vercel-react-best-practices` | Required for React by the standards |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:90:| Final audit | `web-design-guidelines` | Required by the standards |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:91:| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex a
##### d6ced31
d6ced315ab043950512847533d1ac63b0820e54d:.gitignore:10:.claude/settings.local.json
d6ced315ab043950512847533d1ac63b0820e54d:docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Master instructions |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:26:| Explainable and modifiable live | Master instructions |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:86:| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:87:| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:88:| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:89:| React quality | `vercel-react-best-practices` | Required for React by the standards |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:90:| Final audit | `web-design-guidelines` | Required by the standards |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:91:| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
d6ced315ab043950512847533d1ac63b0820e54d:docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex a
```

---

### 2455. Tool result

*2026-12-26 19:22:47 IST · saved record 6714*

Tool: **Bash** · call `[TOOL_CALL_0827]`

<!-- copy line=6714 part=0.0 field="result" bytes=8228 fenced=1 -->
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
    13	## Standing rules (from the master instructions)
    14	
    15	Process
    16	- 15 phases, one prompt at a time. Stop after each and wait for approval.
    17	- Per phase: understand, inspect code and skills, plan, implement, test, fix, report (changes and why, files, commands with actual results, known issues, open decisions, readiness).
    18	- Do not replace working functionality without a reason.
    19	- Never claim a test or deployment that did not happen.
    20	- The result must be explainable and modifiable in a live technical interview.
    21	
    22	Product
    23	- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
    24	- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
    25	- Production quality, not a generic dashboard or template.
    26	
    27	Data integrity
    28	- No invented figures, events or filing information.
    29	- Missing is never zero.
    30	- Never silently discard records or correct suspicious figures.
    31	- No growth across missing or incomparable periods without stating the limitation.
    32	- Every important insight traces to its filing.
    33	- Separate confirmed inconsistencies from possible anomalies needing human verification.
    34	
    35	Brand
    36	- Inspect the real FileSure site first and extend its identity.
    37	- Document measured design tokens. Never present an approximation as exact.
    38	
    39	Technical
    40	- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React where appropriate.
    41	- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
    42	- No database, auth, external AI API or backend unless a real need appears.
    43	- Frontend work also follows a separate frontend design standards document.
    44	
    45	## Phase status
    46	
    47	| Phase | Title | Status |
    48	|---|---|---|
    49	| 0 | Master instructions received | Done |
    50	| 1 | Project discovery | Approved (Phase 2 issued). Gaps remain: brief and main site not read |
    51	| 2 | Dataset audit | Approved (next phase issued); decisions A to D not explicitly confirmed |
    52	| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved (Phase 9 issued) |
    53	| 4 | FileSure design system | Approved (next phase issued) |
    54	| 5 | Storytelling UX architecture | Approved (next phase issued) |
    55	| 6 | High-fidelity UI | Approved (next phase issued) |
    56	| 7 | Financial processing engine | Approved (next phase issued) |
    57	| 8 | Company story and timeline | Approved (moving on to Phase 9) |
    58	| 9 | Financial charts and visual storytelling | Approved |
    59	| Pre-10 | Architecture risks and git setup | Delivered; awaiting approval |
    60	| 10-15 | Titles not yet provided | Not started |
------
   135	
   136	- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
   137	- docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
   138	- docs/ACCEPTANCE_CRITERIA.md
   139	
   140	## Design decisions
   141	
   142	Proposed, not yet approved: use FileSure's published tokens; use #864d94 where #a860b9 fails contrast.
   143	
   144	## Architecture decisions
   145	
   146	Proposed, not yet approved: static React + TypeScript + Vite; money stored as integer rupees; dataset bundled locally.
   147	
   148	## Known issues and open points
   149	
   150	- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
   151	- filesure.in company page, About page and navigation not seen. Screenshots needed.
   152	- The global design standards say each project gets its own identity; this project extends FileSure's. Project requirements win, per the standards' own section 1.9.
   153	- The 21st MCP server is not signed in. Not currently needed.
   154	
   155	## Testing results
   156	
   157	Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged data drew without errors, a forced drawing error showed the fallback, a forced loading error left the static message.
   158	
   159	Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   160	
   161	Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (since removed) confirmed risks R1 and R4. Browser checks not re-run (no code changed).
   162	
   163	Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.
   164	
   165	Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
   166	
   167	Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by button, keyboard, click and tap; filing filter and deep links; chart-failure fallback). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.
   168	
   169	Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to filings.ts.
   170	
   171	Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browser checks passed in Edge, including 17 timeline entries in order, keyboard open and close, Open all and Close all, and in-page link targets. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse, printing.

== commit bodies
--d6ced31
feat: improve responsive design and accessibility

Phase 12: fix overlapping touch areas, the year panel on short screens,
crowding at 320px and gaps in screen-reader names. Add responsive and
accessibility browser checks.

Real phone and Windows Narrator checks: not yet done. No WCAG conformance
is claimed.

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--728be57
feat: integrate company intelligence experience

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--c01af2c
feat: add data quality and source traceability

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--630d3fe
docs: update project progress and assignment compliance

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

--96b17fc
Initial implementation: company intelligence story and financial analysis

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
```

---

### 2456. Tool result

*2026-12-26 19:22:49 IST · saved record 6715*

Tool: **Bash** · call `[TOOL_CALL_0828]`

<!-- copy line=6715 part=0.0 field="result" bytes=13079 fenced=1 -->
```text
PRD versions:
96b17fc 7898960628a302fb1824517852eac731335bcc05 96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291:docs/ASSIGNMENT_COMPLIANCE.md
630d3fe 7898960628a302fb1824517852eac731335bcc05 bac61a1ce12a70b31a1d146129689d560f55075b
c01af2c 7898960628a302fb1824517852eac731335bcc05 fb85da70cd7840b2cbe09a686e21e7560fce2423
728be57 669aabfb648cb3fb98f1ef8ff7931f2d16c82ee8 c2d3e1fd32147108b629e90f54eefad85797efa4
d6ced31 669aabfb648cb3fb98f1ef8ff7931f2d16c82ee8 c2d3e1fd32147108b629e90f54eefad85797efa4
     1	# Product requirements: Tarangini Packaging company story
     2	
     3	Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.
     4	
     5	## 1. Goal
     6	
     7	A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.
     8	
     9	## 2. Audience
    10	
    11	| Reader | Main question |
    12	|---|---|
    13	| Owner or business professional | Is it growing and making money? |
    14	| Lawyer | What changed (directors, loans, shares) and which filing shows it? |
    15	| CA | What are the exact figures, units and revisions, and what looks wrong? |
    16	
    17	No financial or technical knowledge is assumed.
    18	
    19	## 3. What the submission has to be
    20	
    21	| Expectation | Source |
    22	|---|---|
    23	| A public web page built on the supplied static dataset | Master instructions |
    24	| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
    25	| Likely discussed in a 30-minute video call ("If we like your project, you choose a time") | Job posting |
    26	| Explainable and modifiable live | Master instructions |
    27	| Submission format, required features, judging criteria | **Unknown: in the brief** |
    28	
    29	## 4. Mandatory requirements
    30	
    31	| ID | Requirement |
    32	|---|---|
    33	| M1 | A headline summary in plain language: what the company is, latest revenue and profit, direction over time, and how many data issues exist |
    34	| M2 | Revenue and profit by financial year, in one comparable unit, with 2020-21 shown as missing, never as zero |
    35	| M3 | A dated timeline of incorporation, shares, loans, director changes and filings that matter |
    36	| M4 | Data-quality issues visible on the page, grouped as "Confirmed in the records", "Needs verification" and "Missing information" |
    37	| M5 | Every figure and insight traceable to filing ID, form and filed date, including the original values and unit |
    38	| M6 | Revised accounts used by default, with the original still visible |
    39	| M7 | Duplicates counted once, both records still viewable |
    40	| M8 | Suspicious values shown as filed and flagged; any alternative reading is labelled as a possibility |
    41	| M9 | No growth figure across a gap or a flagged year without saying why |
    42	| M10 | A way to see all 19 original records |
    43	| M11 | Looks and reads like FileSure (tokens in REFERENCE_ANALYSIS.md) |
    44	| M12 | Works on phone and desktop, by keyboard and screen reader (WCAG 2.2 AA) |
    45	| M13 | States that the company and figures are fictional, and that this is a take-home project rather than an official FileSure page |
    46	
    47	## 5. Optional enhancements (only after M1 to M13)
    48	
    49	| ID | Enhancement |
    50	|---|---|
    51	| O1 | Deep link to a year or a filing |
    52	| O2 | Toggle between lakhs and crores |
    53	| O3 | Show how the chart would look if the flagged FY2023-24 reading were crores, clearly marked as hypothetical |
    54	| O4 | Print-friendly view for lawyers and CAs |
    55	| O5 | Download of the normalised data |
    56	
    57	Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D or heavy scroll animation.
    58	
    59	## 6. Data rules
    60	
    61	- Keep raw records unchanged; normalisation produces new objects that point back to them.
    62	- Store money as integer rupees; format only at display.
    63	- "Filed on" is not "happened on"; label event dates as filing dates.
    64	- FY2016-17 starts at incorporation (filed July 2016), so it is likely a part year. Mark growth from it as not like-for-like.
    65	- Narrative sentences come from fixed templates fed by calculations, with no free text generation.
    66	- Do not state that a loan is outstanding or closed, or that a filing was late or missed.
    67	
    68	## 7. Product and UX risks
    69	
    70	| Risk | Why it matters | Response |
    71	|---|---|---|
    72	| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "needs verification", keep the filed value, keep neighbours readable |
    73	| Silently "fixing" that value | Breaks the trust rules | M8 |
    74	| Too many warnings make the company look unreliable | Unfair and noisy | Two severity levels, short wording, detail on demand |
    75	| Financial jargon | Audience is mixed | Plain labels, lakh/crore with one-line explanation |
    76	| One-minute target versus showing everything | Overload | Summary first, evidence lower down |
    77	| Brand purple fails contrast for small text (4.17:1) | Accessibility | Use #864d94 for small text and button fills; #a860b9 for large or decorative use. Confirm visually |
    78	| Main site not seen | Page may not match the real company profile | Ask for screenshots before visual design |
    79	| 15 phases against a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
    80	| Page carrying the FileSure logo mistaken for official | Trust | M13 |
    81	
    82	## 8. Tools for later phases
    83	
    84	| Role | Choice | Why |
    85	|---|---|---|
    86	| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
    87	| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
    88	| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
    89	| React quality | `vercel-react-best-practices` | Required for React by the standards |
    90	| Final audit | `web-design-guidelines` | Required by the standards |
    91	| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
    92	
    93	Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex and React Native skills (not applicable).
    94	
    95	## 9. Recommended approach
    96	
    97	1. Data layer first (types, validation, normalisation, calculations, issue detection) with unit tests.
    98	2. Page built top-down: summary, revenue and profit, timeline, issues, filings.
    99	3. Static React + TypeScript + Vite site with Tailwind reading FileSure's tokens; Recharts for the chart; dataset bundled locally so the page does not depend on the source URL.
   100	4. Test, audit, deploy to a static host.
   101	
   102	## 10. Open questions
   103	
   104	1. What does the brief require? (Please paste or save it.)
   105	2. When did the 72-hour window start?
   106	3. Can you share screenshots of filesure.in: home, About, one company page including its financials?
   107	4. Where should the page be deployed (Vercel, Netlify, GitHub Pages)?
   108	5. Does "profit" mean profit after tax? Default: label it "Profit" and do not say which.
=======
     1	# Assignment compliance
     2	
     3	Checked 25 December 2026 against commit `96b17fc`.
     4	
     5	## The brief has not been reviewed
     6	
     7	https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attempt was made to get around it.
     8	
     9	So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the public [job posting](https://careers.filesure.in/jobs/ai-builder-internship) and this project's own requirements ([PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md), [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)).
    10	
    11	## 1. Stated in the public job posting
    12	
    13	| Requirement | State |
    14	|---|---|
    15	| Build a project; any AI tools allowed | Built |
    16	| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
    17	| Apply by 10 January 2027 | Outstanding until submitted |
    18	| Ten short questions and applicant details (about 30 minutes) | Applicant to confirm |
    19	| 30-minute video call if the project is liked | Later |
    20	| Eligibility: engineering student or recent graduate, in India, full time for at least 3 months | Applicant to confirm |
    21	
    22	The posting's daily work mentions checking work "on desktop and phone" and clear written English. Both are relevant to how the project may be judged, though not stated as project requirements.
    23	
    24	## 2. Project requirements (our own, not the brief's)
    25	
    26	| ID | Requirement | State |
    27	|---|---|---|
    28	| M1 | Plain-language headline summary | Done. The data does not say what the company does, so the page does not either |
    29	| M2 | Revenue and profit by year, one unit, gap shown as missing | Done |
    30	| M3 | Dated timeline of events | Done |
    31	| M4 | Data problems visible, confirmed separated from possible | Met. Findings are grouped as Confirmed in the records, Needs verification and Missing information ([DATA_QUALITY.md](DATA_QUALITY.md)) |
    32	| M5 | Figures traceable to filing, with original value and unit | Done |
    33	| M6 | Revised accounts used, original visible | Done |
    34	| M7 | Duplicate counted once, both viewable | Done |
    35	| M8 | Suspicious values shown as filed and flagged | Done |
    36	| M9 | No unexplained growth across gaps or flagged years | Done |
    37	| M10 | All 19 records viewable | Done |
    38	| M11 | Looks like FileSure | Partly. Uses tokens from the careers site; the main site was not seen |
    39	| M12 | Phone, desktop, keyboard, screen reader | Partly. Screen reader not tested |
    40	| M13 | States fictional data and unofficial project | Done |
    41	
    42	Optional: year and filing links (O1) done; print view (O4) partly built and untested; unit toggle, what-if view and data download (O2, O3, O5) not built.
    43	
    44	## 3. Acceptance criteria
    45	
    46	| Criteria | State |
    47	|---|---|
    48	| D1 to D10, data accuracy | Covered by unit tests (130 passing) |
    49	| T1 to T3, traceability | Built; checked in the browser, not audited item by item |
    50	| C1, understood in 60 seconds | **Not tested with a person** |
    51	| C2, summary on the first screen | Passes browser checks |
    52	| U1 to U4, U7, U8, layout, keyboard, contrast, console | Browser checks and tests pass at 360 to 1920px in Edge (1440px not among the widths) |
    53	| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
    54	| R1, checks pass and are recorded | Done |
    55	| R2, public address | **Missing: not deployed** |
    56	| R3, README | **Missing** |
    57	| R4, fictional and unofficial notice | Done |
    58	
    59	## 4. Outstanding before submission
    60	
    61	1. Read the brief and redo this comparison.
    62	2. Confirm the 72-hour deadline.
    63	3. Deploy to a public address and check it in a private window.
    64	4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
    65	5. Submit in whatever form the brief asks, and answer the application questions.
    66	6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
    67	7. Have one person try the 60-second test.
    68	
    69	## 5. Tidy-up if the repository will be shared
    70	
    71	A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:
    72	
    73	- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
    74	- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
    75	- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
    76	- `DATA_DICTIONARY.md` proposes field names that differ from the code.
    77	- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
```

---

### 2457. Claude

*2026-12-26 19:23:16 IST · saved record 6729 · model claude-opus-5-6*

<!-- noreasoning line=6729 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2458. Claude

*2026-12-26 19:23:16 IST · saved record 6730 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6730 part=0 field="thinking" bytes=198 fenced=1 -->
```text
The backup is complete and verified, so I'm now covering the two extra notes in the first commit and checking the differing document versions, stale hash references, and the local GitHub username.


```

---

### 2459. Claude

*2026-12-26 19:23:19 IST · saved record 6731 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0829]`

`command`:

<!-- copy line=6731 part=0 field="input:command" bytes=846 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && for c in 630d3fe c01af2c 728be57; do echo "##### $c compliance, commit refs + section 5"; git show $c:docs/ASSIGNMENT_COMPLIANCE.md | sed -n '1,4p;/^## 5/,$p'; done; echo "== PRD diff between versions"; git diff c01af2c 728be57 -- docs/PRODUCT_REQUIREMENTS.md | cat; echo "== old-hash references in history"; for c in $(git rev-list --reverse HEAD); do git grep -n -E '96b17fc|630d3fe|c01af2c|728be57|d6ced31' $c -- . ':!package-lock.json' | cut -c1-230; done; echo "== old-hash references in working tree"; grep -rnE '96b17fc|630d3fe|c01af2c|728be57|d6ced31' --include=* . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=coverage | cut -c1-260; echo "== references to PRD sections"; grep -rnE 'PRODUCT_REQUIREMENTS|section 8|§ ?8' --include=*.md . --exclude-dir=node_modules | cut -c1-200
```

<!-- copy line=6731 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "description": "Compare document versions and find references to old commit hashes"
}
```

---

### 2460. Claude

*2026-12-26 19:23:21 IST · saved record 6732 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0830]`

`command`:

<!-- copy line=6732 part=0 field="input:command" bytes=156 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git config --show-origin --get-regexp '^(user|github|credential|url|remote)\.' ; echo "---"; cat docs/SECURITY_AND_PRIVACY_AUDIT.md
```

<!-- copy line=6732 part=0 field="input-rest" bytes=78 fenced=1 -->
```json
{
 "description": "Check git identity settings and reread the privacy audit"
}
```

---

### 2461. Claude

*2026-12-26 19:23:22 IST · saved record 6733 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0831]`

`command`:

<!-- copy line=6733 part=0 field="input:command" bytes=522 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && grep -rniE 'phase|approv|\bMCP\b|\bskills?\b|prompt|claude|anthropic|\bAI\b|master|instruction|the user|awaiting|dataviz|scratch|C:[\\/]|[LOCAL_USERNAME_REDACTED]|gmail|interview|21st|shadcn|\bagent' --include=*.md --include=*.ts --include=*.tsx --include=*.mjs --include=*.py --include=*.css --include=*.html --include=*.json --include=*.txt . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=coverage --exclude=package-lock.json --exclude=filings.json | cut -c1-240
```

<!-- copy line=6733 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "description": "Search the current tree for similar internal process notes"
}
```

---

### 2462. Tool result

*2026-12-26 19:23:24 IST · saved record 6735*

Tool: **Bash** · call `[TOOL_CALL_0829]`

<!-- copy line=6735 part=0.0 field="result" bytes=9194 fenced=1 -->
```text
##### 630d3fe compliance, commit refs + section 5
# Assignment compliance

Checked 25 December 2026 against commit `96b17fc`.

## 5. Tidy-up if the repository will be shared

A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:

- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
- `ACCEPTANCE_CRITERIA.md` still says "nothing is built".
- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
- `DATA_DICTIONARY.md` proposes field names that differ from the code.
- The design preview page is part of the production build.
##### c01af2c compliance, commit refs + section 5
# Assignment compliance

Checked 25 December 2026 against commit `96b17fc`.

## 5. Tidy-up if the repository will be shared

A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:

- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
- `ACCEPTANCE_CRITERIA.md` still says "nothing is built".
- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
- `DATA_DICTIONARY.md` proposes field names that differ from the code.
- The design preview page is part of the production build.
##### 728be57 compliance, commit refs + section 5
# Assignment compliance

Checked 25 December 2026 against commit `96b17fc`.

## 5. Tidy-up if the repository will be shared

A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:

- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
- `DATA_DICTIONARY.md` proposes field names that differ from the code.
- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
== PRD diff between versions
diff --git a/docs/PRODUCT_REQUIREMENTS.md b/docs/PRODUCT_REQUIREMENTS.md
index 7898960..669aabf 100644
--- a/docs/PRODUCT_REQUIREMENTS.md
+++ b/docs/PRODUCT_REQUIREMENTS.md
@@ -33,7 +33,7 @@ No financial or technical knowledge is assumed.
 | M1 | A headline summary in plain language: what the company is, latest revenue and profit, direction over time, and how many data issues exist |
 | M2 | Revenue and profit by financial year, in one comparable unit, with 2020-21 shown as missing, never as zero |
 | M3 | A dated timeline of incorporation, shares, loans, director changes and filings that matter |
-| M4 | Data-quality issues visible on the page, split into "confirmed" and "needs checking" |
+| M4 | Data-quality issues visible on the page, grouped as "Confirmed in the records", "Needs verification" and "Missing information" |
 | M5 | Every figure and insight traceable to filing ID, form and filed date, including the original values and unit |
 | M6 | Revised accounts used by default, with the original still visible |
 | M7 | Duplicates counted once, both records still viewable |
@@ -69,7 +69,7 @@ Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D
 
 | Risk | Why it matters | Response |
 |---|---|---|
-| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "unit needs checking", keep the filed value, keep neighbours readable |
+| FY2023-24 literal value flattens the chart to near zero and reads as a collapse | Most likely way to mislead | Mark the bar "needs verification", keep the filed value, keep neighbours readable |
 | Silently "fixing" that value | Breaks the trust rules | M8 |
 | Too many warnings make the company look unreliable | Unfair and noisy | Two severity levels, short wording, detail on demand |
 | Financial jargon | Audience is mixed | Plain labels, lakh/crore with one-line explanation |
== old-hash references in history
630d3fef160c8058ceb44c491c944897464aa9bf:PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
630d3fef160c8058ceb44c491c944897464aa9bf:PROJECT_PROGRESS.md:66:- Git repository on branch main; first commit 96b17fc (local only, no remote)
630d3fef160c8058ceb44c491c944897464aa9bf:docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against commit `96b17fc`.
c01af2c1ce51b326b0485936f83eb3afce5d843e:PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
c01af2c1ce51b326b0485936f83eb3afce5d843e:PROJECT_PROGRESS.md:77:- Git repository on branch main; first commit 96b17fc (local only, no remote)
c01af2c1ce51b326b0485936f83eb3afce5d843e:docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against commit `96b17fc`.
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:PROJECT_PROGRESS.md:100:- Git repository on branch main; first commit 96b17fc (local only, no remote)
728be57c54d0d780b1fe03b194f0e34b85f8f4a3:docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against commit `96b17fc`.
d6ced315ab043950512847533d1ac63b0820e54d:PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
d6ced315ab043950512847533d1ac63b0820e54d:PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |
d6ced315ab043950512847533d1ac63b0820e54d:PROJECT_PROGRESS.md:54:| 11 | Full application integration | Approved; commit 728be57 |
d6ced315ab043950512847533d1ac63b0820e54d:PROJECT_PROGRESS.md:110:- Git repository on branch main; first commit 96b17fc (local only, no remote)
d6ced315ab043950512847533d1ac63b0820e54d:docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against commit `96b17fc`.
== old-hash references in working tree
./docs/ASSIGNMENT_COMPLIANCE.md:3:Checked 25 December 2026 against commit `96b17fc`.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:3:Audit date: 26 December 2026. Repository: local only, branch `main`, no remote. Commits audited: all five (`96b17fc`, `630d3fe`, `c01af2c`, `728be57`, `d6ced31`). Tracked files at `d6ced31`: 114.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:37:- **Where:** commit `96b17fc`, `PROJECT_PROGRESS.md`, section "Standing rules (from the master instructions)", and a line noting that an MCP server "is not signed in". The same commit's `docs/PRODUCT_REQUIREMENTS.md` als
./PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
./PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |
./PROJECT_PROGRESS.md:54:| 11 | Full application integration | Approved; commit 728be57 |
./PROJECT_PROGRESS.md:149:- Git repository on branch main; first commit 96b17fc (local only, no remote)
== references to PRD sections
./docs/ASSIGNMENT_COMPLIANCE.md:9:So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the 
./docs/ASSIGNMENT_COMPLIANCE.md:73:- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in
./docs/SECURITY_AND_PRIVACY_AUDIT.md:37:- **Where:** commit `96b17fc`, `PROJECT_PROGRESS.md`, section "Standing rules (from the master instructions)", and a line noting that an MCP server "is not sign
./docs/SECURITY_AND_PRIVACY_AUDIT.md:44:- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, lines 23, 26, 79, 91 and 93. It names the design, chart, UX and React tools used, and records skills "skipped" and 
./docs/SECURITY_AND_PRIVACY_AUDIT.md:51:- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5 ("Tidy-up if the repository will be shared") says that `PRODUCT_REQUIREMENTS.md` "quotes working instruc
./PROJECT_PROGRESS.md:76:- Privacy audit: no secrets, no personal identifiers and no local paths in any commit. Found: working instructions and tool notes in the first commit's `PROJECT_PROGRESS.md` (
./PROJECT_PROGRESS.md:218:- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
./README.md:108:- [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md), [docs/USER_JOURNEYS.md](docs/USER_JOURNEYS.md), [docs/UX_ARCHITECTURE.md](docs/UX_ARCHITECTURE.md)
```

---

### 2463. Tool result

*2026-12-26 19:23:24 IST · saved record 6742*

Tool: **Bash** · call `[TOOL_CALL_0830]`

<!-- copy line=6742 part=0.0 field="result" bytes=10415 fenced=1 -->
```text
file:C:/Program Files/Git/etc/gitconfig	credential.helper manager
file:C:/Program Files/Git/etc/gitconfig	credential.https://dev.azure.com.usehttppath true
file:[LOCAL_USER_PATH_REDACTED]/.gitconfig	user.name kirtee Bhat
file:[LOCAL_USER_PATH_REDACTED]/.gitconfig	user.email [PERSONAL_EMAIL_REDACTED]
file:.git/config	user.name Kirtee Bhat
file:.git/config	user.email [PERSONAL_EMAIL_REDACTED]
---
# Security and privacy audit

Audit date: 26 December 2026. Repository: local only, branch `main`, no remote. Commits audited: all five (`96b17fc`, `630d3fe`, `c01af2c`, `728be57`, `d6ced31`). Tracked files at `d6ced31`: 114.

This audit is for a repository that might be made public. It is not a penetration test, and the pattern scans below are not exhaustive.

## Scope and method

1. **Every commit, every file version.** Each commit's tree was searched for secret formats, personal identifiers, email addresses, local machine paths and private working notes.
2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
3. **Runtime code.** The source was searched for network calls, storage, HTML injection, analytics and external hosts.
4. **Build output.** `dist/` was searched for private strings, source maps and development-page content.
5. **Dataset.** `data/raw/filings.json` was checked for personal data.

## Results at a glance

| Area | Result |
|---|---|
| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
| Email addresses in file content | **None found**, in any commit |
| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
| Local machine paths (`C:\Users…`) in content | **None found** |
| `.env` or environment files | **None present**; `.gitignore` excludes them |
| Git commit metadata (author and committer) | **Personal email address in all five commits** (see F4) |
| Internal working notes and tool configuration | **Present in history and in two current documents** (see F1 to F3) |
| Runtime network calls, storage, cookies, analytics | **None** |
| Development-only page in the production build | **Not present** |
| Source maps in the production build | **None** |
| AI development transcripts in the repository | **None**; they are kept outside the repository and must not be deleted |

## Findings

Ratings: **High** must be resolved before public visibility. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.

### F1. Working instructions and tool notes in the first commit (history)

- **Where:** commit `96b17fc`, `PROJECT_PROGRESS.md`, section "Standing rules (from the master instructions)", and a line noting that an MCP server "is not signed in". The same commit's `docs/PRODUCT_REQUIREMENTS.md` also refers to the working instructions. The file is not in the current tree, but it remains in history.
- **Risk:** medium. The text describes how the work was directed: phase rules, approval steps, and the names of tools and their state. It contains no credentials. A reader could take it as private process detail.
- **Recommendation:** decide whether this is acceptable. If not, rewrite history to remove that file version. **Rewriting history changes every later commit hash and needs your explicit approval.** Do not rewrite without it.
- **Status:** open; awaiting decision.

### F2. Tool names and skill decisions in a current document

- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, lines 23, 26, 79, 91 and 93. It names the design, chart, UX and React tools used, and records skills "skipped" and an MCP server "not signed in". Lines 23 and 26 cite "Master instructions" as a source.
- **Risk:** medium. It is internal tooling detail in a public document. It is not sensitive data, but it reads as private process notes.
- **Recommendation:** remove the tooling table and the "Skipped" paragraph, and replace the "Master instructions" source with "the take-home brief (not yet read)". Keep the product requirements themselves. This is an edit to a current document; it is not applied here.
- **Status:** open; recommended correction, not yet applied.

### F3. Process and status notes in current documents

- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5 ("Tidy-up if the repository will be shared") says that `PRODUCT_REQUIREMENTS.md` "quotes working instructions and lists private tooling" and that the first commit "holds an earlier `PROJECT_PROGRESS.md` that did". `PROJECT_PROGRESS.md` is a phase log with approval language.
- **Risk:** low to medium. The notes read as internal and would be unusual in a public repository. `PROJECT_PROGRESS.md` itself contains no private material, only the project's own progress record.
- **Recommendation:** delete section 5 of `ASSIGNMENT_COMPLIANCE.md` once F2 is fixed. Keep `PROJECT_PROGRESS.md`, since it is the project's record, but reword its approval lines to plain status.
- **Status:** open.

### F4. Personal email address in Git author and committer metadata

- **Where:** all five commits. The author and committer name is `Kirtee Bhat`, with a personal email address from a general email provider. The address is not repeated in this document or in any tracked file.
- **Risk:** medium. Commit metadata is public on any hosting service. It is personal information that the author may not want published.
- **Recommendation:** (a) for future commits, set the Git identity to a privacy-preserving address (for example the hosting service's no-reply address) through `git config`. This does not rewrite history. (b) For past commits, rewriting is the only way to change them. **That needs your explicit approval.** (c) Confirm that the name `Kirtee Bhat` is the identity you want public. The account used for the project is not in the repository.
- **Status:** open; awaiting decision.

### F5. Development preview page in the repository

- **Where:** `design-system.html` and `src/preview/`. The page shows swatches, components and a placeholder search field.
- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
- **Recommendation:** keep it. If you prefer a repository without it, remove it after the design-system check is retired; that is a decision for you.
- **Status:** accepted with note.

### F6. Fictional names and bank in the dataset

- **Where:** `data/raw/filings.json`. The file's own `note` field says "This company and every figure are made up." It names individuals (for example Meera Joshi, Arvind Rao and Farah Khan) and a lender, "Sample Bank".
- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
- **Recommendation:** keep the file byte for byte, as the project requires. If you want to be cautious, confirm that none of these names belongs to a real person.
- **Status:** accepted; confirm the names if you wish.

### F7. Secret scan and sensitive file check

- **Where:** every commit, every file version, and the working tree.
- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are excluded by `.gitignore` and are not present in history.
- **Limit:** pattern matching does not catch every secret. The repository has no credentials to rotate.
- **Status:** clear.

### F8. Local paths and machine details

- **Where:** every commit and the working tree.
- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.local.json`, which is a standard exclusion and reveals nothing.
- **Status:** clear.

### F9. Evidence and AI development records

- **Where:** not in the repository. Screenshots and diagnostic output from QA runs are in a local scratch folder outside the project. Development transcripts are kept outside the project.
- **Risk:** none to publication, because they are not committed. They are required AI-development evidence and must not be deleted.
- **Recommendation:** keep them locally. Do not add them to the repository unless you decide to. The README states that transcripts are not included.
- **Status:** clear; keep.

### F10. Build output and ignored folders

- **Where:** `dist/`, `coverage/`, `node_modules/`, `tsconfig.tsbuildinfo`.
- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps and no private strings. `coverage/` holds local coverage reports with source excerpts; it is not published.
- **Status:** clear.

## Application security

| Topic | Finding |
|---|---|
| Network requests at run time | None. The page does not fetch data, fonts or scripts from other hosts. Fonts are bundled from npm packages |
| Storage | None. No cookies, `localStorage` or `sessionStorage` |
| User input | The filter and the year selection change only the page. No form is submitted, and no input is sent anywhere |
| HTML injection | None. The source does not use `innerHTML`, `dangerouslySetInnerHTML` or `eval` |
| External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
| Analytics and third-party scripts | None |
| Source maps | Not published |
| Headers | Not verifiable locally. See [DEPLOYMENT.md](DEPLOYMENT.md) for the recommended headers |
| Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |

## Decisions needed before public visibility

1. **F1:** keep or rewrite the first commit's working notes (rewriting needs approval).
2. **F4:** keep, or rewrite, the personal email address in commit metadata (rewriting needs approval). Confirm the public name.
3. **F2 and F3:** approve the recommended edits to the two current documents.
4. **Visibility:** the repository stays local, with no remote. Making it public is a separate decision.

Until decisions 1 to 4 are resolved, this repository should not be made public. Publishing the **site** (the built page) does not publish the repository, but the site's deployment source may be the repository, so the same decisions apply to the deployment.
```

---

### 2464. Tool result

*2026-12-26 19:23:25 IST · saved record 6744*

Tool: **Bash** · call `[TOOL_CALL_0831]`

<!-- copy line=6744 part=0.0 field="result" bytes=20551 fenced=1 -->
```text
./docs/ACCEPTANCE_CRITERIA.md:3:Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phas
./docs/ACCEPTANCE_CRITERIA.md:57:## State at Phase 12
./docs/ASSIGNMENT_COMPLIANCE.md:9:So this is **not** a check against the brief. Required features, submission format, judging criteria and deadline may include things not listed here. It compares the project with what can be read: the publi
./docs/ASSIGNMENT_COMPLIANCE.md:15:| Build a project; any AI tools allowed | Built |
./docs/ASSIGNMENT_COMPLIANCE.md:64:4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
./docs/ASSIGNMENT_COMPLIANCE.md:73:- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
./docs/ASSIGNMENT_COMPLIANCE.md:74:- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
./docs/ASSIGNMENT_COMPLIANCE.md:77:- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
./docs/DEPLOYMENT.md:3:Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. Deployment waits for the author's approval after the privacy audit ([SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND
./docs/DEPLOYMENT.md:34:## Steps (when approved)
./docs/DEPLOYMENT.md:36:1. Confirm the privacy audit findings are resolved or accepted, and approve the repository's visibility.
./docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
./docs/FINAL_QA_CHECKLIST.md:22:- [ ] `/robots.txt` returns `User-agent: *` and `Allow: /`, as plain text.
./docs/PERFORMANCE_REPORT.md:3:Phase 14, 26 December 2026. Measured with Lighthouse 13.9.1 in headless Microsoft Edge, on the production build (`npm run build`, served by `vite preview`). Mobile runs use Lighthouse's simulated phone: a 412�
./docs/PERFORMANCE_REPORT.md:7:| | Before (Phase 13) | After (Phase 14) | Target |
./docs/PERFORMANCE_REPORT.md:41:- Added `public/robots.txt` with `User-agent: *` and `Allow: /`. Before, the host served the page in place of the file, which Lighthouse reported as invalid. The file allows crawling; the `noindex` meta tag s
./docs/PERFORMANCE_REPORT.md:62:| Pre-render the whole page at build time | Largest gain | An architectural change, which the phase rules this out |
./docs/PERFORMANCE_REPORT.md:72:Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on 
./docs/PERFORMANCE_REPORT.md:88:- The "before" files are kept in `scratchpad/p14/baseline/final` (outside the repository).
./docs/PRODUCT_REQUIREMENTS.md:3:Status: draft 1 (Phase 1). **The take-home brief has not been read**; requirements marked "from brief" are pending.
./docs/PRODUCT_REQUIREMENTS.md:23:| A public web page built on the supplied static dataset | Master instructions |
./docs/PRODUCT_REQUIREMENTS.md:24:| Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
./docs/PRODUCT_REQUIREMENTS.md:26:| Explainable and modifiable live | Master instructions |
./docs/PRODUCT_REQUIREMENTS.md:57:Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D or heavy scroll animation.
./docs/PRODUCT_REQUIREMENTS.md:79:| 15 phases against a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
./docs/PRODUCT_REQUIREMENTS.md:82:## 8. Tools for later phases
./docs/PRODUCT_REQUIREMENTS.md:87:| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
./docs/PRODUCT_REQUIREMENTS.md:91:| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
./docs/PRODUCT_REQUIREMENTS.md:93:Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex and React Native ski
./docs/REFERENCE_ANALYSIS.md:3:Inspected 25 December 2026 (Phase 1).
./docs/REFERENCE_ANALYSIS.md:54:**Second source (read in Phase 4):** `https://api.filesure.in/tokens.css` names "Filesure Design System.fig" as its source. Lavender 500/600, rust 500 and text #192839 match the careers tokens, so these are c
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:3:How the page adapts to screen size, how it works without a mouse or without sight, what was checked and what was not. Phase 12, 25 December 2026; updated in Phase 13, 26 December 2026. Target: WCAG 2
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:33:## 3. What Phase 12 fixed
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:51:### Fixed in Phase 13
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:81:- The drawing itself is hidden from assistive technology. Phase 12 counted 39 unnamed groups in Edge’s accessibility tree. The Phase 13 count, made with everything open, was 55 on the Phase 12 bui
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:94:- Not at 3:1: the borders of unchosen year buttons (about 1.2:1) and of the filing-type menu (about 1.5:1). Each is identified by its text or arrow. Left as approved.
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:122:### Lighthouse 13.9.1 (Phase 13 build)
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:124:The results after Phase 14 are in [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md).
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:142:Not a page fault: the robots, crawlability, llms.txt and agent-manifest audits fail because the page is deliberately `noindex` and no such files exist.
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:148:The Phase 13 assertions were run against the Phase 12 build and failed there, as they should. The two Phase 12 checks were also run against the Phase 11 build, to make sure they can fail: the respo
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:152:- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each 
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:153:- Edge’s accessibility tree was read, which is not a screen-reader test. Year options, filing rows, source buttons and the three chart images had names, and choosing a year put its result and sta
./docs/RESPONSIVE_AND_ACCESSIBILITY.md:155:Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:
./docs/SECURITY_AND_PRIVACY_AUDIT.md:22:| Local machine paths (`C:\Users…`) in content | **None found** |
./docs/SECURITY_AND_PRIVACY_AUDIT.md:29:| AI development transcripts in the repository | **None**; they are kept outside the repository and must not be deleted |
./docs/SECURITY_AND_PRIVACY_AUDIT.md:35:### F1. Working instructions and tool notes in the first commit (history)
./docs/SECURITY_AND_PRIVACY_AUDIT.md:37:- **Where:** commit `96b17fc`, `PROJECT_PROGRESS.md`, section "Standing rules (from the master instructions)", and a line noting that an MCP server "is not signed in". The same commit's `docs/PRODUCT_
./docs/SECURITY_AND_PRIVACY_AUDIT.md:38:- **Risk:** medium. The text describes how the work was directed: phase rules, approval steps, and the names of tools and their state. It contains no credentials. A reader could take it as private pro
./docs/SECURITY_AND_PRIVACY_AUDIT.md:39:- **Recommendation:** decide whether this is acceptable. If not, rewrite history to remove that file version. **Rewriting history changes every later commit hash and needs your explicit approval.** Do
./docs/SECURITY_AND_PRIVACY_AUDIT.md:40:- **Status:** open; awaiting decision.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:42:### F2. Tool names and skill decisions in a current document
./docs/SECURITY_AND_PRIVACY_AUDIT.md:44:- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, lines 23, 26, 79, 91 and 93. It names the design, chart, UX and React tools used, and records skills "skipped" and an MCP server "not signed in". Lines 23 
./docs/SECURITY_AND_PRIVACY_AUDIT.md:46:- **Recommendation:** remove the tooling table and the "Skipped" paragraph, and replace the "Master instructions" source with "the take-home brief (not yet read)". Keep the product requirements themse
./docs/SECURITY_AND_PRIVACY_AUDIT.md:51:- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5 ("Tidy-up if the repository will be shared") says that `PRODUCT_REQUIREMENTS.md` "quotes working instructions and lists private tooling" and tha
./docs/SECURITY_AND_PRIVACY_AUDIT.md:53:- **Recommendation:** delete section 5 of `ASSIGNMENT_COMPLIANCE.md` once F2 is fixed. Keep `PROJECT_PROGRESS.md`, since it is the project's record, but reword its approval lines to plain status.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:60:- **Recommendation:** (a) for future commits, set the Git identity to a privacy-preserving address (for example the hosting service's no-reply address) through `git config`. This does not rewrite hist
./docs/SECURITY_AND_PRIVACY_AUDIT.md:61:- **Status:** open; awaiting decision.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:80:- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are exclud
./docs/SECURITY_AND_PRIVACY_AUDIT.md:87:- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.local.json`, which i
./docs/SECURITY_AND_PRIVACY_AUDIT.md:90:### F9. Evidence and AI development records
./docs/SECURITY_AND_PRIVACY_AUDIT.md:92:- **Where:** not in the repository. Screenshots and diagnostic output from QA runs are in a local scratch folder outside the project. Development transcripts are kept outside the project.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:93:- **Risk:** none to publication, because they are not committed. They are required AI-development evidence and must not be deleted.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:119:1. **F1:** keep or rewrite the first commit's working notes (rewriting needs approval).
./docs/SECURITY_AND_PRIVACY_AUDIT.md:120:2. **F4:** keep, or rewrite, the personal email address in commit metadata (rewriting needs approval). Confirm the public name.
./docs/SECURITY_AND_PRIVACY_AUDIT.md:121:3. **F2 and F3:** approve the recommended edits to the two current documents.
./docs/TECHNICAL_ARCHITECTURE.md:3:What the repository contains as of 25 December 2026, updated in Phase 12. Written retrospectively (Phase 3). For how data moves, see [DATA_FLOW.md](DATA_FLOW.md).
./docs/TECHNICAL_ARCHITECTURE.md:64:The year panel once calculated margin itself (risk R3); since Phase 9 it shows the engine’s value.
./docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real da
./docs/TECHNICAL_ARCHITECTURE.md:127:| Year chosen to first repaint, before Phase 11 | 111 ms | 586 ms |
./docs/TECHNICAL_ARCHITECTURE.md:131:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated ph
./docs/TECHNICAL_ARCHITECTURE.md:141:| R3 | The year panel calculated margin itself | Fixed in Phase 9 |
./docs/UX_ARCHITECTURE.md:3:Status: proposed in Phase 5, approved and since built. Where the built page differs, see "As built" below. Figures are from [DATASET_AUDIT.md](DATASET_AUDIT.md). Behaviour is in [INTERACTION_SPECIFICATION.md](INT
./docs/UX_ARCHITECTURE.md:36:**As built (Phase 11).** The separate event list became one timeline in three chapters, with expandable entries in four kinds (milestone, money, people and ownership, about the records). The order above is the b
./PROJECT_PROGRESS.md:35:- No database, auth, external AI API or backend unless a real need appears.
./PROJECT_PROGRESS.md:38:## Phase status
./PROJECT_PROGRESS.md:40:| Phase | Title | Status |
./PROJECT_PROGRESS.md:42:| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
./PROJECT_PROGRESS.md:43:| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
./PROJECT_PROGRESS.md:44:| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
./PROJECT_PROGRESS.md:45:| 4 | FileSure design system | Approved |
./PROJECT_PROGRESS.md:46:| 5 | Storytelling UX architecture | Approved |
./PROJECT_PROGRESS.md:47:| 6 | High-fidelity UI | Approved |
./PROJECT_PROGRESS.md:48:| 7 | Financial processing engine | Approved |
./PROJECT_PROGRESS.md:49:| 8 | Company story and timeline | Approved |
./PROJECT_PROGRESS.md:50:| 9 | Financial charts and visual storytelling | Approved |
./PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
./PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |
./PROJECT_PROGRESS.md:54:| 11 | Full application integration | Approved; commit 728be57 |
./PROJECT_PROGRESS.md:55:| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
./PROJECT_PROGRESS.md:56:| 13 | Quality assurance, usability and regression testing | Delivered; awaiting approval, not committed |
./PROJECT_PROGRESS.md:57:| 14 | Final polish, performance and deployment preparation | Delivered locally; awaiting approval. Not committed, not pushed, not deployed |
./PROJECT_PROGRESS.md:58:| 15 | Titles not yet provided | Not started; Phase 15 on hold |
./PROJECT_PROGRESS.md:66:## Phase 14 output
./PROJECT_PROGRESS.md:76:- Privacy audit: no secrets, no personal identifiers and no local paths in any commit. Found: working instructions and tool notes in the first commit's `PROJECT_PROGRESS.md` (history); tooling lines in `docs/PRODUCT
./PROJECT_PROGRESS.md:80:## Phase 13 output
./PROJECT_PROGRESS.md:103:## Phase 12 output
./PROJECT_PROGRESS.md:112:## Phase 11 output
./PROJECT_PROGRESS.md:125:After review (approved)
./PROJECT_PROGRESS.md:134:## Phase 10 output
./PROJECT_PROGRESS.md:144:## Pre-Phase 10 output
./PROJECT_PROGRESS.md:151:## Phase 9 output
./PROJECT_PROGRESS.md:158:- Left open at the time: audit risks R1, R2, R4, R5 (all closed before Phase 10)
./PROJECT_PROGRESS.md:160:## Phase 3 output (retrospective, done after Phase 8)
./PROJECT_PROGRESS.md:167:## Phase 8 output
./PROJECT_PROGRESS.md:176:## Phase 7 output
./PROJECT_PROGRESS.md:183:- The page was pointed at the engine in Phase 8
./PROJECT_PROGRESS.md:185:## Phase 6 output
./PROJECT_PROGRESS.md:189:- src/data/view.ts was hand-written from the audit at this stage; removed in Phase 8, when the page began reading the engine
./PROJECT_PROGRESS.md:193:## Phase 5 output
./PROJECT_PROGRESS.md:197:- Dependency noted then: the page needs the data layer (built in Phase 7)
./PROJECT_PROGRESS.md:200:## Phase 4 output
./PROJECT_PROGRESS.md:209:## Phase 2 output
./PROJECT_PROGRESS.md:216:## Phase 1 output
./PROJECT_PROGRESS.md:231:- Page wording comes from fixed templates fed by the calculations; no AI text at run time.
./PROJECT_PROGRESS.md:240:- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections
./PROJECT_PROGRESS.md:244:Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vuln
./PROJECT_PROGRESS.md:246:Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit 
./PROJECT_PROGRESS.md:248:Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below)
./PROJECT_PROGRESS.md:250:Phase 12 (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabilities. Brows
./PROJECT_PROGRESS.md:252:Phase 11 pre-commit (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below)
./PROJECT_PROGRESS.md:254:Phase 11 after review (25 Dec 2026): typecheck and lint clean; 154 unit tests passed; coverage of loaded files 88% statements, lines and branches; build succeeded; audit verifier 74/74; npm audit found no vulnerabi
./PROJECT_PROGRESS.md:256:Phase 11 (25 Dec 2026): typecheck and lint clean; 153 unit tests passed; coverage of loaded files 88% lines, 88% branches (lower than Phase 10 because page components are now loaded by a unit test); build succeeded
./PROJECT_PROGRESS.md:258:Phase 10 (25 Dec 2026): typecheck and lint clean; 146 unit tests passed (one failed on the first run: a faulty ID pattern in the new test); coverage of loaded files 98% lines, 95% branches; build succeeded; audit v
./PROJECT_PROGRESS.md:262:Pre-Phase 10 (25 Dec 2026): typecheck and lint clean; 130 unit tests passed; build succeeded; audit verifier 74/74; story and preview browser checks passed in Edge. Temporary damaged builds checked in Edge: damaged
./PROJECT_PROGRESS.md:264:Phase 9 (25 Dec 2026): typecheck and lint clean; 120 unit tests passed; build succeeded; story-page browser checks passed in Edge at 360 to 1920px. Screenshots viewed at 390 and 1280px. Not tested: Firefox, Safari,
./PROJECT_PROGRESS.md:266:Phase 3 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed; coverage of loaded files 99% lines, 89% branches; build succeeded; npm audit found no vulnerabilities; a temporary probe on altered data (sinc
./PROJECT_PROGRESS.md:268:Phase 2: `python scripts/audit/verify.py` 74/74 passed. With one figure deliberately corrupted it reported a failure, then passed again after restoring.
./PROJECT_PROGRESS.md:270:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, key
./PROJECT_PROGRESS.md:272:Phase 6 (25 Dec 2026): typecheck and lint clean; 34 unit tests passed; build succeeded; story-page and preview browser checks passed in Edge (360 to 1920px: overflow, axe, touch targets, console; year selection by 
./PROJECT_PROGRESS.md:274:Phase 7 (25 Dec 2026): 102 unit tests passed; service coverage about 99% lines, 93% branches; typecheck and lint clean; three deliberately broken rules were each caught; browser checks passed after the change to fi
./PROJECT_PROGRESS.md:276:Phase 8 (25 Dec 2026): typecheck and lint clean; 107 unit tests passed (two failed on the first run: one faulty test and one grammar bug, "one directors"; both fixed); build succeeded; story-page and preview browse
./public/robots.txt:1:User-agent: *
./README.md:26:There is no backend, database, login or AI service at run time. The page is static.
./README.md:101:## How AI tools were used
./README.md:103:The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next b
./README.md:107:- [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md): phase log, decisions and testing results
./scripts/qa/check-figures.mjs:1:// Compares the figures on the built page with the source file, working them out again from scratch.
./src/services/narrative/story.ts:1:/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
```

---

### 2465. Claude

*2026-12-26 19:23:38 IST · saved record 6753 · model claude-opus-5-6*

<!-- noreasoning line=6753 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2466. Claude

*2026-12-26 19:23:38 IST · saved record 6754 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6754 part=0 field="thinking" bytes=281 fenced=1 -->
```text
No GitHub username is configured on this machine, so I need you to supply the no-reply address, since guessing could credit the commits to someone else. I'll rewrite the history with git's low-level commands rather than filter-branch, which leaves the uncommitted work untouched.


```

---

### 2467. Claude

*2026-12-26 19:23:40 IST · saved record 6755 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0832]`

`command`:

<!-- copy line=6755 part=0 field="input:command" bytes=700 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git show 630d3fe:PROJECT_PROGRESS.md | sed -n '1,70p'; echo "...."; for c in 630d3fe c01af2c 728be57 d6ced31; do echo "## $c"; git show $c:PROJECT_PROGRESS.md | grep -nE 'tool selection|private tool|global|standards|signed|working instr|privacy|rewrite|employer' ; done; echo; for c in $(git rev-list --reverse HEAD); do git ls-tree -r $c | grep -E 'PROJECT_PROGRESS|PRODUCT_REQ|ASSIGNMENT_COMP'; git show $c:docs/PRODUCT_REQUIREMENTS.md | grep -c $'\r'; done; git config core.autocrlf; cat .gitattributes 2>/dev/null; file docs/PRODUCT_REQUIREMENTS.md docs/ASSIGNMENT_COMPLIANCE.md PROJECT_PROGRESS.md; git show 96b17fc:PROJECT_PROGRESS.md | grep -nE 'global|standards|tool'
```

<!-- copy line=6755 part=0 field="input-rest" bytes=88 fenced=1 -->
```json
{
 "description": "Read the later cleaned version of the notes and check line endings"
}
```

---

### 2468. Tool result

*2026-12-26 19:23:43 IST · saved record 6756*

Tool: **Bash** · call `[TOOL_CALL_0832]`

<!-- copy line=6756 part=0.0 field="result" bytes=5975 fenced=1 -->
```text
# Project progress: FileSure company story

Product: financial storytelling page for Tarangini Packaging Private Limited.

## Sources

- Dataset: https://careers.filesure.in/public/data/filings.json
- Brief: https://careers.filesure.in/project
- Reference site: https://www.filesure.in/

Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.

## Project principles

Product
- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
- Audience: company owners, business professionals, lawyers, CAs. No financial or technical expertise assumed.
- Production quality, not a generic dashboard or template.

Data integrity
- No invented figures, events or filing information.
- Missing is never zero.
- Never silently discard records or correct suspicious figures.
- No growth across missing or incomparable periods without stating the limitation.
- Every important insight traces to its filing.
- Separate confirmed inconsistencies from possible anomalies needing human verification.

Brand
- Inspect the real FileSure site first and extend its identity.
- Document measured design tokens. Never present an approximation as exact.

Technical
- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React.
- Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
- No database, auth, external AI API or backend unless a real need appears.
- A test or deployment is recorded only if it happened.

## Phase status

| Phase | Title | Status |
|---|---|---|
| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
| 4 | FileSure design system | Approved |
| 5 | Storytelling UX architecture | Approved |
| 6 | High-fidelity UI | Approved |
| 7 | Financial processing engine | Approved |
| 8 | Company story and timeline | Approved |
| 9 | Financial charts and visual storytelling | Approved |
| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
| 10-15 | Titles not yet provided | Not started |

## Assignment compliance (25 Dec 2026)

- docs/ASSIGNMENT_COMPLIANCE.md
- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
- Missing for submission: brief review, deployment, README, device and screen reader testing

## Pre-Phase 10 output

- Fixed audit risks R1, R2 and R4, and a related crash (loan registration with an unreadable date)
- src/data/filings.ts, SourceRef, Filings, loan rules, timeline wording, PageBoundary, static fallback in index.html
- tests/unit/evidence.test.ts and robustness.test.ts
- Git repository on branch main; first commit 96b17fc (local only, no remote)

## Phase 9 output

- Money section: revenue, profit or loss and profit margin charts, notes to read first, change-from-the-year-before table
....
## 630d3fe
135:- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
## c01af2c
146:- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
## 728be57
169:- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
## d6ced31
179:- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)

100644 blob 518e42b4d87e8bbfd983f46ad0a7059f4ed8ffa2	PROJECT_PROGRESS.md
100644 blob 7898960628a302fb1824517852eac731335bcc05	docs/PRODUCT_REQUIREMENTS.md
0
100644 blob a6791a71803a3ae3f552c589a38ebf31577bd8b1	PROJECT_PROGRESS.md
100644 blob bac61a1ce12a70b31a1d146129689d560f55075b	docs/ASSIGNMENT_COMPLIANCE.md
100644 blob 7898960628a302fb1824517852eac731335bcc05	docs/PRODUCT_REQUIREMENTS.md
0
100644 blob 0a97f6e4d28a6669f96575925acd1a8a4a0603e1	PROJECT_PROGRESS.md
100644 blob fb85da70cd7840b2cbe09a686e21e7560fce2423	docs/ASSIGNMENT_COMPLIANCE.md
100644 blob 7898960628a302fb1824517852eac731335bcc05	docs/PRODUCT_REQUIREMENTS.md
0
100644 blob 36ece367997682324fbf48295864ca03a3fcc853	PROJECT_PROGRESS.md
100644 blob c2d3e1fd32147108b629e90f54eefad85797efa4	docs/ASSIGNMENT_COMPLIANCE.md
100644 blob 669aabfb648cb3fb98f1ef8ff7931f2d16c82ee8	docs/PRODUCT_REQUIREMENTS.md
0
100644 blob 869116d1581f370bcdc8e9c89abe5b19b1c27437	PROJECT_PROGRESS.md
100644 blob c2d3e1fd32147108b629e90f54eefad85797efa4	docs/ASSIGNMENT_COMPLIANCE.md
100644 blob 669aabfb648cb3fb98f1ef8ff7931f2d16c82ee8	docs/PRODUCT_REQUIREMENTS.md
0
true
* text=auto eol=lf
*.png binary
# The original dataset is kept byte for byte.
data/raw/filings.json -text
docs/PRODUCT_REQUIREMENTS.md:  ASCII text
docs/ASSIGNMENT_COMPLIANCE.md: ASCII text, with very long lines (417)
PROJECT_PROGRESS.md:           Unicode text, UTF-8 text, with very long lines (1085)
43:- Frontend work also follows a separate frontend design standards document.
74:- Panel and tooltips show exact rupees, the number as filed and the filing
136:- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
152:- The global design standards say each project gets its own identity; this project extends FileSure's. Project requirements win, per the standards' own section 1.9.
165:Phase 4 (25 Dec 2026): typecheck and lint clean; 29 unit tests passed; build succeeded; browser checks in Edge passed at 360, 390, 768, 1024, 1280 and 1920px (console, overflow, axe, axis labels, touch targets, keyboard, tooltip). Audit verifier 74/74. Not tested: Firefox, Safari, real devices, screen reader, Lighthouse. Phase 1 checks actually run: dataset profile script (19 records, one duplicate ID, unit conversions) and contrast ratios for the brand colours.
```

---

### 2469. Claude

*2026-12-26 19:23:49 IST · saved record 6759 · model claude-opus-5-6*

<!-- noreasoning line=6759 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2470. Claude

*2026-12-26 19:23:49 IST · saved record 6760 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6760 part=0 field="thinking" bytes=276 fenced=1 -->
```text
The second commit has a clean "Project principles" section, and I'm putting that wording into the first commit, keeping the product and data rules while dropping the private process lines. Then the script asserts each replacement and takes the email as an optional argument.


```

---

### 2471. Claude

*2026-12-26 19:24:06 IST · saved record 6761 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0833]`

`command`:

<!-- copy line=6761 part=0 field="input:command" bytes=6096 fenced=1 -->
```bash
B="[PRIVATE_BACKUP_PATH_REDACTED]"; cat > "$B/rewrite_history.py" <<'EOF'
"""Rewrite main so that private working notes (and, if --email is given, the personal email) leave the history.

Usage: python rewrite_history.py <repo> [--email ADDRESS] [--apply]
Works on git objects only: the working tree is never touched. Without --apply the branch does not move.
"""
import os, re, subprocess, sys

repo = sys.argv[1]
email = sys.argv[sys.argv.index('--email') + 1] if '--email' in sys.argv else None
apply_ = '--apply' in sys.argv
NAME = 'Kirtee Bhat'
if email and not re.fullmatch(r'(\d+\+)?[A-Za-z0-9-]+@users\.noreply\.github\.com', email):
    sys.exit('not a GitHub no-reply address')

def git(*a, data=None, env=None):
    r = subprocess.run(['git', '-C', repo, *a], input=data, capture_output=True, env={**os.environ, **(env or {})})
    if r.returncode: sys.exit(f'git {a}: {r.stderr.decode()}')
    return r.stdout

def sub1(text, old, new):
    """Replace text that must be present exactly once."""
    assert text.count(old) == 1, (text.count(old), old[:70])
    return text.replace(old, new)

def section(text, start, end):
    i = text.index(start); return text[i:text.index(end, i)]

OLD_IDS = '96b17fc|630d3fe|c01af2c|728be57|d6ced31'

def progress(t, principles):
    if '## Standing rules' in t:
        t = sub1(t, section(t, '## Standing rules', '## Phase status'), principles)
        t = sub1(t, '| 0 | Master instructions received | Done |\n', '')
        t = re.sub(r'Approved \((?:next phase issued|Phase \d+ issued|moving on to Phase \d+)\)', 'Approved', t)
        t = re.sub(r'approved \(Phase \d+ issued\)', 'approved', t)
        lines = [l for l in t.split('\n') if not l.startswith(('- The global design standards say', '- The 21st MCP server'))]
        assert len(lines) == len(t.split('\n')) - 2
        t = '\n'.join(lines)
    t = t.replace('(includes tool selection and recommended approach)', '(includes quality checks and recommended approach)')
    # Commit ids change in the rewrite, so the documents stop naming them.
    t = re.sub(rf'first commit (?:{OLD_IDS})', 'first commit made', t)
    return re.sub(rf'; commit (?:{OLD_IDS})', '; committed', t)

def prd(t):
    if 'Master instructions' not in t: return t
    t = t.replace('| Master instructions |', '| Project requirement |')
    t = sub1(t, '15 phases against a task sized at 3 hours inside 72 hours', 'More scope than a task sized at 3 hours inside 72 hours')
    return sub1(t, section(t, '## 8. Tools for later phases', '## 9. Recommended approach'), '''## 8. Design and quality checks

| Area | What it covers |
|---|---|
| Visual design | Composition and copy. Colour and type are already fixed by FileSure |
| Charts | Form, marks, colour validation, accessible tables |
| UX | Accessibility and data display |
| React | Code quality and performance |
| Final audit | Interface and accessibility review before release |
| Primitives | A component library only if a dialog, tabs or tooltip needs accessible behaviour |

Not used: animation and 3D libraries. Motion is minimal and CSS is enough.

''')

def compliance(t):
    t = t.replace('against commit `96b17fc`', 'against the first commit')
    if '## 5. Tidy-up' not in t: return t
    t = sub1(t, '## 5. Tidy-up if the repository will be shared', '## 5. Documents that were out of date')
    t = sub1(t, 'A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:', 'A review found no secrets, and these differences between documents and build:')
    line = section(t, '- `PRODUCT_REQUIREMENTS.md` quotes', '- `ACCEPTANCE_CRITERIA.md`')
    return sub1(t, line, '')

if __name__ == '__main__':
    commits = git('rev-list', '--reverse', 'main').decode().split()
    principles = section(git('show', f'{commits[1]}:PROJECT_PROGRESS.md').decode(), '## Project principles', '## Phase status')
    rules = {'PROJECT_PROGRESS.md': lambda t: progress(t, principles), 'docs/PRODUCT_REQUIREMENTS.md': prd, 'docs/ASSIGNMENT_COMPLIANCE.md': compliance}
    index = os.path.join(os.path.abspath(repo), '.git', 'rewrite-index')
    env, new = {'GIT_INDEX_FILE': index}, {}
    for c in commits:
        git('read-tree', c, env=env)
        for path, rule in rules.items():
            entry = git('ls-tree', c, '--', path).decode()
            if not entry: continue
            mode, _, blob = entry.split('\t')[0].split()
            old = git('cat-file', 'blob', blob).decode('utf-8')
            out = rule(old)
            if out != old:
                sha = git('hash-object', '-w', '--stdin', data=out.encode('utf-8')).decode().strip()
                git('update-index', '--cacheinfo', f'{mode},{sha},{path}', env=env)
        tree = git('write-tree', env=env).decode().strip()
        parents = git('show', '-s', '--format=%P', c).decode().split()
        f = git('show', '-s', '--format=%ae%n%aI%n%ce%n%cI', c).decode().split('\n')
        ids = {'GIT_AUTHOR_NAME': NAME, 'GIT_COMMITTER_NAME': NAME, 'GIT_AUTHOR_EMAIL': email or f[0], 'GIT_AUTHOR_DATE': f[1],
               'GIT_COMMITTER_EMAIL': email or f[2], 'GIT_COMMITTER_DATE': f[3]}
        message = git('cat-file', 'commit', c).split(b'\n\n', 1)[1]
        args = [x for p in parents for x in ('-p', new[p])]
        new[c] = git('commit-tree', tree, *args, data=message, env=ids).decode().strip()
        print(c, '->', new[c])
    os.remove(index)
    if apply_:
        git('update-ref', '-m', 'rewrite history', 'refs/heads/main', new[commits[-1]], commits[-1])
        print('main moved')
EOF
S="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/rehearsal"; rm -rf "$S"; git clone -q "$B/[PRIVATE_BACKUP_FILE_REDACTED]" -b main "$S" && cd "$S" && git remote remove origin && python "$B/rewrite_history.py" "$S" --apply | tee map1.txt && echo "=== diffs old->new" && while read o _ n; do [ "$o" = main ] && continue; echo "## ${o:0:7}"; git diff --stat $o $n | cat; done < map1.txt; F=$(sed -n 1p map1.txt); echo "=== first commit diff"; git diff ${F:0:40} ${F: -40} | cat
```

<!-- copy line=6761 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Write the rewrite script and rehearse it on a scratch clone"
}
```

---

### 2472. Tool result

*2026-12-26 19:24:16 IST · saved record 6768*

Tool: **Bash** · call `[TOOL_CALL_0833]`

<!-- copy line=6768 part=0.0 field="result" bytes=8876 fenced=1 -->
```text
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291 -> e9bcfb24d5d820bf31597189a65e28cd98fabfba
630d3fef160c8058ceb44c491c944897464aa9bf -> 19b30b9705b0a6e13ca7d914fb976e117f2ddcc5
c01af2c1ce51b326b0485936f83eb3afce5d843e -> 197e5b8e9ee3a819820e7cd9b474c03842374575
728be57c54d0d780b1fe03b194f0e34b85f8f4a3 -> 45af427607bd878da8b68ad00385cc11586c7e0d
d6ced315ab043950512847533d1ac63b0820e54d -> d023aa297f8994408ababd2d1a86aa2735952c5a
main moved
=== diffs old->new
## 96b17fc
fatal: ambiguous argument 'e9bcfb24d5d820bf31597189a65e28cd98fabfba?': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
## 630d3fe
fatal: ambiguous argument '19b30b9705b0a6e13ca7d914fb976e117f2ddcc5?': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
## c01af2c
fatal: ambiguous argument '197e5b8e9ee3a819820e7cd9b474c03842374575?': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
## 728be57
fatal: ambiguous argument '45af427607bd878da8b68ad00385cc11586c7e0d?': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
## d6ced31
fatal: ambiguous argument 'd023aa297f8994408ababd2d1a86aa2735952c5a?': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
=== first commit diff
diff --git a/PROJECT_PROGRESS.md b/PROJECT_PROGRESS.md
index 518e42b..456d261 100644
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
@@ -10,14 +10,7 @@ Product: financial storytelling page for Tarangini Packaging Private Limited.
 
 Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.
 
-## Standing rules (from the master instructions)
-
-Process
-- 15 phases, one prompt at a time. Stop after each and wait for approval.
-- Per phase: understand, inspect code and skills, plan, implement, test, fix, report (changes and why, files, commands with actual results, known issues, open decisions, readiness).
-- Do not replace working functionality without a reason.
-- Never claim a test or deployment that did not happen.
-- The result must be explainable and modifiable in a live technical interview.
+## Project principles
 
 Product
 - A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
@@ -37,24 +30,23 @@ Brand
 - Document measured design tokens. Never present an approximation as exact.
 
 Technical
-- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React where appropriate.
+- React, TypeScript, Vite; Tailwind CSS, Recharts, Lucide React.
 - Separate: data models, validation, normalization, calculations, anomaly detection, narrative, UI, tests.
 - No database, auth, external AI API or backend unless a real need appears.
-- Frontend work also follows a separate frontend design standards document.
+- A test or deployment is recorded only if it happened.
 
 ## Phase status
 
 | Phase | Title | Status |
 |---|---|---|
-| 0 | Master instructions received | Done |
-| 1 | Project discovery | Approved (Phase 2 issued). Gaps remain: brief and main site not read |
-| 2 | Dataset audit | Approved (next phase issued); decisions A to D not explicitly confirmed |
-| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved (Phase 9 issued) |
-| 4 | FileSure design system | Approved (next phase issued) |
-| 5 | Storytelling UX architecture | Approved (next phase issued) |
-| 6 | High-fidelity UI | Approved (next phase issued) |
-| 7 | Financial processing engine | Approved (next phase issued) |
-| 8 | Company story and timeline | Approved (moving on to Phase 9) |
+| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
+| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
+| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
+| 4 | FileSure design system | Approved |
+| 5 | Storytelling UX architecture | Approved |
+| 6 | High-fidelity UI | Approved |
+| 7 | Financial processing engine | Approved |
+| 8 | Company story and timeline | Approved |
 | 9 | Financial charts and visual storytelling | Approved |
 | Pre-10 | Architecture risks and git setup | Delivered; awaiting approval |
 | 10-15 | Titles not yet provided | Not started |
@@ -133,7 +125,7 @@ Technical
 
 ## Phase 1 output
 
-- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
+- docs/PRODUCT_REQUIREMENTS.md (includes quality checks and recommended approach)
 - docs/REFERENCE_ANALYSIS.md (includes observed tokens and dataset profile)
 - docs/ACCEPTANCE_CRITERIA.md
 
@@ -149,8 +141,6 @@ Proposed, not yet approved: static React + TypeScript + Vite; money stored as in
 
 - Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
 - filesure.in company page, About page and navigation not seen. Screenshots needed.
-- The global design standards say each project gets its own identity; this project extends FileSure's. Project requirements win, per the standards' own section 1.9.
-- The 21st MCP server is not signed in. Not currently needed.
 
 ## Testing results
 
diff --git a/docs/PRODUCT_REQUIREMENTS.md b/docs/PRODUCT_REQUIREMENTS.md
index 7898960..1b7efcd 100644
--- a/docs/PRODUCT_REQUIREMENTS.md
+++ b/docs/PRODUCT_REQUIREMENTS.md
@@ -20,10 +20,10 @@ No financial or technical knowledge is assumed.
 
 | Expectation | Source |
 |---|---|
-| A public web page built on the supplied static dataset | Master instructions |
+| A public web page built on the supplied static dataset | Project requirement |
 | Built with any AI tools, within a 72-hour window, sized at about 3 hours | FileSure's public job posting |
 | Likely discussed in a 30-minute video call ("If we like your project, you choose a time") | Job posting |
-| Explainable and modifiable live | Master instructions |
+| Explainable and modifiable live | Project requirement |
 | Submission format, required features, judging criteria | **Unknown: in the brief** |
 
 ## 4. Mandatory requirements
@@ -76,21 +76,21 @@ Not planned: login, database, backend, AI API, dark mode, multiple companies, 3D
 | One-minute target versus showing everything | Overload | Summary first, evidence lower down |
 | Brand purple fails contrast for small text (4.17:1) | Accessibility | Use #864d94 for small text and button fills; #a860b9 for large or decorative use. Confirm visually |
 | Main site not seen | Page may not match the real company profile | Ask for screenshots before visual design |
-| 15 phases against a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
+| More scope than a task sized at 3 hours inside 72 hours | Missing the deadline; over-building is hard to explain live | Confirm deadline; keep optional items last |
 | Page carrying the FileSure logo mistaken for official | Trust | M13 |
 
-## 8. Tools for later phases
+## 8. Design and quality checks
 
-| Role | Choice | Why |
-|---|---|---|
-| Visual design authority | `frontend-design` | Composition and copy. Colour and type are already fixed by FileSure |
-| Chart design | `dataviz` | Form, marks, colour validation, accessible tables |
-| UX reference | `ui-ux-pro-max` | Accessibility and data-display checks only |
-| React quality | `vercel-react-best-practices` | Required for React by the standards |
-| Final audit | `web-design-guidelines` | Required by the standards |
-| Primitives | shadcn MCP, only if a dialog, tabs or tooltip needs it | Accessible behaviour |
-
-Skipped: `design-taste-frontend` (second art director; asks for at least eight sections), GSAP and 3D skills (motion is minimal, CSS is enough), 21st (not signed in, not needed), Convex and React Native skills (not applicable).
+| Area | What it covers |
+|---|---|
+| Visual design | Composition and copy. Colour and type are already fixed by FileSure |
+| Charts | Form, marks, colour validation, accessible tables |
+| UX | Accessibility and data display |
+| React | Code quality and performance |
+| Final audit | Interface and accessibility review before release |
+| Primitives | A component library only if a dialog, tabs or tooltip needs accessible behaviour |
+
+Not used: animation and 3D libraries. Motion is minimal and CSS is enough.
 
 ## 9. Recommended approach
Shell cwd was reset to [PROJECT_FOLDER]
```

---

### 2473. Claude

*2026-12-26 19:24:20 IST · saved record 6771 · model claude-opus-5-6*

<!-- noreasoning line=6771 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2474. Claude

*2026-12-26 19:24:20 IST · saved record 6772 · model claude-opus-5-6*

<!-- copy line=6772 part=0 field="text" bytes=193 fenced=0 -->
The rehearsal did what I wanted. Now a second rehearsal including the email step, to prove that part is ready once the address is known. It uses a placeholder address in the scratch clone only.

---

### 2475. Claude

*2026-12-26 19:24:24 IST · saved record 6773 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0834]`

`command`:

<!-- copy line=6773 part=0 field="input:command" bytes=1072 fenced=1 -->
```bash
B="[PRIVATE_BACKUP_PATH_REDACTED]"; R="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/rehearsal"; cd "$R" && tr -d '\r' < map1.txt | grep -- '->' | while read o _ n; do echo "## ${o:0:7} -> ${n:0:7}"; git diff --stat $o $n | cat; [ "$(git log -1 --format='%B%aI%cI%an%cn' $o)" = "$(git log -1 --format='%B%aI%cI%an%cn' $n)" ] && echo "message, dates, names identical"; done; echo "== compliance diff (tip)"; git diff d6ced31 main -- docs/ASSIGNMENT_COMPLIANCE.md PROJECT_PROGRESS.md | grep '^[-+]'; R2="$R-email"; rm -rf "$R2"; git clone -q "$B/[PRIVATE_BACKUP_FILE_REDACTED]" -b main "$R2"; python "$B/rewrite_history.py" "$R2" --email example@users.noreply.github.com --apply | tail -1; echo "== emails after email rehearsal"; git -C "$R2" log main --format='%an <%ae> | %cn <%ce>' | sort | uniq -c; echo "same trees as rehearsal 1:"; diff <(git -C "$R" log main --format=%T) <(git -C "$R2" log main --format=%T) && echo yes; python "$B/rewrite_history.py" "$R2" --email someone@gmail.com; echo "bad address exit: $?"
```

<!-- copy line=6773 part=0 field="input-rest" bytes=104 fenced=1 -->
```json
{
 "description": "Verify the rehearsal commit by commit and rehearse the email step on another clone"
}
```

---

### 2476. Tool result

*2026-12-26 19:24:33 IST · saved record 6774*

Tool: **Bash** · call `[TOOL_CALL_0834]`

<!-- copy line=6774 part=0.0 field="result" bytes=3036 fenced=1 -->
```text
## 96b17fc -> e9bcfb2
 PROJECT_PROGRESS.md          | 34 ++++++++++++----------------------
 docs/PRODUCT_REQUIREMENTS.md | 28 ++++++++++++++--------------
 2 files changed, 26 insertions(+), 36 deletions(-)
message, dates, names identical
## 630d3fe -> 19b30b9
 PROJECT_PROGRESS.md           |  6 +++---
 docs/ASSIGNMENT_COMPLIANCE.md |  7 +++----
 docs/PRODUCT_REQUIREMENTS.md  | 28 ++++++++++++++--------------
 3 files changed, 20 insertions(+), 21 deletions(-)
message, dates, names identical
## c01af2c -> 197e5b8
 PROJECT_PROGRESS.md           |  6 +++---
 docs/ASSIGNMENT_COMPLIANCE.md |  7 +++----
 docs/PRODUCT_REQUIREMENTS.md  | 28 ++++++++++++++--------------
 3 files changed, 20 insertions(+), 21 deletions(-)
message, dates, names identical
## 728be57 -> 45af427
 PROJECT_PROGRESS.md           |  8 ++++----
 docs/ASSIGNMENT_COMPLIANCE.md |  7 +++----
 docs/PRODUCT_REQUIREMENTS.md  | 28 ++++++++++++++--------------
 3 files changed, 21 insertions(+), 22 deletions(-)
message, dates, names identical
## d6ced31 -> d023aa2
 PROJECT_PROGRESS.md           | 10 +++++-----
 docs/ASSIGNMENT_COMPLIANCE.md |  7 +++----
 docs/PRODUCT_REQUIREMENTS.md  | 28 ++++++++++++++--------------
 3 files changed, 22 insertions(+), 23 deletions(-)
message, dates, names identical
== compliance diff (tip)
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
-| Pre-10 | Architecture risks and git setup | Approved; first commit 96b17fc |
+| Pre-10 | Architecture risks and git setup | Approved; first commit made |
-| 10 | Data quality, anomaly detection and source traceability | Approved; commit c01af2c |
-| 11 | Full application integration | Approved; commit 728be57 |
+| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
+| 11 | Full application integration | Approved; committed |
-- Git repository on branch main; first commit 96b17fc (local only, no remote)
+- Git repository on branch main; first commit made (local only, no remote)
-- docs/PRODUCT_REQUIREMENTS.md (includes tool selection and recommended approach)
+- docs/PRODUCT_REQUIREMENTS.md (includes quality checks and recommended approach)
--- a/docs/ASSIGNMENT_COMPLIANCE.md
+++ b/docs/ASSIGNMENT_COMPLIANCE.md
-Checked 25 December 2026 against commit `96b17fc`.
+Checked 25 December 2026 against the first commit.
-## 5. Tidy-up if the repository will be shared
+## 5. Documents that were out of date
-A pre-commit review found no secrets, but some documents would read oddly to an employer or are out of date:
+A review found no secrets, and these differences between documents and build:
-- `PRODUCT_REQUIREMENTS.md` quotes working instructions and lists private tooling. The first commit also holds an earlier `PROJECT_PROGRESS.md` that did; it stays in history.
main moved
== emails after email rehearsal
      5 Kirtee Bhat <example@users.noreply.github.com> | Kirtee Bhat <example@users.noreply.github.com>
same trees as rehearsal 1:
yes
not a GitHub no-reply address
bad address exit: 1
Shell cwd was reset to [PROJECT_FOLDER]
```

---

### 2477. Claude

*2026-12-26 19:24:36 IST · saved record 6783 · model claude-opus-5-6*

<!-- noreasoning line=6783 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2478. Claude

*2026-12-26 19:24:36 IST · saved record 6784 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6784 part=0 field="thinking" bytes=211 fenced=1 -->
```text
Both rehearsals passed with only the three documents changing. I'm now running the same step on the real repository and fingerprinting every working file before and after to show the uncommitted work survived.


```

---

### 2479. Claude

*2026-12-26 19:24:41 IST · saved record 6785 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0835]`

`command`:

<!-- copy line=6785 part=0 field="input:command" bytes=1586 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && B="[PRIVATE_BACKUP_PATH_REDACTED]"; fp(){ git ls-files -co --exclude-standard | sort | xargs -d '\n' sha256sum; }; fp > "$B/files-before.txt"; [ -z "$(git remote)" ] && [ "$(git rev-list --count --all)" = 5 ] && [ "$(git rev-parse main)" = d6ced315ab043950512847533d1ac63b0820e54d ] || { echo "unexpected state"; exit 1; }
python "$B/rewrite_history.py" . --apply | tr -d '\r' | tee "$B/hash-map-step1.txt" && git reset -q && fp > "$B/files-after.txt"; diff "$B/files-before.txt" "$B/files-after.txt" && echo "working files byte-identical ($(wc -l < "$B/files-after.txt"))"
git reflog expire --expire=now --all && git gc -q --prune=now; git fsck --full --strict 2>&1 | tail -3; echo "fsck exit $?"; echo "refs:"; git for-each-ref | cat; echo "reflog entries: $(git reflog | wc -l)"; echo "old objects still present?"; for h in 96b17fc 630d3fe c01af2c 728be57 d6ced31; do git cat-file -e $h 2>/dev/null && echo "$h STILL THERE" || echo "$h gone"; done; git status --short | wc -l; git remote -v
PYTHONIOENCODING=utf-8 python - "$B" <<'EOF'
import sys; sys.path.insert(0, sys.argv[1].replace('/c/','C:/'))
import rewrite_history as r
for p,f in {'docs/PRODUCT_REQUIREMENTS.md':r.prd,'docs/ASSIGNMENT_COMPLIANCE.md':r.compliance,'PROJECT_PROGRESS.md':lambda t:r.progress(t,'')}.items():
    t=open(p,encoding='utf-8',newline='').read(); n=f(t); open(p,'w',encoding='utf-8',newline='').write(n); print(p,'changed' if n!=t else 'same')
EOF
git diff --stat -- docs/PRODUCT_REQUIREMENTS.md docs/ASSIGNMENT_COMPLIANCE.md | cat; echo "(no diff = same as rewritten HEAD)"
```

`description`:

<!-- copy line=6785 part=0 field="input:description" bytes=101 fenced=1 -->
```text
Apply the approved notes cleanup to local history, purge old objects, and clean the current documents
```

<!-- copy line=6785 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 2480. Tool result

*2026-12-26 19:24:59 IST · saved record 6786*

Tool: **Bash** · call `[TOOL_CALL_0835]`

<!-- copy line=6786 part=0.0 field="result" bytes=803 fenced=1 -->
```text
96b17fcf00a41a0fe851ff7b56f48eaf8c4c1291 -> e9bcfb24d5d820bf31597189a65e28cd98fabfba
630d3fef160c8058ceb44c491c944897464aa9bf -> 19b30b9705b0a6e13ca7d914fb976e117f2ddcc5
c01af2c1ce51b326b0485936f83eb3afce5d843e -> 197e5b8e9ee3a819820e7cd9b474c03842374575
728be57c54d0d780b1fe03b194f0e34b85f8f4a3 -> 45af427607bd878da8b68ad00385cc11586c7e0d
d6ced315ab043950512847533d1ac63b0820e54d -> d023aa297f8994408ababd2d1a86aa2735952c5a
main moved
working files byte-identical (125)
fsck exit 0
refs:
d023aa297f8994408ababd2d1a86aa2735952c5a commit	refs/heads/main
reflog entries: 0
old objects still present?
96b17fc gone
630d3fe gone
c01af2c gone
728be57 gone
d6ced31 gone
43
docs/PRODUCT_REQUIREMENTS.md changed
docs/ASSIGNMENT_COMPLIANCE.md changed
PROJECT_PROGRESS.md changed
(no diff = same as rewritten HEAD)
```

---

### 2481. Claude

*2026-12-26 19:25:03 IST · saved record 6789 · model claude-opus-5-6*

<!-- noreasoning line=6789 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2482. Claude

*2026-12-26 19:25:03 IST · saved record 6790 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6790 part=0 field="thinking" bytes=192 fenced=1 -->
```text
The private notes are purged from local history and all 125 working files are byte-identical; I'm searching everything reachable again next, then looking at the code behind the WebKit stall.


```

---

### 2483. Claude

*2026-12-26 19:25:06 IST · saved record 6791 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0836]`

`command`:

<!-- copy line=6791 part=0 field="input:command" bytes=1146 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git fsck --full --strict; echo "fsck exit $?"; P='standing rules|master instruction|\bMCP\b|21st|shadcn|design-taste|\bskills?\b|ui-ux-pro|frontend-design|web-design-guidelines|vercel-react|one prompt|wait for approval|next phase issued|global design standards|read oddly|private tooling|C:\\Users|/c/Users|[LOCAL_USERNAME_REDACTED]|[WORK_DOMAIN_REDACTED]|gmail|kirteebhat|[PERSONAL_NAME_REDACTED]|gh[pousr]_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16}|BEGIN [A-Z ]*PRIVATE KEY'; echo "== every blob in every commit"; git grep -n -i -E "$P" $(git rev-list --all) -- . ':!package-lock.json' | cut -c1-200; echo "(end)"; echo "== lock file, personal strings only"; git grep -c -i -E '[LOCAL_USERNAME_REDACTED]|[WORK_DOMAIN_REDACTED]|gmail|kirteebhat|C:\\Users' $(git rev-list --all) -- package-lock.json; echo "== messages"; git log --all --format=%B | grep -i -E "$P"; echo "== working tree"; git ls-files -co --exclude-standard | grep -v package-lock | tr '\n' '\0' | xargs -0 grep -n -i -E "$P" | cut -c1-220; echo "== metadata"; git log --all --format='%h %an <%ae> | %cn <%ce>' | cat; git status --short | wc -l
```

<!-- copy line=6791 part=0 field="input-rest" bytes=98 fenced=1 -->
```json
{
 "description": "Search all reachable history, messages and current files for private content"
}
```

---

### 2484. Claude

*2026-12-26 19:25:08 IST · saved record 6792 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0837]`

`command`:

<!-- copy line=6792 part=0 field="input:command" bytes=434 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && sed -n 1,75p scripts/qa/check-journeys.mjs; echo ...; sed -n 280,345p scripts/qa/check-journeys.mjs; grep -nE 'scroll-behavior|animation|transition|content-visib|prefers-reduced' -r src/styles src/components | cut -c1-200; P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; ls "$P/p14" "$P/p13/xb" "$P/p13/runs"; cat "$P/p14/webkit-rerun.mjs" "$P/p13/gen.mjs"
```

<!-- copy line=6792 part=0 field="input-rest" bytes=92 fenced=1 -->
```json
{
 "description": "Read the journey check around the stalled step and the scratch runners"
}
```

---

### 2485. Claude

*2026-12-26 19:25:09 IST · saved record 6793 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0838]`

`command`:

<!-- copy line=6793 part=0 field="input:command" bytes=98 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat src/components/story/Filings.tsx; sed -n 1,80p src/lib/useArrivals.ts
```

<!-- copy line=6793 part=0 field="input-rest" bytes=87 fenced=1 -->
```json
{
 "description": "Read the filings list component whose rows the stalled step opens"
}
```

---

### 2486. Tool result

*2026-12-26 19:25:11 IST · saved record 6801*

Tool: **Bash** · call `[TOOL_CALL_0836]`

<!-- copy line=6801 part=0.0 field="result" bytes=1886 fenced=1 -->
```text
fsck exit 0
== every blob in every commit
(end)
== lock file, personal strings only
== messages
== working tree
docs/SECURITY_AND_PRIVACY_AUDIT.md:22:| Local machine paths (`C:\Users…`) in content | **None found** |
docs/SECURITY_AND_PRIVACY_AUDIT.md:37:- **Where:** commit `96b17fc`, `PROJECT_PROGRESS.md`, section "Standing rules (from the master instructions)", and a line noting that an MCP server "is not signed in". The same commi
docs/SECURITY_AND_PRIVACY_AUDIT.md:42:### F2. Tool names and skill decisions in a current document
docs/SECURITY_AND_PRIVACY_AUDIT.md:44:- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, lines 23, 26, 79, 91 and 93. It names the design, chart, UX and React tools used, and records skills "skipped" and an MCP server "not sig
docs/SECURITY_AND_PRIVACY_AUDIT.md:46:- **Recommendation:** remove the tooling table and the "Skipped" paragraph, and replace the "Master instructions" source with "the take-home brief (not yet read)". Keep the product r
docs/SECURITY_AND_PRIVACY_AUDIT.md:51:- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5 ("Tidy-up if the repository will be shared") says that `PRODUCT_REQUIREMENTS.md` "quotes working instructions and lists privat
docs/SECURITY_AND_PRIVACY_AUDIT.md:87:- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.lo
== metadata
d023aa2 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>
45af427 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>
197e5b8 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>
19b30b9 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>
e9bcfb2 Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]> | Kirtee Bhat <[PERSONAL_EMAIL_REDACTED]>
41
```

---

### 2487. Tool result

*2026-12-26 19:25:12 IST · saved record 6802*

Tool: **Bash** · call `[TOOL_CALL_0837]`

<!-- copy line=6802 part=0.0 field="result" bytes=14112 fenced=1 -->
```text
// Whole journeys through the integrated page, on a desktop and a phone, in the installed Microsoft Edge.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-journeys.mjs [screenshotDir]
import { AxeBuilder } from '@axe-core/playwright'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const shots = process.argv[2]
const browser = await chromium.launch({ channel: 'msedge' })
let problems = 0
const report = (ok, message) => {
  if (!ok) problems++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`)
}

async function journeys(name, options) {
  const context = await browser.newContext({ ...options, reducedMotion: 'reduce' })
  const phone = !!options.hasTouch
  const logs = []
  const open = async (target = url) => {
    const page = await context.newPage()
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && logs.push(m.text()))
    page.on('pageerror', (e) => logs.push(e.message))
    await page.goto(target, { waitUntil: 'networkidle' })
    // The chart area is scrolled into view so its code loads on a phone, then the reader's place (including a #hash target) is restored.
    const place = await page.evaluate(() => window.scrollY)
    await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
    await page.evaluate((y) => window.scrollTo(0, y), place)
    return page
  }
  const check = (ok, message) => report(ok, `${name}: ${message}`)
  const press = (locator) => (phone ? locator.tap() : locator.click())
  const settle = (page) => page.waitForTimeout(350)
  const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY))
  const panel = (page) => page.locator('#money [data-panel] h3').textContent()
  const focusedText = (page) => page.evaluate(() => document.activeElement?.textContent ?? '')
  const onScreen = (locator) => locator.first().evaluate((el) => el.getBoundingClientRect().top < innerHeight && el.getBoundingClientRect().bottom > 0)
  const openRecords = (page) => page.locator('#filings button[aria-expanded="true"]')
  const record = (page) => page.locator('#filings [id^="record-"]:visible').first()
  const finding = (page, code) => page.locator(`li[id^="finding-${code}"]`)
  const has = (text, ...parts) => parts.every((part) => text.replaceAll('\u00a0', ' ').includes(part))
  /** The classification heading a finding is listed under. */
  const groupOf = (page, code) => finding(page, code).evaluate((li) => li.closest('ul').parentElement.querySelector('h3').textContent)
  /** What a source reference shows once opened, or '' while it is closed. */
  const sourcePanel = async (page, button) => {
    const target = page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)
    return (await target.isVisible()) ? target.innerText() : ''
  }
  const noSideScroll = async (page, where) => check((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `no horizontal scroll (${where})`)

  // 1. A first visit: who, how it is doing, and what to be careful about. Phones are checked in `openings`.
  let page = await open()
  if (!phone) {
    for (const [what, locator] of [
      ['the company name', page.locator('h1')],
      ['the latest result', page.getByText(/^In 2024-25 it made/)],
      ['the direction', page.getByText(/^Revenue up 76\.3%/)],
      ['what needs verification', page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })],
    ]) check(await onScreen(locator), `first screen shows ${what}`)
  }
  const order = await page.locator('main section[id]').evaluateAll((list) => list.map((s) => s.id).filter((id) => ['money', 'events', 'checks', 'filings', 'method', 'summing-up'].includes(id)))
  check(order.join() === 'money,events,checks,filings,method,summing-up', `sections are in reading order (${order.join(' > ')})`)
  if (shots) {
    await page.screenshot({ path: `${shots}/${name}-first-screen.png` })
    await page.screenshot({ path: `${shots}/${name}-full.png`, fullPage: true })
  }

  // 2. Chart to source filing, and back again.
  await press(page.locator('#money rect[data-year="2022-23"]').first())
  await settle(page)
  check((await panel(page)) === '2022-23', 'a chart column selects its year')
  const figures = await page.locator('#money [data-panel]').innerText()
  check(has(figures, '₹6,38,00,000', '₹54,00,000'), 'the panel shows revenue and profit in rupees')
  check(has(figures, 'Filed as 6.38 crores', 'Filed as 0.54 crores'), 'and the numbers and unit as filed')
...
  // Browsers encode some characters in an address; the record must still be found.
  page = await open(`${url}#filing-S%31204`)
  await settle(page)
  check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'an encoded filing address opens its record')
  await page.close()

  // A very long ID in the address must wrap, not widen the page.
  page = await open(`${url}#filing-${'S'.repeat(200)}`)
  await settle(page)
  await noSideScroll(page, 'a 200-character filing ID in the address')
  check((await page.locator('#filings [role="alert"]').count()) === 1, 'and it is still reported as not in the data')
  await page.close()

  const broken = await context.newPage()
  await broken.route('**/Charts-*.js', (route) => route.abort())
  await broken.goto(url, { waitUntil: 'networkidle' })
  await broken.locator('[data-charts-gate]').scrollIntoViewIfNeeded()
  await broken.getByText('The chart could not load. Here are the figures.').waitFor({ timeout: 15000 }).catch(() => {})
  check(await broken.getByText('The chart could not load. Here are the figures.').isVisible(), 'a chart that cannot load leaves a table')
  await broken.close()

  // 8. The whole page, everything open.
  page = await open()
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
  const closed = page.locator('button[aria-expanded="false"]:visible')
  while (await closed.count()) await closed.first().click()
  await noSideScroll(page, 'everything open')
  const axe = await new AxeBuilder({ page }).analyze()
  check(axe.violations.length === 0, `axe (${axe.violations.map((v) => `${v.id} ×${v.nodes.length}`).join(', ') || 'no violations'})`)

  check(logs.length === 0, `console clean ${logs.join(' | ')}`)
  await context.close()
}

/* Heights are those of common phones at each width. */
async function openings() {
  for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
    await page.goto(url, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const sentence = page.getByText('3 things need verification and 1 year of accounts is missing.').filter({ visible: true })
    const box = await sentence.evaluate((el) => ({ bottom: Math.round(el.getBoundingClientRect().bottom), cut: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1 }))
    report((await sentence.count()) === 1 && !box.cut && box.bottom <= height, `${width}x${height}: the whole missing-data sentence is on the first screen (ends at ${box.bottom})`)
    const link = page.getByRole('link', { name: 'See what needs verification' })
    report((await link.count()) === 1 && (await link.evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: so is its link`)
    report((await page.getByText(/^In 2024-25 it made/).evaluate((el) => el.getBoundingClientRect().bottom)) <= height, `${width}x${height}: and the latest result`)
    report((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, `${width}x${height}: no horizontal scroll`)
    if (shots) await page.screenshot({ path: `${shots}/opening-${width}.png` })
    await page.close()
  }
}

await openings()

// The development preview must not be part of the built site. The local server answers any unknown address with the story page.
const unknown = await (await browser.newContext()).newPage()
await unknown.goto(`${url}design-system.html`, { waitUntil: 'networkidle' })
report(!existsSync('dist/design-system.html') && (await unknown.title()).startsWith('Tarangini') && (await unknown.getByRole('radio', { name: 'Exact' }).count()) === 0, 'the design-system preview is not in the production build')
await unknown.context().close()

await journeys('desktop', { viewport: { width: 1280, height: 800 } })
await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

await browser.close()
console.log(problems ? `${problems} problem(s)` : 'all checks passed')
process.exit(problems ? 1 : 0)
src/styles/app.css:13:      overscroll-behavior: none;
src/styles/app.css:69:    animation: reveal var(--motion-open) var(--ease-out-soft);
src/styles/tokens.css:146:@media (prefers-reduced-motion: reduce) {
src/components/story/Timeline.tsx:47:        <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-detai
src/components/story/YearPicker.tsx:14:              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
src/components/ui/Button.tsx:22:        'transition-[background-color,border-color,color,scale] duration-(--motion-hover) ease-(--ease-out-soft) active:scale-[0.97]',
src/components/ui/Fields.tsx:5:  'h-11 w-full rounded-field border bg-page px-3 text-base text-ink transition-colors duration-(--motion-hover) hover:border-muted disabled:cursor-not-allowed disabled:b
src/components/ui/SourceRef.tsx:25:        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colo
[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/runs:
after
after-partial.txt
before
final
final-committed.txt
final-done-xb.txt
final-done.txt
final-firefox.txt
final-suite.txt
final-webkit.txt
final2
final3
journeys-alone.txt
phase14
phase14-final
qa-working-2.txt
regress-committed.txt
regress-working.txt
review13

[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/xb:
check-figures.mjs
check-journeys.mjs

[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14:
affected.mjs
after
app.css.before
baseline
cmp.mjs
cmp2.mjs
cv
det1
det2
dist-map
engines-final.mjs
final
heights.mjs
lazy-check.mjs
lh-after.mjs
lh-cv.mjs
lh-final.mjs
map.mjs
rehearsal
rehearsal-email
runs-edge-journeys.log
runs-firefox-figures.log
runs-firefox-journeys-final.log
runs-firefox-journeys.log
runs-webkit-figures.log
runs-webkit-journeys-final.log
runs-webkit-journeys-rerun.log
runs-webkit-journeys.log
shift-check.mjs
shots
shots.mjs
suite-final.txt
suite-phase14.txt
webkit-rerun.mjs
// Serves the production build on 4173 and runs the affected checks, two at a time, keeping every log.
import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'
const xb = '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/xb/'
process.chdir('[PROJECT_FOLDER]')
const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
const jobs = [['webkit-journeys-rerun', `node "${xb}check-journeys.mjs"`, 'webkit']]
const run = ([name, cmd, engine]) => new Promise((done) => { let text = ''; const c = spawn(cmd, { shell: true, cwd: '[PROJECT_FOLDER]', env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', ENGINE: engine } })
  c.stdout.on('data', (d) => (text += d)); c.stderr.on('data', (d) => (text += d))
  c.on('close', (code) => { writeFileSync(`[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/runs-${name}.log`, text); const l = text.split('\n'), ok = l.filter((x) => /^ok\s/.test(x)).length, bad = l.filter((x) => /^FAIL\s/.test(x)); console.log(`${name}: exit ${code}, ${ok} ok, ${bad.length} fail`); bad.slice(0, 10).forEach((x) => console.log('    ' + x.slice(0, 220))); if (code && !bad.length) console.log('    ' + l.filter((x) => /Error|Timeout/.test(x)).slice(0, 2).join(' | ').slice(0, 300)); done() }) })
const q = [...jobs]; await Promise.all([0, 1].map(async () => { while (q.length) await run(q.shift()) }))
await server.close(); process.exit(0)
// Firefox/WebKit copies made from the project's CURRENT checks. Only the imports and the launch line change; fails if anything else would.
import { readFileSync, writeFileSync } from 'node:fs'
const here = import.meta.dirname.replaceAll('\\', '/'), qa = '[PROJECT_FOLDER]/scripts/qa/'
const head = `import { createRequire as __cr } from 'node:module'
const __req = __cr('file:///[PROJECT_FOLDER]/package.json'), __pw = __req('playwright-core')
const chromium = __pw[process.env.ENGINE]
`
for (const c of ['figures', 'journeys']) {
  let t = readFileSync(`${qa}check-${c}.mjs`, 'utf8').replaceAll('\r\n', '\n')
  const once = (a, b) => { if (t.split(a).length !== 2) throw Error(`${c}: ${a}`); t = t.replace(a, b) }
  once("import { chromium } from 'playwright-core'\n", '')
  once("chromium.launch({ channel: 'msedge' })", `chromium.launch({ executablePath: '${here}/browsers/' + (process.env.ENGINE === 'firefox' ? 'firefox-1589/firefox/firefox.exe' : 'webkit-2413/Playwright.exe') })`)
  if (c === 'figures') once("new URL('../../data/raw/filings.json', import.meta.url)", "new URL('file:///[PROJECT_FOLDER]/data/raw/filings.json')")
  else once("import { AxeBuilder } from '@axe-core/playwright'\n", "const { AxeBuilder } = __cr('file:///[PROJECT_FOLDER]/package.json')('@axe-core/playwright')\n")
  writeFileSync(`${here}/xb/check-${c}.mjs`, head + t)
}
```

---

### 2488. Tool result

*2026-12-26 19:25:12 IST · saved record 6803*

Tool: **Bash** · call `[TOOL_CALL_0838]`

<!-- copy line=6803 part=0.0 field="result" bytes=10218 fenced=1 -->
```text
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { filingRows } from '../../data/filings'
import { story } from '../../data/story'
import { cx } from '../../lib/cx'
import { decodeHash, opensElsewhere } from '../../lib/links'
import { Select } from '../ui/Fields'
import { FilingDetail } from './FilingDetail'
import { Section } from './Section'

const ALL = 'All types'
const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)

const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'

export function Filings() {
  const [type, setType] = useState(ALL)
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
  const [unknown, setUnknown] = useState<string | null>(null)

  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
  useEffect(() => {
    const show = (address: string) => {
      const hash = decodeHash(address)
      const wanted = /^#(?:filing|row)-(.+)$/.exec(hash)?.[1]
      if (!wanted) return
      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
      setUnknown(matches.length ? null : wanted)
      // The message says every record is listed, so no filter may be left on.
      setType(ALL)
      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
    }
    const onClick = (event: MouseEvent) => {
      if (opensElsewhere(event)) return
      const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
      // A new address is handled on hashchange, after the browser has saved where the reader was.
      // Scrolling before that would break the Back button.
      if (href && decodeHash(href) === decodeHash(window.location.hash)) show(href)
    }
    const onHash = () => show(window.location.hash)
    onHash()
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    if (!target) return
    const row = document.getElementById(`row-${target.index}`)
    row?.scrollIntoView({ block: 'center' })
    row?.focus({ preventScroll: true })
  }, [target])

  const shown = newestFirst.filter((row) => type === ALL || row.form === type)

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(index)) next.add(index)
      return next
    })

  return (
    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-64 print:hidden">
          <Select label="Filing type" name="type" value={type} onChange={(event) => {
            setType(event.target.value)
            setUnknown(null)
          }} options={types} />
        </div>
        <p role="status" className="t-caption">
          Showing {shown.length} of {filingRows.length} records
        </p>
      </div>

      {unknown && (
        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
          There is no filing “{unknown}” in the supplied data. All records are listed below.
        </p>
      )}

      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
        <span>Filed</span>
        <span>Form</span>
        <span>Year</span>
        <span>Filing</span>
        <span>Note</span>
      </div>
      <ul className="mt-4 border-t border-line md:mt-0 md:border-t-0">
        {shown.map((row) => {
          const expanded = open.has(row.index)
          const note = story.filingNotes.get(row.index) ?? ''
          return (
            <li key={row.index} className="border-b border-line">
              <button
                type="button"
                id={`row-${row.index}`}
                aria-expanded={expanded}
                aria-controls={`record-${row.index}`}
                onClick={() => toggle(row.index)}
                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
              >
                <span className="t-num order-3 text-muted md:order-none md:text-body">
                  <span className="sr-only">Filed </span>
                  {row.filedLabel}
                </span>
                <span className="order-1 min-w-0 font-medium wrap-break-word text-ink md:order-none">{row.form}</span>
                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">
                  {row.financialYear ? (
                    <>
                      <span className="sr-only">Year </span>
                      {row.financialYear}
                    </>
                  ) : (
                    <span aria-hidden="true">—</span>
                  )}
                </span>
                <span className="order-2 min-w-0 text-right font-mono text-xs wrap-anywhere md:order-none md:text-left" translate="no">
                  <span className="sr-only">Filing </span>
                  {row.id}
                </span>
                <span className={cx('order-5 col-span-2 md:order-none md:col-span-1', /verification/.test(note) ? 'text-check' : 'text-muted')}>{note}</span>
                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
              </button>
              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
                {expanded && <FilingDetail row={row} />}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
import { useEffect } from 'react'
import { opensElsewhere } from './links'

/*
 * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
 * opened and focused, a link carrying data-year first selects that year, and going back returns the
 * keyboard to the link that was followed. Filing records are opened by the filing list itself.
 */
export function useArrivals(selectYear: (year: string) => void) {
  useEffect(() => {
    /** The links followed so far. Each history entry that was left remembers which one. */
    const origins: HTMLElement[] = []
    let returnedTo: string | null = null

    const reveal = (hash: string, scroll = false) => {
      const target = hash.length > 1 && !/^#(filing|row)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
      if (!target) return
      const folded = /^#(finding|event)-/.test(hash)
      const details = folded ? (target instanceof HTMLDetailsElement ? target : target.querySelector('details')) : null
      if (details) details.open = true
      // A link followed within the page is scrolled by the browser; one that opened the page is not.
      if (scroll) target.scrollIntoView()
      if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
    }
    /*
     * A new tab takes its address from this one. The year is put there just long enough for the
     * browser to read it, then taken back, so this page does not change.
     */
    // Two lends before the first is taken back must still restore the address as it was before either.
    let beforeLend: string | null = null
    const lendYear = (year: string) => {
      beforeLend ??= window.location.href
      const lent = new URL(window.location.href)
      lent.searchParams.set('year', year)
      window.history.replaceState(window.history.state, '', lent)
      window.setTimeout(() => {
        if (beforeLend !== null && window.location.href === lent.href) {
          window.history.replaceState(window.history.state, '', beforeLend)
          beforeLend = null
        }
      })
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')!
      const year = link.getAttribute('data-year')
      if (opensElsewhere(event)) {
        if (year) lendYear(year)
        return
      }
      if (year) selectYear(year)
      if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
      reveal(href)
    }
    const onPop = (event: PopStateEvent) => {
      const from: unknown = event.state?.from
      const link = typeof from === 'number' ? origins[from] : undefined
      if (!link?.isConnected) return
      returnedTo = window.location.hash
      link.focus({ preventScroll: true })
    }
    const onHash = () => {
      // Going back has already put the reader where they were.
      if (returnedTo !== window.location.hash) reveal(window.location.hash)
      returnedTo = null
    }
    // A middle click does not fire "click".
    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
    reveal(window.location.hash, true)
    document.addEventListener('click', onClick)
    document.addEventListener('auxclick', onAuxClick)
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('auxclick', onAuxClick)
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onHash)
    }
```

---

### 2489. Claude

*2026-12-26 19:25:23 IST · saved record 6812 · model claude-opus-5-6*

<!-- noreasoning line=6812 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2490. Claude

*2026-12-26 19:25:23 IST · saved record 6813 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6813 part=0 field="thinking" bytes=273 fenced=1 -->
```text
Notes are gone from all commits and messages except the audit doc and a commit-metadata email, which I'll rewrite. For the WebKit stall, I'll instrument the step to tell a moved row, a hung main thread, and a stopped engine apart, and add a control page without our code.


```

---

### 2491. Claude

*2026-12-26 19:25:34 IST · saved record 6814 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0839]`

`command`:

<!-- copy line=6814 part=0 field="input:command" bytes=3678 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; mkdir -p "$P/p14/stall" && node "$P/p13/gen.mjs" && cat > "$P/p14/stall/loop.mjs" <<'EOF'
// The stalled step on its own, instrumented. Args: label, address (or "control"), rounds.
import { createRequire } from 'node:module'
import { appendFileSync } from 'node:fs'
const pw = createRequire('file:///[PROJECT_FOLDER]/package.json')('playwright-core')
const [, , label, address, rounds] = process.argv
const base = '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/'
const out = (o) => { const l = JSON.stringify({ label, t: new Date().toISOString().slice(11, 19), ...o }); console.log(l); appendFileSync(`${base}p14/stall/${label}.jsonl`, l + '\n') }
const control = `<!doctype html><meta charset=utf-8><title>control</title><body>${Array.from({ length: 45 }, (_, i) => `<p><button aria-expanded=false onclick="this.setAttribute('aria-expanded','true');this.nextElementSibling.hidden=false">Row ${i}</button><span hidden><br>${'text '.repeat(60)}</span></p>`).join('')}`
const browser = await pw.webkit.launch({ executablePath: `${base}p13/browsers/webkit-2413/Playwright.exe` })
browser.on('disconnected', () => out({ event: 'browser disconnected' }))
for (let r = 1; r <= +rounds; r++) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('crash', () => out({ round: r, event: 'page crash' }))
  page.on('pageerror', (e) => out({ round: r, event: 'pageerror', m: e.message }))
  let n = 0, worst = 0; const started = Date.now()
  try {
    if (address === 'control') await page.setContent(control)
    else {
      await page.goto(address, { waitUntil: 'networkidle' })
      await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)))
    }
    const closed = page.locator('button[aria-expanded="false"]:visible')
    while (await closed.count()) { const s = Date.now(); await closed.first().click(); n++; worst = Math.max(worst, Date.now() - s) }
    out({ round: r, ok: true, clicks: n, worstClickMs: worst, totalMs: Date.now() - started })
  } catch (e) {
    out({ round: r, ok: false, clicks: n, error: e.message.split('\n').slice(0, 1).join() })
    // Which of the three is it: main thread hung, element moving, or no animation frames?
    const race = (p, ms) => Promise.race([p.catch((x) => 'error: ' + x.message.split('\n')[0]), new Promise((d) => setTimeout(() => d('no answer'), ms))])
    out({ round: r, mainThread: await race(page.evaluate(() => 1 + 1), 5000) })
    out({ round: r, timerPositions: await race(page.evaluate(async () => { const el = document.querySelector('button[aria-expanded="false"]'); const p = []; for (let i = 0; i < 6; i++) { const b = el.getBoundingClientRect(); p.push([el.id, b.top, b.height]); await new Promise((d) => setTimeout(d, 100)) } return p }), 5000) })
    out({ round: r, framesIn2s: await race(page.evaluate(() => new Promise((d) => { let c = 0; const f = () => { c++; requestAnimationFrame(f) }; requestAnimationFrame(f); setTimeout(() => d(c), 2000) })), 6000), visibility: await race(page.evaluate(() => document.visibilityState), 3000) })
  }
  await Promise.race([context.close(), new Promise((d) => setTimeout(d, 5000))])
}
process.exit(0)
EOF
npm run build 2>&1 | tail -4; netstat -ano | grep LISTENING | grep -E ':(417|419|5173)' ; ls -la "$P/p13/browsers"
```

<!-- copy line=6814 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "description": "Build and write an instrumented version of the stalled step with a control page"
}
```

---

### 2492. Claude

*2026-12-26 19:25:35 IST · saved record 6815 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0840]`

`command`:

<!-- copy line=6815 part=0 field="input:command" bytes=287 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; tail -25 "$P/p14/runs-webkit-journeys-final.log"; echo ----------; ls -d "$P"/p13/runs/phase14*/; tail -25 "$P"/p13/runs/phase14-final/*webkit*journ* 2>/dev/null
```

<!-- copy line=6815 part=0 field="input-rest" bytes=56 fenced=1 -->
```json
{
 "description": "Reread the two original stall logs"
}
```

---

### 2493. Tool result

*2026-12-26 19:25:46 IST · saved record 6817*

Tool: **Bash** · call `[TOOL_CALL_0839]`

<!-- copy line=6817 part=0.0 field="result" bytes=790 fenced=1 -->
```text
dist/assets/index-CsY3RrwV.js                                   317.52 kB │ gzip:  98.64 kB
dist/assets/Charts-C5bdCiWW.js                                  454.75 kB │ gzip: 126.98 kB

[32m✓ built in 2.17s[39m
  TCP    [::1]:5173             [::]:0                 LISTENING       5344
total 40
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 25 22:08 .
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 26 17:54 ..
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 25 22:06 .links
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 25 22:07 ffmpeg-1013
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 25 22:08 firefox-1589
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 25 22:08 webkit-2413
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121 0 Dec 25 22:08 winldd-1007
```

---

### 2494. Tool result

*2026-12-26 19:25:47 IST · saved record 6818*

Tool: **Bash** · call `[TOOL_CALL_0840]`

<!-- copy line=6818 part=0.0 field="result" bytes=3557 fenced=1 -->
```text
ok   desktop: and it is still reported as not in the data
ok   desktop: a chart that cannot load leaves a table
node:internal/modules/run_main:107
    triggerUncaughtException(
    ^

locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('button[aria-expanded="false"]:visible').first()
    - locator resolved to <button id="row-11" type="button" aria-expanded="false" aria-controls="record-11" class="t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable

    at journeys ([LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\s\[SESSION_IDENTIFIER_REDACTED]\scratchpad\p13\xb\check-journeys.mjs:307:53)
    at async file:///[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/xb/check-journeys.mjs:342:1 {
  log: [
    `  - waiting for locator('button[aria-expanded="false"]:visible').first()`,
    '    - locator resolved to <button id="row-11" type="button" aria-expanded="false" aria-controls="record-11" class="t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]">…</button>',
    '  - attempting click action',
    '    - waiting for element to be visible, enabled and stable'
  ],
  name: 'TimeoutError'
}

Node.js v24.19.0
----------
[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/runs/phase14-final/
[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/runs/phase14/
ok   desktop: another unknown link lists every record again (19 of 19)
ok   desktop: an encoded filing address opens its record
ok   desktop: no horizontal scroll (a 200-character filing ID in the address)
ok   desktop: and it is still reported as not in the data
ok   desktop: a chart that cannot load leaves a table
ok   desktop: no horizontal scroll (everything open)
[PROJECT_FOLDER]\node_modules\@axe-core\playwright\dist\index.js:271
      throw new Error(
            ^

Error: page.evaluate: Target page, context or browser has been closed
 Please check out https://github.com/dequelabs/axe-core-npm/blob/develop/packages/playwright/error-handling.md
    at AxeBuilder.analyze ([PROJECT_FOLDER]\node_modules\@axe-core\playwright\dist\index.js:271:13)
    at async journeys (file:///[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/xb/check-journeys.mjs:309:15)
    at async file:///[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/xb/check-journeys.mjs:342:1 {
  [cause]: page.evaluate: Target page, context or browser has been closed
      at AxeBuilder.finishRun ([PROJECT_FOLDER]\node_modules\@axe-core\playwright\dist\index.js:386:28)
      at async AxeBuilder.analyze ([PROJECT_FOLDER]\node_modules\@axe-core\playwright\dist\index.js:269:14)
      at async journeys ([LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\s\[SESSION_IDENTIFIER_REDACTED]\scratchpad\p13\xb\check-journeys.mjs:309:15)
      at async file:///[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/xb/check-journeys.mjs:342:1 {
    log: []
  }
}

Node.js v24.19.0
```

---

### 2495. Claude

*2026-12-26 19:25:51 IST · saved record 6827 · model claude-opus-5-6*

<!-- noreasoning line=6827 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2496. Claude

*2026-12-26 19:25:51 IST · saved record 6828 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6828 part=0 field="thinking" bytes=216 fenced=1 -->
```text
The loop is running alone and alongside other browsers, each checked against the control page. Next I'll run the full instrumented journey under the same conditions, since the stall only appeared late in long runs.


```

---

### 2497. Claude

*2026-12-26 19:26:04 IST · saved record 6829 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0841]`

`command`:

<!-- copy line=6829 part=0 field="input:command" bytes=4421 fenced=1 -->
```bash
P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; cat > "$P/p14/stall/drive.mjs" <<'EOF'
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs'
const base = '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/', dir = base + 'p14/stall/', xb = base + 'p13/xb/'
process.chdir('[PROJECT_FOLDER]')
const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
// The real journey, unchanged except that a failure in the "everything open" step also records what the page was doing.
let t = readFileSync(xb + 'check-journeys.mjs', 'utf8')
const once = (a, b) => { if (t.split(a).length !== 2) throw Error(a); t = t.replace(a, b) }
once('  while (await closed.count()) await closed.first().click()\n', `  const __race = (p, ms) => Promise.race([p.catch((x) => 'error: ' + x.message.split('\\n')[0]), new Promise((d) => setTimeout(() => d('no answer'), ms))])
  const __diag = async (what, e) => { console.log('DIAG ' + JSON.stringify({ name, what, error: e.message.split('\\n')[0], connected: browser.isConnected(), pageClosed: page.isClosed(),
    mainThread: await __race(page.evaluate(() => 2), 5000),
    positions: await __race(page.evaluate(async () => { const el = document.querySelector('button[aria-expanded="false"]'); const p = []; for (let i = 0; i < 6 && el; i++) { const b = el.getBoundingClientRect(); p.push([el.id, b.top]); await new Promise((d) => setTimeout(d, 100)) } return p }), 5000),
    framesIn2s: await __race(page.evaluate(() => new Promise((d) => { let c = 0; const f = () => { c++; requestAnimationFrame(f) }; requestAnimationFrame(f); setTimeout(() => d(c), 2000) })), 6000) })) }
  page.on('crash', () => console.log('DIAG page crash ' + name)); browser.on('disconnected', () => console.log('DIAG browser disconnected ' + name))
  try { while (await closed.count()) await closed.first().click() } catch (e) { await __diag('open loop', e); throw e }
`)
once('  const axe = await new AxeBuilder({ page }).analyze()\n', "  const axe = await new AxeBuilder({ page }).analyze().catch(async (e) => { await __diag('axe', e); throw e })\n")
writeFileSync(dir + 'journeys-diag.mjs', t)
const sh = (cmd, engine) => { const c = spawn('node', cmd, { cwd: '[PROJECT_FOLDER]', env: { ...process.env, ENGINE: engine ?? '', NO_COLOR: '1' } }); let o = ''; c.stdout.on('data', (d) => (o += d)); c.stderr.on('data', (d) => (o += d)); return { c, done: new Promise((r) => c.on('close', (code) => r({ code, o }))) } }
const say = (s) => { console.log(s); appendFileSync(dir + 'drive.txt', s + '\n') }
const loop = async (label, address, rounds) => { const { o } = await sh([dir + 'loop.mjs', label, address, String(rounds)]).done; const l = o.trim().split('\n'); say(`${label}: ${l.filter((x) => x.includes('"ok":true')).length}/${rounds} ok; worst click ${Math.max(0, ...[...o.matchAll(/worstClickMs":(\d+)/g)].map((m) => +m[1]))}ms`); l.filter((x) => !x.includes('"ok":true')).forEach((x) => say('   ' + x)) }
const full = async (label, i) => { const s = Date.now(), { code, o } = await sh([dir + 'journeys-diag.mjs'], 'webkit').done; writeFileSync(`${dir}${label}-${i}.log`, o); const l = o.split('\n'); say(`${label} #${i}: exit ${code}, ${l.filter((x) => /^ok /.test(x)).length} ok, ${l.filter((x) => /^FAIL/.test(x)).length} fail, ${Math.round((Date.now() - s) / 1000)}s`); l.filter((x) => /^DIAG/.test(x)).forEach((x) => say('   ' + x)) }
const mode = process.argv[2]
let stop = false, running = []
const load = async (args, engine) => { while (!stop) { const j = sh(args, engine); running.push(j.c); await j.done } }
const url = 'http://localhost:4173/'
if (mode === 'load') { load([xb + 'check-journeys.mjs'], 'firefox'); load(['scripts/qa/check-journeys.mjs']) ; await new Promise((d) => setTimeout(d, 8000)) }
await loop(`${mode}-page`, url, 10); await loop(`${mode}-control`, 'control', 10)
for (let i = 1; i <= 3; i++) await full(`${mode}-full`, i)
stop = true; running.forEach((c) => c.kill()); say(`${mode} finished`); await server.close(); process.exit(0)
EOF
cd "[PROJECT_FOLDER]" && rm -f "$P"/p14/stall/*.jsonl "$P"/p14/stall/drive.txt; node "$P/p14/stall/drive.mjs" alone && node "$P/p14/stall/drive.mjs" load
```

<!-- copy line=6829 part=0 field="input-rest" bytes=118 fenced=1 -->
```json
{
 "description": "Reproduce the WebKit stall alone and under load, with a control page",
 "run_in_background": true
}
```

---

### 2498. Claude

*2026-12-26 19:26:05 IST · saved record 6830 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0842]`

`command`:

<!-- copy line=6830 part=0 field="input:command" bytes=226 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat docs/DEPLOYMENT.md docs/FINAL_QA_CHECKLIST.md; cat package.json; ls; cat .gitignore; sed -n 36,80p PROJECT_PROGRESS.md; sed -n 232,248p PROJECT_PROGRESS.md; sed -n 72,95p docs/PERFORMANCE_REPORT.md
```

<!-- copy line=6830 part=0 field="input-rest" bytes=90 fenced=1 -->
```json
{
 "description": "Read deployment, checklist and progress documents that need updating"
}
```

---

### 2499. Claude

*2026-12-26 19:26:06 IST · saved record 6831 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0843]`

<!-- copy line=6831 part=0 field="input-rest" bytes=138 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots.mjs"
}
```

---

### 2500. Claude

*2026-12-26 19:26:06 IST · saved record 6832 · model claude-opus-5-6*

Tool call: **ToolSearch** · call `[TOOL_CALL_0844]`

<!-- copy line=6832 part=0 field="input-rest" bytes=32 fenced=1 -->
```json
{
 "query": "select:WebSearch"
}
```

---

### 2501. Tool result

*2026-12-26 19:26:06 IST · saved record 6833*

Tool: **Bash** · call `[TOOL_CALL_0841]`

<!-- copy line=6833 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: bhb1fc72j. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bhb1fc72j.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 2502. Tool result

*2026-12-26 19:26:06 IST · saved record 6834*

Tool: **ToolSearch** · call `[TOOL_CALL_0844]`

<!-- copy line=6834 part=0.0 field="json" bytes=56 fenced=1 -->
```json
{
 "type": "tool_reference",
 "tool_name": "WebSearch"
}
```

---

### 2503. Tool result

*2026-12-26 19:26:06 IST · saved record 6835*

Tool: **Read** · call `[TOOL_CALL_0843]`

<!-- copy line=6835 part=0.0 field="result" bytes=1511 fenced=1 -->
```text
1	// Final screenshots of the production build, in Edge: first screen and the chart area, at three sizes.
2	import { createRequire } from 'node:module'
3	const pw = createRequire('file:///[PROJECT_FOLDER]/package.json')('playwright-core')
4	process.chdir('[PROJECT_FOLDER]')
5	const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
6	const s = await preview({ preview: { port: 4195, strictPort: true }, logLevel: 'silent' })
7	const b = await pw.chromium.launch({ channel: 'msedge' })
8	const out = '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/shots'
9	for (const [name, w, h, touch] of [['desktop-1280', 1280, 900, false], ['tablet-768', 768, 1024, false], ['mobile-390', 390, 844, true]]) {
10	  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 }), p = await c.newPage()
11	  await p.goto('http://localhost:4195/', { waitUntil: 'networkidle' })
12	  await p.screenshot({ path: `${out}/${name}-first.png` })
13	  await p.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await p.locator('#money .recharts-surface').nth(2).waitFor(); await p.waitForTimeout(300)
14	  await p.locator('#money').screenshot({ path: `${out}/${name}-money.png` })
15	  console.log(name, 'sideways', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth))
16	  await c.close()
17	}
18	await b.close(); await s.close(); process.exit(0)
19	
```

---

### 2504. Tool result

*2026-12-26 19:26:06 IST · saved record 6836*

Tool: **Bash** · call `[TOOL_CALL_0842]`

<!-- copy line=6836 part=0.0 field="result" bytes=19574 fenced=1 -->
```text
# Deployment

Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. Deployment waits for the author's approval after the privacy audit ([SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md)) is reviewed.

## What is deployed

A static build. There is no server code, database, login or environment variable.

| Item | Value |
|---|---|
| Install command | `npm install` (uses `package-lock.json`) |
| Build command | `npm run build` (type check, then `vite build`) |
| Output directory | `dist/` |
| Framework preset | Vite (static) |
| Node version | Node 24 was used; not pinned in `package.json`. Set the platform's Node version to 24 to match |
| Root path | `/`. Asset paths assume the site is served from the domain root |
| Routing | No client-side routes. State is in the query string (`?year=`) and the hash (`#filing-…`), so no rewrite rules are needed |
| 404 page | The host's default. The page has no other error route |
| Environment variables | None. The source does not read `import.meta.env` or `process.env` |
| Source data | Bundled into the JavaScript at build time from `data/raw/filings.json` |

The development preview (`design-system.html`) is not part of the build. `vite.config.ts` builds only `index.html`. Check that `dist/` contains no `design-system` file after every build.

## Platform recommendation

| Option | Fit | Notes |
|---|---|---|
| **Vercel** (recommended) | Vite preset detected automatically; build and output settings as above | Free tier for personal projects. Deploys from a Git repository or a CLI upload. Preview URLs for each change |
| Netlify | Also detects Vite; same build settings | Free tier. Equally suitable |
| GitHub Pages | Works for static files, but asset paths would need a `base` setting and the repository is public on the free tier | Not recommended: the repository is not ready to be public (see the privacy audit) |

Vercel is recommended because it needs no configuration beyond the defaults above. Either host is acceptable.

## Steps (when approved)

1. Confirm the privacy audit findings are resolved or accepted, and approve the repository's visibility.
2. Run the local checks: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
3. Confirm `dist/` contains `index.html`, `robots.txt`, `favicon.png`, `filesure-logo.png` and `assets/`, with no `design-system` file and no source maps.
4. Connect the repository (or upload `dist/`) to the host with the settings above.
5. Note the public URL. Open it in a private (incognito) window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
6. Check the response headers (see below) and the `robots.txt` and meta robots directives.
7. Record the URL, the commit hash that was deployed and the check results in `PROJECT_PROGRESS.md`.

## Headers to set on the host

The page is static and handles no user data, so no headers are required. These are recommended and should be set on the platform, then verified in the final check:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY` (or `frame-ancestors 'none'` in a Content-Security-Policy)

A Content-Security-Policy has not been written, because it must allow the page's inline style attributes and the data-source link. Add one only after a real deployment has been tested against it.

## Indexing

The page sends `<meta name="robots" content="noindex">` and `robots.txt` allows crawling. This means search engines may read the page but are asked not to list it. See the SEO decision in [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md#seo-and-indexing). Changing it is a decision for the author.

## Rollback

Each deployment is a full static build. To roll back, promote the previous deployment on the host, or redeploy the previous commit. No data migration is involved.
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
{
  "name": "filesure-company-story",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b",
    "lint": "eslint .",
    "test": "vitest run"
  },
  "dependencies": {
    "@fontsource-variable/geist": "^5.3.1",
    "@fontsource-variable/geist-mono": "^5.3.1",
    "lucide-react": "^1.96.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "recharts": "^3.11.3"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.14.1",
    "@eslint/js": "^10.0.1",
    "@tailwindcss/vite": "^4.3.5",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.4.0",
    "@vitest/coverage-v8": "^5.1.2",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "globals": "^17.15.1",
    "playwright-core": "^1.66.1",
    "tailwindcss": "^4.3.5",
    "typescript": "^6.0.3",
    "typescript-eslint": "^8.77.0",
    "vite": "^8.4.6",
    "vitest": "^5.1.2"
  }
}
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
vite.config.ts
# Dependencies and build output
node_modules
dist
coverage
*.tsbuildinfo

# Environment files and local settings
.env
.env.*
.claude/settings.local.json

# Temporary files
*.log
*.tmp
__pycache__/
.DS_Store
Thumbs.db
- A test or deployment is recorded only if it happened.

## Phase status

| Phase | Title | Status |
|---|---|---|
| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
| 4 | FileSure design system | Approved |
| 5 | Storytelling UX architecture | Approved |
| 6 | High-fidelity UI | Approved |
| 7 | Financial processing engine | Approved |
| 8 | Company story and timeline | Approved |
| 9 | Financial charts and visual storytelling | Approved |
| Pre-10 | Architecture risks and git setup | Approved; first commit made |
| Pre-10 | Assignment compliance review | Reviewed; provisional until the brief can be read (401) |
| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
| 11 | Full application integration | Approved; committed |
| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
| 13 | Quality assurance, usability and regression testing | Delivered; awaiting approval, not committed |
| 14 | Final polish, performance and deployment preparation | Delivered locally; awaiting approval. Not committed, not pushed, not deployed |
| 15 | Titles not yet provided | Not started; Phase 15 on hold |

## Assignment compliance (25 Dec 2026)

- docs/ASSIGNMENT_COMPLIANCE.md
- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
- Missing for submission: brief review, deployment, README, device and screen reader testing

## Phase 14 output

Preparation for deployment. Nothing is deployed, committed, pushed or made public.

- Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
- Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
- Privacy audit: no secrets, no personal identifiers and no local paths in any commit. Found: working instructions and tool notes in the first commit's `PROJECT_PROGRESS.md` (history); tooling lines in `docs/PRODUCT_REQUIREMENTS.md`; a personal email address in the Git author metadata of all five commits. Rewriting history needs approval
- Recommended platform: Vercel (Vite preset, `npm run build`, output `dist/`); not deployed
- Deployment is not ready for public visibility until the privacy decisions are made (see the audit)

## Phase 13 output

## Known issues and open points

- Brief not read. Deadline unknown (job posting: 72-hour window, about 3 hours of work).
- filesure.in company page, About page and navigation not seen.
- Not deployed; no README.
- Lighthouse mobile performance is 80 to 85 (target 90; criterion U5 not met). Largest paint is 2.3s in every final run (U6 met in lab runs). Main remaining cost: start-up script and the opening headline's render. Options and the recommendation are in docs/PERFORMANCE_REPORT.md; not changed without your decision.
- `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.
- Phase 12 manual checks: real phone, Not yet done; Windows Narrator, Not yet done. Manual accessibility verification is incomplete and no WCAG conformance is claimed (docs/RESPONSIVE_AND_ACCESSIBILITY.md, sections 8 and 9).

## Testing results

Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: responsive 105, journeys 151, story 77, accessibility 52, figures 73, preview 37 (development server); all passed. Firefox: figures 72 of 73 and journeys 150 of 151 (the one failure is Playwright's own console warning; figures failure is the stroke measurement, both as in Phase 13). WebKit: figures 65 of 73 (the table text issue) and journeys 148 of 150 on the completed run (middle-click, as in Phase 13). Two other WebKit runs stopped early during a click in the desktop "everything open" step (not reproduced in the completed runs; cause not established). Lighthouse 13.9.1, final build, Edge: mobile performance 80–85, accessibility, best practices 100, SEO 66 (deliberate noindex); desktop performance 99–100. Real phone check: Not yet done. Windows Narrator check: Not yet done.

Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (production build), preview 37 (development server). Before the fixes one check failed (story, 76 of 77, the test fault above). The new assertions fail on the Phase 12 build. Lighthouse (final build): accessibility 100 and best practices 100 on desktop and mobile; performance 97 to 100 on desktop and 77 to 86 on mobile; SEO 58 (deliberate noindex). Real phone check: Not yet done. Windows Narrator check: Not yet done.

Phase 12 pre-commit (25 Dec 2026): typecheck and lint clean; 156 unit tests passed; build succeeded; audit verifier 74/74; data file unchanged. Browser checks not re-run (only documents changed since the run below). Real phone check: Not yet done. Windows Narrator check: Not yet done.
Interaction was checked by the existing journey tests (year selection, filters, links) and, in Phase 11, by measurement: choosing a year repaints the year panel in about 35ms and the charts in about 150ms on a normal desktop, and about 110ms and 850ms with the processor slowed four times. No change in Phase 14 affects that path. Lighthouse's lab score does not include interaction latency beyond total blocking time.

## SEO and indexing

The score of 66 (up from 58) is limited by the `noindex` meta tag: Lighthouse marks the page as blocked from indexing. This is deliberate.

- The project is an individual take-home submission about a fictional company, shared by link.
- A search index would list the page for anyone searching the company name, and the brief (not yet read) may not expect that.

**Decision for you:** keep `noindex` (recommended for a submission), or remove it and add a canonical URL and a sitemap once the public address is known. Removing it only to raise the score is not recommended.

## Measurement conditions

- Lighthouse 13.9.1 (run with `npx`; not a project dependency), headless Microsoft Edge, `--headless=new`.
- Same build, same machine, same command for both before and after: five mobile runs and three desktop runs each.
- Mobile uses Lighthouse's default simulated throttling. Desktop uses the desktop preset.
- The "before" files are kept in `scratchpad/p14/baseline/final` (outside the repository).
- Numbers vary between runs by about ±5 points on mobile, so differences of a point or two are not meaningful.
```

---

### 2505. Claude

*2026-12-26 19:26:09 IST · saved record 6845 · model claude-opus-5-6*

<!-- noreasoning line=6845 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2506. Claude

*2026-12-26 19:26:09 IST · saved record 6846 · model claude-opus-5-6*

<!-- copy line=6846 part=0 field="text" bytes=145 fenced=0 -->
While that runs, I'll avoid adding browser load that would skew it. Next: the six screenshots, plus Vercel's current configuration documentation.

---

### 2507. Claude

*2026-12-26 19:26:09 IST · saved record 6847 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0845]`

<!-- copy line=6847 part=0 field="input-rest" bytes=158 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\desktop-1280-first.png"
}
```

---

### 2508. Tool result

*2026-12-26 19:26:10 IST · saved record 6848*

Tool: **Read** · call `[TOOL_CALL_0845]`

<!-- image line=6848 part=0.0 file=main-record-06848-0-0.png sha256=7edac24840c9ddd908d637d932edeed75fdb9751e33c733f54d86977df90f6cd -->
![Screenshot seen by Claude, record 6848](../assets/screenshots/main-record-06848-0-0.png)

---

### 2509. Claude

*2026-12-26 19:26:10 IST · saved record 6849 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0846]`

<!-- copy line=6849 part=0 field="input-rest" bytes=158 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\desktop-1280-money.png"
}
```

---

### 2510. Tool result

*2026-12-26 19:26:10 IST · saved record 6850*

Tool: **Read** · call `[TOOL_CALL_0846]`

<!-- image line=6850 part=0.0 file=main-record-06850-0-0.png sha256=ca621e18793a9a93de8cabf2182e0a321b6c1290c4981122858c768e06b417de -->
![Screenshot seen by Claude, record 6850](../assets/screenshots/main-record-06850-0-0.png)

---

### 2511. Claude

*2026-12-26 19:26:11 IST · saved record 6851 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0847]`

<!-- copy line=6851 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\tablet-768-first.png"
}
```

---

### 2512. Tool result

*2026-12-26 19:26:11 IST · saved record 6852*

Tool: **Read** · call `[TOOL_CALL_0847]`

<!-- image line=6852 part=0.0 file=main-record-06852-0-0.png sha256=b28bf4a6ce54d585a517d6374d1c0cbbcbdd3665c03968c5ec4f7ef3ac07ad7e -->
![Screenshot seen by Claude, record 6852](../assets/screenshots/main-record-06852-0-0.png)

---

### 2513. Claude

*2026-12-26 19:26:11 IST · saved record 6853 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0848]`

<!-- copy line=6853 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\tablet-768-money.png"
}
```

---

### 2514. Tool result

*2026-12-26 19:26:11 IST · saved record 6854*

Tool: **Read** · call `[TOOL_CALL_0848]`

<!-- image line=6854 part=0.0 file=main-record-06854-0-0.jpeg sha256=71e8b207dd5a311204fb6695e6e9e8e2813ca0d838bfdbf36822b1822c83da69 -->
![Screenshot seen by Claude, record 6854](../assets/screenshots/main-record-06854-0-0.jpeg)

---

### 2515. Automatic note (not typed by the user)

*2026-12-26 19:26:11 IST · saved record 6855*

<!-- copy line=6855 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 768x2716, displayed at 728x2576. Multiply coordinates by 1.05 to map to original image.]
```

---

### 2516. Claude

*2026-12-26 19:26:12 IST · saved record 6856 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0849]`

<!-- copy line=6856 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\mobile-390-first.png"
}
```

---

### 2517. Tool result

*2026-12-26 19:26:12 IST · saved record 6857*

Tool: **Read** · call `[TOOL_CALL_0849]`

<!-- image line=6857 part=0.0 file=main-record-06857-0-0.png sha256=2e113dbb5511df1131b7e1a469b473aa8ff59184dd4b4870caa94ac08625fc76 -->
![Screenshot seen by Claude, record 6857](../assets/screenshots/main-record-06857-0-0.png)

---

### 2518. Claude

*2026-12-26 19:26:12 IST · saved record 6858 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0850]`

<!-- copy line=6858 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\mobile-390-money.png"
}
```

---

### 2519. Tool result

*2026-12-26 19:26:12 IST · saved record 6859*

Tool: **Read** · call `[TOOL_CALL_0850]`

<!-- image line=6859 part=0.0 file=main-record-06859-0-0.png sha256=a91abbea582be615060c783d059b490c323869e541dc6d58109b0a5982a5b4bc -->
![Screenshot seen by Claude, record 6859](../assets/screenshots/main-record-06859-0-0.png)

---

### 2520. Automatic note (not typed by the user)

*2026-12-26 19:26:12 IST · saved record 6860*

<!-- copy line=6860 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 390x3028, displayed at 332x2576. Multiply coordinates by 1.17 to map to original image.]
```

---

### 2521. Claude

*2026-12-26 19:26:13 IST · saved record 6861 · model claude-opus-5-6*

Tool call: **WebSearch** · call `[TOOL_CALL_0851]`

<!-- copy line=6861 part=0 field="input-rest" bytes=177 fenced=1 -->
```json
{
 "query": "Vercel vercel.json project configuration headers framework vite buildCommand outputDirectory schema",
 "mode": "standard",
 "allowed_domains": [
  "vercel.com"
 ]
}
```

---

### 2522. Claude

*2026-12-26 19:26:14 IST · saved record 6862 · model claude-opus-5-6*

Tool call: **WebSearch** · call `[TOOL_CALL_0852]`

<!-- copy line=6862 part=0 field="input-rest" bytes=161 fenced=1 -->
```json
{
 "query": "Vercel supported Node.js versions 24 engines package.json override project settings",
 "mode": "standard",
 "allowed_domains": [
  "vercel.com"
 ]
}
```

---

### 2523. Tool result

*2026-12-26 19:26:29 IST · saved record 6869*

Tool: **WebSearch** · call `[TOOL_CALL_0852]`

<!-- copy line=6869 part=0.0 field="result" bytes=3163 fenced=1 -->
```text
Web search results for query: "Vercel supported Node.js versions 24 engines package.json override project settings"

Links: [{"title":"Supported Node.js Versions on Vercel","url":"https://vercel.com/docs/functions/runtimes/node-js/node-js-versions"},{"title":"--- title: Supported Node.js versions product: vercel","url":"https://vercel.com/docs/functions/runtimes/node-js/node-js-versions.md"},{"title":"Node.js 20 is being deprecated on October 1, 2026 - Vercel","url":"https://vercel.com/changelog/node-js-20-is-being-deprecated"},{"title":"Node.js 26 LTS is now Generally Available on Vercel","url":"https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel"},{"title":"Node.js 24 LTS is now generally available for builds and functions - Vercel","url":"https://vercel.com/changelog/node-js-24-lts-is-now-generally-available-for-builds-and-functions"},{"title":"Package Managers","url":"https://examples.vercel.com/docs/package-managers"},{"title":"Best Node.js hosting platforms in 2026 - Vercel","url":"https://vercel.com/i/best-nodejs-hosting-platforms"},{"title":"Deploy a Nitro App on Vercel","url":"https://vercel.com/docs/frameworks/backend/nitro"},{"title":"Node.js version errors - Help - Vercel Community","url":"https://community.vercel.com/t/node-js-version-errors/27838"},{"title":"What is an internal developer platform? - Vercel","url":"https://vercel.com/i/internal-developer-platform"}]

Vercel's docs list 26.x as the default for builds and Vercel Functions, with 24.x and 22.x also available. New projects get the latest LTS (26.x) by default, and Vercel supports 26.x, 24.x, and 22.x.

- **Precedence:** A `engines.node` entry in package.json wins over the version chosen in Project Settings. You can define the major Node.js version in the engines.node field of package.json to override the one you have selected in the Project Settings.
- **Example:** A dashboard setting of 24.x gives way to a 26.x range in package.json, so the deployment runs the newest 26.x release. Vercel deploys your project with the latest 26.x version of Node.js.
- **Broad ranges:** The Node 26 changelog says that a range like >=20 that allows 26 moves existing projects to 26 on their next deployment. Pinning `26.x` is the manual route. Ranges such as >=20 switch automatically, and setting engines.node to 26.x forces the upgrade.
- **Node 20 deprecation:** The changelog gives an October 1, 2026 date for disabling Node 20 in Project Settings. It suggests setting engines.node to 24.x as the upgrade path. Today is December 26, 2026, so that date has already passed and Node 20 projects may already be affected. Setting the engines field to 24.x overrides the Project Settings version on the next deployment.
- **Containers:** The Project Settings Node.js version does not apply to containers.
- **Community reports:** One community thread describes deployments failing with contradictory "invalid Node.js version" errors even after the version was set in both places. This is a single user's report, not an official known issue.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

---

### 2524. Tool result

*2026-12-26 19:26:31 IST · saved record 6870*

Tool: **WebSearch** · call `[TOOL_CALL_0851]`

<!-- copy line=6870 part=0.0 field="result" bytes=3748 fenced=1 -->
```text
Web search results for query: "Vercel vercel.json project configuration headers framework vite buildCommand outputDirectory schema"

Links: [{"title":"Static Configuration with vercel.json","url":"https://vercel.com/docs/project-configuration/vercel-json"},{"title":"Project Configuration","url":"https://vercel.com/docs/project-configuration"},{"title":"Project Configuration","url":"https://vercel.com/docs/concepts/projects/project-configuration?query=alias+domain"},{"title":"Static Configuration with vercel.toml","url":"https://vercel.com/docs/project-configuration/vercel-toml"},{"title":"Service configuration reference","url":"https://vercel.com/docs/services/config-reference"},{"title":"Migrate to Vercel from Cloudflare","url":"https://examples.vercel.com/kb/guide/migrate-to-vercel-from-cloudflare"},{"title":"--- title: Programmatic Configuration with vercel.ts product: vercel","url":"https://vercel.com/docs/project-configuration/vercel-ts.md"},{"title":"Vercel Services","url":"https://vercel.com/docs/services#choose-how-to-structure-your-application"},{"title":"Build Claude Managed Agents with Vercel Services","url":"https://vercel.com/kb/guide/claude-managed-agents-vercel-services"},{"title":"New configuration overrides available per-deployment - Vercel","url":"https://vercel.com/changelog/new-configuration-overrides-available-per-deployment"}]

Search results on `vercel.json` for a Vite project:

- **Schema:** The `$schema` key set to `https://openapi.vercel.sh/vercel.json` gives editors autocomplete and validation. The docs show the schema key alongside buildCommand in a sample file. The results did not include the schema file's contents.
- **buildCommand:** It is a string or null. It overrides both the Project Settings build command and the package.json build script for a given deployment.
- **framework:** The framework key specifies the framework preset. The Vercel Services example uses `"vite"` as the framework value for a Vite frontend, paired with `"buildCommand": "npm run build"` and `"outputDirectory": "dist"` (the example's Vite config sets the build outDir to ../dist and the service config uses `"dist"` as the output directory).
- **outputDirectory:** It is a string or null that overrides the Output Directory set in the Project Settings dashboard for a given deployment.
- **headers:** It is an array of header rules. Each rule has a source pattern that matches each incoming pathname, excluding the querystring. Rules also take a non-empty list of key/value response headers, plus optional `has` and `missing` conditions (the headers field holds a non-empty array of key/value pairs, and has is an optional array used for conditional path matching.).

**Caveats:**
- **Services mode changes the rules.** Vercel does not accept functions, installCommand, buildCommand, devCommand, ignoreCommand, outputDirectory, or framework at the top level when you use services. Those settings must move into each service entry. The Vite example uses services mode, so a plain single-app Vite project would use top-level keys instead.
- **One config file only.** Use only one configuration file: vercel.ts or vercel.json. `vercel.ts` is a build-time programmatic alternative, and `vercel.toml` supports the same properties.
- **Per-deployment overrides.** The six supported settings are framework, buildCommand, outputDirectory, installCommand, devCommand, and ignoreCommand. That changelog is about 1,576 days old, so verify it against current docs.

Source freshness varies: the Services page and the Vite-based Services guide are about 10 days old, and the vercel.json reference is about 80 days old.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

---

### 2525. Claude

*2026-12-26 19:26:38 IST · saved record 6881 · model claude-opus-5-6*

<!-- noreasoning line=6881 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2526. Claude

*2026-12-26 19:26:38 IST · saved record 6882 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=6882 part=0 field="thinking" bytes=177 fenced=1 -->
```text
All six screenshots are clean and will be rechecked on the final build. Vercel now defaults new projects to Node 26 while the tests ran on Node 24, so I'm pinning the version.


```

---

### 2527. Claude

*2026-12-26 19:26:43 IST · saved record 6883 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0853]`

`command`:

<!-- copy line=6883 part=0 field="input:command" bytes=1777 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > vercel.json <<'EOF'
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "installCommand": "npm ci",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    }
  ]
}
EOF
python - <<'EOF'
import re
p='package.json'; t=open(p,encoding='utf-8',newline='').read()
assert t.count('  "type": "module",\n')==1
open(p,'w',encoding='utf-8',newline='').write(t.replace('  "type": "module",\n','  "type": "module",\n  "engines": {\n    "node": "24.x"\n  },\n'))
p='.gitignore'; t=open(p,encoding='utf-8',newline='').read()
assert t.count('.claude/settings.local.json\n')==1
open(p,'w',encoding='utf-8',newline='').write(t.replace('.claude/settings.local.json\n','.claude/settings.local.json\n.vercel\n'))
EOF
npm install --package-lock-only --ignore-scripts 2>&1 | tail -3; git diff --stat -- package.json package-lock.json .gitignore | cat; git diff -- package-lock.json | cat; node -v
S="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14"; curl -s -o "$S/vercel-schema.json" -w '%{http_code}\n' https://openapi.vercel.sh/vercel.json; node -e "
const Ajv=require('ajv');const s=JSON.parse(require('fs').readFileSync('$S/vercel-schema.json'));delete s.\$schema;const v=new Ajv({schemaId:'auto',unknownFormats:'ignore',logger:false}).compile(s);const c=JSON.parse(require('fs').readFileSync('vercel.json'));console.log('valid:',v(c),v.errors);c.outputDir='x';console.log('typo rejected:',!v(c))"
```

<!-- copy line=6883 part=0 field="input-rest" bytes=107 fenced=1 -->
```json
{
 "description": "Add Vercel configuration, pin Node 24, and validate against Vercel's published schema"
}
```

---

### 2528. Claude

*2026-12-26 19:26:44 IST · saved record 6884 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0854]`

<!-- copy line=6884 part=0 field="input-rest" bytes=185 fenced=1 -->
```json
{
 "command": "cat [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/drive.txt",
 "description": "See the stall results so far"
}
```

---

### 2529. Tool result

*2026-12-26 19:26:52 IST · saved record 6885*

Tool: **Bash** · call `[TOOL_CALL_0853]`

<!-- copy line=6885 part=0.0 field="result" bytes=574 fenced=1 -->
```text
  run `npm fund` for details

found 0 vulnerabilities
 .gitignore        | 1 +
 package-lock.json | 3 +++
 package.json      | 3 +++
 3 files changed, 7 insertions(+)
diff --git a/package-lock.json b/package-lock.json
index 9dfab9e..1d13ff7 100644
--- a/package-lock.json
+++ b/package-lock.json
@@ -33,6 +33,9 @@
         "typescript-eslint": "^8.77.0",
         "vite": "^8.4.6",
         "vitest": "^5.1.2"
+      },
+      "engines": {
+        "node": "24.x"
       }
     },
     "node_modules/@axe-core/playwright": {
v24.19.0
200
valid: true null
typo rejected: true
```

---

### 2530. Tool result

*2026-12-26 19:26:52 IST · saved record 6886*

Tool: **Bash** · call `[TOOL_CALL_0854]` · **reported an error**

<!-- copy line=6886 part=0.0 field="result" bytes=161 fenced=1 -->
```text
Exit code 1
cat: '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/drive.txt': No such file or directory
```

---

### 2531. Claude

*2026-12-26 19:26:53 IST · saved record 6889 · model claude-opus-5-6*

<!-- noreasoning line=6889 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2532. Claude

*2026-12-26 19:26:53 IST · saved record 6890 · model claude-opus-5-6*

<!-- copy line=6890 part=0 field="text" bytes=145 fenced=0 -->
The config validates against Vercel's own schema, and a deliberate typo is rejected. The stall run hasn't printed anything yet, so I'll check it.

---

### 2533. Claude

*2026-12-26 19:26:55 IST · saved record 6891 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0855]`

`command`:

<!-- copy line=6891 part=0 field="input:command" bytes=329 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; ls -la "$D"; cat "$D"/*.jsonl 2>/dev/null; date; netstat -ano | grep LISTENING | grep 4173; cat "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/34598175a137b54c/[SESSION_IDENTIFIER_REDACTED]/tasks/bhb1fc72j.output"
```

<!-- copy line=6891 part=0 field="input-rest" bytes=59 fenced=1 -->
```json
{
 "description": "Inspect the stall experiment's output"
}
```

---

### 2534. Tool result

*2026-12-26 19:26:56 IST · saved record 6892*

Tool: **Bash** · call `[TOOL_CALL_0855]`

<!-- copy line=6892 part=0.0 field="result" bytes=987 fenced=1 -->
```text
total 45
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121     0 Dec 26 19:26 .
drwxr-xr-x 1 [LOCAL_USERNAME_REDACTED] 197121     0 Dec 26 19:26 ..
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121   424 Dec 26 19:26 alone-page.jsonl
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121  4105 Dec 26 19:26 drive.mjs
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121 22633 Dec 26 19:26 journeys-diag.mjs
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121  3319 Dec 26 19:25 loop.mjs
{"label":"alone-page","t":"13:56:20","round":1,"ok":true,"clicks":105,"worstClickMs":134,"totalMs":11462}
{"label":"alone-page","t":"13:56:31","round":2,"ok":true,"clicks":105,"worstClickMs":105,"totalMs":10486}
{"label":"alone-page","t":"13:56:41","round":3,"ok":true,"clicks":105,"worstClickMs":111,"totalMs":10120}
{"label":"alone-page","t":"13:56:53","round":4,"ok":true,"clicks":105,"worstClickMs":159,"totalMs":11063}
Sat Dec 26 19:26:56 IST 2026
  TCP    [::1]:4173             [::]:0                 LISTENING       11120
```

---

### 2535. Claude

*2026-12-26 19:26:59 IST · saved record 6900 · model claude-opus-5-6*

<!-- noreasoning line=6900 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2536. Claude

*2026-12-26 19:26:59 IST · saved record 6901 · model claude-opus-5-6*

<!-- copy line=6901 part=0 field="text" bytes=162 fenced=0 -->
It's running normally at about 10 seconds a round. Meanwhile, I'll update the privacy audit and deployment guide, keeping the removed private wording out of both.

---

### 2537. Claude

*2026-12-26 19:27:24 IST · saved record 6902 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0856]`

`command`:

<!-- copy line=6902 part=0 field="input:command" bytes=9060 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat > "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/docs1.py" <<'EOF'
def edit(p, pairs):
    t = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        assert t.count(a) == 1, (p, t.count(a), a[:80]); t = t.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(t)
def cut(p, start, end, new):
    t = open(p, encoding='utf-8', newline='').read()
    assert t.count(start) == 1 and t.count(end) == 1, (p, start, end)
    i, j = t.index(start), t.index(end); assert i < j
    open(p, 'w', encoding='utf-8', newline='').write(t[:i] + new + t[j:])
S = 'docs/SECURITY_AND_PRIVACY_AUDIT.md'
edit(S, [
 ('Audit date: 26 December 2026. Repository: local only, branch `main`, no remote. Commits audited: all five (`96b17fc`, `630d3fe`, `c01af2c`, `728be57`, `d6ced31`). Tracked files at `d6ced31`: 114.',
  'Audit date: 26 December 2026, updated the same day after the approved history cleanup. Repository: local only, branch `main`, no remote. Commits audited: all five, before and after the cleanup.'),
 ('| Git commit metadata (author and committer) | **Personal email address in all five commits** (see F4) |',
  '| Git commit metadata (author and committer) | **Personal email address in all five commits. Must be replaced before publishing** (see F4) |'),
 ('| Internal working notes and tool configuration | **Present in history and in two current documents** (see F1 to F3) |',
  '| Internal working notes and tool configuration | **Removed** from history and from the current documents (see F1 to F3) |'),
])
cut(S, '### F1.', '### F5.', '''### F1. Private working notes in the first commit (history)

- **Where:** an early version of `PROJECT_PROGRESS.md`, in the first commit only.
- **Risk:** medium. Private process detail; no credentials.
- **Done:** history was rewritten locally. The first commit now carries the same product, data, brand and technical principles in the wording the second commit already used, without the process notes.
- **Checked:** every file in every commit and every commit message was searched again, with no match. The old commits were purged from the repository and `git fsck --full --strict` passes.
- **Status:** resolved.

### F2. Internal tool references in the product requirements

- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, in the current tree and in all five commits.
- **Done:** two source labels, one risk line and the tooling table were reworded to say what is checked, not which internal tool was used. All requirements, data rules, risks and open questions are kept. The same edit was applied in history, because leaving it there would have undone the cleanup.
- **Status:** resolved.

### F3. Notes about the repository's own privacy state

- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5, in the current tree and in four commits.
- **Done:** the line about private notes was removed and the section retitled. The notes on documents that differed from the build are kept. `PROJECT_PROGRESS.md` stays as the project's record.
- **Status:** resolved.

### F4. Personal email address in Git author and committer metadata

- **Where:** all five commits, as author and committer. The address is not repeated here or in any tracked file. The public name `Kirtee Bhat` is approved.
- **Risk:** medium. Commit metadata is public on any hosting service.
- **Needed:** the author's own GitHub no-reply address (GitHub, Settings, Emails). It contains the account name, which is not recorded in this project. It was not guessed, because a wrong one could credit the commits to someone else.
- **Ready:** the rewrite was rehearsed on a separate copy. It changed the address in all five commits and left every file, date, name and message the same.
- **Status:** **open. The repository must not be published until this is done.**

### Changes made by the history cleanup

- Only three files differ from the original commits: `PROJECT_PROGRESS.md`, `docs/PRODUCT_REQUIREMENTS.md` and `docs/ASSIGNMENT_COMPLIANCE.md`. Code, data, tests, commit messages, names and dates are the same.
- Every commit id changed, so documents no longer name commit ids.
- A backup of the original history is kept outside the repository. It contains the private notes and must not be published.

''')
cut(S, '## Decisions needed before public visibility', 'Until decisions 1 to 4', '''## Before public visibility

1. **F4:** replace the personal email address in the commit metadata.
2. **Visibility:** the repository stays local, with no remote. Making it public is a separate decision.

''')
t = open(S, encoding='utf-8', newline='').read(); i = t.index('Until decisions 1 to 4')
open(S, 'w', encoding='utf-8', newline='').write(t[:i] + 'Until both are settled, do not push this repository to a public host. Uploading only the built site does not publish the commit history.\n')
edit(S, [("| Headers | Not verifiable locally. See [DEPLOYMENT.md](DEPLOYMENT.md) for the recommended headers |", "| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |")])

D = 'docs/DEPLOYMENT.md'
edit(D, [
 ('Deployment waits for the author\'s approval after the privacy audit ([SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md)) is reviewed.',
  'The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel\'s published schema, but it has not been run on Vercel. Deployment waits for the author\'s approval.'),
 ('| Install command | `npm install` (uses `package-lock.json`) |', '| Install command | `npm ci` (installs exactly what `package-lock.json` lists) |'),
 ("| Node version | Node 24 was used; not pinned in `package.json`. Set the platform's Node version to 24 to match |",
  "| Node version | 24, pinned by `engines` in `package.json`. This overrides Vercel's project setting, whose default for new projects is newer than the version tested here |"),
 ("| 404 page | The host's default. The page has no other error route |", "| 404 page | The host's default. No rewrite sends unknown addresses to the page |"),
])
cut(D, '## Platform recommendation', '## Indexing', '''## Steps (when approved)

1. Settle the open item in [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md): the email address in the commit metadata.
2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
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

## Headers

`vercel.json` sets these on every response. Verify them after deployment, for example with `curl -I <address>`:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`

There is no Content-Security-Policy. The page uses inline style attributes, so a policy has to be tested against a real deployment first.

''')
edit(D, [('See the SEO decision in [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md#seo-and-indexing). Changing it is a decision for the author.', 'This is the approved setting for a submission shared by direct link. See [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md#seo-and-indexing).')])
P = 'docs/PERFORMANCE_REPORT.md'
t = open(P, encoding='utf-8', newline='').read()
i = t.index('**Decision for you:**'); j = t.index('\n', i)
t = t[:i] + '**Decision:** `noindex` stays. The page is shared by direct link.' + t[j:]
open(P, 'w', encoding='utf-8', newline='').write(t)
EOF
python "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/docs1.py" && sed -n 1,125p docs/PERFORMANCE_REPORT.md; cat README.md; cat [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/drive.txt
```

<!-- copy line=6902 part=0 field="input-rest" bytes=114 fenced=1 -->
```json
{
 "description": "Update the privacy audit and deployment guide, then reread the performance report and README"
}
```

---

### 2538. Tool result

*2026-12-26 19:27:27 IST · saved record 6904*

Tool: **Bash** · call `[TOOL_CALL_0856]` · **reported an error**

> **Shortened when it ran:** Claude Code cut the middle of this output. The missing characters are not part of the saved output.

<!-- copy line=6904 part=0.0 field="result" bytes=10080 fenced=1 -->
````text
Exit code 1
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

**The mobile performance target of 90 was not met.** The median rose by one point, and the scores now range 80 to 85 (before: 77 to 86). Script evaluation roughly halved, and about 50 KiB of unused code was removed from the load. The largest paint is now 2.3 seconds in every run, under the 2.5-second target, where one earlier run was 3.2 seconds. Blocking time was not lower in the final runs (median 571 ms against 553 ms before), which is within the run-to-run spread. An intermediate build measured lower blocking time; it is not the shipped build, so it is not reported as the result.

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

| Opti

... [5843 characters truncated] ...

heck-figures.mjs` | Every figure, chart height and tooltip against values worked out separately from the raw file |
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
- Tested in Microsoft Edge, with Firefox and WebKit checks run once by hand. Not tested on a real phone, with a screen reader, or in Safari.
- Mobile Lighthouse performance is below the project's target. See [docs/PERFORMANCE_REPORT.md](docs/PERFORMANCE_REPORT.md).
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
cat: '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/drive.txt': No such file or directory
````

---

### 2539. Claude

*2026-12-26 19:27:31 IST · saved record 6913 · model claude-opus-5-6*

<!-- noreasoning line=6913 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2540. Claude

*2026-12-26 19:27:33 IST · saved record 6914 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0857]`

`command`:

<!-- copy line=6914 part=0 field="input:command" bytes=432 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; date; ls -la "$D" | tail -n +4; cat "$D/drive.txt"; cd "[PROJECT_FOLDER]"; grep -nE 'U5|U6|R2|R3|Lighthouse|deploy' docs/ACCEPTANCE_CRITERIA.md | cut -c1-300; grep -nE 'README|deploy|Lighthouse' docs/ASSIGNMENT_COMPLIANCE.md docs/TECHNICAL_ARCHITECTURE.md | cut -c1-260; grep -nE -i 'webkit' -r docs README.md | cut -c1-330
```

<!-- copy line=6914 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Check experiment progress and find document lines to update"
}
```

---

### 2541. Claude

*2026-12-26 19:27:33 IST · saved record 6915 · model claude-opus-5-6*

Tool call: **ToolSearch** · call `[TOOL_CALL_0858]`

<!-- copy line=6915 part=0 field="input-rest" bytes=39 fenced=1 -->
```json
{
 "query": "select:Monitor,TaskStop"
}
```

---

### 2542. Tool result

*2026-12-26 19:27:34 IST · saved record 6916*

Tool: **Bash** · call `[TOOL_CALL_0857]`

<!-- copy line=6916 part=0.0 field="result" bytes=4062 fenced=1 -->
```text
Sat Dec 26 19:27:33 IST 2026
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121   740 Dec 26 19:27 alone-page.jsonl
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121  4105 Dec 26 19:26 drive.mjs
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121 22633 Dec 26 19:26 journeys-diag.mjs
-rw-r--r-- 1 [LOCAL_USERNAME_REDACTED] 197121  3319 Dec 26 19:25 loop.mjs
cat: '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/drive.txt': No such file or directory
3:Criteria: draft 1 (Phase 1), to be revised once the brief is read. The application is built, through Phase 12. It is not deployed. Where each criterion stands is recorded in [State at Phase 12](#state-at-phase-12).
43:| U5 | axe reports no violations; Lighthouse accessibility at least 95, performance at least 90 on mobile |
44:| U6 | LCP under 2.5s and CLS under 0.1 in Lighthouse mobile |
53:| R2 | The public URL opens in a private window and matches the tested build |
54:| R3 | README explains data rules, assumptions, known limits and how to run it |
73:| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance 80 to 85 over five runs (target 90): **not met** |
74:| U6 | Met in Lighthouse lab runs | Mobile LCP 2.3s in all five final runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
78:| R2 | Not met | Not deployed |
79:| R3 | Not met | No README |
docs/ASSIGNMENT_COMPLIANCE.md:53:| U5, U6, Lighthouse scores | **Lighthouse not run**; axe reports no violations |
docs/ASSIGNMENT_COMPLIANCE.md:55:| R2, public address | **Missing: not deployed** |
docs/ASSIGNMENT_COMPLIANCE.md:56:| R3, README | **Missing** |
docs/ASSIGNMENT_COMPLIANCE.md:64:4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
docs/ASSIGNMENT_COMPLIANCE.md:66:6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit
docs/TECHNICAL_ARCHITECTURE.md:112:## 10. Build, deployment, configuration
docs/TECHNICAL_ARCHITECTURE.md:118:- **Not deployed, and no deployment configuration.** Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
docs/TECHNICAL_ARCHITECTURE.md:131:Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target 
docs/TECHNICAL_ARCHITECTURE.md:152:- A README and a deployment target.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:117:Playwright’s test builds of Firefox and WebKit, on Windows. WebKit here is the engine behind Safari, not Safari itself.
docs/RESPONSIVE_AND_ACCESSIBILITY.md:120:- The figures and journey checks were adapted to run there (the final run, on the final build). Firefox: 72 of 73 figures, 150 of 151 journeys. WebKit: 65 of 73 figures, 148 of 150 journeys. The journey count differs between engines because a check is skipped when its new tab does not ope
docs/RESPONSIVE_AND_ACCESSIBILITY.md:152:- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each in Firefox and WebKit.
docs/TECHNICAL_ARCHITECTURE.md:98:Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of 
README.md:95:- Tested in Microsoft Edge, with Firefox and WebKit checks run once by hand. Not tested on a real phone, with a screen reader, or in Safari.
```

---

### 2543. Tool result

*2026-12-26 19:27:34 IST · saved record 6917*

Tool: **ToolSearch** · call `[TOOL_CALL_0858]`

<!-- copy line=6917 part=0.0 field="json" bytes=54 fenced=1 -->
```json
{
 "type": "tool_reference",
 "tool_name": "Monitor"
}
```

<!-- copy line=6917 part=0.1 field="json" bytes=55 fenced=1 -->
```json
{
 "type": "tool_reference",
 "tool_name": "TaskStop"
}
```

---

### 2544. Claude

*2026-12-26 19:27:38 IST · saved record 6929 · model claude-opus-5-6*

<!-- noreasoning line=6929 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2545. Claude

*2026-12-26 19:27:43 IST · saved record 6930 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0859]`

`command`:

<!-- copy line=6930 part=0 field="input:command" bytes=1713 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
def edit(p, pairs):
    t = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        assert t.count(a) == 1, (p, t.count(a), a[:80]); t = t.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(t)
edit('docs/ACCEPTANCE_CRITERIA.md', [
 ('| R3 | Not met | No README |', '| R3 | Met | `README.md`, written in Phase 14 |'),
 ('| R2 | Not met | Not deployed |', '| R2 | Not met | Not deployed. Vercel configuration is ready |'),
 ('80 to 85 over five runs (target 90): **not met** |', '80 to 85 over five runs (target 90): **not met**. This range is accepted for the submission |')])
edit('docs/ASSIGNMENT_COMPLIANCE.md', [('Checked 25 December 2026 against the first commit.', 'Checked 25 December 2026 against the first commit.\n\nUpdate, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.')])
edit('docs/TECHNICAL_ARCHITECTURE.md', [
 ('- **Not deployed, and no deployment configuration.** Asset paths', '- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths'),
 ('- A README and a deployment target.', '- A deployment.')])
EOF
sed -n 144,156p docs/TECHNICAL_ARCHITECTURE.md; git diff HEAD --stat -- src/services src/data data scripts/audit; sha256sum data/raw/filings.json; cat [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/*.jsonl | cut -c1-160 | tail -5
```

<!-- copy line=6930 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Update the remaining status documents and recheck data integrity"
}
```

---

### 2546. Claude

*2026-12-26 19:27:45 IST · saved record 6931 · model claude-opus-5-6*

Tool call: **Monitor** · call `[TOOL_CALL_0860]`

`command`:

<!-- copy line=6931 part=0 field="input:command" bytes=481 fenced=1 -->
```text
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; touch "$D/drive.txt"; n=0; while true; do m=$(wc -l < "$D/drive.txt"); if [ "$m" -gt "$n" ]; then sed -n "$((n+1)),${m}p" "$D/drive.txt" | cut -c1-600; n=$m; fi; grep -q "load finished" "$D/drive.txt" && break; netstat -ano | grep LISTENING | grep -q ':4173' || { sleep 6; netstat -ano | grep LISTENING | grep -q ':4173' || { echo "server gone"; break; }; }; sleep 3; done
```

<!-- copy line=6931 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "description": "WebKit stall experiment results",
 "timeout_ms": 1800000
}
```

---

### 2547. Tool result

*2026-12-26 19:27:46 IST · saved record 6934*

Tool: **Bash** · call `[TOOL_CALL_0859]`

<!-- copy line=6934 part=0.0 field="result" bytes=1311 fenced=1 -->
```text
Found while fixing: a loan registration with an unreadable date stopped the whole story being built. Fixed, and covered by the damaged-record test.

**Still true:** a filing whose date cannot be read is left out of the timeline (it stays in the filings list and is noted).

### Optional

- Component interaction tests, and an npm script that builds, serves and runs the browser checks.
- A deployment.
- Pin the Node version.
- Ship only the Latin font subsets (others download only if needed, so the gain is in build size).
- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
{"label":"alone-page","t":"13:56:53","round":4,"ok":true,"clicks":105,"worstClickMs":159,"totalMs":11063}
{"label":"alone-page","t":"13:57:04","round":5,"ok":true,"clicks":105,"worstClickMs":111,"totalMs":10405}
{"label":"alone-page","t":"13:57:14","round":6,"ok":true,"clicks":105,"worstClickMs":94,"totalMs":9918}
{"label":"alone-page","t":"13:57:24","round":7,"ok":true,"clicks":105,"worstClickMs":133,"totalMs":10299}
{"label":"alone-page","t":"13:57:36","round":8,"ok":true,"clicks":105,"worstClickMs":106,"totalMs":10943}
```

---

### 2548. Tool result

*2026-12-26 19:27:46 IST · saved record 6935*

Tool: **Monitor** · call `[TOOL_CALL_0860]`

<!-- copy line=6935 part=0.0 field="result" bytes=308 fenced=1 -->
```text
Monitor started (task bf1dz09fs, expires in 30m unless the source ends first; you get one notice at expiry — re-arm if you still need the watch). You will be notified on each event. Keep working — do not poll or sleep. Events may arrive while you are waiting for the user — an event is not their reply.
```

---

### 2549. Claude

*2026-12-26 19:27:48 IST · saved record 6937 · model claude-opus-5-6*

<!-- noreasoning line=6937 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2550. Claude

*2026-12-26 19:27:49 IST · saved record 6938 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0861]`

`command`:

<!-- copy line=6938 part=0 field="input:command" bytes=233 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && sed -i '/^- Pin the Node version\.$/d' docs/TECHNICAL_ARCHITECTURE.md && date && tail -2 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/alone-*.jsonl
```

<!-- copy line=6938 part=0 field="input-rest" bytes=64 fenced=1 -->
```json
{
 "description": "Remove a finished to-do and check progress"
}
```

---

### 2551. Tool result

*2026-12-26 19:27:50 IST · saved record 6946*

Tool: **Bash** · call `[TOOL_CALL_0861]`

<!-- copy line=6946 part=0.0 field="result" bytes=240 fenced=1 -->
```text
Sat Dec 26 19:27:50 IST 2026
{"label":"alone-page","t":"13:57:36","round":8,"ok":true,"clicks":105,"worstClickMs":106,"totalMs":10943}
{"label":"alone-page","t":"13:57:46","round":9,"ok":true,"clicks":105,"worstClickMs":127,"totalMs":10315}
```

---

### 2552. Claude

*2026-12-26 19:27:51 IST · saved record 6948 · model claude-opus-5-6*

<!-- copy line=6948 part=0 field="text" bytes=200 fenced=0 -->
The experiment is on schedule: every solo round so far is clean, with a worst click of 159ms. I'm holding all other browser work so the "alone" half stays valid, and I'll continue when results arrive.

---

### 2553. Automatic note (not typed by the user)

*2026-12-26 19:21:13 IST · saved record 6949*

<!-- copy line=6949 part=0 field="text" bytes=217 fenced=1 -->
```text
<local-command-caveat>The command below was run directly in Claude Code, not sent to you as a request, and its output goes straight to the user. It's recorded here as context for later messages.</local-command-caveat>
```

---

### 2554. User command and its output

*2026-12-26 19:21:13 IST · saved record 6950*

<!-- copy line=6950 part=0 field="text" bytes=134 fenced=1 -->
```text
<command-name>/model</command-name>
            <command-message>model</command-message>
            <command-args>opus</command-args>
```

---

### 2555. User command and its output

*2026-12-26 19:21:13 IST · saved record 6951*

<!-- copy line=6951 part=0 field="text" bytes=75 fenced=1 -->
```text
<local-command-stdout>Set model to `claude-opus-5-6`</local-command-stdout>
```

---

### 2556. Automatic notification (not typed by the user)

*2026-12-26 19:28:01 IST · saved record 6954*

<!-- copy line=6954 part=0 field="text" bytes=192 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>alone-page: 10/10 ok; worst click 159ms</event>
</task-notification>
```

---

### 2557. Claude

*2026-12-26 19:28:03 IST · saved record 6957 · model claude-opus-5-6*

<!-- copy line=6957 part=0 field="text" bytes=170 fenced=0 -->
The page alone passed 10 of 10 rounds, which is 1,050 clicks with none slower than 159ms. The control page and the full journeys are next, then the same again under load.

---

### 2558. Automatic notification (not typed by the user)

*2026-12-26 19:28:23 IST · saved record 6960*

<!-- copy line=6960 part=0 field="text" bytes=194 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>alone-control: 10/10 ok; worst click 70ms</event>
</task-notification>
```

---

### 2559. Claude

*2026-12-26 19:28:24 IST · saved record 6963 · model claude-opus-5-6*

<!-- copy line=6963 part=0 field="text" bytes=79 fenced=0 -->
The control page also passed 10 of 10 alone. The full journeys are running now.

---

### 2560. Automatic notification (not typed by the user)

*2026-12-26 19:31:25 IST · saved record 6966*

<!-- copy line=6966 part=0 field="text" bytes=262 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>alone-full #1: exit 1, 148 ok, 2 fail, 181s
DIAG browser disconnected desktop
DIAG browser disconnected phone</event>
</task-notification>
```

---

### 2561. Claude

*2026-12-26 19:31:26 IST · saved record 6969 · model claude-opus-5-6*

<!-- noreasoning line=6969 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2562. Claude

*2026-12-26 19:31:27 IST · saved record 6970 · model claude-opus-5-6*

<!-- copy line=6970 part=0 field="text" bytes=206 fenced=0 -->
The first full journey completed with 148 passes and the 2 known middle-click failures. The "disconnected" lines are only the script closing the browser at the end. Two more solo runs, then the loaded half.

---

### 2563. Automatic notification (not typed by the user)

*2026-12-26 19:34:25 IST · saved record 6973*

<!-- copy line=6973 part=0 field="text" bytes=262 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>alone-full #2: exit 1, 148 ok, 2 fail, 179s
DIAG browser disconnected desktop
DIAG browser disconnected phone</event>
</task-notification>
```

---

### 2564. Claude

*2026-12-26 19:34:26 IST · saved record 6982 · model claude-opus-5-6*

<!-- copy line=6982 part=0 field="text" bytes=59 fenced=0 -->
Second solo run: the same result, 148 and 2, with no stall.

---

### 2565. Automatic notification (not typed by the user)

*2026-12-26 19:36:52 IST · saved record 6985*

<!-- copy line=6985 part=0 field="text" bytes=277 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>alone-full #3: exit 1, 148 ok, 2 fail, 149s
DIAG browser disconnected desktop
DIAG browser disconnected phone
alone finished</event>
</task-notification>
```

---

### 2566. Claude

*2026-12-26 19:36:54 IST · saved record 6988 · model claude-opus-5-6*

<!-- copy line=6988 part=0 field="text" bytes=179 fenced=0 -->
All three solo journeys completed with no stall. The loaded half starts now, with Firefox and Edge journeys running alongside, which matches the conditions when it stalled before.

---

### 2567. Automatic notification (not typed by the user)

*2026-12-26 19:39:17 IST · saved record 6991*

<!-- copy line=6991 part=0 field="text" bytes=193 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>load-page: 10/10 ok; worst click 29430ms</event>
</task-notification>
```

---

### 2568. Claude

*2026-12-26 19:39:18 IST · saved record 6994 · model claude-opus-5-6*

<!-- noreasoning line=6994 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2569. Claude

*2026-12-26 19:39:19 IST · saved record 6995 · model claude-opus-5-6*

<!-- copy line=6995 part=0 field="text" bytes=183 fenced=0 -->
That's telling: under load one click took 29.4 seconds, just inside the 30-second limit, against 159ms alone. The control page will show whether our page or the engine is responsible.

---

### 2570. Claude

*2026-12-26 19:39:20 IST · saved record 6996 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0862]`

<!-- copy line=6996 part=0 field="input-rest" bytes=193 fenced=1 -->
```json
{
 "command": "cat [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/load-*.jsonl",
 "description": "Read per-round timings under load"
}
```

---

### 2571. Tool result

*2026-12-26 19:39:20 IST · saved record 6997*

Tool: **Bash** · call `[TOOL_CALL_0862]`

<!-- copy line=6997 part=0.0 field="result" bytes=1153 fenced=1 -->
```text
{"label":"load-control","t":"14:09:19","round":1,"ok":true,"clicks":45,"worstClickMs":72,"totalMs":2103}
{"label":"load-page","t":"14:07:12","round":1,"ok":true,"clicks":105,"worstClickMs":151,"totalMs":9960}
{"label":"load-page","t":"14:07:22","round":2,"ok":true,"clicks":105,"worstClickMs":141,"totalMs":9943}
{"label":"load-page","t":"14:07:32","round":3,"ok":true,"clicks":105,"worstClickMs":120,"totalMs":9873}
{"label":"load-page","t":"14:07:42","round":4,"ok":true,"clicks":105,"worstClickMs":125,"totalMs":10087}
{"label":"load-page","t":"14:07:53","round":5,"ok":true,"clicks":105,"worstClickMs":234,"totalMs":10103}
{"label":"load-page","t":"14:08:03","round":6,"ok":true,"clicks":105,"worstClickMs":120,"totalMs":10320}
{"label":"load-page","t":"14:08:45","round":7,"ok":true,"clicks":105,"worstClickMs":29430,"totalMs":40769}
{"label":"load-page","t":"14:08:54","round":8,"ok":true,"clicks":105,"worstClickMs":127,"totalMs":9213}
{"label":"load-page","t":"14:09:04","round":9,"ok":true,"clicks":105,"worstClickMs":129,"totalMs":10104}
{"label":"load-page","t":"14:09:15","round":10,"ok":true,"clicks":105,"worstClickMs":100,"totalMs":10172}
```

---

### 2572. Claude

*2026-12-26 19:39:27 IST · saved record 7000 · model claude-opus-5-6*

<!-- noreasoning line=7000 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2573. Claude

*2026-12-26 19:39:27 IST · saved record 7001 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7001 part=0 field="thinking" bytes=266 fenced=1 -->
```text
The one freeze looks isolated rather than a general slowdown, since the other 104 clicks were normal. The control page has only had about 20 seconds against 140 for the test page, so I'm preparing a time-matched follow-up that records frame and timer gaps on both.


```

---

### 2574. Claude

*2026-12-26 19:39:37 IST · saved record 7002 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0863]`

`command`:

<!-- copy line=7002 part=0 field="input:command" bytes=4212 fenced=1 -->
```bash
cat > [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/frames.mjs <<'EOF'
// Our page and a plain control page, each in its own WebKit, same minutes, same load. Clicks run at a steady pace in both.
// Each page logs every gap over 1s between animation frames and between 50ms timers. Args: label, minutes, load(0/1)
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { appendFileSync } from 'node:fs'
const [, , label, minutes, loaded] = process.argv
const pw = createRequire('file:///[PROJECT_FOLDER]/package.json')('playwright-core')
const base = '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/', url = 'http://localhost:4173/'
const say = (s) => { const l = `${label} ${new Date().toTimeString().slice(0, 8)} ${s}`; console.log(l); appendFileSync(base + 'p14/stall/frames.txt', l + '\n') }
process.chdir('[PROJECT_FOLDER]')
const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
let stop = false; const kids = new Set()
const loop = async (args, engine) => { while (!stop) await new Promise((d) => { const c = spawn('node', args, { stdio: 'ignore', env: { ...process.env, ENGINE: engine } }); kids.add(c); c.on('close', () => { kids.delete(c); d() }) }) }
if (loaded === '1') { loop([base + 'p13/xb/check-journeys.mjs'], 'firefox'); loop(['scripts/qa/check-journeys.mjs'], '') }
const control = `<!doctype html><meta charset=utf-8><title>control</title><body>${Array.from({ length: 105 }, (_, i) => `<p><button aria-expanded=false onclick="this.setAttribute('aria-expanded','true');this.nextElementSibling.hidden=false">Row ${i}</button><span hidden><br>${'text '.repeat(60)}</span></p>`).join('')}`
const watch = () => { window.__gaps = []; let f = performance.now(), t = f
  const frame = () => { const n = performance.now(); if (n - f > 1000) window.__gaps.push(['frames', Math.round(n - f)]); f = n; requestAnimationFrame(frame) }; requestAnimationFrame(frame)
  setInterval(() => { const n = performance.now(); if (n - t > 1000) window.__gaps.push(['timers', Math.round(n - t)]); t = n }, 50) }
async function run(name, load) {
  const browser = await pw.webkit.launch({ executablePath: `${base}p13/browsers/webkit-2413/Playwright.exe` }), end = Date.now() + minutes * 60000
  let clicks = 0, slow = [], gaps = [], rounds = 0, failed = 0
  while (Date.now() < end) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }), page = await context.newPage()
    try {
      await load(page); await page.evaluate(watch); rounds++
      const closed = page.locator('button[aria-expanded="false"]:visible')
      while (await closed.count()) { const s = Date.now(); await closed.first().click({ timeout: 120000 }); clicks++; const ms = Date.now() - s; if (ms > 1000) { slow.push(ms); say(`${name}: click took ${ms}ms; gaps ${JSON.stringify(await page.evaluate(() => window.__gaps))}`) } }
      gaps.push(...(await page.evaluate(() => window.__gaps)))
    } catch (e) { failed++; say(`${name}: ERROR ${e.message.split('\n')[0]} connected=${browser.isConnected()}`); if (!browser.isConnected()) break }
    await context.close().catch(() => {})
  }
  say(`${name}: ${rounds} rounds, ${clicks} clicks, ${slow.length} over 1s ${JSON.stringify(slow)}, gaps over 1s ${JSON.stringify(gaps)}, errors ${failed}`)
  await browser.close().catch(() => {})
}
await Promise.all([
  run('page', async (p) => { await p.goto(url, { waitUntil: 'networkidle' }); await p.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await p.locator('#money .recharts-surface').nth(2).waitFor(); await p.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true))) }),
  run('control', (p) => p.setContent(control)),
])
stop = true; for (const c of kids) c.kill(); say('finished'); await server.close(); process.exit(0)
EOF
node --check [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/frames.mjs && echo ok
```

<!-- copy line=7002 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "Write a time-matched frame and timer gap experiment"
}
```

---

### 2575. Tool result

*2026-12-26 19:39:38 IST · saved record 7009*

Tool: **Bash** · call `[TOOL_CALL_0863]`

<!-- copy line=7009 part=0.0 field="result" bytes=2 fenced=1 -->
```text
ok
```

---

### 2576. Claude

*2026-12-26 19:39:40 IST · saved record 7011 · model claude-opus-5-6*

<!-- noreasoning line=7011 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2577. Claude

*2026-12-26 19:39:41 IST · saved record 7012 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0864]`

`command`:

<!-- copy line=7012 part=0 field="input:command" bytes=275 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; until grep -q "load finished" "$D/drive.txt"; do sleep 2; done; sleep 5; : > "$D/frames.txt"; node "$D/frames.mjs" loaded 6 1; sleep 3; node "$D/frames.mjs" alone 4 0
```

<!-- copy line=7012 part=0 field="input-rest" bytes=132 fenced=1 -->
```json
{
 "description": "After the current experiment, run the time-matched comparison under load and alone",
 "run_in_background": true
}
```

---

### 2578. Tool result

*2026-12-26 19:39:41 IST · saved record 7014*

Tool: **Bash** · call `[TOOL_CALL_0864]`

<!-- copy line=7014 part=0.0 field="result" bytes=433 fenced=1 -->
```text
Command running in background with ID: bcs67838c. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bcs67838c.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
```

---

### 2579. Claude

*2026-12-26 19:39:42 IST · saved record 7016 · model claude-opus-5-6*

<!-- copy line=7016 part=0 field="text" bytes=115 fenced=0 -->
The follow-up is queued to start when the current run ends: six minutes under load, then four minutes with no load.

---

### 2580. Automatic notification (not typed by the user)

*2026-12-26 19:39:43 IST · saved record 7019*

<!-- copy line=7019 part=0 field="text" bytes=194 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>load-control: 10/10 ok; worst click 188ms</event>
</task-notification>
```

---

### 2581. Claude

*2026-12-26 19:39:45 IST · saved record 7022 · model claude-opus-5-6*

<!-- copy line=7022 part=0 field="text" bytes=102 fenced=0 -->
The control passed under load, though over a much shorter exposure. Full journeys under load are next.

---

### 2582. Automatic notification (not typed by the user)

*2026-12-26 19:42:47 IST · saved record 7025*

<!-- copy line=7025 part=0 field="text" bytes=261 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>load-full #1: exit 1, 148 ok, 2 fail, 181s
DIAG browser disconnected desktop
DIAG browser disconnected phone</event>
</task-notification>
```

---

### 2583. Claude

*2026-12-26 19:42:48 IST · saved record 7028 · model claude-opus-5-6*

<!-- copy line=7028 part=0 field="text" bytes=71 fenced=0 -->
The first loaded journey completed, 148 and 2, with no stall this time.

---

### 2584. Automatic notification (not typed by the user)

*2026-12-26 19:45:43 IST · saved record 7031*

<!-- copy line=7031 part=0 field="text" bytes=261 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>load-full #2: exit 1, 148 ok, 2 fail, 179s
DIAG browser disconnected desktop
DIAG browser disconnected phone</event>
</task-notification>
```

---

### 2585. Claude

*2026-12-26 19:45:45 IST · saved record 7034 · model claude-opus-5-6*

<!-- copy line=7034 part=0 field="text" bytes=93 fenced=0 -->
The second loaded journey also completed cleanly. One more, then the time-matched comparison.

---

### 2586. Automatic notification (not typed by the user)

*2026-12-26 19:49:08 IST · saved record 7043*

<!-- copy line=7043 part=0 field="text" bytes=423 fenced=1 -->
```text
<task-notification>
<task-id>bhb1fc72j</task-id>
<tool-use-id>[TOOL_CALL_0841]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bhb1fc72j.output</output-file>
<status>completed</status>
<summary>Background command "Reproduce the WebKit stall alone and under load, with a control page" completed (exit code 0)</summary>
</task-notification>
```

---

### 2587. Claude

*2026-12-26 19:49:10 IST · saved record 7049 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0865]`

`command`:

<!-- copy line=7049 part=0 field="input:command" bytes=183 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; tail -5 "$D/drive.txt"; cat "$D/frames.txt"; ls -la "$D"/*.log | cut -c30-
```

<!-- copy line=7049 part=0 field="input-rest" bytes=91 fenced=1 -->
```json
{
 "description": "Read the last loaded journey result and confirm the follow-up started"
}
```

---

### 2588. Tool result

*2026-12-26 19:49:11 IST · saved record 7050*

Tool: **Bash** · call `[TOOL_CALL_0865]`

<!-- copy line=7050 part=0.0 field="result" bytes=1133 fenced=1 -->
```text
   DIAG browser disconnected phone
load-full #3: exit 1, 148 ok, 2 fail, 204s
   DIAG browser disconnected desktop
   DIAG browser disconnected phone
load finished
cat: '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/frames.txt': No such file or directory
 Dec 26 19:31 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/alone-full-1.log
 Dec 26 19:34 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/alone-full-2.log
 Dec 26 19:36 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/alone-full-3.log
 Dec 26 19:42 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/load-full-1.log
 Dec 26 19:45 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/load-full-2.log
 Dec 26 19:49 [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall/load-full-3.log
```

---

### 2589. Automatic notification, delivered while Claude was working

*2026-12-26 19:49:08 IST · saved record 7051*

<!-- copy line=7051 part=0 field="queued" bytes=275 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<summary>Monitor event: "WebKit stall experiment results"</summary>
<event>load-full #3: exit 1, 148 ok, 2 fail, 204s
DIAG browser disconnected desktop
DIAG browser disconnected phone
load finished</event>
</task-notification>
```

---

### 2590. Automatic notification, delivered while Claude was working

*2026-12-26 19:49:08 IST · saved record 7054*

<!-- copy line=7054 part=0 field="queued" bytes=364 fenced=1 -->
```text
<task-notification>
<task-id>bf1dz09fs</task-id>
<tool-use-id>[TOOL_CALL_0860]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bf1dz09fs.output</output-file>
<status>completed</status>
<summary>Monitor "WebKit stall experiment results" stream ended</summary>
</task-notification>
```

---

### 2591. Claude

*2026-12-26 19:49:12 IST · saved record 7057 · model claude-opus-5-6*

<!-- copy line=7057 part=0 field="text" bytes=212 fenced=0 -->
All six full journeys completed, so there have been no outright failures, only the one 29-second freeze under load. The time-matched comparison is running now, for about ten minutes. I'll report when it finishes.

---

### 2592. Automatic notification (not typed by the user)

*2026-12-26 19:59:33 IST · saved record 7060*

<!-- copy line=7060 part=0 field="text" bytes=437 fenced=1 -->
```text
<task-notification>
<task-id>bcs67838c</task-id>
<tool-use-id>[TOOL_CALL_0864]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bcs67838c.output</output-file>
<status>completed</status>
<summary>Background command "After the current experiment, run the time-matched comparison under load and alone" completed (exit code 0)</summary>
</task-notification>
```

---

### 2593. Claude

*2026-12-26 19:59:36 IST · saved record 7064 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0866]`

`command`:

<!-- copy line=7064 part=0 field="input:command" bytes=226 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; cut -c1-700 "$D/frames.txt"; netstat -ano | grep LISTENING | grep -E ':41[0-9][0-9]' || echo "no server of mine left"
```

<!-- copy line=7064 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "description": "Read the time-matched comparison results"
}
```

---

### 2594. Tool result

*2026-12-26 19:59:37 IST · saved record 7071*

Tool: **Bash** · call `[TOOL_CALL_0866]`

<!-- copy line=7071 part=0.0 field="result" bytes=534 fenced=1 -->
```text
loaded 19:50:41 page: click took 2356ms; gaps [["frames",1348],["timers",1380]]
loaded 19:55:16 control: 65 rounds, 6825 clicks, 0 over 1s [], gaps over 1s [], errors 0
loaded 19:55:22 page: 31 rounds, 3255 clicks, 1 over 1s [2356], gaps over 1s [["frames",1348],["timers",1380]], errors 0
loaded 19:55:22 finished
alone 19:59:29 control: 61 rounds, 6405 clicks, 0 over 1s [], gaps over 1s [], errors 0
alone 19:59:33 page: 30 rounds, 3150 clicks, 0 over 1s [], gaps over 1s [], errors 0
alone 19:59:33 finished
no server of mine left
```

---

### 2595. Claude

*2026-12-26 19:59:44 IST · saved record 7074 · model claude-opus-5-6*

<!-- noreasoning line=7074 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2596. Claude

*2026-12-26 19:59:44 IST · saved record 7075 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7075 part=0 field="thinking" bytes=248 fenced=1 -->
```text
The control showed no freezes in 13,230 clicks, so the engine alone isn't the cause; it seems to need our page, WebKit and a busy machine together. Next I'll run three copies of the page under load and record which button freezes and what pauses.


```

---

### 2597. Claude

*2026-12-26 19:59:50 IST · saved record 7076 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0867]`

`command`:

<!-- copy line=7076 part=0 field="input:command" bytes=1668 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; python - "$D" <<'EOF'
import sys
d=sys.argv[1]; t=open(d+'/frames.mjs',encoding='utf-8').read()
def r(a,b):
    global t
    assert t.count(a)==1,a[:60]; t=t.replace(a,b)
r("const s = Date.now(); await closed.first().click({ timeout: 120000 }); clicks++; const ms = Date.now() - s;",
"""const s = Date.now(), b = closed.first(); let what = ''; const pings = []; let done = false
        const probe = setTimeout(async () => { what = await b.evaluate((e) => (e.id || e.getAttribute('aria-controls') || '') + '|' + e.textContent.slice(0, 40)).catch(() => '?'); while (!done) { const q = Date.now(); await page.evaluate(() => 1).catch(() => {}); pings.push(Date.now() - q); await new Promise((x) => setTimeout(x, 500)) } }, 800)
        await b.click({ timeout: 120000 }); done = true; clearTimeout(probe); clicks++; const ms = Date.now() - s;""")
r("click took ${ms}ms;", "click took ${ms}ms on ${what}; worst answer from the page ${Math.max(0, ...pings)}ms over ${pings.length} asks; node's own worst pause ${lag}ms;")
r("async function run(", "let lag = 0, last = Date.now(); setInterval(() => { const n = Date.now(); lag = Math.max(lag, n - last - 100); last = n }, 100)\nasync function run(")
i=t.index("  run('control'"); j=t.index("\n",i)
page=t[t.index("  run('page',"):i]
t=t[:i]+page.replace("'page'","'page2'")+page.replace("'page'","'page3'")+t[j+1:]
t=t.replace("frames.txt","frames2.txt")
open(d+'/frames2.mjs','w',encoding='utf-8').write(t)
EOF
rm -f "$D/frames2.txt"; node --check "$D/frames2.mjs" && node "$D/frames2.mjs" heavy 9 1 | cut -c1-900
```

<!-- copy line=7076 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "description": "Run three page copies under load with freeze diagnostics",
 "run_in_background": true
}
```

---

### 2598. Claude

*2026-12-26 19:59:52 IST · saved record 7077 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0868]`

`command`:

<!-- copy line=7077 part=0 field="input:command" bytes=386 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && (npm run typecheck 2>&1 | tail -2; echo "typecheck ${PIPESTATUS[0]}"); (npm run lint 2>&1 | tail -3; echo "lint ${PIPESTATUS[0]}"); python scripts/audit/verify.py 2>&1 | tail -2; npm audit 2>&1 | tail -2; npx vitest run 2>&1 | tail -6; cat [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/suite3.mjs | head -60
```

<!-- copy line=7077 part=0 field="input-rest" bytes=113 fenced=1 -->
```json
{
 "description": "Quick early pass of the non-browser checks, and reread the suite runner",
 "timeout": 400000
}
```

---

### 2599. Tool result

*2026-12-26 19:59:52 IST · saved record 7078*

Tool: **Bash** · call `[TOOL_CALL_0867]`

<!-- copy line=7078 part=0.0 field="result" bytes=433 fenced=1 -->
```text
Command running in background with ID: bxk5gg76a. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bxk5gg76a.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
```

---

### 2600. Tool result

*2026-12-26 20:01:10 IST · saved record 7080*

Tool: **Bash** · call `[TOOL_CALL_0868]`

<!-- copy line=7080 part=0.0 field="result" bytes=2499 fenced=1 -->
```text
> tsc -b

typecheck 0
> filesure-company-story@0.1.0 lint
> eslint .

lint 0
74/74 checks passed
found 0 vulnerabilities
   Start at  20:01:00
   Duration  9.56s (tests 71%, import 15%, transform 13%, worker 1%)

    Isolate  12 workers spawned · ~1.51s startup each (spawn + environment, per file)
             at least ~1.08s faster with isolate: false — reuses workers across files instead of one per file

// Like suite.mjs, but independent parts side by side. Browser checks at most two at once.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
const project = '[PROJECT_FOLDER]', out = new URL(`./runs/${process.argv[2]}/`, import.meta.url)
mkdirSync(out, { recursive: true }); process.chdir(project)
const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
const run = ([name, command, ENGINE = '']) => new Promise((done) => { let text = ''; const t = Date.now(); const child = spawn(command, { shell: true, cwd: project, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', ENGINE } })
  child.stdout.on('data', (d) => (text += d)); child.stderr.on('data', (d) => (text += d))
  child.on('close', (code) => { writeFileSync(new URL(`${name}.log`, out), text); const l = text.split('\n'), ok = l.filter((x) => /^ok\s/.test(x)).length, bad = l.filter((x) => /^FAIL\s/.test(x)); console.log(`${name}: exit ${code}, ${ok} ok, ${bad.length} fail, ${Math.round((Date.now() - t) / 1000)}s`); bad.slice(0, 8).forEach((x) => console.log('    ' + x.slice(0, 200))); done() }) })
const pool = async (jobs, n) => { const q = [...jobs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await run(q.shift()) })) }
const qa = (n) => [`check-${n}`, `node scripts/qa/check-${n}.mjs`]
await run(['build', 'npm run build'])
await pool([['coverage', `npx vitest run --coverage --coverage.reportsDirectory="${new URL('coverage', out).pathname.slice(1)}"`], ['typecheck', 'npm run typecheck'], ['lint', 'npm run lint'], ['audit-data', 'python scripts/audit/verify.py'], ['audit-deps', 'npm audit']], 3)
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'silent' })
await pool([qa('journeys'), qa('responsive'), qa('accessibility'), qa('story'), qa('figures'), qa('preview'), ...['firefox', 'webkit'].flatMap((e) => ['figures', 'journeys'].map((c) => [`${e}-${c}`, `node "${import.meta.dirname}/xb/check-${c}.mjs"`, e]))], 2)
await server.close(); process.exit(0)
```

---

### 2601. Claude

*2026-12-26 20:01:16 IST · saved record 7091 · model claude-opus-5-6*

<!-- noreasoning line=7091 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2602. Claude

*2026-12-26 20:01:16 IST · saved record 7092 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7092 part=0 field="thinking" bytes=172 fenced=1 -->
```text
The non-browser checks all pass, so I'm restructuring the final suite to run the independent checks side by side and leaving the WebKit journeys to run last on their own.


```

---

### 2603. Claude

*2026-12-26 20:01:20 IST · saved record 7093 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0869]`

`command`:

<!-- copy line=7093 part=0 field="input:command" bytes=1020 fenced=1 -->
```bash
P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; nproc; ls -t $P/p13/runs/*/ | head -3; grep -hE 'exit' $P/p14/suite-phase14.txt $P/p14/suite-final.txt | cut -c1-90; python - "$P" <<'EOF'
import sys
p=sys.argv[1]; t=open(p+'/p13/suite3.mjs',encoding='utf-8').read()
i=t.index("await pool([qa('journeys')"); j=t.index("await server.close()")
t=t[:i]+"""const xb = (e, c) => [`${e}-${c}`, `node "${import.meta.dirname}/xb/check-${c}.mjs"`, e]
// Independent checks three at a time; WebKit's journeys on their own afterwards, because load disturbs them.
await pool([qa('journeys'), xb('firefox', 'journeys'), qa('responsive'), qa('accessibility'), qa('story'), qa('figures'), qa('preview'), xb('firefox', 'figures'), xb('webkit', 'figures')], 3)
await run(xb('webkit', 'journeys'))
"""+t[j:]
open(p+'/p13/suite4.mjs','w',encoding='utf-8').write(t)
EOF
node --check $P/p13/suite4.mjs && echo ok; cat $P/p14/lh-final.mjs | head -40; cat $P/p14/stall/frames2.txt 2>/dev/null
```

<!-- copy line=7093 part=0 field="input-rest" bytes=80 fenced=1 -->
```json
{
 "description": "Prepare a faster final suite with WebKit journeys isolated"
}
```

---

### 2604. Claude

*2026-12-26 20:01:21 IST · saved record 7094 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0870]`

`command`:

<!-- copy line=7094 part=0 field="input:command" bytes=321 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; cat "$P/p14/lazy-check.mjs" | head -30; sed -n 108,130p docs/RESPONSIVE_AND_ACCESSIBILITY.md; sed -n 146,158p docs/RESPONSIVE_AND_ACCESSIBILITY.md; sed -n 58,78p PROJECT_PROGRESS.md | cut -c1-200
```

<!-- copy line=7094 part=0 field="input-rest" bytes=81 fenced=1 -->
```json
{
 "description": "Read the lazy-loading probe and the browser notes to update"
}
```

---

### 2605. Tool result

*2026-12-26 20:01:25 IST · saved record 7096*

Tool: **Bash** · call `[TOOL_CALL_0869]`

<!-- copy line=7096 part=0.0 field="result" bytes=4684 fenced=1 -->
```text
8
[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p13/runs/phase14-final/:
firefox-journeys.log
webkit-journeys.log
build: exit 0, 0 ok, 0 fail, 6s
coverage: exit 0, 0 ok, 0 fail, 8s
typecheck: exit 0, 0 ok, 0 fail, 8s
audit-data: exit 0, 0 ok, 0 fail, 0s
lint: exit 0, 0 ok, 0 fail, 9s
audit-deps: exit 0, 0 ok, 0 fail, 2s
check-responsive: exit 0, 105 ok, 0 fail, 142s
check-journeys: exit 1, 131 ok, 20 fail, 149s
check-story: exit 0, 77 ok, 0 fail, 111s
check-figures: exit 0, 73 ok, 0 fail, 18s
check-accessibility: exit 0, 52 ok, 0 fail, 144s
check-preview: exit 0, 37 ok, 0 fail, 23s
firefox-figures: exit 1, 72 ok, 1 fail, 32s
webkit-figures: exit 1, 65 ok, 8 fail, 23s
firefox-journeys: exit 1, 64 ok, 0 fail, 77s
webkit-journeys: exit 1, 64 ok, 0 fail, 60s
build: exit 0, 0 ok, 0 fail, 9s
coverage: exit 0, 0 ok, 0 fail, 12s
audit-data: exit 0, 0 ok, 0 fail, 1s
typecheck: exit 0, 0 ok, 0 fail, 12s
lint: exit 0, 0 ok, 0 fail, 14s
audit-deps: exit 0, 0 ok, 0 fail, 3s
check-journeys: exit 0, 151 ok, 0 fail, 174s
check-responsive: exit 0, 105 ok, 0 fail, 205s
check-story: exit 0, 77 ok, 0 fail, 149s
check-accessibility: exit 0, 52 ok, 0 fail, 185s
check-figures: exit 0, 73 ok, 0 fail, 25s
check-preview: exit 0, 37 ok, 0 fail, 30s
firefox-figures: exit 1, 72 ok, 1 fail, 42s
webkit-figures: exit 1, 65 ok, 8 fail, 30s
webkit-journeys: exit 1, 86 ok, 2 fail, 114s
firefox-journeys: exit 143, 140 ok, 0 fail, 178s
ok
// Full Lighthouse, one run at a time. Usage: node lh3.mjs
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const here = import.meta.dirname
process.chdir('[PROJECT_FOLDER]')
const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4176, strictPort: true }, logLevel: 'silent' })
for (const [form, runs] of [['mobile', 5], ['desktop', 3]]) for (let n = 1; n <= runs; n++) {
  const f = `${here}/../p14/final/${form}-${n}.json`
  let err = ''
  const code = await new Promise((d) => { const c = spawn(`npx -y lighthouse@13.9.1 http://localhost:4176/ --chrome-flags=--headless=new ${form === 'desktop' ? '--preset=desktop' : ''} --output=json --output-path="${f}" --quiet`, { shell: true, env: { ...process.env, CHROME_PATH: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' } }); c.stderr.on('data', (x) => (err += x)); c.stdout.resume(); c.on('close', d) })
  try { const { audits: a, categories: c, runWarnings } = JSON.parse(readFileSync(f)); const v = (k) => a[k]?.displayValue
    console.log(form, n, 'exit', code, Object.values(c).map((x) => `${x.id} ${Math.round(x.score * 100)}`).join(', '), '| FCP', v('first-contentful-paint'), 'LCP', v('largest-contentful-paint'), 'TBT', v('total-blocking-time'), 'SI', v('speed-index'), 'CLS', v('cumulative-layout-shift'), runWarnings.length ? runWarnings : '') } catch (e) { console.log(form, n, 'exit', code, 'NO RESULT', e.message, err.slice(0, 300)) }
}
await s.close(); process.exit(0)
heavy 20:00:11 page: click took 2602ms on _r_24_|Source filingS1171filed 15 Dec 2022; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["frames",1682]]
heavy 20:00:12 page3: click took 2485ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:00:13 page: click took 1107ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["frames",1682]]
heavy 20:00:13 page2: click took 3860ms on _r_26_|Source filingS1239filed 30 Oct 2024; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["timers",1052],["timers",2545],["frames",2694]]
heavy 20:00:13 page3: click took 1063ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["frames",1054]]
heavy 20:01:03 page2: click took 1432ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:03 page3: click took 1742ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:03 page: click took 1500ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:07 page3: click took 1679ms on _r_s_|Source filingS1129filed 12 Jan 2021; worst answer from the page 23ms over 1 asks; node's own worst pause 137ms; gaps [["frames",1297]]
heavy 20:01:07 page: click took 1373ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:08 page2: click took 1761ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["timers",1332]]
```

---

### 2606. Tool result

*2026-12-26 20:01:28 IST · saved record 7097*

Tool: **Bash** · call `[TOOL_CALL_0870]`

<!-- copy line=7097 part=0.0 field="result" bytes=6041 fenced=1 -->
```text
// Is the chart code requested at load, and when it is scrolled to. Also measures layout shift when charts arrive.
import { createRequire } from 'node:module'
const pw = createRequire('file:///[PROJECT_FOLDER]/package.json')('playwright-core')
process.chdir('[PROJECT_FOLDER]')
const { preview } = await import('file:///[PROJECT_FOLDER]/node_modules/vite/dist/node/index.js')
const s = await preview({ preview: { port: 4190, strictPort: true }, logLevel: 'silent' })
const b = await pw.chromium.launch({ channel: 'msedge' })
for (const [w, h, touch] of [[412, 823, true], [1280, 900, false]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce' }), p = await c.newPage()
  const requested = []; p.on('request', (r) => r.url().includes('Charts-') && requested.push(Date.now()))
  await p.goto('http://localhost:4190/', { waitUntil: 'networkidle' })
  await p.waitForTimeout(800)
  const atLoad = requested.length
  const gate = p.locator('[data-charts-gate]')
  const gateTop = await gate.evaluate((el) => Math.round(el.getBoundingClientRect().top + scrollY))
  await gate.scrollIntoViewIfNeeded(); const t0 = Date.now()
  await p.locator('#money .recharts-surface').nth(2).waitFor(); const arrived = Date.now() - t0
  await p.waitForTimeout(300)
  console.log(w, 'gate at y', gateTop, 'chart code requested at load:', atLoad, 'after scrolling:', requested.length, 'charts drawn after', arrived, 'ms')
  await c.close()
}
await b.close(); await s.close(); process.exit(0)
| Preview page (development server) | `node scripts/qa/check-preview.mjs` | 37 of 37 |
| Unit | `npm test` | 158 of 158 |

All but the last two need `npm run build` then `npm run preview`.

The responsive check covers 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; phones on their side (667×375, 844×390); 640×512 and 320×256, standing in for 200% and 400% zoom of a 1280×1024 screen; wider text spacing; 200% browser text at 320 and 390px; and very long values.

### Other engines

Playwright’s test builds of Firefox and WebKit, on Windows. WebKit here is the engine behind Safari, not Safari itself.

- No sideways scroll and no console errors at 10 sizes from 320 to 1920px, loaded and with everything open.
- The figures and journey checks were adapted to run there (the final run, on the final build). Firefox: 72 of 73 figures, 150 of 151 journeys. WebKit: 65 of 73 figures, 148 of 150 journeys. The journey count differs between engines because a check is skipped when its new tab does not open. Each failure was traced to the test tools, not the page: Firefox includes a bar’s outline when measuring it, and Playwright adds a console warning of its own; WebKit drops a space after hidden text when a table row is read back (every figure matches), and its test window has no tabs to middle-click into.

### Lighthouse 13.9.1 (Phase 13 build)

The results after Phase 14 are in [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md).

Final build (the same files as the last checks), headless Edge, default settings. Mobile: five runs. Desktop: three runs.

| Category | Mobile (5 runs) | Desktop (3 runs) |
|---|---|---|
| Performance | 77, 79, 85, 83, 86 | 100, 100, 97 |
### Can the checks fail?

The Phase 13 assertions were run against the Phase 12 build and failed there, as they should. The two Phase 12 checks were also run against the Phase 11 build, to make sure they can fail: the responsive check failed 25 assertions there, and the accessibility check at least 12 before it stopped at a control it could not find.

## 8. Manual coverage

- Screenshots looked at by the AI assistant at 320, 390, 768, 1024 and 1280px, including one in forced colours. In Phase 13: 390, 768, 844×390 and 1280px, 200% text at 320 and 390px, and one each in Firefox and WebKit.
- Edge’s accessibility tree was read, which is not a screen-reader test. Year options, filing rows, source buttons and the three chart images had names, and choosing a year put its result and status in the live region. The 39 unnamed chart groups it held in Phase 12 are gone (section 5).

Manual checks still outstanding. Phase 12 was committed before either was done, so manual accessibility verification is incomplete:

| Check | Result |
|---|---|
| 15 | Titles not yet provided | Not started; Phase 15 on hold |

## Assignment compliance (25 Dec 2026)

- docs/ASSIGNMENT_COMPLIANCE.md
- The brief still returns 401, so the comparison uses the public job posting and this project's own requirements
- Missing for submission: brief review, deployment, README, device and screen reader testing

## Phase 14 output

Preparation for deployment. Nothing is deployed, committed, pushed or made public.

- Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation rough
- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
- Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
- Privacy audit: no secrets, no personal identifiers and no local paths in any commit. Found: working instructions and tool notes in the first commit's `PROJECT_PROGRESS.md` (history); tooling lines i
- Recommended platform: Vercel (Vite preset, `npm run build`, output `dist/`); not deployed
- Deployment is not ready for public visibility until the privacy decisions are made (see the audit)
```

---

### 2607. Claude

*2026-12-26 20:01:32 IST · saved record 7105 · model claude-opus-5-6*

<!-- noreasoning line=7105 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2608. Claude

*2026-12-26 20:01:32 IST · saved record 7106 · model claude-opus-5-6*

<!-- copy line=7106 part=0 field="text" bytes=379 fenced=0 -->
This is informative. The three copies run in separate browser processes, yet they all paused within the same two seconds, three times over. Nothing in one page can freeze two other processes, so those pauses come from the machine being starved; my own type-check and tests had just started then. I'll wait for the rest without adding load, to see whether any long freeze appears.

---

### 2609. Automatic notification (not typed by the user)

*2026-12-26 20:09:02 IST · saved record 7109*

<!-- copy line=7109 part=0 field="text" bytes=411 fenced=1 -->
```text
<task-notification>
<task-id>bxk5gg76a</task-id>
<tool-use-id>[TOOL_CALL_0867]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\bxk5gg76a.output</output-file>
<status>completed</status>
<summary>Background command "Run three page copies under load with freeze diagnostics" completed (exit code 0)</summary>
</task-notification>
```

---

### 2610. Claude

*2026-12-26 20:09:04 IST · saved record 7113 · model claude-opus-5-6*

<!-- copy line=7113 part=0 field="text" bytes=100 fenced=0 -->
The freeze capture has finished. I'll read it, then run the full suite with the restructured runner.

---

### 2611. Claude

*2026-12-26 20:09:05 IST · saved record 7114 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0871]`

`command`:

<!-- copy line=7114 part=0 field="input:command" bytes=232 fenced=1 -->
```bash
D=[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/stall; sed -n '12,$p' "$D/frames2.txt" | cut -c1-420; netstat -ano | grep LISTENING | grep -E ':41[0-9][0-9]' || echo "ports free"
```

<!-- copy line=7114 part=0 field="input-rest" bytes=53 fenced=1 -->
```json
{
 "description": "Read the freeze capture results"
}
```

---

### 2612. Claude

*2026-12-26 20:09:07 IST · saved record 7115 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0872]`

`command`:

<!-- copy line=7115 part=0 field="input:command" bytes=240 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; node "$P/p13/gen.mjs" && node "$P/p13/suite4.mjs" p14b > "$P/p14/suite-p14b.txt" 2>&1; cat "$P/p14/suite-p14b.txt"
```

<!-- copy line=7115 part=0 field="input-rest" bytes=127 fenced=1 -->
```json
{
 "description": "Run the complete final suite with parallel lanes and WebKit journeys isolated",
 "run_in_background": true
}
```

---

### 2613. Tool result

*2026-12-26 20:09:07 IST · saved record 7117*

Tool: **Bash** · call `[TOOL_CALL_0871]`

<!-- copy line=7117 part=0.0 field="result" bytes=3002 fenced=1 -->
```text
heavy 20:01:44 page3: click took 1412ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:45 page2: click took 1329ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:45 page: click took 2100ms on _r_10_|Source filingS1131filed 2 Dec 2020; worst answer from the page 179ms over 2 asks; node's own worst pause 137ms; gaps []
heavy 20:01:46 page3: click took 1249ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:01:46 page2: click took 1018ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:40 page3: click took 1286ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:41 page2: click took 1219ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:42 page: click took 1713ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:42 page3: click took 1280ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:43 page2: click took 1241ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:44 page: click took 2068ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["frames",1556],["frames",1124]]
heavy 20:02:45 page3: click took 1922ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:02:45 page2: click took 2154ms on _r_13_|Source filingS1171filed 15 Dec 2022; worst answer from the page 390ms over 1 asks; node's own worst pause 137ms; gaps []
heavy 20:04:31 page2: click took 1503ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:04:32 page3: click took 2185ms on _r_t_|Source filingS1129; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps []
heavy 20:04:32 page: click took 1917ms on _r_3_|Source filingS1129; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["frames",1406]]
heavy 20:04:33 page2: click took 1473ms on ; worst answer from the page 0ms over 0 asks; node's own worst pause 137ms; gaps [["timers",1055],["frames",1087]]
heavy 20:08:55 page: 37 rounds, 3885 clicks, 8 over 1s [2602,1107,1500,1373,2100,1713,2068,1917], gaps over 1s [["frames",1682],["frames",1556],["frames",1124],["frames",1406]], errors 0
heavy 20:09:00 page3: 38 rounds, 3990 clicks, 10 over 1s [2485,1063,1742,1679,1412,1249,1286,1280,1922,2185], gaps over 1s [["frames",1054],["frames",1297],["frames",1055]], errors 0
heavy 20:09:02 page2: 38 rounds, 3990 clicks, 10 over 1s [3860,1432,1761,1329,1018,1219,1241,2154,1503,1473], gaps over 1s [["timers",1052],["timers",2545],["frames",2694],["timers",1332],["timers",1055],["frames",1087]], errors 0
heavy 20:09:02 finished
ports free
```

---

### 2614. Tool result

*2026-12-26 20:09:07 IST · saved record 7118*

Tool: **Bash** · call `[TOOL_CALL_0872]`

<!-- copy line=7118 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: b60befxes. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\b60befxes.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 2615. Claude

*2026-12-26 20:09:14 IST · saved record 7120 · model claude-opus-5-6*

<!-- noreasoning line=7120 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2616. Claude

*2026-12-26 20:09:14 IST · saved record 7121 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7121 part=0 field="thinking" bytes=236 fenced=1 -->
```text
The stall showed up as 28 pauses of 1 to 4 seconds, bunched into bursts across all three browser processes, and the full 30-second stall did not recur. I'm writing up that verdict now while the suite runs, keeping the failure history.


```

---

### 2617. Claude

*2026-12-26 20:09:21 IST · saved record 7122 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0873]`

`command`:

<!-- copy line=7122 part=0 field="input:command" bytes=2517 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
def edit(p, pairs):
    t = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        assert t.count(a) == 1, (p, t.count(a), a[:80]); t = t.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(t)
edit('docs/RESPONSIVE_AND_ACCESSIBILITY.md', [('### Lighthouse 13.9.1 (Phase 13 build)', '''### WebKit runs that stopped early (Phase 14): inconclusive

**What happened.** Two of the four WebKit journey runs in Phase 14 stopped in the desktop "everything open" step. One waited 30 seconds for a filing row to hold still before clicking it. The other lost its page during the axe scan. Other browsers were running at the same time in both cases. No assertion failed in either.

**What was tried afterwards.** The same step was run on its own, with timings, on this page and on a plain control page that shares none of its code.

| Conditions | This page | Control page |
|---|---|---|
| WebKit alone | 40 rounds, 7 clicks in 1,000 or more a minute, no pause over 1s | 71 rounds, no pause over 1s |
| Other browsers running | 41 rounds: one click took 29.4s and one 2.4s | 75 rounds, no pause over 1s |
| Three copies at once, other browsers running | 113 rounds: 28 clicks took 1.0 to 3.9s | Not run |
| Whole journey | Completed 6 times of 6 (3 alone, 3 with other browsers) | Does not apply |

**What this shows**

- It needs a busy machine. Alone, nothing paused.
- In the three-copy run the pauses came in bursts that reached all three copies within a few seconds. Each copy was a separate browser, so those pauses came from the machine, not from something on the page.
- The step itself is sound: it clicks, waits and finishes with the same result every time it is given the processor.

**What it does not show.** The 30-second stop and the lost page were not reproduced, and the 29.4-second click was seen once, before the detailed logging was added. The control page never paused, so this heavier page may be more easily affected. The cause is therefore recorded as **not established**. No assertion or time limit was changed. WebKit journeys are now run on their own.

### Lighthouse 13.9.1 (Phase 13 build)''')])
EOF
sed -i 's/40 rounds, 7 clicks in 1,000 or more a minute, no pause over 1s/40 rounds, no pause over 1s/' docs/RESPONSIVE_AND_ACCESSIBILITY.md; grep -n "WebKit alone" docs/RESPONSIVE_AND_ACCESSIBILITY.md; cat [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/suite-p14b.txt
```

<!-- copy line=7122 part=0 field="input-rest" bytes=78 fenced=1 -->
```json
{
 "description": "Record the WebKit investigation and check suite progress"
}
```

---

### 2618. Tool result

*2026-12-26 20:09:23 IST · saved record 7130*

Tool: **Bash** · call `[TOOL_CALL_0873]`

<!-- copy line=7130 part=0.0 field="result" bytes=147 fenced=1 -->
```text
130:| WebKit alone | 40 rounds, no pause over 1s | 71 rounds, no pause over 1s |
build: exit 0, 0 ok, 0 fail, 7s
coverage: exit 0, 0 ok, 0 fail, 8s
```

---

### 2619. Claude

*2026-12-26 20:09:26 IST · saved record 7132 · model claude-opus-5-6*

<!-- noreasoning line=7132 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2620. Claude

*2026-12-26 20:09:27 IST · saved record 7133 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0874]`

`command`:

<!-- copy line=7133 part=0 field="input:command" bytes=515 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
p='docs/RESPONSIVE_AND_ACCESSIBILITY.md'; t=open(p,encoding='utf-8',newline='').read()
for a,b in [('- It needs a busy machine. Alone, nothing paused.','- Pauses were seen only on a busy machine. Alone, there were none.'),
 ('- The step itself is sound: it clicks, waits and finishes with the same result every time it is given the processor.\n','')]:
    assert t.count(a)==1; t=t.replace(a,b)
open(p,'w',encoding='utf-8',newline='').write(t)
EOF
git diff --stat | tail -1
```

<!-- copy line=7133 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "description": "Tighten two claims to match the evidence"
}
```

---

### 2621. Tool result

*2026-12-26 20:09:31 IST · saved record 7135*

Tool: **Bash** · call `[TOOL_CALL_0874]`

<!-- copy line=7135 part=0.0 field="result" bytes=54 fenced=1 -->
```text
 34 files changed, 621 insertions(+), 213 deletions(-)
```

---

### 2622. Claude

*2026-12-26 20:09:33 IST · saved record 7137 · model claude-opus-5-6*

<!-- copy line=7137 part=0 field="text" bytes=109 fenced=0 -->
The suite is running. I'll pick up at its results, then do Lighthouse on its own so nothing skews the scores.

---

### 2623. Automatic notification (not typed by the user)

*2026-12-26 20:17:08 IST · saved record 7140*

<!-- copy line=7140 part=0 field="text" bytes=432 fenced=1 -->
```text
<task-notification>
<task-id>b60befxes</task-id>
<tool-use-id>[TOOL_CALL_0872]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\b60befxes.output</output-file>
<status>completed</status>
<summary>Background command "Run the complete final suite with parallel lanes and WebKit journeys isolated" completed (exit code 0)</summary>
</task-notification>
```

---

### 2624. Claude

*2026-12-26 20:17:12 IST · saved record 7144 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0875]`

`command`:

<!-- copy line=7144 part=0 field="input:command" bytes=374 fenced=1 -->
```bash
P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; cat "$P/p14/suite-p14b.txt"; cd "$P/p13/runs/p14b"; tail -8 audit-deps.log audit-data.log typecheck.log lint.log | tail -30; grep -E 'Tests|Test Files|All files' coverage.log; grep -E '^FAIL|Error' *journeys.log | cut -c1-260; tail -2 check-*.log | grep -E 'passed|problem'
```

<!-- copy line=7144 part=0 field="input-rest" bytes=64 fenced=1 -->
```json
{
 "description": "Read final suite results and every failure"
}
```

---

### 2625. Claude

*2026-12-26 20:17:13 IST · saved record 7145 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0876]`

`command`:

<!-- copy line=7145 part=0 field="input:command" bytes=235 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad"; mkdir -p "$P/p14/final-before" && cp "$P"/p14/final/*.json "$P/p14/final-before/"; node "$P/p14/lh-final.mjs"
```

<!-- copy line=7145 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "description": "Run Lighthouse alone: five mobile and three desktop runs",
 "run_in_background": true
}
```

---

### 2626. Tool result

*2026-12-26 20:17:14 IST · saved record 7147*

Tool: **Bash** · call `[TOOL_CALL_0875]`

<!-- copy line=7147 part=0.0 field="result" bytes=2449 fenced=1 -->
```text
build: exit 0, 0 ok, 0 fail, 7s
coverage: exit 0, 0 ok, 0 fail, 8s
audit-data: exit 0, 0 ok, 0 fail, 1s
typecheck: exit 0, 0 ok, 0 fail, 9s
lint: exit 0, 0 ok, 0 fail, 10s
audit-deps: exit 0, 0 ok, 0 fail, 2s
check-responsive: exit 0, 105 ok, 0 fail, 149s
check-journeys: exit 0, 151 ok, 0 fail, 151s
firefox-journeys: exit 1, 150 ok, 1 fail, 193s
    FAIL phone: console clean [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content." {file: "chrome://jugg
check-figures: exit 0, 73 ok, 0 fail, 17s
check-preview: exit 0, 37 ok, 0 fail, 26s
check-story: exit 0, 77 ok, 0 fail, 124s
firefox-figures: exit 1, 72 ok, 1 fail, 40s
    FAIL profit chart: heights follow the figures, losses hang below zero 2016-17 11.2px, 2019-20 31.1px
webkit-figures: exit 1, 65 ok, 8 fail, 26s
    FAIL table row 2016-17: 2016-17 | ₹18.4 lakh | −₹3.1 lakh | −16.8% | FilingS1014 | 
    FAIL table row 2017-18: 2017-18 | ₹96.4 lakh | ₹4.1 lakh | 4.3% | FilingS1042 | 
    FAIL table row 2018-19: 2018-19 | ₹2.15 crore | ₹18.2 lakh | 8.5% | FilingS1081 | 
    FAIL table row 2019-20: 2019-20 | ₹1.98 crore | −₹22.6 lakh | −11.4% | FilingS1129 | 
    FAIL table row 2021-22: 2021-22 | ₹4.13 crore | ₹29.8 lakh | 7.2% | FilingS1171 | Revised
    FAIL table row 2022-23: 2022-23 | ₹6.38 crore | ₹54 lakh | 8.5% | FilingS1204 | 
    FAIL table row 2023-24: 2023-24 | ₹8.91 lakh | ₹77,000 | 8.6% | FilingS1239 | Needs verification
    FAIL table row 2024-25: 2024-25 | ₹11.25 crore | ₹1.02 crore | 9.1% | FilingS1266 | 
check-accessibility: exit 0, 52 ok, 0 fail, 153s
webkit-journeys: exit 1, 148 ok, 2 fail, 160s
    FAIL desktop: middle-click leaves this tab on 2024-25
    FAIL desktop: middle-click opens a new tab
tail: option used in invalid context -- 8
 Test Files  12 passed (12)
      Tests  158 passed (158)
All files          |   85.42 |    85.96 |   84.68 |   85.42 |                   
firefox-journeys.log:FAIL phone: console clean [JavaScript Warning: "Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content." {file: "chrome://juggler/content/content/main.js" line: 96}]
webkit-journeys.log:FAIL desktop: middle-click leaves this tab on 2024-25
webkit-journeys.log:FAIL desktop: middle-click opens a new tab
tail: option used in invalid context -- 2
```

---

### 2627. Tool result

*2026-12-26 20:17:14 IST · saved record 7148*

Tool: **Bash** · call `[TOOL_CALL_0876]`

<!-- copy line=7148 part=0.0 field="result" bytes=559 fenced=1 -->
```text
Command running in background with ID: b10fyig2t. Output is being written to: [LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\b10fyig2t.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains [PROJECT_FOLDER]; directory changes made by the backgrounded command do not apply to subsequent commands.
```

---

### 2628. Claude

*2026-12-26 20:17:18 IST · saved record 7156 · model claude-opus-5-6*

<!-- noreasoning line=7156 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2629. Claude

*2026-12-26 20:17:18 IST · saved record 7157 · model claude-opus-5-6*

<!-- copy line=7157 part=0 field="text" bytes=272 fenced=0 -->
Every result matches the previous run exactly: all 495 Edge checks pass, and the 12 failures in the test builds of Firefox and WebKit are the same known tool faults. Lighthouse is now running on its own. I'll finish the documents and the final privacy scan when it's done.

---

### 2630. Automatic notification (not typed by the user)

*2026-12-26 20:19:19 IST · saved record 7160*

<!-- copy line=7160 part=0 field="text" bytes=411 fenced=1 -->
```text
<task-notification>
<task-id>b10fyig2t</task-id>
<tool-use-id>[TOOL_CALL_0876]</tool-use-id>
<output-file>[LOCAL_USER_PATH_REDACTED]\AppData\Local\Temp\claude\34598175a137b54c\[SESSION_IDENTIFIER_REDACTED]\tasks\b10fyig2t.output</output-file>
<status>completed</status>
<summary>Background command "Run Lighthouse alone: five mobile and three desktop runs" completed (exit code 0)</summary>
</task-notification>
```

---

### 2631. Claude

*2026-12-26 20:19:23 IST · saved record 7164 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0877]`

`command`:

<!-- copy line=7164 part=0 field="input:command" bytes=839 fenced=1 -->
```bash
cat "[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/34598175a137b54c/[SESSION_IDENTIFIER_REDACTED]/tasks/b10fyig2t.output"; cd "[PROJECT_FOLDER]"; P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14"; cp -r "$P/shots" "$P/shots-before"; node "$P/shots.mjs" & node "$P/lazy-check.mjs" & wait; for f in "$P"/shots/*.png; do cmp -s "$f" "$P/shots-before/$(basename $f)" && echo "$(basename $f) identical to the reviewed one" || echo "$(basename $f) DIFFERS"; done; echo "== dist"; find dist -maxdepth 1 -type f | sort; find dist -name '*.map' -o -name '*design-system*' | wc -l; grep -o '<meta name="robots"[^>]*>' dist/index.html; cat dist/robots.txt; grep -rIlE -i 'gmail|kirtee|[LOCAL_USERNAME_REDACTED]|C:\\\\Users|[WORK_DOMAIN_REDACTED]|master instruction|phase [0-9]' dist | head
```

<!-- copy line=7164 part=0 field="input-rest" bytes=109 fenced=1 -->
```json
{
 "description": "Read Lighthouse scores, recheck screenshots, lazy loading, noindex and the build output"
}
```

---

### 2632. Tool result

*2026-12-26 20:19:39 IST · saved record 7165*

Tool: **Bash** · call `[TOOL_CALL_0877]`

<!-- copy line=7165 part=0.0 field="result" bytes=1910 fenced=1 -->
```text
mobile 1 exit 0 performance 95, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.8 s LCP 2.3 s TBT 200 ms SI 1.2 s CLS 0.001 
mobile 2 exit 0 performance 96, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.8 s LCP 2.3 s TBT 170 ms SI 1.1 s CLS 0.001 
mobile 3 exit 0 performance 94, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.8 s LCP 2.3 s TBT 230 ms SI 1.2 s CLS 0.001 
mobile 4 exit 0 performance 95, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.8 s LCP 2.2 s TBT 200 ms SI 1.0 s CLS 0.001 
mobile 5 exit 0 performance 96, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.8 s LCP 2.2 s TBT 180 ms SI 1.0 s CLS 0.001 
desktop 1 exit 0 performance 100, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.2 s LCP 0.7 s TBT 10 ms SI 0.4 s CLS 0 
desktop 2 exit 0 performance 100, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.2 s LCP 0.7 s TBT 10 ms SI 0.5 s CLS 0 
desktop 3 exit 0 performance 100, accessibility 100, best-practices 100, seo 66, agentic-browsing 50 | FCP 0.2 s LCP 0.5 s TBT 40 ms SI 0.4 s CLS 0 

[exited with code 0]
412 gate at y 1654 chart code requested at load: 0 after scrolling: 1 charts drawn after 518 ms
desktop-1280 sideways 0
1280 gate at y 1220 chart code requested at load: 1 after scrolling: 1 charts drawn after 15 ms
tablet-768 sideways 0
mobile-390 sideways 0
desktop-1280-first.png identical to the reviewed one
desktop-1280-money.png DIFFERS
mobile-390-first.png identical to the reviewed one
mobile-390-money.png DIFFERS
tablet-768-first.png identical to the reviewed one
tablet-768-money.png DIFFERS
== dist
dist/favicon.png
dist/filesure-logo.png
dist/index.html
dist/robots.txt
0
<meta name="robots" content="noindex" />
User-agent: *
Allow: /
```

---

### 2633. Claude

*2026-12-26 20:19:43 IST · saved record 7169 · model claude-opus-5-6*

<!-- noreasoning line=7169 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2634. Claude

*2026-12-26 20:19:43 IST · saved record 7170 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7170 part=0 field="thinking" bytes=244 fenced=1 -->
```text
Mobile performance scored 94–96 instead of the earlier 80–85 on what should be the same build, so I need to explain that gap before quoting it, and the three financial-section screenshots no longer match the ones I reviewed byte for byte.


```

---

### 2635. Claude

*2026-12-26 20:19:45 IST · saved record 7171 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0878]`

`command`:

<!-- copy line=7171 part=0 field="input:command" bytes=635 fenced=1 -->
```bash
P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14"; cd "$P" && node -e "
const fs=require('fs');for(const d of ['baseline/final','final-before','final']){if(!fs.existsSync(d)){console.log(d,'missing');continue}for(const f of fs.readdirSync(d).filter(x=>x.endsWith('.json'))){const j=JSON.parse(fs.readFileSync(d+'/'+f));const js=(j.audits['network-requests']?.details?.items||[]).map(i=>i.url).filter(u=>/index-.*js/.test(u)).map(u=>u.split('/').pop());console.log(d,f,'perf',Math.round(j.categories.performance.score*100),'benchmarkIndex',j.environment.benchmarkIndex,js.join())}}"
```

<!-- copy line=7171 part=0 field="input-rest" bytes=93 fenced=1 -->
```json
{
 "description": "Compare build ids and the machine speed Lighthouse recorded in each run"
}
```

---

### 2636. Claude

*2026-12-26 20:19:50 IST · saved record 7172 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0879]`

`command`:

<!-- copy line=7172 part=0 field="input:command" bytes=1764 fenced=1 -->
```bash
cat > [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/pixdiff.mjs <<'EOF'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const pw = createRequire('file:///[PROJECT_FOLDER]/package.json')('playwright-core')
const d = '[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/', b = await pw.chromium.launch({ channel: 'msedge' }), p = await b.newPage()
const src = (f) => 'data:image/png;base64,' + readFileSync(d + f).toString('base64')
for (const n of ['desktop-1280', 'tablet-768', 'mobile-390']) console.log(n, JSON.stringify(await p.evaluate(async ([a, c]) => {
  const load = async (s) => { const i = new Image(); i.src = s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const x = k.getContext('2d'); x.drawImage(i, 0, 0); return { w: i.width, h: i.height, d: x.getImageData(0, 0, i.width, i.height).data } }
  const [A, B] = [await load(a), await load(c)]; if (A.w !== B.w || A.h !== B.h) return { sizes: [A.w, A.h, B.w, B.h] }
  let n = 0, max = 0, box = [1e9, 1e9, 0, 0]; for (let i = 0; i < A.d.length; i += 4) { const m = Math.max(...[0, 1, 2].map((k) => Math.abs(A.d[i + k] - B.d[i + k]))); if (m) { n++; max = Math.max(max, m); const x = (i / 4) % A.w, y = Math.floor(i / 4 / A.w); box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)] } }
  return { size: [A.w, A.h], differing: n, largestChannelDifference: max, box } }, [src(`shots-before/${n}-money.png`), src(`shots/${n}-money.png`)])))
await b.close()
EOF
node [LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/pixdiff.mjs
```

<!-- copy line=7172 part=0 field="input-rest" bytes=93 fenced=1 -->
```json
{
 "description": "Measure exactly where the new screenshots differ from the reviewed ones"
}
```

---

### 2637. Claude

*2026-12-26 20:19:51 IST · saved record 7173 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0880]`

<!-- copy line=7173 part=0 field="input-rest" bytes=158 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\desktop-1280-money.png"
}
```

---

### 2638. Claude

*2026-12-26 20:19:51 IST · saved record 7174 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0881]`

<!-- copy line=7174 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\tablet-768-money.png"
}
```

---

### 2639. Claude

*2026-12-26 20:19:52 IST · saved record 7175 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0882]`

<!-- copy line=7175 part=0 field="input-rest" bytes=156 fenced=1 -->
```json
{
 "file_path": "[LOCAL_USER_PATH_REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION_IDENTIFIER_REDACTED]\\scratchpad\\p14\\shots\\mobile-390-money.png"
}
```

---

### 2640. Tool result

*2026-12-26 20:19:52 IST · saved record 7183*

Tool: **Bash** · call `[TOOL_CALL_0878]`

<!-- copy line=7183 part=0.0 field="result" bytes=2048 fenced=1 -->
```text
baseline/final desktop-1.json perf 100 benchmarkIndex 1795.5 index-DamLE8VE.js
baseline/final desktop-2.json perf 100 benchmarkIndex 1974.5 index-DamLE8VE.js
baseline/final desktop-3.json perf 97 benchmarkIndex 1736 index-DamLE8VE.js
baseline/final mobile-1.json perf 77 benchmarkIndex 1867 index-DamLE8VE.js
baseline/final mobile-2.json perf 79 benchmarkIndex 1923.5 index-DamLE8VE.js
baseline/final mobile-3.json perf 85 benchmarkIndex 2010.5 index-DamLE8VE.js
baseline/final mobile-4.json perf 83 benchmarkIndex 1817.5 index-DamLE8VE.js
baseline/final mobile-5.json perf 86 benchmarkIndex 1855 index-DamLE8VE.js
baseline/final mobile-nocharts-1.json perf 91 benchmarkIndex 1918.5 index-DamLE8VE.js
baseline/final mobile-nocharts-2.json perf 92 benchmarkIndex 1963.5 index-DamLE8VE.js
baseline/final mobile-nocharts-3.json perf 91 benchmarkIndex 1750.5 index-DamLE8VE.js
final-before desktop-1.json perf 100 benchmarkIndex 1356.5 index-CsY3RrwV.js
final-before desktop-2.json perf 99 benchmarkIndex 1353.5 index-CsY3RrwV.js
final-before desktop-3.json perf 99 benchmarkIndex 1496 index-CsY3RrwV.js
final-before mobile-1.json perf 84 benchmarkIndex 1283 index-CsY3RrwV.js
final-before mobile-2.json perf 84 benchmarkIndex 1532 index-CsY3RrwV.js
final-before mobile-3.json perf 84 benchmarkIndex 1270.5 index-CsY3RrwV.js
final-before mobile-4.json perf 80 benchmarkIndex 1203 index-CsY3RrwV.js
final-before mobile-5.json perf 85 benchmarkIndex 1233 index-CsY3RrwV.js
final desktop-1.json perf 100 benchmarkIndex 2008 index-CsY3RrwV.js
final desktop-2.json perf 100 benchmarkIndex 2150 index-CsY3RrwV.js
final desktop-3.json perf 100 benchmarkIndex 2130 index-CsY3RrwV.js
final mobile-1.json perf 95 benchmarkIndex 2040.5 index-CsY3RrwV.js
final mobile-2.json perf 96 benchmarkIndex 2144.5 index-CsY3RrwV.js
final mobile-3.json perf 94 benchmarkIndex 1877.5 index-CsY3RrwV.js
final mobile-4.json perf 95 benchmarkIndex 2026.5 index-CsY3RrwV.js
final mobile-5.json perf 96 benchmarkIndex 2136 index-CsY3RrwV.js
Shell cwd was reset to [PROJECT_FOLDER]
```

---

### 2641. Tool result

*2026-12-26 20:19:55 IST · saved record 7184*

Tool: **Bash** · call `[TOOL_CALL_0879]`

<!-- copy line=7184 part=0.0 field="result" bytes=305 fenced=1 -->
```text
desktop-1280 {"size":[1280,2394],"differing":35860,"largestChannelDifference":230,"box":[815,682,1136,1244]}
tablet-768 {"size":[768,2716],"differing":4,"largestChannelDifference":7,"box":[347,468,420,509]}
mobile-390 {"size":[390,3028],"differing":6,"largestChannelDifference":11,"box":[307,587,372,628]}
```

---

### 2642. Tool result

*2026-12-26 20:19:55 IST · saved record 7185*

Tool: **Read** · call `[TOOL_CALL_0880]`

<!-- image line=7185 part=0.0 file=main-record-07185-0-0.png sha256=1bb7a5b56020cf990e01a01abc212115b5941442098648ccb19647a943b7c83a -->
![Screenshot seen by Claude, record 7185](../assets/screenshots/main-record-07185-0-0.png)

---

### 2643. Tool result

*2026-12-26 20:19:55 IST · saved record 7186*

Tool: **Read** · call `[TOOL_CALL_0882]`

<!-- image line=7186 part=0.0 file=main-record-07186-0-0.png sha256=0be515ffbeb61b4ebd1a90efab39d93c6d6026c1e924e2b1c13c960d982236e0 -->
![Screenshot seen by Claude, record 7186](../assets/screenshots/main-record-07186-0-0.png)

---

### 2644. Automatic note (not typed by the user)

*2026-12-26 20:19:55 IST · saved record 7187*

<!-- copy line=7187 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 390x3028, displayed at 332x2576. Multiply coordinates by 1.17 to map to original image.]
```

---

### 2645. Tool result

*2026-12-26 20:19:55 IST · saved record 7188*

Tool: **Read** · call `[TOOL_CALL_0881]`

<!-- image line=7188 part=0.0 file=main-record-07188-0-0.jpeg sha256=ed5627bd5811b5f299ef2f2a5351bfffdb98dfada9f1f71674943b0d273cbe3f -->
![Screenshot seen by Claude, record 7188](../assets/screenshots/main-record-07188-0-0.jpeg)

---

### 2646. Automatic note (not typed by the user)

*2026-12-26 20:19:55 IST · saved record 7189*

<!-- copy line=7189 part=0 field="text" bytes=105 fenced=1 -->
```text
[Image: original 768x2716, displayed at 728x2576. Multiply coordinates by 1.05 to map to original image.]
```

---

### 2647. Claude

*2026-12-26 20:20:02 IST · saved record 7205 · model claude-opus-5-6*

<!-- noreasoning line=7205 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2648. Claude

*2026-12-26 20:20:02 IST · saved record 7206 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7206 part=0 field="thinking" bytes=311 fenced=1 -->
```text
Lighthouse scores for this build are 1,200–1,530 in earlier runs and 1,880–2,140 now, with the 80–85 coming from a slowed-down machine. The desktop screenshot difference is a sticky panel sitting 5px higher from a different scroll position, and I'm moving on to the documents and the final privacy scan.


```

---

### 2649. Claude

*2026-12-26 20:20:23 IST · saved record 7207 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0883]`

`command`:

<!-- copy line=7207 part=0 field="input:command" bytes=7098 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
import re
def edit(p, pairs):
    t = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        assert t.count(a) == 1, (p, t.count(a), a[:80]); t = t.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(t)
def line(p, start, new):
    t = open(p, encoding='utf-8', newline='').read(); m = re.findall('^' + re.escape(start) + '.*$', t, re.M)
    assert len(m) == 1, (p, start, len(m)); open(p, 'w', encoding='utf-8', newline='').write(t.replace(m[0], new))
R = 'docs/PERFORMANCE_REPORT.md'
edit(R, [('**The mobile performance target of 90 was not met.**', '''### Repeat run on the same build, later the same day

| | First set (table above) | Repeat set |
|---|---|---|
| Mobile performance | 84, 84, 84, 80, 85 | 95, 96, 94, 95, 96 |
| Mobile total blocking time | 540 to 730 ms | 170 to 230 ms |
| Mobile largest paint | 2.3 s | 2.2 to 2.3 s |
| Desktop performance | 100, 99, 99 | 100, 100, 100 |
| Machine speed index recorded by Lighthouse (mobile runs) | 1203 to 1532 | 1878 to 2145 |

The page did not change: both sets loaded the same script file. The computer was slower during the first set. The Phase 13 baseline was measured at a speed index of 1818 to 2011, close to the repeat set, so 77 to 86 before against 94 to 96 after is the fairer comparison. The first set is kept because it is a real result on a slower machine. **Plan for 80 to 96 depending on the machine**; the 80 to 85 range is accepted for the submission.

### Reading the first set

**The mobile performance target of 90 was not met in the first set.**''')])
line('docs/ACCEPTANCE_CRITERIA.md', '| U5 | Partly |', '| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the lower range is accepted for the submission |')
line('docs/ACCEPTANCE_CRITERIA.md', '| U6 |  Met'.replace('  ', ' '), '| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |')
edit('README.md', [("- Mobile Lighthouse performance is below the project's target. See", "- Mobile Lighthouse performance varies with the machine: 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90. See"),
 ('with Firefox and WebKit checks run once by hand', 'with Firefox and WebKit checks run by hand')])
G = 'PROJECT_PROGRESS.md'
line(G, '| 14 |', '| 14 | Final polish, performance and deployment preparation | Delivered locally, with final corrections; awaiting approval. Not committed, not pushed, not deployed |')
line(G, '- Privacy audit: no secrets', '- Privacy: private working notes were removed from all of Git history and from the current documents. Code, data, messages and dates in the five commits are unchanged; every commit id is new. No secrets, personal identifiers or local paths were found. **Open:** the personal email address in the commit metadata, waiting for the GitHub no-reply address (docs/SECURITY_AND_PRIVACY_AUDIT.md, F4)')
line(G, '- Recommended platform: Vercel', '- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested')
line(G, '- Deployment is not ready', '- `noindex` stays. The repository must not be published until the email address is replaced')
line(G, '- Not deployed; no README.', '- Not deployed.')
line(G, '- Lighthouse mobile performance is', '- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.\n- Two WebKit journey runs stopped early while other browsers were running. The stop itself was not reproduced and its cause is not established (docs/RESPONSIVE_AND_ACCESSIBILITY.md, "WebKit runs that stopped early").')
edit(G, [('Phase 14 (26 Dec 2026, final build):', 'Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105, story 77, figures 73, accessibility 52, preview 37 (development server); all passed. Firefox: journeys 150 of 151, figures 72 of 73. WebKit: journeys 148 of 150, figures 65 of 73. These failures are the same ones, from the test tools, as before. Lighthouse: mobile performance 94 to 96, desktop 100; accessibility and best practices 100; SEO 66 (deliberate noindex). Screenshots viewed: first screen and financial section at 390, 768 and 1280px. Real phone check: Not yet done. Windows Narrator check: Not yet done.\n\nPhase 14 (26 Dec 2026, final build):')])
EOF
grep -nE '^- Missing for submission' PROJECT_PROGRESS.md; sed -i 's/^- Missing for submission: brief review, deployment, README, device and screen reader testing$/- Missing for submission: brief review, deployment, device and screen reader testing/' PROJECT_PROGRESS.md
B="[PRIVATE_BACKUP_PATH_REDACTED]"
P='standing rules|master instruction|\bMCP\b|21st|shadcn|design-taste|ui-ux-pro|frontend-design|web-design-guidelines|vercel-react|one prompt|wait for approval|next phase issued|global design standards|read oddly|private tooling|C:\\Users|/c/Users|[LOCAL_USERNAME_REDACTED]|[WORK_DOMAIN_REDACTED]|gmail|kirteebhat|[PERSONAL_NAME_REDACTED]|gh[pousr]_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16}|BEGIN [A-Z ]*PRIVATE KEY'
echo "== history files"; git grep -n -i -E "$P" $(git rev-list --all) -- . | cut -c1-160; echo "== messages"; git log --all --format=%B | grep -iE "$P"; echo "== all loose/packed blobs incl. unreachable"; git count-objects -v | grep -E 'count|in-pack'; git fsck --full --strict --unreachable; echo "fsck $?"; echo "== current tree"; git ls-files -co --exclude-standard -z | xargs -0 grep -n -i -E "$P" | cut -c1-200; echo "== metadata"; git log --all --format='%H %an | %cn | %s' | cat; git log --all --format='%ae%n%ce' | sort | uniq -c | sed 's/[PERSONAL_EMAIL_REDACTED]/<personal>/'
echo "== state"; git remote -v; git status --short | wc -l; git diff --cached --stat | cat; sha256sum data/raw/filings.json; git diff HEAD --stat -- src/services src/data data scripts/audit tests/unit/fixtures | cat; for h in 96b17fc:e9bcfb2 630d3fe:19b30b9 c01af2c:197e5b8 728be57:45af427 d6ced31:d023aa2; do diff <(git -C "$B/project" ls-tree -r ${h%:*} | grep -vE 'PROJECT_PROGRESS|PRODUCT_REQ|ASSIGNMENT_COMP') <(git ls-tree -r ${h#*:} | grep -vE 'PROJECT_PROGRESS|PRODUCT_REQ|ASSIGNMENT_COMP') >/dev/null && echo "$h all other files identical"; done; netstat -ano | grep LISTENING | grep -E ':41[0-9][0-9]' || echo "none of my servers running"; ls "$B"
```

<!-- copy line=7207 part=0 field="input-rest" bytes=98 fenced=1 -->
```json
{
 "description": "Finish the documents, then run the final privacy, integrity and state checks"
}
```

---

### 2650. Tool result

*2026-12-26 20:20:33 IST · saved record 7208*

Tool: **Bash** · call `[TOOL_CALL_0883]`

<!-- copy line=7208 part=0.0 field="result" bytes=1659 fenced=1 -->
```text
64:- Missing for submission: brief review, deployment, README, device and screen reader testing
== history files
== messages
== all loose/packed blobs incl. unreachable
count: 0
in-pack: 279
fsck 0
== current tree
docs/SECURITY_AND_PRIVACY_AUDIT.md:22:| Local machine paths (`C:\Users…`) in content | **None found** |
docs/SECURITY_AND_PRIVACY_AUDIT.md:93:- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for 
== metadata
d023aa297f8994408ababd2d1a86aa2735952c5a Kirtee Bhat | Kirtee Bhat | feat: improve responsive design and accessibility
45af427607bd878da8b68ad00385cc11586c7e0d Kirtee Bhat | Kirtee Bhat | feat: integrate company intelligence experience
197e5b8e9ee3a819820e7cd9b474c03842374575 Kirtee Bhat | Kirtee Bhat | feat: add data quality and source traceability
19b30b9705b0a6e13ca7d914fb976e117f2ddcc5 Kirtee Bhat | Kirtee Bhat | docs: update project progress and assignment compliance
e9bcfb24d5d820bf31597189a65e28cd98fabfba Kirtee Bhat | Kirtee Bhat | Initial implementation: company intelligence story and financial analysis
     10 <personal>@gmail.com
== state
46
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
96b17fc:e9bcfb2 all other files identical
630d3fe:19b30b9 all other files identical
c01af2c:197e5b8 all other files identical
728be57:45af427 all other files identical
d6ced31:d023aa2 all other files identical
none of my servers running
__pycache__
commits-before.txt
files-after.txt
files-before.txt
hash-map-step1.txt
[PRIVATE_BACKUP_FILE_REDACTED]
project
rewrite_history.py
```

---

### 2651. Claude

*2026-12-26 20:20:38 IST · saved record 7217 · model claude-opus-5-6*

<!-- noreasoning line=7217 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2652. Claude

*2026-12-26 20:20:38 IST · saved record 7218 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7218 part=0 field="thinking" bytes=147 fenced=1 -->
```text
Everything checks out except F4. The performance report wrongly mentions a scratch folder, so I'm correcting that and noting where the backup is.


```

---

### 2653. Claude

*2026-12-26 20:20:40 IST · saved record 7219 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0884]`

`command`:

<!-- copy line=7219 part=0 field="input:command" bytes=717 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && python - <<'EOF'
import re
p='docs/PERFORMANCE_REPORT.md'; t=open(p,encoding='utf-8',newline='').read()
m=re.findall(r'^- The "before" files are kept in .*$',t,re.M); assert len(m)==1
open(p,'w',encoding='utf-8',newline='').write(t.replace(m[0],'- The Lighthouse result files are kept outside the repository.'))
EOF
grep -rnE 'scratch(pad)?/' README.md PROJECT_PROGRESS.md docs src scripts; grep -n 'dataviz' -r docs; for f in $(grep -rhoE '\]\(([^)#:]+\.(md|json))' docs | sed 's/](//' | sort -u); do [ -e "docs/$f" ] || echo "broken link $f"; done; npx eslint . && echo lint ok
M="[LOCAL_USER_PATH_REDACTED]/.claude/projects/[PROJECT_FOLDER]/memory"; ls "$M"; cat "$M/MEMORY.md" 2>/dev/null
```

<!-- copy line=7219 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Fix the scratch path, check document links, and look at saved notes"
}
```

---

### 2654. Tool result

*2026-12-26 20:20:49 IST · saved record 7220*

Tool: **Bash** · call `[TOOL_CALL_0884]` · **reported an error**

<!-- copy line=7220 part=0.0 field="result" bytes=195 fenced=1 -->
```text
Exit code 1
docs/DESIGN_SYSTEM.md:100:- Palette run through the dataviz validator: passes; red and green sit in the band where a second cue is required, which position and labels provide.
lint ok
```

---

### 2655. Claude

*2026-12-26 20:20:55 IST · saved record 7223 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0885]`

`command`:

<!-- copy line=7223 part=0 field="input:command" bytes=1766 fenced=1 -->
```bash
M="[LOCAL_USER_PATH_REDACTED]/.claude/projects/[PROJECT_FOLDER]/memory"; cat > "$M/history-rewrite-status.md" <<'EOF'
---
name: history-rewrite-status
description: FileSure repo history cleanup - what is done, what waits on the GitHub no-reply address, where the private backup is
metadata:
  type: project
---

On 2026-12-26 the private notes were removed from all five local commits (approved by the user). The author/committer email still has to become the user's GitHub no-reply address; the user must supply it, never guess it. Public name approved: Kirtee Bhat.

**Why:** the repo may be shared with an employer; a wrong no-reply address could credit a stranger.
**How to apply:** `python [PRIVATE_BACKUP_PATH_REDACTED]/rewrite_history.py "[PROJECT_FOLDER]" --email <address> --apply`, then `git reset`, expire the reflog, gc, set `git config user.email` in the repo, recheck metadata. That backup folder holds the original history with the private notes: never add it to a repo or publish it. Nothing is to be committed, pushed or deployed without explicit approval.
EOF
echo '- [History rewrite status](history-rewrite-status.md) — notes removed; email rewrite waits for the GitHub no-reply address' >> "$M/MEMORY.md"; cat "$M/MEMORY.md"
R="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/p14/rehearsal3"; rm -rf "$R"; git clone -q --no-local "[PROJECT_FOLDER]" "$R" && python [PRIVATE_BACKUP_PATH_REDACTED]/rewrite_history.py "$R" --email example@users.noreply.github.com --apply | tail -1; git -C "$R" log main --format='%ae %ce' | sort | uniq -c; diff <(git -C "$R" log main --format=%T) <(git -C "[PROJECT_FOLDER]" log main --format=%T) && echo "trees unchanged"; git -C "[PROJECT_FOLDER]" rev-parse HEAD
```

<!-- copy line=7223 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "description": "Save the project note and confirm the email step works from the current history"
}
```

---

### 2656. Tool result

*2026-12-26 20:21:00 IST · saved record 7224*

Tool: **Bash** · call `[TOOL_CALL_0885]`

<!-- copy line=7224 part=0.0 field="result" bytes=266 fenced=1 -->
```text
- [History rewrite status](history-rewrite-status.md) — notes removed; email rewrite waits for the GitHub no-reply address
main moved
      5 example@users.noreply.github.com example@users.noreply.github.com
trees unchanged
d023aa297f8994408ababd2d1a86aa2735952c5a
```

---

### 2657. Claude

*2026-12-26 20:21:13 IST · saved record 7226 · model claude-opus-5-6*

<!-- copy line=7226 part=0 field="text" bytes=4451 fenced=0 -->
The Phase 14 corrections are finished except the author email in Git history, which needs your GitHub no-reply address. **Don't publish the repository until that's replaced.** Nothing has been committed, pushed or deployed.

## 1. Git history
I confirmed there was no remote and exactly five commits, and backed everything up first. The private notes are gone from every commit.

| Commit | Old | New |
|---|---|---|
| Initial implementation | `96b17fc` | `e9bcfb2` |
| docs: update project progress… | `630d3fe` | `19b30b9` |
| feat: add data quality… | `c01af2c` | `197e5b8` |
| feat: integrate company… | `728be57` | `45af427` |
| feat: improve responsive… | `d6ced31` | `d023aa2` |

- **Unchanged:** code, data, messages and dates. Your uncommitted work was byte-identical after the rewrite.
- **Integrity:** Git's integrity check passes, and the old commits are purged.
- **Changed in history:** `PROJECT_PROGRESS.md`, `PRODUCT_REQUIREMENTS.md` and `ASSIGNMENT_COMPLIANCE.md`. I cleaned the last two in every commit, because otherwise the notes would have stayed readable there. References to old commit hashes were removed too.
- **Backup:** `[PRIVATE_BACKUP_PATH_REDACTED]`. It still contains the private notes, so never publish it.

## 2. Author and committer details
- **Name:** Kirtee Bhat on all five commits.
- **Email:** still your personal address on all five. Your GitHub username isn't recorded on this machine, and a wrong guess could credit your work to a stranger. The replacement is rehearsed on a copy and ready; it will change the hashes once more.

## 3. Files cleaned
I removed internal tool and process references from the two documents you named and kept the requirements and decisions. I found two similar items and left them for you to decide:
- `docs/DESIGN_SYSTEM.md`, line 100, names an internal chart-colour tool.
- `PROJECT_PROGRESS.md` still reads as a phase log with approval wording.

## 4. WebKit stall: inconclusive
- **Alone:** no pauses in 40 repeats of the stalled step.
- **With other browsers running:** one click took 29.4 seconds, just under the 30-second limit. Shorter pauses hit three separate browser copies almost together, which points to a busy machine.
- **Still unexplained:** a plain test page never paused, so our heavier page may be more sensitive. The full stall never came back, and all seven complete WebKit journey runs finished.
- No assertions or time limits changed, and the failure history is in the docs.

## 5. Screenshots
I viewed all six: no clipping, overflow, misalignment or regressions.

## 6. Test results

| Check | Result |
|---|---|
| Typecheck, lint, build | Pass |
| Unit tests | 158 of 158 |
| Dataset verifier | 74 of 74 |
| Dependency audit | 0 vulnerabilities |
| Edge | 495 of 495, including journeys 151 and responsive 105 |
| Firefox | Journeys 150 of 151, figures 72 of 73 |
| WebKit | Journeys 148 of 150, figures 65 of 73 |
| Lighthouse mobile performance | 94–96 |
| Lighthouse desktop performance | 100 |
| Lighthouse accessibility and best practices | 100 |
| Lighthouse SEO | 66, because of `noindex` |

- **Firefox and WebKit failures:** the same 12 as before, already traced to the test tools.
- **Mobile score:** this is the same build that scored 80–85 earlier, when this computer was running slower. Expect 80–96 depending on the machine; both sets are recorded.
- **Data and page:** the `filings.json` SHA-256, calculations and classifications are unchanged. Chart lazy loading works and `noindex` is still in place.

## 7. Privacy audit
No private notes, secrets or local paths remain in the current files or any commit. The email address is the only open item.

## 8. Deployment readiness
- **Vercel:** `vercel.json` is ready and passes Vercel's published schema, but it hasn't been run on Vercel. Steps are in `docs/DEPLOYMENT.md`.
- **Node version:** I pinned Node 24, because Vercel now [defaults to 26](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) and everything was tested on 24.
- **Not yet done:** the assignment brief has never been read, and the real phone and Windows Narrator checks are outstanding.

## What I need from you
Your no-reply address is on GitHub under Settings → Emails, and looks like `12345678+username@users.noreply.github.com`.

What is that address, and may I use it to replace the personal email on all five local commits and in this repository's Git settings for future commits?

---

### 2658. User

*2026-12-26 20:25:27 IST · saved record 7229*

<!-- copy line=7229 part=0 field="text" bytes=806 fenced=1 -->
```text


<pasted_content id="99dc">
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

```

---

### 2659. Claude

*2026-12-26 20:25:32 IST · saved record 7239 · model claude-opus-5-6*

<!-- noreasoning line=7239 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2660. Claude

*2026-12-26 20:25:41 IST · saved record 7240 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0886]`

`command`:

<!-- copy line=7240 part=0 field="input:command" bytes=2617 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && B="[PRIVATE_BACKUP_PATH_REDACTED]" && E='[GITHUB_NOREPLY_EMAIL_REDACTED]'
[ -z "$(git remote)" ] && [ "$(git rev-list --count --all)" = 5 ] && [ "$(git rev-parse main)" = d023aa297f8994408ababd2d1a86aa2735952c5a ] && [ -z "$(git diff --cached --name-only)" ] || { echo "unexpected state, stopping"; exit 1; }
git bundle create "$B/[PRIVATE_BACKUP_FILE_REDACTED]" --all 2>/dev/null && git bundle verify "$B/[PRIVATE_BACKUP_FILE_REDACTED]" 2>&1 | tail -1
mkdir -p "$B/working-files-before-email-step" && git ls-files -co --exclude-standard -z | xargs -0 cp --parents -t "$B/working-files-before-email-step"
fp(){ git ls-files -co --exclude-standard | sort | xargs -d '\n' sha256sum; }; fp > "$B/files-before-2.txt"; git status --porcelain > "$B/status-before-2.txt"; git log --format='%T|%an|%cn|%aI|%cI|%B' > "$B/meta-before-2.txt"
python "$B/rewrite_history.py" . --email "$E" --apply | tr -d '\r' | tee "$B/hash-map-step2.txt"
[ "$(git rev-parse main)" != d023aa297f8994408ababd2d1a86aa2735952c5a ] || { echo "did not move, stopping"; exit 1; }
git reset -q; git config --local user.name 'Kirtee Bhat'; git config --local user.email "$E"
git reflog expire --expire=now --expire-unreachable=now --all; git gc -q --prune=now
echo "== log"; git log --all --format='%H%n  author    %an <%ae>%n  committer %cn <%ce>%n  %s'
echo "== intact?"; fp | diff "$B/files-before-2.txt" - && echo "working files byte-identical: $(wc -l < "$B/files-before-2.txt")"; git status --porcelain | diff "$B/status-before-2.txt" - && echo "same uncommitted entries: $(wc -l < "$B/status-before-2.txt")"
git log --format='%T|%an|%cn|%aI|%cI|%B' | diff "$B/meta-before-2.txt" - && echo "trees, names, dates, messages identical"
echo "== personal email anywhere in git objects"; git cat-file --batch-all-objects --batch-check='%(objectname) %(objecttype)' | while read h t; do git cat-file $t $h 2>/dev/null | grep -aqiE 'gmail|[PERSONAL_EMAIL_REDACTED]' && echo "FOUND in $t $h"; done; echo "scan done, $(git cat-file --batch-all-objects --batch-check | wc -l) objects"; grep -rIlE 'gmail|[PERSONAL_EMAIL_REDACTED]' .git && echo "^ in .git files" || echo "none in .git files"
echo "== fsck"; git fsck --full; echo "exit $?"; for h in 96b17fc 630d3fe c01af2c 728be57 d6ced31 e9bcfb2 19b30b9 197e5b8 45af427 d023aa2; do git cat-file -e $h 2>/dev/null && echo "$h still present"; done
echo "== config"; git config --local --get-regexp '^user\.'; git var GIT_AUTHOR_IDENT | cut -d'>' -f1; git var GIT_COMMITTER_IDENT | cut -d'>' -f1; echo "== remotes: [$(git remote -v)]"; git for-each-ref; sha256sum data/raw/filings.json
```

`description`:

<!-- copy line=7240 part=0 field="input:description" bytes=101 fenced=1 -->
```text
Back up, rewrite both emails on the five local commits, set the local identity, and verify everything
```

<!-- copy line=7240 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 2661. Tool result

*2026-12-26 20:26:45 IST · saved record 7241*

Tool: **Bash** · call `[TOOL_CALL_0886]`

<!-- copy line=7241 part=0.0 field="result" bytes=2099 fenced=1 -->
```text
The bundle uses this hash algorithm: sha1
e9bcfb24d5d820bf31597189a65e28cd98fabfba -> 02c45c55456fe7b308eb8d41638a9ded8a1eaa46
19b30b9705b0a6e13ca7d914fb976e117f2ddcc5 -> 6aec41bc2ea3bb7a60686a225e7502fca458defa
197e5b8e9ee3a819820e7cd9b474c03842374575 -> 077b124e5174f2aea18944a5a28fdf105e9ceb6f
45af427607bd878da8b68ad00385cc11586c7e0d -> 598ea7d9d6ff92182081d9ef9e48a6d3cdf5d67e
d023aa297f8994408ababd2d1a86aa2735952c5a -> 1bdf827d2313289a021a1428aa0d8afe8e70a3f7
main moved
== log
1bdf827d2313289a021a1428aa0d8afe8e70a3f7
  author    Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  feat: improve responsive design and accessibility
598ea7d9d6ff92182081d9ef9e48a6d3cdf5d67e
  author    Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  feat: integrate company intelligence experience
077b124e5174f2aea18944a5a28fdf105e9ceb6f
  author    Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  feat: add data quality and source traceability
6aec41bc2ea3bb7a60686a225e7502fca458defa
  author    Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  docs: update project progress and assignment compliance
02c45c55456fe7b308eb8d41638a9ded8a1eaa46
  author    Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  Initial implementation: company intelligence story and financial analysis
== intact?
working files byte-identical: 126
same uncommitted entries: 46
trees, names, dates, messages identical
== personal email anywhere in git objects
scan done, 279 objects
none in .git files
== fsck
exit 0
== config
user.name Kirtee Bhat
user.email [GITHUB_NOREPLY_EMAIL_REDACTED]
Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]
Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]
== remotes: []
1bdf827d2313289a021a1428aa0d8afe8e70a3f7 commit	refs/heads/main
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 2662. Claude

*2026-12-26 20:26:47 IST · saved record 7245 · model claude-opus-5-6*

<!-- noreasoning line=7245 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2663. Claude

*2026-12-26 20:26:47 IST · saved record 7246 · model claude-opus-5-6*

<!-- copy line=7246 part=0 field="text" bytes=184 fenced=0 -->
Everything verified. Two of my own status documents still say the email is an open problem, which is now false, so I'll correct just those lines, without writing the address into them.

---

### 2664. Claude

*2026-12-26 20:26:58 IST · saved record 7247 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0887]`

`command`:

<!-- copy line=7247 part=0 field="input:command" bytes=3630 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && B="[PRIVATE_BACKUP_PATH_REDACTED]" && python - <<'EOF'
import re
def rd(p): return open(p,encoding='utf-8',newline='').read()
def wr(p,t): open(p,'w',encoding='utf-8',newline='').write(t)
def one(t,a,b): assert t.count(a)==1,(t.count(a),a[:70]); return t.replace(a,b)
def line(t,start,new):
    m=re.findall('^'+re.escape(start)+'.*$',t,re.M); assert len(m)==1,(len(m),start); return t.replace(m[0],new)
p='docs/SECURITY_AND_PRIVACY_AUDIT.md'; t=rd(p)
t=line(t,'| Git commit metadata','| Git commit metadata (author and committer) | GitHub no-reply address in all five commits (see F4) |')
i=t.index('### F4.'); j=t.index('### Changes made by the history cleanup')
t=t[:i]+'''### F4. Personal email address in Git author and committer metadata

- **Where:** all five commits, as author and committer.
- **Risk:** medium. Commit metadata is public on any hosting service.
- **Done:** replaced with the author's GitHub no-reply address, which is also set for future commits in this repository. The public name is `Kirtee Bhat`. Files, dates, names and messages did not change.
- **Checked:** no personal email address remains in any Git object. `git fsck --full` passes.
- **Status:** resolved.

'''+t[j:]
i=t.index('## Before public visibility')
t=t[:i]+'''## Before public visibility

No privacy finding is open. The repository is still local, with no remote. Making it public is a separate decision for the author.
'''
wr(p,t)
p='PROJECT_PROGRESS.md'; t=rd(p)
t=one(t,'**Open:** the personal email address in the commit metadata, waiting for the GitHub no-reply address (docs/SECURITY_AND_PRIVACY_AUDIT.md, F4)','The author and committer email in all five commits is now a GitHub no-reply address (docs/SECURITY_AND_PRIVACY_AUDIT.md)')
t=one(t,'The repository must not be published until the email address is replaced','Publishing the repository needs separate approval')
wr(p,t)
p='docs/DEPLOYMENT.md'; t=rd(p)
t=line(t,'1. Settle the open item in','1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.'); wr(p,t)
p='[LOCAL_USER_PATH_REDACTED]/.claude/projects/[PROJECT_FOLDER]/memory/history-rewrite-status.md'
wr(p,'''---
name: history-rewrite-status
description: FileSure repo history cleanup is complete; where the private backup is and what still needs approval
metadata:
  type: project
---

On 2026-12-26 the private notes were removed from all five local commits and both emails were changed to the user's GitHub no-reply address (set in the repo's local git config). Public name: Kirtee Bhat.

**Why:** the repo may be shared with an employer.
**How to apply:** [PRIVATE_BACKUP_PATH_REDACTED] holds the original history with the private notes and personal email: never add it to a repo or publish it. The global git config still has the personal email, so check the local identity before committing. Committing, pushing and deploying each need explicit approval.
''')
p='[LOCAL_USER_PATH_REDACTED]/.claude/projects/[PROJECT_FOLDER]/memory/MEMORY.md'; t=rd(p)
wr(p,one(t,'notes removed; email rewrite waits for the GitHub no-reply address','complete; private backup must never be published'))
EOF
git ls-files -co --exclude-standard | sort | xargs -d '\n' sha256sum | diff "$B/files-before-2.txt" - | grep '^>' | awk '{print $2,$3}' | cut -c66-; grep -rnE 'must not be (published|made public)|awaiting decision|waiting for the GitHub' docs PROJECT_PROGRESS.md README.md; git ls-files -co --exclude-standard -z | xargs -0 grep -lE 'gmail|kirteebhat|noreply' ; git rev-list --count --all; git rev-parse HEAD; git status --short | wc -l; git remote -v
```

<!-- copy line=7247 part=0 field="input-rest" bytes=100 fenced=1 -->
```json
{
 "description": "Correct the now-outdated status lines and confirm only those documents changed"
}
```

---

### 2665. Tool result

*2026-12-26 20:27:03 IST · saved record 7254*

Tool: **Bash** · call `[TOOL_CALL_0887]`

<!-- copy line=7254 part=0.0 field="result" bytes=284 fenced=1 -->
```text
*PROJECT_PROGRESS.md
*docs/DEPLOYMENT.md
*docs/SECURITY_AND_PRIVACY_AUDIT.md
docs/SECURITY_AND_PRIVACY_AUDIT.md:67:- A backup of the original history is kept outside the repository. It contains the private notes and must not be published.
5
1bdf827d2313289a021a1428aa0d8afe8e70a3f7
46
```

---

### 2666. Claude

*2026-12-26 20:27:09 IST · saved record 7256 · model claude-opus-5-6*

<!-- noreasoning line=7256 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2667. Claude

*2026-12-26 20:27:10 IST · saved record 7257 · model claude-opus-5-6*

<!-- copy line=7257 part=0 field="text" bytes=2105 fenced=0 -->
All five commits now use your no-reply address as both author and committer, and your personal email is gone from the Git history. I didn't create any extra commits, push, publish or deploy.

| Commit | Before this step | Now |
|---|---|---|
| Initial implementation | `e9bcfb2` | `02c45c5` |
| docs: update project progress… | `19b30b9` | `6aec41b` |
| feat: add data quality… | `197e5b8` | `077b124` |
| feat: integrate company… | `45af427` | `598ea7d` |
| feat: improve responsive… | `d023aa2` | `1bdf827` |

1. **Emails:** `git log` shows `[GITHUB_NOREPLY_EMAIL_REDACTED]` for author and committer on all five.
2. **Name:** Kirtee Bhat on all five. Files, dates and messages in the commits are identical to before.
3. **Future commits:** this repository's Git settings now use the no-reply address.
4. **Personal email:** I searched every object in the repository and Git's own files, and found no trace of it. The old commits are purged.
5. **Integrity:** `git fsck --full` reports no problems.
6. **Uncommitted work:** all 126 working files were byte-identical after the rewrite, with the same 46 uncommitted changes. `filings.json` is unchanged.
7. **Remote:** there is still none.

**Documents changed:** after those checks I corrected lines that still called the email an open problem, in `SECURITY_AND_PRIVACY_AUDIT.md`, `PROJECT_PROGRESS.md` and `DEPLOYMENT.md`. I didn't touch application code, calculations, data or design.

**Personal email outside this repository:**
- **Other projects:** your computer-wide Git settings still use your personal email, so other repositories will too. I left that alone. GitHub's "Block command line pushes that expose my email" option, under Settings → Emails, guards against this.
- **Backup folder:** `[PRIVATE_BACKUP_PATH_REDACTED]` still holds the original history, with your personal email and the private notes. Never upload it.

No privacy findings remain open. The Phase 13 and 14 work, including the README and the Vercel setup, is still uncommitted, so pushing now would leave it out. The next step is your approval to commit it locally.

---

### 2668. User

*2026-12-26 20:28:08 IST · saved record 7260*

<!-- copy line=7260 part=0 field="text" bytes=1216 fenced=1 -->
```text


<pasted_content id="99dc">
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

```

---

### 2669. Claude

*2026-12-26 20:28:10 IST · saved record 7264 · model claude-opus-5-6*

<!-- noreasoning line=7264 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2670. Claude

*2026-12-26 20:28:11 IST · saved record 7265 · model claude-opus-5-6*

<!-- copy line=7265 part=0 field="text" bytes=114 fenced=0 -->
I'll review everything before staging. First the exact file list, then the content scans and the diffs themselves.

---

### 2671. Claude

*2026-12-26 20:28:14 IST · saved record 7266 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0888]`

`command`:

<!-- copy line=7266 part=0 field="input:command" bytes=869 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git status --porcelain -uall; echo "count $(git status --porcelain -uall | wc -l); staged: $(git diff --cached --name-only | wc -l)"; echo "== deleted/renamed/mode"; git diff --summary | cat; echo "== sizes, types of new files"; git ls-files -o --exclude-standard -z | xargs -0 ls -la | awk '{print $5,$9,$10}'; echo "== ignored, will stay out"; git status --ignored --porcelain | grep '^!!'; echo "== env/backup/temp names"; git ls-files -co --exclude-standard | grep -iE '\.env|backup|\.bundle|\.log$|\.tmp$|\.bak|\.orig|\.zip|transcript|chat|export|\.jsonl|\.pem|\.key|scratch' || echo none; echo "== tracked files whose diffs touch protected areas"; git diff --stat -- src/services src/data data scripts/audit tests/unit/fixtures | cat; sha256sum data/raw/filings.json; git diff --stat | cat; git diff --check && echo "no whitespace errors"
```

<!-- copy line=7266 part=0 field="input-rest" bytes=87 fenced=1 -->
```json
{
 "description": "List every uncommitted change, ignored files and suspicious names"
}
```

---

### 2672. Claude

*2026-12-26 20:28:19 IST · saved record 7267 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0889]`

`command`:

<!-- copy line=7267 part=0 field="input:command" bytes=1086 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && C(){ git status --porcelain -uall | cut -c4- | tr '\n' '\0'; }; P='gmail|kirteebhat|noreply|[WORK_DOMAIN_REDACTED]|[PERSONAL_NAME_REDACTED]|[LOCAL_USERNAME_REDACTED]|[a-z0-9._%+-]+@[a-z0-9-]+\.[a-z]{2,}|C:[\\/]|/c/Users|/tmp/|AppData|scratchpad|master instruction|standing rules|\bMCP\b|21st|shadcn|dataviz|ui-ux-pro|web-design-guidelines|vercel-react|design-taste'; S='gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|xox[baprs]-|AIza[0-9A-Za-z_-]{30}|eyJ[A-Za-z0-9_-]{20}|BEGIN [A-Z ]*PRIVATE KEY|(password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token)["'"'"' ]*[:=]'; echo "== personal/path/internal"; C | xargs -0 grep -nHiE "$P" | grep -v '^package-lock.json' | cut -c1-230; echo "== secrets"; C | xargs -0 grep -nHiE "$S" | cut -c1-200; echo "== phone/PAN/Aadhaar-like"; C | xargs -0 grep -nHE '\b[6-9][0-9]{9}\b|\b[A-Z]{5}[0-9]{4}[A-Z]\b|\b[0-9]{4} [0-9]{4} [0-9]{4}\b' | cut -c1-200; echo "== lockfile change"; git diff -- package-lock.json package.json .gitignore index.html | grep '^[-+]'; cat public/robots.txt
```

<!-- copy line=7267 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "description": "Scan every file to be committed for secrets, personal data, paths and internal notes"
}
```

---

### 2673. Claude

*2026-12-26 20:28:20 IST · saved record 7268 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0890]`

`command`:

<!-- copy line=7268 part=0 field="input:command" bytes=157 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git diff -- src | cat; for f in src/components/ui/Amount.tsx src/lib/links.ts src/lib/useNearView.ts; do echo "=== $f"; cat $f; done
```

<!-- copy line=7268 part=0 field="input-rest" bytes=60 fenced=1 -->
```json
{
 "description": "Read the full application code changes"
}
```

---

### 2674. Claude

*2026-12-26 20:28:21 IST · saved record 7269 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0891]`

`command`:

<!-- copy line=7269 part=0 field="input:command" bytes=237 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git diff -- PROJECT_PROGRESS.md docs/ACCEPTANCE_CRITERIA.md docs/INTERACTION_SPECIFICATION.md docs/ASSIGNMENT_COMPLIANCE.md docs/TECHNICAL_ARCHITECTURE.md docs/PRODUCT_REQUIREMENTS.md | grep '^[-+]' | cut -c1-900
```

<!-- copy line=7269 part=0 field="input-rest" bytes=47 fenced=1 -->
```json
{
 "description": "Read the document changes"
}
```

---

### 2675. Tool result

*2026-12-26 20:28:23 IST · saved record 7277*

Tool: **Bash** · call `[TOOL_CALL_0888]`

<!-- copy line=7277 part=0.0 field="result" bytes=3961 fenced=1 -->
```text
 M .gitignore
 M PROJECT_PROGRESS.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/INTERACTION_SPECIFICATION.md
 M docs/RESPONSIVE_AND_ACCESSIBILITY.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M index.html
 M package-lock.json
 M package.json
 M scripts/qa/check-accessibility.mjs
 M scripts/qa/check-journeys.mjs
 M scripts/qa/check-responsive.mjs
 M scripts/qa/check-story.mjs
 M src/components/chart/MarginLine.tsx
 M src/components/chart/YearBars.tsx
 M src/components/story/Changes.tsx
 M src/components/story/Closing.tsx
 M src/components/story/FiguresTable.tsx
 M src/components/story/Filings.tsx
 M src/components/story/Header.tsx
 M src/components/story/Money.tsx
 M src/components/story/Opening.tsx
 M src/components/story/RecordMap.tsx
 M src/components/story/Section.tsx
 M src/components/story/Timeline.tsx
 M src/components/story/YearPanel.tsx
 M src/components/story/YearPicker.tsx
 M src/components/ui/Badge.tsx
 M src/components/ui/KeepYears.tsx
 M src/components/ui/RawFields.tsx
 M src/components/ui/SourceRef.tsx
 M src/lib/useArrivals.ts
 M src/styles/app.css
?? README.md
?? docs/DEPLOYMENT.md
?? docs/FINAL_QA_CHECKLIST.md
?? docs/PERFORMANCE_REPORT.md
?? docs/SECURITY_AND_PRIVACY_AUDIT.md
?? public/robots.txt
?? scripts/qa/check-figures.mjs
?? src/components/ui/Amount.tsx
?? src/lib/links.ts
?? src/lib/useNearView.ts
?? tests/unit/links.test.ts
?? vercel.json
count 46; staged: 0
== deleted/renamed/mode
== sizes, types of new files
8145 README.md 
3956 docs/DEPLOYMENT.md 
6028 docs/FINAL_QA_CHECKLIST.md 
8624 docs/PERFORMANCE_REPORT.md 
8555 docs/SECURITY_AND_PRIVACY_AUDIT.md 
23 public/robots.txt 
17584 scripts/qa/check-figures.mjs 
369 src/components/ui/Amount.tsx 
577 src/lib/links.ts 
853 src/lib/useNearView.ts 
865 tests/unit/links.test.ts 
459 vercel.json 
== ignored, will stay out
!! coverage/
!! dist/
!! node_modules/
!! tsconfig.tsbuildinfo
== env/backup/temp names
none
== tracked files whose diffs touch protected areas
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
 .gitignore                            |   1 +
 PROJECT_PROGRESS.md                   |  54 ++++++++++++++-
 docs/ACCEPTANCE_CRITERIA.md           |   8 +--
 docs/ASSIGNMENT_COMPLIANCE.md         |   2 +
 docs/INTERACTION_SPECIFICATION.md     |   4 +-
 docs/RESPONSIVE_AND_ACCESSIBILITY.md  |  95 +++++++++++++++++++++----
 docs/TECHNICAL_ARCHITECTURE.md        |  20 +++---
 index.html                            |   4 ++
 package-lock.json                     |   3 +
 package.json                          |   3 +
 scripts/qa/check-accessibility.mjs    |  44 +++++++++++-
 scripts/qa/check-journeys.mjs         |  54 ++++++++++++++-
 scripts/qa/check-responsive.mjs       |  43 +++++++++++-
 scripts/qa/check-story.mjs            |   4 +-
 src/components/chart/MarginLine.tsx   |  84 +++++++++++-----------
 src/components/chart/YearBars.tsx     | 127 +++++++++++++++++++---------------
 src/components/story/Changes.tsx      |  78 +++++++++++++--------
 src/components/story/Closing.tsx      |   9 ++-
 src/components/story/FiguresTable.tsx |   2 +-
 src/components/story/Filings.tsx      |  21 ++++--
 src/components/story/Header.tsx       |   4 +-
 src/components/story/Money.tsx        |  40 ++++++++---
 src/components/story/Opening.tsx      |  25 +++++--
 src/components/story/RecordMap.tsx    |   2 +-
 src/components/story/Section.tsx      |   3 +-
 src/components/story/Timeline.tsx     |  31 ++++++---
 src/components/story/YearPanel.tsx    |  16 +++--
 src/components/story/YearPicker.tsx   |   4 +-
 src/components/ui/Badge.tsx           |   2 +-
 src/components/ui/KeepYears.tsx       |   5 +-
 src/components/ui/RawFields.tsx       |   4 +-
 src/components/ui/SourceRef.tsx       |  16 +++--
 src/lib/useArrivals.ts                |  27 ++++++++
 src/styles/app.css                    |   2 +
 34 files changed, 626 insertions(+), 215 deletions(-)
no whitespace errors
```

---

### 2676. Tool result

*2026-12-26 20:28:25 IST · saved record 7279*

Tool: **Bash** · call `[TOOL_CALL_0889]`

<!-- copy line=7279 part=0.0 field="result" bytes=1050 fenced=1 -->
```text
== personal/path/internal
docs/SECURITY_AND_PRIVACY_AUDIT.md:22:| Local machine paths (`C:\Users…`) in content | **None found** |
docs/SECURITY_AND_PRIVACY_AUDIT.md:93:- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.local.json`,
== secrets
== phone/PAN/Aadhaar-like
== lockfile change
--- a/.gitignore
+++ b/.gitignore
+.vercel
--- a/index.html
+++ b/index.html
+    <meta property="og:type" content="website" />
+    <meta property="og:title" content="Tarangini Packaging Private Limited: company story" />
+    <meta property="og:description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
+    <meta name="twitter:card" content="summary" />
--- a/package-lock.json
+++ b/package-lock.json
+      },
+      "engines": {
+        "node": "24.x"
--- a/package.json
+++ b/package.json
+  "engines": {
+    "node": "24.x"
+  },
User-agent: *
Allow: /
```

---

### 2677. Tool result

*2026-12-26 20:28:25 IST · saved record 7281*

Tool: **Bash** · call `[TOOL_CALL_0890]`

<!-- copy line=7281 part=0.0 field="result" bytes=2183 fenced=1 -->
```text
<persisted-output>
Output too large (53.9KB). Full output saved to: [LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\b98tc5hzt.txt

Preview (first 2KB):
diff --git a/src/components/chart/MarginLine.tsx b/src/components/chart/MarginLine.tsx
index a345909..4a4a659 100644
--- a/src/components/chart/MarginLine.tsx
+++ b/src/components/chart/MarginLine.tsx
@@ -1,7 +1,8 @@
 import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
 import { formatPercent } from '../../lib/format'
+import { KeepYears } from '../ui/KeepYears'
 import { chart } from './chartTheme'
-import { asImage, axisWidth, statusNote, YearColumns, type BarDatum } from './YearBars'
+import { asImage, axisWidth, drawing, statusNote, YearColumns, type BarDatum } from './YearBars'
 
 type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }
 
@@ -35,50 +36,55 @@ export function MarginLine({ data, title, summary, selected, onSelect, syncId }:
         <span className="t-subtitle">{title}</span>
         <span className="t-caption">Profit as % of revenue</span>
       </figcaption>
-      <p className="t-small mt-1">{summary}</p>
+      <p className="t-small mt-1">
+        <KeepYears text={summary} />
+      </p>
       {chosen && (
         <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
-          {chosen.year}: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
+          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
           {statusNote(chosen)}
         </p>
       )}
       <div className="mt-3 h-48" {...asImage(title)}>
-        <ResponsiveContainer width="100%" height="100%">
-          <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
-            <CartesianGrid vertical={false} stroke={chart.grid} />
...
</persisted-output>
```

**Full output**, from the separately saved file [b98tc5hzt.txt](../assets/tool-outputs/b98tc5hzt.txt):

<!-- copy line=7281 part=0.0 field="saved-output:b98tc5hzt.txt" bytes=55240 fenced=1 -->
```text
diff --git a/src/components/chart/MarginLine.tsx b/src/components/chart/MarginLine.tsx
index a345909..4a4a659 100644
--- a/src/components/chart/MarginLine.tsx
+++ b/src/components/chart/MarginLine.tsx
@@ -1,7 +1,8 @@
 import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
 import { formatPercent } from '../../lib/format'
+import { KeepYears } from '../ui/KeepYears'
 import { chart } from './chartTheme'
-import { asImage, axisWidth, statusNote, YearColumns, type BarDatum } from './YearBars'
+import { asImage, axisWidth, drawing, statusNote, YearColumns, type BarDatum } from './YearBars'
 
 type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }
 
@@ -35,50 +36,55 @@ export function MarginLine({ data, title, summary, selected, onSelect, syncId }:
         <span className="t-subtitle">{title}</span>
         <span className="t-caption">Profit as % of revenue</span>
       </figcaption>
-      <p className="t-small mt-1">{summary}</p>
+      <p className="t-small mt-1">
+        <KeepYears text={summary} />
+      </p>
       {chosen && (
         <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
-          {chosen.year}: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
+          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
           {statusNote(chosen)}
         </p>
       )}
       <div className="mt-3 h-48" {...asImage(title)}>
-        <ResponsiveContainer width="100%" height="100%">
-          <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
-            <CartesianGrid vertical={false} stroke={chart.grid} />
-            <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
-            {/* A band scale puts each point in the middle of the same column as the bars. */}
-            <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
-            <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
-            {data
-              .filter((point) => point.value === null)
-              .map((point) => (
-                <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
-              ))}
-            <ReferenceLine y={0} stroke="var(--color-line-input)" />
-            {canHover() && (
-              <Tooltip
-                content={({ active, payload, label }) => {
-                  const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
-                  if (!active || !point) return null
-                  return (
-                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
-                      <p className="text-muted">Year {point.year}</p>
-                      <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
-                      {point.detail?.map((line) => (
-                        <p key={line} className="t-num text-muted">
-                          {line}
-                        </p>
-                      ))}
-                    </div>
-                  )
-                }}
-              />
-            )}
-            <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
-            <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
-          </LineChart>
-        </ResponsiveContainer>
+        <div {...drawing}>
+          <ResponsiveContainer width="100%" height="100%">
+            <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
+              <CartesianGrid vertical={false} stroke={chart.grid} />
+              <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
+              {/* A band scale puts each point in the middle of the same column as the bars. */}
+              <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
+              <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
+              {data
+                .filter((point) => point.value === null)
+                .map((point) => (
+                  <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
+                ))}
+              <ReferenceLine y={0} stroke="var(--color-line-input)" />
+              {canHover() && (
+                <Tooltip
+                  filterNull={false}
+                  content={({ active, payload, label }) => {
+                    const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
+                    if (!active || !point) return null
+                    return (
+                      <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
+                        <p className="text-muted">Year {point.year}</p>
+                        <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
+                        {point.detail?.map((line) => (
+                          <p key={line} className="t-num text-muted">
+                            {line}
+                          </p>
+                        ))}
+                      </div>
+                    )
+                  }}
+                />
+              )}
+              <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
+              <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
+            </LineChart>
+          </ResponsiveContainer>
+        </div>
       </div>
     </figure>
   )
diff --git a/src/components/chart/YearBars.tsx b/src/components/chart/YearBars.tsx
index 0856c3f..78f8662 100644
--- a/src/components/chart/YearBars.tsx
+++ b/src/components/chart/YearBars.tsx
@@ -1,6 +1,7 @@
-import { useState } from 'react'
+import { useState, type MouseEvent } from 'react'
 import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, usePlotArea, XAxis, YAxis, ZIndexLayer, type BarShapeProps } from 'recharts'
 import { formatInrShort } from '../../lib/format'
+import { KeepYears } from '../ui/KeepYears'
 import { chart } from './chartTheme'
 
 export type BarDatum = {
@@ -40,6 +41,12 @@ export const statusNote = ({ flagged, revised }: BarDatum) => (flagged ? ', need
  */
 export const asImage = (title: string) => ({ role: 'img', 'aria-label': `${title} chart by financial year. The same figures are under “View as table”.` })
 
+/*
+ * The drawing inside that image. A click could focus one of its layers, so browsers list them all as
+ * unnamed groups. Nothing in it takes the keyboard, so it is hidden from screen readers and takes no focus.
+ */
+export const drawing = { className: 'h-full', 'aria-hidden': true, onMouseDown: (event: MouseEvent) => event.preventDefault() }
+
 /*
  * A full-height click target for each year. Recharts' own click state is empty when nothing was
  * hovered first, which is what a tap on a phone does.
@@ -123,68 +130,76 @@ export function YearBars({ data, title, tone, selected, onSelect, syncId, standa
         <span className="t-subtitle">{title}</span>
         <span className="t-caption">₹ crore, years ending March</span>
       </figcaption>
-      {summary && <p className="t-small mt-1">{summary}</p>}
+      {summary && (
+        <p className="t-small mt-1">
+          <KeepYears text={summary} />
+        </p>
+      )}
       {/* Answers a tap straight away, wherever the year panel happens to be. */}
       {chosen && (
         <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
-          {chosen.year}: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
+          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
           {statusNote(chosen)}
         </p>
       )}
       <div className="mt-3 h-56 md:h-64" {...(onSelect && asImage(title))}>
-        <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
-          <BarChart
-            data={plotted}
-            syncId={syncId}
-            accessibilityLayer={!onSelect}
-            style={onSelect && { cursor: 'pointer' }}
-            margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
-            <defs>
-              <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
-                <rect width="6" height="6" fill="var(--color-check-soft)" />
-                <rect width="3" height="6" fill={chart.flag} />
-              </pattern>
-            </defs>
-            <CartesianGrid vertical={false} stroke={chart.grid} />
-            {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
-            <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
-            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
-            {data
-              .filter((point) => point.value === null)
-              .map((point) => (
-                <ReferenceArea
-                  key={point.year}
-                  x1={point.year}
-                  x2={point.year}
-                  fill="var(--color-surface)"
-                  stroke="var(--color-line-input)"
-                  strokeDasharray="4 3"
-                  label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
-                />
-              ))}
-            <ReferenceLine y={0} stroke="var(--color-line-input)" />
-            {canHover() && <Tooltip
-              cursor={{ fill: 'var(--color-surface-strong)' }}
-              content={({ active, payload }) => {
-                const point = payload?.[0]?.payload as BarDatum | undefined
-                if (!active || !point) return null
-                return (
-                  <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
-                    <p className="text-muted">Year {point.year}</p>
-                    <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
-                    {point.detail?.map((line) => (
-                      <p key={line} className="t-num text-muted">
-                        {line}
-                      </p>
-                    ))}
-                  </div>
-                )
-              }}
-            />}
-            <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
-            {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
-          </BarChart>
-        </ResponsiveContainer>
+        <div {...(onSelect ? drawing : { className: 'h-full' })}>
+          <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
+            <BarChart
+              data={plotted}
+              syncId={syncId}
+              accessibilityLayer={!onSelect}
+              style={onSelect && { cursor: 'pointer' }}
+              margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
+              <defs>
+                <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+                  <rect width="6" height="6" fill="var(--color-check-soft)" />
+                  <rect width="3" height="6" fill={chart.flag} />
+                </pattern>
+              </defs>
+              <CartesianGrid vertical={false} stroke={chart.grid} />
+              {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
+              <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
+              <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
+              {data
+                .filter((point) => point.value === null)
+                .map((point) => (
+                  <ReferenceArea
+                    key={point.year}
+                    x1={point.year}
+                    x2={point.year}
+                    fill="var(--color-surface)"
+                    stroke="var(--color-line-input)"
+                    strokeDasharray="4 3"
+                    label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
+                  />
+                ))}
+              <ReferenceLine y={0} stroke="var(--color-line-input)" />
+              {canHover() && <Tooltip
+                // The missing year has no value, and still needs to say so.
+                filterNull={false}
+                cursor={{ fill: 'var(--color-surface-strong)' }}
+                content={({ active, payload }) => {
+                  const point = payload?.[0]?.payload as BarDatum | undefined
+                  if (!active || !point) return null
+                  return (
+                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
+                      <p className="text-muted">Year {point.year}</p>
+                      <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
+                      {point.detail?.map((line) => (
+                        <p key={line} className="t-num text-muted">
+                          {line}
+                        </p>
+                      ))}
+                    </div>
+                  )
+                }}
+              />}
+              <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
+              {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
+            </BarChart>
+          </ResponsiveContainer>
+        </div>
       </div>
       {/* Exceptions are written out, so they never depend on colour, hatching or hovering. */}
       {standalone && <>
diff --git a/src/components/story/Changes.tsx b/src/components/story/Changes.tsx
index 6b781da..b8ab677 100644
--- a/src/components/story/Changes.tsx
+++ b/src/components/story/Changes.tsx
@@ -1,4 +1,6 @@
+import { useCallback, useState } from 'react'
 import { story } from '../../data/story'
+import { KeepYears } from '../ui/KeepYears'
 
 const Filing = ({ id }: { id: string }) => (
   <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
@@ -9,6 +11,17 @@ const Filing = ({ id }: { id: string }) => (
 
 /* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
 export function Changes() {
+  // Only very large text makes the table wider than its space. It then scrolls inside this box, so
+  // the page never does, and only then is the box a named region that the keyboard can reach.
+  const [scrolls, setScrolls] = useState(false)
+  const watch = useCallback((box: HTMLDivElement) => {
+    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))
+    // The table is watched too: a larger text size can widen it without changing the box.
+    observer.observe(box)
+    observer.observe(box.querySelector('table')!)
+    return () => observer.disconnect()
+  }, [])
+
   return (
     <div className="mt-10">
       <h3 id="changes-title" className="t-subtitle">
@@ -17,35 +30,44 @@ export function Changes() {
       <p className="t-small mt-1 max-w-(--width-reading)">
         Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
       </p>
-      <table aria-labelledby="changes-title" className="t-small mt-3 w-full border-collapse">
-        <thead>
-          <tr className="border-b border-line-input text-left text-muted">
-            <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
-            <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
-            <th scope="col" className="py-2 font-medium">Profit</th>
-          </tr>
-        </thead>
-        <tbody>
-          {story.charts.changes.map((row) => (
-            <tr key={row.year} className="border-b border-line align-top">
-              <th scope="row" className="py-2 pr-3 text-left font-normal">
-                <span className="t-num block whitespace-nowrap">{row.year}</span>
-                <span className="flex flex-wrap gap-x-2 text-muted">
-                  {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
-                </span>
-              </th>
-              {row.revenue === null && row.profit === null ? (
-                <td colSpan={2} className="py-2 text-muted">Not compared. {row.revenueBlocked}.</td>
-              ) : (
-                <>
-                  <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? <span className="text-muted">Not compared. {row.revenueBlocked}.</span>}</td>
-                  <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
-                </>
-              )}
+      {/* `relative` keeps the screen-reader-only text inside the box; without it, that text widens the page. */}
+      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
+        <table aria-labelledby="changes-title" className="t-small w-full border-collapse">
+          <thead>
+            <tr className="border-b border-line-input text-left text-muted">
+              <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
+              <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
+              <th scope="col" className="py-2 font-medium">Profit</th>
             </tr>
-          ))}
-        </tbody>
-      </table>
+          </thead>
+          <tbody>
+            {story.charts.changes.map((row) => (
+              <tr key={row.year} className="border-b border-line align-top">
+                <th scope="row" className="py-2 pr-3 text-left font-normal">
+                  <span className="t-num block whitespace-nowrap">{row.year}</span>
+                  <span className="flex flex-wrap gap-x-2 text-muted">
+                    {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
+                  </span>
+                </th>
+                {row.revenue === null && row.profit === null ? (
+                  <td colSpan={2} className="py-2 text-muted">
+                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
+                  </td>
+                ) : (
+                  <>
+                    <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? (
+                        <span className="text-muted">
+                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
+                        </span>
+                      )}</td>
+                    <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
+                  </>
+                )}
+              </tr>
+            ))}
+          </tbody>
+        </table>
+      </div>
     </div>
   )
 }
diff --git a/src/components/story/Closing.tsx b/src/components/story/Closing.tsx
index 5812947..78cd29c 100644
--- a/src/components/story/Closing.tsx
+++ b/src/components/story/Closing.tsx
@@ -1,4 +1,5 @@
 import { story } from '../../data/story'
+import { opensElsewhere } from '../../lib/links'
 import { KeepYears } from '../ui/KeepYears'
 import { SourceList } from '../ui/SourceRef'
 import { Section } from './Section'
@@ -41,7 +42,13 @@ export function Closing() {
           <h3 className="t-subtitle mt-8">Before relying on the trend, check</h3>
           <Points items={checkFirst} />
           <p className="mt-3">
-            <a href="#checks" className="hit-area t-small font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
+            <a
+              href="#checks"
+              className="hit-area t-small font-medium"
+              onClick={(event) => {
+                if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
+              }}
+            >
               See the detail<span className="sr-only"> of what needs verification</span>
             </a>
           </p>
diff --git a/src/components/story/FiguresTable.tsx b/src/components/story/FiguresTable.tsx
index e194ceb..a3920c4 100644
--- a/src/components/story/FiguresTable.tsx
+++ b/src/components/story/FiguresTable.tsx
@@ -33,7 +33,7 @@ export function FiguresTable() {
             <tr key={year.year} className="border-b border-line align-top">
               <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
               <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
-              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
+              <td className="t-num py-2 pr-3 text-right whitespace-nowrap text-ink">{money(year.profit)}</td>
               <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? none : formatPercent(year.margin)}</td>
               <td className="py-2 pr-3 font-mono text-xs">{year.filing ? (
                   <a href={`#filing-${year.filing}`} className="hit-area">
diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
index a2db337..cc3d9d3 100644
--- a/src/components/story/Filings.tsx
+++ b/src/components/story/Filings.tsx
@@ -3,6 +3,7 @@ import { useEffect, useState } from 'react'
 import { filingRows } from '../../data/filings'
 import { story } from '../../data/story'
 import { cx } from '../../lib/cx'
+import { decodeHash, opensElsewhere } from '../../lib/links'
 import { Select } from '../ui/Fields'
 import { FilingDetail } from './FilingDetail'
 import { Section } from './Section'
@@ -21,21 +22,24 @@ export function Filings() {
 
   // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
   useEffect(() => {
-    const show = (hash: string) => {
+    const show = (address: string) => {
+      const hash = decodeHash(address)
       const wanted = /^#(?:filing|row)-(.+)$/.exec(hash)?.[1]
       if (!wanted) return
       const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
       setUnknown(matches.length ? null : wanted)
-      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
+      // The message says every record is listed, so no filter may be left on.
       setType(ALL)
+      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
       setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
       setTarget({ index: matches.at(-1)!.index, at: Date.now() })
     }
     const onClick = (event: MouseEvent) => {
+      if (opensElsewhere(event)) return
       const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
       // A new address is handled on hashchange, after the browser has saved where the reader was.
       // Scrolling before that would break the Back button.
-      if (href && href === window.location.hash) show(href)
+      if (href && decodeHash(href) === decodeHash(window.location.hash)) show(href)
     }
     const onHash = () => show(window.location.hash)
     onHash()
@@ -67,7 +71,10 @@ export function Filings() {
     <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
       <div className="flex flex-wrap items-end justify-between gap-3">
         <div className="w-full max-w-64 print:hidden">
-          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
+          <Select label="Filing type" name="type" value={type} onChange={(event) => {
+            setType(event.target.value)
+            setUnknown(null)
+          }} options={types} />
         </div>
         <p role="status" className="t-caption">
           Showing {shown.length} of {filingRows.length} records
@@ -75,7 +82,7 @@ export function Filings() {
       </div>
 
       {unknown && (
-        <p role="alert" className="t-small mt-3 text-ink">
+        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
           There is no filing “{unknown}” in the supplied data. All records are listed below.
         </p>
       )}
@@ -99,13 +106,13 @@ export function Filings() {
                 aria-expanded={expanded}
                 aria-controls={`record-${row.index}`}
                 onClick={() => toggle(row.index)}
-                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(45%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
+                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
               >
                 <span className="t-num order-3 text-muted md:order-none md:text-body">
                   <span className="sr-only">Filed </span>
                   {row.filedLabel}
                 </span>
-                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
+                <span className="order-1 min-w-0 font-medium wrap-break-word text-ink md:order-none">{row.form}</span>
                 <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">
                   {row.financialYear ? (
                     <>
diff --git a/src/components/story/Header.tsx b/src/components/story/Header.tsx
index 2b4b3f3..fcc85a2 100644
--- a/src/components/story/Header.tsx
+++ b/src/components/story/Header.tsx
@@ -1,8 +1,8 @@
 export function Header() {
   return (
     <header className="border-b border-line">
-      <div className="container-page flex h-15 items-center gap-3">
-        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
+      <div className="container-page flex min-h-15 flex-wrap items-center gap-x-3 gap-y-1 py-2">
+        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto max-w-full object-contain object-left" />
         <span aria-hidden="true" className="h-5 w-px bg-line" />
         <span className="t-small font-medium text-ink">Company story</span>
       </div>
diff --git a/src/components/story/Money.tsx b/src/components/story/Money.tsx
index fc7f2e5..a7e8157 100644
--- a/src/components/story/Money.tsx
+++ b/src/components/story/Money.tsx
@@ -1,6 +1,7 @@
 import { lazy, memo, Suspense, useDeferredValue } from 'react'
 import { story } from '../../data/story'
 import { formatInrShort } from '../../lib/format'
+import { useNearView } from '../../lib/useNearView'
 import { KeepYears } from '../ui/KeepYears'
 import { SourceList } from '../ui/SourceRef'
 import { Changes } from './Changes'
@@ -13,19 +14,29 @@ import { YearPicker } from './YearPicker'
 // Redrawing three charts is the slow part of choosing a year, so it follows the year panel.
 const Charts = memo(lazy(() => import('./Charts')))
 
-function ChartPlaceholder() {
+// The same three frames as the charts, so the page does not move when they arrive.
+function ChartFrames() {
   return (
-    <div role="status" className="space-y-6">
-      <span className="sr-only">Loading charts…</span>
+    <div aria-hidden="true" className="space-y-8">
       {[0, 1, 2].map((i) => (
-        <div key={i} className="h-72 rounded-field bg-surface md:h-80" />
+        <div key={i} className="h-84 rounded-field bg-surface" />
       ))}
     </div>
   )
 }
 
+function ChartPlaceholder() {
+  return (
+    <div role="status">
+      <span className="sr-only">Loading charts…</span>
+      <ChartFrames />
+    </div>
+  )
+}
+
 export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
   const charted = useDeferredValue(selected)
+  const { ref: chartArea, near } = useNearView<HTMLDivElement>('700px 0px')
   const year = story.years.find((y) => y.year === selected) ?? story.years.at(-1)
   if (!year) {
     return (
@@ -35,6 +46,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
     )
   }
   const latestLabel = story.years.at(-1)!.year
+  // The charts' code is fetched only as the chart area nears the screen. The figures above it do not wait.
   const spoken =
     year.revenue === null || year.profit === null
       ? `${year.year}: no accounts in the data`
@@ -66,15 +78,21 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
         <div className="min-w-0 space-y-6">
           <YearPicker value={selected} onChange={onSelect} />
           <p className="t-caption">
-            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.
+            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means <KeepYears text={latestLabel} />.
           </p>
-          <ChartBoundary>
-            <Suspense fallback={<ChartPlaceholder />}>
-              <Charts selected={charted} onSelect={onSelect} />
-            </Suspense>
-          </ChartBoundary>
+          <div ref={chartArea} data-charts-gate>
+            <ChartBoundary>
+              {near ? (
+                <Suspense fallback={<ChartPlaceholder />}>
+                  <Charts selected={charted} onSelect={onSelect} />
+                </Suspense>
+              ) : (
+                <ChartFrames />
+              )}
+            </ChartBoundary>
+          </div>
         </div>
-        <div className="lg:sticky lg:top-4" data-panel>
+        <div className="min-w-0 lg:sticky lg:top-4" data-panel>
           {/* Keyed so a panel that had been scrolled starts again from the top. */}
           <YearPanel key={year.year} year={year} />
         </div>
diff --git a/src/components/story/Opening.tsx b/src/components/story/Opening.tsx
index af6c304..59d07d5 100644
--- a/src/components/story/Opening.tsx
+++ b/src/components/story/Opening.tsx
@@ -3,8 +3,11 @@ import type { ReactNode } from 'react'
 import { companyName } from '../../data/filings'
 import { story } from '../../data/story'
 import { cx } from '../../lib/cx'
-import { formatDate, formatInrShort } from '../../lib/format'
+import { formatDate } from '../../lib/format'
+import { opensElsewhere } from '../../lib/links'
+import { Amount } from '../ui/Amount'
 import { Badge } from '../ui/Badge'
+import { KeepYears } from '../ui/KeepYears'
 import { SourceList, SourceRef } from '../ui/SourceRef'
 
 function Answer({ icon: Icon, label, text, className, children }: { icon: LucideIcon; label: string; text: string; className?: string; children?: ReactNode }) {
@@ -15,7 +18,9 @@ function Answer({ icon: Icon, label, text, className, children }: { icon: Lucide
         {label}
       </dt>
       <dd className="mt-2">
-        <p className="text-ink">{text}</p>
+        <p className="text-ink">
+          <KeepYears text={text} />
+        </p>
         {children && <div className="mt-3">{children}</div>}
       </dd>
     </div>
@@ -25,7 +30,13 @@ function Answer({ icon: Icon, label, text, className, children }: { icon: Lucide
 /* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
 function ChecksLink() {
   return (
-    <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
+    <a
+      href="#checks"
+      className="hit-area text-sm font-medium"
+      onClick={(event) => {
+        if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
+      }}
+    >
       See what needs verification
     </a>
   )
@@ -47,9 +58,9 @@ export function Opening() {
         {revenue !== null && profit !== null && (
           <>
             <p className="t-display mt-8 max-w-3xl md:mt-10">
-              In {year} it {profit >= 0 ? 'made' : 'lost'} <span className="whitespace-nowrap">{formatInrShort(Math.abs(profit))}</span>
+              In <span className="whitespace-nowrap max-[10.3rem]:whitespace-normal">{year}</span> it {profit >= 0 ? 'made' : 'lost'} <Amount rupees={Math.abs(profit)} />
               {profit >= 0 ? ' profit on ' : ' on '}
-              <span className="whitespace-nowrap">{formatInrShort(revenue)}</span> of revenue.
+              <Amount rupees={revenue} /> of revenue.
             </p>
             <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
               {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
@@ -62,7 +73,9 @@ export function Opening() {
         <div className="mt-4 flex items-start gap-2 md:hidden">
           <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
           <div className="min-w-0">
-            <p className="text-ink">{headline.records}</p>
+            <p className="text-ink">
+              <KeepYears text={headline.records} />
+            </p>
             <ChecksLink />
           </div>
         </div>
diff --git a/src/components/story/RecordMap.tsx b/src/components/story/RecordMap.tsx
index fe659c5..8355d9e 100644
--- a/src/components/story/RecordMap.tsx
+++ b/src/components/story/RecordMap.tsx
@@ -77,7 +77,7 @@ export function RecordMap() {
         <tbody>
           {years.map((y, i) => (
             <tr key={y.year}>
-              <th scope="row" className="t-small t-num text-left font-normal">{y.year}</th>
+              <th scope="row" className="t-small t-num text-left font-normal min-[12rem]:whitespace-nowrap">{y.year}</th>
               {recordMap.map((row) => (
                 <td key={row.label} className="p-0.5">
                   <Mark cell={row.cells[i]!} label={row.label} />
diff --git a/src/components/story/Section.tsx b/src/components/story/Section.tsx
index 8c04d0f..d19533e 100644
--- a/src/components/story/Section.tsx
+++ b/src/components/story/Section.tsx
@@ -1,5 +1,6 @@
 import type { ReactNode } from 'react'
 import { cx } from '../../lib/cx'
+import { KeepYears } from '../ui/KeepYears'
 
 export function Section({
   id,
@@ -22,7 +23,7 @@ export function Section({
         <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
           {title}
         </h2>
-        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
+        {intro && <p className="mt-2 max-w-(--width-reading)">{typeof intro === 'string' ? <KeepYears text={intro} /> : intro}</p>}
         <div className="mt-6">{children}</div>
       </div>
     </section>
diff --git a/src/components/story/Timeline.tsx b/src/components/story/Timeline.tsx
index 25a846e..9bebdb5 100644
--- a/src/components/story/Timeline.tsx
+++ b/src/components/story/Timeline.tsx
@@ -38,21 +38,26 @@ function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon
 
 function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
   return (
-    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
-      <span className="mt-2">
+    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden max-[11rem]:before:hidden sm:gap-4">
+      {/* Very large text on a narrow phone needs the whole width; the category is also written in words. */}
+      <span className="mt-2 max-[11rem]:hidden">
         <Marker category={event.category} icon={icons[event.kind]} />
       </span>
       <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
         <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
-          <span className="min-w-0 flex-1">
+          <span className="min-w-0 flex-1 wrap-anywhere">
             <span className="t-caption block">
-              {categories[event.category].word}. {event.when}
+              {categories[event.category].word}. <KeepYears text={event.when} />
             </span>
             <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
-              <span className="font-semibold text-ink">{event.title}</span>
+              <span className="font-semibold text-ink">
+                <KeepYears text={event.title} />
+              </span>
               {event.status && <StatusBadge status={event.status} />}
             </span>
-            <span className="t-small mt-1 block">{event.what}</span>
+            <span className="t-small mt-1 block">
+              <KeepYears text={event.what} />
+            </span>
           </span>
           <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
         </summary>
@@ -60,12 +65,16 @@ function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
           <dl className="space-y-3">
             <div>
               <dt className="t-small font-semibold text-ink">Why it matters</dt>
-              <dd className="t-small">{event.why}</dd>
+              <dd className="t-small">
+                <KeepYears text={event.why} />
+              </dd>
             </div>
             {event.context && (
               <div>
                 <dt className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</dt>
-                <dd className="t-small">{event.context}</dd>
+                <dd className="t-small">
+                  <KeepYears text={event.context} />
+                </dd>
               </div>
             )}
           </dl>
@@ -83,7 +92,9 @@ function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: Readonl
         {chapter.title}
       </h3>
       <p className="t-small mt-1 text-muted">
-        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
+        <span className="t-num">
+          <KeepYears text={chapter.period} />.
+        </span> <KeepYears text={chapter.intro} />
       </p>
       <div className="mt-2">
         <SourceList ids={chapter.sources} showDate={false} />
@@ -139,7 +150,7 @@ export function Timeline() {
             </a>
           ))}
         </nav>
-        <div className="flex gap-2">
+        <div className="flex flex-wrap gap-2">
           <Button variant="ghost" onClick={() => setAll(true)}>
             Open all<span className="sr-only"> entries</span>
           </Button>
diff --git a/src/components/story/YearPanel.tsx b/src/components/story/YearPanel.tsx
index 4bfc3d0..803e589 100644
--- a/src/components/story/YearPanel.tsx
+++ b/src/components/story/YearPanel.tsx
@@ -1,8 +1,10 @@
 import { story } from '../../data/story'
 import type { YearView } from '../../services/narrative/types'
-import { formatInrExact, formatInrShort, formatPercent } from '../../lib/format'
+import { formatInrExact, formatPercent } from '../../lib/format'
+import { Amount } from '../ui/Amount'
 import { StatusBadge } from '../ui/Badge'
 import { Card } from '../ui/Card'
+import { KeepYears } from '../ui/KeepYears'
 import { SourceRef } from '../ui/SourceRef'
 
 export function YearPanel({ year }: { year: YearView }) {
@@ -25,13 +27,17 @@ export function YearPanel({ year }: { year: YearView }) {
         <dl className="mt-4 flex flex-wrap gap-4 *:flex-[1_1_7rem] lg:grid lg:grid-cols-1">
           <div>
             <dt className="t-small text-muted">Revenue</dt>
-            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
+            <dd className="t-title t-num">
+              <Amount rupees={revenue} />
+            </dd>
             <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
             {filedAs(asFiled?.revenue)}
           </div>
           <div>
             <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
-            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>{formatInrShort(Math.abs(profit))}</dd>
+            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>
+              <Amount rupees={Math.abs(profit)} />
+            </dd>
             <dd className="t-small t-num">{formatInrExact(profit)}</dd>
             {filedAs(asFiled?.profit)}
           </div>
@@ -44,7 +50,9 @@ export function YearPanel({ year }: { year: YearView }) {
         <p className="t-title mt-4 text-muted!">No figures</p>
       )}
 
-      <p className="t-small mt-4 text-ink">{year.sentence}</p>
+      <p className="t-small mt-4 text-ink">
+        <KeepYears text={year.sentence} />
+      </p>
 
       {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
         <details className="mt-3">
diff --git a/src/components/story/YearPicker.tsx b/src/components/story/YearPicker.tsx
index 7f2d390..6450a5b 100644
--- a/src/components/story/YearPicker.tsx
+++ b/src/components/story/YearPicker.tsx
@@ -3,9 +3,9 @@ import { cx } from '../../lib/cx'
 
 export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
   return (
-    <fieldset className="print:hidden">
+    <fieldset className="min-w-0 print:hidden">
       <legend className="t-small font-semibold text-ink">Choose a year</legend>
-      <div className="mt-2 grid grid-cols-5 gap-1 md:grid-cols-9">
+      <div className="mt-2 grid grid-cols-5 gap-1 max-[14rem]:grid-cols-3 md:grid-cols-9">
         {story.years.map((year) => (
           <label
             key={year.year}
diff --git a/src/components/ui/Badge.tsx b/src/components/ui/Badge.tsx
index e17752a..0d374ca 100644
--- a/src/components/ui/Badge.tsx
+++ b/src/components/ui/Badge.tsx
@@ -12,7 +12,7 @@ const tones = {
 
 export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
   return (
-    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 text-xs font-medium whitespace-nowrap', tones[tone])}>
+    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 py-0.5 text-xs font-medium', tones[tone])}>
       {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
       {children}
     </span>
diff --git a/src/components/ui/KeepYears.tsx b/src/components/ui/KeepYears.tsx
index 9b8ecd1..925034f 100644
--- a/src/components/ui/KeepYears.tsx
+++ b/src/components/ui/KeepYears.tsx
@@ -1,6 +1,7 @@
-/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
+/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen, and an amount from
+   parting from its minus sign, which would make a loss read as a profit. */
 export function KeepYears({ text }: { text: string }) {
-  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
+  return text.split(/(\d{4}-\d{2}|−₹?\d[\d,.]*)/).map((part, index) =>
     index % 2 === 1 ? (
       <span key={index} className="whitespace-nowrap">
         {part}
diff --git a/src/components/ui/RawFields.tsx b/src/components/ui/RawFields.tsx
index 489b5e0..c28d07c 100644
--- a/src/components/ui/RawFields.tsx
+++ b/src/components/ui/RawFields.tsx
@@ -1,10 +1,10 @@
 /** A filing record exactly as it appears in the source file. */
 export function RawFields({ record }: { record: object }) {
   return (
-    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
+    <dl className="mt-2 grid grid-cols-[minmax(0,max-content)_minmax(6ch,1fr)] gap-x-4 gap-y-1 text-xs">
       {Object.entries(record).map(([key, value]) => (
         <div key={key} className="col-span-2 grid grid-cols-subgrid">
-          <dt className="font-mono text-muted" translate="no">
+          <dt className="font-mono wrap-anywhere text-muted" translate="no">
             {key}
           </dt>
           <dd className="font-mono wrap-anywhere text-ink">{JSON.stringify(value)}</dd>
diff --git a/src/components/ui/SourceRef.tsx b/src/components/ui/SourceRef.tsx
index 194f2c2..f363011 100644
--- a/src/components/ui/SourceRef.tsx
+++ b/src/components/ui/SourceRef.tsx
@@ -2,6 +2,7 @@ import { ChevronDown, FileText } from 'lucide-react'
 import { useId, useState } from 'react'
 import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
 import { cx } from '../../lib/cx'
+import { KeepYears } from './KeepYears'
 import { RawFields } from './RawFields'
 
 /** The filing reference attached to a figure. Opens the original record in place. */
@@ -21,23 +22,26 @@ export function SourceRef({ id, showDate = true }: { id: string; showDate?: bool
         aria-expanded={open}
         aria-controls={panelId}
         onClick={() => setOpen((value) => !value)}
-        className="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
+        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
       >
         <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
         <span className="sr-only">Source filing</span>
-        <span className="font-mono font-medium" translate="no">
+        <span className="min-w-0 font-mono font-medium wrap-anywhere" translate="no">
           {id}
         </span>
-        {showDate && <span>filed {first.filedLabel}</span>}
-        <ChevronDown aria-hidden="true" className={cx('size-3.5', open && 'rotate-180')} strokeWidth={1.6} />
+        {/* Together, so large text never leaves the arrow on a line by itself. */}
+        <span className="flex items-center gap-x-1.5">
+          {showDate && <span>filed {first.filedLabel}</span>}
+          <ChevronDown aria-hidden="true" className={cx('size-3.5 shrink-0', open && 'rotate-180')} strokeWidth={1.6} />
+        </span>
       </button>
-      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left">
+      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left wrap-break-word">
         {repeated && <p className="t-caption">{repeated}</p>}
         {rows.map((row) => (
           <div key={row.index}>
             <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
             <RawFields record={row.raw} />
-            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
+            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): <KeepYears text={inRupees(row) ?? ''} /></p>}
           </div>
         ))}
         <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
diff --git a/src/lib/useArrivals.ts b/src/lib/useArrivals.ts
index 5b2d072..89fefbe 100644
--- a/src/lib/useArrivals.ts
+++ b/src/lib/useArrivals.ts
@@ -1,4 +1,5 @@
 import { useEffect } from 'react'
+import { opensElsewhere } from './links'
 
 /*
  * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
@@ -21,11 +22,33 @@ export function useArrivals(selectYear: (year: string) => void) {
       if (scroll) target.scrollIntoView()
       if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
     }
+    /*
+     * A new tab takes its address from this one. The year is put there just long enough for the
+     * browser to read it, then taken back, so this page does not change.
+     */
+    // Two lends before the first is taken back must still restore the address as it was before either.
+    let beforeLend: string | null = null
+    const lendYear = (year: string) => {
+      beforeLend ??= window.location.href
+      const lent = new URL(window.location.href)
+      lent.searchParams.set('year', year)
+      window.history.replaceState(window.history.state, '', lent)
+      window.setTimeout(() => {
+        if (beforeLend !== null && window.location.href === lent.href) {
+          window.history.replaceState(window.history.state, '', beforeLend)
+          beforeLend = null
+        }
+      })
+    }
     const onClick = (event: MouseEvent) => {
       const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
       if (!link) return
       const href = link.getAttribute('href')!
       const year = link.getAttribute('data-year')
+      if (opensElsewhere(event)) {
+        if (year) lendYear(year)
+        return
+      }
       if (year) selectYear(year)
       if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
       reveal(href)
@@ -42,12 +65,16 @@ export function useArrivals(selectYear: (year: string) => void) {
       if (returnedTo !== window.location.hash) reveal(window.location.hash)
       returnedTo = null
     }
+    // A middle click does not fire "click".
+    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
     reveal(window.location.hash, true)
     document.addEventListener('click', onClick)
+    document.addEventListener('auxclick', onAuxClick)
     window.addEventListener('popstate', onPop)
     window.addEventListener('hashchange', onHash)
     return () => {
       document.removeEventListener('click', onClick)
+      document.removeEventListener('auxclick', onAuxClick)
       window.removeEventListener('popstate', onPop)
       window.removeEventListener('hashchange', onHash)
     }
diff --git a/src/styles/app.css b/src/styles/app.css
index 7ce9132..1bc34af 100644
--- a/src/styles/app.css
+++ b/src/styles/app.css
@@ -14,6 +14,8 @@
     }
   }
   body {
+    /* Only a word too long for its line, such as a very long filing ID, is ever broken. */
+    overflow-wrap: break-word;
     background: var(--color-page);
     color: var(--color-text-body);
     font-family: var(--font-sans);
=== src/components/ui/Amount.tsx
import { formatInrShort } from '../../lib/format'

/** A short rupee amount that keeps its unit beside it, and lets them part only when very large text leaves no room. */
export const Amount = ({ rupees }: { rupees: number }) => (
  <span className="inline-block whitespace-nowrap max-[14rem]:whitespace-normal">{formatInrShort(rupees).replace('\u00a0', ' ')}</span>
)
=== src/lib/links.ts
/** Ctrl, Shift, Cmd, Alt and middle clicks act on a link somewhere else, so this page should stay as it is. */
export const opensElsewhere = (event: { button: number; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; altKey: boolean }) =>
  event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey

/** An address as it was written. Browsers encode spaces and accents; one that cannot be decoded is left as it is. */
export const decodeHash = (hash: string) => {
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}
=== src/lib/useNearView.ts
import { useEffect, useRef, useState } from 'react'

/**
 * Becomes true once the element is within `margin` of the visible area, and stays true.
 * Without IntersectionObserver it is true at once, so nothing is left waiting.
 */
export function useNearView<T extends Element>(margin: string) {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (near || !element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: margin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [near, margin])

  return { ref, near }
}

```

---

### 2678. Tool result

*2026-12-26 20:28:26 IST · saved record 7288*

Tool: **Bash** · call `[TOOL_CALL_0891]`

<!-- copy line=7288 part=0.0 field="result" bytes=13388 fenced=1 -->
```text
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
-| 13-15 | Titles not yet provided | Not started |
+| 13 | Quality assurance, usability and regression testing | Delivered; awaiting approval, not committed |
+| 14 | Final polish, performance and deployment preparation | Delivered locally, with final corrections; awaiting approval. Not committed, not pushed, not deployed |
+| 15 | Titles not yet provided | Not started; Phase 15 on hold |
-- Missing for submission: brief review, deployment, README, device and screen reader testing
+- Missing for submission: brief review, deployment, device and screen reader testing
+
+## Phase 14 output
+
+Preparation for deployment. Nothing is deployed, committed, pushed or made public.
+
+- Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
+- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
+- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
+- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
+- Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
+- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
+- Privacy: private working notes were removed from all of Git history and from the current documents. Code, data, messages and dates in the five commits are unchanged; every commit id is new. No secrets, personal identifiers or local paths were found. The author and committer email in all five commits is now a GitHub no-reply address (docs/SECURITY_AND_PRIVACY_AUDIT.md)
+- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
+- `noindex` stays. Publishing the repository needs separate approval
+
+## Phase 13 output
+
+No new features, no redesign, no new dependencies. The data file, the calculations and the classifications are unchanged.
+
+Fixed
+- A loss could be split from its minus sign at the end of a line, so it read as a profit: the 2019-20 loss in the figures table, at every phone width
+- Ctrl, Shift or middle click on an in-page link also changed the current tab, or opened the wrong year in the new one
+- A link to an unknown filing left a wrong or stale message when the list was filtered
+- A very long filing address or ID widened the page; a filing ID with a space or accent would not have opened from its own link (no ID in this file is affected)
+- With 150 to 200% browser text on a phone, the page scrolled sideways by up to 140px and some text collided
+- Years such as 2020-21 could break at the hyphen across two lines
+- The missing year had no chart tooltip
+- Unnamed drawing layers inside the charts were exposed to assistive technology, and clicking a chart moved focus into it
+- The change table could not be scrolled by keyboard when large text made it overflow
+- check-story.mjs could read a value before the page had updated (fault in the test)
+
+Added
+- scripts/qa/check-figures.mjs: compares every figure on the page and the height of every bar with figures worked out separately from the raw file
+- tests/unit/links.test.ts, and new assertions in the journey, responsive and accessibility checks
+- src/components/ui/Amount.tsx, src/lib/links.ts
+
+First checks in Firefox, WebKit and Lighthouse. Details and limits: docs/RESPONSIVE_AND_ACCESSIBILITY.md
-- Not deployed; no README.
+- Not deployed.
+- Lighthouse mobile performance on the final build was 80 to 85 with the computer running slowly and 94 to 96 later (target 90). The lower range is accepted. Largest paint is 2.2 to 2.3s in all ten runs. See docs/PERFORMANCE_REPORT.md.
+- Two WebKit journey runs stopped early while other browsers were running. The stop itself was not reproduced and its cause is not established (docs/RESPONSIVE_AND_ACCESSIBILITY.md, "WebKit runs that stopped early").
+- `check-journeys.mjs` timed out once waiting for a chart, while other browsers were running. It has passed every time since; the cause was not reproduced.
+Phase 14 final corrections (26 Dec 2026, same page build as below): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Edge: journeys 151, responsive 105, story 77, figures 73, accessibility 52, preview 37 (development server); all passed. Firefox: journeys 150 of 151, figures 72 of 73. WebKit: journeys 148 of 150, figures 65 of 73. These failures are the same ones, from the test tools, as before. Lighthouse: mobile performance 94 to 96, desktop 100; accessibility and best practices 100; SEO 66 (deliberate noindex). Screenshots viewed: first screen and financial section at 390, 768 and 1280px. Real phone check: Not yet done. Windows Narrator check: Not yet done.
+
+Phase 14 (26 Dec 2026, final build): typecheck and lint clean; build succeeded; 158 unit tests passed; coverage of loaded files 85% statements, 86% branches, 85% lines; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged (ba2e47f2…dadff1c). Browser checks in Edge: responsive 105, journeys 151, story 77, accessibility 52, figures 73, preview 37 (development server); all passed. Firefox: figures 72 of 73 and journeys 150 of 151 (the one failure is Playwright's own console warning; figures failure is the stroke measurement, both as in Phase 13). WebKit: figures 65 of 73 (the table text issue) and journeys 148 of 150 on the completed run (middle-click, as in Phase 13). Two other WebKit runs stopped early during a click in the desktop "everything open" step (not reproduced in the completed runs; cause not established). Lighthouse 13.9.1, final build, Edge:
+
+Phase 13 (26 Dec 2026): typecheck and lint clean; 158 unit tests passed; coverage of loaded files 86% statements, lines and branches (88% before; code that only runs in a browser was added); build succeeded; audit verifier 74/74; npm audit found no vulnerabilities; data file SHA-256 unchanged. Browser checks passed in Edge: figures 73, responsive 105, accessibility 52, journeys 151, story 77 (production build), preview 37 (development server). Before the fixes one check failed (story, 76 of 77, the test fault above). The new assertions fail on the Phase 12 build. Lighthouse (final build): accessibility 100 and best practices 100 on desktop and mobile; performance 97 to 100 on desktop and 77 to 86 on mobile; SEO 58 (deliberate noindex). Real phone check: Not yet done. Windows Narrator check: Not yet done.
+
--- a/docs/ACCEPTANCE_CRITERIA.md
+++ b/docs/ACCEPTANCE_CRITERIA.md
-| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse not run |
-| U6 | Not measured | Layout shift was 0.003 or less in headless Edge; no Lighthouse run |
+| U5 | Partly | axe reports no violations for WCAG 2.2 A and AA; Lighthouse accessibility 100. Lighthouse mobile performance on the final build: 80 to 85 in one set of five runs, with the computer running slowly, and 94 to 96 in a later set (target 90). The target is **not met in every set**; the lower range is accepted for the submission |
+| U6 | Met in Lighthouse lab runs | Mobile LCP 2.2 to 2.3s in all ten final-build runs, under 2.5s; CLS 0.001. Simulated phone, not a real one |
-| R2 | Not met | Not deployed |
-| R3 | Not met | No README |
+| R2 | Not met | Not deployed. Vercel configuration is ready |
+| R3 | Met | `README.md`, written in Phase 14 |
--- a/docs/ASSIGNMENT_COMPLIANCE.md
+++ b/docs/ASSIGNMENT_COMPLIANCE.md
+Update, 26 December 2026: since that check a README has been written, Lighthouse has been run, and the page has been checked in Firefox and WebKit. Still outstanding: the brief, deployment, a real phone and a screen reader. The tables below are the original check.
+
--- a/docs/INTERACTION_SPECIFICATION.md
+++ b/docs/INTERACTION_SPECIFICATION.md
-An unknown year in the address is ignored and the latest year used. An unknown filing gets a message above the filing list.
+An unknown year in the address is ignored and the latest year used. An unknown filing gets a message above the filing list, which then shows all types; changing the filter clears the message.
+
+Ctrl, Shift, Alt, Cmd and middle clicks on in-page links are left to the browser. The current tab does not change.
--- a/docs/TECHNICAL_ARCHITECTURE.md
+++ b/docs/TECHNICAL_ARCHITECTURE.md
-| Unit (156) | parsing, rules, summary against an independent Python calculation, narrative, findings and record links, charts, evidence views, every field of every record damaged in turn, the whole page drawn to HTML with unusable data, format, colour contrast | `npm test` |
-| Coverage | of the files the tests load: 88% lines, 88% branches | `npx vitest run --coverage` |
+| Unit (158) | parsing, rules, summary against an independent Python calculation, narrative, findings and record links, charts, evidence views, every field of every record damaged in turn, the whole page drawn to HTML with unusable data, format, colour contrast | `npm test` |
+| Coverage | of the files the tests load: 86% lines, 86% branches | `npx vitest run --coverage` |
-| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, missing sources, the first screen at 320, 360, 375 and 390px, the preview page absent from the build | build, `npm run preview`, then `node scripts/qa/check-journeys.mjs` |
-| Browser: responsive | every agreed width, zoom sizes, text spacing, long values, tap areas, pinned panel | build, `npm run preview`, then `node scripts/qa/check-responsive.mjs` |
-| Browser: accessibility | axe, contrast, structure, names and states, keyboard, motion, forced colours | build, `npm run preview`, then `node scripts/qa/check-accessibility.mjs` |
+| Browser: figures | every figure shown for every year, the tables, the tooltips and the height of every bar, against figures worked out separately from the raw file | build, `npm run preview`, then `node scripts/qa/check-figures.mjs` |
+| Browser: journeys | nine visitor journeys on a desktop and a phone size, Back and Forward, direct links, links opened in a new tab or window, missing sources, the first screen at 320, 360, 375 and 390px, the preview page absent from the build | build, `npm run preview`, then `node scripts/qa/check-journeys.mjs` |
+| Browser: responsive | every agreed width, zoom sizes, text spacing, 200% text, long values, minus signs kept with their amounts, tap areas, pinned panel | build, `npm run preview`, then `node scripts/qa/check-responsive.mjs` |
+| Browser: accessibility | axe, contrast, structure, unnamed groups, names and states, keyboard, motion, forced colours | build, `npm run preview`, then `node scripts/qa/check-accessibility.mjs` |
-Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Not tested at all: Firefox, Safari, real devices, a screen reader, Lighthouse, printing.
+Unit coverage now includes the page components, which are drawn to HTML but not operated; their interactions are exercised only by the browser checks, which are run by hand and assert facts of the real dataset. Firefox, WebKit and Lighthouse were run once by hand in Phase 13 and are not part of these scripts. Not tested at all: Safari itself, real devices, a screen reader, printing.
-- **Not deployed, and no deployment configuration.** Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
+- **Not deployed.** `vercel.json` holds the build settings and three response headers for Vercel ([DEPLOYMENT.md](DEPLOYMENT.md)); `package.json` pins Node 24. Asset paths start at `/`, so hosting under a sub-folder needs Vite's `base` set and the two image paths changed.
-Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. No load-time or Lighthouse measurement has been made, and none on a real phone.
+Before Phase 11 everything repainted at once. Layout shift while loading was 0.003 or less at desktop and phone widths. Lighthouse (Phase 13): performance 97 to 100 on desktop, 77 to 86 on a simulated phone, below the target of 90. Phase 14: charts load as their area nears the screen, which roughly halved script evaluation on a phone; mobile performance is 80 to 85, still below 90 (see [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md)). Nothing was measured on a real phone.
-- A README and a deployment target.
-- Pin the Node version.
+- A deployment.
```

---

### 2679. Claude

*2026-12-26 20:28:32 IST · saved record 7291 · model claude-opus-5-6*

<!-- noreasoning line=7291 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2680. Claude

*2026-12-26 20:28:32 IST · saved record 7292 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7292 part=0 field="thinking" bytes=210 fenced=1 -->
```text
The scans came back clean, with only the audit's own description matching the path search. I'm now reading the full code diff, plus the test and new-document changes, and running the quick checks in parallel.


```

---

### 2681. Claude

*2026-12-26 20:28:32 IST · saved record 7293 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL_CALL_0892]`

`file_path`:

<!-- copy line=7293 part=0 field="input:file_path" bytes=117 fenced=1 -->
```text
[LOCAL_USER_PATH_REDACTED]\.claude\projects\[PROJECT_FOLDER]\[SESSION_IDENTIFIER_REDACTED]\tool-results\b98tc5hzt.txt
```

<!-- copy line=7293 part=0 field="input-rest" bytes=24 fenced=1 -->
```json
{
 "allow_large": true
}
```

---

### 2682. Tool result

*2026-12-26 20:28:33 IST · saved record 7294*

Tool: **Read** · call `[TOOL_CALL_0892]`

<!-- copy line=7294 part=0.0 field="result" bytes=59293 fenced=1 -->
```text
1	diff --git a/src/components/chart/MarginLine.tsx b/src/components/chart/MarginLine.tsx
2	index a345909..4a4a659 100644
3	--- a/src/components/chart/MarginLine.tsx
4	+++ b/src/components/chart/MarginLine.tsx
5	@@ -1,7 +1,8 @@
6	 import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
7	 import { formatPercent } from '../../lib/format'
8	+import { KeepYears } from '../ui/KeepYears'
9	 import { chart } from './chartTheme'
10	-import { asImage, axisWidth, statusNote, YearColumns, type BarDatum } from './YearBars'
11	+import { asImage, axisWidth, drawing, statusNote, YearColumns, type BarDatum } from './YearBars'
12	 
13	 type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }
14	 
15	@@ -35,50 +36,55 @@ export function MarginLine({ data, title, summary, selected, onSelect, syncId }:
16	         <span className="t-subtitle">{title}</span>
17	         <span className="t-caption">Profit as % of revenue</span>
18	       </figcaption>
19	-      <p className="t-small mt-1">{summary}</p>
20	+      <p className="t-small mt-1">
21	+        <KeepYears text={summary} />
22	+      </p>
23	       {chosen && (
24	         <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
25	-          {chosen.year}: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
26	+          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
27	           {statusNote(chosen)}
28	         </p>
29	       )}
30	       <div className="mt-3 h-48" {...asImage(title)}>
31	-        <ResponsiveContainer width="100%" height="100%">
32	-          <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
33	-            <CartesianGrid vertical={false} stroke={chart.grid} />
34	-            <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
35	-            {/* A band scale puts each point in the middle of the same column as the bars. */}
36	-            <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
37	-            <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
38	-            {data
39	-              .filter((point) => point.value === null)
40	-              .map((point) => (
41	-                <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
42	-              ))}
43	-            <ReferenceLine y={0} stroke="var(--color-line-input)" />
44	-            {canHover() && (
45	-              <Tooltip
46	-                content={({ active, payload, label }) => {
47	-                  const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
48	-                  if (!active || !point) return null
49	-                  return (
50	-                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
51	-                      <p className="text-muted">Year {point.year}</p>
52	-                      <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
53	-                      {point.detail?.map((line) => (
54	-                        <p key={line} className="t-num text-muted">
55	-                          {line}
56	-                        </p>
57	-                      ))}
58	-                    </div>
59	-                  )
60	-                }}
61	-              />
62	-            )}
63	-            <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
64	-            <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
65	-          </LineChart>
66	-        </ResponsiveContainer>
67	+        <div {...drawing}>
68	+          <ResponsiveContainer width="100%" height="100%">
69	+            <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
70	+              <CartesianGrid vertical={false} stroke={chart.grid} />
71	+              <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
72	+              {/* A band scale puts each point in the middle of the same column as the bars. */}
73	+              <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
74	+              <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
75	+              {data
76	+                .filter((point) => point.value === null)
77	+                .map((point) => (
78	+                  <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
79	+                ))}
80	+              <ReferenceLine y={0} stroke="var(--color-line-input)" />
81	+              {canHover() && (
82	+                <Tooltip
83	+                  filterNull={false}
84	+                  content={({ active, payload, label }) => {
85	+                    const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
86	+                    if (!active || !point) return null
87	+                    return (
88	+                      <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
89	+                        <p className="text-muted">Year {point.year}</p>
90	+                        <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
91	+                        {point.detail?.map((line) => (
92	+                          <p key={line} className="t-num text-muted">
93	+                            {line}
94	+                          </p>
95	+                        ))}
96	+                      </div>
97	+                    )
98	+                  }}
99	+                />
100	+              )}
101	+              <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
102	+              <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
103	+            </LineChart>
104	+          </ResponsiveContainer>
105	+        </div>
106	       </div>
107	     </figure>
108	   )
109	diff --git a/src/components/chart/YearBars.tsx b/src/components/chart/YearBars.tsx
110	index 0856c3f..78f8662 100644
111	--- a/src/components/chart/YearBars.tsx
112	+++ b/src/components/chart/YearBars.tsx
113	@@ -1,6 +1,7 @@
114	-import { useState } from 'react'
115	+import { useState, type MouseEvent } from 'react'
116	 import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, usePlotArea, XAxis, YAxis, ZIndexLayer, type BarShapeProps } from 'recharts'
117	 import { formatInrShort } from '../../lib/format'
118	+import { KeepYears } from '../ui/KeepYears'
119	 import { chart } from './chartTheme'
120	 
121	 export type BarDatum = {
122	@@ -40,6 +41,12 @@ export const statusNote = ({ flagged, revised }: BarDatum) => (flagged ? ', need
123	  */
124	 export const asImage = (title: string) => ({ role: 'img', 'aria-label': `${title} chart by financial year. The same figures are under “View as table”.` })
125	 
126	+/*
127	+ * The drawing inside that image. A click could focus one of its layers, so browsers list them all as
128	+ * unnamed groups. Nothing in it takes the keyboard, so it is hidden from screen readers and takes no focus.
129	+ */
130	+export const drawing = { className: 'h-full', 'aria-hidden': true, onMouseDown: (event: MouseEvent) => event.preventDefault() }
131	+
132	 /*
133	  * A full-height click target for each year. Recharts' own click state is empty when nothing was
134	  * hovered first, which is what a tap on a phone does.
135	@@ -123,68 +130,76 @@ export function YearBars({ data, title, tone, selected, onSelect, syncId, standa
136	         <span className="t-subtitle">{title}</span>
137	         <span className="t-caption">₹ crore, years ending March</span>
138	       </figcaption>
139	-      {summary && <p className="t-small mt-1">{summary}</p>}
140	+      {summary && (
141	+        <p className="t-small mt-1">
142	+          <KeepYears text={summary} />
143	+        </p>
144	+      )}
145	       {/* Answers a tap straight away, wherever the year panel happens to be. */}
146	       {chosen && (
147	         <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
148	-          {chosen.year}: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
149	+          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
150	           {statusNote(chosen)}
151	         </p>
152	       )}
153	       <div className="mt-3 h-56 md:h-64" {...(onSelect && asImage(title))}>
154	-        <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
155	-          <BarChart
156	-            data={plotted}
157	-            syncId={syncId}
158	-            accessibilityLayer={!onSelect}
159	-            style={onSelect && { cursor: 'pointer' }}
160	-            margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
161	-            <defs>
162	-              <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
163	-                <rect width="6" height="6" fill="var(--color-check-soft)" />
164	-                <rect width="3" height="6" fill={chart.flag} />
165	-              </pattern>
166	-            </defs>
167	-            <CartesianGrid vertical={false} stroke={chart.grid} />
168	-            {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
169	-            <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
170	-            <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
171	-            {data
172	-              .filter((point) => point.value === null)
173	-              .map((point) => (
174	-                <ReferenceArea
175	-                  key={point.year}
176	-                  x1={point.year}
177	-                  x2={point.year}
178	-                  fill="var(--color-surface)"
179	-                  stroke="var(--color-line-input)"
180	-                  strokeDasharray="4 3"
181	-                  label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
182	-                />
183	-              ))}
184	-            <ReferenceLine y={0} stroke="var(--color-line-input)" />
185	-            {canHover() && <Tooltip
186	-              cursor={{ fill: 'var(--color-surface-strong)' }}
187	-              content={({ active, payload }) => {
188	-                const point = payload?.[0]?.payload as BarDatum | undefined
189	-                if (!active || !point) return null
190	-                return (
191	-                  <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
192	-                    <p className="text-muted">Year {point.year}</p>
193	-                    <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
194	-                    {point.detail?.map((line) => (
195	-                      <p key={line} className="t-num text-muted">
196	-                        {line}
197	-                      </p>
198	-                    ))}
199	-                  </div>
200	-                )
201	-              }}
202	-            />}
203	-            <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
204	-            {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
205	-          </BarChart>
206	-        </ResponsiveContainer>
207	+        <div {...(onSelect ? drawing : { className: 'h-full' })}>
208	+          <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
209	+            <BarChart
210	+              data={plotted}
211	+              syncId={syncId}
212	+              accessibilityLayer={!onSelect}
213	+              style={onSelect && { cursor: 'pointer' }}
214	+              margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
215	+              <defs>
216	+                <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
217	+                  <rect width="6" height="6" fill="var(--color-check-soft)" />
218	+                  <rect width="3" height="6" fill={chart.flag} />
219	+                </pattern>
220	+              </defs>
221	+              <CartesianGrid vertical={false} stroke={chart.grid} />
222	+              {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
223	+              <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
224	+              <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
225	+              {data
226	+                .filter((point) => point.value === null)
227	+                .map((point) => (
228	+                  <ReferenceArea
229	+                    key={point.year}
230	+                    x1={point.year}
231	+                    x2={point.year}
232	+                    fill="var(--color-surface)"
233	+                    stroke="var(--color-line-input)"
234	+                    strokeDasharray="4 3"
235	+                    label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
236	+                  />
237	+                ))}
238	+              <ReferenceLine y={0} stroke="var(--color-line-input)" />
239	+              {canHover() && <Tooltip
240	+                // The missing year has no value, and still needs to say so.
241	+                filterNull={false}
242	+                cursor={{ fill: 'var(--color-surface-strong)' }}
243	+                content={({ active, payload }) => {
244	+                  const point = payload?.[0]?.payload as BarDatum | undefined
245	+                  if (!active || !point) return null
246	+                  return (
247	+                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
248	+                      <p className="text-muted">Year {point.year}</p>
249	+                      <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
250	+                      {point.detail?.map((line) => (
251	+                        <p key={line} className="t-num text-muted">
252	+                          {line}
253	+                        </p>
254	+                      ))}
255	+                    </div>
256	+                  )
257	+                }}
258	+              />}
259	+              <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
260	+              {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
261	+            </BarChart>
262	+          </ResponsiveContainer>
263	+        </div>
264	       </div>
265	       {/* Exceptions are written out, so they never depend on colour, hatching or hovering. */}
266	       {standalone && <>
267	diff --git a/src/components/story/Changes.tsx b/src/components/story/Changes.tsx
268	index 6b781da..b8ab677 100644
269	--- a/src/components/story/Changes.tsx
270	+++ b/src/components/story/Changes.tsx
271	@@ -1,4 +1,6 @@
272	+import { useCallback, useState } from 'react'
273	 import { story } from '../../data/story'
274	+import { KeepYears } from '../ui/KeepYears'
275	 
276	 const Filing = ({ id }: { id: string }) => (
277	   <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
278	@@ -9,6 +11,17 @@ const Filing = ({ id }: { id: string }) => (
279	 
280	 /* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
281	 export function Changes() {
282	+  // Only very large text makes the table wider than its space. It then scrolls inside this box, so
283	+  // the page never does, and only then is the box a named region that the keyboard can reach.
284	+  const [scrolls, setScrolls] = useState(false)
285	+  const watch = useCallback((box: HTMLDivElement) => {
286	+    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))
287	+    // The table is watched too: a larger text size can widen it without changing the box.
288	+    observer.observe(box)
289	+    observer.observe(box.querySelector('table')!)
290	+    return () => observer.disconnect()
291	+  }, [])
292	+
293	   return (
294	     <div className="mt-10">
295	       <h3 id="changes-title" className="t-subtitle">
296	@@ -17,35 +30,44 @@ export function Changes() {
297	       <p className="t-small mt-1 max-w-(--width-reading)">
298	         Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
299	       </p>
300	-      <table aria-labelledby="changes-title" className="t-small mt-3 w-full border-collapse">
301	-        <thead>
302	-          <tr className="border-b border-line-input text-left text-muted">
303	-            <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
304	-            <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
305	-            <th scope="col" className="py-2 font-medium">Profit</th>
306	-          </tr>
307	-        </thead>
308	-        <tbody>
309	-          {story.charts.changes.map((row) => (
310	-            <tr key={row.year} className="border-b border-line align-top">
311	-              <th scope="row" className="py-2 pr-3 text-left font-normal">
312	-                <span className="t-num block whitespace-nowrap">{row.year}</span>
313	-                <span className="flex flex-wrap gap-x-2 text-muted">
314	-                  {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
315	-                </span>
316	-              </th>
317	-              {row.revenue === null && row.profit === null ? (
318	-                <td colSpan={2} className="py-2 text-muted">Not compared. {row.revenueBlocked}.</td>
319	-              ) : (
320	-                <>
321	-                  <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? <span className="text-muted">Not compared. {row.revenueBlocked}.</span>}</td>
322	-                  <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
323	-                </>
324	-              )}
325	+      {/* `relative` keeps the screen-reader-only text inside the box; without it, that text widens the page. */}
326	+      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
327	+        <table aria-labelledby="changes-title" className="t-small w-full border-collapse">
328	+          <thead>
329	+            <tr className="border-b border-line-input text-left text-muted">
330	+              <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
331	+              <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
332	+              <th scope="col" className="py-2 font-medium">Profit</th>
333	             </tr>
334	-          ))}
335	-        </tbody>
336	-      </table>
337	+          </thead>
338	+          <tbody>
339	+            {story.charts.changes.map((row) => (
340	+              <tr key={row.year} className="border-b border-line align-top">
341	+                <th scope="row" className="py-2 pr-3 text-left font-normal">
342	+                  <span className="t-num block whitespace-nowrap">{row.year}</span>
343	+                  <span className="flex flex-wrap gap-x-2 text-muted">
344	+                    {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
345	+                  </span>
346	+                </th>
347	+                {row.revenue === null && row.profit === null ? (
348	+                  <td colSpan={2} className="py-2 text-muted">
349	+                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
350	+                  </td>
351	+                ) : (
352	+                  <>
353	+                    <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? (
354	+                        <span className="text-muted">
355	+                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
356	+                        </span>
357	+                      )}</td>
358	+                    <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
359	+                  </>
360	+                )}
361	+              </tr>
362	+            ))}
363	+          </tbody>
364	+        </table>
365	+      </div>
366	     </div>
367	   )
368	 }
369	diff --git a/src/components/story/Closing.tsx b/src/components/story/Closing.tsx
370	index 5812947..78cd29c 100644
371	--- a/src/components/story/Closing.tsx
372	+++ b/src/components/story/Closing.tsx
373	@@ -1,4 +1,5 @@
374	 import { story } from '../../data/story'
375	+import { opensElsewhere } from '../../lib/links'
376	 import { KeepYears } from '../ui/KeepYears'
377	 import { SourceList } from '../ui/SourceRef'
378	 import { Section } from './Section'
379	@@ -41,7 +42,13 @@ export function Closing() {
380	           <h3 className="t-subtitle mt-8">Before relying on the trend, check</h3>
381	           <Points items={checkFirst} />
382	           <p className="mt-3">
383	-            <a href="#checks" className="hit-area t-small font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
384	+            <a
385	+              href="#checks"
386	+              className="hit-area t-small font-medium"
387	+              onClick={(event) => {
388	+                if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
389	+              }}
390	+            >
391	               See the detail<span className="sr-only"> of what needs verification</span>
392	             </a>
393	           </p>
394	diff --git a/src/components/story/FiguresTable.tsx b/src/components/story/FiguresTable.tsx
395	index e194ceb..a3920c4 100644
396	--- a/src/components/story/FiguresTable.tsx
397	+++ b/src/components/story/FiguresTable.tsx
398	@@ -33,7 +33,7 @@ export function FiguresTable() {
399	             <tr key={year.year} className="border-b border-line align-top">
400	               <th scope="row" className="py-2 pr-3 text-left font-normal whitespace-nowrap">{year.year}</th>
401	               <td className="t-num py-2 pr-3 text-right text-ink">{money(year.revenue)}</td>
402	-              <td className="t-num py-2 pr-3 text-right text-ink">{money(year.profit)}</td>
403	+              <td className="t-num py-2 pr-3 text-right whitespace-nowrap text-ink">{money(year.profit)}</td>
404	               <td className="t-num py-2 pr-3 text-right text-ink">{year.margin === null ? none : formatPercent(year.margin)}</td>
405	               <td className="py-2 pr-3 font-mono text-xs">{year.filing ? (
406	                   <a href={`#filing-${year.filing}`} className="hit-area">
407	diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
408	index a2db337..cc3d9d3 100644
409	--- a/src/components/story/Filings.tsx
410	+++ b/src/components/story/Filings.tsx
411	@@ -3,6 +3,7 @@ import { useEffect, useState } from 'react'
412	 import { filingRows } from '../../data/filings'
413	 import { story } from '../../data/story'
414	 import { cx } from '../../lib/cx'
415	+import { decodeHash, opensElsewhere } from '../../lib/links'
416	 import { Select } from '../ui/Fields'
417	 import { FilingDetail } from './FilingDetail'
418	 import { Section } from './Section'
419	@@ -21,21 +22,24 @@ export function Filings() {
420	 
421	   // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
422	   useEffect(() => {
423	-    const show = (hash: string) => {
424	+    const show = (address: string) => {
425	+      const hash = decodeHash(address)
426	       const wanted = /^#(?:filing|row)-(.+)$/.exec(hash)?.[1]
427	       if (!wanted) return
428	       const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
429	       setUnknown(matches.length ? null : wanted)
430	-      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
431	+      // The message says every record is listed, so no filter may be left on.
432	       setType(ALL)
433	+      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
434	       setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
435	       setTarget({ index: matches.at(-1)!.index, at: Date.now() })
436	     }
437	     const onClick = (event: MouseEvent) => {
438	+      if (opensElsewhere(event)) return
439	       const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
440	       // A new address is handled on hashchange, after the browser has saved where the reader was.
441	       // Scrolling before that would break the Back button.
442	-      if (href && href === window.location.hash) show(href)
443	+      if (href && decodeHash(href) === decodeHash(window.location.hash)) show(href)
444	     }
445	     const onHash = () => show(window.location.hash)
446	     onHash()
447	@@ -67,7 +71,10 @@ export function Filings() {
448	     <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
449	       <div className="flex flex-wrap items-end justify-between gap-3">
450	         <div className="w-full max-w-64 print:hidden">
451	-          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
452	+          <Select label="Filing type" name="type" value={type} onChange={(event) => {
453	+            setType(event.target.value)
454	+            setUnknown(null)
455	+          }} options={types} />
456	         </div>
457	         <p role="status" className="t-caption">
458	           Showing {shown.length} of {filingRows.length} records
459	@@ -75,7 +82,7 @@ export function Filings() {
460	       </div>
461	 
462	       {unknown && (
463	-        <p role="alert" className="t-small mt-3 text-ink">
464	+        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
465	           There is no filing “{unknown}” in the supplied data. All records are listed below.
466	         </p>
467	       )}
468	@@ -99,13 +106,13 @@ export function Filings() {
469	                 aria-expanded={expanded}
470	                 aria-controls={`record-${row.index}`}
471	                 onClick={() => toggle(row.index)}
472	-                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(45%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
473	+                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
474	               >
475	                 <span className="t-num order-3 text-muted md:order-none md:text-body">
476	                   <span className="sr-only">Filed </span>
477	                   {row.filedLabel}
478	                 </span>
479	-                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
480	+                <span className="order-1 min-w-0 font-medium wrap-break-word text-ink md:order-none">{row.form}</span>
481	                 <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">
482	                   {row.financialYear ? (
483	                     <>
484	diff --git a/src/components/story/Header.tsx b/src/components/story/Header.tsx
485	index 2b4b3f3..fcc85a2 100644
486	--- a/src/components/story/Header.tsx
487	+++ b/src/components/story/Header.tsx
488	@@ -1,8 +1,8 @@
489	 export function Header() {
490	   return (
491	     <header className="border-b border-line">
492	-      <div className="container-page flex h-15 items-center gap-3">
493	-        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
494	+      <div className="container-page flex min-h-15 flex-wrap items-center gap-x-3 gap-y-1 py-2">
495	+        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto max-w-full object-contain object-left" />
496	         <span aria-hidden="true" className="h-5 w-px bg-line" />
497	         <span className="t-small font-medium text-ink">Company story</span>
498	       </div>
499	diff --git a/src/components/story/Money.tsx b/src/components/story/Money.tsx
500	index fc7f2e5..a7e8157 100644
501	--- a/src/components/story/Money.tsx
502	+++ b/src/components/story/Money.tsx
503	@@ -1,6 +1,7 @@
504	 import { lazy, memo, Suspense, useDeferredValue } from 'react'
505	 import { story } from '../../data/story'
506	 import { formatInrShort } from '../../lib/format'
507	+import { useNearView } from '../../lib/useNearView'
508	 import { KeepYears } from '../ui/KeepYears'
509	 import { SourceList } from '../ui/SourceRef'
510	 import { Changes } from './Changes'
511	@@ -13,19 +14,29 @@ import { YearPicker } from './YearPicker'
512	 // Redrawing three charts is the slow part of choosing a year, so it follows the year panel.
513	 const Charts = memo(lazy(() => import('./Charts')))
514	 
515	-function ChartPlaceholder() {
516	+// The same three frames as the charts, so the page does not move when they arrive.
517	+function ChartFrames() {
518	   return (
519	-    <div role="status" className="space-y-6">
520	-      <span className="sr-only">Loading charts…</span>
521	+    <div aria-hidden="true" className="space-y-8">
522	       {[0, 1, 2].map((i) => (
523	-        <div key={i} className="h-72 rounded-field bg-surface md:h-80" />
524	+        <div key={i} className="h-84 rounded-field bg-surface" />
525	       ))}
526	     </div>
527	   )
528	 }
529	 
530	+function ChartPlaceholder() {
531	+  return (
532	+    <div role="status">
533	+      <span className="sr-only">Loading charts…</span>
534	+      <ChartFrames />
535	+    </div>
536	+  )
537	+}
538	+
539	 export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
540	   const charted = useDeferredValue(selected)
541	+  const { ref: chartArea, near } = useNearView<HTMLDivElement>('700px 0px')
542	   const year = story.years.find((y) => y.year === selected) ?? story.years.at(-1)
543	   if (!year) {
544	     return (
545	@@ -35,6 +46,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
546	     )
547	   }
548	   const latestLabel = story.years.at(-1)!.year
549	+  // The charts' code is fetched only as the chart area nears the screen. The figures above it do not wait.
550	   const spoken =
551	     year.revenue === null || year.profit === null
552	       ? `${year.year}: no accounts in the data`
553	@@ -66,15 +78,21 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
554	         <div className="min-w-0 space-y-6">
555	           <YearPicker value={selected} onChange={onSelect} />
556	           <p className="t-caption">
557	-            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.
558	+            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means <KeepYears text={latestLabel} />.
559	           </p>
560	-          <ChartBoundary>
561	-            <Suspense fallback={<ChartPlaceholder />}>
562	-              <Charts selected={charted} onSelect={onSelect} />
563	-            </Suspense>
564	-          </ChartBoundary>
565	+          <div ref={chartArea} data-charts-gate>
566	+            <ChartBoundary>
567	+              {near ? (
568	+                <Suspense fallback={<ChartPlaceholder />}>
569	+                  <Charts selected={charted} onSelect={onSelect} />
570	+                </Suspense>
571	+              ) : (
572	+                <ChartFrames />
573	+              )}
574	+            </ChartBoundary>
575	+          </div>
576	         </div>
577	-        <div className="lg:sticky lg:top-4" data-panel>
578	+        <div className="min-w-0 lg:sticky lg:top-4" data-panel>
579	           {/* Keyed so a panel that had been scrolled starts again from the top. */}
580	           <YearPanel key={year.year} year={year} />
581	         </div>
582	diff --git a/src/components/story/Opening.tsx b/src/components/story/Opening.tsx
583	index af6c304..59d07d5 100644
584	--- a/src/components/story/Opening.tsx
585	+++ b/src/components/story/Opening.tsx
586	@@ -3,8 +3,11 @@ import type { ReactNode } from 'react'
587	 import { companyName } from '../../data/filings'
588	 import { story } from '../../data/story'
589	 import { cx } from '../../lib/cx'
590	-import { formatDate, formatInrShort } from '../../lib/format'
591	+import { formatDate } from '../../lib/format'
592	+import { opensElsewhere } from '../../lib/links'
593	+import { Amount } from '../ui/Amount'
594	 import { Badge } from '../ui/Badge'
595	+import { KeepYears } from '../ui/KeepYears'
596	 import { SourceList, SourceRef } from '../ui/SourceRef'
597	 
598	 function Answer({ icon: Icon, label, text, className, children }: { icon: LucideIcon; label: string; text: string; className?: string; children?: ReactNode }) {
599	@@ -15,7 +18,9 @@ function Answer({ icon: Icon, label, text, className, children }: { icon: Lucide
600	         {label}
601	       </dt>
602	       <dd className="mt-2">
603	-        <p className="text-ink">{text}</p>
604	+        <p className="text-ink">
605	+          <KeepYears text={text} />
606	+        </p>
607	         {children && <div className="mt-3">{children}</div>}
608	       </dd>
609	     </div>
610	@@ -25,7 +30,13 @@ function Answer({ icon: Icon, label, text, className, children }: { icon: Lucide
611	 /* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
612	 function ChecksLink() {
613	   return (
614	-    <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
615	+    <a
616	+      href="#checks"
617	+      className="hit-area text-sm font-medium"
618	+      onClick={(event) => {
619	+        if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
620	+      }}
621	+    >
622	       See what needs verification
623	     </a>
624	   )
625	@@ -47,9 +58,9 @@ export function Opening() {
626	         {revenue !== null && profit !== null && (
627	           <>
628	             <p className="t-display mt-8 max-w-3xl md:mt-10">
629	-              In {year} it {profit >= 0 ? 'made' : 'lost'} <span className="whitespace-nowrap">{formatInrShort(Math.abs(profit))}</span>
630	+              In <span className="whitespace-nowrap max-[10.3rem]:whitespace-normal">{year}</span> it {profit >= 0 ? 'made' : 'lost'} <Amount rupees={Math.abs(profit)} />
631	               {profit >= 0 ? ' profit on ' : ' on '}
632	-              <span className="whitespace-nowrap">{formatInrShort(revenue)}</span> of revenue.
633	+              <Amount rupees={revenue} /> of revenue.
634	             </p>
635	             <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
636	               {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
637	@@ -62,7 +73,9 @@ export function Opening() {
638	         <div className="mt-4 flex items-start gap-2 md:hidden">
639	           <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
640	           <div className="min-w-0">
641	-            <p className="text-ink">{headline.records}</p>
642	+            <p className="text-ink">
643	+              <KeepYears text={headline.records} />
644	+            </p>
645	             <ChecksLink />
646	           </div>
647	         </div>
648	diff --git a/src/components/story/RecordMap.tsx b/src/components/story/RecordMap.tsx
649	index fe659c5..8355d9e 100644
650	--- a/src/components/story/RecordMap.tsx
651	+++ b/src/components/story/RecordMap.tsx
652	@@ -77,7 +77,7 @@ export function RecordMap() {
653	         <tbody>
654	           {years.map((y, i) => (
655	             <tr key={y.year}>
656	-              <th scope="row" className="t-small t-num text-left font-normal">{y.year}</th>
657	+              <th scope="row" className="t-small t-num text-left font-normal min-[12rem]:whitespace-nowrap">{y.year}</th>
658	               {recordMap.map((row) => (
659	                 <td key={row.label} className="p-0.5">
660	                   <Mark cell={row.cells[i]!} label={row.label} />
661	diff --git a/src/components/story/Section.tsx b/src/components/story/Section.tsx
662	index 8c04d0f..d19533e 100644
663	--- a/src/components/story/Section.tsx
664	+++ b/src/components/story/Section.tsx
665	@@ -1,5 +1,6 @@
666	 import type { ReactNode } from 'react'
667	 import { cx } from '../../lib/cx'
668	+import { KeepYears } from '../ui/KeepYears'
669	 
670	 export function Section({
671	   id,
672	@@ -22,7 +23,7 @@ export function Section({
673	         <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
674	           {title}
675	         </h2>
676	-        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
677	+        {intro && <p className="mt-2 max-w-(--width-reading)">{typeof intro === 'string' ? <KeepYears text={intro} /> : intro}</p>}
678	         <div className="mt-6">{children}</div>
679	       </div>
680	     </section>
681	diff --git a/src/components/story/Timeline.tsx b/src/components/story/Timeline.tsx
682	index 25a846e..9bebdb5 100644
683	--- a/src/components/story/Timeline.tsx
684	+++ b/src/components/story/Timeline.tsx
685	@@ -38,21 +38,26 @@ function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon
686	 
687	 function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
688	   return (
689	-    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
690	-      <span className="mt-2">
691	+    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden max-[11rem]:before:hidden sm:gap-4">
692	+      {/* Very large text on a narrow phone needs the whole width; the category is also written in words. */}
693	+      <span className="mt-2 max-[11rem]:hidden">
694	         <Marker category={event.category} icon={icons[event.kind]} />
695	       </span>
696	       <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
697	         <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
698	-          <span className="min-w-0 flex-1">
699	+          <span className="min-w-0 flex-1 wrap-anywhere">
700	             <span className="t-caption block">
701	-              {categories[event.category].word}. {event.when}
702	+              {categories[event.category].word}. <KeepYears text={event.when} />
703	             </span>
704	             <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
705	-              <span className="font-semibold text-ink">{event.title}</span>
706	+              <span className="font-semibold text-ink">
707	+                <KeepYears text={event.title} />
708	+              </span>
709	               {event.status && <StatusBadge status={event.status} />}
710	             </span>
711	-            <span className="t-small mt-1 block">{event.what}</span>
712	+            <span className="t-small mt-1 block">
713	+              <KeepYears text={event.what} />
714	+            </span>
715	           </span>
716	           <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
717	         </summary>
718	@@ -60,12 +65,16 @@ function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
719	           <dl className="space-y-3">
720	             <div>
721	               <dt className="t-small font-semibold text-ink">Why it matters</dt>
722	-              <dd className="t-small">{event.why}</dd>
723	+              <dd className="t-small">
724	+                <KeepYears text={event.why} />
725	+              </dd>
726	             </div>
727	             {event.context && (
728	               <div>
729	                 <dt className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</dt>
730	-                <dd className="t-small">{event.context}</dd>
731	+                <dd className="t-small">
732	+                  <KeepYears text={event.context} />
733	+                </dd>
734	               </div>
735	             )}
736	           </dl>
737	@@ -83,7 +92,9 @@ function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: Readonl
738	         {chapter.title}
739	       </h3>
740	       <p className="t-small mt-1 text-muted">
741	-        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
742	+        <span className="t-num">
743	+          <KeepYears text={chapter.period} />.
744	+        </span> <KeepYears text={chapter.intro} />
745	       </p>
746	       <div className="mt-2">
747	         <SourceList ids={chapter.sources} showDate={false} />
748	@@ -139,7 +150,7 @@ export function Timeline() {
749	             </a>
750	           ))}
751	         </nav>
752	-        <div className="flex gap-2">
753	+        <div className="flex flex-wrap gap-2">
754	           <Button variant="ghost" onClick={() => setAll(true)}>
755	             Open all<span className="sr-only"> entries</span>
756	           </Button>
757	diff --git a/src/components/story/YearPanel.tsx b/src/components/story/YearPanel.tsx
758	index 4bfc3d0..803e589 100644
759	--- a/src/components/story/YearPanel.tsx
760	+++ b/src/components/story/YearPanel.tsx
761	@@ -1,8 +1,10 @@
762	 import { story } from '../../data/story'
763	 import type { YearView } from '../../services/narrative/types'
764	-import { formatInrExact, formatInrShort, formatPercent } from '../../lib/format'
765	+import { formatInrExact, formatPercent } from '../../lib/format'
766	+import { Amount } from '../ui/Amount'
767	 import { StatusBadge } from '../ui/Badge'
768	 import { Card } from '../ui/Card'
769	+import { KeepYears } from '../ui/KeepYears'
770	 import { SourceRef } from '../ui/SourceRef'
771	 
772	 export function YearPanel({ year }: { year: YearView }) {
773	@@ -25,13 +27,17 @@ export function YearPanel({ year }: { year: YearView }) {
774	         <dl className="mt-4 flex flex-wrap gap-4 *:flex-[1_1_7rem] lg:grid lg:grid-cols-1">
775	           <div>
776	             <dt className="t-small text-muted">Revenue</dt>
777	-            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
778	+            <dd className="t-title t-num">
779	+              <Amount rupees={revenue} />
780	+            </dd>
781	             <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
782	             {filedAs(asFiled?.revenue)}
783	           </div>
784	           <div>
785	             <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
786	-            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>{formatInrShort(Math.abs(profit))}</dd>
787	+            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>
788	+              <Amount rupees={Math.abs(profit)} />
789	+            </dd>
790	             <dd className="t-small t-num">{formatInrExact(profit)}</dd>
791	             {filedAs(asFiled?.profit)}
792	           </div>
793	@@ -44,7 +50,9 @@ export function YearPanel({ year }: { year: YearView }) {
794	         <p className="t-title mt-4 text-muted!">No figures</p>
795	       )}
796	 
797	-      <p className="t-small mt-4 text-ink">{year.sentence}</p>
798	+      <p className="t-small mt-4 text-ink">
799	+        <KeepYears text={year.sentence} />
800	+      </p>
801	 
802	       {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
803	         <details className="mt-3">
804	diff --git a/src/components/story/YearPicker.tsx b/src/components/story/YearPicker.tsx
805	index 7f2d390..6450a5b 100644
806	--- a/src/components/story/YearPicker.tsx
807	+++ b/src/components/story/YearPicker.tsx
808	@@ -3,9 +3,9 @@ import { cx } from '../../lib/cx'
809	 
810	 export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
811	   return (
812	-    <fieldset className="print:hidden">
813	+    <fieldset className="min-w-0 print:hidden">
814	       <legend className="t-small font-semibold text-ink">Choose a year</legend>
815	-      <div className="mt-2 grid grid-cols-5 gap-1 md:grid-cols-9">
816	+      <div className="mt-2 grid grid-cols-5 gap-1 max-[14rem]:grid-cols-3 md:grid-cols-9">
817	         {story.years.map((year) => (
818	           <label
819	             key={year.year}
820	diff --git a/src/components/ui/Badge.tsx b/src/components/ui/Badge.tsx
821	index e17752a..0d374ca 100644
822	--- a/src/components/ui/Badge.tsx
823	+++ b/src/components/ui/Badge.tsx
824	@@ -12,7 +12,7 @@ const tones = {
825	 
826	 export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
827	   return (
828	-    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 text-xs font-medium whitespace-nowrap', tones[tone])}>
829	+    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 py-0.5 text-xs font-medium', tones[tone])}>
830	       {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
831	       {children}
832	     </span>
833	diff --git a/src/components/ui/KeepYears.tsx b/src/components/ui/KeepYears.tsx
834	index 9b8ecd1..925034f 100644
835	--- a/src/components/ui/KeepYears.tsx
836	+++ b/src/components/ui/KeepYears.tsx
837	@@ -1,6 +1,7 @@
838	-/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
839	+/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen, and an amount from
840	+   parting from its minus sign, which would make a loss read as a profit. */
841	 export function KeepYears({ text }: { text: string }) {
842	-  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
843	+  return text.split(/(\d{4}-\d{2}|−₹?\d[\d,.]*)/).map((part, index) =>
844	     index % 2 === 1 ? (
845	       <span key={index} className="whitespace-nowrap">
846	         {part}
847	diff --git a/src/components/ui/RawFields.tsx b/src/components/ui/RawFields.tsx
848	index 489b5e0..c28d07c 100644
849	--- a/src/components/ui/RawFields.tsx
850	+++ b/src/components/ui/RawFields.tsx
851	@@ -1,10 +1,10 @@
852	 /** A filing record exactly as it appears in the source file. */
853	 export function RawFields({ record }: { record: object }) {
854	   return (
855	-    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
856	+    <dl className="mt-2 grid grid-cols-[minmax(0,max-content)_minmax(6ch,1fr)] gap-x-4 gap-y-1 text-xs">
857	       {Object.entries(record).map(([key, value]) => (
858	         <div key={key} className="col-span-2 grid grid-cols-subgrid">
859	-          <dt className="font-mono text-muted" translate="no">
860	+          <dt className="font-mono wrap-anywhere text-muted" translate="no">
861	             {key}
862	           </dt>
863	           <dd className="font-mono wrap-anywhere text-ink">{JSON.stringify(value)}</dd>
864	diff --git a/src/components/ui/SourceRef.tsx b/src/components/ui/SourceRef.tsx
865	index 194f2c2..f363011 100644
866	--- a/src/components/ui/SourceRef.tsx
867	+++ b/src/components/ui/SourceRef.tsx
868	@@ -2,6 +2,7 @@ import { ChevronDown, FileText } from 'lucide-react'
869	 import { useId, useState } from 'react'
870	 import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
871	 import { cx } from '../../lib/cx'
872	+import { KeepYears } from './KeepYears'
873	 import { RawFields } from './RawFields'
874	 
875	 /** The filing reference attached to a figure. Opens the original record in place. */
876	@@ -21,23 +22,26 @@ export function SourceRef({ id, showDate = true }: { id: string; showDate?: bool
877	         aria-expanded={open}
878	         aria-controls={panelId}
879	         onClick={() => setOpen((value) => !value)}
880	-        className="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
881	+        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
882	       >
883	         <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
884	         <span className="sr-only">Source filing</span>
885	-        <span className="font-mono font-medium" translate="no">
886	+        <span className="min-w-0 font-mono font-medium wrap-anywhere" translate="no">
887	           {id}
888	         </span>
889	-        {showDate && <span>filed {first.filedLabel}</span>}
890	-        <ChevronDown aria-hidden="true" className={cx('size-3.5', open && 'rotate-180')} strokeWidth={1.6} />
891	+        {/* Together, so large text never leaves the arrow on a line by itself. */}
892	+        <span className="flex items-center gap-x-1.5">
893	+          {showDate && <span>filed {first.filedLabel}</span>}
894	+          <ChevronDown aria-hidden="true" className={cx('size-3.5 shrink-0', open && 'rotate-180')} strokeWidth={1.6} />
895	+        </span>
896	       </button>
897	-      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left">
898	+      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left wrap-break-word">
899	         {repeated && <p className="t-caption">{repeated}</p>}
900	         {rows.map((row) => (
901	           <div key={row.index}>
902	             <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
903	             <RawFields record={row.raw} />
904	-            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
905	+            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): <KeepYears text={inRupees(row) ?? ''} /></p>}
906	           </div>
907	         ))}
908	         <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
909	diff --git a/src/lib/useArrivals.ts b/src/lib/useArrivals.ts
910	index 5b2d072..89fefbe 100644
911	--- a/src/lib/useArrivals.ts
912	+++ b/src/lib/useArrivals.ts
913	@@ -1,4 +1,5 @@
914	 import { useEffect } from 'react'
915	+import { opensElsewhere } from './links'
916	 
917	 /*
918	  * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
919	@@ -21,11 +22,33 @@ export function useArrivals(selectYear: (year: string) => void) {
920	       if (scroll) target.scrollIntoView()
921	       if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
922	     }
923	+    /*
924	+     * A new tab takes its address from this one. The year is put there just long enough for the
925	+     * browser to read it, then taken back, so this page does not change.
926	+     */
927	+    // Two lends before the first is taken back must still restore the address as it was before either.
928	+    let beforeLend: string | null = null
929	+    const lendYear = (year: string) => {
930	+      beforeLend ??= window.location.href
931	+      const lent = new URL(window.location.href)
932	+      lent.searchParams.set('year', year)
933	+      window.history.replaceState(window.history.state, '', lent)
934	+      window.setTimeout(() => {
935	+        if (beforeLend !== null && window.location.href === lent.href) {
936	+          window.history.replaceState(window.history.state, '', beforeLend)
937	+          beforeLend = null
938	+        }
939	+      })
940	+    }
941	     const onClick = (event: MouseEvent) => {
942	       const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
943	       if (!link) return
944	       const href = link.getAttribute('href')!
945	       const year = link.getAttribute('data-year')
946	+      if (opensElsewhere(event)) {
947	+        if (year) lendYear(year)
948	+        return
949	+      }
950	       if (year) selectYear(year)
951	       if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
952	       reveal(href)
953	@@ -42,12 +65,16 @@ export function useArrivals(selectYear: (year: string) => void) {
954	       if (returnedTo !== window.location.hash) reveal(window.location.hash)
955	       returnedTo = null
956	     }
957	+    // A middle click does not fire "click".
958	+    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
959	     reveal(window.location.hash, true)
960	     document.addEventListener('click', onClick)
961	+    document.addEventListener('auxclick', onAuxClick)
962	     window.addEventListener('popstate', onPop)
963	     window.addEventListener('hashchange', onHash)
964	     return () => {
965	       document.removeEventListener('click', onClick)
966	+      document.removeEventListener('auxclick', onAuxClick)
967	       window.removeEventListener('popstate', onPop)
968	       window.removeEventListener('hashchange', onHash)
969	     }
970	diff --git a/src/styles/app.css b/src/styles/app.css
971	index 7ce9132..1bc34af 100644
972	--- a/src/styles/app.css
973	+++ b/src/styles/app.css
974	@@ -14,6 +14,8 @@
975	     }
976	   }
977	   body {
978	+    /* Only a word too long for its line, such as a very long filing ID, is ever broken. */
979	+    overflow-wrap: break-word;
980	     background: var(--color-page);
981	     color: var(--color-text-body);
982	     font-family: var(--font-sans);
983	=== src/components/ui/Amount.tsx
984	import { formatInrShort } from '../../lib/format'
985	
986	/** A short rupee amount that keeps its unit beside it, and lets them part only when very large text leaves no room. */
987	export const Amount = ({ rupees }: { rupees: number }) => (
988	  <span className="inline-block whitespace-nowrap max-[14rem]:whitespace-normal">{formatInrShort(rupees).replace('\u00a0', ' ')}</span>
989	)
990	=== src/lib/links.ts
991	/** Ctrl, Shift, Cmd, Alt and middle clicks act on a link somewhere else, so this page should stay as it is. */
992	export const opensElsewhere = (event: { button: number; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; altKey: boolean }) =>
993	  event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
994	
995	/** An address as it was written. Browsers encode spaces and accents; one that cannot be decoded is left as it is. */
996	export const decodeHash = (hash: string) => {
997	  try {
998	    return decodeURIComponent(hash)
999	  } catch {
1000	    return hash
1001	  }
1002	}
1003	=== src/lib/useNearView.ts
1004	import { useEffect, useRef, useState } from 'react'
1005	
1006	/**
1007	 * Becomes true once the element is within `margin` of the visible area, and stays true.
1008	 * Without IntersectionObserver it is true at once, so nothing is left waiting.
1009	 */
1010	export function useNearView<T extends Element>(margin: string) {
1011	  const ref = useRef<T>(null)
1012	  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
1013	
1014	  useEffect(() => {
1015	    const element = ref.current
1016	    if (near || !element) return
1017	    const observer = new IntersectionObserver(
1018	      (entries) => {
1019	        if (entries.some((entry) => entry.isIntersecting)) {
1020	          setNear(true)
1021	          observer.disconnect()
1022	        }
1023	      },
1024	      { rootMargin: margin },
1025	    )
1026	    observer.observe(element)
1027	    return () => observer.disconnect()
1028	  }, [near, margin])
1029	
1030	  return { ref, near }
1031	}
1032	
```

---

### 2683. Claude

*2026-12-26 20:28:33 IST · saved record 7295 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0893]`

<!-- copy line=7295 part=0 field="input-rest" bytes=143 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT_FOLDER]\" && git diff -- scripts | grep '^[-+]' | cut -c1-420",
 "description": "Read the browser check changes"
}
```

---

### 2684. Claude

*2026-12-26 20:28:34 IST · saved record 7296 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0894]`

`command`:

<!-- copy line=7296 part=0 field="input:command" bytes=240 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && head -30 scripts/qa/check-figures.mjs | cut -c1-200; cat tests/unit/links.test.ts; sed -n 1,75p docs/SECURITY_AND_PRIVACY_AUDIT.md; sed -n 1,60p README.md; grep -nE '\b(you|your)\b' docs/*.md README.md | cut -c1-190
```

<!-- copy line=7296 part=0 field="input-rest" bytes=79 fenced=1 -->
```json
{
 "description": "Read the new documents and tests as a public reader would"
}
```

---

### 2685. Claude

*2026-12-26 20:28:37 IST · saved record 7297 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0895]`

`command`:

<!-- copy line=7297 part=0 field="input:command" bytes=464 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && T=$(mktemp -d) && (npm run typecheck >$T/type 2>&1; echo "typecheck $?" >>$T/r) & cd "[PROJECT_FOLDER]"; (npm run lint >/dev/null 2>&1; echo "lint $?") & (npx vitest run 2>&1 | grep -E 'Tests |Test Files') & (python scripts/audit/verify.py | tail -1) & (npm audit 2>&1 | tail -1) & wait; npm run build 2>&1 | tail -2; ls dist/assets | grep -E '^index-.*js|Charts'; npx tsc -b; echo "typecheck exit $?"; git status --porcelain -uall | wc -l
```

<!-- copy line=7297 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "Run the quick checks side by side before committing"
}
```

---

### 2686. Tool result

*2026-12-26 20:28:37 IST · saved record 7305*

Tool: **Bash** · call `[TOOL_CALL_0893]`

<!-- copy line=7305 part=0.0 field="result" bytes=9360 fenced=1 -->
```text
--- a/scripts/qa/check-accessibility.mjs
+++ b/scripts/qa/check-accessibility.mjs
-  await page.locator('#money .recharts-surface').nth(2).waitFor()
+  await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
+  // The charts redraw a moment after the year panel, so wait for them before reading.
+  await page.locator('#money [data-readout]', { hasText: '2021-22' }).nth(2).waitFor({ timeout: 5000 }).catch(() => {})
+// 7. Charts: each is one named image. Its drawing is hidden, so Recharts' layers are not announced as
+// unnamed groups, and a click on a column does not move keyboard focus into the chart.
+{
+  const page = await load()
+  const cdp = await page.context().newCDPSession(page)
+  const nodes = (await cdp.send('Accessibility.getFullAXTree')).nodes.filter((n) => !n.ignored)
+  // Native <details> disclosures are exposed as unnamed groups; each has a named summary. Anything else is a layer.
+  const unnamed = []
+  for (const n of nodes.filter((n) => n.role?.value === 'group' && !(n.name?.value ?? '').trim())) {
+    const { node } = await cdp.send('DOM.describeNode', { backendNodeId: n.backendDOMNodeId })
+    if (node.nodeName !== 'DETAILS') unnamed.push(node.nodeName)
+  }
+  report(unnamed.length === 0, `no unnamed group other than a native disclosure (${unnamed.length} found)`)
+  const charts = nodes.filter((n) => ['image', 'img'].includes(n.role?.value) && /chart by financial year/.test(n.name?.value ?? '')).length
+  report(charts === 3, `each chart is one named image (${charts} of 3)`)
+  await page.locator('#money rect[data-year="2022-23"]').first().click()
+  const inChart = await page.evaluate(() => !!document.activeElement?.closest('#money figure'))
+  report(!inChart, 'a click on a chart column leaves focus off the chart')
+  await close(page)
+}
+
+// 8. The change table is a scrolling region, named and reachable by keyboard, only when it overflows.
+for (const [width, height, standard] of [[1280, 800, 16], [390, 844, 16], [390, 844, 32]]) {
+  const page = await load(width, height)
+  if (standard !== 16) await (await page.context().newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard, fixed: Math.round((standard * 13) / 16) } })
+  await page.waitForTimeout(300)
+  const box = page.locator('table[aria-labelledby="changes-title"]').locator('xpath=..')
+  const label = `${width}px, text ${(standard / 16) * 100}%`
+  if (await box.evaluate((el) => el.scrollWidth > el.clientWidth)) {
+    report((await box.getAttribute('role')) === 'region' && (await box.getAttribute('tabindex')) === '0', `${label}: the overflowing change table is a focusable region`)
+    await box.focus()
+    await page.keyboard.press('ArrowRight')
+    await page.waitForTimeout(300)
+    report((await box.evaluate((el) => el.scrollLeft)) > 0, `${label}: arrow keys scroll it`)
+  } else {
+    report((await box.getAttribute('role')) === null, `${label}: a change table that fits is not a region`)
+  }
+  await close(page)
+}
+
--- a/scripts/qa/check-journeys.mjs
+++ b/scripts/qa/check-journeys.mjs
-    await page.locator('#money .recharts-surface').nth(2).waitFor()
+    // The chart area is scrolled into view so its code loads on a phone, then the reader's place (including a #hash target) is restored.
+    const place = await page.evaluate(() => window.scrollY)
+    await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
+    await page.evaluate((y) => window.scrollTo(0, y), place)
+  // Ctrl, Shift and middle clicks open a new tab and leave this one where it was.
+  if (!phone) {
+    for (const how of ['Control', 'Shift', 'middle']) {
+      page = await open()
+      await press(finding(page, 'missing-year').locator('summary'))
+      const toCharts = finding(page, 'missing-year').getByRole('link', { name: /See 2020.21 in the charts/ })
+      const startYear = await panel(page)
+      const popup = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)
+      await toCharts.click(how === 'middle' ? { button: 'middle' } : { modifiers: [how] })
+      const opened = await popup
+      await settle(page)
+      check((await panel(page)) === startYear && !new URL(page.url()).searchParams.has('year'), `${how}-click leaves this tab on ${startYear}`)
+      check(opened !== null, `${how}-click opens a new tab`)
+      if (opened) {
+        await opened.waitForLoadState('networkidle')
+        const shown = await opened.locator('#money [data-panel] h3').first().textContent({ timeout: 10000 }).catch(() => '')
+        check(shown === '2020-21', `and that tab shows 2020-21 (${shown})`)
+        await opened.close()
+      }
+      await page.close()
+    }
+  }
+
+  // A filter chosen before an unknown link must not hide records under a message that says all are listed.
+  page = await open(`${url}#filing-S9999`)
+  await settle(page)
+  await page.getByLabel('Filing type').selectOption({ index: 1 })
+  check((await page.locator('#filings [role="alert"]').count()) === 0, 'choosing a filing type clears the "no filing" message')
+  await page.evaluate(() => (location.hash = '#filing-S9998'))
+  await settle(page)
+  const [shownCount, totalCount] = (await page.locator('#filings p[role="status"]').first().innerText()).match(/\d+/g).map(Number)
+  check((await page.getByLabel('Filing type').inputValue()) === 'All types' && shownCount === totalCount, `another unknown link lists every record again (${shownCount} of ${totalCount})`)
+  await page.close()
+
+  // Browsers encode some characters in an address; the record must still be found.
+  page = await open(`${url}#filing-S%31204`)
+  await settle(page)
+  check((await openRecords(page).count()) === 1 && (await focusedText(page)).includes('S1204'), 'an encoded filing address opens its record')
+  await page.close()
+
+  // A very long ID in the address must wrap, not widen the page.
+  page = await open(`${url}#filing-${'S'.repeat(200)}`)
+  await settle(page)
+  await noSideScroll(page, 'a 200-character filing ID in the address')
+  check((await page.locator('#filings [role="alert"]').count()) === 1, 'and it is still reported as not in the data')
+  await page.close()
+
+  await broken.locator('[data-charts-gate]').scrollIntoViewIfNeeded()
+  await broken.getByText('The chart could not load. Here are the figures.').waitFor({ timeout: 15000 }).catch(() => {})
--- a/scripts/qa/check-responsive.mjs
+++ b/scripts/qa/check-responsive.mjs
-  await page.locator('#money .recharts-surface').nth(2).waitFor()
+  await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(2).waitFor()
+/* A minus sign left at the end of a line, away from its amount: the loss would read as a profit. */
+const strayMinus = (page) =>
+  page.evaluate(() => {
+    const stray = []
+    let signs = 0
+    const box = (node, at) => {
+      const range = document.createRange()
+      range.setStart(node, at)
+      range.setEnd(node, at + 1)
+      return range.getBoundingClientRect()
+    }
+    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
+    while (texts.nextNode()) {
+      const node = texts.currentNode
+      for (const { index } of node.data.matchAll(/−(?=.)/g)) {
+        if (node.parentElement.closest('svg, .sr-only') || !box(node, index).width) continue
+        signs++
+        if (box(node, index + 1).top > box(node, index).top + 3) stray.push(node.data.slice(index, index + 12))
+      }
+    }
+    return { signs, stray }
+  })
+
+  const { signs, stray } = await strayMinus(page)
+  report(signs > 0 && !stray.length, `${label}: all ${signs} minus signs stay with their amounts ${stray.slice(0, 3).join('; ')}`)
+    document.querySelector('#money [data-panel] button span[translate="no"]').textContent = long + long
+// Very large browser text (200%) must not widen a phone's page, whether closed or open.
+for (const [width, height] of [[320, 568], [390, 844]]) {
+  const { page, context } = await load(width, height)
+  await (await context.newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } })
+  await page.waitForTimeout(300)
+  const closed = await sideways(page)
+  await openAll(page)
+  const [open, cut] = [await sideways(page), await cutOrSpilling(page)]
+  report(closed <= 0 && open <= 0, `${width}px at 200% text: nothing wider than the screen (${closed}px closed, ${open}px all open)`)
+  report(!cut.length, `${width}px at 200% text: no text cut off or spilling ${cut.join('; ')}`)
+  const { signs, stray } = await strayMinus(page)
+  report(signs > 0 && !stray.length, `${width}px at 200% text: all ${signs} minus signs stay with their amounts ${stray.slice(0, 3).join('; ')}`)
+  await context.close()
+}
+
--- a/scripts/qa/check-story.mjs
+++ b/scripts/qa/check-story.mjs
-  await page.locator('#money .recharts-surface').nth(1).waitFor()
+  await page.locator('[data-charts-gate]').scrollIntoViewIfNeeded(); await page.locator('#money .recharts-surface').nth(1).waitFor()
+// The charts redraw a moment after the year panel, so wait for them before reading.
+await page.locator('#money [data-readout]', { hasText: '2019-20' }).nth(2).waitFor({ timeout: 5000 }).catch(() => {})
```

---

### 2687. Tool result

*2026-12-26 20:28:37 IST · saved record 7306*

Tool: **Bash** · call `[TOOL_CALL_0894]`

<!-- copy line=7306 part=0.0 field="result" bytes=13712 fenced=1 -->
````text
// Compares the figures on the built page with the source file, working them out again from scratch.
// Nothing is imported from src/, so a mistake in the engine cannot agree with itself.
// Start the server first: npm run build && npm run preview
// Run: node scripts/qa/check-figures.mjs
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const url = 'http://localhost:4173/'
const source = JSON.parse(readFileSync(new URL('../../data/raw/filings.json', import.meta.url), 'utf8'))
const records = source.filings

/* ---- The expected values, from the source file alone ---- */

const places = { rupees: 0, lakhs: 5, crores: 7 }
const rupees = (value, unit) => {
  const [whole, fraction = ''] = String(Math.abs(value)).split('.')
  return Math.sign(value) * Number(whole + fraction.padEnd(places[unit], '0'))
}
const minus = (number) => (number < 0 ? '−' : '')
const indian = (digits) => (digits.length <= 3 ? digits : `${digits.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',')},${digits.slice(-3)}`)
const exact = (value) => `${minus(value)}₹${indian(String(Math.abs(value)))}`
const trim = (number) => String(Number(number.toFixed(2)))
const short = (value) => {
  const size = Math.abs(value)
  const text = size >= 1e7 ? `${trim(size / 1e7)} crore` : size >= 1e5 ? `${trim(size / 1e5)} lakh` : indian(String(size))
  return `${minus(value)}₹${text}`
}
const percent = (ratio) => `${minus(ratio)}${(Math.abs(ratio) * 100).toFixed(1)}%`
const day = (filed) => {
  const [y, m, d] = filed.includes('/') ? filed.split('/').reverse() : filed.split('-')
import { describe, expect, it } from 'vitest'
import { decodeHash, opensElsewhere } from '../../src/lib/links'

const plainClick = { button: 0, ctrlKey: false, metaKey: false, shiftKey: false, altKey: false }

describe('in-page links', () => {
  it('leaves clicks meant for another tab or window to the browser', () => {
    expect(opensElsewhere(plainClick)).toBe(false)
    for (const key of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey']) expect(opensElsewhere({ ...plainClick, [key]: true })).toBe(true)
    expect(opensElsewhere({ ...plainClick, button: 1 })).toBe(true)
  })

  it('reads an encoded address, and keeps one that cannot be decoded', () => {
    expect(decodeHash('#filing-S%2012%2F04%20%C3%A9')).toBe('#filing-S 12/04 é')
    expect(decodeHash('#filing-S1204')).toBe('#filing-S1204')
    expect(decodeHash('#filing-%')).toBe('#filing-%')
  })
})
# Security and privacy audit

Audit date: 26 December 2026, updated the same day after the approved history cleanup. Repository: local only, branch `main`, no remote. Commits audited: all five, before and after the cleanup.

This audit is for a repository that might be made public. It is not a penetration test, and the pattern scans below are not exhaustive.

## Scope and method

1. **Every commit, every file version.** Each commit's tree was searched for secret formats, personal identifiers, email addresses, local machine paths and private working notes.
2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
3. **Runtime code.** The source was searched for network calls, storage, HTML injection, analytics and external hosts.
4. **Build output.** `dist/` was searched for private strings, source maps and development-page content.
5. **Dataset.** `data/raw/filings.json` was checked for personal data.

## Results at a glance

| Area | Result |
|---|---|
| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
| Email addresses in file content | **None found**, in any commit |
| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
| Local machine paths (`C:\Users…`) in content | **None found** |
| `.env` or environment files | **None present**; `.gitignore` excludes them |
| Git commit metadata (author and committer) | GitHub no-reply address in all five commits (see F4) |
| Internal working notes and tool configuration | **Removed** from history and from the current documents (see F1 to F3) |
| Runtime network calls, storage, cookies, analytics | **None** |
| Development-only page in the production build | **Not present** |
| Source maps in the production build | **None** |
| AI development transcripts in the repository | **None**; they are kept outside the repository and must not be deleted |

## Findings

Ratings: **High** must be resolved before public visibility. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.

### F1. Private working notes in the first commit (history)

- **Where:** an early version of `PROJECT_PROGRESS.md`, in the first commit only.
- **Risk:** medium. Private process detail; no credentials.
- **Done:** history was rewritten locally. The first commit now carries the same product, data, brand and technical principles in the wording the second commit already used, without the process notes.
- **Checked:** every file in every commit and every commit message was searched again, with no match. The old commits were purged from the repository and `git fsck --full --strict` passes.
- **Status:** resolved.

### F2. Internal tool references in the product requirements

- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, in the current tree and in all five commits.
- **Done:** two source labels, one risk line and the tooling table were reworded to say what is checked, not which internal tool was used. All requirements, data rules, risks and open questions are kept. The same edit was applied in history, because leaving it there would have undone the cleanup.
- **Status:** resolved.

### F3. Notes about the repository's own privacy state

- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5, in the current tree and in four commits.
- **Done:** the line about private notes was removed and the section retitled. The notes on documents that differed from the build are kept. `PROJECT_PROGRESS.md` stays as the project's record.
- **Status:** resolved.

### F4. Personal email address in Git author and committer metadata

- **Where:** all five commits, as author and committer.
- **Risk:** medium. Commit metadata is public on any hosting service.
- **Done:** replaced with the author's GitHub no-reply address, which is also set for future commits in this repository. The public name is `Kirtee Bhat`. Files, dates, names and messages did not change.
- **Checked:** no personal email address remains in any Git object. `git fsck --full` passes.
- **Status:** resolved.

### Changes made by the history cleanup

- Only three files differ from the original commits: `PROJECT_PROGRESS.md`, `docs/PRODUCT_REQUIREMENTS.md` and `docs/ASSIGNMENT_COMPLIANCE.md`. Code, data, tests, commit messages, names and dates are the same.
- Every commit id changed, so documents no longer name commit ids.
- A backup of the original history is kept outside the repository. It contains the private notes and must not be published.

### F5. Development preview page in the repository

- **Where:** `design-system.html` and `src/preview/`. The page shows swatches, components and a placeholder search field.
- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
- **Recommendation:** keep it. If you prefer a repository without it, remove it after the design-system check is retired; that is a decision for you.
- **Status:** accepted with note.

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

Requirements: Node.js (developed on Node 24; the version is not pinned), npm, and Python 3 for the dataset verifier. Browser checks use an installed Microsoft Edge.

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
docs/ASSIGNMENT_COMPLIANCE.md:9:https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applican
docs/DEPLOYMENT.md:45:Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not 
docs/DESIGN_SYSTEM.md:21:2. **Lavender means you can act on it.** Data uses its own colours.
docs/PERFORMANCE_REPORT.md:78:**Recommendation:** accept the mobile score of 80 to 87 for submission, with this report as the explanation. If a higher score matters, the first option is the 
docs/PRODUCT_REQUIREMENTS.md:25:| Likely discussed in a 30-minute video call ("If we like your project, you choose a time") | Job posting |
docs/PRODUCT_REQUIREMENTS.md:106:3. Can you share screenshots of filesure.in: home, About, one company page including its financials?
docs/REFERENCE_ANALYSIS.md:9:| careers.filesure.in/project (brief) | HTTP 401, "Open your link again. Use the link in your email" | **Brief not read** |
docs/REFERENCE_ANALYSIS.md:81:Short, plain, concrete. The careers page lists "Say it plainly: short, clear words" and "Finish what you start: done means live and checked". Its headline: "We 
docs/RESPONSIVE_AND_ACCESSIBILITY.md:164:A diagnostic only, not a score for the product: with the chart file blocked, mobile performance was 91 to 92 in three runs. The page then shows its f
docs/SECURITY_AND_PRIVACY_AUDIT.md:73:- **Recommendation:** keep it. If you prefer a repository without it, remove it after the design-system check is retired; that is a decision for you.
docs/SECURITY_AND_PRIVACY_AUDIT.md:80:- **Recommendation:** keep the file byte for byte, as the project requires. If you want to be cautious, confirm that none of these names belongs to a re
docs/SECURITY_AND_PRIVACY_AUDIT.md:81:- **Status:** accepted; confirm the names if you wish.
docs/SECURITY_AND_PRIVACY_AUDIT.md:100:- **Recommendation:** keep them locally. Do not add them to the repository unless you decide to. The README states that transcripts are not included.
docs/UX_ARCHITECTURE.md:7:**Say the answer in a sentence, then let the reader check it.** The page opens with what a knowledgeable person would tell you, not a row of metric tiles. Everythin
````

---

### 2688. Tool result

*2026-12-26 20:29:01 IST · saved record 7313*

Tool: **Bash** · call `[TOOL_CALL_0895]`

<!-- copy line=7313 part=0.0 field="result" bytes=195 fenced=1 -->
```text
74/74 checks passed
found 0 vulnerabilities
 Test Files  12 passed (12)
      Tests  158 passed (158)
lint 0

[32m✓ built in 1.33s[39m
Charts-C5bdCiWW.js
index-CsY3RrwV.js
typecheck exit 0
46
```

---

### 2689. Claude

*2026-12-26 20:29:06 IST · saved record 7325 · model claude-opus-5-6*

<!-- noreasoning line=7325 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2690. Claude

*2026-12-26 20:29:06 IST · saved record 7326 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7326 part=0 field="thinking" bytes=226 fenced=1 -->
```text
The review came back clean across all 46 intended files, and I found two outdated document lines, in the README and the progress log. I'll fix those docs, then stage and commit the 46 files if the staged content scans clean.


```

---

### 2691. Claude

*2026-12-26 20:29:15 IST · saved record 7327 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0896]`

`command`:

<!-- copy line=7327 part=0 field="input:command" bytes=2914 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git status --porcelain -uall | cut -c4- | sort > /tmp/intended.txt && python - <<'EOF'
def edit(p, pairs):
    t = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        assert t.count(a) == 1, (p, t.count(a), a[:80]); t = t.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(t)
edit('README.md', [('Node.js (developed on Node 24; the version is not pinned)', 'Node.js 24 (set in `package.json`)')])
edit('docs/PERFORMANCE_REPORT.md', [('accept the mobile score of 80 to 87 for submission', 'accept the mobile score, including the lower range of 80 to 85, for submission')])
edit('docs/TECHNICAL_ARCHITECTURE.md', [('mobile performance is 80 to 85, still below 90 (see', 'mobile performance was 80 to 85 in one set of runs and 94 to 96 in another, against a target of 90 (see')])
edit('PROJECT_PROGRESS.md', [
 ('| Delivered; awaiting approval, not committed |', '| Approved; committed locally |'),
 ('| Delivered locally, with final corrections; awaiting approval. Not committed, not pushed, not deployed |', '| Approved; committed locally with final corrections. Not pushed, not deployed |'),
 ('Preparation for deployment. Nothing is deployed, committed, pushed or made public.', 'Preparation for deployment. Nothing is deployed, pushed or made public.')])
EOF
sed -n 78p docs/PERFORMANCE_REPORT.md; git status --porcelain -uall | cut -c4- | sort | diff /tmp/intended.txt - || { echo "file set changed, stopping"; exit 1; }
[ "$(wc -l < /tmp/intended.txt)" = 46 ] && [ -z "$(git remote)" ] || { echo stop; exit 1; }
git add --pathspec-from-file=/tmp/intended.txt && git diff --cached --name-only | sort | diff /tmp/intended.txt - || { echo "staged set differs"; git reset -q; exit 1; }
if git diff --cached | grep '^+' | grep -iE 'gmail|kirteebhat|noreply|[WORK_DOMAIN_REDACTED]|[LOCAL_USERNAME_REDACTED]|AppData|/c/Users|[PRIVATE_BACKUP_PATH_REDACTED]|gh[pousr]_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16}|PRIVATE KEY-'; then echo "PRIVACY HIT, not committing"; git reset -q; exit 1; fi
git diff --cached --check || { git reset -q; exit 1; }
git commit -q -F - <<'EOF'
chore: finalize project for submission

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
EOF
echo "== status"; git status; echo "== commit"; git log -1 --format='%H%n%an <%ae>%n%cn <%ce>%n%B'; git show --stat --format= HEAD | cat; echo "== new vs changed"; git show --name-status --format= HEAD | cut -c1 | sort | uniq -c; echo "== count $(git rev-list --count --all)"; git log --format='%h %ae %ce %s' | cat; echo "local email: $(git config --local user.email)"; echo "remotes: [$(git remote -v)]"; git fsck --full; echo "fsck $?"; git ls-files | grep -iE 'backup|\.env|\.bundle|transcript|\.jsonl' || echo "no backup, env or transcript files tracked"; sha256sum data/raw/filings.json; git diff HEAD~1 HEAD --stat -- src/services src/data data scripts/audit | cat
```

<!-- copy line=7327 part=0 field="input-rest" bytes=119 fenced=1 -->
```json
{
 "description": "Fix stale document lines, stage the 46 reviewed files, scan the staged content, commit and verify"
}
```

---

### 2692. Tool result

*2026-12-26 20:29:19 IST · saved record 7328*

Tool: **Bash** · call `[TOOL_CALL_0896]`

<!-- copy line=7328 part=0.0 field="result" bytes=4063 fenced=1 -->
```text
**Recommendation:** accept the mobile score, including the lower range of 80 to 85, for submission, with this report as the explanation. If a higher score matters, the first option is the smallest change, and it is for your decision.
warning: in the working copy of 'docs/PERFORMANCE_REPORT.md', CRLF will be replaced by LF the next time Git touches it
== status
On branch main
nothing to commit, working tree clean
== commit
e284be7b03df4dcab2ea06b013bfd46a69b2b1fe
Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
chore: finalize project for submission

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>

 .gitignore                            |   1 +
 PROJECT_PROGRESS.md                   |  54 ++++++-
 README.md                             | 114 +++++++++++++++
 docs/ACCEPTANCE_CRITERIA.md           |   8 +-
 docs/ASSIGNMENT_COMPLIANCE.md         |   2 +
 docs/DEPLOYMENT.md                    |  63 ++++++++
 docs/FINAL_QA_CHECKLIST.md            | 106 ++++++++++++++
 docs/INTERACTION_SPECIFICATION.md     |   4 +-
 docs/PERFORMANCE_REPORT.md            | 103 +++++++++++++
 docs/RESPONSIVE_AND_ACCESSIBILITY.md  |  95 ++++++++++--
 docs/SECURITY_AND_PRIVACY_AUDIT.md    | 125 ++++++++++++++++
 docs/TECHNICAL_ARCHITECTURE.md        |  20 +--
 index.html                            |   4 +
 package-lock.json                     |   3 +
 package.json                          |   3 +
 public/robots.txt                     |   2 +
 scripts/qa/check-accessibility.mjs    |  44 +++++-
 scripts/qa/check-figures.mjs          | 267 ++++++++++++++++++++++++++++++++++
 scripts/qa/check-journeys.mjs         |  54 ++++++-
 scripts/qa/check-responsive.mjs       |  43 +++++-
 scripts/qa/check-story.mjs            |   4 +-
 src/components/chart/MarginLine.tsx   |  84 ++++++-----
 src/components/chart/YearBars.tsx     | 127 +++++++++-------
 src/components/story/Changes.tsx      |  78 ++++++----
 src/components/story/Closing.tsx      |   9 +-
 src/components/story/FiguresTable.tsx |   2 +-
 src/components/story/Filings.tsx      |  21 ++-
 src/components/story/Header.tsx       |   4 +-
 src/components/story/Money.tsx        |  40 +++--
 src/components/story/Opening.tsx      |  25 +++-
 src/components/story/RecordMap.tsx    |   2 +-
 src/components/story/Section.tsx      |   3 +-
 src/components/story/Timeline.tsx     |  31 ++--
 src/components/story/YearPanel.tsx    |  16 +-
 src/components/story/YearPicker.tsx   |   4 +-
 src/components/ui/Amount.tsx          |   6 +
 src/components/ui/Badge.tsx           |   2 +-
 src/components/ui/KeepYears.tsx       |   5 +-
 src/components/ui/RawFields.tsx       |   4 +-
 src/components/ui/SourceRef.tsx       |  16 +-
 src/lib/links.ts                      |  12 ++
 src/lib/useArrivals.ts                |  27 ++++
 src/lib/useNearView.ts                |  28 ++++
 src/styles/app.css                    |   2 +
 tests/unit/links.test.ts              |  18 +++
 vercel.json                           |  17 +++
 46 files changed, 1487 insertions(+), 215 deletions(-)
== new vs changed
     12 A
     34 M
== count 6
e284be7 [GITHUB_NOREPLY_EMAIL_REDACTED] [GITHUB_NOREPLY_EMAIL_REDACTED] chore: finalize project for submission
1bdf827 [GITHUB_NOREPLY_EMAIL_REDACTED] [GITHUB_NOREPLY_EMAIL_REDACTED] feat: improve responsive design and accessibility
598ea7d [GITHUB_NOREPLY_EMAIL_REDACTED] [GITHUB_NOREPLY_EMAIL_REDACTED] feat: integrate company intelligence experience
077b124 [GITHUB_NOREPLY_EMAIL_REDACTED] [GITHUB_NOREPLY_EMAIL_REDACTED] feat: add data quality and source traceability
6aec41b [GITHUB_NOREPLY_EMAIL_REDACTED] [GITHUB_NOREPLY_EMAIL_REDACTED] docs: update project progress and assignment compliance
02c45c5 [GITHUB_NOREPLY_EMAIL_REDACTED] [GITHUB_NOREPLY_EMAIL_REDACTED] Initial implementation: company intelligence story and financial analysis
local email: [GITHUB_NOREPLY_EMAIL_REDACTED]
remotes: []
fsck 0
no backup, env or transcript files tracked
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 2693. Claude

*2026-12-26 20:29:27 IST · saved record 7330 · model claude-opus-5-6*

<!-- copy line=7330 part=0 field="text" bytes=2457 fenced=0 -->
The Phase 13 and 14 work is committed locally as **`e284be7`**, "chore: finalize project for submission". Nothing was pushed, published or deployed.

## Review before committing
I reviewed all 46 changes and found no secrets, personal information, local paths, environment files, temporary files or unrelated changes. The private backup folder is not included, and neither are any AI chat exports.

Typecheck, lint, all 158 unit tests, the 74 dataset checks, the dependency audit and the build all passed just before the commit. The build is the same one that went through the full browser and Lighthouse checks.

## Files included: 46 (12 new, 34 changed)

| Area | Files |
|---|---|
| **Application (25)** | 24 files in `src/` (new: `Amount.tsx`, `links.ts`, `useNearView.ts`) and `index.html` |
| **Tests (6)** | `links.test.ts` (new) and five browser checks, including `check-figures.mjs` (new) |
| **Documents (10)** | New: `README.md`, `DEPLOYMENT.md`, `SECURITY_AND_PRIVACY_AUDIT.md`, `PERFORMANCE_REPORT.md`, `FINAL_QA_CHECKLIST.md`. Updated: `PROJECT_PROGRESS.md` and four files in `docs/` |
| **Setup (5)** | `vercel.json` and `robots.txt` (new), `package.json`, `package-lock.json`, `.gitignore` |

## After committing
- **`git status`:** "nothing to commit, working tree clean".
- **Email:** the no-reply address is still configured, and all six commits use it for author and committer.
- **Remote:** none.
- **Integrity:** `git fsck --full` reports no problems.
- **Data and calculations:** `filings.json`, the calculation code and the dataset audit are not part of this commit.

## Worth knowing
- **Document fixes:** just before committing I corrected a few outdated lines in four documents. For example, the README said the Node version wasn't pinned, and the progress log said this work wasn't committed.
- **Commit message:** I added a `Co-Authored-By: Claude` line under your message, as on your earlier commits. If you want your exact text only, I can amend it, which would change the hash.
- **Privacy audit wording:** the audit openly says that private notes and a personal email were removed from history, and that a private backup exists. It reveals none of the content, but reviewers will be able to read it.

Phase 15 (including the AI chat exports), creating the GitHub repository and the Vercel deployment all wait for your approval. The assignment brief has still not been read, so compare the project with it before you submit.

---

### 2694. User

*2026-12-26 20:31:32 IST · saved record 7339*

<!-- copy line=7339 part=0 field="text" bytes=1005 fenced=1 -->
```text


<pasted_content id="99dc">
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

```

---

### 2695. Claude

*2026-12-26 20:31:36 IST · saved record 7343 · model claude-opus-5-6*

<!-- noreasoning line=7343 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2696. Claude

*2026-12-26 20:31:36 IST · saved record 7344 · model claude-opus-5-6*

<!-- copy line=7344 part=0 field="text" bytes=104 fenced=0 -->
I'll find every such mention across all the documentation, not only the audit, and read each in context.

---

### 2697. Claude

*2026-12-26 20:31:39 IST · saved record 7345 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0897]`

`command`:

<!-- copy line=7345 part=0 field="input:command" bytes=605 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && git status --short | wc -l; P='private|personal|e-?mail|history|histor|rewrit|rewrote|backup|clean-?up|purged|reflog|fsck|no-reply|working notes|internal|transcript|must not be deleted|scratch|commit id|commit metadata|author and committer|approval|approved|awaiting|privacy'; git ls-files | grep -E '\.(md|txt|html|json)$' | grep -vE 'package-lock|filings\.json' | xargs grep -nHiE "$P" | cut -c1-330; echo "== non-doc files"; git ls-files src scripts tests design-system.html vite.config.ts | xargs grep -nHiE 'private note|backup|personal email|rewrit|transcript' | cut -c1-200
```

<!-- copy line=7345 part=0 field="input-rest" bytes=104 fenced=1 -->
```json
{
 "description": "Find every mention of private notes, emails, history rewriting, backups or cleanup"
}
```

---

### 2698. Claude

*2026-12-26 20:31:40 IST · saved record 7346 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0898]`

`command`:

<!-- copy line=7346 part=0 field="input:command" bytes=243 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && cat -n docs/SECURITY_AND_PRIVACY_AUDIT.md; echo; sed -n 1,45p docs/DEPLOYMENT.md; echo ----; sed -n 66,82p PROJECT_PROGRESS.md; echo ----; sed -n 60,110p README.md; echo ---; sed -n 60,90p docs/ASSIGNMENT_COMPLIANCE.md
```

<!-- copy line=7346 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "description": "Read the audit and the related passages in full"
}
```

---

### 2699. Tool result

*2026-12-26 20:31:41 IST · saved record 7347*

Tool: **Bash** · call `[TOOL_CALL_0897]`

<!-- copy line=7347 part=0.0 field="result" bytes=14721 fenced=1 -->
```text
0
PROJECT_PROGRESS.md:3:Product: financial storytelling page for Tarangini Packaging Private Limited.
PROJECT_PROGRESS.md:11:Access (25 Dec 2026): dataset read; brief returned 401 (needs the emailed link); filesure.in returned 403 (bot challenge, not bypassed); careers.filesure.in was open and supplied tokens, logo and sample report pages.
PROJECT_PROGRESS.md:16:- A first-time visitor understands history, revenue, profitability, key events and data-quality issues in about a minute.
PROJECT_PROGRESS.md:42:| 1 | Project discovery | Approved. Gaps remain: brief and main site not read |
PROJECT_PROGRESS.md:43:| 2 | Dataset audit | Approved; decisions A to D not explicitly confirmed |
PROJECT_PROGRESS.md:44:| 3 | Technical architecture audit | Completed retrospectively after Phase 8; approved |
PROJECT_PROGRESS.md:45:| 4 | FileSure design system | Approved |
PROJECT_PROGRESS.md:46:| 5 | Storytelling UX architecture | Approved |
PROJECT_PROGRESS.md:47:| 6 | High-fidelity UI | Approved |
PROJECT_PROGRESS.md:48:| 7 | Financial processing engine | Approved |
PROJECT_PROGRESS.md:49:| 8 | Company story and timeline | Approved |
PROJECT_PROGRESS.md:50:| 9 | Financial charts and visual storytelling | Approved |
PROJECT_PROGRESS.md:51:| Pre-10 | Architecture risks and git setup | Approved; first commit made |
PROJECT_PROGRESS.md:53:| 10 | Data quality, anomaly detection and source traceability | Approved; committed |
PROJECT_PROGRESS.md:54:| 11 | Full application integration | Approved; committed |
PROJECT_PROGRESS.md:55:| 12 | Responsive design and accessibility | Approved; committed locally. Real phone check: Not yet done. Windows Narrator check: Not yet done |
PROJECT_PROGRESS.md:56:| 13 | Quality assurance, usability and regression testing | Approved; committed locally |
PROJECT_PROGRESS.md:57:| 14 | Final polish, performance and deployment preparation | Approved; committed locally with final corrections. Not pushed, not deployed |
PROJECT_PROGRESS.md:75:- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
PROJECT_PROGRESS.md:76:- Privacy: private working notes were removed from all of Git history and from the current documents. Code, data, messages and dates in the five commits are unchanged; every commit id is new. No secrets, personal identifiers or local paths were found. The author and committer email in all five commits is n
PROJECT_PROGRESS.md:77:- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
PROJECT_PROGRESS.md:78:- `noindex` stays. Publishing the repository needs separate approval
PROJECT_PROGRESS.md:125:After review (approved)
README.md:1:# FileSure company story: Tarangini Packaging Private Limited
README.md:3:A public page that turns a company's raw filings into a story a first-time visitor can follow in about a minute: its history, revenue, profit or loss, important events, and the data problems that cannot yet be trusted.
README.md:5:**Fictional company, fictional figures.** Tarangini Packaging Private Limited and the data about it are invented for a take-home project. This is not an official FileSure page.
README.md:103:The project was built with an AI coding assistant (Claude Code, by Anthropic), working phase by phase under the author's direction. The assistant wrote and edited code and documents. Each phase was reviewed before the next began. Calculations were checked independently (`scripts/audit/verify.py` and `tests/unit/fix
README.md:114:- [docs/SECURITY_AND_PRIVACY_AUDIT.md](docs/SECURITY_AND_PRIVACY_AUDIT.md), [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
docs/ACCEPTANCE_CRITERIA.md:53:| R2 | The public URL opens in a private window and matches the tested build |
docs/ASSIGNMENT_COMPLIANCE.md:9:https://careers.filesure.in/project returns **401: "Open your link again. Use the link in your email to get back to your application."** It needs the applicant's personal link. No attempt was made to get around it.
docs/ASSIGNMENT_COMPLIANCE.md:18:| 72 hours from when the project is given; about 3 hours of work | **Start time unknown here. Check the email** |
docs/ASSIGNMENT_COMPLIANCE.md:65:3. Deploy to a public address and check it in a private window.
docs/CALCULATION_RULES.md:12:| Choose accounts | `services/financial/statements.ts` | One set per year, history kept |
docs/CALCULATION_RULES.md:42:5. Every other version stays in the year's `history`.
docs/DATASET_AUDIT.md:1:# Dataset audit: Tarangini Packaging Private Limited
docs/DEPLOYMENT.md:3:Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author
docs/DEPLOYMENT.md:17:| Routing | No client-side routes. State is in the query string (`?year=`) and the hash (`#filing-…`), so no rewrite rules are needed |
docs/DEPLOYMENT.md:18:| 404 page | The host's default. No rewrite sends unknown addresses to the page |
docs/DEPLOYMENT.md:24:## Steps (when approved)
docs/DEPLOYMENT.md:26:1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.
docs/DEPLOYMENT.md:30:5. Open the public address in a private window with no sign-in and run [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) against it.
docs/DEPLOYMENT.md:35:1. Push the repository to GitHub, public or private.
docs/DEPLOYMENT.md:45:Use the production address for the submission. Preview addresses can ask visitors to sign in to Vercel. Confirm in a private window that the address you share does not (Project, Settings, Deployment Protection).
docs/DEPLOYMENT.md:59:The page sends `<meta name="robots" content="noindex">` and `robots.txt` allows crawling. This means search engines may read the page but are asked not to list it. This is the approved setting for a submission shared by direct link. See [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md#seo-and-indexing).
docs/FINAL_QA_CHECKLIST.md:3:Use this after every deployment. Run it in a **fresh private (incognito) window** with no sign-in, on the public address, not on `localhost`.
docs/FINAL_QA_CHECKLIST.md:11:- [ ] The public address opens without authentication in a private window.
docs/FINAL_QA_CHECKLIST.md:13:- [ ] Page title in the browser tab reads "Tarangini Packaging Private Limited: company story".
docs/FINAL_QA_CHECKLIST.md:92:## 10. Privacy
docs/FINAL_QA_CHECKLIST.md:94:- [ ] No personal information appears on the page beyond the fictional names in the dataset.
docs/FINAL_QA_CHECKLIST.md:95:- [ ] No local file path, email address, or repository-internal note appears in the page source or in any JSON or script loaded.
docs/PRODUCT_REQUIREMENTS.md:7:A public web page that turns the company's raw filings into a story a first-time visitor understands in about a minute: history, revenue, profit, important events and what cannot be trusted yet.
docs/REFERENCE_ANALYSIS.md:9:| careers.filesure.in/project (brief) | HTTP 401, "Open your link again. Use the link in your email" | **Brief not read** |
docs/RESPONSIVE_AND_ACCESSIBILITY.md:94:- Not at 3:1: the borders of unchosen year buttons (about 1.2:1) and of the filing-type menu (about 1.5:1). Each is identified by its text or arrow. Left as approved.
docs/SECURITY_AND_PRIVACY_AUDIT.md:1:# Security and privacy audit
docs/SECURITY_AND_PRIVACY_AUDIT.md:3:Audit date: 26 December 2026, updated the same day after the approved history cleanup. Repository: local only, branch `main`, no remote. Commits audited: all five, before and after the cleanup.
docs/SECURITY_AND_PRIVACY_AUDIT.md:9:1. **Every commit, every file version.** Each commit's tree was searched for secret formats, personal identifiers, email addresses, local machine paths and private working notes.
docs/SECURITY_AND_PRIVACY_AUDIT.md:12:4. **Build output.** `dist/` was searched for private strings, source maps and development-page content.
docs/SECURITY_AND_PRIVACY_AUDIT.md:13:5. **Dataset.** `data/raw/filings.json` was checked for personal data.
docs/SECURITY_AND_PRIVACY_AUDIT.md:19:| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
docs/SECURITY_AND_PRIVACY_AUDIT.md:20:| Email addresses in file content | **None found**, in any commit |
docs/SECURITY_AND_PRIVACY_AUDIT.md:21:| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
docs/SECURITY_AND_PRIVACY_AUDIT.md:24:| Git commit metadata (author and committer) | GitHub no-reply address in all five commits (see F4) |
docs/SECURITY_AND_PRIVACY_AUDIT.md:25:| Internal working notes and tool configuration | **Removed** from history and from the current documents (see F1 to F3) |
docs/SECURITY_AND_PRIVACY_AUDIT.md:29:| AI development transcripts in the repository | **None**; they are kept outside the repository and must not be deleted |
docs/SECURITY_AND_PRIVACY_AUDIT.md:35:### F1. Private working notes in the first commit (history)
docs/SECURITY_AND_PRIVACY_AUDIT.md:38:- **Risk:** medium. Private process detail; no credentials.
docs/SECURITY_AND_PRIVACY_AUDIT.md:39:- **Done:** history was rewritten locally. The first commit now carries the same product, data, brand and technical principles in the wording the second commit already used, without the process notes.
docs/SECURITY_AND_PRIVACY_AUDIT.md:40:- **Checked:** every file in every commit and every commit message was searched again, with no match. The old commits were purged from the repository and `git fsck --full --strict` passes.
docs/SECURITY_AND_PRIVACY_AUDIT.md:43:### F2. Internal tool references in the product requirements
docs/SECURITY_AND_PRIVACY_AUDIT.md:46:- **Done:** two source labels, one risk line and the tooling table were reworded to say what is checked, not which internal tool was used. All requirements, data rules, risks and open questions are kept. The same edit was applied in history, because leaving it there would have undone the cle
docs/SECURITY_AND_PRIVACY_AUDIT.md:49:### F3. Notes about the repository's own privacy state
docs/SECURITY_AND_PRIVACY_AUDIT.md:52:- **Done:** the line about private notes was removed and the section retitled. The notes on documents that differed from the build are kept. `PROJECT_PROGRESS.md` stays as the project's record.
docs/SECURITY_AND_PRIVACY_AUDIT.md:55:### F4. Personal email address in Git author and committer metadata
docs/SECURITY_AND_PRIVACY_AUDIT.md:57:- **Where:** all five commits, as author and committer.
docs/SECURITY_AND_PRIVACY_AUDIT.md:58:- **Risk:** medium. Commit metadata is public on any hosting service.
docs/SECURITY_AND_PRIVACY_AUDIT.md:59:- **Done:** replaced with the author's GitHub no-reply address, which is also set for future commits in this repository. The public name is `Kirtee Bhat`. Files, dates, names and messages did not change.
docs/SECURITY_AND_PRIVACY_AUDIT.md:60:- **Checked:** no personal email address remains in any Git object. `git fsck --full` passes.
docs/SECURITY_AND_PRIVACY_AUDIT.md:63:### Changes made by the history cleanup
docs/SECURITY_AND_PRIVACY_AUDIT.md:66:- Every commit id changed, so documents no longer name commit ids.
docs/SECURITY_AND_PRIVACY_AUDIT.md:67:- A backup of the original history is kept outside the repository. It contains the private notes and must not be published.
docs/SECURITY_AND_PRIVACY_AUDIT.md:79:- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
docs/SECURITY_AND_PRIVACY_AUDIT.md:86:- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are excluded by `.gitignore` and are not present in history.
docs/SECURITY_AND_PRIVACY_AUDIT.md:93:- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.local.json`, which is a standard exclusion and reveals nothing.
docs/SECURITY_AND_PRIVACY_AUDIT.md:98:- **Where:** not in the repository. Screenshots and diagnostic output from QA runs are in a local scratch folder outside the project. Development transcripts are kept outside the project.
docs/SECURITY_AND_PRIVACY_AUDIT.md:99:- **Risk:** none to publication, because they are not committed. They are required AI-development evidence and must not be deleted.
docs/SECURITY_AND_PRIVACY_AUDIT.md:100:- **Recommendation:** keep them locally. Do not add them to the repository unless you decide to. The README states that transcripts are not included.
docs/SECURITY_AND_PRIVACY_AUDIT.md:106:- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps and no private strings. `coverage/` holds local coverage reports with source excerpts; it is not published.
docs/SECURITY_AND_PRIVACY_AUDIT.md:125:No privacy finding is open. The repository is still local, with no remote. Making it public is a separate decision for the author.
docs/TECHNICAL_ARCHITECTURE.md:154:- Some sentences are shaped around this company's history ("much more business", "The way there was not straight"). Fine for one company; would need review to serve many.
docs/USER_JOURNEYS.md:9:| 1 | Name and identity line | Who: a private company incorporated 2016, fictional data |
docs/UX_ARCHITECTURE.md:3:Status: proposed in Phase 5, approved and since built. Where the built page differs, see "As built" below. Figures are from [DATASET_AUDIT.md](DATASET_AUDIT.md). Behaviour is in [INTERACTION_SPECIFICATION.md](INTERACTION_SPECIFICATION.md), reader paths in [USER_JOURNEYS.md](USER_JOURNEYS.md).
docs/UX_ARCHITECTURE.md:46:│          Tarangini Packaging Private Limited                             │
docs/UX_ARCHITECTURE.md:107:│ Private Limited            │
index.html:8:    <meta name="description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
index.html:10:    <meta property="og:title" content="Tarangini Packaging Private Limited: company story" />
index.html:11:    <meta property="og:description" content="Revenue, profit, events and data checks for Tarangini Packaging Private Limited, a fictional company." />
index.html:13:    <title>Tarangini Packaging Private Limited: company story</title>
package.json:3:  "private": true,
== non-doc files
```

---

### 2700. Tool result

*2026-12-26 20:31:41 IST · saved record 7348*

Tool: **Bash** · call `[TOOL_CALL_0898]`

<!-- copy line=7348 part=0.0 field="result" bytes=19583 fenced=1 -->
````text
     1	# Security and privacy audit
     2	
     3	Audit date: 26 December 2026, updated the same day after the approved history cleanup. Repository: local only, branch `main`, no remote. Commits audited: all five, before and after the cleanup.
     4	
     5	This audit is for a repository that might be made public. It is not a penetration test, and the pattern scans below are not exhaustive.
     6	
     7	## Scope and method
     8	
     9	1. **Every commit, every file version.** Each commit's tree was searched for secret formats, personal identifiers, email addresses, local machine paths and private working notes.
    10	2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
    11	3. **Runtime code.** The source was searched for network calls, storage, HTML injection, analytics and external hosts.
    12	4. **Build output.** `dist/` was searched for private strings, source maps and development-page content.
    13	5. **Dataset.** `data/raw/filings.json` was checked for personal data.
    14	
    15	## Results at a glance
    16	
    17	| Area | Result |
    18	|---|---|
    19	| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
    20	| Email addresses in file content | **None found**, in any commit |
    21	| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
    22	| Local machine paths (`C:\Users…`) in content | **None found** |
    23	| `.env` or environment files | **None present**; `.gitignore` excludes them |
    24	| Git commit metadata (author and committer) | GitHub no-reply address in all five commits (see F4) |
    25	| Internal working notes and tool configuration | **Removed** from history and from the current documents (see F1 to F3) |
    26	| Runtime network calls, storage, cookies, analytics | **None** |
    27	| Development-only page in the production build | **Not present** |
    28	| Source maps in the production build | **None** |
    29	| AI development transcripts in the repository | **None**; they are kept outside the repository and must not be deleted |
    30	
    31	## Findings
    32	
    33	Ratings: **High** must be resolved before public visibility. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.
    34	
    35	### F1. Private working notes in the first commit (history)
    36	
    37	- **Where:** an early version of `PROJECT_PROGRESS.md`, in the first commit only.
    38	- **Risk:** medium. Private process detail; no credentials.
    39	- **Done:** history was rewritten locally. The first commit now carries the same product, data, brand and technical principles in the wording the second commit already used, without the process notes.
    40	- **Checked:** every file in every commit and every commit message was searched again, with no match. The old commits were purged from the repository and `git fsck --full --strict` passes.
    41	- **Status:** resolved.
    42	
    43	### F2. Internal tool references in the product requirements
    44	
    45	- **Where:** `docs/PRODUCT_REQUIREMENTS.md`, in the current tree and in all five commits.
    46	- **Done:** two source labels, one risk line and the tooling table were reworded to say what is checked, not which internal tool was used. All requirements, data rules, risks and open questions are kept. The same edit was applied in history, because leaving it there would have undone the cleanup.
    47	- **Status:** resolved.
    48	
    49	### F3. Notes about the repository's own privacy state
    50	
    51	- **Where:** `docs/ASSIGNMENT_COMPLIANCE.md`, section 5, in the current tree and in four commits.
    52	- **Done:** the line about private notes was removed and the section retitled. The notes on documents that differed from the build are kept. `PROJECT_PROGRESS.md` stays as the project's record.
    53	- **Status:** resolved.
    54	
    55	### F4. Personal email address in Git author and committer metadata
    56	
    57	- **Where:** all five commits, as author and committer.
    58	- **Risk:** medium. Commit metadata is public on any hosting service.
    59	- **Done:** replaced with the author's GitHub no-reply address, which is also set for future commits in this repository. The public name is `Kirtee Bhat`. Files, dates, names and messages did not change.
    60	- **Checked:** no personal email address remains in any Git object. `git fsck --full` passes.
    61	- **Status:** resolved.
    62	
    63	### Changes made by the history cleanup
    64	
    65	- Only three files differ from the original commits: `PROJECT_PROGRESS.md`, `docs/PRODUCT_REQUIREMENTS.md` and `docs/ASSIGNMENT_COMPLIANCE.md`. Code, data, tests, commit messages, names and dates are the same.
    66	- Every commit id changed, so documents no longer name commit ids.
    67	- A backup of the original history is kept outside the repository. It contains the private notes and must not be published.
    68	
    69	### F5. Development preview page in the repository
    70	
    71	- **Where:** `design-system.html` and `src/preview/`. The page shows swatches, components and a placeholder search field.
    72	- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
    73	- **Recommendation:** keep it. If you prefer a repository without it, remove it after the design-system check is retired; that is a decision for you.
    74	- **Status:** accepted with note.
    75	
    76	### F6. Fictional names and bank in the dataset
    77	
    78	- **Where:** `data/raw/filings.json`. The file's own `note` field says "This company and every figure are made up." It names individuals (for example Meera Joshi, Arvind Rao and Farah Khan) and a lender, "Sample Bank".
    79	- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
    80	- **Recommendation:** keep the file byte for byte, as the project requires. If you want to be cautious, confirm that none of these names belongs to a real person.
    81	- **Status:** accepted; confirm the names if you wish.
    82	
    83	### F7. Secret scan and sensitive file check
    84	
    85	- **Where:** every commit, every file version, and the working tree.
    86	- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are excluded by `.gitignore` and are not present in history.
    87	- **Limit:** pattern matching does not catch every secret. The repository has no credentials to rotate.
    88	- **Status:** clear.
    89	
    90	### F8. Local paths and machine details
    91	
    92	- **Where:** every commit and the working tree.
    93	- **Result:** no `C:\Users` paths, no user-directory names and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.local.json`, which is a standard exclusion and reveals nothing.
    94	- **Status:** clear.
    95	
    96	### F9. Evidence and AI development records
    97	
    98	- **Where:** not in the repository. Screenshots and diagnostic output from QA runs are in a local scratch folder outside the project. Development transcripts are kept outside the project.
    99	- **Risk:** none to publication, because they are not committed. They are required AI-development evidence and must not be deleted.
   100	- **Recommendation:** keep them locally. Do not add them to the repository unless you decide to. The README states that transcripts are not included.
   101	- **Status:** clear; keep.
   102	
   103	### F10. Build output and ignored folders
   104	
   105	- **Where:** `dist/`, `coverage/`, `node_modules/`, `tsconfig.tsbuildinfo`.
   106	- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps and no private strings. `coverage/` holds local coverage reports with source excerpts; it is not published.
   107	- **Status:** clear.
   108	
   109	## Application security
   110	
   111	| Topic | Finding |
   112	|---|---|
   113	| Network requests at run time | None. The page does not fetch data, fonts or scripts from other hosts. Fonts are bundled from npm packages |
   114	| Storage | None. No cookies, `localStorage` or `sessionStorage` |
   115	| User input | The filter and the year selection change only the page. No form is submitted, and no input is sent anywhere |
   116	| HTML injection | None. The source does not use `innerHTML`, `dangerouslySetInnerHTML` or `eval` |
   117	| External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
   118	| Analytics and third-party scripts | None |
   119	| Source maps | Not published |
   120	| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
   121	| Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |
   122	
   123	## Before public visibility
   124	
   125	No privacy finding is open. The repository is still local, with no remote. Making it public is a separate decision for the author.

# Deployment

Status: **not deployed.** Nothing has been published, and no hosting account has been created or linked. The chosen host is **Vercel**. The configuration is in [`vercel.json`](../vercel.json). It was checked against Vercel's published schema, but it has not been run on Vercel. Deployment waits for the author's approval.

## What is deployed

A static build. There is no server code, database, login or environment variable.

| Item | Value |
|---|---|
| Install command | `npm ci` (installs exactly what `package-lock.json` lists) |
| Build command | `npm run build` (type check, then `vite build`) |
| Output directory | `dist/` |
| Framework preset | Vite (static) |
| Node version | 24, pinned by `engines` in `package.json`. This overrides Vercel's project setting, whose default for new projects is newer than the version tested here |
| Root path | `/`. Asset paths assume the site is served from the domain root |
| Routing | No client-side routes. State is in the query string (`?year=`) and the hash (`#filing-…`), so no rewrite rules are needed |
| 404 page | The host's default. No rewrite sends unknown addresses to the page |
| Environment variables | None. The source does not read `import.meta.env` or `process.env` |
| Source data | Bundled into the JavaScript at build time from `data/raw/filings.json` |

The development preview (`design-system.html`) is not part of the build. `vite.config.ts` builds only `index.html`. Check that `dist/` contains no `design-system` file after every build.

## Steps (when approved)

1. Confirm that [SECURITY_AND_PRIVACY_AUDIT.md](SECURITY_AND_PRIVACY_AUDIT.md) has no open finding.
2. Commit the finished work, then run the local checks: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `python scripts/audit/verify.py`, `npm audit`.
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
## Phase 14 output

Preparation for deployment. Nothing is deployed, pushed or made public.

- Chart code loads when the chart area nears the screen (`src/lib/useNearView.ts`, `src/components/story/Money.tsx`). The figures, year panel and table are not affected. Mobile script evaluation roughly halved and unused code fell from 88 KiB to 37 KiB. Mobile performance median 83 to 84 (80 to 85 in the final five runs)
- Largest paint on a simulated phone is 2.3s in all five final runs, under the 2.5s target
- Tried and reverted: `content-visibility` on the sections below the figures. Performance rose to 93–95, but accessibility fell to 97 (Lighthouse `target-size`); not kept
- Added: Open Graph and Twitter summary tags; `public/robots.txt` (valid, allows crawling; the page stays `noindex`)
- Browser checks scroll the chart area into view before they wait for the charts (same assertions); the journeys helper restores the reader's place, including a `#hash` target
- New documents: `README.md`, `docs/DEPLOYMENT.md`, `docs/SECURITY_AND_PRIVACY_AUDIT.md`, `docs/PERFORMANCE_REPORT.md`, `docs/FINAL_QA_CHECKLIST.md`
- Privacy: private working notes were removed from all of Git history and from the current documents. Code, data, messages and dates in the five commits are unchanged; every commit id is new. No secrets, personal identifiers or local paths were found. The author and committer email in all five commits is now a GitHub no-reply address (docs/SECURITY_AND_PRIVACY_AUDIT.md)
- Hosting: Vercel, approved. `vercel.json` added (build settings and three headers), checked against the published schema but not run on Vercel. Node pinned to 24 in `package.json`, because the host now defaults to a newer version than the one tested
- `noindex` stays. Publishing the repository needs separate approval

## Phase 13 output

No new features, no redesign, no new dependencies. The data file, the calculations and the classifications are unchanged.
----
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
---

## 4. Outstanding before submission

1. Read the brief and redo this comparison.
2. Confirm the 72-hour deadline.
3. Deploy to a public address and check it in a private window.
4. Write a README: what it is, how to run it, data rules, assumptions, limits, how AI tools were used.
5. Submit in whatever form the brief asks, and answer the application questions.
6. Test on a real phone, in Firefox or Safari, with a screen reader, and run Lighthouse.
7. Have one person try the 60-second test.

## 5. Documents that were out of date

A review found no secrets, and these differences between documents and build:

- `ACCEPTANCE_CRITERIA.md` said "nothing is built" at that commit. Corrected after Phase 11; current state is recorded there.
- `INTERACTION_SPECIFICATION.md` differs from the page in a few details (the 2023-24 marker in the year picker, printing, the label for unreadable records).
- `DATA_DICTIONARY.md` proposes field names that differ from the code.
- The design preview page was part of the production build at that commit. Changed in Phase 11: it is now served only by `npm run dev`.
````

---

### 2701. Claude

*2026-12-26 20:31:48 IST · saved record 7357 · model claude-opus-5-6*

<!-- noreasoning line=7357 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2702. Claude

*2026-12-26 20:31:48 IST · saved record 7358 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=7358 part=0 field="thinking" bytes=243 fenced=1 -->
```text
Only three files contain wording of this kind: the audit, one progress log entry, and one phrase in the compliance document. I'll keep all findings on the application, data, build and secrets, and restate the results as they currently stand.


```

---

### 2703. Claude

*2026-12-26 20:31:58 IST · saved record 7359 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0899]`

`command`:

<!-- copy line=7359 part=0 field="input:command" bytes=3656 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && grep -rnE '\bF([1-9]|10)\b' --include=*.md . --exclude-dir=node_modules | grep -v SECURITY_AND | head; python - <<'EOF'
import re
def rd(p): return open(p,encoding='utf-8',newline='').read()
def wr(p,t): open(p,'w',encoding='utf-8',newline='').write(t)
def one(t,a,b): assert t.count(a)==1,(t.count(a),a[:70]); return t.replace(a,b)
def line(t,start,new):
    m=re.findall('^'+re.escape(start)+'.*\n',t,re.M); assert len(m)==1,(len(m),start); return t.replace(m[0],new)
p='docs/SECURITY_AND_PRIVACY_AUDIT.md'; t=rd(p)
t=line(t,'Audit date:','Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.\n')
t=line(t,'This audit is for','This is not a penetration test, and the pattern scans below are not exhaustive.\n')
t=line(t,'1. **Every commit','1. **Every commit, every file version.** Searched for secret formats, personal identifiers, email addresses and local machine paths.\n')
t=one(t,'`dist/` was searched for private strings, source maps','`dist/` was searched for secrets, personal data, source maps')
t=line(t,'| Email addresses in file content','| Personal email addresses | **None found**, in file content or commit metadata |\n')
t=line(t,'| Git commit metadata','')
t=line(t,'| Internal working notes','')
t=line(t,'| AI development transcripts','| AI development transcripts | Not included in this repository |\n')
i,j=t.index('### F1.'),t.index('### F5.'); t=t[:i]+t[j:]
t=line(t,'Ratings:','Ratings: **High** must be resolved before release. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.\n')
t=line(t,'- **Recommendation:** keep it. If you prefer','- **Recommendation:** keep it. It documents the design system and has its own browser check.\n')
t=line(t,'- **Recommendation:** keep the file byte for byte','- **Recommendation:** keep the file byte for byte, as the project requires.\n- **Limit:** whether any of these invented names also belongs to a real person was not checked.\n')
t=line(t,'- **Status:** accepted; confirm the names','- **Status:** accepted.\n')
i,j=t.index('### F9.'),t.index('### F10.'); t=t[:i]+t[j:]
t=one(t,'and no references to local scratch folders in any tracked content. `.gitignore` contains a pattern for `.claude/settings.local.json`, which is a standard exclusion and reveals nothing.','in any tracked content.')
t=one(t,'`dist/` has no source maps and no private strings.','`dist/` has no source maps, secrets or personal data.')
for new,old in enumerate(['F5','F6','F7','F8','F10'],1): t=one(t,f'### {old}. ',f'### F{new}. ')
i=t.index('## Before public visibility')
t=t[:i]+'''## Limits

- Pattern matching can miss a secret or identifier written in an unusual form.
- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
- No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.

No finding is open.
'''
wr(p,t)
p='PROJECT_PROGRESS.md'; t=rd(p)
t=line(t,'- Privacy: private','- Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)\n')
t=line(t,'- `noindex` stays.','- `noindex` stays: the page is shared by direct link\n'); wr(p,t)
p='docs/ASSIGNMENT_COMPLIANCE.md'; t=rd(p)
wr(p,one(t,'A review found no secrets, and these differences between documents and build:','A review found these differences between the documents and the build:'))
EOF
git diff --stat | cat; cat docs/SECURITY_AND_PRIVACY_AUDIT.md
```

<!-- copy line=7359 part=0 field="input-rest" bytes=75 fenced=1 -->
```json
{
 "description": "Edit the three documents and show the resulting audit"
}
```

---

### 2704. Tool result

*2026-12-26 20:31:59 IST · saved record 7360*

Tool: **Bash** · call `[TOOL_CALL_0899]`

<!-- copy line=7360 part=0.0 field="result" bytes=5317 fenced=1 -->
```text
 PROJECT_PROGRESS.md                |  4 +-
 docs/ASSIGNMENT_COMPLIANCE.md      |  2 +-
 docs/SECURITY_AND_PRIVACY_AUDIT.md | 86 +++++++++++---------------------------
 3 files changed, 27 insertions(+), 65 deletions(-)
# Security and privacy audit

Audit date: 26 December 2026. It covers the source code, the documents, the build output, the dataset and the full commit history.

This is not a penetration test, and the pattern scans below are not exhaustive.

## Scope and method

1. **Every commit, every file version.** Searched for secret formats, personal identifiers, email addresses and local machine paths.
2. **Current tree and untracked files.** `git status --ignored` was checked. Ignored folders (`node_modules/`, `dist/`, `coverage/`, `tsconfig.tsbuildinfo`) are not published.
3. **Runtime code.** The source was searched for network calls, storage, HTML injection, analytics and external hosts.
4. **Build output.** `dist/` was searched for secrets, personal data, source maps and development-page content.
5. **Dataset.** `data/raw/filings.json` was checked for personal data.

## Results at a glance

| Area | Result |
|---|---|
| Secrets (tokens, keys, passwords, private keys) | **None found**, in any commit |
| Personal email addresses | **None found**, in file content or commit metadata |
| Personal identifiers (phone, PAN, Aadhaar-style numbers) | **None found** |
| Local machine paths (`C:\Users…`) in content | **None found** |
| `.env` or environment files | **None present**; `.gitignore` excludes them |
| Runtime network calls, storage, cookies, analytics | **None** |
| Development-only page in the production build | **Not present** |
| Source maps in the production build | **None** |
| AI development transcripts | Not included in this repository |

## Findings

Ratings: **High** must be resolved before release. **Medium** should be resolved or explicitly accepted. **Low** and **Info** need no action beyond the note.

### F1. Development preview page in the repository

- **Where:** `design-system.html` and `src/preview/`. The page shows swatches, components and a placeholder search field.
- **Risk:** low. It is excluded from the production build (checked: `dist/` contains no `design-system` file and no matching text). It is documented as development-only in the README.
- **Recommendation:** keep it. It documents the design system and has its own browser check.
- **Status:** accepted with note.

### F2. Fictional names and bank in the dataset

- **Where:** `data/raw/filings.json`. The file's own `note` field says "This company and every figure are made up." It names individuals (for example Meera Joshi, Arvind Rao and Farah Khan) and a lender, "Sample Bank".
- **Risk:** info. The data is labelled fictional. The names are not sensitive identifiers, and the pattern scan found no phone numbers, PAN-style numbers or email addresses.
- **Recommendation:** keep the file byte for byte, as the project requires.
- **Limit:** whether any of these invented names also belongs to a real person was not checked.
- **Status:** accepted.

### F3. Secret scan and sensitive file check

- **Where:** every commit, every file version, and the working tree.
- **Result:** no matches for API key formats, private key blocks, GitHub or cloud tokens, or `password`, `secret`, `token` or `api_key` assignments. `.env` and `.claude/settings.local.json` are excluded by `.gitignore` and are not present in history.
- **Limit:** pattern matching does not catch every secret. The repository has no credentials to rotate.
- **Status:** clear.

### F4. Local paths and machine details

- **Where:** every commit and the working tree.
- **Result:** no `C:\Users` paths, no user-directory names in any tracked content.
- **Status:** clear.

### F5. Build output and ignored folders

- **Where:** `dist/`, `coverage/`, `node_modules/`, `tsconfig.tsbuildinfo`.
- **Result:** all are ignored by `.gitignore`. `dist/` has no source maps, secrets or personal data. `coverage/` holds local coverage reports with source excerpts; it is not published.
- **Status:** clear.

## Application security

| Topic | Finding |
|---|---|
| Network requests at run time | None. The page does not fetch data, fonts or scripts from other hosts. Fonts are bundled from npm packages |
| Storage | None. No cookies, `localStorage` or `sessionStorage` |
| User input | The filter and the year selection change only the page. No form is submitted, and no input is sent anywhere |
| HTML injection | None. The source does not use `innerHTML`, `dangerouslySetInnerHTML` or `eval` |
| External links | One outbound link, to the dataset source. Links do not use `target="_blank"` |
| Analytics and third-party scripts | None |
| Source maps | Not published |
| Headers | Set in `vercel.json`; not verifiable until deployed. See [DEPLOYMENT.md](DEPLOYMENT.md) |
| Dependencies | `npm audit` reports 0 vulnerabilities (see the testing section of PROJECT_PROGRESS.md) |

## Limits

- Pattern matching can miss a secret or identifier written in an unusual form.
- Response headers and the host's behaviour can only be checked after deployment. [FINAL_QA_CHECKLIST.md](FINAL_QA_CHECKLIST.md) covers them.
- No Content-Security-Policy is set yet. [DEPLOYMENT.md](DEPLOYMENT.md#headers) explains why.

No finding is open.
```

---

### 2705. Claude

*2026-12-26 20:32:02 IST · saved record 7369 · model claude-opus-5-6*

<!-- noreasoning line=7369 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2706. Claude

*2026-12-26 20:32:02 IST · saved record 7370 · model claude-opus-5-6*

<!-- copy line=7370 part=0 field="text" bytes=193 fenced=0 -->
The audit now reads as a statement of results. Before committing I'll re-verify the claims it makes, check that links still resolve, and see what the existing commits would still show publicly.

---

### 2707. Claude

*2026-12-26 20:32:11 IST · saved record 7371 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0900]`

`command`:

<!-- copy line=7371 part=0 field="input:command" bytes=2389 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && sed -i 's/^- \*\*Result:\*\* no `C:\\Users` paths, no user-directory names in any tracked content\./- **Result:** no `C:\\Users` paths and no user-directory names in any tracked content./' docs/SECURITY_AND_PRIVACY_AUDIT.md && grep -n 'user-directory' docs/SECURITY_AND_PRIVACY_AUDIT.md
W='private (working )?notes?|personal email|history (was |cleanup|rewrit)|rewrit(e|ing|ten).*histor|backup|clean-?up|purged|reflog|no-reply|working notes|must not be (published|deleted)|commit id'
echo "== cleanup wording left in docs"; git ls-files '*.md' | xargs grep -nHiE "$W"
S='gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|xox[baprs]-|AIza[0-9A-Za-z_-]{30}|BEGIN [A-Z ]*PRIVATE KEY-|(password|passwd|secret|api_?key|token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{6}'
Q='gmail|[WORK_DOMAIN_REDACTED]|[PERSONAL_NAME_REDACTED]|C:\\Users\\[a-z]|/c/Users|AppData|[LOCAL_USERNAME_REDACTED]'
echo "== secrets/personal: all commits"; git grep -n -iE "$S|$Q" $(git rev-list --all) -- . ':!package-lock.json' | cut -c1-150; echo "== working docs + dist"; git ls-files -z | xargs -0 grep -nHiE "$Q" | cut -c1-150; grep -rIlE 'gmail|kirtee|AppData' dist; echo "== metadata emails"; git log --all --format='%ae%n%ce' | sort | uniq -c
echo "== audit claims in source"; grep -rnE 'innerHTML|dangerouslySet|eval\(|localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest|_blank' src index.html || echo "none used"; grep -rnoE 'https?://[a-z0-9./_-]+' src index.html | sort -u
echo "== broken links"; python - <<'EOF'
import re,glob,os
bad=0
slug=lambda h: re.sub(r'[^\w\- ]','',h.strip().lower()).replace(' ','-')
for f in glob.glob('*.md')+glob.glob('docs/*.md'):
    for l in re.findall(r'\]\(([^)\s]+)\)',open(f,encoding='utf-8').read()):
        if l.startswith('http'): continue
        path,_,a=l.partition('#'); t=os.path.normpath(os.path.join(os.path.dirname(f),path)) if path else f
        if not os.path.exists(t): print('missing',f,l); bad+=1
        elif a and t.endswith('.md') and a not in [slug(h) for h in re.findall(r'^#+ (.*)$',open(t,encoding='utf-8').read(),re.M)]: print('anchor',f,l); bad+=1
print('bad links:',bad)
EOF
npm audit | tail -1; echo "== which commits still show the wording"; for c in $(git rev-list --reverse --all); do echo "$(git log -1 --format='%h %s' $c): $(git grep -iE "$W" $c -- '*.md' | wc -l) lines"; done
```

<!-- copy line=7371 part=0 field="input-rest" bytes=107 fenced=1 -->
```json
{
 "description": "Verify the audit's claims, links and privacy, and check what older commits still show"
}
```

---

### 2708. Tool result

*2026-12-26 20:32:18 IST · saved record 7372*

Tool: **Bash** · call `[TOOL_CALL_0900]`

<!-- copy line=7372 part=0.0 field="result" bytes=1404 fenced=1 -->
```text
58:- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
== cleanup wording left in docs
PROJECT_PROGRESS.md:76:- Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
docs/SECURITY_AND_PRIVACY_AUDIT.md:20:| Personal email addresses | **None found**, in file content or commit metadata |
== secrets/personal: all commits
== working docs + dist
== metadata emails
     12 [GITHUB_NOREPLY_EMAIL_REDACTED]
== audit claims in source
none used
index.html:18:https://careers.filesure.in/public/data/filings.json
index.html:23:https://careers.filesure.in/public/data/filings.json
src/components/story/Footer.tsx:12:https://careers.filesure.in/public/data/filings.json
src/components/ui/PageBoundary.tsx:17:https://careers.filesure.in/public/data/filings.json
== broken links
bad links: 0
found 0 vulnerabilities
== which commits still show the wording
02c45c5 Initial implementation: company intelligence story and financial analysis: 0 lines
6aec41b docs: update project progress and assignment compliance: 0 lines
077b124 feat: add data quality and source traceability: 0 lines
598ea7d feat: integrate company intelligence experience: 0 lines
1bdf827 feat: improve responsive design and accessibility: 0 lines
e284be7 chore: finalize project for submission: 18 lines
```

---

### 2709. Claude

*2026-12-26 20:32:20 IST · saved record 7375 · model claude-opus-5-6*

<!-- noreasoning line=7375 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2710. Claude

*2026-12-26 20:32:20 IST · saved record 7376 · model claude-opus-5-6*

<!-- copy line=7376 part=0 field="text" bytes=158 fenced=0 -->
All claims hold. One thing matters, though: the previous commit, `e284be7`, still contains the old wording. I'll commit as asked and cover that in the report.

---

### 2711. Claude

*2026-12-26 20:32:23 IST · saved record 7377 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0901]`

`command`:

<!-- copy line=7377 part=0 field="input:command" bytes=729 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && [ "$(git diff --name-only | sort | tr '\n' ' ')" = "PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md docs/SECURITY_AND_PRIVACY_AUDIT.md " ] && [ -z "$(git ls-files -o --exclude-standard)" ] && [ -z "$(git remote)" ] && git diff --check && git add PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md docs/SECURITY_AND_PRIVACY_AUDIT.md && git commit -q -F - <<'EOF'
docs: finalize public-facing audit documentation

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
EOF
git status; git log -1 --format='%H%n%an <%ae> | %cn <%ce>%n%B'; git show --stat --format= HEAD | cat; echo "remotes: [$(git remote -v)]"; git fsck --full; echo "fsck $?"; git rev-list --count --all; sha256sum data/raw/filings.json
```

<!-- copy line=7377 part=0 field="input-rest" bytes=75 fenced=1 -->
```json
{
 "description": "Commit the three documents and verify the final state"
}
```

---

### 2712. Tool result

*2026-12-26 20:32:24 IST · saved record 7378*

Tool: **Bash** · call `[TOOL_CALL_0901]`

<!-- copy line=7378 part=0.0 field="result" bytes=623 fenced=1 -->
```text
On branch main
nothing to commit, working tree clean
1294c6913ae30db768118a9bd85c45b4607ec4c7
Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
docs: finalize public-facing audit documentation

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>

 PROJECT_PROGRESS.md                |  4 +-
 docs/ASSIGNMENT_COMPLIANCE.md      |  2 +-
 docs/SECURITY_AND_PRIVACY_AUDIT.md | 86 +++++++++++---------------------------
 3 files changed, 27 insertions(+), 65 deletions(-)
remotes: []
fsck 0
7
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 2713. Claude

*2026-12-26 20:32:31 IST · saved record 7386 · model claude-opus-5-6*

<!-- copy line=7386 part=0 field="text" bytes=2348 fenced=0 -->
The documentation correction is committed locally as **`1294c69`**, "docs: finalize public-facing audit documentation". However, **the old wording is still in the previous commit, `e284be7`**, so anyone could read it in the commit history if you publish now.

## Files changed (3, documents only)

| File | Change |
|---|---|
| `docs/SECURITY_AND_PRIVACY_AUDIT.md` | Removed the four findings about notes and email cleanup, the history-rewrite section, the backup mention and the note on where development records are kept. Renumbered the remaining findings. |
| `PROJECT_PROGRESS.md` | Replaced the cleanup entry with a one-line audit result, and dropped a note about publishing approval. |
| `docs/ASSIGNMENT_COMPLIANCE.md` | Reworded one sentence that mentioned a secrets review. |

- **Kept in the audit:** the secret scan, dataset names, local paths, build output, preview page and the full application security table.
- **Added to the audit:** a short limits section. It says headers can't be checked until deployment and that there is no Content-Security-Policy yet.

## Checks
- **Old wording:** none left in the current documents.
- **Privacy:** no secrets, personal email or local paths in the current files or any of the seven commits. All seven use your no-reply address.
- **Audit claims:** I rechecked the main ones against the source code, including no storage, no network calls and no HTML injection.
- **Links and dependencies:** no broken links between documents, and 0 dependency vulnerabilities.
- **State:** the working tree is clean, there is no remote, and nothing was pushed or deployed. Code, calculations, data, design and tests are untouched.

## The old wording in `e284be7`
That version says private notes and a personal email were removed, that history was rewritten, and that a private backup exists. It doesn't reveal the email, the notes or the backup's location.

I recommend combining the last two commits into one before you publish. The final files would be identical, the first five commits would keep their hashes, and the old wording would disappear from the history. I haven't done this, because it rewrites history and needs your approval.

May I combine `e284be7` and `1294c69` into a single local commit named "chore: finalize project for submission", and purge the two old versions from this repository?

---

### 2714. User

*2026-12-26 20:33:44 IST · saved record 7389*

<!-- copy line=7389 part=0 field="text" bytes=828 fenced=1 -->
```text


<pasted_content id="99dc">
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

```

---

### 2715. Claude

*2026-12-26 20:33:45 IST · saved record 7393 · model claude-opus-5-6*

<!-- noreasoning line=7393 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2716. Claude

*2026-12-26 20:33:46 IST · saved record 7394 · model claude-opus-5-6*

<!-- copy line=7394 part=0 field="text" bytes=141 fenced=0 -->
The documentation cleanup is already committed, so this is verification only. I'll check everything fresh rather than repeat earlier results.

---

### 2717. Claude

*2026-12-26 20:33:55 IST · saved record 7395 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0902]`

`command`:

<!-- copy line=7395 part=0 field="input:command" bytes=2414 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && E='[GITHUB_NOREPLY_EMAIL_REDACTED]'; echo "== commits"; git log --all --format='%h | %an <%ae> | %cn <%ce> | %s'; echo "commits: $(git rev-list --count --all); not matching identity: $(git log --all --format='%an|%ae|%cn|%ce' | grep -vcxF "Kirtee Bhat|$E|Kirtee Bhat|$E")"
echo "== status"; git status; echo "stash: [$(git stash list)] refs:"; git for-each-ref | cat; echo "HEAD $(git rev-parse HEAD)"; echo "remotes: [$(git remote -v)] config remotes: [$(git config --get-regexp '^remote\.|^branch\.|^url\.')]"; echo "local email: $(git config --local user.email)"
echo "== every file name ever committed: suspicious"; git log --all --name-only --format= | sort -u | grep -iE '\.env|backup|\.bundle|transcript|chat|export|conversation|\.jsonl|\.pem|\.key$|\.p12|credential|scratch|\.log$|\.zip' || echo none; echo "distinct paths ever: $(git log --all --name-only --format= | sort -u | grep -c .) ; tracked now: $(git ls-files | wc -l)"
S='gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|xox[baprs]-|AIza[0-9A-Za-z_-]{30}|BEGIN [A-Z ]*PRIVATE KEY-|(password|passwd|secret|api_?key|token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{6}'; Q='gmail|[PERSONAL_EMAIL_REDACTED]|[WORK_DOMAIN_REDACTED]|[PERSONAL_NAME_REDACTED]|C:\\Users\\[a-z]|/c/Users|AppData|[LOCAL_USERNAME_REDACTED]|[PRIVATE_BACKUP_PATH_REDACTED]'
echo "== all objects, secrets or personal"; n=0; for h in $(git cat-file --batch-all-objects --batch-check='%(objecttype) %(objectname)' | awk '$1!="tree"{print $2}'); do n=$((n+1)); git cat-file -p $h | grep -aqiE "$S|$Q" && echo "HIT $h"; done; echo "scanned $n blobs and commits"
echo "== any other email in content or messages"; { git grep -hoiE '[a-z0-9._%+-]+@[a-z0-9-]+\.[a-z]{2,}' $(git rev-list --all) -- . ':!package-lock.json'; git log --all --format=%B | grep -oiE '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}'; } | sort | uniq -c
echo "== cleanup wording per commit"; for c in $(git rev-list --reverse --all); do echo "$(git log -1 --format=%h $c): $(git grep -iE 'private (working )?notes?|history (was |cleanup|rewrit)|backup of|working notes|must not be (published|deleted)' $c -- '*.md' | wc -l)"; done
echo "== fsck"; git fsck --full; echo $?; sha256sum data/raw/filings.json; echo "== doc changes"; git show --stat --format='%H %s' HEAD | cat; git diff HEAD~1 HEAD -- PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md | grep '^[-+]' | cut -c1-260
```

<!-- copy line=7395 part=0 field="input-rest" bytes=117 fenced=1 -->
```json
{
 "description": "Freshly verify identities, cleanliness, privacy and remote state across all history (read-only)"
}
```

---

### 2718. Tool result

*2026-12-26 20:34:40 IST · saved record 7396*

Tool: **Bash** · call `[TOOL_CALL_0902]`

<!-- copy line=7396 part=0.0 field="result" bytes=3009 fenced=1 -->
```text
== commits
1294c69 | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | docs: finalize public-facing audit documentation
e284be7 | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | chore: finalize project for submission
1bdf827 | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | feat: improve responsive design and accessibility
598ea7d | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | feat: integrate company intelligence experience
077b124 | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | feat: add data quality and source traceability
6aec41b | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | docs: update project progress and assignment compliance
02c45c5 | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Initial implementation: company intelligence story and financial analysis
commits: 7; not matching identity: 0
== status
On branch main
nothing to commit, working tree clean
stash: [] refs:
1294c6913ae30db768118a9bd85c45b4607ec4c7 commit	refs/heads/main
HEAD 1294c6913ae30db768118a9bd85c45b4607ec4c7
remotes: [] config remotes: []
local email: [GITHUB_NOREPLY_EMAIL_REDACTED]
== every file name ever committed: suspicious
none
distinct paths ever: 127 ; tracked now: 126
== all objects, secrets or personal
scanned 259 blobs and commits
== any other email in content or messages
      7 noreply@anthropic.com
== cleanup wording per commit
02c45c5: 0
6aec41b: 0
077b124: 0
598ea7d: 0
1bdf827: 0
e284be7: 11
1294c69: 0
== fsck
0
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
== doc changes
1294c6913ae30db768118a9bd85c45b4607ec4c7 docs: finalize public-facing audit documentation

 PROJECT_PROGRESS.md                |  4 +-
 docs/ASSIGNMENT_COMPLIANCE.md      |  2 +-
 docs/SECURITY_AND_PRIVACY_AUDIT.md | 86 +++++++++++---------------------------
 3 files changed, 27 insertions(+), 65 deletions(-)
--- a/PROJECT_PROGRESS.md
+++ b/PROJECT_PROGRESS.md
-- Privacy: private working notes were removed from all of Git history and from the current documents. Code, data, messages and dates in the five commits are unchanged; every commit id is new. No secrets, personal identifiers or local paths were found. The aut
+- Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
-- `noindex` stays. Publishing the repository needs separate approval
+- `noindex` stays: the page is shared by direct link
--- a/docs/ASSIGNMENT_COMPLIANCE.md
+++ b/docs/ASSIGNMENT_COMPLIANCE.md
-A review found no secrets, and these differences between documents and build:
+A review found these differences between the documents and the build:
```

---

### 2719. Claude

*2026-12-26 20:34:47 IST · saved record 7405 · model claude-opus-5-6*

<!-- noreasoning line=7405 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2720. Claude

*2026-12-26 20:34:48 IST · saved record 7406 · model claude-opus-5-6*

<!-- copy line=7406 part=0 field="text" bytes=2621 fenced=0 -->
The local repository is clean and ready to connect, except for one decision. The previous commit, `e284be7`, still shows the old cleanup wording. Your GitHub repository is already public, so anyone could read it as soon as you push.

**Final commit:** `1294c6913ae30db768118a9bd85c45b4607ec4c7`, "docs: finalize public-facing audit documentation"

The documentation cleanup was already finished in that commit, so I made no changes this time.

## Verification
1. **Identity:** there are **seven** commits, not six, because the cleanup added one. All seven use Kirtee Bhat and `[GITHUB_NOREPLY_EMAIL_REDACTED]` for both author and committer.
2. **Git status:** "nothing to commit, working tree clean". `git fsck --full` reports no problems.
3. **Remote:** none configured, and nothing pushed or deployed.
4. **Privacy:** I scanned the contents and messages of every commit, plus every file name ever committed.

| Check | Result |
|---|---|
| Private backup | Not included |
| Environment files | None |
| Secrets | None found |
| Personal email | None |
| AI chat exports | None |
| Local machine paths | None |

The only other email address is `noreply@anthropic.com`, in the co-author line of each commit message.

## Documentation changes in `1294c69`
- **`docs/SECURITY_AND_PRIVACY_AUDIT.md`:**
  - Removed the findings about notes and email cleanup, the history-rewrite section, the backup mention and the note on where development records are kept.
  - Kept the security findings and renumbered them.
  - Added a short limits section.
- **`PROJECT_PROGRESS.md`:** replaced the cleanup entry with a one-line audit result, and dropped the note about publishing approval.
- **`docs/ASSIGNMENT_COMPLIANCE.md`:** reworded one sentence that mentioned a secrets review.

## Decision before pushing
`e284be7` says that private notes and a personal email were removed, that history was rewritten, and that a private backup exists. It doesn't reveal the email, the notes or the backup's location.

I recommend combining the last two commits before the first push, because removing the wording afterwards would need a force push, and copies may already exist. The final files would stay identical, the first five commits would keep their hashes, and you'd have six commits in total.

To connect afterwards, I'll need the repository's URL. Please also tell me if GitHub created it with a README, licence or `.gitignore`, because that would block a plain first push.

May I combine `e284be7` and `1294c69` into one local commit named "chore: finalize project for submission", and purge the two old versions from this repository?

---

### 2721. User

*2026-12-26 20:38:52 IST · saved record 7409*

<!-- copy line=7409 part=0 field="text" bytes=1003 fenced=1 -->
```text


<pasted_content id="99dc">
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

```

---

### 2722. Claude

*2026-12-26 20:38:55 IST · saved record 7413 · model claude-opus-5-6*

<!-- noreasoning line=7413 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2723. Claude

*2026-12-26 20:38:56 IST · saved record 7414 · model claude-opus-5-6*

<!-- copy line=7414 part=0 field="text" bytes=129 fenced=0 -->
I'll save a private bundle first, then build the combined commit directly from the final file tree, so the contents can't differ.

---

### 2724. Claude

*2026-12-26 20:39:06 IST · saved record 7415 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0903]`

`command`:

<!-- copy line=7415 part=0 field="input:command" bytes=2919 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && B="[PRIVATE_BACKUP_PATH_REDACTED]"; E='[GITHUB_NOREPLY_EMAIL_REDACTED]'; OLD=1294c6913ae30db768118a9bd85c45b4607ec4c7; BASE=$(git rev-parse 1bdf827)
[ "$(git rev-parse main)" = $OLD ] && [ "$(git rev-parse HEAD~2)" = $BASE ] && [ -z "$(git status --porcelain)" ] && [ -z "$(git remote)" ] || { echo "unexpected state, stopping"; exit 1; }
git bundle create "$B/[PRIVATE_BACKUP_FILE_REDACTED]" --all 2>/dev/null && git bundle verify "$B/[PRIVATE_BACKUP_FILE_REDACTED]" >/dev/null 2>&1 && echo "bundle ok" || exit 1
T=$(git rev-parse $OLD^{tree}); FIVE=$(git rev-list $BASE); fp(){ git ls-files | sort | xargs -d '\n' sha256sum | sha256sum; }; F1=$(fp)
NEW=$(printf 'chore: finalize project for submission\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' | GIT_AUTHOR_NAME='Kirtee Bhat' GIT_AUTHOR_EMAIL="$E" GIT_COMMITTER_NAME='Kirtee Bhat' GIT_COMMITTER_EMAIL="$E" GIT_AUTHOR_DATE="$(git log -1 --format=%aI e284be7)" git commit-tree $T -p $BASE) && git update-ref refs/heads/main $NEW $OLD || exit 1
rm -f .git/ORIG_HEAD; git reflog expire --expire=now --expire-unreachable=now --all && git gc -q --prune=now
echo "== history"; git log --all --format='%H%n  %s%n  author %an <%ae>%n  committer %cn <%ce>'; echo "commits: $(git rev-list --count --all)"
[ "$(git rev-parse HEAD^{tree})" = $T ] && echo "final tree identical: $T"; [ "$F1" = "$(fp)" ] && echo "working files identical ($(git ls-files | wc -l))"; [ "$(git rev-list HEAD~1)" = "$FIVE" ] && echo "first five hashes unchanged"
for h in e284be7b03df4dcab2ea06b013bfd46a69b2b1fe $OLD; do git cat-file -e $h 2>/dev/null && echo "$h STILL PRESENT" || echo "$h gone"; done
echo "== fsck"; git fsck --full; echo "exit $?"
P='gmail|[PERSONAL_EMAIL_REDACTED]|[WORK_DOMAIN_REDACTED]|[PERSONAL_NAME_REDACTED]|C:\\Users\\[a-z]|/c/Users|AppData|[LOCAL_USERNAME_REDACTED]|[PRIVATE_BACKUP_PATH_REDACTED]|private (working )?notes?|history (was |cleanup|rewrit)|backup of|working notes|must not be (published|deleted)|standing rules|master instruction|MCP server|gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|AIza[0-9A-Za-z_-]{30}|xox[baprs]-|BEGIN [A-Z ]*PRIVATE KEY-|(password|passwd|secret|api_?key|token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{6}'
echo "== privacy scan"; git grep -niE "$P" $(git rev-list --all) -- . | cut -c1-160; git log --all --format=%B | grep -iE "$P"; n=0; for h in $(git cat-file --batch-all-objects --batch-check='%(objecttype) %(objectname)' | awk '$1!="tree"{print $2}'); do n=$((n+1)); git cat-file -p $h | grep -aqiE "$P" && echo "HIT $h"; done; echo "scanned $n objects"; git log --all --name-only --format= | sort -u | grep -iE '\.env|backup|\.bundle|transcript|chat|export|\.jsonl|\.pem|credential' || echo "no suspicious file names"
echo "== status"; git status; echo "remotes: [$(git remote -v)] stash: [$(git stash list)]"; git for-each-ref; sha256sum data/raw/filings.json
```

<!-- copy line=7415 part=0 field="input-rest" bytes=102 fenced=1 -->
```json
{
 "description": "Back up, combine the last two commits, purge the old ones, and verify everything"
}
```

---

### 2725. Tool result

*2026-12-26 20:39:54 IST · saved record 7416*

Tool: **Bash** · call `[TOOL_CALL_0903]`

<!-- copy line=7416 part=0.0 field="result" bytes=1807 fenced=1 -->
```text
bundle ok
== history
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c
  chore: finalize project for submission
  author Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
1bdf827d2313289a021a1428aa0d8afe8e70a3f7
  feat: improve responsive design and accessibility
  author Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
598ea7d9d6ff92182081d9ef9e48a6d3cdf5d67e
  feat: integrate company intelligence experience
  author Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
077b124e5174f2aea18944a5a28fdf105e9ceb6f
  feat: add data quality and source traceability
  author Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
6aec41bc2ea3bb7a60686a225e7502fca458defa
  docs: update project progress and assignment compliance
  author Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
02c45c55456fe7b308eb8d41638a9ded8a1eaa46
  Initial implementation: company intelligence story and financial analysis
  author Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
  committer Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
commits: 6
final tree identical: 24df3534046e889115f3d611641cf17a5a9603ea
working files identical (126)
first five hashes unchanged
e284be7b03df4dcab2ea06b013bfd46a69b2b1fe gone
1294c6913ae30db768118a9bd85c45b4607ec4c7 gone
== fsck
exit 0
== privacy scan
scanned 255 objects
no suspicious file names
== status
On branch main
nothing to commit, working tree clean
remotes: [] stash: []
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c commit	refs/heads/main
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c *data/raw/filings.json
```

---

### 2726. Claude

*2026-12-26 20:40:00 IST · saved record 7425 · model claude-opus-5-6*

<!-- copy line=7425 part=0 field="text" bytes=2050 fenced=0 -->
The two commits are now one, **`ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c`**, and the old cleanup wording is gone from the history. Nothing was pushed, published or deployed, and no privacy issue now stands in the way of pushing.

## Six-commit history

| # | Commit | Message |
|---|---|---|
| 6 | `ce37f6b` (new) | chore: finalize project for submission |
| 5 | `1bdf827` | feat: improve responsive design and accessibility |
| 4 | `598ea7d` | feat: integrate company intelligence experience |
| 3 | `077b124` | feat: add data quality and source traceability |
| 2 | `6aec41b` | docs: update project progress and assignment compliance |
| 1 | `02c45c5` | Initial implementation: company intelligence story and financial analysis |

## Verification

| Requirement | Result |
|---|---|
| Final file contents | Identical; all 126 files match |
| First five commit hashes | Unchanged |
| Author and committer | Kirtee Bhat, `[GITHUB_NOREPLY_EMAIL_REDACTED]`, on all six |
| Old commits `e284be7` and `1294c69` | Purged from this repository |
| `git fsck --full` | No problems |
| Personal email, private notes, backup paths, secrets | None found in any file version or commit message |
| Environment files, backups, AI chat exports | None |
| Working tree | Clean |
| Remote | None |

- **Commit message:** the title is exactly as you specified. The `Co-Authored-By: Claude` line stays in the message body, as on your other five commits.
- **Backup:** I saved the previous history to your private backup folder first. Keep that folder off GitHub.

## Next step
To connect and push, I need two things from you:
1. The full URL of your `filesure-company-story` repository.
2. Whether GitHub created it with a README, licence or `.gitignore`. If it did, a plain first push will be rejected, and we'd need to choose how to handle that.

Because the repository is already public, everything in these six commits becomes visible as soon as it's pushed.

What is the repository URL, and do you approve adding it as the `origin` remote and pushing `main` to it?

---

### 2727. User

*2026-12-26 20:41:27 IST · saved record 7428*

<!-- copy line=7428 part=0 field="text" bytes=1693 fenced=1 -->
```text


<pasted_content id="99dc">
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

### 2728. Claude

*2026-12-26 20:41:29 IST · saved record 7432 · model claude-opus-5-6*

<!-- noreasoning line=7432 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2729. Claude

*2026-12-26 20:41:30 IST · saved record 7433 · model claude-opus-5-6*

<!-- copy line=7433 part=0 field="text" bytes=135 fenced=0 -->
I'll run every pre-check first, including asking GitHub whether the repository is really empty. The push only happens if they all pass.

---

### 2730. Claude

*2026-12-26 20:41:35 IST · saved record 7434 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0904]`

`command`:

<!-- copy line=7434 part=0 field="input:command" bytes=1755 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && U='https://github.com/kirteebhat/filesure-company-story'; E='[GITHUB_NOREPLY_EMAIL_REDACTED]'; stop(){ echo "STOP: $1"; exit 1; }
[ "$(git rev-parse --show-toplevel)" = "[PROJECT_FOLDER]" ] || [ "$(git rev-parse --show-toplevel)" = "[PROJECT_FOLDER]" ] || stop "wrong directory $(git rev-parse --show-toplevel)"; grep -q '"name": "filesure-company-story"' package.json || stop "not the project"; echo "1 directory ok"
[ "$(git branch --show-current)" = main ] || stop branch; echo "2 branch main"
[ -z "$(git status --porcelain)" ] || stop "tree not clean"; echo "3 clean"
diff <(git log --all --format='%h %s') - <<'EOF' || stop "history differs"
ce37f6b chore: finalize project for submission
1bdf827 feat: improve responsive design and accessibility
598ea7d feat: integrate company intelligence experience
077b124 feat: add data quality and source traceability
6aec41b docs: update project progress and assignment compliance
02c45c5 Initial implementation: company intelligence story and financial analysis
EOF
echo "4 history exact"
[ "$(git log --all --format='%an|%ae|%cn|%ce' | grep -cxF "Kirtee Bhat|$E|Kirtee Bhat|$E")" = 6 ] || stop identity; echo "5 identities ok"
[ -z "$(git remote)" ] || stop "remote exists"; echo "6 no remote"
git ls-files | grep -iE '\.env|backup|\.bundle|transcript|chat|export|\.jsonl' && stop "unexpected file"
R=$(GIT_TERMINAL_PROMPT=0 timeout 60 git ls-remote "$U" 2>&1); rc=$?; echo "ls-remote exit $rc: [$R]"; [ $rc = 0 ] || stop "cannot read the repository"; [ -z "$R" ] || stop "remote is not empty"; echo "repository is empty"
git remote add origin "$U"; [ "$(git remote get-url origin)" = "$U" ] && [ "$(git remote get-url --push origin)" = "$U" ] || stop "url mismatch"; git remote -v
```

<!-- copy line=7434 part=0 field="input-rest" bytes=87 fenced=1 -->
```json
{
 "description": "Run all pre-push checks, confirm GitHub repo is empty, add origin"
}
```

---

### 2731. Tool result

*2026-12-26 20:41:38 IST · saved record 7435*

Tool: **Bash** · call `[TOOL_CALL_0904]`

<!-- copy line=7435 part=0.0 field="result" bytes=256 fenced=1 -->
```text
1 directory ok
2 branch main
3 clean
4 history exact
5 identities ok
6 no remote
ls-remote exit 0: []
repository is empty
origin	https://github.com/kirteebhat/filesure-company-story (fetch)
origin	https://github.com/kirteebhat/filesure-company-story (push)
```

---

### 2732. Claude

*2026-12-26 20:41:40 IST · saved record 7438 · model claude-opus-5-6*

<!-- copy line=7438 part=0 field="text" bytes=163 fenced=0 -->
All checks pass: the repository is empty and the remote URL matches exactly. Now I'll push `main`, without force. Windows may open a GitHub sign-in window for you.

---

### 2733. Claude

*2026-12-26 20:41:41 IST · saved record 7439 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0905]`

`command`:

<!-- copy line=7439 part=0 field="input:command" bytes=200 fenced=1 -->
```bash
cd "[PROJECT_FOLDER]" && GIT_TERMINAL_PROMPT=0 timeout 280 git push -u origin main 2>&1; echo "push exit $?"; echo "local  $(git rev-parse main)"; GIT_TERMINAL_PROMPT=0 timeout 60 git ls-remote origin
```

<!-- copy line=7439 part=0 field="input-rest" bytes=107 fenced=1 -->
```json
{
 "description": "Push main to origin without force and read back the remote branch",
 "timeout": 360000
}
```

---

### 2734. Tool result

*2026-12-26 20:41:46 IST · saved record 7446*

Tool: **Bash** · call `[TOOL_CALL_0905]`

<!-- copy line=7446 part=0.0 field="result" bytes=297 fenced=1 -->
```text
To https://github.com/kirteebhat/filesure-company-story
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
push exit 0
local  ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c	HEAD
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c	refs/heads/main
```

---

### 2735. Claude

*2026-12-26 20:41:47 IST · saved record 7449 · model claude-opus-5-6*

<!-- noreasoning line=7449 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 2736. Claude

*2026-12-26 20:41:47 IST · saved record 7450 · model claude-opus-5-6*

<!-- copy line=7450 part=0 field="text" bytes=120 fenced=0 -->
The push succeeded. Next I'll check what a stranger sees: an anonymous clone with no credentials, plus the public pages.

---

### 2737. Claude

*2026-12-26 20:41:53 IST · saved record 7451 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL_CALL_0906]`

`command`:

<!-- copy line=7451 part=0 field="input:command" bytes=1629 fenced=1 -->
```bash
P="[LOCAL_USER_PATH_REDACTED]/AppData/Local/Temp/claude/s/[SESSION_IDENTIFIER_REDACTED]/scratchpad/public-clone"; cd "[PROJECT_FOLDER]"; U=https://github.com/kirteebhat/filesure-company-story; RAW=https://raw.githubusercontent.com/kirteebhat/filesure-company-story/main
(rm -rf "$P"; GIT_TERMINAL_PROMPT=0 git -c credential.helper= clone -q "$U" "$P" && echo "anonymous clone ok: $(git -C "$P" rev-parse HEAD), $(git -C "$P" rev-list --count --all) commits, $(git -C "$P" ls-files | wc -l) files"; [ "$(git -C "$P" rev-parse HEAD^{tree})" = "$(git rev-parse HEAD^{tree})" ] && echo "tree identical to local"; git -C "$P" log --all --format='%an <%ae> | %cn <%ce>' | sort | uniq -c; git -C "$P" fsck --full && echo "clone fsck ok"; git -C "$P" grep -niE 'gmail|[WORK_DOMAIN_REDACTED]|AppData|[PRIVATE_BACKUP_PATH_REDACTED]|working notes' $(git -C "$P" rev-list --all) -- . | wc -l) &
(for f in "" /blob/main/README.md /blob/main/docs/SECURITY_AND_PRIVACY_AUDIT.md /tree/main/src /commits/main; do echo "$(curl -s -o /dev/null -w '%{http_code}' "$U$f") $f"; done) &
(for f in README.md data/raw/filings.json vercel.json src/App.tsx; do echo "$(curl -s "$RAW/$f" | sha256sum | cut -c1-16) remote / $(git show HEAD:$f 2>/dev/null | sha256sum | cut -c1-16) local $f"; done) &
(curl -s https://api.github.com/repos/kirteebhat/filesure-company-story | grep -E '"(full_name|private|visibility|default_branch|has_pages|size)"'; curl -s https://api.github.com/repos/kirteebhat/filesure-company-story/branches | grep '"name"') & wait
echo "== local"; git status -sb; git remote -v; git rev-list --count --all; git rev-parse HEAD origin/main
```

<!-- copy line=7451 part=0 field="input-rest" bytes=85 fenced=1 -->
```json
{
 "description": "Verify the public repository anonymously and compare with local"
}
```

---

### 2738. Tool result

*2026-12-26 20:41:59 IST · saved record 7452*

Tool: **Bash** · call `[TOOL_CALL_0906]`

<!-- copy line=7452 part=0.0 field="result" bytes=1024 fenced=1 -->
```text
  "full_name": "kirteebhat/filesure-company-story",
  "private": false,
  "size": 0,
  "has_pages": false,
  "visibility": "public",
  "default_branch": "main",
200 
8682ccd94eb8d546 remote / 8682ccd94eb8d546 local README.md
    "name": "main",
anonymous clone ok: ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c, 6 commits, 126 files
200 /blob/main/README.md
tree identical to local
ba2e47f2f4185975 remote / ba2e47f2f4185975 local data/raw/filings.json
      6 Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]> | Kirtee Bhat <[GITHUB_NOREPLY_EMAIL_REDACTED]>
clone fsck ok
0
200 /blob/main/docs/SECURITY_AND_PRIVACY_AUDIT.md
56b30f8cb1219ca1 remote / 56b30f8cb1219ca1 local vercel.json
200 /tree/main/src
7b73621933a573ee remote / 7b73621933a573ee local src/App.tsx
200 /commits/main
== local
## main...origin/main
origin	https://github.com/kirteebhat/filesure-company-story (fetch)
origin	https://github.com/kirteebhat/filesure-company-story (push)
6
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c
```

---

### 2739. Claude

*2026-12-26 20:42:06 IST · saved record 7454 · model claude-opus-5-6*

<!-- copy line=7454 part=0 field="text" bytes=2067 fenced=0 -->
The project is now public on GitHub, and what's there matches your local repository exactly. The push was a normal one, not forced, and nothing was deployed to Vercel.

| Item | Result |
|---|---|
| Push | Succeeded, new branch `main` created |
| Remote URL | https://github.com/kirteebhat/filesure-company-story |
| Branch | `main`, tracking `origin/main` |
| Latest commit, local and GitHub | `ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c` |

## Before the push
All your checks passed: the right project folder, on `main`, a clean working tree, the exact six commits, the correct name and email on each, and no existing remote. GitHub confirmed the repository was empty.

## Public check, without signing in
- **Download:** an anonymous copy has all 6 commits and 126 files, and its contents are identical to yours. Its integrity check passes.
- **Pages:** the repository home, README, privacy audit, `src` folder and commit list all open.
- **File contents:** `README.md`, `filings.json`, `vercel.json` and `App.tsx` match your local copies.
- **Identity:** all six commits show Kirtee Bhat with your no-reply address.
- **Privacy:** no personal email, private notes or backup paths in the public copy. The private backup and AI chat exports were not uploaded.

No commits were created or changed, and your working tree is still clean.

## Still to do
- **Vercel:** the configuration is ready, but it hasn't been run there yet. Once it's live, `docs/FINAL_QA_CHECKLIST.md` should be run against the public address.
- **Project log:** `PROJECT_PROGRESS.md` still says "Not pushed, not deployed". I left it because you asked for no new commits; it can be updated along with the live address after deployment.
- **Before you submit:** the assignment brief hasn't been read, the real phone and Windows Narrator checks haven't been done, and the AI chat exports are waiting for Phase 15.

The next step is the Vercel deployment, whenever you're ready to approve it. You'd need to sign in to Vercel yourself, and importing this GitHub repository there is the simplest route.
