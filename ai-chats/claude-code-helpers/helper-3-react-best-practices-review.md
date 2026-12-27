# Claude Code helper: React best-practices review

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

<!-- copy line=2 part=0 field="text" bytes=2034 fenced=1 -->
```text
You are reviewing React 19 / TypeScript code against the Vercel React best-practices guide. This is READ-ONLY: do not edit, create or delete any file, do not run git commands that change state, do not start any server or build, and do not use ports 4173, 4175, 4176 or 5173 (they are in use).

Steps:
1. Read [PRIVATE LOCAL PATH REDACTED]\.claude\skills\vercel-react-best-practices\SKILL.md for the rule list. Read individual rule files or the full REFERENCE.md in that folder only for rules that matter to the code you review. Rules are grouped: async-, bundle-, server-, client-, rerender-, rendering-, js-, advanced-.
2. The project is at [PROJECT FOLDER] (Vite + React 19, no Next.js, no server rendering). Ignore server-only rules. Review the uncommitted changes: run git -C "[PROJECT FOLDER]" diff -- src and read the new files src/components/ui/Amount.tsx and src/lib/links.ts in full.
3. Also check these specific concerns and say whether each is a real defect or not:
   a. src/lib/useArrivals.ts: the lendYear function uses history.replaceState and a setTimeout to restore the old URL only if location.href is still the lent one. Can it leave the address bar wrong, or restore it over a newer navigation? Are the listeners added and removed correctly, with no leak?
   b. src/components/story/Changes.tsx: a useCallback ref that creates a ResizeObserver and returns a cleanup. Is the cleanup correct? Does setScrolls cause a render loop?
   c. src/components/chart/YearBars.tsx: the exported `drawing` object is spread onto a div. Is anything recreated on each render in a way that matters?
   d. src/components/story/Filings.tsx: the useEffect with [] dependencies calls show(), which calls setType, setUnknown, setOpen and setTarget. Are there stale-closure problems?
4. Report only verified findings with file:line and the rule name if one applies. Say which are introduced by the uncommitted change and which are pre-existing. Do not pad the report. If nothing is wrong, say so.
5. Keep the whole report under 700 words.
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

*2026-12-26 16:42:07 IST · saved record 18 · model claude-haiku-5-5*

<!-- noreasoning line=18 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 5. Claude

*2026-12-26 16:42:07 IST · saved record 19 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1044]`

<!-- copy line=19 part=0 field="input-rest" bytes=105 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\.claude\\skills\\vercel-react-best-practices\\SKILL.md"
}
```

---

### 6. Tool result

*2026-12-26 16:42:07 IST · saved record 20*

Tool: **Read** · call `[TOOL CALL 1044]`

<!-- copy line=20 part=0.0 field="result" bytes=7746 fenced=1 -->
````text
1	---
2	name: vercel-react-best-practices
3	description: React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns. Triggers on tasks involving React components, Next.js pages, data fetching, bundle optimization, or performance improvements.
4	license: MIT
5	metadata:
6	  author: vercel
7	  version: "1.0.0"
8	---
9	
10	# Vercel React Best Practices
11	
12	Comprehensive performance optimization guide for React and Next.js applications, maintained by Vercel. Contains 70 rules across 8 categories, prioritized by impact to guide automated refactoring and code generation.
13	
14	## When to Apply
15	
16	Reference these guidelines when:
17	- Writing new React components or Next.js pages
18	- Implementing data fetching (client or server-side)
19	- Reviewing code for performance issues
20	- Refactoring existing React/Next.js code
21	- Optimizing bundle size or load times
22	
23	## Rule Categories by Priority
24	
25	| Priority | Category | Impact | Prefix |
26	|----------|----------|--------|--------|
27	| 1 | Eliminating Waterfalls | CRITICAL | `async-` |
28	| 2 | Bundle Size Optimization | CRITICAL | `bundle-` |
29	| 3 | Server-Side Performance | HIGH | `server-` |
30	| 4 | Client-Side Data Fetching | MEDIUM-HIGH | `client-` |
31	| 5 | Re-render Optimization | MEDIUM | `rerender-` |
32	| 6 | Rendering Performance | MEDIUM | `rendering-` |
33	| 7 | JavaScript Performance | LOW-MEDIUM | `js-` |
34	| 8 | Advanced Patterns | LOW | `advanced-` |
35	
36	## Quick Reference
37	
38	### 1. Eliminating Waterfalls (CRITICAL)
39	
40	- `async-cheap-condition-before-await` - Check cheap sync conditions before awaiting flags or remote values
41	- `async-defer-await` - Move await into branches where actually used
42	- `async-parallel` - Use Promise.all() for independent operations
43	- `async-dependencies` - Use better-all for partial dependencies
44	- `async-api-routes` - Start promises early, await late in API routes
45	- `async-suspense-boundaries` - Use Suspense to stream content
46	
47	### 2. Bundle Size Optimization (CRITICAL)
48	
49	- `bundle-barrel-imports` - Import directly, avoid barrel files
50	- `bundle-analyzable-paths` - Prefer statically analyzable import and file-system paths to avoid broad bundles and traces
51	- `bundle-dynamic-imports` - Use next/dynamic for heavy components
52	- `bundle-defer-third-party` - Load analytics/logging after hydration
53	- `bundle-conditional` - Load modules only when feature is activated
54	- `bundle-preload` - Preload on hover/focus for perceived speed
55	
56	### 3. Server-Side Performance (HIGH)
57	
58	- `server-auth-actions` - Authenticate server actions like API routes
59	- `server-cache-react` - Use React.cache() for per-request deduplication
60	- `server-cache-lru` - Use LRU cache for cross-request caching
61	- `server-dedup-props` - Avoid duplicate serialization in RSC props
62	- `server-hoist-static-io` - Hoist static I/O (fonts, logos) to module level
63	- `server-no-shared-module-state` - Avoid module-level mutable request state in RSC/SSR
64	- `server-serialization` - Minimize data passed to client components
65	- `server-parallel-fetching` - Restructure components to parallelize fetches
66	- `server-parallel-nested-fetching` - Chain nested fetches per item in Promise.all
67	- `server-after-nonblocking` - Use after() for non-blocking operations
68	
69	### 4. Client-Side Data Fetching (MEDIUM-HIGH)
70	
71	- `client-swr-dedup` - Use SWR for automatic request deduplication
72	- `client-event-listeners` - Deduplicate global event listeners
73	- `client-passive-event-listeners` - Use passive listeners for scroll
74	- `client-localstorage-schema` - Version and minimize localStorage data
75	
76	### 5. Re-render Optimization (MEDIUM)
77	
78	- `rerender-defer-reads` - Don't subscribe to state only used in callbacks
79	- `rerender-memo` - Extract expensive work into memoized components
80	- `rerender-memo-with-default-value` - Hoist default non-primitive props
81	- `rerender-dependencies` - Use primitive dependencies in effects
82	- `rerender-derived-state` - Subscribe to derived booleans, not raw values
83	- `rerender-derived-state-no-effect` - Derive state during render, not effects
84	- `rerender-functional-setstate` - Use functional setState for stable callbacks
85	- `rerender-lazy-state-init` - Pass function to useState for expensive values
86	- `rerender-simple-expression-in-memo` - Avoid memo for simple primitives
87	- `rerender-split-combined-hooks` - Split hooks with independent dependencies
88	- `rerender-move-effect-to-event` - Put interaction logic in event handlers
89	- `rerender-transitions` - Use startTransition for non-urgent updates
90	- `rerender-use-deferred-value` - Defer expensive renders to keep input responsive
91	- `rerender-use-ref-transient-values` - Use refs for transient frequent values
92	- `rerender-no-inline-components` - Don't define components inside components
93	
94	### 6. Rendering Performance (MEDIUM)
95	
96	- `rendering-animate-svg-wrapper` - Animate div wrapper, not SVG element
97	- `rendering-content-visibility` - Use content-visibility for long lists
98	- `rendering-hoist-jsx` - Extract static JSX outside components
99	- `rendering-svg-precision` - Reduce SVG coordinate precision
100	- `rendering-hydration-no-flicker` - Use inline script for client-only data
101	- `rendering-hydration-suppress-warning` - Suppress expected mismatches
102	- `rendering-activity` - Use Activity component for show/hide
103	- `rendering-conditional-render` - Use ternary, not && for conditionals
104	- `rendering-usetransition-loading` - Prefer useTransition for loading state
105	- `rendering-resource-hints` - Use React DOM resource hints for preloading
106	- `rendering-script-defer-async` - Use defer or async on script tags
107	
108	### 7. JavaScript Performance (LOW-MEDIUM)
109	
110	- `js-batch-dom-css` - Group CSS changes via classes or cssText
111	- `js-index-maps` - Build Map for repeated lookups
112	- `js-cache-property-access` - Cache object properties in loops
113	- `js-cache-function-results` - Cache function results in module-level Map
114	- `js-cache-storage` - Cache localStorage/sessionStorage reads
115	- `js-combine-iterations` - Combine multiple filter/map into one loop
116	- `js-length-check-first` - Check array length before expensive comparison
117	- `js-early-exit` - Return early from functions
118	- `js-hoist-regexp` - Hoist RegExp creation outside loops
119	- `js-min-max-loop` - Use loop for min/max instead of sort
120	- `js-set-map-lookups` - Use Set/Map for O(1) lookups
121	- `js-tosorted-immutable` - Use toSorted() for immutability
122	- `js-flatmap-filter` - Use flatMap to map and filter in one pass
123	- `js-request-idle-callback` - Defer non-critical work to browser idle time
124	
125	### 8. Advanced Patterns (LOW)
126	
127	- `advanced-effect-event-deps` - Don't put `useEffectEvent` results in effect deps
128	- `advanced-event-handler-refs` - Store event handlers in refs
129	- `advanced-init-once` - Initialize app once per app load
130	- `advanced-use-latest` - useLatest for stable callback refs
131	
132	## How to Use
133	
134	Read individual rule files for detailed explanations and code examples:
135	
136	```
137	rules/async-parallel.md
138	rules/bundle-barrel-imports.md
139	```
140	
141	Each rule file contains:
142	- Brief explanation of why it matters
143	- Incorrect code example with explanation
144	- Correct code example with explanation
145	- Additional context and references
146	
147	## Full Compiled Document
148	
149	For the complete guide with all rules expanded: `REFERENCE.md`
150	
````

---

### 7. Claude

*2026-12-26 16:42:07 IST · saved record 21 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 1045]`

<!-- copy line=21 part=0 field="input-rest" bytes=116 fenced=1 -->
```json
{
 "command": "git -C \"[PROJECT FOLDER]\" diff -- src",
 "description": "Show uncommitted diff for src directory"
}
```

---

### 8. Claude

*2026-12-26 16:42:08 IST · saved record 22 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1046]`

<!-- copy line=22 part=0 field="input-rest" bytes=69 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\components\\ui\\Amount.tsx"
}
```

---

### 9. Claude

*2026-12-26 16:42:08 IST · saved record 23 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1047]`

<!-- copy line=23 part=0 field="input-rest" bytes=56 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\lib\\links.ts"
}
```

---

### 10. Tool result

*2026-12-26 16:42:08 IST · saved record 24*

Tool: **Bash** · call `[TOOL CALL 1045]`

<!-- copy line=24 part=0.0 field="result" bytes=2178 fenced=1 -->
```text
<persisted-output>
Output too large (45.8KB). Full output saved to: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\bl86p3vkl.txt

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

**Full output**, from the separately saved file [bl86p3vkl.txt](../assets/tool-outputs/bl86p3vkl.txt):

<!-- copy line=24 part=0.0 field="saved-output:bl86p3vkl.txt" bytes=46943 fenced=1 -->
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

### 11. Tool result

*2026-12-26 16:42:08 IST · saved record 25*

Tool: **Read** · call `[TOOL CALL 1047]`

<!-- copy line=25 part=0.0 field="result" bytes=342 fenced=1 -->
```text
1	/** Ctrl, Shift, Cmd, Alt and middle clicks act on a link somewhere else, so this page should stay as it is. */
2	export const opensElsewhere = (event: { button: number; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; altKey: boolean }) =>
3	  event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
4	
```

---

### 12. Tool result

*2026-12-26 16:42:08 IST · saved record 26*

Tool: **Read** · call `[TOOL CALL 1046]`

<!-- copy line=26 part=0.0 field="result" bytes=383 fenced=1 -->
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

### 13. Claude

*2026-12-26 16:42:10 IST · saved record 37 · model claude-haiku-5-5*

<!-- noreasoning line=37 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 14. Claude

*2026-12-26 16:42:11 IST · saved record 38 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1048]`

`file_path`:

<!-- copy line=38 part=0 field="input:file_path" bytes=112 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\bl86p3vkl.txt
```

<!-- copy line=38 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 15. Tool result

*2026-12-26 16:42:11 IST · saved record 39*

Tool: **Read** · call `[TOOL CALL 1048]`

<!-- copy line=39 part=0.0 field="result" bytes=50223 fenced=1 -->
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

### 16. Claude

*2026-12-26 16:42:11 IST · saved record 40 · model claude-haiku-5-5*

Tool call: **Bash** · call `[TOOL CALL 1049]`

<!-- copy line=40 part=0 field="input-rest" bytes=106 fenced=1 -->
```json
{
 "command": "git -C \"[PROJECT FOLDER]\" diff --stat -- src",
 "description": "Show diff stat for src"
}
```

---

### 17. Tool result

*2026-12-26 16:42:12 IST · saved record 41*

Tool: **Bash** · call `[TOOL CALL 1049]`

<!-- copy line=41 part=0.0 field="result" bytes=937 fenced=1 -->
```text
 src/components/chart/MarginLine.tsx |  84 +++++++++++++-----------
 src/components/chart/YearBars.tsx   | 127 ++++++++++++++++++++----------------
 src/components/story/Changes.tsx    |  76 +++++++++++++--------
 src/components/story/Closing.tsx    |   9 ++-
 src/components/story/Filings.tsx    |  16 +++--
 src/components/story/Header.tsx     |   4 +-
 src/components/story/Money.tsx      |   4 +-
 src/components/story/Opening.tsx    |  25 +++++--
 src/components/story/RecordMap.tsx  |   2 +-
 src/components/story/Section.tsx    |   3 +-
 src/components/story/Timeline.tsx   |  31 ++++++---
 src/components/story/YearPanel.tsx  |  16 +++--
 src/components/story/YearPicker.tsx |   4 +-
 src/components/ui/Badge.tsx         |   2 +-
 src/components/ui/RawFields.tsx     |   4 +-
 src/components/ui/SourceRef.tsx     |  11 ++--
 src/lib/useArrivals.ts              |  22 +++++++
 17 files changed, 276 insertions(+), 164 deletions(-)
```

---

### 18. Claude

*2026-12-26 16:42:14 IST · saved record 47 · model claude-haiku-5-5*

<!-- noreasoning line=47 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 19. Claude

*2026-12-26 16:42:15 IST · saved record 48 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1050]`

<!-- copy line=48 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\lib\\useArrivals.ts"
}
```

---

### 20. Tool result

*2026-12-26 16:42:15 IST · saved record 49*

Tool: **Read** · call `[TOOL CALL 1050]`

<!-- copy line=49 part=0.0 field="result" bytes=3722 fenced=1 -->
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

### 21. Claude

*2026-12-26 16:42:15 IST · saved record 50 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1051]`

<!-- copy line=50 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\components\\story\\Filings.tsx"
}
```

---

### 22. Tool result

*2026-12-26 16:42:15 IST · saved record 51*

Tool: **Read** · call `[TOOL CALL 1051]`

<!-- copy line=51 part=0.0 field="result" bytes=6883 fenced=1 -->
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

### 23. Claude

*2026-12-26 16:42:15 IST · saved record 52 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1052]`

<!-- copy line=52 part=0 field="input-rest" bytes=74 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\components\\chart\\YearBars.tsx"
}
```

---

### 24. Tool result

*2026-12-26 16:42:15 IST · saved record 53*

Tool: **Read** · call `[TOOL CALL 1052]`

<!-- copy line=53 part=0.0 field="result" bytes=12602 fenced=1 -->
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

### 25. Claude

*2026-12-26 16:42:15 IST · saved record 54 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1053]`

<!-- copy line=54 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\components\\story\\Changes.tsx"
}
```

---

### 26. Tool result

*2026-12-26 16:42:15 IST · saved record 55*

Tool: **Read** · call `[TOOL CALL 1053]`

<!-- copy line=55 part=0.0 field="result" bytes=3644 fenced=1 -->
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

### 27. Claude

*2026-12-26 16:43:16 IST · saved record 61 · model claude-haiku-5-5*

<!-- noreasoning line=61 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 28. Claude

*2026-12-26 16:43:17 IST · saved record 62 · model claude-haiku-5-5*

Tool call: **Grep** · call `[TOOL CALL 1054]`

<!-- copy line=62 part=0 field="input-rest" bytes=161 fenced=1 -->
```json
{
 "pattern": "useArrivals|selectYear|searchParams|location\\.search|URLSearchParams",
 "path": "[PROJECT FOLDER]\\src",
 "output_mode": "content",
 "-n": true
}
```

---

### 29. Tool result

*2026-12-26 16:43:17 IST · saved record 63*

Tool: **Grep** · call `[TOOL CALL 1054]`

<!-- copy line=63 part=0.0 field="result" bytes=650 fenced=1 -->
```text
src\App.tsx:12:import { useArrivals } from './lib/useArrivals'
src\App.tsx:15:  const requested = new URLSearchParams(window.location.search).get('year')
src\App.tsx:35:  const selectYear = useCallback((next: string) => {
src\App.tsx:38:    url.searchParams.set('year', next)
src\App.tsx:41:  useArrivals(selectYear)
src\App.tsx:65:        <Money selected={year} onSelect={selectYear} />
src\lib\useArrivals.ts:9:export function useArrivals(selectYear: (year: string) => void) {
src\lib\useArrivals.ts:32:      lent.searchParams.set('year', year)
src\lib\useArrivals.ts:47:      if (year) selectYear(year)
src\lib\useArrivals.ts:76:  }, [selectYear])
```

---

### 30. Claude

*2026-12-26 16:43:17 IST · saved record 64 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1055]`

<!-- copy line=64 part=0 field="input-rest" bytes=129 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\.claude\\skills\\vercel-react-best-practices\\rules\\client-event-listeners.md"
}
```

---

### 31. Tool result

*2026-12-26 16:43:17 IST · saved record 65*

Tool: **Read** · call `[TOOL CALL 1055]`

<!-- copy line=65 part=0.0 field="result" bytes=2185 fenced=1 -->
````text
1	---
2	title: Deduplicate Global Event Listeners
3	impact: LOW
4	impactDescription: single listener for N components
5	tags: client, swr, event-listeners, subscription
6	---
7	
8	## Deduplicate Global Event Listeners
9	
10	Use `useSWRSubscription()` to share global event listeners across component instances.
11	
12	**Incorrect (N instances = N listeners):**
13	
14	```tsx
15	function useKeyboardShortcut(key: string, callback: () => void) {
16	  useEffect(() => {
17	    const handler = (e: KeyboardEvent) => {
18	      if (e.metaKey && e.key === key) {
19	        callback()
20	      }
21	    }
22	    window.addEventListener('keydown', handler)
23	    return () => window.removeEventListener('keydown', handler)
24	  }, [key, callback])
25	}
26	```
27	
28	When using the `useKeyboardShortcut` hook multiple times, each instance will register a new listener.
29	
30	**Correct (N instances = 1 listener):**
31	
32	```tsx
33	import useSWRSubscription from 'swr/subscription'
34	
35	// Module-level Map to track callbacks per key
36	const keyCallbacks = new Map<string, Set<() => void>>()
37	
38	function useKeyboardShortcut(key: string, callback: () => void) {
39	  // Register this callback in the Map
40	  useEffect(() => {
41	    if (!keyCallbacks.has(key)) {
42	      keyCallbacks.set(key, new Set())
43	    }
44	    keyCallbacks.get(key)!.add(callback)
45	
46	    return () => {
47	      const set = keyCallbacks.get(key)
48	      if (set) {
49	        set.delete(callback)
50	        if (set.size === 0) {
51	          keyCallbacks.delete(key)
52	        }
53	      }
54	    }
55	  }, [key, callback])
56	
57	  useSWRSubscription('global-keydown', () => {
58	    const handler = (e: KeyboardEvent) => {
59	      if (e.metaKey && keyCallbacks.has(e.key)) {
60	        keyCallbacks.get(e.key)!.forEach(cb => cb())
61	      }
62	    }
63	    window.addEventListener('keydown', handler)
64	    return () => window.removeEventListener('keydown', handler)
65	  })
66	}
67	
68	function Profile() {
69	  // Multiple shortcuts will share the same listener
70	  useKeyboardShortcut('p', () => { /* ... */ }) 
71	  useKeyboardShortcut('k', () => { /* ... */ })
72	  // ...
73	}
74	```
75	
````

---

### 32. Claude

*2026-12-26 16:43:17 IST · saved record 66 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1056]`

<!-- copy line=66 part=0 field="input-rest" bytes=126 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\.claude\\skills\\vercel-react-best-practices\\rules\\advanced-use-latest.md"
}
```

---

### 33. Tool result

*2026-12-26 16:43:17 IST · saved record 67*

Tool: **Read** · call `[TOOL CALL 1056]`

<!-- copy line=67 part=0.0 field="result" bytes=1183 fenced=1 -->
````text
1	---
2	title: useEffectEvent for Stable Callback Refs
3	impact: LOW
4	impactDescription: prevents effect re-runs
5	tags: advanced, hooks, useEffectEvent, refs, optimization
6	---
7	
8	## useEffectEvent for Stable Callback Refs
9	
10	Access latest values in callbacks without adding them to dependency arrays. Prevents effect re-runs while avoiding stale closures.
11	
12	**Incorrect (effect re-runs on every callback change):**
13	
14	```tsx
15	function SearchInput({ onSearch }: { onSearch: (q: string) => void }) {
16	  const [query, setQuery] = useState('')
17	
18	  useEffect(() => {
19	    const timeout = setTimeout(() => onSearch(query), 300)
20	    return () => clearTimeout(timeout)
21	  }, [query, onSearch])
22	}
23	```
24	
25	**Correct (using React's useEffectEvent):**
26	
27	```tsx
28	import { useEffectEvent } from 'react';
29	
30	function SearchInput({ onSearch }: { onSearch: (q: string) => void }) {
31	  const [query, setQuery] = useState('')
32	  const onSearchEvent = useEffectEvent(onSearch)
33	
34	  useEffect(() => {
35	    const timeout = setTimeout(() => onSearchEvent(query), 300)
36	    return () => clearTimeout(timeout)
37	  }, [query])
38	}
39	```
40	
````

---

### 34. Claude

*2026-12-26 16:43:17 IST · saved record 68 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1057]`

<!-- copy line=68 part=0 field="input-rest" bytes=136 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\.claude\\skills\\vercel-react-best-practices\\rules\\rerender-no-inline-components.md"
}
```

---

### 35. Tool result

*2026-12-26 16:43:17 IST · saved record 69*

Tool: **Read** · call `[TOOL CALL 1057]`

<!-- copy line=69 part=0.0 field="result" bytes=2375 fenced=1 -->
````text
1	---
2	title: Don't Define Components Inside Components
3	impact: HIGH
4	impactDescription: prevents remount on every render
5	tags: rerender, components, remount, performance
6	---
7	
8	## Don't Define Components Inside Components
9	
10	**Impact: HIGH (prevents remount on every render)**
11	
12	Defining a component inside another component creates a new component type on every render. React sees a different component each time and fully remounts it, destroying all state and DOM.
13	
14	A common reason developers do this is to access parent variables without passing props. Always pass props instead.
15	
16	**Incorrect (remounts on every render):**
17	
18	```tsx
19	function UserProfile({ user, theme }) {
20	  // Defined inside to access `theme` - BAD
21	  const Avatar = () => (
22	    <img
23	      src={user.avatarUrl}
24	      className={theme === 'dark' ? 'avatar-dark' : 'avatar-light'}
25	    />
26	  )
27	
28	  // Defined inside to access `user` - BAD
29	  const Stats = () => (
30	    <div>
31	      <span>{user.followers} followers</span>
32	      <span>{user.posts} posts</span>
33	    </div>
34	  )
35	
36	  return (
37	    <div>
38	      <Avatar />
39	      <Stats />
40	    </div>
41	  )
42	}
43	```
44	
45	Every time `UserProfile` renders, `Avatar` and `Stats` are new component types. React unmounts the old instances and mounts new ones, losing any internal state, running effects again, and recreating DOM nodes.
46	
47	**Correct (pass props instead):**
48	
49	```tsx
50	function Avatar({ src, theme }: { src: string; theme: string }) {
51	  return (
52	    <img
53	      src={src}
54	      className={theme === 'dark' ? 'avatar-dark' : 'avatar-light'}
55	    />
56	  )
57	}
58	
59	function Stats({ followers, posts }: { followers: number; posts: number }) {
60	  return (
61	    <div>
62	      <span>{followers} followers</span>
63	      <span>{posts} posts</span>
64	    </div>
65	  )
66	}
67	
68	function UserProfile({ user, theme }) {
69	  return (
70	    <div>
71	      <Avatar src={user.avatarUrl} theme={theme} />
72	      <Stats followers={user.followers} posts={user.posts} />
73	    </div>
74	  )
75	}
76	```
77	
78	**Symptoms of this bug:**
79	- Input fields lose focus on every keystroke
80	- Animations restart unexpectedly
81	- `useEffect` cleanup/setup runs on every parent render
82	- Scroll position resets inside the component
83	
````

---

### 36. Claude

*2026-12-26 16:43:19 IST · saved record 75 · model claude-haiku-5-5*

<!-- noreasoning line=75 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 37. Claude

*2026-12-26 16:43:19 IST · saved record 76 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1058]`

<!-- copy line=76 part=0 field="input-rest" bytes=50 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\App.tsx"
}
```

---

### 38. Tool result

*2026-12-26 16:43:19 IST · saved record 77*

Tool: **Read** · call `[TOOL CALL 1058]`

<!-- copy line=77 part=0.0 field="result" bytes=2603 fenced=1 -->
```text
1	import { memo, useCallback, useEffect, useState } from 'react'
2	import { Checks } from './components/story/Checks'
3	import { Closing } from './components/story/Closing'
4	import { Filings } from './components/story/Filings'
5	import { Footer } from './components/story/Footer'
6	import { Header } from './components/story/Header'
7	import { Method } from './components/story/Method'
8	import { Money } from './components/story/Money'
9	import { Opening } from './components/story/Opening'
10	import { Timeline } from './components/story/Timeline'
11	import { story } from './data/story'
12	import { useArrivals } from './lib/useArrivals'
13	
14	const initialYear = () => {
15	  const requested = new URLSearchParams(window.location.search).get('year')
16	  return story.years.some((y) => y.year === requested) ? requested! : (story.latest?.year ?? story.years.at(-1)?.year ?? '')
17	}
18	
19	/* Nothing below the figures depends on the chosen year, so choosing one does not redraw it. */
20	const AfterFigures = memo(function AfterFigures() {
21	  return (
22	    <>
23	      <Timeline />
24	      <Checks />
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
70	  )
71	}
72	
```

---

### 39. Claude

*2026-12-26 16:43:19 IST · saved record 78 · model claude-haiku-5-5*

Tool call: **Read** · call `[TOOL CALL 1059]`

<!-- copy line=78 part=0 field="input-rest" bytes=72 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\src\\components\\ui\\KeepYears.tsx"
}
```

---

### 40. Tool result

*2026-12-26 16:43:19 IST · saved record 79*

Tool: **Read** · call `[TOOL CALL 1059]`

<!-- copy line=79 part=0.0 field="result" bytes=375 fenced=1 -->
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

### 41. Claude

*2026-12-26 16:44:33 IST · saved record 85 · model claude-haiku-5-5*

<!-- noreasoning line=85 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 42. Claude

*2026-12-26 16:44:38 IST · saved record 86 · model claude-haiku-5-5*

Tool call: **SubagentHandback** · call `[TOOL CALL 1060]`

`message`:

<!-- copy line=86 part=0 field="input:message" bytes=3490 fenced=1 -->
```text
Review of uncommitted src changes against the Vercel React rules (read-only; no browser or build was run, so the browser-timing points below are reasoned, not tested).

Overall: the diff adds no violation of the rules that apply to this Vite SPA. `drawing` is hoisted (rendering-hoist-jsx), no components are defined inside components (rerender-no-inline-components), and the Filings setters are functional or stable. The server, Next.js and data-fetching rules do not apply. The two real findings are small correctness gaps, both introduced by this change.

a. src/lib/useArrivals.ts (lendYear, introduced)
- Address bar: the restore at lines 34-36 is guarded by `location.href === lent.href`, so a navigation that changes the URL is not overwritten. The new tab reads the link URL during the default action of the click, which runs after the document listeners, so the lent URL is used. Not browser-tested.
- Real but unlikely edge: lendYear captures `here` on every call (line 30). If two lends happen before the first zero-delay timer fires, the second call captures the first lent URL, and the restore leaves `?year=` of the first link in the address bar. A single click cannot reach this. Fix: capture the pre-lend URL once.
- Listeners: click, auxclick, popstate and hashchange are added at lines 66-69 and removed at lines 71-74 with the same references. The effect runs once because `selectYear` is a `useCallback(..., [])` (src/App.tsx:35-40). No leak. The timer is not cleared on unmount, which is harmless.
- auxclick with button 1 is correct, since current browsers do not fire click for a middle click.

b. src/components/story/Changes.tsx (watch ref, introduced)
- Cleanup is correct: `watch` is stable (line 17, `[]` deps), and the returned function disconnects the observer when React detaches the ref (line 20).
- No render loop: setScrolls runs only when the box resizes and bails out on an unchanged value. Adding tabIndex, role and aria-labelledby (line 32) does not change the box size, so the observer does not re-fire.
- Real gap (low to medium): the observer watches only the scroll box (line 18). If only the text size changes after mount, the box width stays the same, so `scrolls` is not updated. The table can then overflow without becoming keyboard-reachable, which is the case this code is meant to handle. Fix: also observe the table, for example `observer.observe(box.firstElementChild!)`.

c. src/components/chart/YearBars.tsx (drawing, introduced): not a defect.
- `drawing` is module-level (line 48), so its object and its onMouseDown are the same across renders.
- Only the else-branch literal `{ className: 'h-full' }` (line 146) is new per render, which is negligible.
- The per-render `asImage(title)`, `shape`, Tooltip `content` and `plotted` array are pre-existing and not changed by this diff.

d. src/components/story/Filings.tsx (effect at lines 24-51): not a stale-closure problem.
- `show()` reads only the four state setters, which are stable, and the module-level `filingRows`, so `[]` is correct.
- The diff moves `setType(ALL)` above the early return (line 31). This fixes a real inconsistency: before, an unknown `#filing-` hash left a type filter on while the alert said all records were listed.
- The new `setUnknown(null)` in the Select onChange (line 75) is fine.

Other changed files (Amount.tsx, links.ts, Opening, Timeline, YearPanel, MarginLine, Section, Closing and the rest) show no performance or hook issues against the rules.
```

<!-- copy line=86 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 43. Tool result

*2026-12-26 16:44:38 IST · saved record 87*

Tool: **SubagentHandback** · call `[TOOL CALL 1060]`

<!-- copy line=87 part=0.0 field="result" bytes=61 fenced=1 -->
```text
{"success":true,"message":"Report delivered to your caller."}
```
