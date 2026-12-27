# Claude Code main conversation: phase 14 corrections and repository (continued)

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 22. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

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

Tool call: **Read** · call `[TOOL CALL 0819]`

`file_path`:

<!-- copy line=7293 part=0 field="input:file_path" bytes=112 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\b98tc5hzt.txt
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

Tool: **Read** · call `[TOOL CALL 0819]`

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

Tool call: **Bash** · call `[TOOL CALL 0820]`

<!-- copy line=7295 part=0 field="input-rest" bytes=143 fenced=1 -->
```json
{
 "command": "cd \"[PROJECT FOLDER]\" && git diff -- scripts | grep '^[-+]' | cut -c1-420",
 "description": "Read the browser check changes"
}
```

---

### 2684. Claude

*2026-12-26 20:28:34 IST · saved record 7296 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0821]`

`command`:

<!-- copy line=7296 part=0 field="input:command" bytes=240 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && head -30 scripts/qa/check-figures.mjs | cut -c1-200; cat tests/unit/links.test.ts; sed -n 1,75p docs/SECURITY_AND_PRIVACY_AUDIT.md; sed -n 1,60p README.md; grep -nE '\b(you|your)\b' docs/*.md README.md | cut -c1-190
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

Tool call: **Bash** · call `[TOOL CALL 0822]`

`command`:

<!-- copy line=7297 part=0 field="input:command" bytes=464 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && T=$(mktemp -d) && (npm run typecheck >$T/type 2>&1; echo "typecheck $?" >>$T/r) & cd "[PROJECT FOLDER]"; (npm run lint >/dev/null 2>&1; echo "lint $?") & (npx vitest run 2>&1 | grep -E 'Tests |Test Files') & (python scripts/audit/verify.py | tail -1) & (npm audit 2>&1 | tail -1) & wait; npm run build 2>&1 | tail -2; ls dist/assets | grep -E '^index-.*js|Charts'; npx tsc -b; echo "typecheck exit $?"; git status --porcelain -uall | wc -l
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

Tool: **Bash** · call `[TOOL CALL 0820]`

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

Tool: **Bash** · call `[TOOL CALL 0821]`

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

Tool: **Bash** · call `[TOOL CALL 0822]`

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

Tool call: **Bash** · call `[TOOL CALL 0823]`

`command`:

<!-- copy line=7327 part=0 field="input:command" bytes=2908 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git status --porcelain -uall | cut -c4- | sort > /tmp/intended.txt && python - <<'EOF'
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
if git diff --cached | grep '^+' | grep -iE 'gmail|kirteebhat|noreply|[EMPLOYER REDACTED]|[WINDOWS USERNAME REDACTED]|AppData|/c/Users|[PRIVATE BACKUP REDACTED]|gh[pousr]_[A-Za-z0-9]{20}|sk-[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16}|PRIVATE KEY-'; then echo "PRIVACY HIT, not committing"; git reset -q; exit 1; fi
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

Tool: **Bash** · call `[TOOL CALL 0823]`

<!-- copy line=7328 part=0.0 field="result" bytes=4078 fenced=1 -->
```text
**Recommendation:** accept the mobile score, including the lower range of 80 to 85, for submission, with this report as the explanation. If a higher score matters, the first option is the smallest change, and it is for your decision.
warning: in the working copy of 'docs/PERFORMANCE_REPORT.md', CRLF will be replaced by LF the next time Git touches it
== status
On branch main
nothing to commit, working tree clean
== commit
e284be7b03df4dcab2ea06b013bfd46a69b2b1fe
Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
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
e284be7 [GITHUB NO-REPLY EMAIL REDACTED] [GITHUB NO-REPLY EMAIL REDACTED] chore: finalize project for submission
1bdf827 [GITHUB NO-REPLY EMAIL REDACTED] [GITHUB NO-REPLY EMAIL REDACTED] feat: improve responsive design and accessibility
598ea7d [GITHUB NO-REPLY EMAIL REDACTED] [GITHUB NO-REPLY EMAIL REDACTED] feat: integrate company intelligence experience
077b124 [GITHUB NO-REPLY EMAIL REDACTED] [GITHUB NO-REPLY EMAIL REDACTED] feat: add data quality and source traceability
6aec41b [GITHUB NO-REPLY EMAIL REDACTED] [GITHUB NO-REPLY EMAIL REDACTED] docs: update project progress and assignment compliance
02c45c5 [GITHUB NO-REPLY EMAIL REDACTED] [GITHUB NO-REPLY EMAIL REDACTED] Initial implementation: company intelligence story and financial analysis
local email: [GITHUB NO-REPLY EMAIL REDACTED]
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

Tool call: **Bash** · call `[TOOL CALL 0824]`

`command`:

<!-- copy line=7345 part=0 field="input:command" bytes=605 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && git status --short | wc -l; P='private|personal|e-?mail|history|histor|rewrit|rewrote|backup|clean-?up|purged|reflog|fsck|no-reply|working notes|internal|transcript|must not be deleted|scratch|commit id|commit metadata|author and committer|approval|approved|awaiting|privacy'; git ls-files | grep -E '\.(md|txt|html|json)$' | grep -vE 'package-lock|filings\.json' | xargs grep -nHiE "$P" | cut -c1-330; echo "== non-doc files"; git ls-files src scripts tests design-system.html vite.config.ts | xargs grep -nHiE 'private note|backup|personal email|rewrit|transcript' | cut -c1-200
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

Tool call: **Bash** · call `[TOOL CALL 0825]`

`command`:

<!-- copy line=7346 part=0 field="input:command" bytes=243 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && cat -n docs/SECURITY_AND_PRIVACY_AUDIT.md; echo; sed -n 1,45p docs/DEPLOYMENT.md; echo ----; sed -n 66,82p PROJECT_PROGRESS.md; echo ----; sed -n 60,110p README.md; echo ---; sed -n 60,90p docs/ASSIGNMENT_COMPLIANCE.md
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

Tool: **Bash** · call `[TOOL CALL 0824]`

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

Tool: **Bash** · call `[TOOL CALL 0825]`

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

Tool call: **Bash** · call `[TOOL CALL 0826]`

`command`:

<!-- copy line=7359 part=0 field="input:command" bytes=3656 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && grep -rnE '\bF([1-9]|10)\b' --include=*.md . --exclude-dir=node_modules | grep -v SECURITY_AND | head; python - <<'EOF'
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

Tool: **Bash** · call `[TOOL CALL 0826]`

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

Tool call: **Bash** · call `[TOOL CALL 0827]`

`command`:

<!-- copy line=7371 part=0 field="input:command" bytes=2388 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && sed -i 's/^- \*\*Result:\*\* no `C:\\Users` paths, no user-directory names in any tracked content\./- **Result:** no `C:\\Users` paths and no user-directory names in any tracked content./' docs/SECURITY_AND_PRIVACY_AUDIT.md && grep -n 'user-directory' docs/SECURITY_AND_PRIVACY_AUDIT.md
W='private (working )?notes?|personal email|history (was |cleanup|rewrit)|rewrit(e|ing|ten).*histor|backup|clean-?up|purged|reflog|no-reply|working notes|must not be (published|deleted)|commit id'
echo "== cleanup wording left in docs"; git ls-files '*.md' | xargs grep -nHiE "$W"
S='gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|xox[baprs]-|AIza[0-9A-Za-z_-]{30}|BEGIN [A-Z ]*PRIVATE KEY-|(password|passwd|secret|api_?key|token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{6}'
Q='gmail|[EMPLOYER REDACTED]|[PERSONAL NAME REDACTED]|C:\\Users\\[a-z]|/c/Users|AppData|[WINDOWS USERNAME REDACTED]'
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

Tool: **Bash** · call `[TOOL CALL 0827]`

<!-- copy line=7372 part=0.0 field="result" bytes=1405 fenced=1 -->
```text
58:- **Result:** no `C:\Users` paths and no user-directory names in any tracked content.
== cleanup wording left in docs
PROJECT_PROGRESS.md:76:- Security and privacy audit: no secrets, personal identifiers, personal email addresses or local paths found; no finding is open (docs/SECURITY_AND_PRIVACY_AUDIT.md)
docs/SECURITY_AND_PRIVACY_AUDIT.md:20:| Personal email addresses | **None found**, in file content or commit metadata |
== secrets/personal: all commits
== working docs + dist
== metadata emails
     12 [GITHUB NO-REPLY EMAIL REDACTED]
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

Tool call: **Bash** · call `[TOOL CALL 0828]`

`command`:

<!-- copy line=7377 part=0 field="input:command" bytes=729 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && [ "$(git diff --name-only | sort | tr '\n' ' ')" = "PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md docs/SECURITY_AND_PRIVACY_AUDIT.md " ] && [ -z "$(git ls-files -o --exclude-standard)" ] && [ -z "$(git remote)" ] && git diff --check && git add PROJECT_PROGRESS.md docs/ASSIGNMENT_COMPLIANCE.md docs/SECURITY_AND_PRIVACY_AUDIT.md && git commit -q -F - <<'EOF'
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

Tool: **Bash** · call `[TOOL CALL 0828]`

<!-- copy line=7378 part=0.0 field="result" bytes=625 fenced=1 -->
```text
On branch main
nothing to commit, working tree clean
1294c6913ae30db768118a9bd85c45b4607ec4c7
Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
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

<!-- copy line=7389 part=0 field="text" bytes=829 fenced=1 -->
```text


<pasted_content id="99dc">
The public GitHub repository `filesure-company-story` has already been created.

Complete the previously requested public-facing documentation cleanup first.

After that:

1. Verify the latest commit history and confirm all six existing commits use:
   - Author name: Kirtee Bhat
   - Author and committer email: [GITHUB NO-REPLY EMAIL REDACTED]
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

Tool call: **Bash** · call `[TOOL CALL 0829]`

`command`:

<!-- copy line=7395 part=0 field="input:command" bytes=2409 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && E='[GITHUB NO-REPLY EMAIL REDACTED]'; echo "== commits"; git log --all --format='%h | %an <%ae> | %cn <%ce> | %s'; echo "commits: $(git rev-list --count --all); not matching identity: $(git log --all --format='%an|%ae|%cn|%ce' | grep -vcxF "Kirtee Bhat|$E|Kirtee Bhat|$E")"
echo "== status"; git status; echo "stash: [$(git stash list)] refs:"; git for-each-ref | cat; echo "HEAD $(git rev-parse HEAD)"; echo "remotes: [$(git remote -v)] config remotes: [$(git config --get-regexp '^remote\.|^branch\.|^url\.')]"; echo "local email: $(git config --local user.email)"
echo "== every file name ever committed: suspicious"; git log --all --name-only --format= | sort -u | grep -iE '\.env|backup|\.bundle|transcript|chat|export|conversation|\.jsonl|\.pem|\.key$|\.p12|credential|scratch|\.log$|\.zip' || echo none; echo "distinct paths ever: $(git log --all --name-only --format= | sort -u | grep -c .) ; tracked now: $(git ls-files | wc -l)"
S='gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|xox[baprs]-|AIza[0-9A-Za-z_-]{30}|BEGIN [A-Z ]*PRIVATE KEY-|(password|passwd|secret|api_?key|token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{6}'; Q='gmail|[PERSONAL EMAIL REDACTED]|[EMPLOYER REDACTED]|[PERSONAL NAME REDACTED]|C:\\Users\\[a-z]|/c/Users|AppData|[WINDOWS USERNAME REDACTED]|[PRIVATE BACKUP REDACTED]'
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

Tool: **Bash** · call `[TOOL CALL 0829]`

<!-- copy line=7396 part=0.0 field="result" bytes=3024 fenced=1 -->
```text
== commits
1294c69 | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | docs: finalize public-facing audit documentation
e284be7 | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | chore: finalize project for submission
1bdf827 | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | feat: improve responsive design and accessibility
598ea7d | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | feat: integrate company intelligence experience
077b124 | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | feat: add data quality and source traceability
6aec41b | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | docs: update project progress and assignment compliance
02c45c5 | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Initial implementation: company intelligence story and financial analysis
commits: 7; not matching identity: 0
== status
On branch main
nothing to commit, working tree clean
stash: [] refs:
1294c6913ae30db768118a9bd85c45b4607ec4c7 commit	refs/heads/main
HEAD 1294c6913ae30db768118a9bd85c45b4607ec4c7
remotes: [] config remotes: []
local email: [GITHUB NO-REPLY EMAIL REDACTED]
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

<!-- copy line=7406 part=0 field="text" bytes=2622 fenced=0 -->
The local repository is clean and ready to connect, except for one decision. The previous commit, `e284be7`, still shows the old cleanup wording. Your GitHub repository is already public, so anyone could read it as soon as you push.

**Final commit:** `1294c6913ae30db768118a9bd85c45b4607ec4c7`, "docs: finalize public-facing audit documentation"

The documentation cleanup was already finished in that commit, so I made no changes this time.

## Verification
1. **Identity:** there are **seven** commits, not six, because the cleanup added one. All seven use Kirtee Bhat and `[GITHUB NO-REPLY EMAIL REDACTED]` for both author and committer.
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

<!-- copy line=7409 part=0 field="text" bytes=1005 fenced=1 -->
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
   - Author email: [GITHUB NO-REPLY EMAIL REDACTED]
   - Committer email: [GITHUB NO-REPLY EMAIL REDACTED]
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

Tool call: **Bash** · call `[TOOL CALL 0830]`

`command`:

<!-- copy line=7415 part=0 field="input:command" bytes=2909 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && B="[PRIVATE BACKUP REDACTED]"; E='[GITHUB NO-REPLY EMAIL REDACTED]'; OLD=1294c6913ae30db768118a9bd85c45b4607ec4c7; BASE=$(git rev-parse 1bdf827)
[ "$(git rev-parse main)" = $OLD ] && [ "$(git rev-parse HEAD~2)" = $BASE ] && [ -z "$(git status --porcelain)" ] && [ -z "$(git remote)" ] || { echo "unexpected state, stopping"; exit 1; }
git bundle create "$B/[PRIVATE BACKUP FILE REDACTED]" --all 2>/dev/null && git bundle verify "$B/[PRIVATE BACKUP FILE REDACTED]" >/dev/null 2>&1 && echo "bundle ok" || exit 1
T=$(git rev-parse $OLD^{tree}); FIVE=$(git rev-list $BASE); fp(){ git ls-files | sort | xargs -d '\n' sha256sum | sha256sum; }; F1=$(fp)
NEW=$(printf 'chore: finalize project for submission\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' | GIT_AUTHOR_NAME='Kirtee Bhat' GIT_AUTHOR_EMAIL="$E" GIT_COMMITTER_NAME='Kirtee Bhat' GIT_COMMITTER_EMAIL="$E" GIT_AUTHOR_DATE="$(git log -1 --format=%aI e284be7)" git commit-tree $T -p $BASE) && git update-ref refs/heads/main $NEW $OLD || exit 1
rm -f .git/ORIG_HEAD; git reflog expire --expire=now --expire-unreachable=now --all && git gc -q --prune=now
echo "== history"; git log --all --format='%H%n  %s%n  author %an <%ae>%n  committer %cn <%ce>'; echo "commits: $(git rev-list --count --all)"
[ "$(git rev-parse HEAD^{tree})" = $T ] && echo "final tree identical: $T"; [ "$F1" = "$(fp)" ] && echo "working files identical ($(git ls-files | wc -l))"; [ "$(git rev-list HEAD~1)" = "$FIVE" ] && echo "first five hashes unchanged"
for h in e284be7b03df4dcab2ea06b013bfd46a69b2b1fe $OLD; do git cat-file -e $h 2>/dev/null && echo "$h STILL PRESENT" || echo "$h gone"; done
echo "== fsck"; git fsck --full; echo "exit $?"
P='gmail|[PERSONAL EMAIL REDACTED]|[EMPLOYER REDACTED]|[PERSONAL NAME REDACTED]|C:\\Users\\[a-z]|/c/Users|AppData|[WINDOWS USERNAME REDACTED]|[PRIVATE BACKUP REDACTED]|private (working )?notes?|history (was |cleanup|rewrit)|backup of|working notes|must not be (published|deleted)|standing rules|master instruction|MCP server|gh[pousr]_[A-Za-z0-9]{20}|github_pat_|sk-[A-Za-z0-9_-]{20}|AKIA[A-Z0-9]{16}|AIza[0-9A-Za-z_-]{30}|xox[baprs]-|BEGIN [A-Z ]*PRIVATE KEY-|(password|passwd|secret|api_?key|token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{6}'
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

Tool: **Bash** · call `[TOOL CALL 0830]`

<!-- copy line=7416 part=0.0 field="result" bytes=1819 fenced=1 -->
```text
bundle ok
== history
ce37f6b1b5cf338a3704137f0c606aa9df2c6b0c
  chore: finalize project for submission
  author Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
  committer Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
1bdf827d2313289a021a1428aa0d8afe8e70a3f7
  feat: improve responsive design and accessibility
  author Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
  committer Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
598ea7d9d6ff92182081d9ef9e48a6d3cdf5d67e
  feat: integrate company intelligence experience
  author Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
  committer Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
077b124e5174f2aea18944a5a28fdf105e9ceb6f
  feat: add data quality and source traceability
  author Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
  committer Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
6aec41bc2ea3bb7a60686a225e7502fca458defa
  docs: update project progress and assignment compliance
  author Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
  committer Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
02c45c55456fe7b308eb8d41638a9ded8a1eaa46
  Initial implementation: company intelligence story and financial analysis
  author Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
  committer Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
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

<!-- copy line=7425 part=0 field="text" bytes=2051 fenced=0 -->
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
| Author and committer | Kirtee Bhat, `[GITHUB NO-REPLY EMAIL REDACTED]`, on all six |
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

<!-- copy line=7428 part=0 field="text" bytes=1694 fenced=1 -->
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
5. Confirm all six commits use Kirtee Bhat and `[GITHUB NO-REPLY EMAIL REDACTED]` for author and committer.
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

Tool call: **Bash** · call `[TOOL CALL 0831]`

`command`:

<!-- copy line=7434 part=0 field="input:command" bytes=1756 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && U='https://github.com/kirteebhat/filesure-company-story'; E='[GITHUB NO-REPLY EMAIL REDACTED]'; stop(){ echo "STOP: $1"; exit 1; }
[ "$(git rev-parse --show-toplevel)" = "[PROJECT FOLDER]" ] || [ "$(git rev-parse --show-toplevel)" = "[PROJECT FOLDER]" ] || stop "wrong directory $(git rev-parse --show-toplevel)"; grep -q '"name": "filesure-company-story"' package.json || stop "not the project"; echo "1 directory ok"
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

Tool: **Bash** · call `[TOOL CALL 0831]`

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

Tool call: **Bash** · call `[TOOL CALL 0832]`

`command`:

<!-- copy line=7439 part=0 field="input:command" bytes=200 fenced=1 -->
```bash
cd "[PROJECT FOLDER]" && GIT_TERMINAL_PROMPT=0 timeout 280 git push -u origin main 2>&1; echo "push exit $?"; echo "local  $(git rev-parse main)"; GIT_TERMINAL_PROMPT=0 timeout 60 git ls-remote origin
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

Tool: **Bash** · call `[TOOL CALL 0832]`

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

Tool call: **Bash** · call `[TOOL CALL 0833]`

`command`:

<!-- copy line=7451 part=0 field="input:command" bytes=1616 fenced=1 -->
```bash
P="[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/public-clone"; cd "[PROJECT FOLDER]"; U=https://github.com/kirteebhat/filesure-company-story; RAW=https://raw.githubusercontent.com/kirteebhat/filesure-company-story/main
(rm -rf "$P"; GIT_TERMINAL_PROMPT=0 git -c credential.helper= clone -q "$U" "$P" && echo "anonymous clone ok: $(git -C "$P" rev-parse HEAD), $(git -C "$P" rev-list --count --all) commits, $(git -C "$P" ls-files | wc -l) files"; [ "$(git -C "$P" rev-parse HEAD^{tree})" = "$(git rev-parse HEAD^{tree})" ] && echo "tree identical to local"; git -C "$P" log --all --format='%an <%ae> | %cn <%ce>' | sort | uniq -c; git -C "$P" fsck --full && echo "clone fsck ok"; git -C "$P" grep -niE 'gmail|[EMPLOYER REDACTED]|AppData|[PRIVATE BACKUP REDACTED]|working notes' $(git -C "$P" rev-list --all) -- . | wc -l) &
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

Tool: **Bash** · call `[TOOL CALL 0833]`

<!-- copy line=7452 part=0.0 field="result" bytes=1026 fenced=1 -->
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
      6 Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]> | Kirtee Bhat <[GITHUB NO-REPLY EMAIL REDACTED]>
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
