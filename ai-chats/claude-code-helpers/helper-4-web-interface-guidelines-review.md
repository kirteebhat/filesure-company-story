# Claude Code helper: Web interface guidelines review

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Claude started this helper during the main conversation. The user did not type in it.

---

### 1. Automatic notification, delivered while Claude was working

*2026-12-26 16:09:23 IST · saved record 1*

<!-- copy line=1 part=0 field="queued" bytes=20 fenced=1 -->
```text
continue the working
```

---

### 2. Task given to the helper by Claude

*2026-12-26 16:42:04 IST · saved record 2*

<!-- copy line=2 part=0 field="text" bytes=1746 fenced=1 -->
```text
You are reviewing UI code for compliance with the Web Interface Guidelines. This is READ-ONLY: do not edit, create or delete any file, do not run git commands that change state, do not start any server or build, and do not use ports 4173, 4175, 4176 or 5173 (they are in use).

Steps:
1. Read the guidelines and output format from [PRIVATE LOCAL PATH REDACTED]\.claude\skills\web-design-guidelines\references\command.md and follow that output format exactly.
2. The project is at [PROJECT FOLDER] (React 19, TypeScript, Tailwind 4, Vite). Review these changed or new UI files (paths relative to src/):
   components/chart/MarginLine.tsx, components/chart/YearBars.tsx, components/story/Changes.tsx, components/story/Closing.tsx, components/story/Filings.tsx, components/story/Header.tsx, components/story/Money.tsx, components/story/Opening.tsx, components/story/RecordMap.tsx, components/story/Section.tsx, components/story/Timeline.tsx, components/story/YearPanel.tsx, components/story/YearPicker.tsx, components/ui/Amount.tsx, components/ui/Badge.tsx, components/ui/RawFields.tsx, components/ui/SourceRef.tsx, lib/links.ts, lib/useArrivals.ts
3. To see what changed in this work, run: git -C "[PROJECT FOLDER]" diff -- src (the uncommitted changes). Give findings on the changed lines first. Mark any finding on an unchanged line as pre-existing.

Rules for your report:
- Report only findings you have verified by reading the actual code. Quote the line.
- Use file:line format, grouped by file, most important first.
- Do not invent issues. If a guideline does not apply, skip it. If a file has no findings, say so.
- Keep the whole report under 700 words. End with a count of findings and how many were introduced by the uncommitted change.
```

---

### 3. Automatic note

*2026-12-26 16:42:04 IST · saved record 4*

<!-- copy line=4 part=0 field="text" bytes=419 fenced=1 -->
```text
<system-reminder>
Your final report is delivered through SubagentHandback: when your work is complete, call SubagentHandback({message: <your full report>}). The call ends your run, so make it your last step. Only a SubagentHandback call reaches your caller as your result; plain text you write at the end is not delivered. Do not also send the report with SendMessage: your caller would get it twice.
</system-reminder>
```

---

### 4. Claude

*2026-12-26 16:42:08 IST · saved record 18 · model claude-haiku-5-5*

<!-- noreasoning line=18 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 5. Claude

*2026-12-26 16:42:09 IST · saved record 19 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1061]`

<!-- copy line=19 part=0 field="input-rest" bytes=113 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\.claude\\skills\\web-design-guidelines\\references\\command.md"
}
```

---

### 6. Claude

*2026-12-26 16:42:09 IST · saved record 20 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 1062]`

<!-- copy line=20 part=0 field="input-rest" bytes=116 fenced=1 -->
```json
{
 "command": "git -C \"[PROJECT FOLDER]\" diff -- src",
 "description": "Show uncommitted diff for src directory"
}
```

---

### 7. Tool result

*2026-12-26 16:42:09 IST · saved record 21*

Tool: **Read** · call `[TOOL CALL 1061]`

<!-- copy line=21 part=0.0 field="result" bytes=8715 fenced=1 -->
````text
1	---
2	description: Review UI code for Vercel Web Interface Guidelines compliance
3	argument-hint: <file-or-pattern>
4	---
5	
6	# Web Interface Guidelines
7	
8	Review these files for compliance: $ARGUMENTS
9	
10	Read files, check against rules below. Output concise but comprehensive—sacrifice grammar for brevity. High signal-to-noise.
11	
12	## Rules
13	
14	### Accessibility
15	
16	- Icon-only buttons need `aria-label`
17	- Form controls need `<label>` or `aria-label`
18	- Interactive elements need keyboard handlers (`onKeyDown`/`onKeyUp`)
19	- `<button>` for actions, `<a>`/`<Link>` for navigation (not `<div onClick>`)
20	- Images need `alt` (or `alt=""` if decorative)
21	- Decorative icons need `aria-hidden="true"`
22	- Async updates (toasts, validation) need `aria-live="polite"`
23	- Use semantic HTML (`<button>`, `<a>`, `<label>`, `<table>`) before ARIA
24	- Headings hierarchical `<h1>`–`<h6>`; include skip link for main content
25	- `scroll-margin-top` on heading anchors
26	- Meaningful media needs captions, transcripts, or descriptions as applicable
27	- Media controls need keyboard support; decorative media needs assistive-tech hiding
28	
29	### Focus States
30	
31	- Interactive elements need visible focus: `focus-visible:ring-*` or equivalent
32	- Never `outline-none` / `outline: none` without focus replacement
33	- Use `:focus-visible` over `:focus` (avoid focus ring on click)
34	- Group focus with `:focus-within` for compound controls
35	- Sticky headers/footers/overlays must not cover the focused element
36	
37	### Forms
38	
39	- Inputs need `autocomplete` and meaningful `name`
40	- Use correct `type` (`email`, `tel`, `url`, `number`) and `inputmode`
41	- Never block paste (`onPaste` + `preventDefault`)
42	- Labels clickable (`htmlFor` or wrapping control)
43	- Disable spellcheck on emails, codes, usernames (`spellCheck={false}`)
44	- Checkboxes/radios: label + control share single hit target (no dead zones)
45	- Submit button stays enabled until request starts; spinner during request
46	- Errors inline next to fields; focus first error on submit
47	- Placeholders end with `…` and show example pattern
48	- `autocomplete="off"` on non-auth fields to avoid password manager triggers
49	- Warn before navigation with unsaved changes (`beforeunload` or router guard)
50	
51	### Animation
52	
53	- Honor `prefers-reduced-motion` (provide reduced variant or disable)
54	- Animate `transform`/`opacity` only (compositor-friendly)
55	- Never `transition: all`—list properties explicitly
56	- Set correct `transform-origin`
57	- SVG: transforms on `<g>` wrapper with `transform-box: fill-box; transform-origin: center`
58	- Animations interruptible—respond to user input mid-animation
59	- Autoplay motion >5 seconds alongside other content needs pause, stop, or hide controls
60	- Muted decorative loops must stop under `prefers-reduced-motion`
61	
62	### Typography
63	
64	- `…` not `...`
65	- Curly quotes `“` `”` not straight `"`
66	- Non-breaking spaces: `10&nbsp;MB`, `⌘&nbsp;K`, brand names
67	- Loading states end with `…`: `"Loading…"`, `"Saving…"`
68	- `font-variant-numeric: tabular-nums` for number columns/comparisons
69	- Use `text-wrap: balance` or `text-pretty` on headings (prevents widows)
70	
71	### Content Handling
72	
73	- Text containers handle long content: `truncate`, `line-clamp-*`, or `break-words`
74	- Flex children need `min-w-0` to allow text truncation
75	- Handle empty states—don't render broken UI for empty strings/arrays
76	- User-generated content: anticipate short, average, and very long inputs
77	
78	### Images
79	
80	- `<img>` needs explicit `width` and `height` (prevents CLS)
81	- Below-fold images: `loading="lazy"`
82	- Above-fold critical images: `priority` or `fetchpriority="high"`
83	
84	### Performance
85	
86	- Large lists (>50 items): virtualize (`virtua`, `content-visibility: auto`)
87	- No layout reads in render (`getBoundingClientRect`, `offsetHeight`, `offsetWidth`, `scrollTop`)
88	- Batch DOM reads/writes; avoid interleaving
89	- Prefer uncontrolled inputs; controlled inputs must be cheap per keystroke
90	- Add `<link rel="preconnect">` for CDN/asset domains
91	- Critical fonts: `<link rel="preload" as="font">` with `font-display: swap`
92	- Prefer `<video autoplay muted loop playsinline>` over animated GIF; provide a still alternative
93	- Short non-essential loops: Safari H.264 MP4 `<picture>` source, `prefers-reduced-motion` media condition, and still fallback
94	
95	### Navigation & State
96	
97	- URL reflects state—filters, tabs, pagination, expanded panels in query params
98	- Links use `<a>`/`<Link>` (Cmd/Ctrl+click, middle-click support)
99	- Deep-link all stateful UI (if uses `useState`, consider URL sync via nuqs or similar)
100	- Destructive actions need confirmation modal or undo window—never immediate
101	
102	### Touch & Interaction
103	
104	- `touch-action: manipulation` (prevents double-tap zoom delay)
105	- `-webkit-tap-highlight-color` set intentionally
106	- `overscroll-behavior: contain` in modals/drawers/sheets
107	- Page rubber-band suppression: `overscroll-behavior: none` on `<html>` inside `@media (pointer: fine)`; keep coarse-pointer page defaults for pull-to-refresh. Test hybrid touch devices: `pointer` describes the primary input, and `none` also disables scroll chaining and native swipe navigation
108	- During drag: disable text selection, `inert` on dragged elements
109	- Drag/swipe/pinch/path gestures need tap/click and keyboard alternatives unless essential
110	- `autoFocus` sparingly—desktop only, single primary input; avoid on mobile
111	
112	### Safe Areas & Layout
113	
114	- Full-bleed layouts need `env(safe-area-inset-*)` for notches
115	- Avoid unwanted scrollbars: `overflow-x-hidden` on containers, fix content overflow
116	- Flex/grid over JS measurement for layout
117	
118	### Dark Mode & Theming
119	
120	- `color-scheme: dark` on `<html>` for dark themes (fixes scrollbar, inputs)
121	- `<meta name="theme-color">` matches page background
122	- Native `<select>`: explicit `background-color` and `color` (Windows dark mode)
123	
124	### Locale & i18n
125	
126	- Dates/times: use `Intl.DateTimeFormat` not hardcoded formats
127	- Numbers/currency: use `Intl.NumberFormat` not hardcoded formats
128	- Detect language via `Accept-Language` / `navigator.languages`, not IP
129	- Brand names, code tokens, identifiers: wrap with `translate="no"` to prevent garbled auto-translation
130	
131	### Hydration Safety
132	
133	- Inputs with `value` need `onChange` (or use `defaultValue` for uncontrolled)
134	- Date/time rendering: guard against hydration mismatch (server vs client)
135	- `suppressHydrationWarning` only where truly needed
136	
137	### Hover & Interactive States
138	
139	- Buttons/links need `hover:` state (visual feedback)
140	- Interactive states increase contrast: hover/active/focus more prominent than rest
141	
142	### Content & Copy
143	
144	- Active voice: "Install the CLI" not "The CLI will be installed"
145	- Title Case for headings/buttons (Chicago style)
146	- Numerals for counts: "8 deployments" not "eight"
147	- Specific button labels: "Save API Key" not "Continue"
148	- Error messages include fix/next step, not just problem
149	- Second person; avoid first person
150	- `&` over "and" where space-constrained
151	
152	### Anti-patterns (flag these)
153	
154	- `user-scalable=no` or `maximum-scale=1` disabling zoom
155	- `onPaste` with `preventDefault`
156	- `transition: all`
157	- `outline-none` without focus-visible replacement
158	- Inline `onClick` navigation without `<a>`
159	- `<div>` or `<span>` with click handlers (should be `<button>`)
160	- Images without dimensions
161	- Large arrays `.map()` without virtualization
162	- Form inputs without labels
163	- Icon buttons without `aria-label`
164	- Hardcoded date/number formats (use `Intl.*`)
165	- `autoFocus` without clear justification
166	- Animated GIF when compressed video is suitable
167	- Gesture-only action without tap/click and keyboard alternative
168	
169	## Output Format
170	
171	Group by file. Use `file:line` format (VS Code clickable). Terse findings.
172	
173	```text
174	## src/Button.tsx
175	
176	src/Button.tsx:42 - icon button missing aria-label
177	src/Button.tsx:18 - input lacks label
178	src/Button.tsx:55 - animation missing prefers-reduced-motion
179	src/Button.tsx:67 - transition: all → list properties
180	
181	## src/Modal.tsx
182	
183	src/Modal.tsx:12 - missing overscroll-behavior: contain
184	src/Modal.tsx:34 - "..." → "…"
185	
186	## src/Card.tsx
187	
188	✓ pass
189	```
190	
191	State issue + location. Skip explanation unless fix non-obvious. No preamble.
192	
````

---

### 8. Claude

*2026-12-26 16:42:09 IST · saved record 22 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 1063]`

`command`:

<!-- copy line=22 part=0 field="input:command" bytes=174 fenced=1 -->
```bash
ls "[PRIVATE LOCAL PATH REDACTED]/frontend-toolkit/FRONTEND_DESIGN_STANDARDS.md" && head -c 1500 "[PRIVATE LOCAL PATH REDACTED]/frontend-toolkit/FRONTEND_DESIGN_STANDARDS.md"
```

<!-- copy line=22 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "description": "Check for frontend design standards file"
}
```

---

### 9. Tool result

*2026-12-26 16:42:10 IST · saved record 23*

Tool: **Bash** · call `[TOOL CALL 1062]`

<!-- copy line=23 part=0.0 field="result" bytes=2178 fenced=1 -->
```text
<persisted-output>
Output too large (45.8KB). Full output saved to: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\bkqwryyld.txt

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

**Full output**, from the separately saved file [bkqwryyld.txt](../assets/tool-outputs/bkqwryyld.txt):

<!-- copy line=23 part=0.0 field="saved-output:bkqwryyld.txt" bytes=46943 fenced=1 -->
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
index 6b781da..ec4ca84 100644
--- a/src/components/story/Changes.tsx
+++ b/src/components/story/Changes.tsx
@@ -1,4 +1,6 @@
+import { useCallback, useState } from 'react'
 import { story } from '../../data/story'
+import { KeepYears } from '../ui/KeepYears'
 
 const Filing = ({ id }: { id: string }) => (
   <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
@@ -9,6 +11,15 @@ const Filing = ({ id }: { id: string }) => (
 
 /* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
 export function Changes() {
+  // Only very large text makes the table wider than its space. It then scrolls inside this box, so
+  // the page never does, and only then is the box a named region that the keyboard can reach.
+  const [scrolls, setScrolls] = useState(false)
+  const watch = useCallback((box: HTMLDivElement) => {
+    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))
+    observer.observe(box)
+    return () => observer.disconnect()
+  }, [])
+
   return (
     <div className="mt-10">
       <h3 id="changes-title" className="t-subtitle">
@@ -17,35 +28,44 @@ export function Changes() {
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
diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
index a2db337..56573a4 100644
--- a/src/components/story/Filings.tsx
+++ b/src/components/story/Filings.tsx
@@ -3,6 +3,7 @@ import { useEffect, useState } from 'react'
 import { filingRows } from '../../data/filings'
 import { story } from '../../data/story'
 import { cx } from '../../lib/cx'
+import { opensElsewhere } from '../../lib/links'
 import { Select } from '../ui/Fields'
 import { FilingDetail } from './FilingDetail'
 import { Section } from './Section'
@@ -26,12 +27,14 @@ export function Filings() {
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
@@ -67,7 +70,10 @@ export function Filings() {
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
@@ -75,7 +81,7 @@ export function Filings() {
       </div>
 
       {unknown && (
-        <p role="alert" className="t-small mt-3 text-ink">
+        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
           There is no filing “{unknown}” in the supplied data. All records are listed below.
         </p>
       )}
@@ -99,13 +105,13 @@ export function Filings() {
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
index fc7f2e5..82b580e 100644
--- a/src/components/story/Money.tsx
+++ b/src/components/story/Money.tsx
@@ -66,7 +66,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
         <div className="min-w-0 space-y-6">
           <YearPicker value={selected} onChange={onSelect} />
           <p className="t-caption">
-            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.
+            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means <KeepYears text={latestLabel} />.
           </p>
           <ChartBoundary>
             <Suspense fallback={<ChartPlaceholder />}>
@@ -74,7 +74,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
             </Suspense>
           </ChartBoundary>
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
index 194f2c2..b415c39 100644
--- a/src/components/ui/SourceRef.tsx
+++ b/src/components/ui/SourceRef.tsx
@@ -21,17 +21,20 @@ export function SourceRef({ id, showDate = true }: { id: string; showDate?: bool
         aria-expanded={open}
         aria-controls={panelId}
         onClick={() => setOpen((value) => !value)}
-        className="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
+        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
       >
         <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
         <span className="sr-only">Source filing</span>
         <span className="font-mono font-medium" translate="no">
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
diff --git a/src/lib/useArrivals.ts b/src/lib/useArrivals.ts
index 5b2d072..3e4a3fa 100644
--- a/src/lib/useArrivals.ts
+++ b/src/lib/useArrivals.ts
@@ -1,4 +1,5 @@
 import { useEffect } from 'react'
+import { opensElsewhere } from './links'
 
 /*
  * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
@@ -21,11 +22,28 @@ export function useArrivals(selectYear: (year: string) => void) {
       if (scroll) target.scrollIntoView()
       if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
     }
+    /*
+     * A new tab takes its address from this one. The year is put there just long enough for the
+     * browser to read it, then taken back, so this page does not change.
+     */
+    const lendYear = (year: string) => {
+      const here = window.location.href
+      const lent = new URL(here)
+      lent.searchParams.set('year', year)
+      window.history.replaceState(window.history.state, '', lent)
+      window.setTimeout(() => {
+        if (window.location.href === lent.href) window.history.replaceState(window.history.state, '', here)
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
@@ -42,12 +60,16 @@ export function useArrivals(selectYear: (year: string) => void) {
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

```

---

### 10. Tool result

*2026-12-26 16:42:10 IST · saved record 24*

Tool: **Bash** · call `[TOOL CALL 1063]`

<!-- copy line=24 part=0.0 field="result" bytes=1576 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]/frontend-toolkit/FRONTEND_DESIGN_STANDARDS.md
# Frontend Design Standards

The standing reference for every website project. Claude reads this before planning or writing any frontend code.

Goal: every site should look and behave like it was designed and built by an experienced product design and frontend engineering team, with its own identity. Never a template, never "AI-generated".

---

## 1. Toolkit

### 1.1 Skills and what each one is for

| Skill | Role | When to use | Location after install |
|---|---|---|---|
| `frontend-design` | Art direction: subject-grounded visual identity, type, palette, layout plan, anti-generic critique | **Every** website/UI project, Stage 2 and Stage 5 | Plugin `frontend-design@anthropic-plugin-directory` (installed) |
| `ui-ux-pro-max` | UX rulebook (141 guidelines), accessibility checks, font-pairing and palette lookup | Every project, as a reference. **Not** as the art director | Plugin `ui-ux-pro-max@ui-ux-pro-max-skill` (installed) |
| `web-design-guidelines` | Offline audit checklist: accessibility, focus, forms, motion, UX details | **Mandatory** final UI review / QA step (Stage 6) on every project | `~/.claude/skills/web-design-guidelines` (installed; rules pinned offline, SHA-256 verified) |
| `vercel-react-best-practices` | 70 React/Next.js performance and architecture rules | Every React/Next.js project, while building and reviewing | `~/.claude/skills/vercel-react-best-practices` |
| `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-per
```

---

### 11. Claude

*2026-12-26 16:42:12 IST · saved record 35 · model claude-haiku-5-5*

<!-- noreasoning line=35 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 12. Claude

*2026-12-26 16:42:13 IST · saved record 36 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1064]`

`file_path`:

<!-- copy line=36 part=0 field="input:file_path" bytes=112 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\bkqwryyld.txt
```

<!-- copy line=36 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 13. Tool result

*2026-12-26 16:42:13 IST · saved record 37*

Tool: **Read** · call `[TOOL CALL 1064]`

<!-- copy line=37 part=0.0 field="result" bytes=50223 fenced=1 -->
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
268	index 6b781da..ec4ca84 100644
269	--- a/src/components/story/Changes.tsx
270	+++ b/src/components/story/Changes.tsx
271	@@ -1,4 +1,6 @@
272	+import { useCallback, useState } from 'react'
273	 import { story } from '../../data/story'
274	+import { KeepYears } from '../ui/KeepYears'
275	 
276	 const Filing = ({ id }: { id: string }) => (
277	   <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
278	@@ -9,6 +11,15 @@ const Filing = ({ id }: { id: string }) => (
279	 
280	 /* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
281	 export function Changes() {
282	+  // Only very large text makes the table wider than its space. It then scrolls inside this box, so
283	+  // the page never does, and only then is the box a named region that the keyboard can reach.
284	+  const [scrolls, setScrolls] = useState(false)
285	+  const watch = useCallback((box: HTMLDivElement) => {
286	+    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))
287	+    observer.observe(box)
288	+    return () => observer.disconnect()
289	+  }, [])
290	+
291	   return (
292	     <div className="mt-10">
293	       <h3 id="changes-title" className="t-subtitle">
294	@@ -17,35 +28,44 @@ export function Changes() {
295	       <p className="t-small mt-1 max-w-(--width-reading)">
296	         Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
297	       </p>
298	-      <table aria-labelledby="changes-title" className="t-small mt-3 w-full border-collapse">
299	-        <thead>
300	-          <tr className="border-b border-line-input text-left text-muted">
301	-            <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
302	-            <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
303	-            <th scope="col" className="py-2 font-medium">Profit</th>
304	-          </tr>
305	-        </thead>
306	-        <tbody>
307	-          {story.charts.changes.map((row) => (
308	-            <tr key={row.year} className="border-b border-line align-top">
309	-              <th scope="row" className="py-2 pr-3 text-left font-normal">
310	-                <span className="t-num block whitespace-nowrap">{row.year}</span>
311	-                <span className="flex flex-wrap gap-x-2 text-muted">
312	-                  {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
313	-                </span>
314	-              </th>
315	-              {row.revenue === null && row.profit === null ? (
316	-                <td colSpan={2} className="py-2 text-muted">Not compared. {row.revenueBlocked}.</td>
317	-              ) : (
318	-                <>
319	-                  <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? <span className="text-muted">Not compared. {row.revenueBlocked}.</span>}</td>
320	-                  <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
321	-                </>
322	-              )}
323	+      {/* `relative` keeps the screen-reader-only text inside the box; without it, that text widens the page. */}
324	+      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
325	+        <table aria-labelledby="changes-title" className="t-small w-full border-collapse">
326	+          <thead>
327	+            <tr className="border-b border-line-input text-left text-muted">
328	+              <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
329	+              <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
330	+              <th scope="col" className="py-2 font-medium">Profit</th>
331	             </tr>
332	-          ))}
333	-        </tbody>
334	-      </table>
335	+          </thead>
336	+          <tbody>
337	+            {story.charts.changes.map((row) => (
338	+              <tr key={row.year} className="border-b border-line align-top">
339	+                <th scope="row" className="py-2 pr-3 text-left font-normal">
340	+                  <span className="t-num block whitespace-nowrap">{row.year}</span>
341	+                  <span className="flex flex-wrap gap-x-2 text-muted">
342	+                    {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
343	+                  </span>
344	+                </th>
345	+                {row.revenue === null && row.profit === null ? (
346	+                  <td colSpan={2} className="py-2 text-muted">
347	+                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
348	+                  </td>
349	+                ) : (
350	+                  <>
351	+                    <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? (
352	+                        <span className="text-muted">
353	+                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
354	+                        </span>
355	+                      )}</td>
356	+                    <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
357	+                  </>
358	+                )}
359	+              </tr>
360	+            ))}
361	+          </tbody>
362	+        </table>
363	+      </div>
364	     </div>
365	   )
366	 }
367	diff --git a/src/components/story/Closing.tsx b/src/components/story/Closing.tsx
368	index 5812947..78cd29c 100644
369	--- a/src/components/story/Closing.tsx
370	+++ b/src/components/story/Closing.tsx
371	@@ -1,4 +1,5 @@
372	 import { story } from '../../data/story'
373	+import { opensElsewhere } from '../../lib/links'
374	 import { KeepYears } from '../ui/KeepYears'
375	 import { SourceList } from '../ui/SourceRef'
376	 import { Section } from './Section'
377	@@ -41,7 +42,13 @@ export function Closing() {
378	           <h3 className="t-subtitle mt-8">Before relying on the trend, check</h3>
379	           <Points items={checkFirst} />
380	           <p className="mt-3">
381	-            <a href="#checks" className="hit-area t-small font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
382	+            <a
383	+              href="#checks"
384	+              className="hit-area t-small font-medium"
385	+              onClick={(event) => {
386	+                if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
387	+              }}
388	+            >
389	               See the detail<span className="sr-only"> of what needs verification</span>
390	             </a>
391	           </p>
392	diff --git a/src/components/story/Filings.tsx b/src/components/story/Filings.tsx
393	index a2db337..56573a4 100644
394	--- a/src/components/story/Filings.tsx
395	+++ b/src/components/story/Filings.tsx
396	@@ -3,6 +3,7 @@ import { useEffect, useState } from 'react'
397	 import { filingRows } from '../../data/filings'
398	 import { story } from '../../data/story'
399	 import { cx } from '../../lib/cx'
400	+import { opensElsewhere } from '../../lib/links'
401	 import { Select } from '../ui/Fields'
402	 import { FilingDetail } from './FilingDetail'
403	 import { Section } from './Section'
404	@@ -26,12 +27,14 @@ export function Filings() {
405	       if (!wanted) return
406	       const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
407	       setUnknown(matches.length ? null : wanted)
408	-      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
409	+      // The message says every record is listed, so no filter may be left on.
410	       setType(ALL)
411	+      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
412	       setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
413	       setTarget({ index: matches.at(-1)!.index, at: Date.now() })
414	     }
415	     const onClick = (event: MouseEvent) => {
416	+      if (opensElsewhere(event)) return
417	       const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
418	       // A new address is handled on hashchange, after the browser has saved where the reader was.
419	       // Scrolling before that would break the Back button.
420	@@ -67,7 +70,10 @@ export function Filings() {
421	     <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
422	       <div className="flex flex-wrap items-end justify-between gap-3">
423	         <div className="w-full max-w-64 print:hidden">
424	-          <Select label="Filing type" name="type" value={type} onChange={(event) => setType(event.target.value)} options={types} />
425	+          <Select label="Filing type" name="type" value={type} onChange={(event) => {
426	+            setType(event.target.value)
427	+            setUnknown(null)
428	+          }} options={types} />
429	         </div>
430	         <p role="status" className="t-caption">
431	           Showing {shown.length} of {filingRows.length} records
432	@@ -75,7 +81,7 @@ export function Filings() {
433	       </div>
434	 
435	       {unknown && (
436	-        <p role="alert" className="t-small mt-3 text-ink">
437	+        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
438	           There is no filing “{unknown}” in the supplied data. All records are listed below.
439	         </p>
440	       )}
441	@@ -99,13 +105,13 @@ export function Filings() {
442	                 aria-expanded={expanded}
443	                 aria-controls={`record-${row.index}`}
444	                 onClick={() => toggle(row.index)}
445	-                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(45%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
446	+                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
447	               >
448	                 <span className="t-num order-3 text-muted md:order-none md:text-body">
449	                   <span className="sr-only">Filed </span>
450	                   {row.filedLabel}
451	                 </span>
452	-                <span className="order-1 font-medium text-ink md:order-none">{row.form}</span>
453	+                <span className="order-1 min-w-0 font-medium wrap-break-word text-ink md:order-none">{row.form}</span>
454	                 <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">
455	                   {row.financialYear ? (
456	                     <>
457	diff --git a/src/components/story/Header.tsx b/src/components/story/Header.tsx
458	index 2b4b3f3..fcc85a2 100644
459	--- a/src/components/story/Header.tsx
460	+++ b/src/components/story/Header.tsx
461	@@ -1,8 +1,8 @@
462	 export function Header() {
463	   return (
464	     <header className="border-b border-line">
465	-      <div className="container-page flex h-15 items-center gap-3">
466	-        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
467	+      <div className="container-page flex min-h-15 flex-wrap items-center gap-x-3 gap-y-1 py-2">
468	+        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto max-w-full object-contain object-left" />
469	         <span aria-hidden="true" className="h-5 w-px bg-line" />
470	         <span className="t-small font-medium text-ink">Company story</span>
471	       </div>
472	diff --git a/src/components/story/Money.tsx b/src/components/story/Money.tsx
473	index fc7f2e5..82b580e 100644
474	--- a/src/components/story/Money.tsx
475	+++ b/src/components/story/Money.tsx
476	@@ -66,7 +66,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
477	         <div className="min-w-0 space-y-6">
478	           <YearPicker value={selected} onChange={onSelect} />
479	           <p className="t-caption">
480	-            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.
481	+            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means <KeepYears text={latestLabel} />.
482	           </p>
483	           <ChartBoundary>
484	             <Suspense fallback={<ChartPlaceholder />}>
485	@@ -74,7 +74,7 @@ export function Money({ selected, onSelect }: { selected: string; onSelect: (yea
486	             </Suspense>
487	           </ChartBoundary>
488	         </div>
489	-        <div className="lg:sticky lg:top-4" data-panel>
490	+        <div className="min-w-0 lg:sticky lg:top-4" data-panel>
491	           {/* Keyed so a panel that had been scrolled starts again from the top. */}
492	           <YearPanel key={year.year} year={year} />
493	         </div>
494	diff --git a/src/components/story/Opening.tsx b/src/components/story/Opening.tsx
495	index af6c304..59d07d5 100644
496	--- a/src/components/story/Opening.tsx
497	+++ b/src/components/story/Opening.tsx
498	@@ -3,8 +3,11 @@ import type { ReactNode } from 'react'
499	 import { companyName } from '../../data/filings'
500	 import { story } from '../../data/story'
501	 import { cx } from '../../lib/cx'
502	-import { formatDate, formatInrShort } from '../../lib/format'
503	+import { formatDate } from '../../lib/format'
504	+import { opensElsewhere } from '../../lib/links'
505	+import { Amount } from '../ui/Amount'
506	 import { Badge } from '../ui/Badge'
507	+import { KeepYears } from '../ui/KeepYears'
508	 import { SourceList, SourceRef } from '../ui/SourceRef'
509	 
510	 function Answer({ icon: Icon, label, text, className, children }: { icon: LucideIcon; label: string; text: string; className?: string; children?: ReactNode }) {
511	@@ -15,7 +18,9 @@ function Answer({ icon: Icon, label, text, className, children }: { icon: Lucide
512	         {label}
513	       </dt>
514	       <dd className="mt-2">
515	-        <p className="text-ink">{text}</p>
516	+        <p className="text-ink">
517	+          <KeepYears text={text} />
518	+        </p>
519	         {children && <div className="mt-3">{children}</div>}
520	       </dd>
521	     </div>
522	@@ -25,7 +30,13 @@ function Answer({ icon: Icon, label, text, className, children }: { icon: Lucide
523	 /* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
524	 function ChecksLink() {
525	   return (
526	-    <a href="#checks" className="hit-area text-sm font-medium" onClick={() => requestAnimationFrame(() => document.getElementById('checks-title')?.focus())}>
527	+    <a
528	+      href="#checks"
529	+      className="hit-area text-sm font-medium"
530	+      onClick={(event) => {
531	+        if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
532	+      }}
533	+    >
534	       See what needs verification
535	     </a>
536	   )
537	@@ -47,9 +58,9 @@ export function Opening() {
538	         {revenue !== null && profit !== null && (
539	           <>
540	             <p className="t-display mt-8 max-w-3xl md:mt-10">
541	-              In {year} it {profit >= 0 ? 'made' : 'lost'} <span className="whitespace-nowrap">{formatInrShort(Math.abs(profit))}</span>
542	+              In <span className="whitespace-nowrap max-[10.3rem]:whitespace-normal">{year}</span> it {profit >= 0 ? 'made' : 'lost'} <Amount rupees={Math.abs(profit)} />
543	               {profit >= 0 ? ' profit on ' : ' on '}
544	-              <span className="whitespace-nowrap">{formatInrShort(revenue)}</span> of revenue.
545	+              <Amount rupees={revenue} /> of revenue.
546	             </p>
547	             <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
548	               {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
549	@@ -62,7 +73,9 @@ export function Opening() {
550	         <div className="mt-4 flex items-start gap-2 md:hidden">
551	           <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
552	           <div className="min-w-0">
553	-            <p className="text-ink">{headline.records}</p>
554	+            <p className="text-ink">
555	+              <KeepYears text={headline.records} />
556	+            </p>
557	             <ChecksLink />
558	           </div>
559	         </div>
560	diff --git a/src/components/story/RecordMap.tsx b/src/components/story/RecordMap.tsx
561	index fe659c5..8355d9e 100644
562	--- a/src/components/story/RecordMap.tsx
563	+++ b/src/components/story/RecordMap.tsx
564	@@ -77,7 +77,7 @@ export function RecordMap() {
565	         <tbody>
566	           {years.map((y, i) => (
567	             <tr key={y.year}>
568	-              <th scope="row" className="t-small t-num text-left font-normal">{y.year}</th>
569	+              <th scope="row" className="t-small t-num text-left font-normal min-[12rem]:whitespace-nowrap">{y.year}</th>
570	               {recordMap.map((row) => (
571	                 <td key={row.label} className="p-0.5">
572	                   <Mark cell={row.cells[i]!} label={row.label} />
573	diff --git a/src/components/story/Section.tsx b/src/components/story/Section.tsx
574	index 8c04d0f..d19533e 100644
575	--- a/src/components/story/Section.tsx
576	+++ b/src/components/story/Section.tsx
577	@@ -1,5 +1,6 @@
578	 import type { ReactNode } from 'react'
579	 import { cx } from '../../lib/cx'
580	+import { KeepYears } from '../ui/KeepYears'
581	 
582	 export function Section({
583	   id,
584	@@ -22,7 +23,7 @@ export function Section({
585	         <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
586	           {title}
587	         </h2>
588	-        {intro && <p className="mt-2 max-w-(--width-reading)">{intro}</p>}
589	+        {intro && <p className="mt-2 max-w-(--width-reading)">{typeof intro === 'string' ? <KeepYears text={intro} /> : intro}</p>}
590	         <div className="mt-6">{children}</div>
591	       </div>
592	     </section>
593	diff --git a/src/components/story/Timeline.tsx b/src/components/story/Timeline.tsx
594	index 25a846e..9bebdb5 100644
595	--- a/src/components/story/Timeline.tsx
596	+++ b/src/components/story/Timeline.tsx
597	@@ -38,21 +38,26 @@ function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon
598	 
599	 function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
600	   return (
601	-    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden sm:gap-4">
602	-      <span className="mt-2">
603	+    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden max-[11rem]:before:hidden sm:gap-4">
604	+      {/* Very large text on a narrow phone needs the whole width; the category is also written in words. */}
605	+      <span className="mt-2 max-[11rem]:hidden">
606	         <Marker category={event.category} icon={icons[event.kind]} />
607	       </span>
608	       <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
609	         <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
610	-          <span className="min-w-0 flex-1">
611	+          <span className="min-w-0 flex-1 wrap-anywhere">
612	             <span className="t-caption block">
613	-              {categories[event.category].word}. {event.when}
614	+              {categories[event.category].word}. <KeepYears text={event.when} />
615	             </span>
616	             <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
617	-              <span className="font-semibold text-ink">{event.title}</span>
618	+              <span className="font-semibold text-ink">
619	+                <KeepYears text={event.title} />
620	+              </span>
621	               {event.status && <StatusBadge status={event.status} />}
622	             </span>
623	-            <span className="t-small mt-1 block">{event.what}</span>
624	+            <span className="t-small mt-1 block">
625	+              <KeepYears text={event.what} />
626	+            </span>
627	           </span>
628	           <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
629	         </summary>
630	@@ -60,12 +65,16 @@ function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
631	           <dl className="space-y-3">
632	             <div>
633	               <dt className="t-small font-semibold text-ink">Why it matters</dt>
634	-              <dd className="t-small">{event.why}</dd>
635	+              <dd className="t-small">
636	+                <KeepYears text={event.why} />
637	+              </dd>
638	             </div>
639	             {event.context && (
640	               <div>
641	                 <dt className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</dt>
642	-                <dd className="t-small">{event.context}</dd>
643	+                <dd className="t-small">
644	+                  <KeepYears text={event.context} />
645	+                </dd>
646	               </div>
647	             )}
648	           </dl>
649	@@ -83,7 +92,9 @@ function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: Readonl
650	         {chapter.title}
651	       </h3>
652	       <p className="t-small mt-1 text-muted">
653	-        <span className="t-num">{chapter.period}.</span> <KeepYears text={chapter.intro} />
654	+        <span className="t-num">
655	+          <KeepYears text={chapter.period} />.
656	+        </span> <KeepYears text={chapter.intro} />
657	       </p>
658	       <div className="mt-2">
659	         <SourceList ids={chapter.sources} showDate={false} />
660	@@ -139,7 +150,7 @@ export function Timeline() {
661	             </a>
662	           ))}
663	         </nav>
664	-        <div className="flex gap-2">
665	+        <div className="flex flex-wrap gap-2">
666	           <Button variant="ghost" onClick={() => setAll(true)}>
667	             Open all<span className="sr-only"> entries</span>
668	           </Button>
669	diff --git a/src/components/story/YearPanel.tsx b/src/components/story/YearPanel.tsx
670	index 4bfc3d0..803e589 100644
671	--- a/src/components/story/YearPanel.tsx
672	+++ b/src/components/story/YearPanel.tsx
673	@@ -1,8 +1,10 @@
674	 import { story } from '../../data/story'
675	 import type { YearView } from '../../services/narrative/types'
676	-import { formatInrExact, formatInrShort, formatPercent } from '../../lib/format'
677	+import { formatInrExact, formatPercent } from '../../lib/format'
678	+import { Amount } from '../ui/Amount'
679	 import { StatusBadge } from '../ui/Badge'
680	 import { Card } from '../ui/Card'
681	+import { KeepYears } from '../ui/KeepYears'
682	 import { SourceRef } from '../ui/SourceRef'
683	 
684	 export function YearPanel({ year }: { year: YearView }) {
685	@@ -25,13 +27,17 @@ export function YearPanel({ year }: { year: YearView }) {
686	         <dl className="mt-4 flex flex-wrap gap-4 *:flex-[1_1_7rem] lg:grid lg:grid-cols-1">
687	           <div>
688	             <dt className="t-small text-muted">Revenue</dt>
689	-            <dd className="t-title t-num">{formatInrShort(revenue)}</dd>
690	+            <dd className="t-title t-num">
691	+              <Amount rupees={revenue} />
692	+            </dd>
693	             <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
694	             {filedAs(asFiled?.revenue)}
695	           </div>
696	           <div>
697	             <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
698	-            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>{formatInrShort(Math.abs(profit))}</dd>
699	+            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>
700	+              <Amount rupees={Math.abs(profit)} />
701	+            </dd>
702	             <dd className="t-small t-num">{formatInrExact(profit)}</dd>
703	             {filedAs(asFiled?.profit)}
704	           </div>
705	@@ -44,7 +50,9 @@ export function YearPanel({ year }: { year: YearView }) {
706	         <p className="t-title mt-4 text-muted!">No figures</p>
707	       )}
708	 
709	-      <p className="t-small mt-4 text-ink">{year.sentence}</p>
710	+      <p className="t-small mt-4 text-ink">
711	+        <KeepYears text={year.sentence} />
712	+      </p>
713	 
714	       {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
715	         <details className="mt-3">
716	diff --git a/src/components/story/YearPicker.tsx b/src/components/story/YearPicker.tsx
717	index 7f2d390..6450a5b 100644
718	--- a/src/components/story/YearPicker.tsx
719	+++ b/src/components/story/YearPicker.tsx
720	@@ -3,9 +3,9 @@ import { cx } from '../../lib/cx'
721	 
722	 export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
723	   return (
724	-    <fieldset className="print:hidden">
725	+    <fieldset className="min-w-0 print:hidden">
726	       <legend className="t-small font-semibold text-ink">Choose a year</legend>
727	-      <div className="mt-2 grid grid-cols-5 gap-1 md:grid-cols-9">
728	+      <div className="mt-2 grid grid-cols-5 gap-1 max-[14rem]:grid-cols-3 md:grid-cols-9">
729	         {story.years.map((year) => (
730	           <label
731	             key={year.year}
732	diff --git a/src/components/ui/Badge.tsx b/src/components/ui/Badge.tsx
733	index e17752a..0d374ca 100644
734	--- a/src/components/ui/Badge.tsx
735	+++ b/src/components/ui/Badge.tsx
736	@@ -12,7 +12,7 @@ const tones = {
737	 
738	 export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
739	   return (
740	-    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 text-xs font-medium whitespace-nowrap', tones[tone])}>
741	+    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 py-0.5 text-xs font-medium', tones[tone])}>
742	       {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
743	       {children}
744	     </span>
745	diff --git a/src/components/ui/RawFields.tsx b/src/components/ui/RawFields.tsx
746	index 489b5e0..c28d07c 100644
747	--- a/src/components/ui/RawFields.tsx
748	+++ b/src/components/ui/RawFields.tsx
749	@@ -1,10 +1,10 @@
750	 /** A filing record exactly as it appears in the source file. */
751	 export function RawFields({ record }: { record: object }) {
752	   return (
753	-    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-xs">
754	+    <dl className="mt-2 grid grid-cols-[minmax(0,max-content)_minmax(6ch,1fr)] gap-x-4 gap-y-1 text-xs">
755	       {Object.entries(record).map(([key, value]) => (
756	         <div key={key} className="col-span-2 grid grid-cols-subgrid">
757	-          <dt className="font-mono text-muted" translate="no">
758	+          <dt className="font-mono wrap-anywhere text-muted" translate="no">
759	             {key}
760	           </dt>
761	           <dd className="font-mono wrap-anywhere text-ink">{JSON.stringify(value)}</dd>
762	diff --git a/src/components/ui/SourceRef.tsx b/src/components/ui/SourceRef.tsx
763	index 194f2c2..b415c39 100644
764	--- a/src/components/ui/SourceRef.tsx
765	+++ b/src/components/ui/SourceRef.tsx
766	@@ -21,17 +21,20 @@ export function SourceRef({ id, showDate = true }: { id: string; showDate?: bool
767	         aria-expanded={open}
768	         aria-controls={panelId}
769	         onClick={() => setOpen((value) => !value)}
770	-        className="inline-flex min-h-7 items-center gap-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
771	+        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
772	       >
773	         <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
774	         <span className="sr-only">Source filing</span>
775	         <span className="font-mono font-medium" translate="no">
776	           {id}
777	         </span>
778	-        {showDate && <span>filed {first.filedLabel}</span>}
779	-        <ChevronDown aria-hidden="true" className={cx('size-3.5', open && 'rotate-180')} strokeWidth={1.6} />
780	+        {/* Together, so large text never leaves the arrow on a line by itself. */}
781	+        <span className="flex items-center gap-x-1.5">
782	+          {showDate && <span>filed {first.filedLabel}</span>}
783	+          <ChevronDown aria-hidden="true" className={cx('size-3.5 shrink-0', open && 'rotate-180')} strokeWidth={1.6} />
784	+        </span>
785	       </button>
786	-      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left">
787	+      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left wrap-break-word">
788	         {repeated && <p className="t-caption">{repeated}</p>}
789	         {rows.map((row) => (
790	           <div key={row.index}>
791	diff --git a/src/lib/useArrivals.ts b/src/lib/useArrivals.ts
792	index 5b2d072..3e4a3fa 100644
793	--- a/src/lib/useArrivals.ts
794	+++ b/src/lib/useArrivals.ts
795	@@ -1,4 +1,5 @@
796	 import { useEffect } from 'react'
797	+import { opensElsewhere } from './links'
798	 
799	 /*
800	  * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
801	@@ -21,11 +22,28 @@ export function useArrivals(selectYear: (year: string) => void) {
802	       if (scroll) target.scrollIntoView()
803	       if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
804	     }
805	+    /*
806	+     * A new tab takes its address from this one. The year is put there just long enough for the
807	+     * browser to read it, then taken back, so this page does not change.
808	+     */
809	+    const lendYear = (year: string) => {
810	+      const here = window.location.href
811	+      const lent = new URL(here)
812	+      lent.searchParams.set('year', year)
813	+      window.history.replaceState(window.history.state, '', lent)
814	+      window.setTimeout(() => {
815	+        if (window.location.href === lent.href) window.history.replaceState(window.history.state, '', here)
816	+      })
817	+    }
818	     const onClick = (event: MouseEvent) => {
819	       const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
820	       if (!link) return
821	       const href = link.getAttribute('href')!
822	       const year = link.getAttribute('data-year')
823	+      if (opensElsewhere(event)) {
824	+        if (year) lendYear(year)
825	+        return
826	+      }
827	       if (year) selectYear(year)
828	       if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
829	       reveal(href)
830	@@ -42,12 +60,16 @@ export function useArrivals(selectYear: (year: string) => void) {
831	       if (returnedTo !== window.location.hash) reveal(window.location.hash)
832	       returnedTo = null
833	     }
834	+    // A middle click does not fire "click".
835	+    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
836	     reveal(window.location.hash, true)
837	     document.addEventListener('click', onClick)
838	+    document.addEventListener('auxclick', onAuxClick)
839	     window.addEventListener('popstate', onPop)
840	     window.addEventListener('hashchange', onHash)
841	     return () => {
842	       document.removeEventListener('click', onClick)
843	+      document.removeEventListener('auxclick', onAuxClick)
844	       window.removeEventListener('popstate', onPop)
845	       window.removeEventListener('hashchange', onHash)
846	     }
847	
```

---

### 14. Claude

*2026-12-26 16:42:14 IST · saved record 38 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 1065]`

`command`:

<!-- copy line=38 part=0 field="input:command" bytes=557 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/src" && wc -l components/chart/MarginLine.tsx components/chart/YearBars.tsx components/story/Changes.tsx components/story/Closing.tsx components/story/Filings.tsx components/story/Header.tsx components/story/Money.tsx components/story/Opening.tsx components/story/RecordMap.tsx components/story/Section.tsx components/story/Timeline.tsx components/story/YearPanel.tsx components/story/YearPicker.tsx components/ui/Amount.tsx components/ui/Badge.tsx components/ui/RawFields.tsx components/ui/SourceRef.tsx lib/links.ts lib/useArrivals.ts
```

<!-- copy line=38 part=0 field="input-rest" bytes=55 fenced=1 -->
```json
{
 "description": "Count lines in each reviewed file"
}
```

---

### 15. Tool result

*2026-12-26 16:42:14 IST · saved record 39*

Tool: **Bash** · call `[TOOL CALL 1065]`

<!-- copy line=39 part=0.0 field="result" bytes=648 fenced=1 -->
```text
   91 components/chart/MarginLine.tsx
  239 components/chart/YearBars.tsx
   71 components/story/Changes.tsx
   59 components/story/Closing.tsx
  141 components/story/Filings.tsx
   11 components/story/Header.tsx
   93 components/story/Money.tsx
  102 components/story/Opening.tsx
  103 components/story/RecordMap.tsx
   31 components/story/Section.tsx
  170 components/story/Timeline.tsx
   82 components/story/YearPanel.tsx
   39 components/story/YearPicker.tsx
    6 components/ui/Amount.tsx
   40 components/ui/Badge.tsx
   15 components/ui/RawFields.tsx
   63 components/ui/SourceRef.tsx
    3 lib/links.ts
   77 lib/useArrivals.ts
 1436 total
```

---

### 16. Claude

*2026-12-26 16:42:16 IST · saved record 45 · model claude-haiku-5-5*

<!-- noreasoning line=45 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 17. Claude

*2026-12-26 16:42:16 IST · saved record 46 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1066]`

<!-- copy line=46 part=0 field="input-rest" bytes=72 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/chart/MarginLine.tsx"
}
```

---

### 18. Tool result

*2026-12-26 16:42:16 IST · saved record 47*

Tool: **Read** · call `[TOOL CALL 1066]`

<!-- copy line=47 part=0.0 field="result" bytes=5434 fenced=1 -->
```text
1	import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type DotItemDotProps } from 'recharts'
2	import { formatPercent } from '../../lib/format'
3	import { KeepYears } from '../ui/KeepYears'
4	import { chart } from './chartTheme'
5	import { asImage, axisWidth, drawing, statusNote, YearColumns, type BarDatum } from './YearBars'
6	
7	type Props = { data: BarDatum[]; title: string; summary: string; selected: string; onSelect: (year: string) => void; syncId?: string }
8	
9	const canHover = () => window.matchMedia('(hover: hover)').matches
10	
11	/* Profit divided by revenue, one point a year. The line stops at a year with no value. */
12	export function MarginLine({ data, title, summary, selected, onSelect, syncId }: Props) {
13	  const plotted = data.map((point) => ({ ...point, percent: point.value === null ? null : point.value * 100 }))
14	  const chosen = data.find((point) => point.year === selected)
15	
16	  // Filled: a profit. Hollow: a loss. Amber with "?": the figures behind it need verification.
17	  const dot = ({ cx, cy, payload }: DotItemDotProps) => {
18	    const { year, value, flagged } = payload as BarDatum
19	    if (value === null || cx === undefined || cy === undefined) return <g key={year} />
20	    if (flagged) {
21	      return (
22	        <g key={year}>
23	          <circle cx={cx} cy={cy} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
24	          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
25	            ?
26	          </text>
27	        </g>
28	      )
29	    }
30	    return <circle key={year} cx={cx} cy={cy} r={4.5} fill={value < 0 ? 'var(--color-page)' : chart.profit} stroke={value < 0 ? chart.loss : chart.profit} strokeWidth={2} />
31	  }
32	
33	  return (
34	    <figure className="min-w-0">
35	      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
36	        <span className="t-subtitle">{title}</span>
37	        <span className="t-caption">Profit as % of revenue</span>
38	      </figcaption>
39	      <p className="t-small mt-1">
40	        <KeepYears text={summary} />
41	      </p>
42	      {chosen && (
43	        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
44	          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
45	          {statusNote(chosen)}
46	        </p>
47	      )}
48	      <div className="mt-3 h-48" {...asImage(title)}>
49	        <div {...drawing}>
50	          <ResponsiveContainer width="100%" height="100%">
51	            <LineChart data={plotted} syncId={syncId} accessibilityLayer={false} style={{ cursor: 'pointer' }} margin={{ top: 12, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
52	              <CartesianGrid vertical={false} stroke={chart.grid} />
53	              <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />
54	              {/* A band scale puts each point in the middle of the same column as the bars. */}
55	              <XAxis dataKey="year" scale="band" tickFormatter={(year: string) => `’${year.slice(5)}`} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
56	              <YAxis niceTicks="snap125" tickFormatter={(v: number) => `${String(v).replace('-', '−')}%`} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.percent), '%')} />
57	              {data
58	                .filter((point) => point.value === null)
59	                .map((point) => (
60	                  <ReferenceArea key={point.year} x1={point.year} x2={point.year} fill="var(--color-surface)" stroke="var(--color-line-input)" strokeDasharray="4 3" label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }} />
61	                ))}
62	              <ReferenceLine y={0} stroke="var(--color-line-input)" />
63	              {canHover() && (
64	                <Tooltip
65	                  filterNull={false}
66	                  content={({ active, payload, label }) => {
67	                    const point = (payload?.[0]?.payload as BarDatum | undefined) ?? data.find((p) => p.year === label)
68	                    if (!active || !point) return null
69	                    return (
70	                      <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
71	                        <p className="text-muted">Year {point.year}</p>
72	                        <p className="t-num font-semibold text-ink">{point.value === null ? 'No margin' : formatPercent(point.value)}</p>
73	                        {point.detail?.map((line) => (
74	                          <p key={line} className="t-num text-muted">
75	                            {line}
76	                          </p>
77	                        ))}
78	                      </div>
79	                    )
80	                  }}
81	                />
82	              )}
83	              <Line dataKey="percent" stroke={chart.profit} strokeWidth={2} connectNulls={false} dot={dot} activeDot={false} isAnimationActive={false} />
84	              <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />
85	            </LineChart>
86	          </ResponsiveContainer>
87	        </div>
88	      </div>
89	    </figure>
90	  )
91	}
92	
```

---

### 19. Claude

*2026-12-26 16:42:16 IST · saved record 48 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1067]`

<!-- copy line=48 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/chart/YearBars.tsx"
}
```

---

### 20. Tool result

*2026-12-26 16:42:16 IST · saved record 49*

Tool: **Read** · call `[TOOL CALL 1067]`

<!-- copy line=49 part=0.0 field="result" bytes=12602 fenced=1 -->
```text
1	import { useState, type MouseEvent } from 'react'
2	import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, usePlotArea, XAxis, YAxis, ZIndexLayer, type BarShapeProps } from 'recharts'
3	import { formatInrShort } from '../../lib/format'
4	import { KeepYears } from '../ui/KeepYears'
5	import { chart } from './chartTheme'
6	
7	export type BarDatum = {
8	  year: string
9	  value: number | null
10	  flagged?: boolean
11	  revised?: boolean
12	  /** Extra tooltip lines: exact value, how it was filed, which filing. */
13	  detail?: string[]
14	}
15	
16	/*
17	 * Room for the longest axis label, worked out from the data. Twice the largest value allows for
18	 * the rounded-up top tick and a minus sign. Recharts' own "auto" width clipped labels.
19	 */
20	export const axisWidth = (values: Array<number | null>, suffix = '') => {
21	  const largest = Math.ceil(Math.max(0, ...values.map((v) => Math.abs(v ?? 0))) * 2)
22	  return Math.max(40, 16 + 8 * `−${axisNumber.format(largest)}${suffix}`.length)
23	}
24	const shortYear = (year: string) => `FY${year.slice(5)}`
25	// Plotted in crore so the axis gets round steps; labels still format the exact rupee value.
26	const axisNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 7 })
27	const axisLabel = (crore: number) => axisNumber.format(crore).replace('-', '−')
28	
29	function describe(value: number | null, flagged?: boolean) {
30	  if (value === null) return 'No accounts in the data'
31	  return `${formatInrShort(value)}${flagged ? ', needs verification' : ''}`
32	}
33	
34	/* The marks on a bar, in words, for the readout above the chart. */
35	export const statusNote = ({ flagged, revised }: BarDatum) => (flagged ? ', needs verification' : revised ? ', revised' : '')
36	
37	/*
38	 * On the page a chart is announced as one image: its text alternative is the sentence above it and
39	 * the table below. Without this a screen reader reads out every axis label. Choosing a year by
40	 * keyboard is the year picker's job.
41	 */
42	export const asImage = (title: string) => ({ role: 'img', 'aria-label': `${title} chart by financial year. The same figures are under “View as table”.` })
43	
44	/*
45	 * The drawing inside that image. A click could focus one of its layers, so browsers list them all as
46	 * unnamed groups. Nothing in it takes the keyboard, so it is hidden from screen readers and takes no focus.
47	 */
48	export const drawing = { className: 'h-full', 'aria-hidden': true, onMouseDown: (event: MouseEvent) => event.preventDefault() }
49	
50	/*
51	 * A full-height click target for each year. Recharts' own click state is empty when nothing was
52	 * hovered first, which is what a tap on a phone does.
53	 */
54	export function YearColumns({ years, onSelect }: { years: string[]; onSelect: (year: string) => void }) {
55	  const plot = usePlotArea()
56	  if (!plot) return null
57	  const width = plot.width / years.length
58	  return (
59	    <ZIndexLayer zIndex={2000}>
60	      {years.map((year, i) => (
61	        <rect key={year} data-year={year} x={plot.x + i * width} y={plot.y} width={width} height={plot.height + 24} fill="transparent" onClick={() => onSelect(year)} />
62	      ))}
63	    </ZIndexLayer>
64	  )
65	}
66	
67	/** One measure per chart, one y-axis, in ₹ crore. A missing year keeps its slot and says so. */
68	type Props = {
69	  data: BarDatum[]
70	  title: string
71	  tone: 'revenue' | 'profit'
72	  /** Highlights a year and lets a tap on any column choose it. */
73	  selected?: string
74	  onSelect?: (year: string) => void
75	  /** Charts that share an id highlight the same year on hover. */
76	  syncId?: string
77	  /** Off when the page supplies its own notes and table. */
78	  standalone?: boolean
79	  /** One sentence saying what the chart shows, for readers who cannot take it in by eye. */
80	  summary?: string
81	}
82	
83	// Tooltips are for pointers that hover; on touch a tap selects the year instead.
84	const canHover = () => window.matchMedia('(hover: hover)').matches
85	
86	export function YearBars({ data, title, tone, selected, onSelect, syncId, standalone = true, summary }: Props) {
87	  // Below this plot width "FY17" labels touch each other, so they shorten to "’17".
88	  const [narrow, setNarrow] = useState(false)
89	  const chosen = data.find((point) => point.year === selected)
90	  const plotted = data.map((point) => ({ ...point, crore: point.value === null ? null : point.value / 1e7 }))
91	
92	  const shape = ({ x, y, width, height, payload }: BarShapeProps) => {
93	    const { value, flagged, revised } = payload as BarDatum
94	    if (value === null) return <g />
95	    const fill = flagged ? 'url(#flag-hatch)' : value < 0 ? chart.loss : chart[tone]
96	    // Recharts gives losses a negative height; normalise so corners round away from the zero line.
97	    const top = Math.min(y, y + height)
98	    const size = Math.max(Math.abs(height), 3)
99	    const r = Math.min(chart.barRadius, size)
100	    const barTop = value >= 0 && Math.abs(height) < 3 ? top + Math.abs(height) - size : top
101	    // A loss is hollow as well as red and below zero, so it never depends on colour.
102	    const paint = value < 0 && !flagged ? { fill: 'var(--color-page)', stroke: chart.loss, strokeWidth: 2 } : { fill }
103	    return (
104	      <g>
105	        <Rectangle x={x} y={barTop} width={width} height={size} {...paint} radius={value < 0 ? [0, 0, r, r] : [r, r, 0, 0]} />
106	        {revised && !flagged && (
107	          <g aria-hidden="true">
108	            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-action-soft)" stroke="var(--color-action)" strokeWidth={1.5} />
109	            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-action)">
110	              R
111	            </text>
112	          </g>
113	        )}
114	        {flagged && (
115	          // A doubtful value can be too small to see, so it gets a marker above it.
116	          <g aria-hidden="true">
117	            <circle cx={x + width / 2} cy={barTop - 12} r={8} fill="var(--color-check-soft)" stroke={chart.flag} strokeWidth={1.5} />
118	            <text x={x + width / 2} y={barTop - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-check)">
119	              ?
120	            </text>
121	          </g>
122	        )}
123	      </g>
124	    )
125	  }
126	
127	  return (
128	    <figure className="min-w-0">
129	      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
130	        <span className="t-subtitle">{title}</span>
131	        <span className="t-caption">₹ crore, years ending March</span>
132	      </figcaption>
133	      {summary && (
134	        <p className="t-small mt-1">
135	          <KeepYears text={summary} />
136	        </p>
137	      )}
138	      {/* Answers a tap straight away, wherever the year panel happens to be. */}
139	      {chosen && (
140	        <p className="t-small t-num mt-1 font-semibold text-ink" data-readout>
141	          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
142	          {statusNote(chosen)}
143	        </p>
144	      )}
145	      <div className="mt-3 h-56 md:h-64" {...(onSelect && asImage(title))}>
146	        <div {...(onSelect ? drawing : { className: 'h-full' })}>
147	          <ResponsiveContainer width="100%" height="100%" onResize={(width) => setNarrow(width < 340)}>
148	            <BarChart
149	              data={plotted}
150	              syncId={syncId}
151	              accessibilityLayer={!onSelect}
152	              style={onSelect && { cursor: 'pointer' }}
153	              margin={{ top: 22, right: 0, bottom: 0, left: 0 }} title={`${title} by financial year`}>
154	              <defs>
155	                <pattern id="flag-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
156	                  <rect width="6" height="6" fill="var(--color-check-soft)" />
157	                  <rect width="3" height="6" fill={chart.flag} />
158	                </pattern>
159	              </defs>
160	              <CartesianGrid vertical={false} stroke={chart.grid} />
161	              {selected && <ReferenceArea x1={selected} x2={selected} fill="var(--color-action-soft)" />}
162	              <XAxis dataKey="year" tickFormatter={(year: string) => (narrow ? `’${year.slice(5)}` : shortYear(year))} tick={chart.axis} tickLine={false} axisLine={false} interval={0} />
163	              <YAxis niceTicks="snap125" tickFormatter={axisLabel} tick={chart.axis} tickLine={false} axisLine={false} width={axisWidth(plotted.map((point) => point.crore))} />
164	              {data
165	                .filter((point) => point.value === null)
166	                .map((point) => (
167	                  <ReferenceArea
168	                    key={point.year}
169	                    x1={point.year}
170	                    x2={point.year}
171	                    fill="var(--color-surface)"
172	                    stroke="var(--color-line-input)"
173	                    strokeDasharray="4 3"
174	                    label={{ value: 'n/a', fill: 'var(--color-text-muted)', fontSize: 12 }}
175	                  />
176	                ))}
177	              <ReferenceLine y={0} stroke="var(--color-line-input)" />
178	              {canHover() && <Tooltip
179	                // The missing year has no value, and still needs to say so.
180	                filterNull={false}
181	                cursor={{ fill: 'var(--color-surface-strong)' }}
182	                content={({ active, payload }) => {
183	                  const point = payload?.[0]?.payload as BarDatum | undefined
184	                  if (!active || !point) return null
185	                  return (
186	                    <div className="rounded-control border border-line bg-page px-3 py-2 text-xs shadow-pop">
187	                      <p className="text-muted">Year {point.year}</p>
188	                      <p className="t-num font-semibold text-ink">{describe(point.value, point.flagged)}</p>
189	                      {point.detail?.map((line) => (
190	                        <p key={line} className="t-num text-muted">
191	                          {line}
192	                        </p>
193	                      ))}
194	                    </div>
195	                  )
196	                }}
197	              />}
198	              <Bar dataKey="crore" maxBarSize={chart.maxBarSize} shape={shape} isAnimationActive={false} />
199	              {onSelect && <YearColumns years={data.map((point) => point.year)} onSelect={onSelect} />}
200	            </BarChart>
201	          </ResponsiveContainer>
202	        </div>
203	      </div>
204	      {/* Exceptions are written out, so they never depend on colour, hatching or hovering. */}
205	      {standalone && <>
206	      <ul className="t-caption mt-2 space-y-1">
207	        {data
208	          .filter((point) => point.value === null || point.flagged || (point.value ?? 0) < 0)
209	          .map((point) => (
210	            <li key={point.year}>
211	              <span className="font-medium text-ink">{shortYear(point.year)}:</span> {describe(point.value, point.flagged)}
212	              {(point.value ?? 0) < 0 && ' (loss)'}
213	            </li>
214	          ))}
215	      </ul>
216	      <details className="mt-3">
217	        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">View as table</summary>
218	        <table className="t-small mt-2 w-full border-collapse">
219	          <caption className="sr-only">{title} by financial year</caption>
220	          <thead>
221	            <tr className="border-b border-line text-left text-muted">
222	              <th scope="col" className="py-1 font-medium">Year</th>
223	              <th scope="col" className="py-1 text-right font-medium">{title}</th>
224	            </tr>
225	          </thead>
226	          <tbody>
227	            {data.map((point) => (
228	              <tr key={point.year} className="border-b border-line">
229	                <th scope="row" className="py-1 text-left font-normal">{point.year}</th>
230	                <td className="t-num py-1 text-right text-ink">{describe(point.value, point.flagged)}</td>
231	              </tr>
232	            ))}
233	          </tbody>
234	        </table>
235	      </details>
236	      </>}
237	    </figure>
238	  )
239	}
240	
```

---

### 21. Claude

*2026-12-26 16:42:17 IST · saved record 50 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1068]`

<!-- copy line=50 part=0 field="input-rest" bytes=65 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/ui/Amount.tsx"
}
```

---

### 22. Tool result

*2026-12-26 16:42:17 IST · saved record 51*

Tool: **Read** · call `[TOOL CALL 1068]`

<!-- copy line=51 part=0.0 field="result" bytes=383 fenced=1 -->
```text
1	import { formatInrShort } from '../../lib/format'
2	
3	/** A short rupee amount that keeps its unit beside it, and lets them part only when very large text leaves no room. */
4	export const Amount = ({ rupees }: { rupees: number }) => (
5	  <span className="inline-block whitespace-nowrap max-[14rem]:whitespace-normal">{formatInrShort(rupees).replace('\u00a0', ' ')}</span>
6	)
7	
```

---

### 23. Claude

*2026-12-26 16:42:17 IST · saved record 52 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1069]`

<!-- copy line=52 part=0 field="input-rest" bytes=53 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/lib/links.ts"
}
```

---

### 24. Tool result

*2026-12-26 16:42:17 IST · saved record 53*

Tool: **Read** · call `[TOOL CALL 1069]`

<!-- copy line=53 part=0.0 field="result" bytes=342 fenced=1 -->
```text
1	/** Ctrl, Shift, Cmd, Alt and middle clicks act on a link somewhere else, so this page should stay as it is. */
2	export const opensElsewhere = (event: { button: number; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; altKey: boolean }) =>
3	  event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
4	
```

---

### 25. Claude

*2026-12-26 16:42:17 IST · saved record 54 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1070]`

<!-- copy line=54 part=0 field="input-rest" bytes=64 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/ui/Badge.tsx"
}
```

---

### 26. Tool result

*2026-12-26 16:42:17 IST · saved record 55*

Tool: **Read** · call `[TOOL CALL 1070]`

<!-- copy line=55 part=0.0 field="result" bytes=1683 fenced=1 -->
```text
1	import { CircleCheck, CircleDashed, CircleHelp, FileCheck, FilePenLine, type LucideIcon } from 'lucide-react'
2	import type { ReactNode } from 'react'
3	import { cx } from '../../lib/cx'
4	
5	const tones = {
6	  neutral: 'bg-surface-strong text-body',
7	  brand: 'bg-action-soft text-action',
8	  success: 'bg-success-soft text-success',
9	  error: 'bg-error-soft text-error',
10	  check: 'bg-check-soft text-check',
11	}
12	
13	export function Badge({ tone = 'neutral', icon: Icon, children }: { tone?: keyof typeof tones; icon?: LucideIcon; children: ReactNode }) {
14	  return (
15	    <span className={cx('inline-flex min-h-6 items-center gap-1 rounded-pill px-2 py-0.5 text-xs font-medium', tones[tone])}>
16	      {Icon && <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.6} />}
17	      {children}
18	    </span>
19	  )
20	}
21	
22	/* Data status has fixed words, icons and colours, so it reads the same everywhere and never by colour alone. */
23	const statuses = {
24	  confirmed: { tone: 'neutral', icon: FileCheck, label: 'Confirmed in the records' },
25	  check: { tone: 'check', icon: CircleHelp, label: 'Needs verification' },
26	  revised: { tone: 'brand', icon: FilePenLine, label: 'Revised' },
27	  missing: { tone: 'neutral', icon: CircleDashed, label: 'Missing information' },
28	  asFiled: { tone: 'success', icon: CircleCheck, label: 'No issue found' },
29	} as const
30	
31	export type DataStatus = keyof typeof statuses
32	
33	export function StatusBadge({ status }: { status: DataStatus }) {
34	  const { tone, icon, label } = statuses[status]
35	  return (
36	    <Badge tone={tone} icon={icon}>
37	      {label}
38	    </Badge>
39	  )
40	}
41	
```

---

### 27. Claude

*2026-12-26 16:42:17 IST · saved record 56 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1071]`

<!-- copy line=56 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/ui/RawFields.tsx"
}
```

---

### 28. Tool result

*2026-12-26 16:42:17 IST · saved record 57*

Tool: **Read** · call `[TOOL CALL 1071]`

<!-- copy line=57 part=0.0 field="result" bytes=644 fenced=1 -->
```text
1	/** A filing record exactly as it appears in the source file. */
2	export function RawFields({ record }: { record: object }) {
3	  return (
4	    <dl className="mt-2 grid grid-cols-[minmax(0,max-content)_minmax(6ch,1fr)] gap-x-4 gap-y-1 text-xs">
5	      {Object.entries(record).map(([key, value]) => (
6	        <div key={key} className="col-span-2 grid grid-cols-subgrid">
7	          <dt className="font-mono wrap-anywhere text-muted" translate="no">
8	            {key}
9	          </dt>
10	          <dd className="font-mono wrap-anywhere text-ink">{JSON.stringify(value)}</dd>
11	        </div>
12	      ))}
13	    </dl>
14	  )
15	}
16	
```

---

### 29. Claude

*2026-12-26 16:42:17 IST · saved record 58 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1072]`

<!-- copy line=58 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/ui/SourceRef.tsx"
}
```

---

### 30. Tool result

*2026-12-26 16:42:17 IST · saved record 59*

Tool: **Read** · call `[TOOL CALL 1072]`

<!-- copy line=59 part=0.0 field="result" bytes=2973 fenced=1 -->
```text
1	import { ChevronDown, FileText } from 'lucide-react'
2	import { useId, useState } from 'react'
3	import { inRupees, repeatedNote, rowsFor } from '../../data/filings'
4	import { cx } from '../../lib/cx'
5	import { RawFields } from './RawFields'
6	
7	/** The filing reference attached to a figure. Opens the original record in place. */
8	export function SourceRef({ id, showDate = true }: { id: string; showDate?: boolean }) {
9	  const [open, setOpen] = useState(false)
10	  const panelId = useId()
11	  const rows = rowsFor(id)
12	  const first = rows.at(-1)
13	  const repeated = repeatedNote(rows)
14	
15	  if (!first) return <span className="t-caption">Filing {id} is not in the supplied data</span>
16	
17	  return (
18	    <div className={cx('min-w-0', open && 'w-full')}>
19	      <button
20	        type="button"
21	        aria-expanded={open}
22	        aria-controls={panelId}
23	        onClick={() => setOpen((value) => !value)}
24	        className="inline-flex min-h-7 max-w-full flex-wrap items-center gap-x-1.5 rounded-control border border-line bg-page px-2 text-xs text-muted transition-colors duration-(--motion-hover) hover:border-action-soft-line hover:bg-action-soft hover:text-action pointer-coarse:min-h-11"
25	      >
26	        <FileText aria-hidden="true" className="size-3.5" strokeWidth={1.6} />
27	        <span className="sr-only">Source filing</span>
28	        <span className="font-mono font-medium" translate="no">
29	          {id}
30	        </span>
31	        {/* Together, so large text never leaves the arrow on a line by itself. */}
32	        <span className="flex items-center gap-x-1.5">
33	          {showDate && <span>filed {first.filedLabel}</span>}
34	          <ChevronDown aria-hidden="true" className={cx('size-3.5 shrink-0', open && 'rotate-180')} strokeWidth={1.6} />
35	        </span>
36	      </button>
37	      <div id={panelId} hidden={!open} className="mt-2 space-y-3 rounded-field border border-line bg-page p-3 text-left wrap-break-word">
38	        {repeated && <p className="t-caption">{repeated}</p>}
39	        {rows.map((row) => (
40	          <div key={row.index}>
41	            <p className="t-small font-semibold text-ink">{row.form}, as filed</p>
42	            <RawFields record={row.raw} />
43	            {inRupees(row) && <p className="t-caption mt-2">In rupees (calculated): {inRupees(row)}</p>}
44	          </div>
45	        ))}
46	        <a href={`#filing-${id}`} className="hit-area t-small inline-block font-medium">
47	          Show in all filings<span className="sr-only">: {id}</span>
48	        </a>
49	      </div>
50	    </div>
51	  )
52	}
53	
54	export function SourceList({ ids, showDate }: { ids: readonly string[]; showDate?: boolean }) {
55	  if (!ids.length) return null
56	  return (
57	    <div className="flex flex-wrap items-start gap-2">
58	      {ids.map((id) => (
59	        <SourceRef key={id} id={id} showDate={showDate} />
60	      ))}
61	    </div>
62	  )
63	}
64	
```

---

### 31. Claude

*2026-12-26 16:42:34 IST · saved record 65 · model claude-haiku-5-5*

<!-- noreasoning line=65 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 32. Claude

*2026-12-26 16:42:35 IST · saved record 66 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1073]`

<!-- copy line=66 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Changes.tsx"
}
```

---

### 33. Tool result

*2026-12-26 16:42:35 IST · saved record 67*

Tool: **Read** · call `[TOOL CALL 1073]`

<!-- copy line=67 part=0.0 field="result" bytes=3644 fenced=1 -->
```text
1	import { useCallback, useState } from 'react'
2	import { story } from '../../data/story'
3	import { KeepYears } from '../ui/KeepYears'
4	
5	const Filing = ({ id }: { id: string }) => (
6	  <a href={`#filing-${id}`} className="hit-area font-mono text-xs" translate="no">
7	    <span className="sr-only">Filing </span>
8	    {id}
9	  </a>
10	)
11	
12	/* A table, not a chart: several years have no valid comparison, and each needs its reason in words. */
13	export function Changes() {
14	  // Only very large text makes the table wider than its space. It then scrolls inside this box, so
15	  // the page never does, and only then is the box a named region that the keyboard can reach.
16	  const [scrolls, setScrolls] = useState(false)
17	  const watch = useCallback((box: HTMLDivElement) => {
18	    const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))
19	    observer.observe(box)
20	    return () => observer.disconnect()
21	  }, [])
22	
23	  return (
24	    <div className="mt-10">
25	      <h3 id="changes-title" className="t-subtitle">
26	        Change from the year before
27	      </h3>
28	      <p className="t-small mt-1 max-w-(--width-reading)">
29	        Revenue change is this year minus last year, divided by last year. Profit is compared in rupees, because a percentage between a loss and a profit means nothing. Only two years in a row with usable figures are compared.
30	      </p>
31	      {/* `relative` keeps the screen-reader-only text inside the box; without it, that text widens the page. */}
32	      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
33	        <table aria-labelledby="changes-title" className="t-small w-full border-collapse">
34	          <thead>
35	            <tr className="border-b border-line-input text-left text-muted">
36	              <th scope="col" className="w-24 py-2 pr-3 font-medium sm:w-40">Year</th>
37	              <th scope="col" className="py-2 pr-3 font-medium">Revenue</th>
38	              <th scope="col" className="py-2 font-medium">Profit</th>
39	            </tr>
40	          </thead>
41	          <tbody>
42	            {story.charts.changes.map((row) => (
43	              <tr key={row.year} className="border-b border-line align-top">
44	                <th scope="row" className="py-2 pr-3 text-left font-normal">
45	                  <span className="t-num block whitespace-nowrap">{row.year}</span>
46	                  <span className="flex flex-wrap gap-x-2 text-muted">
47	                    {[row.previousFiling, row.filing].map((id) => id && <Filing key={id} id={id} />)}
48	                  </span>
49	                </th>
50	                {row.revenue === null && row.profit === null ? (
51	                  <td colSpan={2} className="py-2 text-muted">
52	                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
53	                  </td>
54	                ) : (
55	                  <>
56	                    <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? (
57	                        <span className="text-muted">
58	                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
59	                        </span>
60	                      )}</td>
61	                    <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
62	                  </>
63	                )}
64	              </tr>
65	            ))}
66	          </tbody>
67	        </table>
68	      </div>
69	    </div>
70	  )
71	}
72	
```

---

### 34. Claude

*2026-12-26 16:42:35 IST · saved record 68 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1074]`

<!-- copy line=68 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Closing.tsx"
}
```

---

### 35. Tool result

*2026-12-26 16:42:35 IST · saved record 69*

Tool: **Read** · call `[TOOL CALL 1074]`

<!-- copy line=69 part=0.0 field="result" bytes=2015 fenced=1 -->
```text
1	import { story } from '../../data/story'
2	import { opensElsewhere } from '../../lib/links'
3	import { KeepYears } from '../ui/KeepYears'
4	import { SourceList } from '../ui/SourceRef'
5	import { Section } from './Section'
6	
7	const Points = ({ items }: { items: string[] }) => (
8	  <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-muted">
9	    {items.map((item, index) => (
10	      <li key={index}>
11	        <KeepYears text={item} />
12	      </li>
13	    ))}
14	  </ul>
15	)
16	
17	export function Closing() {
18	  const { facts, reading, checkFirst } = story.closing
19	  return (
20	    <Section id="summing-up" title="Summing up" width="reading">
21	      <h3 className="t-subtitle">What the filings show</h3>
22	      <ul className="mt-2 list-disc space-y-3 pl-5 marker:text-muted">
23	        {facts.map((fact) => (
24	          <li key={fact.text}>
25	            <p className="mb-2">
26	              <KeepYears text={fact.text} />
27	            </p>
28	            <SourceList ids={fact.sources} showDate={false} />
29	          </li>
30	        ))}
31	      </ul>
32	
33	      <h3 className="t-subtitle mt-8">Our reading</h3>
34	      {reading.map((line) => (
35	        <p key={line} className="mt-2">
36	          <KeepYears text={line} />
37	        </p>
38	      ))}
39	
40	      {checkFirst.length > 0 && (
41	        <>
42	          <h3 className="t-subtitle mt-8">Before relying on the trend, check</h3>
43	          <Points items={checkFirst} />
44	          <p className="mt-3">
45	            <a
46	              href="#checks"
47	              className="hit-area t-small font-medium"
48	              onClick={(event) => {
49	                if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
50	              }}
51	            >
52	              See the detail<span className="sr-only"> of what needs verification</span>
53	            </a>
54	          </p>
55	        </>
56	      )}
57	    </Section>
58	  )
59	}
60	
```

---

### 36. Claude

*2026-12-26 16:42:35 IST · saved record 70 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1075]`

<!-- copy line=70 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Filings.tsx"
}
```

---

### 37. Tool result

*2026-12-26 16:42:35 IST · saved record 71*

Tool: **Read** · call `[TOOL CALL 1075]`

<!-- copy line=71 part=0.0 field="result" bytes=6883 fenced=1 -->
```text
1	import { ChevronDown } from 'lucide-react'
2	import { useEffect, useState } from 'react'
3	import { filingRows } from '../../data/filings'
4	import { story } from '../../data/story'
5	import { cx } from '../../lib/cx'
6	import { opensElsewhere } from '../../lib/links'
7	import { Select } from '../ui/Fields'
8	import { FilingDetail } from './FilingDetail'
9	import { Section } from './Section'
10	
11	const ALL = 'All types'
12	const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
13	const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)
14	
15	const columns = 'md:grid-cols-[7rem_minmax(0,1fr)_5rem_4rem_minmax(0,11rem)_1rem]'
16	
17	export function Filings() {
18	  const [type, setType] = useState(ALL)
19	  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
20	  const [target, setTarget] = useState<{ index: number; at: number } | null>(null)
21	  const [unknown, setUnknown] = useState<string | null>(null)
22	
23	  // A link to #filing-ID or #row-N, from anywhere on the page or the address bar, opens that record.
24	  useEffect(() => {
25	    const show = (hash: string) => {
26	      const wanted = /^#(?:filing|row)-(.+)$/.exec(hash)?.[1]
27	      if (!wanted) return
28	      const matches = filingRows.filter((row) => `#filing-${row.id}` === hash || `#row-${row.index}` === hash)
29	      setUnknown(matches.length ? null : wanted)
30	      // The message says every record is listed, so no filter may be left on.
31	      setType(ALL)
32	      if (!matches.length) return document.getElementById('filings')?.scrollIntoView()
33	      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
34	      setTarget({ index: matches.at(-1)!.index, at: Date.now() })
35	    }
36	    const onClick = (event: MouseEvent) => {
37	      if (opensElsewhere(event)) return
38	      const href = (event.target as Element).closest?.('a[href^="#filing-"], a[href^="#row-"]')?.getAttribute('href')
39	      // A new address is handled on hashchange, after the browser has saved where the reader was.
40	      // Scrolling before that would break the Back button.
41	      if (href && href === window.location.hash) show(href)
42	    }
43	    const onHash = () => show(window.location.hash)
44	    onHash()
45	    document.addEventListener('click', onClick)
46	    window.addEventListener('hashchange', onHash)
47	    return () => {
48	      document.removeEventListener('click', onClick)
49	      window.removeEventListener('hashchange', onHash)
50	    }
51	  }, [])
52	
53	  useEffect(() => {
54	    if (!target) return
55	    const row = document.getElementById(`row-${target.index}`)
56	    row?.scrollIntoView({ block: 'center' })
57	    row?.focus({ preventScroll: true })
58	  }, [target])
59	
60	  const shown = newestFirst.filter((row) => type === ALL || row.form === type)
61	
62	  const toggle = (index: number) =>
63	    setOpen((current) => {
64	      const next = new Set(current)
65	      if (!next.delete(index)) next.add(index)
66	      return next
67	    })
68	
69	  return (
70	    <Section id="filings" title="All filings" intro="Every record in the supplied file, newest first, including repeated and replaced ones. These are the records as supplied, not the original filed documents.">
71	      <div className="flex flex-wrap items-end justify-between gap-3">
72	        <div className="w-full max-w-64 print:hidden">
73	          <Select label="Filing type" name="type" value={type} onChange={(event) => {
74	            setType(event.target.value)
75	            setUnknown(null)
76	          }} options={types} />
77	        </div>
78	        <p role="status" className="t-caption">
79	          Showing {shown.length} of {filingRows.length} records
80	        </p>
81	      </div>
82	
83	      {unknown && (
84	        <p role="alert" className="t-small mt-3 wrap-anywhere text-ink">
85	          There is no filing “{unknown}” in the supplied data. All records are listed below.
86	        </p>
87	      )}
88	
89	      <div aria-hidden="true" className={cx('t-caption mt-4 hidden gap-3 border-b border-line-input pb-2 md:grid', columns)}>
90	        <span>Filed</span>
91	        <span>Form</span>
92	        <span>Year</span>
93	        <span>Filing</span>
94	        <span>Note</span>
95	      </div>
96	      <ul className="mt-4 border-t border-line md:mt-0 md:border-t-0">
97	        {shown.map((row) => {
98	          const expanded = open.has(row.index)
99	          const note = story.filingNotes.get(row.index) ?? ''
100	          return (
101	            <li key={row.index} className="border-b border-line">
102	              <button
103	                type="button"
104	                id={`row-${row.index}`}
105	                aria-expanded={expanded}
106	                aria-controls={`record-${row.index}`}
107	                onClick={() => toggle(row.index)}
108	                className={cx('t-small grid min-h-12 w-full scroll-mt-4 grid-cols-[minmax(0,1fr)_fit-content(40%)_1rem] items-center gap-x-3 py-2 text-left hover:bg-surface', columns)}
109	              >
110	                <span className="t-num order-3 text-muted md:order-none md:text-body">
111	                  <span className="sr-only">Filed </span>
112	                  {row.filedLabel}
113	                </span>
114	                <span className="order-1 min-w-0 font-medium wrap-break-word text-ink md:order-none">{row.form}</span>
115	                <span className="t-num order-4 text-right text-muted md:order-none md:text-left md:text-body">
116	                  {row.financialYear ? (
117	                    <>
118	                      <span className="sr-only">Year </span>
119	                      {row.financialYear}
120	                    </>
121	                  ) : (
122	                    <span aria-hidden="true">—</span>
123	                  )}
124	                </span>
125	                <span className="order-2 min-w-0 text-right font-mono text-xs wrap-anywhere md:order-none md:text-left" translate="no">
126	                  <span className="sr-only">Filing </span>
127	                  {row.id}
128	                </span>
129	                <span className={cx('order-5 col-span-2 md:order-none md:col-span-1', /verification/.test(note) ? 'text-check' : 'text-muted')}>{note}</span>
130	                <ChevronDown aria-hidden="true" className={cx('order-2 col-start-3 row-start-1 size-4 text-muted md:order-none md:col-start-auto md:row-start-auto', expanded && 'rotate-180')} strokeWidth={1.6} />
131	              </button>
132	              <div id={`record-${row.index}`} hidden={!expanded} className="pb-4">
133	                {expanded && <FilingDetail row={row} />}
134	              </div>
135	            </li>
136	          )
137	        })}
138	      </ul>
139	    </Section>
140	  )
141	}
142	
```

---

### 38. Claude

*2026-12-26 16:42:35 IST · saved record 72 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1076]`

<!-- copy line=72 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Header.tsx"
}
```

---

### 39. Tool result

*2026-12-26 16:42:35 IST · saved record 73*

Tool: **Read** · call `[TOOL CALL 1076]`

<!-- copy line=73 part=0.0 field="result" bytes=523 fenced=1 -->
```text
1	export function Header() {
2	  return (
3	    <header className="border-b border-line">
4	      <div className="container-page flex min-h-15 flex-wrap items-center gap-x-3 gap-y-1 py-2">
5	        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto max-w-full object-contain object-left" />
6	        <span aria-hidden="true" className="h-5 w-px bg-line" />
7	        <span className="t-small font-medium text-ink">Company story</span>
8	      </div>
9	    </header>
10	  )
11	}
12	
```

---

### 40. Claude

*2026-12-26 16:42:35 IST · saved record 74 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1077]`

<!-- copy line=74 part=0 field="input-rest" bytes=67 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Money.tsx"
}
```

---

### 41. Tool result

*2026-12-26 16:42:35 IST · saved record 75*

Tool: **Read** · call `[TOOL CALL 1077]`

<!-- copy line=75 part=0.0 field="result" bytes=4078 fenced=1 -->
```text
1	import { lazy, memo, Suspense, useDeferredValue } from 'react'
2	import { story } from '../../data/story'
3	import { formatInrShort } from '../../lib/format'
4	import { KeepYears } from '../ui/KeepYears'
5	import { SourceList } from '../ui/SourceRef'
6	import { Changes } from './Changes'
7	import { ChartBoundary } from './ChartBoundary'
8	import { FiguresTable } from './FiguresTable'
9	import { Section } from './Section'
10	import { YearPanel } from './YearPanel'
11	import { YearPicker } from './YearPicker'
12	
13	// Redrawing three charts is the slow part of choosing a year, so it follows the year panel.
14	const Charts = memo(lazy(() => import('./Charts')))
15	
16	function ChartPlaceholder() {
17	  return (
18	    <div role="status" className="space-y-6">
19	      <span className="sr-only">Loading charts…</span>
20	      {[0, 1, 2].map((i) => (
21	        <div key={i} className="h-72 rounded-field bg-surface md:h-80" />
22	      ))}
23	    </div>
24	  )
25	}
26	
27	export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
28	  const charted = useDeferredValue(selected)
29	  const year = story.years.find((y) => y.year === selected) ?? story.years.at(-1)
30	  if (!year) {
31	    return (
32	      <Section id="money" title="Revenue and profit">
33	        <p>The data has no accounts that can be shown, so there are no figures or charts.</p>
34	      </Section>
35	    )
36	  }
37	  const latestLabel = story.years.at(-1)!.year
38	  const spoken =
39	    year.revenue === null || year.profit === null
40	      ? `${year.year}: no accounts in the data`
41	      : `${year.year}: revenue ${formatInrShort(year.revenue)}, ${year.profit < 0 ? 'loss' : 'profit'} ${formatInrShort(Math.abs(year.profit))}${
42	          year.status === 'check' ? ', needs verification' : year.status === 'revised' ? ', revised accounts' : ''
43	        }`
44	
45	  return (
46	    <Section id="money" title="Revenue and profit" intro={story.headline.moneyIntro}>
47	      <p aria-live="polite" className="sr-only">
48	        {spoken}
49	      </p>
50	      {story.charts.readingNotes.length > 0 && (
51	        <div className="mb-8 max-w-(--width-reading)">
52	          <h3 className="t-subtitle">Before reading the charts</h3>
53	          <ul className="mt-2 space-y-3">
54	            {story.charts.readingNotes.map((note) => (
55	              <li key={note.text}>
56	                <p className="t-small mb-2">
57	                  <KeepYears text={note.text} />
58	                </p>
59	                <SourceList ids={note.sources} showDate={false} />
60	              </li>
61	            ))}
62	          </ul>
63	        </div>
64	      )}
65	      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8">
66	        <div className="min-w-0 space-y-6">
67	          <YearPicker value={selected} onChange={onSelect} />
68	          <p className="t-caption">
69	            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means <KeepYears text={latestLabel} />.
70	          </p>
71	          <ChartBoundary>
72	            <Suspense fallback={<ChartPlaceholder />}>
73	              <Charts selected={charted} onSelect={onSelect} />
74	            </Suspense>
75	          </ChartBoundary>
76	        </div>
77	        <div className="min-w-0 lg:sticky lg:top-4" data-panel>
78	          {/* Keyed so a panel that had been scrolled starts again from the top. */}
79	          <YearPanel key={year.year} year={year} />
80	        </div>
81	      </div>
82	      <Changes />
83	      <details className="mt-6">
84	        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">
85	          View as table<span className="sr-only">: revenue, profit and margin by year</span>
86	        </summary>
87	        <div className="mt-3">
88	          <FiguresTable />
89	        </div>
90	      </details>
91	    </Section>
92	  )
93	}
94	
```

---

### 42. Claude

*2026-12-26 16:42:54 IST · saved record 81 · model claude-haiku-5-5*

<!-- noreasoning line=81 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 43. Claude

*2026-12-26 16:42:54 IST · saved record 82 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1078]`

<!-- copy line=82 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Opening.tsx"
}
```

---

### 44. Tool result

*2026-12-26 16:42:54 IST · saved record 83*

Tool: **Read** · call `[TOOL CALL 1078]`

<!-- copy line=83 part=0.0 field="result" bytes=4611 fenced=1 -->
```text
1	import { CircleHelp, IndianRupee, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'
2	import type { ReactNode } from 'react'
3	import { companyName } from '../../data/filings'
4	import { story } from '../../data/story'
5	import { cx } from '../../lib/cx'
6	import { formatDate } from '../../lib/format'
7	import { opensElsewhere } from '../../lib/links'
8	import { Amount } from '../ui/Amount'
9	import { Badge } from '../ui/Badge'
10	import { KeepYears } from '../ui/KeepYears'
11	import { SourceList, SourceRef } from '../ui/SourceRef'
12	
13	function Answer({ icon: Icon, label, text, className, children }: { icon: LucideIcon; label: string; text: string; className?: string; children?: ReactNode }) {
14	  return (
15	    <div className={cx('min-w-0 py-4 md:py-0', className)}>
16	      <dt className="flex items-center gap-2 text-sm text-muted">
17	        <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
18	        {label}
19	      </dt>
20	      <dd className="mt-2">
21	        <p className="text-ink">
22	          <KeepYears text={text} />
23	        </p>
24	        {children && <div className="mt-3">{children}</div>}
25	      </dd>
26	    </div>
27	  )
28	}
29	
30	/* Rendered in two places, one for each layout; the other is hidden, also from screen readers. */
31	function ChecksLink() {
32	  return (
33	    <a
34	      href="#checks"
35	      className="hit-area text-sm font-medium"
36	      onClick={(event) => {
37	        if (!opensElsewhere(event)) requestAnimationFrame(() => document.getElementById('checks-title')?.focus())
38	      }}
39	    >
40	      See what needs verification
41	    </a>
42	  )
43	}
44	
45	export function Opening() {
46	  const { headline, latest } = story
47	  const { revenue, profit, filing, year } = latest ?? { revenue: null, profit: null, filing: null, year: '' }
48	
49	  return (
50	    <>
51	      <div className="container-story pt-8 md:pt-16">
52	        <h1 className="t-title" translate="no">{companyName}</h1>
53	        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
54	          {headline.incorporated && <span>Incorporated {formatDate(headline.incorporated)}</span>}
55	          <Badge>Fictional company and figures</Badge>
56	        </div>
57	
58	        {revenue !== null && profit !== null && (
59	          <>
60	            <p className="t-display mt-8 max-w-3xl md:mt-10">
61	              In <span className="whitespace-nowrap max-[10.3rem]:whitespace-normal">{year}</span> it {profit >= 0 ? 'made' : 'lost'} <Amount rupees={Math.abs(profit)} />
62	              {profit >= 0 ? ' profit on ' : ' on '}
63	              <Amount rupees={revenue} /> of revenue.
64	            </p>
65	            <div className="mt-3 flex flex-wrap items-start gap-x-4 gap-y-2">
66	              {profit > 0 && headline.marginPerHundred !== null && <p className="t-lead">About ₹{headline.marginPerHundred} of every ₹100 was profit.</p>}
67	              {filing && <SourceRef id={filing} />}
68	            </div>
69	          </>
70	        )}
71	
72	        {/* On a phone the third answer would be below the first screen, so it sits here instead. */}
73	        <div className="mt-4 flex items-start gap-2 md:hidden">
74	          <CircleHelp aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" strokeWidth={1.6} />
75	          <div className="min-w-0">
76	            <p className="text-ink">
77	              <KeepYears text={headline.records} />
78	            </p>
79	            <ChecksLink />
80	          </div>
81	        </div>
82	      </div>
83	
84	      <div className="container-story py-8 md:py-12">
85	        <h2 className="sr-only">At a glance</h2>
86	        <dl className="grid divide-y divide-line border-t border-line pt-2 md:grid-cols-3 md:gap-8 md:divide-y-0 md:pt-6">
87	          <Answer icon={headline.rising ? TrendingUp : TrendingDown} label="Direction" text={headline.direction ?? 'There are not two comparable years to show a direction.'}>
88	            <SourceList ids={headline.directionSources} showDate={false} />
89	          </Answer>
90	          <Answer icon={IndianRupee} label="Profit record" text={headline.profitRecord} className="max-md:border-b-0">
91	            <a href="#money" className="hit-area text-sm font-medium">
92	              See year by year
93	            </a>
94	          </Answer>
95	          <Answer icon={CircleHelp} label="The records" text={headline.records} className="hidden md:block">
96	            <ChecksLink />
97	          </Answer>
98	        </dl>
99	      </div>
100	    </>
101	  )
102	}
103	
```

---

### 45. Claude

*2026-12-26 16:42:54 IST · saved record 84 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1079]`

<!-- copy line=84 part=0 field="input-rest" bytes=71 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/RecordMap.tsx"
}
```

---

### 46. Tool result

*2026-12-26 16:42:55 IST · saved record 85*

Tool: **Read** · call `[TOOL CALL 1079]`

<!-- copy line=85 part=0.0 field="result" bytes=4229 fenced=1 -->
```text
1	import { CircleHelp, FilePenLine, Minus, Square, type LucideIcon } from 'lucide-react'
2	import { story } from '../../data/story'
3	import type { MapState } from '../../services/narrative/types'
4	import { cx } from '../../lib/cx'
5	
6	const states: Record<MapState, { icon: LucideIcon; word: string; style: string }> = {
7	  filed: { icon: Square, word: 'Filed', style: 'bg-action-soft text-action [&_svg]:fill-current' },
8	  revised: { icon: FilePenLine, word: 'Revised', style: 'bg-action-soft text-action' },
9	  check: { icon: CircleHelp, word: 'Needs verification', style: 'bg-check-soft text-check' },
10	  absent: { icon: Minus, word: 'Missing', style: 'text-muted' },
11	}
12	
13	const { recordMap, years } = story
14	
15	type Cell = (typeof recordMap)[number]['cells'][number]
16	
17	function Mark({ cell, label }: { cell: Cell; label: string }) {
18	  const { icon: Icon, word, style } = states[cell.state]
19	  const box = cx('mx-auto flex size-11 items-center justify-center rounded-control', style)
20	  const icon = <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
21	  return cell.filing ? (
22	    <a href={`#filing-${cell.filing}`} className={cx(box, 'hover:outline-1 hover:outline-action')} title={`${word}: ${cell.filing}`}>
23	      {icon}
24	      <span className="sr-only">
25	        {label} {cell.year}: {word}, filing {cell.filing}
26	      </span>
27	    </a>
28	  ) : (
29	    <span className={box} title={word}>
30	      {icon}
31	      <span className="sr-only">{word}</span>
32	    </span>
33	  )
34	}
35	
36	export function RecordMap() {
37	  if (!years.length) return null
38	  return (
39	    <figure>
40	      <figcaption id="record-map-title" className="t-subtitle">
41	        Which years have records
42	      </figcaption>
43	
44	      {/* Wide screens: years across. Phones: years down, so nothing scrolls sideways. */}
45	      <table aria-labelledby="record-map-title" className="mt-3 hidden w-full table-fixed border-collapse md:table">
46	        <thead>
47	          <tr>
48	            <td className="w-32" />
49	            {years.map((y) => (
50	              <th key={y.year} scope="col" className="t-caption pb-1 font-normal">{y.year}</th>
51	            ))}
52	          </tr>
53	        </thead>
54	        <tbody>
55	          {recordMap.map((row) => (
56	            <tr key={row.label}>
57	              <th scope="row" className="t-small text-left font-medium text-ink">{row.label}</th>
58	              {row.cells.map((cell) => (
59	                <td key={cell.year} className="p-0.5">
60	                  <Mark cell={cell} label={row.label} />
61	                </td>
62	              ))}
63	            </tr>
64	          ))}
65	        </tbody>
66	      </table>
67	
68	      <table aria-labelledby="record-map-title" className="mt-3 w-full border-collapse md:hidden">
69	        <thead>
70	          <tr>
71	            <th scope="col" className="t-caption text-left font-normal">Year</th>
72	            {recordMap.map((row) => (
73	              <th key={row.label} scope="col" className="t-caption font-normal">{row.label}</th>
74	            ))}
75	          </tr>
76	        </thead>
77	        <tbody>
78	          {years.map((y, i) => (
79	            <tr key={y.year}>
80	              <th scope="row" className="t-small t-num text-left font-normal min-[12rem]:whitespace-nowrap">{y.year}</th>
81	              {recordMap.map((row) => (
82	                <td key={row.label} className="p-0.5">
83	                  <Mark cell={row.cells[i]!} label={row.label} />
84	                </td>
85	              ))}
86	            </tr>
87	          ))}
88	        </tbody>
89	      </table>
90	
91	      <ul className="t-caption mt-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="Key">
92	        {Object.values(states).map(({ icon: Icon, word, style }) => (
93	          <li key={word} className="flex items-center gap-1.5">
94	            <span className={cx('flex size-5 items-center justify-center rounded-control', style)}>
95	              <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
96	            </span>
97	            {word}
98	          </li>
99	        ))}
100	      </ul>
101	    </figure>
102	  )
103	}
104	
```

---

### 47. Claude

*2026-12-26 16:42:55 IST · saved record 86 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1080]`

<!-- copy line=86 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Section.tsx"
}
```

---

### 48. Tool result

*2026-12-26 16:42:55 IST · saved record 87*

Tool: **Read** · call `[TOOL CALL 1080]`

<!-- copy line=87 part=0.0 field="result" bytes=993 fenced=1 -->
```text
1	import type { ReactNode } from 'react'
2	import { cx } from '../../lib/cx'
3	import { KeepYears } from '../ui/KeepYears'
4	
5	export function Section({
6	  id,
7	  title,
8	  intro,
9	  width = 'story',
10	  tinted = false,
11	  children,
12	}: {
13	  id: string
14	  title: string
15	  intro?: ReactNode
16	  width?: 'reading' | 'story'
17	  tinted?: boolean
18	  children: ReactNode
19	}) {
20	  return (
21	    <section aria-labelledby={`${id}-title`} id={id} className={cx('border-t border-line py-(--section-gap)', tinted && 'bg-surface')}>
22	      <div className={width === 'reading' ? 'container-reading' : 'container-story'}>
23	        <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
24	          {title}
25	        </h2>
26	        {intro && <p className="mt-2 max-w-(--width-reading)">{typeof intro === 'string' ? <KeepYears text={intro} /> : intro}</p>}
27	        <div className="mt-6">{children}</div>
28	      </div>
29	    </section>
30	  )
31	}
32	
```

---

### 49. Claude

*2026-12-26 16:42:55 IST · saved record 88 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1081]`

<!-- copy line=88 part=0 field="input-rest" bytes=72 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/YearPicker.tsx"
}
```

---

### 50. Tool result

*2026-12-26 16:42:55 IST · saved record 89*

Tool: **Read** · call `[TOOL CALL 1081]`

<!-- copy line=89 part=0.0 field="result" bytes=2091 fenced=1 -->
```text
1	import { story } from '../../data/story'
2	import { cx } from '../../lib/cx'
3	
4	export function YearPicker({ value, onChange }: { value: string; onChange: (year: string) => void }) {
5	  return (
6	    <fieldset className="min-w-0 print:hidden">
7	      <legend className="t-small font-semibold text-ink">Choose a year</legend>
8	      <div className="mt-2 grid grid-cols-5 gap-1 max-[14rem]:grid-cols-3 md:grid-cols-9">
9	        {story.years.map((year) => (
10	          <label
11	            key={year.year}
12	            className={cx(
13	              'relative flex min-h-11 min-w-0 cursor-pointer flex-col items-center justify-center rounded-control border text-sm leading-tight',
14	              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
15	              year.year === value ? 'border-action bg-action-soft font-semibold text-action forced-colors:border-4' : 'border-line text-body hover:border-line-input hover:bg-surface',
16	              year.status === 'missing' && 'border-dashed',
17	            )}
18	          >
19	            <input type="radio" name="year" value={year.year} checked={year.year === value} onChange={() => onChange(year.year)} className="absolute inset-0 cursor-pointer opacity-0" />
20	            <span className="t-num">FY{year.year.slice(5)}</span>
21	            <span className="sr-only">, {year.year}</span>
22	            {year.status === 'check' && (
23	              <span className="text-xs font-semibold text-check">
24	                <span aria-hidden="true">check</span>
25	                <span className="sr-only">needs verification</span>
26	              </span>
27	            )}
28	            {year.status === 'missing' && (
29	              <span className="text-xs text-muted">
30	                <span aria-hidden="true">n/a</span>
31	                <span className="sr-only">no accounts</span>
32	              </span>
33	            )}
34	          </label>
35	        ))}
36	      </div>
37	    </fieldset>
38	  )
39	}
40	
```

---

### 51. Claude

*2026-12-26 16:42:55 IST · saved record 90 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1082]`

<!-- copy line=90 part=0 field="input-rest" bytes=71 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/YearPanel.tsx"
}
```

---

### 52. Tool result

*2026-12-26 16:42:55 IST · saved record 91*

Tool: **Read** · call `[TOOL CALL 1082]`

<!-- copy line=91 part=0.0 field="result" bytes=3867 fenced=1 -->
```text
1	import { story } from '../../data/story'
2	import type { YearView } from '../../services/narrative/types'
3	import { formatInrExact, formatPercent } from '../../lib/format'
4	import { Amount } from '../ui/Amount'
5	import { StatusBadge } from '../ui/Badge'
6	import { Card } from '../ui/Card'
7	import { KeepYears } from '../ui/KeepYears'
8	import { SourceRef } from '../ui/SourceRef'
9	
10	export function YearPanel({ year }: { year: YearView }) {
11	  const { revenue, profit, filing, status, original } = year
12	  const eventCount = story.chapters.flatMap((chapter) => chapter.events).filter((event) => event.year === year.year).length
13	  const { margin, marginNote, asFiled } = year
14	  const filedAs = (value: unknown) => asFiled && <dd className="t-caption t-num">Filed as {String(value)} {asFiled.unit}</dd>
15	
16	  return (
17	    <Card className="lg:max-h-[calc(100dvh-2rem)] lg:min-h-[min(28rem,calc(100dvh-2rem))] lg:overflow-y-auto">
18	      <h3 className="t-title">{year.year}</h3>
19	      <p className="t-caption">Year ending March {Number(year.year.slice(0, 4)) + 1}</p>
20	      {status !== 'asFiled' && (
21	        <div className="mt-2">
22	          <StatusBadge status={status} />
23	        </div>
24	      )}
25	
26	      {revenue !== null && profit !== null ? (
27	        <dl className="mt-4 flex flex-wrap gap-4 *:flex-[1_1_7rem] lg:grid lg:grid-cols-1">
28	          <div>
29	            <dt className="t-small text-muted">Revenue</dt>
30	            <dd className="t-title t-num">
31	              <Amount rupees={revenue} />
32	            </dd>
33	            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
34	            {filedAs(asFiled?.revenue)}
35	          </div>
36	          <div>
37	            <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
38	            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>
39	              <Amount rupees={Math.abs(profit)} />
40	            </dd>
41	            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
42	            {filedAs(asFiled?.profit)}
43	          </div>
44	          <div>
45	            <dt className="t-small text-muted">Profit margin (calculated)</dt>
46	            <dd className={margin === null ? 't-small' : 't-subtitle t-num'}>{margin === null ? marginNote : formatPercent(margin)}</dd>
47	          </div>
48	        </dl>
49	      ) : (
50	        <p className="t-title mt-4 text-muted!">No figures</p>
51	      )}
52	
53	      <p className="t-small mt-4 text-ink">
54	        <KeepYears text={year.sentence} />
55	      </p>
56	
57	      {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
58	        <details className="mt-3">
59	          <summary className="hit-area t-small inline-block font-medium text-action hover:underline">What changed</summary>
60	          <p className="t-small mt-2">
61	            First filed: revenue {formatInrExact(original.revenue)}, profit {formatInrExact(original.profit)}. Revised: revenue {formatInrExact(revenue)}, profit{' '}
62	            {formatInrExact(profit)}.
63	          </p>
64	          <div className="mt-2">
65	            <SourceRef id={original.filing} />
66	          </div>
67	        </details>
68	      )}
69	
70	      <div className="mt-4 flex flex-col items-start gap-3">
71	        {/* Keyed so an open record closes when the year changes. */}
72	        {filing && <SourceRef key={filing} id={filing} />}
73	        {eventCount > 0 && (
74	          <a href={`#events-${year.year}`} className="hit-area t-small font-medium">
75	            {eventCount === 1 ? '1 event this year' : `${eventCount} events this year`}
76	            <span className="sr-only">: {year.year}</span>
77	          </a>
78	        )}
79	      </div>
80	    </Card>
81	  )
82	}
83	
```

---

### 53. Claude

*2026-12-26 16:43:09 IST · saved record 97 · model claude-haiku-5-5*

<!-- noreasoning line=97 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 54. Claude

*2026-12-26 16:43:09 IST · saved record 98 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1083]`

<!-- copy line=98 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/story/Timeline.tsx"
}
```

---

### 55. Tool result

*2026-12-26 16:43:10 IST · saved record 99*

Tool: **Read** · call `[TOOL CALL 1083]`

<!-- copy line=99 part=0.0 field="result" bytes=7687 fenced=1 -->
```text
1	import { Building2, ChevronDown, CircleDashed, Coins, FilePenLine, IndianRupee, Landmark, Users, type LucideIcon } from 'lucide-react'
2	import { useRef } from 'react'
3	import { story } from '../../data/story'
4	import type { Category, Chapter, EventKind, StoryEvent } from '../../services/narrative/types'
5	import { cx } from '../../lib/cx'
6	import { StatusBadge } from '../ui/Badge'
7	import { Button } from '../ui/Button'
8	import { KeepYears } from '../ui/KeepYears'
9	import { SourceList } from '../ui/SourceRef'
10	import { Section } from './Section'
11	
12	const icons: Record<EventKind, LucideIcon> = {
13	  start: Building2,
14	  results: IndianRupee,
15	  shares: Coins,
16	  loan: Landmark,
17	  directors: Users,
18	  shareholders: Users,
19	  revision: FilePenLine,
20	  gap: CircleDashed,
21	}
22	
23	/* Word, colour and fill differ, so the four kinds never depend on colour alone. */
24	const categories: Record<Category, { word: string; marker: string }> = {
25	  milestone: { word: 'Milestone', marker: 'border-ink bg-ink text-page' },
26	  financial: { word: 'Money', marker: 'border-revenue bg-page text-revenue' },
27	  corporate: { word: 'People and ownership', marker: 'border-line-input bg-surface-strong text-body' },
28	  concern: { word: 'About the records', marker: 'border-flag bg-check-soft text-check border-dashed' },
29	}
30	
31	function Marker({ category, icon: Icon }: { category: Category; icon: LucideIcon }) {
32	  return (
33	    <span className={cx('relative flex size-8 shrink-0 items-center justify-center rounded-pill border', categories[category].marker)}>
34	      <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
35	    </span>
36	  )
37	}
38	
39	function Entry({ event, anchor }: { event: StoryEvent; anchor?: string }) {
40	  return (
41	    <li id={anchor} data-event={event.key} className="relative flex scroll-mt-4 gap-3 pb-2 before:absolute before:top-8 before:bottom-0 before:left-4 before:w-px before:bg-line last:before:hidden max-[11rem]:before:hidden sm:gap-4">
42	      {/* Very large text on a narrow phone needs the whole width; the category is also written in words. */}
43	      <span className="mt-2 max-[11rem]:hidden">
44	        <Marker category={event.category} icon={icons[event.kind]} />
45	      </span>
46	      <details id={`event-${event.key}`} className="group min-w-0 flex-1 scroll-mt-4">
47	        <summary className="flex list-none items-start gap-3 rounded-field px-2 py-2 transition-colors duration-(--motion-hover) hover:bg-surface [&::-webkit-details-marker]:hidden">
48	          <span className="min-w-0 flex-1 wrap-anywhere">
49	            <span className="t-caption block">
50	              {categories[event.category].word}. <KeepYears text={event.when} />
51	            </span>
52	            <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
53	              <span className="font-semibold text-ink">
54	                <KeepYears text={event.title} />
55	              </span>
56	              {event.status && <StatusBadge status={event.status} />}
57	            </span>
58	            <span className="t-small mt-1 block">
59	              <KeepYears text={event.what} />
60	            </span>
61	          </span>
62	          <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
63	        </summary>
64	        <div className="reveal space-y-3 px-2 pt-1 pb-4">
65	          <dl className="space-y-3">
66	            <div>
67	              <dt className="t-small font-semibold text-ink">Why it matters</dt>
68	              <dd className="t-small">
69	                <KeepYears text={event.why} />
70	              </dd>
71	            </div>
72	            {event.context && (
73	              <div>
74	                <dt className="t-small font-semibold text-ink">{event.kind === 'results' ? 'The year in figures' : 'Same year'}</dt>
75	                <dd className="t-small">
76	                  <KeepYears text={event.context} />
77	                </dd>
78	              </div>
79	            )}
80	          </dl>
81	          <SourceList ids={event.sources} />
82	        </div>
83	      </details>
84	    </li>
85	  )
86	}
87	
88	function ChapterBlock({ chapter, anchors }: { chapter: Chapter; anchors: ReadonlyMap<string, string> }) {
89	  return (
90	    <section aria-labelledby={`${chapter.id}-title`} id={chapter.id} className="mt-10 scroll-mt-4">
91	      <h3 id={`${chapter.id}-title`} className="t-title">
92	        {chapter.title}
93	      </h3>
94	      <p className="t-small mt-1 text-muted">
95	        <span className="t-num">
96	          <KeepYears text={chapter.period} />.
97	        </span> <KeepYears text={chapter.intro} />
98	      </p>
99	      <div className="mt-2">
100	        <SourceList ids={chapter.sources} showDate={false} />
101	      </div>
102	      <ol className="mt-4">
103	        {chapter.events.map((event) => (
104	          <Entry key={event.key} event={event} anchor={anchors.get(event.key)} />
105	        ))}
106	      </ol>
107	    </section>
108	  )
109	}
110	
111	// The first entry of each year is where "events this year" links land.
112	const anchors = new Map<string, string>()
113	const seen = new Set<string>()
114	for (const event of story.chapters.flatMap((chapter) => chapter.events)) {
115	  if (!seen.has(event.year)) anchors.set(event.key, `events-${event.year}`)
116	  seen.add(event.year)
117	}
118	
119	export function Timeline() {
120	  const list = useRef<HTMLDivElement>(null)
121	  const setAll = (open: boolean) => list.current?.querySelectorAll('details').forEach((details) => (details.open = open))
122	
123	  if (!story.chapters.length) {
124	    return (
125	      <Section id="events" title="The story, year by year" width="reading">
126	        <p>The data has no dated events that can be shown.</p>
127	      </Section>
128	    )
129	  }
130	
131	  return (
132	    <Section id="events" title="The story, year by year" width="reading">
133	      <div className="space-y-3">
134	        {story.opening.map((paragraph) => (
135	          <p key={paragraph} className="t-lead">
136	            <KeepYears text={paragraph} />
137	          </p>
138	        ))}
139	        <SourceList ids={story.openingSources} showDate={false} />
140	      </div>
141	      <p className="t-small mt-4 text-muted">
142	        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
143	      </p>
144	
145	      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
146	        <nav aria-label="Chapters" className="flex flex-wrap gap-x-4 gap-y-2 pointer-coarse:gap-y-6">
147	          {story.chapters.map((chapter) => (
148	            <a key={chapter.id} href={`#${chapter.id}`} className="hit-area t-small font-medium">
149	              {chapter.title}
150	            </a>
151	          ))}
152	        </nav>
153	        <div className="flex flex-wrap gap-2">
154	          <Button variant="ghost" onClick={() => setAll(true)}>
155	            Open all<span className="sr-only"> entries</span>
156	          </Button>
157	          <Button variant="ghost" onClick={() => setAll(false)}>
158	            Close all<span className="sr-only"> entries</span>
159	          </Button>
160	        </div>
161	      </div>
162	
163	      <div ref={list}>
164	        {story.chapters.map((chapter) => (
165	          <ChapterBlock key={chapter.id} chapter={chapter} anchors={anchors} />
166	        ))}
167	      </div>
168	    </Section>
169	  )
170	}
171	
```

---

### 56. Claude

*2026-12-26 16:43:10 IST · saved record 100 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1084]`

<!-- copy line=100 part=0 field="input-rest" bytes=59 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/lib/useArrivals.ts"
}
```

---

### 57. Tool result

*2026-12-26 16:43:10 IST · saved record 101*

Tool: **Read** · call `[TOOL CALL 1084]`

<!-- copy line=101 part=0.0 field="result" bytes=3722 fenced=1 -->
```text
1	import { useEffect } from 'react'
2	import { opensElsewhere } from './links'
3	
4	/*
5	 * Makes in-page links, direct links and the Back button arrive somewhere useful: folded content is
6	 * opened and focused, a link carrying data-year first selects that year, and going back returns the
7	 * keyboard to the link that was followed. Filing records are opened by the filing list itself.
8	 */
9	export function useArrivals(selectYear: (year: string) => void) {
10	  useEffect(() => {
11	    /** The links followed so far. Each history entry that was left remembers which one. */
12	    const origins: HTMLElement[] = []
13	    let returnedTo: string | null = null
14	
15	    const reveal = (hash: string, scroll = false) => {
16	      const target = hash.length > 1 && !/^#(filing|row)-/.test(hash) ? document.getElementById(hash.slice(1)) : null
17	      if (!target) return
18	      const folded = /^#(finding|event)-/.test(hash)
19	      const details = folded ? (target instanceof HTMLDetailsElement ? target : target.querySelector('details')) : null
20	      if (details) details.open = true
21	      // A link followed within the page is scrolled by the browser; one that opened the page is not.
22	      if (scroll) target.scrollIntoView()
23	      if (details) requestAnimationFrame(() => details.querySelector('summary')?.focus({ preventScroll: true }))
24	    }
25	    /*
26	     * A new tab takes its address from this one. The year is put there just long enough for the
27	     * browser to read it, then taken back, so this page does not change.
28	     */
29	    const lendYear = (year: string) => {
30	      const here = window.location.href
31	      const lent = new URL(here)
32	      lent.searchParams.set('year', year)
33	      window.history.replaceState(window.history.state, '', lent)
34	      window.setTimeout(() => {
35	        if (window.location.href === lent.href) window.history.replaceState(window.history.state, '', here)
36	      })
37	    }
38	    const onClick = (event: MouseEvent) => {
39	      const link = (event.target as Element).closest?.<HTMLElement>('a[href^="#"]')
40	      if (!link) return
41	      const href = link.getAttribute('href')!
42	      const year = link.getAttribute('data-year')
43	      if (opensElsewhere(event)) {
44	        if (year) lendYear(year)
45	        return
46	      }
47	      if (year) selectYear(year)
48	      if (href !== window.location.hash) window.history.replaceState({ from: origins.push(link) - 1 }, '')
49	      reveal(href)
50	    }
51	    const onPop = (event: PopStateEvent) => {
52	      const from: unknown = event.state?.from
53	      const link = typeof from === 'number' ? origins[from] : undefined
54	      if (!link?.isConnected) return
55	      returnedTo = window.location.hash
56	      link.focus({ preventScroll: true })
57	    }
58	    const onHash = () => {
59	      // Going back has already put the reader where they were.
60	      if (returnedTo !== window.location.hash) reveal(window.location.hash)
61	      returnedTo = null
62	    }
63	    // A middle click does not fire "click".
64	    const onAuxClick = (event: MouseEvent) => event.button === 1 && onClick(event)
65	    reveal(window.location.hash, true)
66	    document.addEventListener('click', onClick)
67	    document.addEventListener('auxclick', onAuxClick)
68	    window.addEventListener('popstate', onPop)
69	    window.addEventListener('hashchange', onHash)
70	    return () => {
71	      document.removeEventListener('click', onClick)
72	      document.removeEventListener('auxclick', onAuxClick)
73	      window.removeEventListener('popstate', onPop)
74	      window.removeEventListener('hashchange', onHash)
75	    }
76	  }, [selectYear])
77	}
78	
```

---

### 58. Claude

*2026-12-26 16:43:10 IST · saved record 102 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1085]`

<!-- copy line=102 part=0 field="input-rest" bytes=54 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/lib/format.ts"
}
```

---

### 59. Tool result

*2026-12-26 16:43:10 IST · saved record 103*

Tool: **Read** · call `[TOOL CALL 1085]`

<!-- copy line=103 part=0.0 field="result" bytes=1381 fenced=1 -->
```text
1	const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
2	const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
3	const rupeesExact = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
4	
5	/** Short form for reading: ₹11.25 crore, ₹18.4 lakh. A space that cannot wrap joins number and unit. */
6	export function formatInrShort(rupees: number): string {
7	  const size = Math.abs(rupees)
8	  const sign = rupees < 0 ? '−' : ''
9	  if (size >= 1e7) return `${sign}₹${number.format(size / 1e7)}\u00a0crore`
10	  if (size >= 1e5) return `${sign}₹${number.format(size / 1e5)}\u00a0lakh`
11	  return `${sign}₹${number.format(size)}`
12	}
13	
14	/** Full figure with Indian digit grouping, for tables and evidence. */
15	export function formatInrExact(rupees: number): string {
16	  return rupeesExact.format(rupees).replace('-', '−')
17	}
18	
19	const percentage = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
20	
21	/** 0.091 -> "9.1%", with a true minus sign. */
22	export const formatPercent = (ratio: number) => `${percentage.format(ratio * 100).replace('-', '−')}%`
23	
24	export function formatDate(isoDate: string): string {
25	  return date.format(new Date(`${isoDate}T00:00:00Z`))
26	}
27	
```

---

### 60. Claude

*2026-12-26 16:43:11 IST · saved record 104 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1086]`

`pattern`:

<!-- copy line=104 part=0 field="input:pattern" bytes=102 fenced=1 -->
```text
focus-visible|skip|outline-none|outline: none|prefers-reduced-motion|color-scheme|theme-color|viewport
```

<!-- copy line=104 part=0 field="input-rest" bytes=122 fenced=1 -->
```json
{
 "path": "[PROJECT FOLDER]",
 "glob": "!**/node_modules/**",
 "output_mode": "content",
 "-n": true,
 "head_limit": 60
}
```

---

### 61. Tool result

*2026-12-26 16:43:11 IST · saved record 105*

Tool: **Grep** · call `[TOOL CALL 1086]`

<!-- copy line=105 part=0.0 field="result" bytes=4994 fenced=1 -->
```text
design-system.html:5:    <meta name="viewport" content="width=device-width, initial-scale=1" />
design-system.html:7:    <meta name="theme-color" content="#ffffff" />
docs\CALCULATION_RULES.md:67:The latest trusted year against the nearest earlier trusted year. It states the number of years, the total change, the compound yearly rate and the years it skipped.
docs\DATA_ISSUES.md:44:| C | Show the 2022-23 → 2024-25 comparison that skips the flagged year? | Yes, labelled "over two years" |
docs\UX_ARCHITECTURE.md:145:All sentences come from fixed templates filled by the data layer. A template is skipped if its inputs are missing or flagged.
index.html:5:    <meta name="viewport" content="width=device-width, initial-scale=1" />
index.html:7:    <meta name="theme-color" content="#ffffff" />
scripts\qa\check-accessibility.mjs:17:  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 1024, isMobile: width < 700, reducedMotion: 'reduce' })
scripts\qa\check-accessibility.mjs:98:  report(found.levels.filter((l) => l === 1).length === 1 && found.levels.every((level, i) => !i || level <= found.levels[i - 1] + 1), `one h1 and no skipped heading level (${found.levels.length} headings)`)
scripts\qa\check-accessibility.mjs:197:  report(await page.evaluate(() => !!document.activeElement.closest('main')), 'the skip link moves the keyboard into the page')
scripts\qa\check-figures.mjs:71:const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
scripts\qa\check-journeys.mjs:306:    const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
scripts\qa\check-journeys.mjs:329:await journeys('desktop', { viewport: { width: 1280, height: 800 } })
scripts\qa\check-journeys.mjs:330:await journeys('phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
scripts\qa\check-preview.mjs:18:  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
scripts\qa\check-responsive.mjs:17:  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 1024, isMobile: width < 700, reducedMotion: 'reduce' })
scripts\qa\check-story.mjs:27:  const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: width < 700, reducedMotion: 'reduce' })
scripts\qa\check-story.mjs:70:const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
scripts\qa\check-story.mjs:111:report(await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'), 'first Tab reaches the skip link')
scripts\qa\check-story.mjs:132:const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
scripts\qa\check-story.mjs:189:    const view = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
src\components\story\FiguresTable.tsx:6:/* A dash on screen; words for a screen reader, which may skip punctuation. */
src\components\story\YearPicker.tsx:14:              'transition-colors duration-(--motion-hover) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand',
src\components\ui\Fields.tsx:67:            className="relative flex min-h-9 cursor-pointer items-center rounded-control px-3 text-sm font-medium hover:text-ink has-checked:bg-page has-checked:text-ink has-checked:shadow-card has-focus-visible:outline-2 has-focus-visible:outline-brand pointer-coarse:min-h-11"
src\preview\DesignSystem.tsx:155:              <p className="t-small mt-1">Supporting context that can be skipped.</p>
src\services\financial\metrics.ts:51:  skipped: string[]
src\services\financial\metrics.ts:54:/** The latest year against the nearest earlier year that can be trusted, naming what it skips. */
src\services\financial\metrics.ts:69:    skipped: series.slice(fromIndex + 1, toIndex).map((y) => y.year),
src\services\narrative\story.ts:27:  const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
src\services\narrative\story.ts:29:    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs verification.' : ''}`
src\styles\app.css:40:  :focus-visible {
src\styles\tokens.css:9:  color-scheme: light;
src\styles\tokens.css:146:@media (prefers-reduced-motion: reduce) {
tests\unit\rules.test.ts:53:    expect(latestComparison(series)).toMatchObject({ from: '2019-20', to: '2021-22', years: 2, change: 3, perYear: 1, skipped: ['2020-21'] })
tests\unit\summary.test.ts:22:    expect(summary.comparison).toMatchObject({ from: expected.comparison.from, to: expected.comparison.to, years: 2, skipped: ['2023-24'] })
tsconfig.json:14:    "skipLibCheck": true,
```

---

### 62. Claude

*2026-12-26 16:43:28 IST · saved record 111 · model claude-haiku-5-5*

<!-- noreasoning line=111 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 63. Claude

*2026-12-26 16:43:29 IST · saved record 112 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1087]`

<!-- copy line=112 part=0 field="input-rest" bytes=218 fenced=1 -->
```json
{
 "pattern": "reveal|focus-visible|@media|wrap-|min-\\[|max-\\[|sr-only|prefers-reduced-motion|animation",
 "path": "[PROJECT FOLDER]/src/styles",
 "output_mode": "content",
 "-n": true,
 "-A": 4,
 "head_limit": 120
}
```

---

### 64. Tool result

*2026-12-26 16:43:29 IST · saved record 113*

Tool: **Grep** · call `[TOOL CALL 1087]`

<!-- copy line=113 part=0.0 field="result" bytes=1994 fenced=1 -->
```text
src\styles\app.css:11:  @media (pointer: fine) {
src\styles\app.css-12-    html {
src\styles\app.css-13-      overscroll-behavior: none;
src\styles\app.css-14-    }
src\styles\app.css-15-  }
--
src\styles\app.css:40:  :focus-visible {
src\styles\app.css-41-    outline: var(--focus-outline);
src\styles\app.css-42-    outline-offset: 2px;
src\styles\app.css-43-  }
src\styles\app.css-44-  button,
--
src\styles\app.css:57:@keyframes reveal {
src\styles\app.css-58-  from {
src\styles\app.css-59-    opacity: 0;
src\styles\app.css-60-    translate: 0 -4px;
src\styles\app.css-61-  }
--
src\styles\app.css:65:  /* Content revealed by a <details> fades in. Only opacity and position move; reduced motion makes it instant. */
src\styles\app.css:66:  details[open] > .reveal {
src\styles\app.css:67:    animation: reveal var(--motion-open) var(--ease-out-soft);
src\styles\app.css-68-  }
src\styles\app.css-69-
src\styles\app.css-70-  /* Type system. Heading level is chosen for structure; class is chosen for size. */
src\styles\app.css-71-  .t-display,
--
src\styles\app.css:123:  @media (min-width: 48rem) {
src\styles\app.css-124-    .t-display {
src\styles\app.css-125-      font-size: var(--text-display);
src\styles\app.css-126-    }
src\styles\app.css-127-    .t-headline {
--
src\styles\app.css:162:  @media (pointer: coarse) {
src\styles\app.css-163-    .hit-area {
src\styles\app.css-164-      position: relative;
src\styles\app.css-165-    }
src\styles\app.css-166-    .hit-area::after {
--
src\styles\tokens.css:139:@media (min-width: 48rem) {
src\styles\tokens.css-140-  :root {
src\styles\tokens.css-141-    --gutter: var(--space-6);
src\styles\tokens.css-142-    --section-gap: var(--space-16);
src\styles\tokens.css-143-  }
--
src\styles\tokens.css:146:@media (prefers-reduced-motion: reduce) {
src\styles\tokens.css-147-  :root {
src\styles\tokens.css-148-    --motion-press: 1ms;
src\styles\tokens.css-149-    --motion-hover: 1ms;
src\styles\tokens.css-150-    --motion-open: 1ms;
```

---

### 65. Claude

*2026-12-26 16:43:30 IST · saved record 114 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1088]`

`pattern`:

<!-- copy line=114 part=0 field="input:pattern" bytes=119 fenced=1 -->
```text
Skip to content|KeepYears|tabIndex|onKeyDown|onKeyUp|onPaste|user-scalable|maximum-scale|transition: all|transition-all
```

<!-- copy line=114 part=0 field="input-rest" bytes=94 fenced=1 -->
```json
{
 "path": "[PROJECT FOLDER]/src",
 "output_mode": "content",
 "-n": true,
 "head_limit": 80
}
```

---

### 66. Tool result

*2026-12-26 16:43:30 IST · saved record 115*

Tool: **Grep** · call `[TOOL CALL 1088]`

<!-- copy line=115 part=0.0 field="result" bytes=4404 fenced=1 -->
```text
src\App.tsx:60:        Skip to content
src\components\chart\MarginLine.tsx:3:import { KeepYears } from '../ui/KeepYears'
src\components\chart\MarginLine.tsx:40:        <KeepYears text={summary} />
src\components\chart\MarginLine.tsx:44:          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no margin' : formatPercent(chosen.value)}
src\components\chart\YearBars.tsx:4:import { KeepYears } from '../ui/KeepYears'
src\components\chart\YearBars.tsx:135:          <KeepYears text={summary} />
src\components\chart\YearBars.tsx:141:          <KeepYears text={chosen.year} />: {chosen.value === null ? 'no accounts' : `${chosen.value < 0 ? 'loss of ' : ''}${formatInrShort(Math.abs(chosen.value))}`}
src\components\story\Changes.tsx:3:import { KeepYears } from '../ui/KeepYears'
src\components\story\Changes.tsx:32:      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
src\components\story\Changes.tsx:52:                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
src\components\story\Changes.tsx:58:                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
src\components\story\Checks.tsx:4:import { KeepYears } from '../ui/KeepYears'
src\components\story\Checks.tsx:29:              <KeepYears text={finding.title} />
src\components\story\Checks.tsx:32:              Affects <KeepYears text={finding.affects} />
src\components\story\Checks.tsx:43:                  <KeepYears text={text} />
src\components\story\Closing.tsx:3:import { KeepYears } from '../ui/KeepYears'
src\components\story\Closing.tsx:11:        <KeepYears text={item} />
src\components\story\Closing.tsx:26:              <KeepYears text={fact.text} />
src\components\story\Closing.tsx:36:          <KeepYears text={line} />
src\components\story\FiguresTable.tsx:18:    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Revenue and profit table">
src\components\story\FilingDetail.tsx:4:import { KeepYears } from '../ui/KeepYears'
src\components\story\FilingDetail.tsx:57:                    <KeepYears text={finding.title} />
src\components\story\FilingDetail.tsx:73:                      <KeepYears text={use.label} />
src\components\story\Money.tsx:4:import { KeepYears } from '../ui/KeepYears'
src\components\story\Money.tsx:57:                  <KeepYears text={note.text} />
src\components\story\Money.tsx:69:            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means <KeepYears text={latestLabel} />.
src\components\story\Opening.tsx:10:import { KeepYears } from '../ui/KeepYears'
src\components\story\Opening.tsx:22:          <KeepYears text={text} />
src\components\story\Opening.tsx:77:              <KeepYears text={headline.records} />
src\components\story\Section.tsx:3:import { KeepYears } from '../ui/KeepYears'
src\components\story\Section.tsx:23:        <h2 id={`${id}-title`} tabIndex={-1} className="t-headline scroll-mt-4">
src\components\story\Section.tsx:26:        {intro && <p className="mt-2 max-w-(--width-reading)">{typeof intro === 'string' ? <KeepYears text={intro} /> : intro}</p>}
src\components\story\Timeline.tsx:8:import { KeepYears } from '../ui/KeepYears'
src\components\story\Timeline.tsx:50:              {categories[event.category].word}. <KeepYears text={event.when} />
src\components\story\Timeline.tsx:54:                <KeepYears text={event.title} />
src\components\story\Timeline.tsx:59:              <KeepYears text={event.what} />
src\components\story\Timeline.tsx:69:                <KeepYears text={event.why} />
src\components\story\Timeline.tsx:76:                  <KeepYears text={event.context} />
src\components\story\Timeline.tsx:96:          <KeepYears text={chapter.period} />.
src\components\story\Timeline.tsx:97:        </span> <KeepYears text={chapter.intro} />
src\components\story\Timeline.tsx:136:            <KeepYears text={paragraph} />
src\components\story\YearPanel.tsx:7:import { KeepYears } from '../ui/KeepYears'
src\components\story\YearPanel.tsx:54:        <KeepYears text={year.sentence} />
src\components\ui\KeepYears.tsx:2:export function KeepYears({ text }: { text: string }) {
src\preview\DesignSystem.tsx:52:        Skip to content
```

---

### 67. Claude

*2026-12-26 16:43:54 IST · saved record 121 · model claude-haiku-5-5*

<!-- noreasoning line=121 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 68. Claude

*2026-12-26 16:43:55 IST · saved record 122 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1089]`

`pattern`:

<!-- copy line=122 part=0 field="input:pattern" bytes=167 fenced=1 -->
```text
\.\.\.|[A-Za-z]'[a-z]|\bour\b|\bwe\b|\bOur\b|\bI\b|text-balance|text-pretty|text-wrap|touch-action|tap-highlight|a:hover|a:not|searchParams|toLocale|toFixed|new Date\(
```

<!-- copy line=122 part=0 field="input-rest" bytes=95 fenced=1 -->
```json
{
 "path": "[PROJECT FOLDER]/src",
 "output_mode": "content",
 "-n": true,
 "head_limit": 120
}
```

---

### 69. Tool result

*2026-12-26 16:43:55 IST · saved record 123*

Tool: **Grep** · call `[TOOL CALL 1089]`

<!-- copy line=123 part=0.0 field="result" bytes=12598 fenced=1 -->
```text
src\App.tsx:38:    url.searchParams.set('year', next)
src\components\chart\MarginLine.tsx:13:  const plotted = data.map((point) => ({ ...point, percent: point.value === null ? null : point.value * 100 }))
src\components\chart\MarginLine.tsx:48:      <div className="mt-3 h-48" {...asImage(title)}>
src\components\chart\MarginLine.tsx:49:        <div {...drawing}>
src\components\chart\YearBars.tsx:21:  const largest = Math.ceil(Math.max(0, ...values.map((v) => Math.abs(v ?? 0))) * 2)
src\components\chart\YearBars.tsx:40: * keyboard is the year picker's job.
src\components\chart\YearBars.tsx:90:  const plotted = data.map((point) => ({ ...point, crore: point.value === null ? null : point.value / 1e7 }))
src\components\chart\YearBars.tsx:105:        <Rectangle x={x} y={barTop} width={width} height={size} {...paint} radius={value < 0 ? [0, 0, r, r] : [r, r, 0, 0]} />
src\components\chart\YearBars.tsx:145:      <div className="mt-3 h-56 md:h-64" {...(onSelect && asImage(title))}>
src\components\chart\YearBars.tsx:146:        <div {...(onSelect ? drawing : { className: 'h-full' })}>
src\components\story\Changes.tsx:32:      <div ref={watch} className="relative mt-3 overflow-x-auto" {...(scrolls && { tabIndex: 0, role: 'region', 'aria-labelledby': 'changes-title' })}>
src\components\story\Charts.tsx:23:const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))
src\components\story\Charts.tsx:33:      <YearBars title="Revenue" tone="revenue" data={revenue} summary={summaries.revenue} standalone={false} {...shared} />
src\components\story\Charts.tsx:34:      <YearBars title="Profit or loss" tone="profit" data={profit} summary={summaries.profit} standalone={false} {...shared} />
src\components\story\Charts.tsx:35:      <MarginLine title="Profit margin" data={margin} summary={summaries.margin} {...shared} />
src\components\story\Checks.tsx:21:    ...(finding.confirm ? [['What would settle it', finding.confirm]] : []),
src\components\story\Closing.tsx:33:      <h3 className="t-subtitle mt-8">Our reading</h3>
src\components\story\Filings.tsx:12:const types = [ALL, ...new Set(filingRows.map((row) => row.form))]
src\components\story\Filings.tsx:13:const newestFirst = [...filingRows].sort((a, b) => b.filedOn.localeCompare(a.filedOn) || b.index - a.index)
src\components\story\Filings.tsx:33:      setOpen((current) => new Set([...current, ...matches.map((row) => row.index)]))
src\components\story\Method.tsx:7:  ['Revisions', 'When accounts are revised we use the newer figures and keep the older ones visible.'],
src\components\story\Method.tsx:18:    <Section id="method" title="How we read these filings" width="reading">
src\components\story\Timeline.tsx:142:        Each entry’s first lines are what the filings say. “Why it matters” is our explanation. A year’s results appear at the end of that year; everything else on the date it was filed.
src\components\ui\Button.tsx:16:export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...props }: Props) {
src\components\ui\Button.tsx:28:      {...props}
src\components\ui\Card.tsx:15:export function Card({ variant = 'panel', className, ...props }: HTMLAttributes<HTMLDivElement> & { variant?: keyof typeof variants }) {
src\components\ui\Card.tsx:16:  return <div className={cx('min-w-0 p-4 md:p-6', variants[variant], className)} {...props} />
src\components\ui\Fields.tsx:7:export function TextField({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
src\components\ui\Fields.tsx:20:        {...props}
src\components\ui\Fields.tsx:31:export function Select({ label, options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: readonly string[] }) {
src\components\ui\Fields.tsx:38:      <select id={id} className={cx(control, 'mt-1 border-line-input')} {...props}>
src\data\dataset.ts:1:/* The company's financial summary, computed once from the bundled filings. */
src\data\filings.ts:59:/** The engine's rupee values for a row, shown beside the originals. */
src\data\models.ts:9:/** How sure we are of what a statement says. */
src\lib\cx.ts:1:export const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')
src\lib\format.ts:25:  return date.format(new Date(`${isoDate}T00:00:00Z`))
src\lib\useArrivals.ts:32:      lent.searchParams.set('year', year)
src\services\anomalies\events.ts:23:      const first = [...matches].sort(byDate)[0]!
src\services\anomalies\events.ts:25:      return [{ code: 'loan-order', kind: 'possible', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
src\services\anomalies\events.ts:49:  return { directors: [...directors], issues }
src\services\financial\duplicates.ts:25:    for (const filing of filings) groups.set(key(filing), [...(groups.get(key(filing)) ?? []), filing])
src\services\financial\duplicates.ts:26:    return [...groups.values()].filter((group) => group.length > 1)
src\services\financial\statements.ts:23:  const ordered = [...accounts].sort(byDate)
src\services\financial\summary.ts:57:  const issues = [...validation.issues, ...normalizationIssues, ...duplicateIssues, ...yearIssues, ...checkLoans(distinct), ...board.issues, ...returnIssues]
src\services\financial\years.ts:29:    issues.push(...selection.issues)
src\services\financial\years.ts:30:    return { year, ...selection }
src\services\financial\years.ts:45:      issues.push({ code: 'missing-year', kind: 'gap', severity: 'high', confidence: 'confirmed', message: `There are no accounts for ${year} in the data.`, ...at })
src\services\financial\years.ts:52:      issues.push({ code: 'scale-outlier', kind: 'possible', severity: 'high', confidence: 'medium', message, ...at })
src\services\financial\years.ts:55:    if (revenue !== null && revenue < 0) issues.push({ code: 'negative-revenue', kind: 'possible', severity: 'high', confidence: 'medium', message: `${year} revenue is filed as negative.`, ...at })
src\services\financial\years.ts:56:    if (revenue === 0) issues.push({ code: 'zero-revenue', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `${year} revenue is filed as zero.`, ...at })
src\services\financial\years.ts:61:      issues.push({ code: 'partial-first-year', kind: 'note', severity: 'medium', confidence: 'medium', message: `The company was incorporated during ${year}, so that year is probably shorter than 12 months.`, ...at })
src\services\financial\years.ts:70:      ...base,
src\services\narrative\chapters.ts:13:  const starts = [...new Set([events[0]?.year, firstProfit && nextYear(firstProfit), firstGap].filter((y): y is string => !!y))].sort()
src\services\narrative\chapters.ts:42:    const sources = [...new Set([from, to].flatMap((y) => (y?.source ? [y.source.id] : [])))]
src\services\narrative\charts.ts:21:  const sorted = [...valued].sort((a, b) => a.value - b.value)
src\services\narrative\charts.ts:86:        sources: [year, ...around].flatMap((y) => (y.source ? [y.source.id] : [])),
src\services\narrative\charts.ts:95:      return [{ text: `${year.year} shows the revised accounts. The first version is kept.`, sources: [year.source.id, ...year.history.map((f) => f.id)] }]
src\services\narrative\charts.ts:102:  const units = [...new Set(years.flatMap((y) => (y.asFiled ? [y.asFiled.unit] : [])))]
src\services\narrative\events.ts:33:    events.push({ key: `${rest.kind}-${filing.row}`, date: filing.filedOn, year, when: filed(filing), context: sameYearContext(years, year), sources: [filing.id], ...rest })
src\services\narrative\events.ts:54:        what: `${filing.shares === undefined ? 'Shares' : `${filing.shares.toLocaleString('en-IN')} shares`} were issued.${each}`,
src\services\narrative\events.ts:71:        sources: concern ? [...new Set([filing.id, ...concern.filings])] : [filing.id],
src\services\narrative\events.ts:78:  for (const day of [...new Set(moves.map((f) => f.filedOn))]) {
src\services\narrative\events.ts:178:        sources: [source.id, ...year.history.map((f) => f.id)],
src\services\narrative\events.ts:183:  // Oldest first. Within a year's end: results, then its revision, then the annual return.
src\services\narrative\findings.ts:2: * The engine's issues as findings a person can read. Every issue code has an entry, so a new one
src\services\narrative\findings.ts:35:  'missing-field': { classification: 'missing', main: true, title: 'A record is missing a value', ...recordProblem },
src\services\narrative\findings.ts:36:  'invalid-field': { classification: 'confirmed', main: true, title: 'A record has a value that cannot be used', ...recordProblem },
src\services\narrative\findings.ts:65:    const sources = [...new Set(issue.filings)]
src\services\narrative\findings.ts:96:      finding.sources = [year, ...around].flatMap((y) => (y.source ? [y.source.id] : []))
src\services\narrative\findings.ts:98:      const [repaid, ...registrations] = issue.rows.map((row) => byRow(row)!)
src\services\narrative\findings.ts:134:      sources: [...new Set(accounts.map((f) => f.id))],
src\services\narrative\story.ts:1:/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
src\services\narrative\story.ts:56:  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
src\services\narrative\story.ts:64:  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
src\services\narrative\types.ts:34:  /** Our explanation, never a claim of cause. */
src\services\narrative\words.ts:6:export const percent = (change: number) => `${(Math.abs(change) * 100).toFixed(1)}%`
src\services\narrative\words.ts:7:export const monthYear = (iso: string) => new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))
src\services\narrative\years.ts:16:    highestRevenue: good.length > 1 ? Math.max(...good.map((y) => y.revenue!)) : null,
src\services\narrative\years.ts:17:    highestProfit: good.length > 1 ? Math.max(...good.map((y) => y.profit!)) : null,
src\services\normalization\dates.ts:10:  const check = new Date(`${candidate}T00:00:00Z`)
src\services\normalization\dates.ts:16:/* The data does not state the financial year's months. April to March is assumed (Indian convention). */
src\services\normalization\dates.ts:27:  const first = Math.min(...starts)
src\services\normalization\dates.ts:28:  return Array.from({ length: Math.max(...starts) - first + 1 }, (_, i) => financialYearFrom(first + i))
src\services\normalization\normalize.ts:8:    const { form, revenue, profit, unit, ...rest } = record
src\services\normalization\normalize.ts:13:      issues.push({ code: 'unparsed-date', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${record.id}: the filing date "${record.filed}" could not be read.`, ...at })
src\services\normalization\normalize.ts:15:      issues.push({ code: 'date-format', kind: 'note', severity: 'low', confidence: 'high', message: `${record.id}: date written "${record.filed}", read as day/month/year.`, ...at })
src\services\normalization\normalize.ts:22:        issues.push({ code: 'invalid-field', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${record.id}: ${label} ${value} ${unit} is not a whole number of rupees.`, ...at })
src\services\normalization\normalize.ts:28:      ...rest,
src\services\normalization\normalize.ts:41:  const units = [...new Set(accounts.map((filing) => filing.unit!))]
src\services\validation\validate.ts:70:      else Object.assign(record, { [target]: Array.isArray(value) ? [...value] : value })
src\styles\app.css:9:    -webkit-tap-highlight-color: var(--color-action-soft);
src\styles\app.css:28:    text-wrap: balance;
src\styles\app.css:31:    text-wrap: pretty;
src\styles\app.css:37:  a:hover {
src\styles\app.css:49:    touch-action: manipulation;
src\styles\tokens.css:4: * [observed] copied from FileSure's published stylesheets:
src\styles\tokens.css:6: * [proposed] our compatible extension; not an official FileSure value
src\styles\tokens.css:134:  /* Control heights [observed 32 / 40]; 44 is our touch minimum */
```

---

### 70. Claude

*2026-12-26 16:43:56 IST · saved record 124 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1090]`

<!-- copy line=124 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/styles/app.css",
 "limit": 120
}
```

---

### 71. Claude

*2026-12-26 16:43:56 IST · saved record 125 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1091]`

<!-- copy line=125 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/ui/KeepYears.tsx"
}
```

---

### 72. Tool result

*2026-12-26 16:43:56 IST · saved record 126*

Tool: **Read** · call `[TOOL CALL 1091]`

<!-- copy line=126 part=0.0 field="result" bytes=375 fenced=1 -->
```text
1	/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
2	export function KeepYears({ text }: { text: string }) {
3	  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
4	    index % 2 === 1 ? (
5	      <span key={index} className="whitespace-nowrap">
6	        {part}
7	      </span>
8	    ) : (
9	      part
10	    ),
11	  )
12	}
13	
```

---

### 73. Tool result

*2026-12-26 16:43:56 IST · saved record 127*

Tool: **Read** · call `[TOOL CALL 1090]`

<!-- copy line=127 part=0.0 field="result" bytes=2870 fenced=1 -->
```text
1	@import 'tailwindcss';
2	@import '@fontsource-variable/geist';
3	@import '@fontsource-variable/geist-mono';
4	@import './tokens.css';
5	
6	@layer base {
7	  html {
8	    -webkit-text-size-adjust: 100%;
9	    -webkit-tap-highlight-color: var(--color-action-soft);
10	  }
11	  @media (pointer: fine) {
12	    html {
13	      overscroll-behavior: none;
14	    }
15	  }
16	  body {
17	    background: var(--color-page);
18	    color: var(--color-text-body);
19	    font-family: var(--font-sans);
20	    font-size: var(--text-body);
21	    line-height: 1.5;
22	    -webkit-font-smoothing: antialiased;
23	  }
24	  h1,
25	  h2,
26	  h3 {
27	    color: var(--color-text);
28	    text-wrap: balance;
29	  }
30	  p {
31	    text-wrap: pretty;
32	  }
33	  a {
34	    color: var(--color-action);
35	    text-underline-offset: 3px;
36	  }
37	  a:hover {
38	    color: var(--color-text);
39	  }
40	  :focus-visible {
41	    outline: var(--focus-outline);
42	    outline-offset: 2px;
43	  }
44	  button,
45	  summary,
46	  select,
47	  input,
48	  label {
49	    touch-action: manipulation;
50	  }
51	  button:not(:disabled),
52	  summary {
53	    cursor: pointer;
54	  }
55	}
56	
57	@keyframes reveal {
58	  from {
59	    opacity: 0;
60	    translate: 0 -4px;
61	  }
62	}
63	
64	@layer components {
65	  /* Content revealed by a <details> fades in. Only opacity and position move; reduced motion makes it instant. */
66	  details[open] > .reveal {
67	    animation: reveal var(--motion-open) var(--ease-out-soft);
68	  }
69	
70	  /* Type system. Heading level is chosen for structure; class is chosen for size. */
71	  .t-display,
72	  .t-headline,
73	  .t-title,
74	  .t-subtitle {
75	    color: var(--color-text);
76	    font-weight: 600;
77	  }
78	  .t-display {
79	    font-size: var(--text-headline);
80	    line-height: 1.15;
81	    letter-spacing: var(--tracking-display);
82	  }
83	  .t-headline {
84	    font-size: var(--text-title);
85	    line-height: 1.25;
86	    letter-spacing: var(--tracking-title);
87	  }
88	  .t-title {
89	    font-size: var(--text-subtitle);
90	    line-height: 1.3;
91	    letter-spacing: var(--tracking-title);
92	  }
93	  .t-subtitle {
94	    font-size: var(--text-body);
95	    line-height: 1.5;
96	  }
97	  .t-lead {
98	    font-size: 1.125rem;
99	    line-height: 1.6;
100	    color: var(--color-text-body);
101	    max-width: var(--width-reading);
102	  }
103	  .t-small {
104	    font-size: var(--text-small);
105	    line-height: 1.45;
106	  }
107	  .t-caption {
108	    font-size: var(--text-caption);
109	    line-height: 1.5;
110	    color: var(--color-text-muted);
111	  }
112	  .t-figure {
113	    color: var(--color-text);
114	    font-size: var(--text-display);
115	    font-weight: 600;
116	    line-height: 1.1;
117	    letter-spacing: var(--tracking-display);
118	    font-variant-numeric: tabular-nums;
119	  }
120	  .t-num {
```

---

### 74. Claude

*2026-12-26 16:44:22 IST · saved record 133 · model claude-haiku-5-5*

<!-- noreasoning line=133 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 75. Claude

*2026-12-26 16:44:22 IST · saved record 134 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1092]`

<!-- copy line=134 part=0 field="input-rest" bytes=191 fenced=1 -->
```json
{
 "pattern": "export const filingRows|filingRows =|rowsFor|JSON|import .* from '.*\\.json'",
 "path": "[PROJECT FOLDER]/src/data",
 "output_mode": "content",
 "-n": true,
 "head_limit": 30
}
```

---

### 76. Tool result

*2026-12-26 16:44:22 IST · saved record 135*

Tool: **Grep** · call `[TOOL CALL 1092]`

<!-- copy line=135 part=0.0 field="result" bytes=314 fenced=1 -->
```text
src\data\dataset.ts:2:import raw from '../../data/raw/filings.json'
src\data\filings.ts:5:import raw from '../../data/raw/filings.json'
src\data\filings.ts:44:export const filingRows = toFilingRows(raw.filings)
src\data\filings.ts:49:export const rowsFor = (id: string) => filingRows.filter((row) => row.id === id)
```

---

### 77. Claude

*2026-12-26 16:44:22 IST · saved record 136 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1093]`

<!-- copy line=136 part=0 field="input-rest" bytes=79 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/components/ui/Fields.tsx",
 "limit": 45
}
```

---

### 78. Tool result

*2026-12-26 16:44:22 IST · saved record 137*

Tool: **Read** · call `[TOOL CALL 1093]`

<!-- copy line=137 part=0.0 field="result" bytes=1713 fenced=1 -->
```text
1	import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'
2	import { cx } from '../../lib/cx'
3	
4	const control =
5	  'h-11 w-full rounded-field border bg-page px-3 text-base text-ink transition-colors duration-(--motion-hover) hover:border-muted disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted'
6	
7	export function TextField({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
8	  const id = useId()
9	  const message = error ?? hint
10	  return (
11	    <div>
12	      <label htmlFor={id} className="t-small font-semibold text-ink">
13	        {label}
14	      </label>
15	      <input
16	        id={id}
17	        aria-invalid={error ? true : undefined}
18	        aria-describedby={message ? `${id}-message` : undefined}
19	        className={cx(control, 'mt-1', error ? 'border-error' : 'border-line-input')}
20	        {...props}
21	      />
22	      {message && (
23	        <p id={`${id}-message`} className={cx('t-caption mt-1', error && 'text-error!')}>
24	          {message}
25	        </p>
26	      )}
27	    </div>
28	  )
29	}
30	
31	export function Select({ label, options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: readonly string[] }) {
32	  const id = useId()
33	  return (
34	    <div>
35	      <label htmlFor={id} className="t-small font-semibold text-ink">
36	        {label}
37	      </label>
38	      <select id={id} className={cx(control, 'mt-1 border-line-input')} {...props}>
39	        {options.map((option) => (
40	          <option key={option}>{option}</option>
41	        ))}
42	      </select>
43	    </div>
44	  )
45	}
```

---

### 79. Claude

*2026-12-26 16:44:23 IST · saved record 138 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1094]`

<!-- copy line=138 part=0 field="input-rest" bytes=77 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]/src/App.tsx",
 "offset": 25,
 "limit": 45
}
```

---

### 80. Tool result

*2026-12-26 16:44:23 IST · saved record 139*

Tool: **Read** · call `[TOOL CALL 1094]`

<!-- copy line=139 part=0.0 field="result" bytes=1474 fenced=1 -->
```text
25	      <Filings />
26	      <Method />
27	      <Closing />
28	    </>
29	  )
30	})
31	
32	export function App() {
33	  const [year, setYear] = useState(initialYear)
34	
35	  const selectYear = useCallback((next: string) => {
36	    setYear(next)
37	    const url = new URL(window.location.href)
38	    url.searchParams.set('year', next)
39	    window.history.replaceState(window.history.state, '', url)
40	  }, [])
41	  useArrivals(selectYear)
42	
43	  // Back and Forward change the address, so the figures have to follow it.
44	  useEffect(() => {
45	    const follow = () => setYear(initialYear())
46	    window.addEventListener('popstate', follow)
47	    return () => window.removeEventListener('popstate', follow)
48	  }, [])
49	
50	  // Printing should include what is folded away.
51	  useEffect(() => {
52	    const openAll = () => document.querySelectorAll('details').forEach((details) => (details.open = true))
53	    window.addEventListener('beforeprint', openAll)
54	    return () => window.removeEventListener('beforeprint', openAll)
55	  }, [])
56	
57	  return (
58	    <>
59	      <a href="#main" className="sr-only rounded-control bg-page p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10">
60	        Skip to content
61	      </a>
62	      <Header />
63	      <main id="main">
64	        <Opening />
65	        <Money selected={year} onSelect={selectYear} />
66	        <AfterFigures />
67	      </main>
68	      <Footer />
69	    </>
```

---

### 81. Claude

*2026-12-26 16:44:24 IST · saved record 145 · model claude-haiku-5-5*

<!-- noreasoning line=145 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 82. Claude

*2026-12-26 16:44:24 IST · saved record 146 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1095]`

<!-- copy line=146 part=0 field="input-rest" bytes=103 fenced=1 -->
```json
{
 "pattern": "\"filed\"",
 "path": "[PROJECT FOLDER]/data/raw/filings.json",
 "output_mode": "count"
}
```

---

### 83. Tool result

*2026-12-26 16:44:24 IST · saved record 147*

Tool: **Grep** · call `[TOOL CALL 1095]`

<!-- copy line=147 part=0.0 field="result" bytes=67 fenced=1 -->
```text
data\raw\filings.json:19

Found 19 total occurrences across 1 file.
```

---

### 84. Claude

*2026-12-26 16:44:31 IST · saved record 151 · model claude-haiku-5-5*

<!-- noreasoning line=151 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 85. Claude

*2026-12-26 16:44:31 IST · saved record 152 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1096]`

<!-- copy line=152 part=0 field="input-rest" bytes=115 fenced=1 -->
```json
{
 "pattern": "revenueBlocked",
 "path": "[PROJECT FOLDER]/src",
 "output_mode": "content",
 "-n": true,
 "-C": 3
}
```

---

### 86. Tool result

*2026-12-26 16:44:31 IST · saved record 153*

Tool: **Grep** · call `[TOOL CALL 1096]`

<!-- copy line=153 part=0.0 field="result" bytes=2184 fenced=1 -->
```text
src\components\story\Changes.tsx-49-                </th>
src\components\story\Changes.tsx-50-                {row.revenue === null && row.profit === null ? (
src\components\story\Changes.tsx-51-                  <td colSpan={2} className="py-2 text-muted">
src\components\story\Changes.tsx:52:                    Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
src\components\story\Changes.tsx-53-                  </td>
src\components\story\Changes.tsx-54-                ) : (
src\components\story\Changes.tsx-55-                  <>
src\components\story\Changes.tsx-56-                    <td className="t-num py-2 pr-3 text-ink">{row.revenue ?? (
src\components\story\Changes.tsx-57-                        <span className="text-muted">
src\components\story\Changes.tsx:58:                          Not compared. <KeepYears text={row.revenueBlocked ?? ''} />.
src\components\story\Changes.tsx-59-                        </span>
src\components\story\Changes.tsx-60-                      )}</td>
src\components\story\Changes.tsx-61-                    <td className="t-num py-2 text-ink">{row.profit ?? <span className="text-muted">Not compared.</span>}</td>
--
src\services\narrative\charts.ts-70-    revenue: growth.available
src\services\narrative\charts.ts-71-      ? `${growth.change > 0 ? 'Up' : growth.change < 0 ? 'Down' : 'No change,'} ${percent(growth.change)}${growth.caveats.includes('from-partial-year') ? ', from a shorter first year' : ''}`
src\services\narrative\charts.ts-72-      : null,
src\services\narrative\charts.ts:73:    revenueBlocked: growth.available ? null : blocked[growth.reason],
src\services\narrative\charts.ts-74-    profit: profitChange && profitWords[profitChange],
src\services\narrative\charts.ts-75-  }
src\services\narrative\charts.ts-76-}
--
src\services\narrative\types.ts-84-  filing: string | null
src\services\narrative\types.ts-85-  previousFiling: string | null
src\services\narrative\types.ts-86-  revenue: string | null
src\services\narrative\types.ts:87:  revenueBlocked: string | null
src\services\narrative\types.ts-88-  profit: string | null
src\services\narrative\types.ts-89-}
src\services\narrative\types.ts-90-
```

---

### 87. Claude

*2026-12-26 16:45:08 IST · saved record 157 · model claude-haiku-5-5*

<!-- noreasoning line=157 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 88. Claude

*2026-12-26 16:45:09 IST · saved record 158 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1097]`

<!-- copy line=158 part=0 field="input-rest" bytes=161 fenced=1 -->
```json
{
 "pattern": "\"tailwindcss\"|\"@tailwindcss/vite\"|\"react\":|\"recharts\"",
 "path": "[PROJECT FOLDER]/package.json",
 "output_mode": "content",
 "-n": true
}
```

---

### 89. Tool result

*2026-12-26 16:45:09 IST · saved record 159*

Tool: **Grep** · call `[TOOL CALL 1097]`

<!-- copy line=159 part=0.0 field="result" bytes=125 fenced=1 -->
```text
18:    "react": "^19.3.1",
20:    "recharts": "^3.11.3"
25:    "@tailwindcss/vite": "^4.3.5",
35:    "tailwindcss": "^4.3.5",
```

---

### 90. Claude

*2026-12-26 16:45:34 IST · saved record 163 · model claude-haiku-5-5*

<!-- noreasoning line=163 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 91. Claude

*2026-12-26 16:45:39 IST · saved record 164 · model claude-haiku-5-5*

Tool call: **SubagentHandback** · call `[TOOL CALL 1098]`

`message`:

<!-- copy line=164 part=0 field="input:message" bytes=3689 fenced=1 -->
```text
## Web Interface Guidelines review (read-only, uncommitted diff under src/)

Checked the 19 files plus the diff. Nothing was edited, no git state changed, no server or build started.

## src/components/story/Changes.tsx
src/components/story/Changes.tsx:18-19 (introduced) - `const observer = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth))` / `observer.observe(box)`. Only the scroll box is observed. A change that widens the table without resizing the box (for example a browser font-size change) never re-runs the check, so `tabIndex`/`role="region"` (line 32) can stay stale and the overflowing table stays out of keyboard reach. Guideline: "Flex/grid over JS measurement for layout". Observe the table as well.

## src/components/ui/Amount.tsx
src/components/ui/Amount.tsx:5 (introduced) - `formatInrShort(rupees).replace('\u00a0', ' ')` strips the non-breaking space that `formatInrShort` adds (src/lib/format.ts:9-10). Guideline: non-breaking space between number and unit. This is deliberate (docstring, line 3: amounts may wrap below 14rem), so it is noted for awareness, not as a bug.

## src/components/story/Filings.tsx
src/components/story/Filings.tsx:18 (pre-existing) - `const [type, setType] = useState(ALL)`. The type filter is not in the URL. Guideline: "URL reflects state, filters". The year selection is synced to the URL (src/App.tsx:38), so this one is out of step.
src/components/story/Filings.tsx:84 (pre-existing) - `<p role="alert" ...>` is assertive. Guideline: validation messages use `aria-live="polite"`.

## src/components/chart/YearBars.tsx
src/components/chart/YearBars.tsx:61 (pre-existing) - `onClick={() => onSelect(year)}` on an SVG `<rect>` has no keyboard handler. The keyboard path is YearPicker (src/components/story/Money.tsx:67), and the new `drawing` wrapper (line 130, introduced) now hides these from assistive tech. Mitigated, but the rule is literally unmet.

## src/components/story/Closing.tsx
src/components/story/Closing.tsx:33 (pre-existing) - `<h3 className="t-subtitle mt-8">Our reading</h3>`. Guideline: avoid first person.

## src/components/story/Timeline.tsx
src/components/story/Timeline.tsx:142 (pre-existing) - "“Why it matters” is our explanation." First person.
src/components/story/Timeline.tsx:155 (pre-existing) - `Open all<span className="sr-only"> entries</span>`. Button label is sentence case; the Title Case rule wants "Open All".
src/components/story/Timeline.tsx:158 (pre-existing) - `Close all<span className="sr-only"> entries</span>`. Same, "Close All".

## src/components/story/Money.tsx
src/components/story/Money.tsx:46 (pre-existing) - `title="Revenue and profit"`. Headings are sentence case across the page (also src/components/story/Filings.tsx:70 "All filings"). Guideline: Title Case for headings and buttons.

## Passed, no findings
MarginLine.tsx, Header.tsx, Opening.tsx, RecordMap.tsx, Section.tsx, YearPanel.tsx, YearPicker.tsx, Badge.tsx, RawFields.tsx, SourceRef.tsx, lib/links.ts, lib/useArrivals.ts.

Checked globally and passing: `:focus-visible` (src/styles/app.css:40), `a:hover` (app.css:37), reduced-motion tokens (tokens.css:146), skip link (src/App.tsx:59), Intl formatting (src/lib/format.ts), no `transition: all`, no `outline-none`, no straight `...` in UI text. Only 19 filing rows exist (data/raw/filings.json), so no virtualisation finding.

CLAUDE.md asks for FRONTEND_DESIGN_STANDARDS.md to be read for frontend work. I read only its opening; this review is its Stage 6 step, and the build-planning sections do not apply to a read-only review.

Total: 10 findings. 2 introduced by the uncommitted change (Changes.tsx:18, Amount.tsx:5); 8 pre-existing.
```

<!-- copy line=164 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 92. Tool result

*2026-12-26 16:45:39 IST · saved record 165*

Tool: **SubagentHandback** · call `[TOOL CALL 1098]`

<!-- copy line=165 part=0.0 field="result" bytes=61 fenced=1 -->
```text
{"success":true,"message":"Report delivered to your caller."}
```
