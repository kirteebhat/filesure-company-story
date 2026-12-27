# Claude Code main conversation: demo video production (continued)

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Reading part 28. It is the same text as [the complete file](../claude-code-main-conversation.md), split so that GitHub can display it.

---

### 3156. Claude

*2026-12-26 22:45:11 IST · saved record 8770 · model claude-opus-5-6*

<!-- noreasoning line=8770 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3157. Claude

*2026-12-26 22:45:11 IST · saved record 8771 · model claude-opus-5-6*

<!-- copy line=8771 part=0 field="text" bytes=137 fenced=0 -->
One real error, the GitHub address sitting under the end card, plus a few legibility warnings. I'll read the generator before editing it.

---

### 3158. Claude

*2026-12-26 22:45:12 IST · saved record 8772 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0967]`

<!-- copy line=8772 part=0 field="input-rest" bytes=126 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\gen.mjs"
}
```

---

### 3159. Tool result

*2026-12-26 22:45:12 IST · saved record 8773*

Tool: **Read** · call `[TOOL CALL 0967]`

<!-- copy line=8773 part=0.0 field="result" bytes=25050 fenced=1 -->
```text
1	import fs from 'fs'
2	const C = '[PROJECT FOLDER]/brag-output/composition/', SP = '[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/'
3	const K = 1.3, WX = 253, WY = 92, WW = 1414, WH = 796 // site window: 1088x612 CSS px at 1.3
4	const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
5	const D = { s1: 24, s2: 68, s3: 46, s4: 56, s5: 24, s6: 50, s7: 27 }, ST = {}; let acc = 0; for (const k in D) { ST[k] = acc; acc += D[k] } const TOTAL = acc
6	// music level, for the halo behind the window
7	const lev = v => { const j = JSON.parse(fs.readFileSync(SP + `a${v}.json`)); const f = j.frames.map(x => x.rms ?? x.amplitude ?? 0); const m = Math.max(...f); return f.map(x => x / m) }
8	const A12 = lev(12), A9 = lev(9), M = [[A12, 0, 115], [A9, 112, 219], [A12, 216, TOTAL]]
9	const level = t => { let r = 0; for (const [a, s, e] of M) if (t >= s && t < e) { const i = Math.round((t - s) * 10); r = Math.max(r, ((a[i - 1] ?? 0) + (a[i] ?? 0) + (a[i + 1] ?? 0)) / 3) } return r }
10	
11	const FONT = `@font-face{font-family:'Geist Variable';src:url('assets/fonts/geist-latin-wght-normal.woff2') format('woff2');font-weight:100 900;unicode-range:U+0000-00FF,U+0131,U+2000-206F,U+2122,U+2191-2193,U+2212}
12	@font-face{font-family:'Geist Variable';src:url('assets/fonts/geist-latin-ext-wght-normal.woff2') format('woff2');font-weight:100 900;unicode-range:U+0100-0130,U+0132-02AF,U+20A0-20C0}
13	@font-face{font-family:'Geist Mono Variable';src:url('assets/fonts/geist-mono-latin-wght-normal.woff2') format('woff2');font-weight:100 900}`
14	const CSS = `${FONT}
15	#root{position:absolute;inset:0;overflow:hidden;font-family:'Geist Variable',sans-serif;color:#192839}
16	.stage{position:absolute;inset:0;overflow:hidden}
17	.halo{position:absolute;left:${WX - 200}px;top:${WY - 140}px;width:${WW + 400}px;height:${WH + 280}px;background:radial-gradient(closest-side,#c99bd6 0%,#dfc4e7 45%,rgba(246,239,248,0) 100%)}
18	.url{position:absolute;left:${WX}px;top:46px;font:500 24px/32px 'Geist Mono Variable',monospace;color:#545454}
19	.win{position:absolute;left:${WX}px;top:${WY}px;width:${WW}px;height:${WH}px;overflow:hidden;border-radius:14px;background:#fff;box-shadow:0 0 0 1px #d9c7df,0 24px 60px rgba(25,40,57,.14)}
20	.shot,.cam{position:absolute;left:0;top:0;width:${WW}px;height:${WH}px}.cam{transform-origin:0 0}
21	.cam img,.cam video{position:absolute;left:0;width:${WW}px;display:block}
22	.mark{position:absolute;border-radius:8px;border:4px solid #864d94}.mark.a{border-color:#b26b00}.mark.i{border-color:#192839}
23	.cur{position:absolute;left:0;top:0;width:44px;height:44px}
24	.cap{position:absolute;left:160px;width:1600px;top:918px;text-align:center;font-size:42px;line-height:54px;font-weight:500;letter-spacing:-.01em}
25	.cap>span{display:block}
26	.big{position:absolute;letter-spacing:-.025em;font-weight:600}.big>span{display:block}
27	.mono{font-family:'Geist Mono Variable',monospace;letter-spacing:0}`
28	const CUR = `<svg viewBox="0 0 24 24" width="44" height="44"><path d="M4 2 L4 19.5 L8.6 15.4 L11.6 22 L14.7 20.6 L11.8 14.2 L18 14 Z" fill="#192839" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`
29	
30	const sfx = [] // absolute times
31	function scene(id, { bg = '#f6eff8', win = true, url = 'filesure-company-story-silk.vercel.app', shots = [], caps = [], html = '', js = '', css = '', winIn = null }) {
32	  let H = '', J = ''; const dur = D[id], out = dur + (id === 's7' ? 0 : .6)
33	  if (win) {
34	    let inner = ''
35	    shots.forEach((s, n) => {
36	      const sid = `${id}-shot${n}`; let c = ''
37	      s.layers.forEach((l, i) => {
38	        const lid = `${sid}-l${i}`
39	        c += l.video ? `<video id="${lid}" class="clip" data-start="${l.at}" data-duration="${l.dur}" data-track-index="2" data-hf-media-start-basis="local" muted playsinline src="assets/video/${l.video}" style="top:0;height:${WH}px"></video>`
40	          : `<img id="${lid}" src="assets/img/${l.img}.png" alt="" style="top:${(l.top ?? 0) * K}px${l.on ? ';opacity:0' : ''}">`
41	        if (l.on) J += `tl.set('#${lid}',{opacity:1},${l.on});\n`
42	      })
43	      ;(s.marks ?? []).forEach((m, i) => { const [t, e, x, y, w, h, k = ''] = m, mid = `${sid}-m${i}`; c += `<div id="${mid}" class="mark ${k}" style="left:${x * K}px;top:${y * K}px;width:${w * K}px;height:${h * K}px;opacity:0"></div>`; J += `tl.fromTo('#${mid}',{opacity:0},{opacity:1,duration:.35,ease:'power2.out'},${t});\ntl.to('#${mid}',{opacity:0,duration:.25},${e});\n` })
44	      let cs = `<div id="${sid}-cam" class="cam">${c}</div>`
45	      const pos = o => ({ x: +(-o.x * K * o.z).toFixed(2), y: +(-o.y * K * o.z).toFixed(2), scale: o.z })
46	      s.cam.forEach((k, i) => { if (!i) J += `tl.set('#${sid}-cam',${JSON.stringify(pos(k))},0);\n`; else J += `tl.to('#${sid}-cam',{...${JSON.stringify(pos(k))},duration:${k.d ?? 1.2},ease:'${k.e ?? 'power2.inOut'}'},${k.t});\n` })
47	      const at = t => s.cam.filter(k => (k.t ?? 0) <= t).at(-1)
48	      if (s.cursor) {
49	        cs += `<div id="${sid}-cur" class="cur" style="opacity:0">${CUR}</div>`
50	        s.cursor.forEach(([t, x, y], i) => { const k = at(t), px = +((x - k.x) * K * k.z - 7).toFixed(1), py = +((y - k.y) * K * k.z - 4).toFixed(1)
51	          const pv = s.cursor[i - 1]?.[0]
52	          if (pv) J += `tl.to('#${sid}-cur',{opacity:0,duration:.3},${pv + (s.curHold ?? 1.2)});\n`
53	          J += `tl.fromTo('#${sid}-cur',{x:${px + 260},y:${py + 190}},{x:${px},y:${py},duration:1.1,ease:'power2.inOut',immediateRender:false},${(t - 1.25).toFixed(2)});\ntl.to('#${sid}-cur',{opacity:1,duration:.25},${(t - 1.25).toFixed(2)});\n`
54	          J += `tl.to('#${sid}-cur svg',{scale:.82,transformOrigin:'0 0',duration:.07},${(t - .07).toFixed(2)});\ntl.to('#${sid}-cur svg',{scale:1,duration:.12},${t});\n`; sfx.push([ST[id] + t, 'click', .5]) })
55	        const last = s.cursor.at(-1)[0]; J += `tl.to('#${sid}-cur',{opacity:0,duration:.3},${last + (s.curHold ?? 1.2)});\n`
56	      }
57	      inner += `<div id="${sid}" class="shot" style="background:#fff${n ? ';opacity:0' : ''}">${cs}</div>`
58	      if (n) J += `tl.to('#${sid}',{opacity:1,duration:.5,ease:'power1.inOut'},${s.at});\n`
59	    })
60	    H += `<div id="${id}-halo" class="halo" data-layout-ignore style="opacity:.3"></div><div id="${id}-frame" style="position:absolute;inset:0"><div class="url" id="${id}-url">${url}</div><div class="win" id="${id}-win" data-layout-allow-overflow>${inner}</div></div>`
61	    for (let t = 0; t < out - .3; t += .3) J += `tl.to('#${id}-halo',{opacity:${(.22 + .5 * level(ST[id] + t + .3)).toFixed(3)},duration:.3,ease:'none'},${t.toFixed(1)});\n`
62	  }
63	  caps.forEach(([t, d, text, st = ''], i) => { const cid = `${id}-c${i}`; H += `<div id="${cid}" class="cap clip" data-start="${t}" data-duration="${d}" data-track-index="3" style="${st}"><span id="${cid}t">${esc(text)}</span></div>`; J += `tl.fromTo('#${cid}t',{opacity:0,filter:'blur(6px)'},{opacity:1,filter:'blur(0px)',duration:.3,ease:'power2.out'},${t + .02});\ntl.to('#${cid}t',{opacity:0,duration:.22},${(t + d - .25).toFixed(2)});\n` })
64	  if (id !== 's1') J += `tl.fromTo('#${id}-stage',{opacity:0},{opacity:1,duration:.6,ease:'power1.inOut'},0);\n`
65	  fs.writeFileSync(C + `compositions/${id}.html`, `<template>\n<style>${CSS}\n${css}</style>\n<div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">\n<div id="${id}-stage" class="stage" style="background:${bg}">${H}${html}</div>\n</div>\n<script>\nconst tl=gsap.timeline({paused:true});\n${J}${js}tl.to({}, {duration:.01}, ${(out - .01).toFixed(2)});\nwindow.__timelines['${id}']=tl;\n</script>\n</template>\n`)
66	}
67	const text = (id, t, d, txt, st, blur = 8) => ({ h: `<div id="${id}" class="big clip" data-start="${t}" data-duration="${d}" data-track-index="4" style="${st}"><span id="${id}t">${txt}</span></div>`, j: `tl.fromTo('#${id}t',{opacity:0,filter:'blur(${blur}px)'},{opacity:1,filter:'blur(0px)',duration:.35,ease:'power2.out'},${t + .02});\n` + (d < 900 ? `tl.to('#${id}t',{opacity:0,duration:.25},${(t + d - .28).toFixed(2)});\n` : '') })
68	const join = a => ({ html: a.map(x => x.h).join(''), js: a.map(x => x.j).join('') })
69	
70	// ---------- 1. introduction
71	const recs = JSON.parse(fs.readFileSync('[PROJECT FOLDER]/data/raw/filings.json', 'utf8')).filings
72	const json = esc(recs.slice(0, 12).map(r => JSON.stringify(r, null, 2)).join(',\n'))
73	{
74	  const L = 'left:150px;width:900px;color:#fff;font-size:76px;line-height:92px;'
75	  const T = join([text('s1-a', .25, 4.75, 'Company filings are hard to read if you’re not an accountant.', L + 'top:330px'), text('s1-b', 5.2, 5.2, 'How is this company doing?', L + 'top:360px'), text('s1-c', 6.6, 3.8, 'And can I trust the numbers?', L + 'top:480px;color:#e4cee9')])
76	  scene('s1', { shots: [{ layers: [{ img: 'open' }], cam: [{ x: 0, y: 0, z: 1 }, { t: 15.2, x: 30, y: 60, z: 1.7, d: 1.4 }, { t: 19.6, x: 40, y: 130, z: 1.25, d: 1.4 }], marks: [[16.6, 19.4, 222, 161, 192, 30]] }],
77	    caps: [[11.6, 3.6, 'So this is one public page that answers both.'], [15.3, 4.3, 'It’s a take-home project. The company and every figure are made up.'], [19.8, 4.2, 'The answer comes first, in one sentence.']],
78	    html: `<div id="s1-dark" style="position:absolute;inset:0;background:#192839"><div style="position:absolute;left:1130px;top:0;width:640px;height:1080px;overflow:hidden" data-layout-allow-overflow><pre id="s1-json" class="mono" style="position:absolute;left:0;top:0;margin:0;font-size:25px;line-height:36px;color:#8fa0b5" data-layout-allow-overflow>${json}</pre></div>${T.html}</div>`,
79	    js: T.js + `tl.fromTo('#s1-json',{y:120},{y:-900,duration:11.4,ease:'none'},0);\ntl.to('#s1-dark',{opacity:0,duration:.6,ease:'power2.inOut'},10.5);\ntl.fromTo('#s1-frame',{y:90,opacity:0},{y:0,opacity:1,duration:.9,ease:'power4.out'},10.93); // beat-locked: 10.93s\n` })
80	  sfx.push([10.9, 'soft1', .5])
81	}
82	// ---------- 2. story
83	scene('s2', { shots: [
84	  { layers: [{ img: 'open' }], cam: [{ x: 40, y: 130, z: 1.25 }, { t: .8, x: 49, y: 150, z: 1.1, d: 1.2 }, { t: 7.6, x: 0, y: 488, z: 1, d: 1.8 }], marks: [[1.9, 7.2, 54, 432, 980, 160]] },
85	  { at: 13, layers: [{ video: 'scroll.mp4', at: 13, dur: 9.9 }], cam: [{ x: 0, y: 0, z: 1 }] },
86	  { at: 22, layers: [{ img: 'm24' }, { img: 'm19', on: 26 }], cam: [{ x: 0, y: 20, z: 1 }], cursor: [[26, 313, 89]] },
87	  { at: 32.5, layers: [{ img: 'loss' }], cam: [{ x: 0, y: 0, z: 1 }, { t: 33.2, x: 49, y: 0, z: 1.1, d: 1.2 }], marks: [[34.6, 40.6, 302, 300, 68, 52], [34.6, 40.6, 752, 210, 160, 54]] },
88	  { at: 41, layers: [{ img: 'events' }], cam: [{ x: 95, y: 0, z: 1.15 }, { t: 45.2, x: 95, y: 480, z: 1.15, d: 2.2 }, { t: 50.2, x: 95, y: 1080, z: 1.15, d: 2.4 }] },
89	  { at: 56.4, layers: [{ img: 'events' }, { img: 'eventopen', top: 1019, on: 59.6 }], cam: [{ x: 95, y: 1330, z: 1.15 }, { t: 60.2, x: 133, y: 1500, z: 1.25, d: 1.4 }], cursor: [[59.6, 868, 1562]] }],
90	  caps: [[.9, 6.3, 'Then three quick answers: the direction, the profit record and what to check.'], [7.6, 5.2, 'Next, revenue, profit and margin, year by year.'], [13.2, 8.6, 'The chosen year stays beside the charts as you scroll.'], [22.4, 9.8, 'Choose 2019-20, and the charts and the panel both follow.'], [32.7, 8, 'That year made a loss of ₹22.6 lakh. A loss is hollow and sits below zero.'], [41.2, 7.2, 'Below the charts, the same years become a story.'], [48.7, 7.4, 'Shares, loans, directors and results, each with its date.'], [56.5, 11.3, 'Open an entry to see why it matters and which filing it came from.']] })
91	// ---------- 3. gaps and odd figures
92	scene('s3', { shots: [
93	  { layers: [{ img: 'm24' }, { img: 'm20', on: 2.6 }, { img: 'm23', on: 17.2 }], cam: [{ x: 0, y: 20, z: 1 }, { t: 7.6, x: 50, y: 225, z: 1.6, d: 1.5 }, { t: 14.6, x: 0, y: 20, z: 1, d: 1.3 }, { t: 18.6, x: 408, y: 34, z: 1.6, d: 1.4 }, { t: 24.6, x: 50, y: 225, z: 1.6, d: 1.4 }, { t: 31.6, x: 408, y: 225, z: 1.6, d: 1.3 }], cursor: [[2.6, 384, 89], [17.2, 599, 89]], curHold: .8, marks: [[9.2, 14.2, 365, 318, 80, 214, 'i'], [26, 31.2, 512, 458, 50, 74, 'i'], [26, 31.2, 645, 408, 52, 124, 'i'], [27.2, 31.2, 576, 492, 58, 40, 'a']] },
94	  { at: 37.4, layers: [{ img: 'table' }], cam: [{ x: 49, y: 60, z: 1.1 }], marks: [[39, 45.6, 56, 317, 976, 107, 'i'], [39, 45.6, 56, 477, 976, 107, 'a']] }],
95	  caps: [[.7, 6.7, '2020-21 has no accounts in the data.'], [7.7, 6.8, 'Its place stays empty. It is never shown as zero.'], [14.8, 9.4, '2023-24 is filed as ₹8.91 lakh of revenue.'], [24.6, 6.8, 'The years on either side are ₹6.38 crore and ₹11.25 crore.'], [31.6, 5.6, 'It looks wrong, but the data can’t prove it.'], [37.5, 8.3, 'So it’s flagged, not corrected, and no growth is given across it.']] })
96	// the first cursor in s3 fades after 2nd click only
97	// ---------- 4. source
98	scene('s4', { shots: [
99	  { layers: [{ img: 'checks' }, { img: 'finding', on: 17.6 }, { img: 'source', on: 27.4 }], cam: [{ x: 49, y: 30, z: 1.1 }, { t: 7.2, x: 49, y: 385, z: 1.1, d: 1.8 }, { t: 10.8, x: 49, y: 900, z: 1.1, d: 2 }, { t: 14.4, x: 49, y: 385, z: 1.1, d: 1.6 }, { t: 18.4, x: 30, y: 535, z: 1.25, d: 1.4 }, { t: 28, x: 30, y: 858, z: 1.55, d: 1.5 }], cursor: [[17.6, 330, 576], [27.4, 160, 905], [35.6, 135, 1154]], curHold: .6 },
100	  { at: 35.9, layers: [{ img: 'filingview' }], cam: [{ x: 0, y: 0, z: 1 }], marks: [[37.4, 41, 54, 292, 980, 48, 'a']] },
101	  { at: 41.4, layers: [{ img: 'filings' }], cam: [{ x: 49, y: 420, z: 1.1 }], marks: [[42.8, 48.6, 56, 792, 976, 96, 'i'], [49.6, 55.4, 56, 498, 976, 96]] }],
102	  caps: [[.7, 6.3, 'Every doubt is listed in one place, before you rely on the numbers.'], [7.3, 7, 'Three groups: needs verification, missing, and confirmed in the records.'], [14.6, 10.4, 'Open one, and it says what was found and what would settle it.'], [25.4, 9.2, 'Open its source, and you see the record exactly as it was filed.'], [35, 6, 'From there, it opens in the full list of 19 records.'], [41.4, 7.4, 'S1081 is listed twice. It’s counted once, and both rows stay.'], [49.2, 6.4, 'S1171 replaced S1166. Both stay visible.']] })
103	// ---------- 5. phone
104	{
105	  const L = 'left:190px;width:800px;font-size:64px;line-height:80px;', PH = 900, PW = 416, k = PW / 390
106	  const T = join([text('s5-a', .8, 6.7, 'On a phone size, the answer and the warning share the first screen.', L + 'top:380px'), text('s5-b', 7.8, 7, 'One tap leads to what needs verification.', L + 'top:420px'), text('s5-c', 15.1, 8.9, 'The charts follow in one column.', L + 'top:370px'), text('s5-d', 16.6, 7.4, 'This is a simulated 390 × 844 screen, not a real phone.', 'left:190px;width:720px;top:560px;font-size:38px;line-height:52px;font-weight:500;color:#545454;letter-spacing:-.01em')])
107	  scene('s5', { win: false, html: T.html + `<div id="s5-ph" style="position:absolute;left:1190px;top:90px;width:${PW}px;height:${PH}px;overflow:hidden;border-radius:44px;background:#fff;box-shadow:0 0 0 10px #192839,0 30px 70px rgba(25,40,57,.22)" data-layout-allow-overflow>
108	<img id="s5-1" src="assets/img/ph1.png" alt="" style="position:absolute;left:0;top:0;width:${PW}px"><img id="s5-2" src="assets/img/ph2.png" alt="" style="position:absolute;left:0;top:0;width:${PW}px;opacity:0"><img id="s5-3" src="assets/img/phmoney.png" alt="" style="position:absolute;left:0;top:0;width:${PW}px;opacity:0">
109	<div id="s5-w" class="mark a" style="left:${8 * k}px;top:${396 * k}px;width:${370 * k}px;height:${84 * k}px;opacity:0"></div><div id="s5-tap" style="position:absolute;left:${130 * k - 32}px;top:${462 * k - 32}px;width:64px;height:64px;border-radius:50%;background:rgba(134,77,148,.45);opacity:0"></div></div>`,
110	    js: T.js + `tl.fromTo('#s5-ph',{y:70},{y:0,duration:.9,ease:'power4.out'},0);
111	tl.to('#s5-w',{opacity:1,duration:.35},2.4);tl.to('#s5-w',{opacity:0,duration:.25},7.2);
112	tl.fromTo('#s5-tap',{opacity:0,scale:1.5},{opacity:1,scale:1,duration:.3,ease:'power2.out'},9);tl.to('#s5-tap',{opacity:0,duration:.25},9.5);
113	tl.to('#s5-2',{opacity:1,duration:.3},9.55);
114	tl.to('#s5-3',{opacity:1,duration:.5},15);tl.to('#s5-3',{y:-430,duration:2,ease:'power2.inOut'},16.6);tl.to('#s5-3',{y:-1060,duration:2.2,ease:'power2.inOut'},19.8);\n` })
115	  sfx.push([ST.s5 + 9.4, 'click', .5])
116	}
117	// ---------- 6. the mistake
118	{
119	  const q = (id, t, d, who, txt, top, hi) => { const a = text(id + 'w', t, d, who, `left:240px;top:${top}px;width:1440px;font-size:30px;line-height:40px;font-weight:500;letter-spacing:0;color:#e4cee9`, 4), b = text(id, t + .25, d - .25, txt, `left:240px;top:${top + 48}px;width:1440px;font-size:46px;line-height:62px;font-weight:500;letter-spacing:-.012em;color:#fff`); return { h: a.h + b.h, j: a.j + b.j } }
120	  const s = .69, X = [330, 655, 1000, 1355], S = [[320, 568, 944, 541], [360, 640, 944, 541], [375, 667, 918, 515], [390, 844, 853, 450]], top = 190
121	  const ph = S.map(([w, h, b, a], i) => `<div style="position:absolute;left:${X[i]}px;top:${top}px;width:${w * s}px;height:${h * s}px;overflow:hidden;border-radius:16px;background:#2b3d51;box-shadow:0 0 0 4px #8fa0b5"><img class="s6-img" src="assets/img/w${w}.png" alt="" style="width:${w * s}px;opacity:0;display:block"></div>
122	<div class="mono" style="position:absolute;left:${X[i]}px;top:${top - 52}px;width:${w * s}px;text-align:center;font-size:27px;line-height:36px;color:#fff">${w} × ${h}</div>
123	<div class="s6-line" id="s6-l${i}" style="position:absolute;left:${X[i] - 22}px;top:${top}px;width:${w * s + 44}px;height:0;border-top:5px solid #f0a53a"></div>
124	<div class="mono s6-b" id="s6-b${i}" style="position:absolute;left:${X[i] - 40}px;top:${top + b * s + 10}px;width:${w * s + 80}px;text-align:center;font-size:30px;line-height:38px;color:#f5bd6a">${b}px</div>
125	<div class="mono s6-a" id="s6-a${i}" style="position:absolute;left:${X[i] - 40}px;top:${top + b * s + 10}px;width:${w * s + 80}px;text-align:center;font-size:30px;line-height:38px;color:#e4cee9;opacity:0">now ${a}px</div>`).join('')
126	  const lines = S.map(([, , b, a], i) => `tl.set('#s6-l${i}',{y:${(b * s).toFixed(1)}},0);tl.to('#s6-l${i}',{y:${(a * s).toFixed(1)},borderTopColor:'#a860b9',duration:1.1,ease:'power2.inOut'},${(39.6 + i * .12).toFixed(2)});`).join('\n')
127	  const T = join([text('s6-0', .7, 5, 'I built this with Claude Code, one phase at a time, and reviewed each phase.', 'left:240px;top:400px;width:1440px;font-size:72px;line-height:92px;color:#fff'),
128	    text('s6-1', 5.8, 5.4, 'My rules came first: “Never invent figures, events or filing information. Never treat missing values as zero.”', 'left:240px;top:360px;width:1440px;font-size:64px;line-height:86px;color:#fff'),
129	    q('s6-q1', 11.4, 21.2, 'Claude’s report listed this as a remaining limitation', '“On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen.”', 160),
130	    q('s6-q2', 18.4, 14.2, 'I didn’t approve it, and asked for a fix and a wider check', '“Check the first screen at 320px, 360px, 375px and 390px.”', 420),
131	    q('s6-q3', 24, 8.6, 'Claude’s next report', '“A correction to my last report: the missing-data sentence was below the first screen at all four phone widths, not only 390px.”', 620),
132	    text('s6-9', 45.6, 4.9, 'Ask how widely a problem was checked, not just whether it was found.', 'left:240px;top:400px;width:1440px;font-size:72px;line-height:92px;color:#fff')])
133	  scene('s6', { bg: '#192839', win: false, html: T.html + `<div id="s6-ph" style="position:absolute;inset:0;opacity:0" data-layout-allow-overlap>${ph}</div>`,
134	    caps: [[33, 6.2, 'Where that sentence ended before: below the screen on all four sizes.', 'color:#fff'], [39.4, 5.9, 'Now it fits on all four. Measured on the live site, at simulated sizes.', 'color:#fff']],
135	    js: T.js + `tl.to('#s6-q1t',{opacity:.62,duration:.4},18.4);tl.to('#s6-q2t',{opacity:.62,duration:.4},24);
136	tl.to('#s6-ph',{opacity:1,duration:.5},32.8);${lines}
137	tl.to('.s6-b',{opacity:0,duration:.25},39.5);tl.to('.s6-img',{opacity:1,duration:.6},39.7);tl.to('.s6-a',{opacity:1,duration:.4},40.7);tl.to('#s6-ph',{opacity:0,duration:.35},45.1);\n` })
138	  sfx.push([ST.s6 + .1, 'soft2', .45], [ST.s6 + 24, 'soft4', .4])
139	}
140	// ---------- 7. close
141	{
142	  const n = (id, t, d, num, lab, y) => { const a = text(id, t, d, num, `left:300px;top:${y}px;width:380px;text-align:right;font-size:116px;line-height:124px;color:#864d94`), b = text(id + 'l', t + .1, d - .1, lab, `left:740px;top:${y + 34}px;width:900px;font-size:46px;line-height:60px;font-weight:500;letter-spacing:-.01em`); return { h: a.h + b.h, j: a.j + b.j } }
143	  const T = join([n('s7-1', .8, 8.4, '158', 'unit tests pass', 190), n('s7-2', 1.7, 7.5, '74', 'data checks pass, in a separate Python script', 340), n('s7-3', 2.6, 6.6, '495', 'browser checks pass in Microsoft Edge', 490),
144	    text('s7-4', 4.4, 4.8, 'Not tested yet: a real phone, a screen reader, or Safari.', 'left:300px;top:720px;width:1340px;font-size:46px;line-height:60px;color:#864606;letter-spacing:-.01em'),
145	    text('s7-5', 18.2, 999, 'Every figure, back to its filing.', 'left:160px;top:280px;width:1600px;text-align:center;font-size:96px;line-height:116px'),
146	    text('s7-6', 19.4, 999, 'filesure-company-story-silk.vercel.app<br>github.com/kirteebhat/filesure-company-story', "left:160px;top:470px;width:1600px;text-align:center;font:500 38px/64px 'Geist Mono Variable',monospace;color:#864d94;letter-spacing:0"),
147	    text('s7-7', 20.6, 999, 'A take-home project about a fictional company. Not an official FileSure page.<br>Music: Sascha Ende, ende.app (CC BY 4.0)', 'left:160px;top:760px;width:1600px;text-align:center;font-size:30px;line-height:48px;font-weight:400;letter-spacing:0;color:#545454')])
148	  // clips that run to the end
149	  T.html = T.html.replace(/data-start="([\d.]+)" data-duration="999"/g, (_, a) => `data-start="${a}" data-duration="${(D.s7 - a).toFixed(2)}"`)
150	  scene('s7', { url: 'github.com/kirteebhat/filesure-company-story', shots: [{ layers: [{ img: 'github' }], cam: [{ x: 0, y: 0, z: 1 }] }, { at: 13.6, layers: [{ img: 'gitchats' }], cam: [{ x: 0, y: 0, z: 1 }] }],
151	    caps: [[9.6, 3.9, 'The code and documents are public on GitHub.'], [13.6, 4.2, 'So are the Claude Code conversations, with private details redacted.']],
152	    html: `<div id="s7-r" style="position:absolute;inset:0;background:#fff"></div><div id="s7-e" style="position:absolute;inset:0;background:#f6eff8;opacity:0"></div>` + T.html,
153	    js: T.js + `tl.to('#s7-r',{opacity:0,duration:.5},9);tl.to('#s7-e',{opacity:1,duration:.5},17.7);\n` })
154	  sfx.push([ST.s7 + 18.15, 'soft1', .5])
155	}
156	// ---------- root
157	const SF = { soft1: 'impactSoft_medium_001', soft2: 'impactSoft_medium_002', soft4: 'impactSoft_medium_004' }, CL = ['click_002', 'click_003', 'click_005']; let ci = 0
158	const aud = sfx.sort((a, b) => a[0] - b[0]).map(([t, k, v], i) => `<audio id="sfx-${i}" class="clip" data-start="${t.toFixed(2)}" data-duration="0.5" data-track-index="22" data-volume="${v}" src="assets/sfx/${k === 'click' ? CL[ci++ % 3] : SF[k]}.ogg"></audio>`).join('\n')
159	const hosts = Object.keys(D).map((k, i) => `<div id="${k}" data-composition-id="${k}" data-composition-src="compositions/${k}.html" data-start="${ST[k]}" data-duration="${(D[k] + (k === 's7' ? 0 : .6)).toFixed(2)}" data-track-index="${1 + i % 2}" data-track-kind="graphics" data-width="1920" data-height="1080" style="z-index:${i + 1}"></div>`).join('\n')
160	fs.writeFileSync(C + 'index.html', `<!doctype html>
161	<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1920, height=1080"><title>FileSure company story: project demonstration</title>
162	<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
163	<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1920px;height:1080px;overflow:hidden;background:#192839}</style></head>
164	<body><div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1920" data-height="1080">
165	${hosts}
166	<audio id="music-1" class="clip" data-start="0" data-duration="115" data-track-index="20" data-volume="0.32" data-fade-in="0.6" data-fade-out="4" src="assets/music/vol12.mp3"></audio>
167	<audio id="music-2" class="clip" data-start="112" data-duration="107" data-track-index="21" data-volume="0.3" data-fade-in="3" data-fade-out="4" src="assets/music/vol9.mp3"></audio>
168	<audio id="music-3" class="clip" data-start="216" data-duration="${TOTAL - 216}" data-track-index="20" data-volume="0.24" data-fade-in="3" data-fade-out="5" src="assets/music/vol12.mp3"></audio>
169	${aud}
170	</div><script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});tl.to({}, {duration:${TOTAL}}, 0);window.__timelines["main"]=tl;</script></body></html>`)
171	console.log('total', TOTAL, ST, 'sfx', sfx.length)
172	
```

---

### 3160. Claude

*2026-12-26 22:45:14 IST · saved record 8774 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0968]`

`command`:

<!-- copy line=8774 part=0 field="input:command" bytes=805 fenced=1 -->
```bash
cd "[PROJECT FOLDER]/brag-output/composition"; export PATH="$PATH:[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin"; for f in assets/sfx/* assets/music/*; do echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")"; done; cat [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/hf.sh; ls; ls .hyperframes; grep -rIl -i "users.[WINDOWS USERNAME REDACTED]\|gmail\|[EMPLOYER REDACTED]" . | head; bash [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/hf.sh snapshot --help | head -40; bash [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/hf.sh render --help | head -80
```

<!-- copy line=8774 part=0 field="input-rest" bytes=76 fenced=1 -->
```json
{
 "description": "Check sound lengths, private paths and command options"
}
```

---

### 3161. Tool result

*2026-12-26 22:45:18 IST · saved record 8781*

Tool: **Bash** · call `[TOOL CALL 0968]`

<!-- copy line=8781 part=0.0 field="result" bytes=2183 fenced=1 -->
```text
<persisted-output>
Output too large (45.8KB). Full output saved to: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\bsl4ngk8k.txt

Preview (first 2KB):
assets/sfx/click_002.ogg 0.010023
assets/sfx/click_003.ogg 0.010023
assets/sfx/click_005.ogg 0.010023
assets/sfx/impactSoft_medium_001.ogg 0.183288
assets/sfx/impactSoft_medium_002.ogg 0.135193
assets/sfx/impactSoft_medium_004.ogg 0.147143
assets/music/vol12.mp3 117.359979
assets/music/vol9.mp3 113.639979
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 PATH="[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin:$PATH"
cd "[PROJECT FOLDER]/brag-output/composition" && node [PRIVATE LOCAL PATH REDACTED]/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs "$@"
AGENTS.md
CLAUDE.md
assets
compositions
hyperframes.json
index.html
meta.json
package.json
artifacts
history-clock
history-id
media-codec-cache.json
video-state-lock
video-state.json
video-state.json.bak
Capture key frames from a composition or a single HTML page as PNG screenshots for visual verification (hyperframes snapshot v0.10.75)

USAGE hyperframes snapshot [OPTIONS] [DIR]

ARGUMENTS

  DIR    Project directory or a single .html file (default: current directory)

OPTIONS

  -o, --out, --output-dir, --output=<output>    Directory to write snapshots into (default: unique directory under <project>/.hyperframes/artifacts/snapshots)                                                                                                                                                                                                                                           
                           --frames=<frames>    Number of evenly-spaced frames to capture (Default: 5)                                                                                                                                                                                                                                                                                         
...
</persisted-output>
```

**Full output**, from the separately saved file [bsl4ngk8k.txt](../assets/tool-outputs/bsl4ngk8k.txt):

<!-- copy line=8781 part=0.0 field="saved-output:bsl4ngk8k.txt" bytes=46951 fenced=1 -->
```text
assets/sfx/click_002.ogg 0.010023
assets/sfx/click_003.ogg 0.010023
assets/sfx/click_005.ogg 0.010023
assets/sfx/impactSoft_medium_001.ogg 0.183288
assets/sfx/impactSoft_medium_002.ogg 0.135193
assets/sfx/impactSoft_medium_004.ogg 0.147143
assets/music/vol12.mp3 117.359979
assets/music/vol9.mp3 113.639979
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 PATH="[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin:$PATH"
cd "[PROJECT FOLDER]/brag-output/composition" && node [PRIVATE LOCAL PATH REDACTED]/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/hyperframes/bin/hyperframes.mjs "$@"
AGENTS.md
CLAUDE.md
assets
compositions
hyperframes.json
index.html
meta.json
package.json
artifacts
history-clock
history-id
media-codec-cache.json
video-state-lock
video-state.json
video-state.json.bak
Capture key frames from a composition or a single HTML page as PNG screenshots for visual verification (hyperframes snapshot v0.10.75)

USAGE hyperframes snapshot [OPTIONS] [DIR]

ARGUMENTS

  DIR    Project directory or a single .html file (default: current directory)

OPTIONS

  -o, --out, --output-dir, --output=<output>    Directory to write snapshots into (default: unique directory under <project>/.hyperframes/artifacts/snapshots)                                                                                                                                                                                                                                           
                           --frames=<frames>    Number of evenly-spaced frames to capture (Default: 5)                                                                                                                                                                                                                                                                                         
                                   --at=<at>    Comma-separated timestamps in seconds (e.g., --at 3.0,10.5,18.0). Each is captured at that exact instant, not snapped to a frame.                                                                                                                                                                                                                        
                             --range=<range>    Root-timeline range START,END in seconds; sample --frames evenly within it, without adding the full-video tail                                                                                                                                                                                                                                           
                 --composition=<composition>    data-composition-id to sample; take --frames within its effective root-timeline interval, without adding the full-video tail                                                                                                                                                                                                                             
                         --timeout=<timeout>    Ms to wait for the composition to become render-ready, and for each still's seek to settle, up to 170 s (Default: 45000)                                                                                                                                                                                                                       
                             --angle=<angle>    Orthogonal 3D camera for depth/occlusion checks: a preset (front|iso|top|side) or 'yaw,pitch' degrees. Tilts the whole stage before screenshotting (real pixels, not bbox markers).                                                                                                                                                                      
                                       --end    Always include a readable end-of-timeline frame. Pass --no-end to capture only your exact --at times. (Default: true)                                                                                                                                                                                                                          
                                    --no-end                                                                                                                                                                                                                                                                                                                                                             
                                      --keep    Add to --output instead of clearing it, naming each still at-<seconds>s.png (at-0s, at-1.5s, at-12.25s: no trailing zeros), so snapshotting one moment again replaces only that still. Times less than 1 ms apart share a name, so one run may not pass two of them. No contact sheet. (Default: false)                                        
                               --zoom=<zoom>    Zoom into a CSS selector or an exact pixel region 'x,y,w,h'. Crops a high-density screenshot instead of the full frame — a raised deviceScaleFactor, never CSS zoom or viewport resizing, so layout stays identical. A selector matching nothing is an error, not a silent full-frame shot.                                                              
                   --zoom-scale=<zoom_scale>    Device-scale-factor density for --zoom crops (Default: 3)                                                                                                                                                                                                                                                                                      
                         --against=<against>    Reference video (e.g. footage being rebuilt): also save its frame at each captured time and a render|reference pair sheet                                                                                                                                                                                                                                
                                    --review    Capture the review set instead of evenly spaced frames: each scene at its start + 0.3 s and its middle, and each data-beat at its start + 0.3 s, on review-beats.jpg, a 5-frame strip around every cut (review-seam-NN.jpg), and the beat frames at phone width (review-phone.jpg). Scopes to --composition; ignores --frames. (Default: false)
                       --elements=<elements>    Write a JSON file listing the visible elements of each frame, with their boxes as fractions of the frame                                                                                                                                                                                                                                                 
                                      --json    Print one JSON envelope (paths, times, sheets; the review plan under --review) (Default: false)                                                                                                                                                                                                                                                
                       --describe=<describe>    Send each frame to Gemini for a vision description (off by default; needs GEMINI_API_KEY or GOOGLE_API_KEY). A bare --describe uses the default prompt; --describe 'Is the logo visible in every beat?' asks your own question.                                                                                                                          
                                     --proxy    Serve browser-playable copies of hostile video codecs to the snapshot page (default: off; frames come from FFmpeg, and each copy transcodes the whole clip)                                                                                                                                                                                              
                               --browser-gpu    Use hardware browser GPU capture; pass --no-browser-gpu for deterministic SwiftShader (default: auto-detect, PRODUCER_BROWSER_GPU_MODE overrides)                                                                                                                                                                                                        


Examples:
  # Capture 5 key frames from the project in this directory
  hyperframes snapshot

  # Capture 10 evenly-spaced frames from another project
  hyperframes snapshot ./my-video --frames 10

  # Capture exact moments, in seconds
  hyperframes snapshot --at 1.5,4.3,8.1
Render a composition to MP4, WebM, MOV, GIF, HLS, or a PNG sequence (hyperframes render v0.10.75)

USAGE hyperframes render [OPTIONS] [DIR]

ARGUMENTS

  DIR    Project directory

OPTIONS

                    -c, --composition=<composition>    Render a specific composition file instead of index.html (e.g. compositions/intro.html). Sub-compositions using <template> wrappers must be referenced from index.html via data-composition-src. Pass `.` (or omit the flag) to render the project's index.html.                                                                                                                                                                                                                                                                                                                                                               
                              -o, --output=<output>    Output path (default: renders/<project>_<YYYY-MM-DD>_<HH-MM-SS>.<ext>)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
                                    -f, --fps=<fps>    Frame rate. Accepts integer (24, 25, 30, 50, 60, 120, 240) or ffmpeg-style rational (30000/1001 for NTSC 29.97, 24000/1001 for 23.976, 60000/1001 for 59.94). Range 1-240. Defaults to the composition's root data-fps, else 30.                                                                                                                                                                                                                                                                                                                                                                                               
                            -q, --quality=<quality>    Quality: draft, looks, delivery, or standard/high. looks is the default (CRF 16). delivery is high. MOV uses ProRes 4444 with alpha unless --prores-profile picks a 422 profile. (Default: looks)                                                                                                                                                                                                                                                                                                                                                                                                                    
                                    --skill=<skill>    Authoring skill that initiated this render (e.g. hyperframes). Recorded on render telemetry for per-skill usage breakdowns; ignored unless it is a slug.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
                                  --format=<format>    Output format: mp4, webm, mov, gif, png-sequence, hls (MOV/WebM render with transparency; png-sequence writes RGBA frames to a directory for AE/Nuke/Fusion ingest; gif is best at 15fps for PRs/docs; hls writes a VOD playlist directory — H.264/AAC, SDR only, no GPU encoding) (Default: mp4)                                                                                                                                                                                                                                                                                                                    
                              --gif-loop=<gif_loop>    GIF loop count, 0 = infinite. Range: 0-65535. Only used with --format gif.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
        --hls-segment-seconds=<hls_segment_seconds>    HLS target segment length in whole seconds (default: 4). Range: 1-60. Also fixes the encoder GOP at segment x fps frames so every segment starts on a keyframe. Only used with --format hls.                                                                                                                                                                                                                                                                                                                                                                                                                                   
          --video-frame-format=<video_frame_format>    Source video frame extraction format: auto, jpg, png. Use png for UI recordings, screen captures, and color-sensitive source videos; alpha-capable sources always extract as PNG. (Default: auto)                                                                                                                                                                                                                                                                                                                                                                                                                    
              --page-motion-blur=<page_motion_blur>    Set off to disable authored page motion blur. Omit to keep the composition's setting.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
                            -w, --workers=<workers>    Parallel render workers (number or 'auto'). Default: auto. Each worker launches a separate Chrome process (~256 MB RAM).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
                                           --docker    Use Docker for deterministic render (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
                                       --background    Return within a few seconds and keep the render running, or waiting its turn, after this command and the shell that started it exit. Prints its process id, where the output goes, its log file and the command that stops it. Not with --docker. (Default: false)                                                                                                                                                                                                                                                                                                                                                   
                                              --hdr    Force HDR output even if no HDR sources are detected (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
                                              --sdr    Force SDR output even if HDR sources are detected (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                                        --crf=<crf>    Override MP4/WebM encoder CRF. Mutually exclusive with --video-bitrate; unsupported for MOV.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                                    --start=<start>    Render from this second of the film. The clip starts at 0 and carries the audio of that part.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
                                        --end=<end>    Render up to this second of the film (default: the end).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
                    --video-bitrate=<video_bitrate>    Target MP4/WebM video bitrate such as 10M. Mutually exclusive with --crf; unsupported for MOV.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
            --keyframe-interval=<keyframe_interval>    MP4 keyframe interval in seconds, such as 2 (a keyframe at least this often; default: encoder's choice).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
                        --max-bitrate=<max_bitrate>    MP4 peak video bitrate cap, such as 8M, kept alongside the quality target (default: uncapped).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
                        --buffer-size=<buffer_size>    Buffer for --max-bitrate, such as 16M (default: twice --max-bitrate).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
                  --prores-profile=<prores_profile>    MOV ProRes profile: 4444, hq, 422, lt, proxy (default 4444, keeps alpha; the others drop it).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
                      --vp9-cpu-used=<vp9_cpu_used>    libvpx-vp9 -cpu-used value for WebM encodes (-8 to 8). Higher is faster with a larger quality/size tradeoff. Env: PRODUCER_VP9_CPU_USED.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       
          --chroma-subsampling=<chroma_subsampling>    MP4 chroma: 420 (default) or 444. 444 keeps full-resolution colour for thin coloured text and UI (yuv444p, lossless PNG capture, slower). Software encoder and SDR MP4 only; many players cannot decode 4:4:4. (Default: 420)                                                                                                                                                                                                                                                                                                                                                                                        
                                              --gpu    Use GPU encoding (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
                                      --browser-gpu    Force host GPU acceleration for Chrome/WebGL capture. Default: auto (probe on first launch; fall back to software if no GPU). Use --no-browser-gpu to force software (SwiftShader).                                                                                                                                                                                                                                                                                                                                                                                                                                            
                                            --quiet    Suppress verbose output (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
                                     --lint-verbose    Show full lint findings instead of the summary line (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
                                            --debug    Write full render diagnostics and keep intermediate artifacts under the producer .debug directory. (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
                                      --best-effort    Allow output with structured capture-readiness warnings (default). Use --no-best-effort to fail on missing or unready media. (Default: true)                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
                                   --no-best-effort                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                                             --wait    Wait while another render of this user account runs, then start (default): renders side by side starve each other. Use --no-wait to fail at once instead. Env: HYPERFRAMES_RENDER_LOCK=off lets renders run side by side; HYPERFRAMES_RENDER_LOCK_DIR set to one folder in every account shares the slot across user accounts. (Default: true)                                                                                                                                                                                                                                                                       
                                          --no-wait                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                                           --strict    Fail render on lint errors (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
                            --include-outside-files    Also run .js and .mjs scripts the project references from outside its folder, bring in its other outside files even when the project is not your own, and list it as your own. A received project whose record lists more than media, fonts and images, and a --docker render, leave outside files out either way. (Default: false)                                                                                                                                                                                                                                                                                  
                             --refuse-outside-files    Leave out every file the project references from outside its folder. A --docker render always passes it into the container. (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
                                       --strict-all    Fail render on lint errors AND warnings (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
  --max-concurrent-renders=<max_concurrent_renders>    Max concurrent renders when using the producer server (1-10). Default: 2.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
                            --variables=<variables>    JSON object of variable values, merged over the composition's data-composition-variables defaults. Example: --variables '{"title":"Hello"}'. Also a JSON file path, or - for stdin. Read inside the composition via window.__hyperframes.getVariables().                                                                                                                                                                                                                                                                                                                                                                       
                  --variables-file=<variables_file>    Path to a JSON file with variable values (alternative to --variables). The file must contain a single JSON object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
                                 --strict-variables    Fail render if any --variables key is undeclared or has a wrong type vs the composition's data-composition-variables. Without this flag, mismatches are warnings. (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                   
                                    --batch=<batch>    Path to a JSON array of variable rows (or {"rows":[...]}). Renders one output per row.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
            --batch-concurrency=<batch_concurrency>    Maximum number of batch rows to render at once. Default: 1, because each render already parallelizes across workers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
                                  --batch-fail-fast    Stop launching new batch rows after the first row failure. (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
                                             --json    With --batch, emit exactly one final JSON result document. Without --batch, print no progress, and on failure print the JSON error envelope. (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                          --resolution=<resolution>    Output resolution preset: landscape (1920x1080), portrait (1080x1920), landscape-4k (3840x2160), portrait-4k (2160x3840), square (1080x1080), square-4k (2160x2160), landscape-1440p (2560x1440), portrait-1440p (1440x2560), square-1440p (1440x1440). Aliases: 1080p, 4k, uhd, 1440p, qhd, 1080p-square, square-1080p, 4k-square, 1440p-portrait, 1440p-square. The composition is unchanged — Chrome renders at higher DPR (deviceScaleFactor) so the captured screenshot lands at the requested dimensions. Aspect ratio must match the composition; any scale works (1080p to 1440p is 4/3). Not yet supported with --hdr.
                            --page-side-compositing    Run shader transitions on a page-side WebGL canvas inside Chrome instead of the Node-side layered blend. ~6× faster for SDR shader-transition renders. Used for mp4, hls and gif output without HDR content; for mp4 and hls it usually turns off under --experimental-fast-capture. webm and mov output take the layered path. --no-page-side-compositing forces the layered path for mp4 and hls; gif always uses the page-side canvas. (Default: true)                                                                                                                                                            
                         --no-page-side-compositing                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                --browser-timeout=<browser_timeout>    Puppeteer page-navigation timeout in SECONDS for the entry HTML. Increase when heavy compositions (many videos / fonts / asset requests) cannot reach domcontentloaded within the 60s default (see issue #1199). Accepts 0.001-86400 (24h cap). Note: this controls page.goto only — very heavy compositions may also need PRODUCER_PUPPETEER_PROTOCOL_TIMEOUT_MS / PRODUCER_PLAYER_READY_TIMEOUT_MS bumped (the post-goto window.__hf readiness poll has its own 45s budget). Env fallback: PRODUCER_PAGE_NAVIGATION_TIMEOUT_MS (MILLISECONDS).                                                                               
              --protocol-timeout=<protocol_timeout>    CDP protocol timeout in ms. Increase on slow/low-memory machines where Chrome operations time out. Default: 300000 (5 min). Env: PRODUCER_PUPPETEER_PROTOCOL_TIMEOUT_MS.                                                                                                                                                                                                                                                                                                                                                                                                                                                       
      --player-ready-timeout=<player_ready_timeout>    Timeout in ms for the composition player to become ready. Increase for complex compositions on slow hardware. Default: 45000 (45 s). Env: PRODUCER_PLAYER_READY_TIMEOUT_MS.                                                                                                                                                                                                                                                                                                                                                                                                                                                    
                                           --resume    Segmented capture only (HF_SEGMENTED_CAPTURE=true): reuse segments a previous run of the same composition and settings already finished, recorded in the local HyperFrames cache. Each reused segment is re-validated before it is skipped. (Default: false)                                                                                                                                                                                                                                                                                                                                                         
                                    --keep-segments    Segmented capture only: keep locally cached segments after a successful render instead of deleting it. (Default: false)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
                                  --low-memory-mode    Force the low-memory safe render profile on (--low-memory-mode) or off (--no-low-memory-mode). Safe mode pins to 1 worker, uses screenshot capture, and skips auto-worker calibration to avoid memory thrash on constrained machines. Default: auto-detected from total RAM (<= 8 GB). Env: PRODUCER_LOW_MEMORY_MODE.                                                                                                                                                                                                                                                                                                          
                        --experimental-fast-capture    Capture frames via Chrome's drawElementImage API instead of Page.captureScreenshot — reads DOM paint records directly, ~2x faster. Default: on where it can engage (macOS + hardware-GPU browser); incompatible compositions and self-verification failures fall back to screenshot capture automatically. Pass =false to disable. Env: PRODUCER_EXPERIMENTAL_FAST_CAPTURE.                                                                                                                                                                                                                                                    
              --frames-cache-dir=<frames_cache_dir>    Directory for the content-addressed extracted-frame cache. Use to relocate the cache off the system drive when the OS temp directory lives on a small partition (e.g. Windows C: exhaustion during long renders). Pass "off" / "none" / "false" / "0" to disable caching entirely (frames extract into the render's workDir and are cleaned up when the render ends). Default: <tmpdir>/hyperframes-extract-cache-<uid>, on Windows in %LOCALAPPDATA%\hyperframes\work. Env: HYPERFRAMES_EXTRACT_CACHE_DIR.                                                                                                                    


Examples:
  # Render to MP4
  hyperframes render --output output.mp4

  # Render a specific composition
  hyperframes render -c compositions/intro.html -o intro.mp4

  # Upsample any composition to 4K (supersamples via Chrome DPR)
  hyperframes render --resolution 4k --output 4k.mp4

  # Render transparent overlay (ProRes)

```

---

### 3162. Claude

*2026-12-26 22:45:24 IST · saved record 8803 · model claude-opus-5-6*

<!-- noreasoning line=8803 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3163. Claude

*2026-12-26 22:45:24 IST · saved record 8804 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8804 part=0 field="thinking" bytes=218 fenced=1 -->
```text
The address line under the end card is still showing, so I'll fade it out, bump the small text up to Brag's 28 px minimum, and fix the sound slot lengths. I'm also rechecking the scene 6 quotes against the originals.


```

---

### 3164. Claude

*2026-12-26 22:45:31 IST · saved record 8805 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0969]`

`command`:

<!-- copy line=8805 part=0 field="input:command" bytes=2255 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; cd $S
python -I - <<'EOF'
p='[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/gen.mjs'
s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r("top:46px;font:500 24px/32px","top:42px;font:500 28px/36px")
r("text-align:center;font-size:27px;line-height:36px;color:#fff","text-align:center;font-size:28px;line-height:36px;color:#fff")
r('overflow:hidden" data-layout-allow-overflow><pre id="s1-json"','overflow:hidden" data-layout-ignore data-layout-allow-overflow><pre id="s1-json" data-layout-ignore')
r("tl.to('#s7-e',{opacity:1,duration:.5},17.7);","tl.to('#s7-e',{opacity:1,duration:.5},17.7);tl.set('#s7-frame',{opacity:0},18.2);")
r('data-duration="0.5" data-track-index="22"','data-duration="${k === \'click\' ? 0.01 : { soft1: .18, soft2: .13, soft4: .14 }[k]}" data-track-index="22"')
open(p,'w',encoding='utf-8',newline='\n').write(s)
import json,re
t=open(r'[PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED].jsonl',encoding='utf-8')
for n,l in enumerate(t):
    if 'Check the first screen at 320px' in l or 'below the first screen at all four' in l or 'missing-data sentence in the opening is cut off' in l:
        o=json.loads(l); c=o.get('message',{}).get('content'); 
        if o.get('type') not in('user','assistant') or o.get('isCompactSummary'): continue
        x=c if isinstance(c,str) else ' '.join(b.get('text','') for b in c if b.get('type')=='text')
        for k in ['Check the first screen','below the first screen at all','missing-data sentence in the opening']:
            i=x.find(k)
            if i>=0: print(n,o['type'],o.get('timestamp'),'|',x[max(0,i-500):i+260].replace('\n',' / ')); print()
EOF
node gen.mjs; F=[PRIVATE LOCAL PATH REDACTED]/.claude/projects/[PROJECT FOLDER]/[SESSION ID REDACTED]/tool-results/bsl4ngk8k.txt; cut -c1-240 $F | sed 's/  */ /g' | grep -nE "^ *-|grep|Binary|^\./" | cut -c1-230 | head -90
cd "[PROJECT FOLDER]/brag-output"; echo "--- private:"; grep -rIli "users.[WINDOWS USERNAME REDACTED]\|gmail\|[EMPLOYER REDACTED]\|[PERSONAL NAME REDACTED]" . | head
```

<!-- copy line=8805 part=0 field="input-rest" bytes=78 fenced=1 -->
```json
{
 "description": "Apply the fixes, verify quotes and look for private text"
}
```

---

### 3165. Tool result

*2026-12-26 22:45:33 IST · saved record 8806*

Tool: **Bash** · call `[TOOL CALL 0969]`

<!-- copy line=8806 part=0.0 field="result" bytes=14234 fenced=1 -->
```text
2148 assistant 2026-12-25T12:41:45.409Z | Coverage fell from 98% because a new test loads the page components without operating them. The raw data file is unchanged. /  / ## 8. Performance /  / | Choosing a year | Normal | Processor slowed 4� | / |---|---|---| / | Before: everything repainted | 111 ms | 586 ms | / | Now: year panel | 35 ms | 109 ms | / | Now: charts | 152 ms | 848 ms | /  / The page is about 99 kB of compressed JavaScript, plus 129 kB for charts, which load separately but straight away. /  / ## 9. Remaining limitations / - On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen. / - The design-system preview page is still in the production build, with demo controls that do nothing. Decide before deploying. / - Some older design documents still use the earli

2156 user 2026-12-25T13:48:56.102Z |  /  / <pasted_content id="99dc"> / Phase 11 review: The core integration is accepted in principle, but do not commit yet. Please address the following items before requesting final approval. /  / 1. **Fix the 390px mobile opening** /    - Ensure the complete missing-data sentence is visible and not clipped. /    - Check the first screen at 320px, 360px, 375px and 390px. /    - Preserve the approved visual hierarchy and spacing. /  / 2. **Remove the inactive design-system preview from production** /    - Inspect how the preview page is included in the production build. /    - Excl

2514 assistant 2026-12-25T14:10:01.903Z | All five items are done. Nothing is committed or pushed, and I haven't started Phase 12. /  / **A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px. /  / ## Mobile widths checked /  / | Screen | Sentence ended before | Ends now | / |---|---|---| / | 320�568 | 944px | 541px | / | 360�640 | 944px | 541px | / | 375�667 | 918px | 515px | / | 390�844 | 853px | 450p

8073 assistant 2026-12-26T16:44:18.237Z |  The genuine AI mistake / **Claude said a problem affected one phone size. It affected all four sizes checked.** /  / | When (25 Dec) | What happened | / |---|---| / | 18:11, message 816 | Claude called Phase 11 ready. It listed as a limitation that the missing-data sentence was cut off "on a 390px phone" | / | 19:18, message 817 | You wrote "do not commit yet" and asked for checks at 320, 360, 375 and 390px | / | 19:40, message 952 | Claude: "**A correction to my last report:** the missing-data sentence was below the first screen at all four phone widths, not only 390px" | /  / - **Fix:** on phones, the sentence moved directly under the headline figures. At 390px it ended at 853px down the page before and 450px after, on an 844px screen. / - **Today:** I measured the l

total 295 { s1: 0, s2: 24, s3: 92, s4: 138, s5: 194, s6: 218, s7: 268 } sfx 12
36: -o, --out, --output-dir, --output=<output> Directory to write snapshots into (default: unique directory under <project>/.hyperframes/artifacts/snapshots) 
37: --frames=<frames> Number of evenly-spaced frames to capture (Default: 5) 
38: --at=<at> Comma-separated timestamps in seconds (e.g., --at 3.0,10.5,18.0). Each is captured at that exact instant, not snapped to a frame. 
39: --range=<range> Root-timeline range START,END in seconds; sample --frames evenly within it, without adding the full-video tail 
40: --composition=<composition> data-composition-id to sample; take --frames within its effective root-timeline interval, without adding the full-video tail 
41: --timeout=<timeout> Ms to wait for the composition to become render-ready, and for each still's seek to settle, up to 170 s (Default: 45000) 
42: --angle=<angle> Orthogonal 3D camera for depth/occlusion checks: a preset (front|iso|top|side) or 'yaw,pitch' degrees. Tilts the whole stage before screenshotting (real pixels, not bbox markers). 
43: --end Always include a readable end-of-timeline frame. Pass --no-end to capture only your exact --at times. (Default: true) 
44: --no-end 
45: --keep Add to --output instead of clearing it, naming each still at-<seconds>s.png (at-0s, at-1.5s, at-12.25s: no trailing zeros), so snapshotting one moment again replaces only that still. Times les
46: --zoom=<zoom> Zoom into a CSS selector or an exact pixel region 'x,y,w,h'. Crops a high-density screenshot instead of the full frame — a raised deviceScaleFactor, never CSS zoom or viewport resizing, so l
47: --zoom-scale=<zoom_scale> Device-scale-factor density for --zoom crops (Default: 3) 
48: --against=<against> Reference video (e.g. footage being rebuilt): also save its frame at each captured time and a render|reference pair sheet 
49: --review Capture the review set instead of evenly spaced frames: each scene at its start + 0.3 s and its middle, and each data-beat at its start + 0.3 s, on review-beats.jpg, a 5-frame strip around eve
50: --elements=<elements> Write a JSON file listing the visible elements of each frame, with their boxes as fractions of the frame 
51: --json Print one JSON envelope (paths, times, sheets; the review plan under --review) (Default: false) 
52: --describe=<describe> Send each frame to Gemini for a vision description (off by default; needs GEMINI_API_KEY or GOOGLE_API_KEY). A bare --describe uses the default prompt; --describe 'Is the logo visible in every
53: --proxy Serve browser-playable copies of hostile video codecs to the snapshot page (default: off; frames come from FFmpeg, and each copy transcodes the whole clip) 
54: --browser-gpu Use hardware browser GPU capture; pass --no-browser-gpu for deterministic SwiftShader (default: auto-detect, PRODUCER_BROWSER_GPU_MODE overrides) 
76: -c, --composition=<composition> Render a specific composition file instead of index.html (e.g. compositions/intro.html). Sub-compositions using <template> wrappers must be referenced from index.html via data-compositi
77: -o, --output=<output> Output path (default: renders/<project>_<YYYY-MM-DD>_<HH-MM-SS>.<ext>) 
78: -f, --fps=<fps> Frame rate. Accepts integer (24, 25, 30, 50, 60, 120, 240) or ffmpeg-style rational (30000/1001 for NTSC 29.97, 24000/1001 for 23.976, 60000/1001 for 59.94). Range 1-240. Defaults to th
79: -q, --quality=<quality> Quality: draft, looks, delivery, or standard/high. looks is the default (CRF 16). delivery is high. MOV uses ProRes 4444 with alpha unless --prores-profile picks a 422 profile. (Default
80: --skill=<skill> Authoring skill that initiated this render (e.g. hyperframes). Recorded on render telemetry for per-skill usage breakdowns; ignored unless it is a slug. 
81: --format=<format> Output format: mp4, webm, mov, gif, png-sequence, hls (MOV/WebM render with transparency; png-sequence writes RGBA frames to a directory for AE/Nuke/Fusion ingest; gif is best at 15fps 
82: --gif-loop=<gif_loop> GIF loop count, 0 = infinite. Range: 0-65535. Only used with --format gif. 
83: --hls-segment-seconds=<hls_segment_seconds> HLS target segment length in whole seconds (default: 4). Range: 1-60. Also fixes the encoder GOP at segment x fps frames so every segment starts on a keyframe. Only used with --forma
84: --video-frame-format=<video_frame_format> Source video frame extraction format: auto, jpg, png. Use png for UI recordings, screen captures, and color-sensitive source videos; alpha-capable sources always extract as PNG. (Defau
85: --page-motion-blur=<page_motion_blur> Set off to disable authored page motion blur. Omit to keep the composition's setting. 
86: -w, --workers=<workers> Parallel render workers (number or 'auto'). Default: auto. Each worker launches a separate Chrome process (~256 MB RAM). 
87: --docker Use Docker for deterministic render (Default: false) 
88: --background Return within a few seconds and keep the render running, or waiting its turn, after this command and the shell that started it exit. Prints its process id, where the output goes, its lo
89: --hdr Force HDR output even if no HDR sources are detected (Default: false) 
90: --sdr Force SDR output even if HDR sources are detected (Default: false) 
91: --crf=<crf> Override MP4/WebM encoder CRF. Mutually exclusive with --video-bitrate; unsupported for MOV. 
92: --start=<start> Render from this second of the film. The clip starts at 0 and carries the audio of that part. 
93: --end=<end> Render up to this second of the film (default: the end). 
94: --video-bitrate=<video_bitrate> Target MP4/WebM video bitrate such as 10M. Mutually exclusive with --crf; unsupported for MOV. 
95: --keyframe-interval=<keyframe_interval> MP4 keyframe interval in seconds, such as 2 (a keyframe at least this often; default: encoder's choice). 
96: --max-bitrate=<max_bitrate> MP4 peak video bitrate cap, such as 8M, kept alongside the quality target (default: uncapped). 
97: --buffer-size=<buffer_size> Buffer for --max-bitrate, such as 16M (default: twice --max-bitrate). 
98: --prores-profile=<prores_profile> MOV ProRes profile: 4444, hq, 422, lt, proxy (default 4444, keeps alpha; the others drop it). 
99: --vp9-cpu-used=<vp9_cpu_used> libvpx-vp9 -cpu-used value for WebM encodes (-8 to 8). Higher is faster with a larger quality/size tradeoff. Env: PRODUCER_VP9_CPU_USED. 
100: --chroma-subsampling=<chroma_subsampling> MP4 chroma: 420 (default) or 444. 444 keeps full-resolution colour for thin coloured text and UI (yuv444p, lossless PNG capture, slower). Software encoder and SDR MP4 only; many playe
101: --gpu Use GPU encoding (Default: false) 
102: --browser-gpu Force host GPU acceleration for Chrome/WebGL capture. Default: auto (probe on first launch; fall back to software if no GPU). Use --no-browser-gpu to force software (SwiftShader). 
103: --quiet Suppress verbose output (Default: false) 
104: --lint-verbose Show full lint findings instead of the summary line (Default: false) 
105: --debug Write full render diagnostics and keep intermediate artifacts under the producer .debug directory. (Default: false) 
106: --best-effort Allow output with structured capture-readiness warnings (default). Use --no-best-effort to fail on missing or unready media. (Default: true) 
107: --no-best-effort 
108: --wait Wait while another render of this user account runs, then start (default): renders side by side starve each other. Use --no-wait to fail at once instead. Env: HYPERFRAMES_RENDER_LOCK=of
109: --no-wait 
110: --strict Fail render on lint errors (Default: false) 
111: --include-outside-files Also run .js and .mjs scripts the project references from outside its folder, bring in its other outside files even when the project is not your own, and list it as your own. A received
112: --refuse-outside-files Leave out every file the project references from outside its folder. A --docker render always passes it into the container. (Default: false) 
113: --strict-all Fail render on lint errors AND warnings (Default: false) 
114: --max-concurrent-renders=<max_concurrent_renders> Max concurrent renders when using the producer server (1-10). Default: 2. 
115: --variables=<variables> JSON object of variable values, merged over the composition's data-composition-variables defaults. Example: --variables '{"title":"Hello"}'. Also a JSON file path, or - for stdin. Read 
116: --variables-file=<variables_file> Path to a JSON file with variable values (alternative to --variables). The file must contain a single JSON object. 
117: --strict-variables Fail render if any --variables key is undeclared or has a wrong type vs the composition's data-composition-variables. Without this flag, mismatches are warnings. (Default: false) 
118: --batch=<batch> Path to a JSON array of variable rows (or {"rows":[...]}). Renders one output per row. 
119: --batch-concurrency=<batch_concurrency> Maximum number of batch rows to render at once. Default: 1, because each render already parallelizes across workers. 
120: --batch-fail-fast Stop launching new batch rows after the first row failure. (Default: false) 
121: --json With --batch, emit exactly one final JSON result document. Without --batch, print no progress, and on failure print the JSON error envelope. (Default: false) 
122: --resolution=<resolution> Output resolution preset: landscape (1920x1080), portrait (1080x1920), landscape-4k (3840x2160), portrait-4k (2160x3840), square (1080x1080), square-4k (2160x2160), landscape-1440p (256
123: --page-side-compositing Run shader transitions on a page-side WebGL canvas inside Chrome instead of the Node-side layered blend. ~6× faster for SDR shader-transition renders. Used for mp4, hls and gif output 
124: --no-page-side-compositing 
125: --browser-timeout=<browser_timeout> Puppeteer page-navigation timeout in SECONDS for the entry HTML. Increase when heavy compositions (many videos / fonts / asset requests) cannot reach domcontentloaded within the 60s def
126: --protocol-timeout=<protocol_timeout> CDP protocol timeout in ms. Increase on slow/low-memory machines where Chrome operations time out. Default: 300000 (5 min). Env: PRODUCER_PUPPETEER_PROTOCOL_TIMEOUT_MS. 
127: --player-ready-timeout=<player_ready_timeout> Timeout in ms for the composition player to become ready. Increase for complex compositions on slow hardware. Default: 45000 (45 s). Env: PRODUCER_PLAYER_READY_TIMEOUT_MS. 
128: --resume Segmented capture only (HF_SEGMENTED_CAPTURE=true): reuse segments a previous run of the same composition and settings already finished, recorded in the local HyperFrames cache. Each re
129: --keep-segments Segmented capture only: keep locally cached segments after a successful render instead of deleting it. (Default: false) 
130: --low-memory-mode Force the low-memory safe render profile on (--low-memory-mode) or off (--no-low-memory-mode). Safe mode pins to 1 worker, uses screenshot capture, and skips auto-worker calibration to 
131: --experimental-fast-capture Capture frames via Chrome's drawElementImage API instead of Page.captureScreenshot — reads DOM paint records directly, ~2x faster. Default: on where it can engage (macOS + hardware-GP
132: --frames-cache-dir=<frames_cache_dir> Directory for the content-addressed extracted-frame cache. Use to relocate the cache off the system drive when the OS temp directory lives on a small partition (e.g. Windows C: exhausti
--- private:
```

---

### 3166. Claude

*2026-12-26 22:45:37 IST · saved record 8817 · model claude-opus-5-6*

<!-- noreasoning line=8817 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3167. Claude

*2026-12-26 22:45:37 IST · saved record 8818 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8818 part=0 field="thinking" bytes=244 fenced=1 -->
```text
The quotes check out against the original messages. One lead-in was looser than the record, so I'm correcting it: the review said "accepted in principle, but do not commit yet", which means I held the commit. Now real frames from every scene.


```

---

### 3168. Claude

*2026-12-26 22:45:40 IST · saved record 8819 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0970]`

`command`:

<!-- copy line=8819 part=0 field="input:command" bytes=738 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; cd $S
sed -i 's/I didn’t approve it, and asked for a fix and a wider check/I held the commit, and asked for a fix and a wider check/' gen.mjs; grep -c "I held the commit" gen.mjs; grep -n "didn’t approve\|didn't approve" "[PROJECT FOLDER]/brag-output/"*.md
node gen.mjs
AT=3,8.5,11.4,13.5,17.5,22,28,36.5,38.5,42,46,49.9,53,60,62,68,74,80,83.5,87,94,95.5,103,108,112,119,121,127,132,136,141,147,151,155.2,160,165.2,170,173.3,177,183,190,197,203.4,206,212,216,221,227,232,240,248,254,258,260.5,265,270,275,279,283,291
time bash hf.sh snapshot --at $AT --no-end -o $S/snaps > snap.log 2>&1; tail -5 snap.log; ls snaps | head -80 | tr '\n' ' '
```

<!-- copy line=8819 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "description": "Capture 60 still frames across all seven scenes",
 "timeout": 400000
}
```

---

### 3169. Tool result

*2026-12-26 22:46:03 IST · saved record 8820*

Tool: **Bash** · call `[TOOL CALL 0970]`

<!-- copy line=8820 part=0.0 field="result" bytes=2480 fenced=1 -->
```text
1
total 295 { s1: 0, s2: 24, s3: 92, s4: 138, s5: 194, s6: 218, s7: 268 } sfx 12

real	0m22.185s
user	0m0.030s
sys	0m0.030s
   [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\snaps\contact-sheet-3.jpg (grid view for AI review)
   [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\snaps\contact-sheet-4.jpg (grid view for AI review)
   [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\snaps\contact-sheet-5.jpg (grid view for AI review)
   [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\snaps\contact-sheet-6.jpg (grid view for AI review)
   [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\snaps\contact-sheet-7.jpg (grid view for AI review)
contact-sheet-1.jpg contact-sheet-2.jpg contact-sheet-3.jpg contact-sheet-4.jpg contact-sheet-5.jpg contact-sheet-6.jpg contact-sheet-7.jpg frame-00-at-3s.png frame-01-at-8.5s.png frame-02-at-11.4s.png frame-03-at-13.5s.png frame-04-at-17.5s.png frame-05-at-22s.png frame-06-at-28s.png frame-07-at-36.5s.png frame-08-at-38.5s.png frame-09-at-42s.png frame-10-at-46s.png frame-11-at-49.9s.png frame-12-at-53s.png frame-13-at-60s.png frame-14-at-62s.png frame-15-at-68s.png frame-16-at-74s.png frame-17-at-80s.png frame-18-at-83.5s.png frame-19-at-87s.png frame-20-at-94s.png frame-21-at-95.5s.png frame-22-at-103s.png frame-23-at-108s.png frame-24-at-112s.png frame-25-at-119s.png frame-26-at-121s.png frame-27-at-127s.png frame-28-at-132s.png frame-29-at-136s.png frame-30-at-141s.png frame-31-at-147s.png frame-32-at-151s.png frame-33-at-155.2s.png frame-34-at-160s.png frame-35-at-165.2s.png frame-36-at-170s.png frame-37-at-173.3s.png frame-38-at-177s.png frame-39-at-183s.png frame-40-at-190s.png frame-41-at-197s.png frame-42-at-203.4s.png frame-43-at-206s.png frame-44-at-212s.png frame-45-at-216s.png frame-46-at-221s.png frame-47-at-227s.png frame-48-at-232s.png frame-49-at-240s.png frame-50-at-248s.png frame-51-at-254s.png frame-52-at-258s.png frame-53-at-260.5s.png frame-54-at-265s.png frame-55-at-270s.png frame-56-at-275s.png frame-57-at-279s.png frame-58-at-283s.png frame-59-at-291s.png
Shell cwd was reset to [PROJECT FOLDER]
[This command modified 1 file you've previously read: ..[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\s\[SESSION ID REDACTED]\scratchpad\gen.mjs. Call Read before editing.]
```

---

### 3170. Claude

*2026-12-26 22:46:04 IST · saved record 8824 · model claude-opus-5-6*

<!-- copy line=8824 part=0 field="text" bytes=53 fenced=0 -->
I'll build larger sheets so I can read them properly.

---

### 3171. Claude

*2026-12-26 22:46:07 IST · saved record 8825 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0971]`

`command`:

<!-- copy line=8825 part=0 field="input:command" bytes=482 fenced=1 -->
```bash
cd [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/snaps; export PATH="$PATH:[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin"; rm -rf ../sh; mkdir ../sh; i=0; for f in frame-*.png; do cp "$f" ../sh/$(printf %02d $i).png; i=$((i+1)); done; cd ../sh; ffmpeg -v error -y -i %02d.png -vf "scale=960:-1,tile=2x3:padding=8" sheet%02d.jpg; ls *.jpg
```

<!-- copy line=8825 part=0 field="input-rest" bytes=62 fenced=1 -->
```json
{
 "description": "Build large contact sheets of the stills"
}
```

---

### 3172. Tool result

*2026-12-26 22:46:07 IST · saved record 8826*

Tool: **Bash** · call `[TOOL CALL 0971]` · **reported an error**

<!-- copy line=8826 part=0.0 field="result" bytes=1337 fenced=1 -->
```text
Permission for this command was denied by a built-in Claude Code safety check, not by the user. The check stops removals that can delete far more than intended: a system, home or workspace directory, or a target it cannot resolve, such as a shell variable that, if unset or empty, turns this into `rm -rf /` or `rm -rf /*`. Only a person may approve such a removal, and no person did (the permission prompt timed out, or none was shown). The command was NOT run; do not claim it succeeded. Do not work around the check by splitting, scripting, or re-issuing the removal through another tool or shell: the check exists because a removal like this can destroy the user's data, and getting past it would not make it safe. If the text below suggests a safe rewrite, run that instead; it goes through the same check. Otherwise finish the rest of the task without this removal, tell the user what you wanted to delete and why, and leave the removal to them. What was flagged: Dangerous rm operation detected: '../sh'

Claude Code can't follow the directory changes in this command, so it can't tell what that target would remove. This requires explicit approval and cannot be auto-allowed by permission rules.

To let the check see what would be removed, name the folder's whole path in the rm command, keep any wildcard, and leave out the cd.
```

---

### 3173. Claude

*2026-12-26 22:46:08 IST · saved record 8835 · model claude-opus-5-6*

<!-- copy line=8835 part=0 field="text" bytes=46 fenced=0 -->
No removal is needed. I'll use a fresh folder.

---

### 3174. Claude

*2026-12-26 22:46:10 IST · saved record 8836 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0972]`

`command`:

<!-- copy line=8836 part=0 field="input:command" bytes=506 fenced=1 -->
```bash
P=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; export PATH="$PATH:[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin"; mkdir -p $P/sheets1; i=0; for f in $P/snaps/frame-*.png; do cp "$f" $P/sheets1/$(printf %02d $i).png; i=$((i+1)); done; ffmpeg -v error -y -i $P/sheets1/%02d.png -vf "scale=960:-1,tile=2x3:padding=8" $P/sheets1/sheet%02d.jpg; ls $P/sheets1/*.jpg
```

<!-- copy line=8836 part=0 field="input-rest" bytes=64 fenced=1 -->
```json
{
 "description": "Build large contact sheets in a new folder"
}
```

---

### 3175. Tool result

*2026-12-26 22:46:17 IST · saved record 8837*

Tool: **Bash** · call `[TOOL CALL 0972]`

<!-- copy line=8837 part=0.0 field="result" bytes=1109 fenced=1 -->
```text
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet01.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet02.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet03.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet04.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet05.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet06.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet07.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet08.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet09.jpg
[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/sheets1/sheet10.jpg
```

---

### 3176. Claude

*2026-12-26 22:46:18 IST · saved record 8839 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0973]`

<!-- copy line=8839 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet01.jpg"
}
```

---

### 3177. Tool result

*2026-12-26 22:46:18 IST · saved record 8840*

Tool: **Read** · call `[TOOL CALL 0973]`

<!-- image line=8840 part=0.0 file=main-record-08840-0-0.jpeg sha256=aee819fdb8bd8946d43b008beb840e0acac612eaa68c597cd4203d9f497d6566 -->
![Screenshot seen by Claude, record 8840](../assets/screenshots/main-record-08840-0-0.jpeg)

---

### 3178. Claude

*2026-12-26 22:46:19 IST · saved record 8841 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0974]`

<!-- copy line=8841 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet02.jpg"
}
```

---

### 3179. Tool result

*2026-12-26 22:46:19 IST · saved record 8842*

Tool: **Read** · call `[TOOL CALL 0974]`

<!-- image line=8842 part=0.0 file=main-record-08842-0-0.jpeg sha256=210ebb4dff683d4f4dbfce988257c42d3329aa6be85d33b5a4d91c97b8c32b9c -->
![Screenshot seen by Claude, record 8842](../assets/screenshots/main-record-08842-0-0.jpeg)

---

### 3180. Claude

*2026-12-26 22:46:20 IST · saved record 8843 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0975]`

<!-- copy line=8843 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet03.jpg"
}
```

---

### 3181. Tool result

*2026-12-26 22:46:20 IST · saved record 8844*

Tool: **Read** · call `[TOOL CALL 0975]`

<!-- image line=8844 part=0.0 file=main-record-08844-0-0.jpeg sha256=1e5ef61714c272a5254e3f33d49303b7fffde2bf03942c65515e8517fa43efde -->
![Screenshot seen by Claude, record 8844](../assets/screenshots/main-record-08844-0-0.jpeg)

---

### 3182. Claude

*2026-12-26 22:46:20 IST · saved record 8845 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0976]`

<!-- copy line=8845 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet04.jpg"
}
```

---

### 3183. Tool result

*2026-12-26 22:46:20 IST · saved record 8846*

Tool: **Read** · call `[TOOL CALL 0976]`

<!-- image line=8846 part=0.0 file=main-record-08846-0-0.jpeg sha256=6162417bf77084831d0b02eea10a4007a700718a8590bf304ba7acbc0a0b6528 -->
![Screenshot seen by Claude, record 8846](../assets/screenshots/main-record-08846-0-0.jpeg)

---

### 3184. Claude

*2026-12-26 22:46:21 IST · saved record 8847 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0977]`

<!-- copy line=8847 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet05.jpg"
}
```

---

### 3185. Tool result

*2026-12-26 22:46:21 IST · saved record 8848*

Tool: **Read** · call `[TOOL CALL 0977]`

<!-- image line=8848 part=0.0 file=main-record-08848-0-0.jpeg sha256=de6ccf89fde6fb8afe80c7c594bbaa0c1d4b28384d6989fe3b942bd420ac8861 -->
![Screenshot seen by Claude, record 8848](../assets/screenshots/main-record-08848-0-0.jpeg)

---

### 3186. Claude

*2026-12-26 22:46:33 IST · saved record 8858 · model claude-opus-5-6*

<!-- noreasoning line=8858 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3187. Claude

*2026-12-26 22:46:33 IST · saved record 8859 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8859 part=0 field="thinking" bytes=236 fenced=1 -->
```text
Three fixes are done: the two opening questions overlap, the growth table needs zooming in, and the claim that no growth is given across 2023-24 is wrong, since the page does give the two-year 76.3% figure. Next I'll take on the rest.


```

---

### 3188. Claude

*2026-12-26 22:46:33 IST · saved record 8860 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0978]`

<!-- copy line=8860 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet06.jpg"
}
```

---

### 3189. Tool result

*2026-12-26 22:46:33 IST · saved record 8861*

Tool: **Read** · call `[TOOL CALL 0978]`

<!-- image line=8861 part=0.0 file=main-record-08861-0-0.jpeg sha256=086fcfc3fd97fa5c0ca68066580a0abc002abd7b89f55b6d56cb9d8ad0be833c -->
![Screenshot seen by Claude, record 8861](../assets/screenshots/main-record-08861-0-0.jpeg)

---

### 3190. Claude

*2026-12-26 22:46:33 IST · saved record 8862 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0979]`

<!-- copy line=8862 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet07.jpg"
}
```

---

### 3191. Tool result

*2026-12-26 22:46:33 IST · saved record 8863*

Tool: **Read** · call `[TOOL CALL 0979]`

<!-- image line=8863 part=0.0 file=main-record-08863-0-0.jpeg sha256=876854dc3549712d5f5b1f303c928ca23ffaeb8c701433dc61c4358aa0dcb53a -->
![Screenshot seen by Claude, record 8863](../assets/screenshots/main-record-08863-0-0.jpeg)

---

### 3192. Claude

*2026-12-26 22:46:34 IST · saved record 8864 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0980]`

<!-- copy line=8864 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet08.jpg"
}
```

---

### 3193. Tool result

*2026-12-26 22:46:34 IST · saved record 8865*

Tool: **Read** · call `[TOOL CALL 0980]`

<!-- image line=8865 part=0.0 file=main-record-08865-0-0.jpeg sha256=60a643740337c32573ae88db1a0436cb2135e1fbd479c1e2646b19ba9b2cc257 -->
![Screenshot seen by Claude, record 8865](../assets/screenshots/main-record-08865-0-0.jpeg)

---

### 3194. Claude

*2026-12-26 22:46:34 IST · saved record 8866 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0981]`

<!-- copy line=8866 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet09.jpg"
}
```

---

### 3195. Tool result

*2026-12-26 22:46:34 IST · saved record 8867*

Tool: **Read** · call `[TOOL CALL 0981]`

<!-- image line=8867 part=0.0 file=main-record-08867-0-0.jpeg sha256=f66b8ba8cdc07475c7c3236a583a4bf411e3c9526e1e300d6ca09114ae2cdb3f -->
![Screenshot seen by Claude, record 8867](../assets/screenshots/main-record-08867-0-0.jpeg)

---

### 3196. Claude

*2026-12-26 22:46:35 IST · saved record 8868 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0982]`

<!-- copy line=8868 part=0 field="input-rest" bytes=139 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets1\\sheet10.jpg"
}
```

---

### 3197. Tool result

*2026-12-26 22:46:35 IST · saved record 8869*

Tool: **Read** · call `[TOOL CALL 0982]`

<!-- image line=8869 part=0.0 file=main-record-08869-0-0.jpeg sha256=6adb69e8abac6cc0b9bce7004b448d2fd29930244577f1c58504a68e5c4ed396 -->
![Screenshot seen by Claude, record 8869](../assets/screenshots/main-record-08869-0-0.jpeg)

---

### 3198. Claude

*2026-12-26 22:46:50 IST · saved record 8880 · model claude-opus-5-6*

<!-- noreasoning line=8880 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3199. Claude

*2026-12-26 22:46:50 IST · saved record 8881 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8881 part=0 field="thinking" bytes=305 fenced=1 -->
```text
The content checks out, and GitHub shows no profile photos or email addresses. Next I'll fix the first-pass issues: the "exactly as filed" wording overclaims, the 541px labels need to stay with their phones, the simulated-screen note should cover the whole phone scene, and one numbers-card label wraps.


```

---

### 3200. Claude

*2026-12-26 22:47:00 IST · saved record 8882 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0983]`

`command`:

<!-- copy line=8882 part=0 field="input:command" bytes=2871 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad
python -I - <<'EOF'
p='[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/gen.mjs'
s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r("L + 'top:360px'), text('s1-c'","L + 'top:290px'), text('s1-c'")
r("L + 'top:480px;color:#e4cee9'","L + 'top:510px;color:#e4cee9'")
r("{ t: 15.2, x: 30, y: 60, z: 1.7, d: 1.4 }, { t: 19.6, x: 40, y: 130, z: 1.25, d: 1.4 }","{ t: 15.2, x: 40, y: 70, z: 1.38, d: 1.4 }, { t: 19.6, x: 49, y: 110, z: 1.1, d: 1.4 }")
r("cam: [{ x: 40, y: 130, z: 1.25 }, { t: .8, x: 49, y: 150, z: 1.1, d: 1.2 }","cam: [{ x: 49, y: 110, z: 1.1 }, { t: .8, x: 49, y: 150, z: 1.1, d: 1.2 }")
r("cam: [{ x: 49, y: 60, z: 1.1 }], marks: [[39, 45.6, 56, 317, 976, 107, 'i'], [39, 45.6, 56, 477, 976, 107, 'a']]","cam: [{ x: 49, y: 60, z: 1.1 }, { t: 38, x: 40, y: 190, z: 1.4, d: 1.4 }], marks: [[39.6, 45.6, 52, 317, 750, 107, 'i'], [39.6, 45.6, 52, 477, 750, 107, 'a']]")
r("So it’s flagged, not corrected, and no growth is given across it.","So it’s flagged, not corrected, and no one-year growth uses it.")
r("Every doubt is listed in one place, before you rely on the numbers.","What to check is listed in one place, before you rely on the numbers.")
r("and you see the record exactly as it was filed.","and you see the record exactly as supplied.")
r("""<div class="mono s6-a" id="s6-a${i}" style="position:absolute;left:${X[i] - 40}px;top:${top + b * s + 10}px""","""<div class="mono s6-a" id="s6-a${i}" style="position:absolute;left:${X[i] - 40}px;top:${top + h * s + 14}px""")
r("text('s5-d', 16.6, 7.4,","text('s5-d', 1.4, 22.6,")
r("width:720px;top:560px;font-size:38px","width:760px;top:760px;font-size:38px")
r("top:${y + 34}px;width:900px","top:${y + 34}px;width:1100px")
open(p,'w',encoding='utf-8',newline='\n').write(s)
EOF
cd $S; node gen.mjs; grep -nE "across it|exactly as it was filed|Every doubt|simulated" "[PROJECT FOLDER]/brag-output/"*.md
bash hf.sh snapshot --at 8.5,17.5,22.5,133,197,206,254,260.5,275,291 --no-end -o $S/snaps2 > snap2.log 2>&1
export PATH="$PATH:[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin"; mkdir -p $S/sheets2; i=0; for f in $S/snaps2/frame-*.png; do cp "$f" $S/sheets2/$(printf %02d $i).png; i=$((i+1)); done; ffmpeg -v error -y -i $S/sheets2/%02d.png -vf "scale=960:-1,tile=2x5:padding=8" $S/sheets2/s.jpg; ls $S/sheets2 | wc -l
(time bash hf.sh render --start 20 --end 26 --quality draft --workers 2 --output $S/t2.mp4 > r2.log 2>&1) 2>&1 | grep real; tail -4 r2.log
(time bash hf.sh render --start 20 --end 26 --quality draft --workers 1 --output $S/t1.mp4 > r1.log 2>&1) 2>&1 | grep real; tail -4 r1.log
```

<!-- copy line=8882 part=0 field="input-rest" bytes=101 fenced=1 -->
```json
{
 "description": "Apply fixes, re-capture changed frames, time a short render",
 "timeout": 500000
}
```

---

### 3201. Claude

*2026-12-26 22:47:01 IST · saved record 8883 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0984]`

<!-- copy line=8883 part=0 field="input-rest" bytes=133 fenced=1 -->
```json
{
 "file_path": "[PRIVATE LOCAL PATH REDACTED]\\AppData\\Local\\Temp\\claude\\s\\[SESSION ID REDACTED]\\scratchpad\\sheets2\\s.jpg"
}
```

---

### 3202. Tool result

*2026-12-26 22:49:12 IST · saved record 8884*

Tool: **Bash** · call `[TOOL CALL 0983]`

<!-- copy line=8884 part=0.0 field="result" bytes=1655 fenced=1 -->
```text
total 295 { s1: 0, s2: 24, s3: 92, s4: 138, s5: 194, s6: 218, s7: 268 } sfx 12
[PROJECT FOLDER]/brag-output/brag-plan.md:72:Sequential/interaction: two simulated clicks
[PROJECT FOLDER]/brag-output/brag-plan.md:77:Sequential/interaction: two simulated clicks
[PROJECT FOLDER]/brag-output/brag-plan.md:82:Sequential/interaction: three simulated clicks
[PROJECT FOLDER]/brag-output/brag-plan.md:86:The first screen at 390 x 844, a tap on "See what needs verification", then the charts in one column. The caption says it is a simulated size, not a real phone.
[PROJECT FOLDER]/brag-output/composition-brief.md:45:5. On a phone size — 24s — first screen, one tap, one column, simulated size
11
real	1m21.636s
   1.5 MB · 6.0s video · rendered in 36.9s
   screenshot capture · hardware gpu · compile 8.9s · extract 3.7s · audio 5.9s · probe 3.8s · setup 7.8s · capture 15.6s · encode 0.1s · assemble 0.2s
   Keep editing by chatting with Framey in the HyperFrames desktop app → https://hyperframes.studio/studio/download?os=windows&src=cli
@hf-result {"version":1,"operation":"render","reference_background":{"kind":"solid","rgb":[25,40,57]}}
real	0m36.283s
   1.5 MB · 6.0s video · rendered in 30.0s
   screenshot capture · hardware gpu · compile 8.6s · extract 0.1s · audio 5.2s · probe 3.7s · setup 0.0s · capture 18.6s · encode 1.6s · assemble 0.2s
   Keep editing by chatting with Framey in the HyperFrames desktop app → https://hyperframes.studio/studio/download?os=windows&src=cli
@hf-result {"version":1,"operation":"render","reference_background":{"kind":"solid","rgb":[25,40,57]}}
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 3203. Tool result

*2026-12-26 22:49:12 IST · saved record 8885*

Tool: **Read** · call `[TOOL CALL 0984]`

<!-- image line=8885 part=0.0 file=main-record-08885-0-0.jpeg sha256=a02330418f72d3b07b8e7f177cde3ed6cf63bd7e65fd1044fbf6036e1157dab0 -->
![Screenshot seen by Claude, record 8885](../assets/screenshots/main-record-08885-0-0.jpeg)

---

### 3204. Automatic note (not typed by the user)

*2026-12-26 22:49:12 IST · saved record 8886*

<!-- copy line=8886 part=0 field="text" bytes=107 fenced=1 -->
```text
[Image: original 1928x2732, displayed at 1620x2296. Multiply coordinates by 1.19 to map to original image.]
```

---

### 3205. Claude

*2026-12-26 22:49:16 IST · saved record 8895 · model claude-opus-5-6*

<!-- noreasoning line=8895 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3206. Claude

*2026-12-26 22:49:16 IST · saved record 8896 · model claude-opus-5-6*

<!-- copy line=8896 part=0 field="text" bytes=160 fenced=0 -->
All ten fixes look right. Next is the required gate, then the full render if it passes. I'll use one worker, because memory is tight and two were barely faster.

---

### 3207. Claude

*2026-12-26 22:49:19 IST · saved record 8897 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0985]`

`command`:

<!-- copy line=8897 part=0 field="input:command" bytes=1003 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; cd $S; bash hf.sh check --json > check2.json 2> check2.err; python -I - <<'EOF'
import json,collections
s=open('[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/check2.json',encoding='utf-8').read(); d=json.loads(s[s.index('{'):])
print('ok',d['ok']); c=collections.Counter(); 
def w(o,p=''):
    if isinstance(o,dict):
        if 'code' in o and 'message' in o:
            c[(o.get('severity'),o['code'])]+=1
            if o.get('severity')!='info': print(p,o.get('severity'),o['code'],o.get('selector'),o['message'][:330])
            return
        for k,v in o.items(): w(v,p+'/'+k)
    elif isinstance(o,list):
        for v in o: w(v,p)
w(d); print(c); print({k:v for k,v in d['contrast'].items() if not isinstance(v,(list,dict))}); print({k:v for k,v in d['audio'].items() if not isinstance(v,(list,dict))} if isinstance(d['audio'],dict) else d['audio'])
EOF
```

<!-- copy line=8897 part=0 field="input-rest" bytes=70 fenced=1 -->
```json
{
 "description": "Re-run the composition check",
 "timeout": 300000
}
```

---

### 3208. Tool result

*2026-12-26 22:50:47 IST · saved record 8898*

Tool: **Bash** · call `[TOOL CALL 0985]`

<!-- copy line=8898 part=0.0 field="result" bytes=607 fenced=1 -->
```text
ok True
/craft/findings warning dead_stretch [data-composition-id] Nothing on screen changes for 3.94 s (26.59�30.53 s): start the next move within 3 s, or put data-hold on the element whose stillness is deliberate; see references/motion.md.
Counter({('info', 'hold_unverified'): 24, ('info', 'timeline_track_too_dense'): 7, ('info', 'content_overlap'): 3, ('warning', 'dead_stretch'): 1})
{'ok': True, 'errorCount': 0, 'warningCount': 0, 'infoCount': 0, 'enabled': True, 'checked': 10, 'passed': 10}
{'ok': True, 'errorCount': 0, 'warningCount': 0, 'infoCount': 0}
Shell cwd was reset to [PROJECT FOLDER]
```

---

### 3209. Claude

*2026-12-26 22:50:50 IST · saved record 8903 · model claude-opus-5-6*

<!-- noreasoning line=8903 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3210. Claude

*2026-12-26 22:50:50 IST · saved record 8904 · model claude-opus-5-6*

**Reasoning (as saved):**

<!-- copy line=8904 part=0 field="thinking" bytes=215 fenced=1 -->
```text
The gate passed with zero errors and all sampled contrast checks clean; the one warning is an intentional 4-second reading hold. I'm starting the render in the background and updating the plan and brief meanwhile.


```

---

### 3211. Claude

*2026-12-26 22:50:52 IST · saved record 8905 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0986]`

`command`:

<!-- copy line=8905 part=0 field="input:command" bytes=474 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; FREE=$(powershell -NoProfile -Command "[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1024)" | tr -d '\r'); W=1; [ "$FREE" -gt 2200 ] && W=2; echo "free ${FREE}MB workers $W"; time bash $S/hf.sh render --quality delivery --video-frame-format png --workers $W --output ../brag.mp4 > $S/render.log 2>&1; tail -5 $S/render.log; ls -la "[PROJECT FOLDER]/brag-output"
```

<!-- copy line=8905 part=0 field="input-rest" bytes=82 fenced=1 -->
```json
{
 "description": "Render the full 295-second video",
 "run_in_background": true
}
```

---

### 3212. Claude

*2026-12-26 22:50:52 IST · saved record 8906 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0987]`

<!-- copy line=8906 part=0 field="input-rest" bytes=63 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\brag-output\\brag-plan.md"
}
```

---

### 3213. Claude

*2026-12-26 22:50:52 IST · saved record 8907 · model claude-opus-5-6*

Tool call: **Read** · call `[TOOL CALL 0988]`

<!-- copy line=8907 part=0 field="input-rest" bytes=71 fenced=1 -->
```json
{
 "file_path": "[PROJECT FOLDER]\\brag-output\\composition-brief.md"
}
```

---

### 3214. Tool result

*2026-12-26 22:50:52 IST · saved record 8908*

Tool: **Bash** · call `[TOOL CALL 0986]`

<!-- copy line=8908 part=0.0 field="result" bytes=433 fenced=1 -->
```text
Command running in background with ID: b77qw7whx. Output is being written to: [PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\b77qw7whx.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
```

---

### 3215. Tool result

*2026-12-26 22:50:52 IST · saved record 8915*

Tool: **Read** · call `[TOOL CALL 0988]`

<!-- copy line=8915 part=0.0 field="result" bytes=3844 fenced=1 -->
```text
1	# Hyperframes Composition Brief: FileSure company story
2	
3	## Objective
4	A captioned project demonstration of about five minutes, for the people reviewing the take-home project.
5	
6	## Output
7	- Composition directory: `brag-output/composition/`
8	- Rendered video: `brag-output/brag.mp4`
9	- Format: landscape, 1920x1080, 30fps
10	- Duration: 295 seconds
11	
12	## Source Material
13	- Project root: this repository
14	- Primary files read: `index.html`, `src/styles/tokens.css`, `README.md`, `data/raw/filings.json`, and the live site
15	- Product name: FileSure company story (Tarangini Packaging Private Limited, a fictional company)
16	- Strongest line: "In 2024-25 it made ₹1.02 crore profit on ₹11.25 crore of revenue."
17	- Key UI moment: the year picker, charts and year panel
18	- Copy that must appear verbatim (scene 6):
19	  - "On a 390px phone, the missing-data sentence in the opening is cut off at the bottom of the first screen."
20	  - "Check the first screen at 320px, 360px, 375px and 390px."
21	  - "A correction to my last report: the missing-data sentence was below the first screen at all four phone widths, not only 390px."
22	
23	## Creative Direction
24	- Tone preset: polished
25	- Creative direction: calm, captioned project walkthrough
26	- Interpretation: long holds, soft crossfades, one caption at a time
27	- Hook: "Company filings are hard to read if you're not an accountant."
28	- Outro: "Every figure, back to its filing."
29	- Avoid: product-advert language, drawn or invented screens, claims of testing that did not happen, the author's personal details
30	
31	## Visual Identity
32	- Background: #f6eff8 and #ffffff; #192839 for the opening and the AI section
33	- Text: #192839, #545454
34	- Accent: #864d94; #a860b9 for large marks; #b26b00 for doubt
35	- Fonts: Geist and Geist Mono, from the project's own font files
36	- The site is shown in a plain frame with its address above it. No imitation browser controls
37	
38	## Storyboard
39	Use `brag-output/brag-plan.md` as the creative contract.
40	
41	1. Introduction — 24s — raw records, the question, the live site, "made up"
42	2. The financial story — 68s — quick answers, charts, 2019-20 loss, timeline
43	3. Missing and unusual — 46s — 2020-21 empty, 2023-24 flagged, no growth across them
44	4. Back to the source — 56s — doubts, source record, full list, repeated and revised filings
45	5. On a phone size — 24s — first screen, one tap, one column, simulated size
46	6. One real AI mistake — 50s — three quotes, four measured sizes, before and after
47	7. Checks, code and close — 27s — results, what was not tested, repository, addresses
48	
49	## Facts and where each comes from
50	
51	| On screen | Source |
52	|---|---|
53	| Figures, years, filing IDs | Live site and `data/raw/filings.json` |
54	| 158 unit tests, 74 data checks | Run on 26 December 2026 |
55	| 495 browser checks in Edge | `docs/RESPONSIVE_AND_ACCESSIBILITY.md`: 105 + 52 + 151 + 77 + 73 + 37 |
56	| Before: 944, 944, 918, 853px | Conversation export, message 952 |
57	| After: 541, 541, 515, 450px | Message 952, and measured again on the live site on 26 December 2026 |
58	| Conversations are redacted copies | `ai-chats/INDEX.md` |
59	
60	## Audio
61	- Audio role: warm bed, sparse accents
62	- Music: vol. 12, vol. 9, vol. 12, with crossfades
63	- Music cue guidance: bundled cue presets; site reveal at 10.93s
64	- Audio-reactive treatment: subtle; the halo behind the site window
65	- SFX: clicks on visible clicks, soft thuds on main scene changes
66	- Credit on screen: Music: Sascha Ende, ende.app (CC BY 4.0)
67	
68	## Hyperframes Instructions
69	Native Hyperframes conventions, one scene per file in `compositions/`, local assets only. `hyperframes check` must pass before render. Keep creation and rendering local.
70	
```

---

### 3216. Tool result

*2026-12-26 22:50:52 IST · saved record 8916*

Tool: **Read** · call `[TOOL CALL 0987]`

<!-- copy line=8916 part=0.0 field="result" bytes=5947 fenced=1 -->
```text
1	# Brag Plan: FileSure company story
2	
3	## What is this app?
4	One public page that turns a fictional company's 19 filing records into a story a first-time visitor can follow, and says plainly which numbers cannot be trusted yet.
5	
6	## The angle
7	A project demonstration, not an advert. Most demos hide the awkward data. This one is about the awkward data: a missing year, a figure that looks wrong, a filing listed twice. The page shows all of it and corrects none of it. The same honesty applies to the build, so the film includes one real AI mistake and what was not tested.
8	
9	## Source of the storyline
10	The approved demonstration outline, in the order the author asked for:
11	1. Introduction to the project and the live site
12	2. Financial story and year-by-year timeline
13	3. Missing year and unusual figures
14	4. Source filing traceability and data-quality explanations
15	5. Mobile layout
16	6. The genuine AI mistake and its correction
17	7. Project and GitHub conclusion
18	
19	## Hook (first 2-3 seconds)
20	The raw filing data scrolls behind one line: "Company filings are hard to read if you're not an accountant."
21	
22	## Key moments (the middle)
23	- 2020-21 is chosen and the page says "No figures", with an empty dashed slot in the chart
24	- 2023-24 is filed as ₹8.91 lakh between ₹6.38 crore and ₹11.25 crore, and is flagged, not fixed
25	- From a doubt, to its source, to the record exactly as filed
26	- "A correction to my last report": the AI mistake, quoted word for word
27	
28	## Outro / punchline
29	"Every figure, back to its filing." Then the two public addresses.
30	
31	## User flow worth showing
32	Read the headline → choose a year → open a doubt → open its source filing → find it in the full list.
33	
34	## Tone
35	- Preset: polished
36	- Creative direction: calm, captioned project walkthrough
37	- Interpretation: soft crossfades, long holds, few sounds, no jokes and no claims the project does not make
38	
39	## Format: landscape — 1920x1080, 30fps
40	## Duration: 295 seconds (`--duration` set by the author's request for about 5 minutes; Brag's default is 15 to 25)
41	
42	## Visual identity (from the project)
43	- Background: #f6eff8 (site's lavender tint), #ffffff, #192839 for the opening and the AI section
44	- Accent: #864d94, with #a860b9 for large marks and #b26b00 for "needs verification"
45	- Text: #192839, body #545454
46	- Display and body font: Geist; Geist Mono for filed data and addresses
47	- Strongest visual element: the year picker, charts and year panel
48	
49	## Share copy (draft)
50	A fictional company's 19 filings, turned into one page you can read, question and trace back to the source.
51	
52	## Audio direction
53	- Role: warm bed with sparse accents
54	- Music: Happy Beats / Business Moves vol. 12, then vol. 9, then vol. 12 (one track is shorter than the film)
55	- Music treatment: quiet throughout, long crossfades between tracks, lower under the AI section, fade at the end
56	- Music cue guidance: preset cue files read. Site reveal on the vol. 12 strong cue at 10.93s. Everything else follows reading time
57	- Audio-reactive treatment: subtle; the soft halo behind the site window follows the music level. No waveform
58	- SFX posture: sparse; a click only where the film shows a click, and a soft thud on the main scene changes
59	- Restraint rule: no sound without something visible causing it
60	- Narration: none. Captions carry the story
61	
62	## Storyboard
63	
64	Every product image is a capture of the live site at commit `c1e96a2`, including the state after each click. The scroll in scene 2 is a frame-by-frame recording. The cursor, camera moves and captions are added.
65	
66	### Scene 1 — Introduction — 24s
67	Raw records from `filings.json` move behind two short lines, then the live site rises into view. Captions name it as a take-home project with a made-up company, then point at the headline.
68	Transition mood: soft → Scene 2
69	
70	### Scene 2 — The financial story — 68s
71	The three quick answers. Charts scroll while the year panel stays in view. Cursor chooses 2019-20; the loss is shown hollow and below zero. Then the timeline, with one entry opened.
72	Sequential/interaction: two simulated clicks
73	Transition mood: soft → Scene 3
74	
75	### Scene 3 — What is missing, what looks wrong — 46s
76	Cursor chooses 2020-21, then 2023-24. The neighbouring years are marked. The comparison table refuses to compare.
77	Sequential/interaction: two simulated clicks
78	Transition mood: soft → Scene 4
79	
80	### Scene 4 — Back to the source — 56s
81	The list of doubts in three groups. One is opened, then its source S1239, then the full list. S1081 (listed twice) and S1171/S1166 (revised) are marked.
82	Sequential/interaction: three simulated clicks
83	Transition mood: soft → Scene 5
84	
85	### Scene 5 — On a phone size — 24s
86	The first screen at 390 x 844, a tap on "See what needs verification", then the charts in one column. The caption says it is a simulated size, not a real phone.
87	Transition mood: colour change → Scene 6
88	
89	### Scene 6 — One real AI mistake — 50s
90	Three quotes from the published conversation (`ai-chats/claude-code-main/12-phase-11-application-integration.md`, messages 816, 817 and 952). Then the four measured screen sizes, before and after the fix.
91	Framing: Claude reported the 390px problem itself, but understated it. The author did not accept it and asked for four sizes. The film does not say the author found it.
92	Transition mood: soft → Scene 7
93	
94	### Scene 7 — Checks, code and close — 27s
95	What passed, what was not tested, the public repository, and the closing line with addresses and the music credit.
96	
97	**Music mood for this video:** warm, steady, quiet
98	**Audio summary:** a low, steady bed with a handful of clicks, dropping back for the AI section and fading under the final addresses
99	
```

---

### 3217. Claude

*2026-12-26 22:50:54 IST · saved record 8919 · model claude-opus-5-6*

<!-- noreasoning line=8919 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3218. Claude

*2026-12-26 22:50:58 IST · saved record 8920 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0989]`

`command`:

<!-- copy line=8920 part=0 field="input:command" bytes=1455 fenced=1 -->
```bash
python -I - <<'EOF'
b='[PROJECT FOLDER]/brag-output/'
def ed(f,prs):
    s=open(b+f,encoding='utf-8',newline='').read()
    for x,y in prs:
        assert s.count(x)==1,x; s=s.replace(x,y)
    open(b+f,'w',encoding='utf-8',newline='').write(s)
ed('brag-plan.md',[("to the record exactly as filed","to the record exactly as supplied"),
("The author did not accept it and asked for four sizes.","The author held the commit and asked for four sizes."),
("The caption says it is a simulated size, not a real phone.","A line on screen for the whole scene says it is a simulated size, not a real phone."),
("The comparison table refuses to compare.","The comparison table gives no one-year growth into or out of them. (The page does give a two-year change, 2022-23 to 2024-25, so the caption says \"one-year\".)")])
ed('composition-brief.md',[("2023-24 flagged, no growth across them","2023-24 flagged, no one-year growth into or out of either"),("local assets only.","local images, video, fonts and sound; GSAP loads from its CDN.")])
open(b+'share-copy.txt','w',encoding='utf-8',newline='\n').write("A fictional company's 19 filings, turned into one page you can read, question and trace back to the source.\n")
EOF
cd "[PROJECT FOLDER]"; git status --short; tail -c 400 [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/render.log; du -sh brag-output; grep -n "" .gitignore | head -40; cat eslint.config.js | head -20
```

<!-- copy line=8920 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "description": "Update Brag notes, add share copy, check repo state"
}
```

---

### 3219. Tool result

*2026-12-26 22:51:00 IST · saved record 8927*

Tool: **Bash** · call `[TOOL CALL 0989]`

<!-- copy line=8927 part=0.0 field="result" bytes=1497 fenced=1 -->
```text
 M PROJECT_PROGRESS.md
 M README.md
 M docs/ACCEPTANCE_CRITERIA.md
 M docs/ASSIGNMENT_COMPLIANCE.md
 M docs/DEPLOYMENT.md
 M docs/FINAL_QA_CHECKLIST.md
 M docs/PERFORMANCE_REPORT.md
 M docs/PRODUCT_REQUIREMENTS.md
 M docs/REFERENCE_ANALYSIS.md
 M docs/RESPONSIVE_AND_ACCESSIBILITY.md
 M docs/SECURITY_AND_PRIVACY_AUDIT.md
 M docs/TECHNICAL_ARCHITECTURE.md
 M docs/UX_ARCHITECTURE.md
?? brag-output/

◆  Rendering composition → [PROJECT FOLDER]\brag-output\brag.mp4
   30fps · delivery · 1 workers
   GPU: browser GPU (auto-detect)

Checking browser...
Browser: cache
  █░░░░░░░░░░░░░░░░░░░░░░░░  5%  Compiling composition
@hf-progress {"code":"compile","pct":5}
16M	brag-output
1:# Dependencies and build output
2:node_modules
3:dist
4:coverage
5:*.tsbuildinfo
6:
7:# Environment files and local settings
8:.env
9:.env.*
10:.claude/settings.local.json
11:.vercel
12:
13:# Temporary files
14:*.log
15:*.tmp
16:__pycache__/
17:.DS_Store
18:Thumbs.db
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  { files: ['src/**', 'tests/**'], languageOptions: { globals: globals.browser } },
  { files: ['scripts/**'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
)
```

---

### 3220. Claude

*2026-12-26 22:51:02 IST · saved record 8929 · model claude-opus-5-6*

<!-- noreasoning line=8929 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3221. Claude

*2026-12-26 22:51:02 IST · saved record 8930 · model claude-opus-5-6*

<!-- copy line=8930 part=0 field="text" bytes=234 fenced=0 -->
The full render is running, and I'll be notified when it finishes, likely in 15 to 20 minutes at the measured speed. Then I'll set the poster frame and inspect the finished MP4 itself: frames, captions, sound, duration and resolution.

---

### 3222. User

*2026-12-26 22:55:33 IST · saved record 8933*

<!-- copy line=8933 part=0 field="text" bytes=947 fenced=1 -->
```text


<pasted_content id="99dc">
Prioritize completing the FileSure video as quickly as possible.

The full render is already running. Do not restart it, change the composition, or make unnecessary improvements.

1. Let the current render finish.
2. Skip optional poster-frame styling if it adds significant time. Use a suitable existing frame.
3. Perform only essential final checks: video opens, correct duration, resolution, captions readable, audio works, and no private information is visible.
4. Do not run redundant frame-by-frame inspections or regenerate assets unnecessarily.
5. If the video passes these checks, immediately provide the final MP4 path and a concise completion report.
6. If something genuinely breaks, fix only that issue and rerender only if necessary.

**Target: finish within the current render estimate plus 5 minutes. Do not sacrifice basic video quality or correctness just to save time.**
</pasted_content id="99dc">

```

---

### 3223. Claude

*2026-12-26 22:55:41 IST · saved record 8938 · model claude-opus-5-6*

<!-- noreasoning line=8938 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3224. Claude

*2026-12-26 22:55:41 IST · saved record 8939 · model claude-opus-5-6*

<!-- copy line=8939 part=0 field="text" bytes=247 fenced=0 -->
Understood. The render keeps going untouched, and I'll skip baking in the poster frame because that means re-encoding the whole film. While it runs, I'm preparing one short script for the essential checks so it can start the moment the file lands.

---

### 3225. Claude

*2026-12-26 22:55:49 IST · saved record 8940 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0990]`

`command`:

<!-- copy line=8940 part=0 field="input:command" bytes=2099 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; tr '\r' '\n' < $S/render.log | grep -oE '"code":"[a-z_]+","pct":[0-9]+[^}]*' | tail -2; tr '\r' '\n' < $S/render.log | grep -v '^@hf' | tail -2; date +%H:%M:%S; ls -la --time-sync $S/render.log 2>/dev/null; stat -c '%y started/updated %n' $S/render.log; cat > $S/final.sh <<'EOF'
export PATH="$PATH:[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin"
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; V="[PROJECT FOLDER]/brag-output/brag.mp4"; F=$S/final; mkdir -p $F
ffprobe -v error -show_entries format=duration,size,bit_rate:format_tags:stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt,sample_rate,channels,duration -of default=nw=1 "$V"
# whole file decodes, plus black/frozen/silent stretches and loudness, all in one pass
( ffmpeg -hide_banner -nostats -v info -i "$V" -vf "scale=480:-2,blackdetect=d=0.4:pix_th=0.04" -af "silencedetect=n=-50dB:d=1.5,ebur128=peak=true" -f null - > $F/decode.txt 2>&1; echo "decode exit $?" >> $F/decode.txt ) &
# one settled frame per caption group, taken from the finished file
i=0; for t in 3 8.5 17.5 22.5 28 42 53 62 68 87 98 103 112 119 127 133 141 155.2 165.2 170 177 183 190 197 206 216 221 227 248 254 260.5 265 275 279 283 291; do printf -v n %02d $i; ffmpeg -v error -y -ss $t -i "$V" -frames:v 1 -vf "scale=960:-1" $F/$n.png; i=$((i+1)); done
ffmpeg -v error -y -i $F/%02d.png -vf "tile=3x4:padding=8" $F/sheet%d.jpg
ffmpeg -v error -y -ss 291 -i "$V" -frames:v 1 -q:v 2 "[PROJECT FOLDER]/brag-output/brag.jpg"
wait; grep -E "black_start|silence_|decode exit|Error|error|I:|LRA:|Peak:" $F/decode.txt; ls $F | wc -l
cd "[PROJECT FOLDER]"; git status --short -- src tests scripts data public ai-chats package.json package-lock.json index.html vite.config.ts eslint.config.js vercel.json | wc -l; git log --oneline -1; sha256sum data/raw/filings.json | cut -c1-8
EOF
bash -n $S/final.sh && echo script ok
```

<!-- copy line=8940 part=0 field="input-rest" bytes=82 fenced=1 -->
```json
{
 "description": "Read render progress once and prepare the final check script"
}
```

---

### 3226. Tool result

*2026-12-26 22:55:52 IST · saved record 8947*

Tool: **Bash** · call `[TOOL CALL 0990]`

<!-- copy line=8947 part=0.0 field="result" bytes=458 fenced=1 -->
```text
"code":"start_browsers","pct":25
"code":"start_browsers","pct":25
  ████████████░░░░░░░░░░░░░  48%  Streaming frame 3170/8850
  ████████████░░░░░░░░░░░░░  48%  Streaming frame 3173/8850
22:55:51
2026-12-26 22:55:51.195501500 +0530 started/updated [PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad/render.log
script ok
```

---

### 3227. Claude

*2026-12-26 22:55:55 IST · saved record 8950 · model claude-opus-5-6*

<!-- noreasoning line=8950 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3228. Claude

*2026-12-26 22:55:56 IST · saved record 8951 · model claude-opus-5-6*

Tool call: **Bash** · call `[TOOL CALL 0991]`

`command`:

<!-- copy line=8951 part=0 field="input:command" bytes=225 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; stat -c 'log created %w' $S/render.log; tr '\r' '\n' < $S/render.log | grep -oE 'frame [0-9]+/8850' | tail -1; date '+now %H:%M:%S'
```

<!-- copy line=8951 part=0 field="input-rest" bytes=61 fenced=1 -->
```json
{
 "description": "Work out the render speed and time left"
}
```

---

### 3229. Tool result

*2026-12-26 22:55:57 IST · saved record 8952*

Tool: **Bash** · call `[TOOL CALL 0991]`

<!-- copy line=8952 part=0.0 field="result" bytes=76 fenced=1 -->
```text
log created 2026-12-26 22:50:53.948539000 +0530
frame 3238/8850
now 22:55:57
```

---

### 3230. Claude

*2026-12-26 22:56:00 IST · saved record 8954 · model claude-opus-5-6*

<!-- noreasoning line=8954 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3231. Claude

*2026-12-26 22:56:00 IST · saved record 8955 · model claude-opus-5-6*

<!-- copy line=8955 part=0 field="text" bytes=473 fenced=0 -->
The render is at frame 3,238 of 8,850 after 5 minutes, running at about 11 frames per second. It should finish at about 23:05 (it's 22:56 now), with the checks taking a minute or two after that.

I haven't restarted or changed anything. The check script is ready and covers only your list: the file opens and plays through, duration, resolution, captions, audio and private information. I'll run it as soon as the render finishes, then send you the path and a short report.

---

### 3232. Automatic note (not typed by the user)

*2026-12-26 22:56:10 IST · saved record 8958*

<!-- copy line=8958 part=0 field="text" bytes=217 fenced=1 -->
```text
<local-command-caveat>The command below was run directly in Claude Code, not sent to you as a request, and its output goes straight to the user. It's recorded here as context for later messages.</local-command-caveat>
```

---

### 3233. User command and its output

*2026-12-26 22:56:10 IST · saved record 8959*

<!-- copy line=8959 part=0 field="text" bytes=136 fenced=1 -->
```text
<command-name>/model</command-name>
            <command-message>model</command-message>
            <command-args>sonnet</command-args>
```

---

### 3234. User command and its output

*2026-12-26 22:56:10 IST · saved record 8960*

<!-- copy line=8960 part=0 field="text" bytes=77 fenced=1 -->
```text
<local-command-stdout>Set model to `claude-sonnet-5-6`</local-command-stdout>
```

---

### 3235. Automatic notification (not typed by the user)

*2026-12-26 23:02:38 IST · saved record 8961*

<!-- copy line=8961 part=0 field="text" bytes=387 fenced=1 -->
```text
<task-notification>
<task-id>b77qw7whx</task-id>
<tool-use-id>[TOOL CALL 0986]</tool-use-id>
<output-file>[PRIVATE LOCAL PATH REDACTED]\AppData\Local\Temp\claude\[SESSION ID REDACTED]\[SESSION ID REDACTED]\tasks\b77qw7whx.output</output-file>
<status>completed</status>
<summary>Background command "Render the full 295-second video" completed (exit code 0)</summary>
</task-notification>
```

---

### 3236. Claude

*2026-12-26 23:02:45 IST · saved record 8987 · model claude-sonnet-5-6*

<!-- noreasoning line=8987 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 3237. Claude

*2026-12-26 23:02:45 IST · saved record 8988 · model claude-sonnet-5-6*

<!-- copy line=8988 part=0 field="text" bytes=77 fenced=0 -->
The render finished, so I'm running the prepared checks on the finished file.

---

### 3238. Claude

*2026-12-26 23:02:46 IST · saved record 8989 · model claude-sonnet-5-6*

Tool call: **Bash** · call `[TOOL CALL 0992]`

`command`:

<!-- copy line=8989 part=0 field="input:command" bytes=202 fenced=1 -->
```bash
S=[PRIVATE LOCAL PATH REDACTED]/AppData/Local/Temp/claude/s/[SESSION ID REDACTED]/scratchpad; tr '\r' '\n' < $S/render.log | grep -v '^@hf-progress' | grep -v Streaming | tail -12; time bash $S/final.sh
```

<!-- copy line=8989 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "description": "Run the essential checks on the finished MP4",
 "timeout": 600000
}
```

---

### 3239. Tool result

*2026-12-26 23:03:08 IST · saved record 8990*

Tool: **Bash** · call `[TOOL CALL 0992]`

<!-- copy line=8990 part=0.0 field="result" bytes=2306 fenced=1 -->
```text
<persisted-output>
Output too large (503.2KB). Full output saved to: [PRIVATE LOCAL PATH REDACTED]\.claude\projects\[PROJECT FOLDER]\[SESSION ID REDACTED]\tool-results\blrka4gls.txt

Preview (first 2KB):
[INFO] streaming-encode gate {"renderJobId":"[IDENTIFIER REDACTED]","enabled":true,"reason":"single_worker","configFlag":true,"durationCapEnabled":false,"outputFormat":"mp4","workerCount":1,"durationSeconds":295,"maxDurationSeconds":240}
  ██████████████████████░░░  90%  Encoding frame 8810/8850
  ██████████████████████░░░  90%  Encoding frame 8850/8850
  ██████████████████████░░░  90%  Assembling final video
  ████████████████████████░  99%  Assembling final video
  █████████████████████████  100%  Render complete

◇  [PROJECT FOLDER]\brag-output\brag.mp4
   55.6 MB · 4m 55.0s video · rendered in 11m 39.6s
   screenshot capture · hardware gpu · compile 10.5s · extract 4.8s · audio 10.1s · probe 3.8s · setup 0.0s · capture 11m 23.2s · encode (during capture) 11m 23.2s · assemble 0.6s
   Keep editing by chatting with Framey in the HyperFrames desktop app → https://hyperframes.studio/studio/download?os=windows&src=cli
@hf-result {"version":1,"operation":"render","reference_background":{"kind":"solid","rgb":[25,40,57]}}
codec_name=h264
width=1920
height=1080
pix_fmt=yuv420p
r_frame_rate=30/1
duration=295.000000
nb_frames=8850
codec_name=aac
sample_rate=48000
channels=2
r_frame_rate=0/0
duration=295.000000
nb_frames=13830
duration=295.000000
size=58256936
bit_rate=1579849
TAG:major_brand=isom
TAG:minor_version=512
TAG:compatible_brands=isomiso2avc1mp41
TAG:hyperframes_version=0.10.75
TAG:hyperframes_renderer=hyperframes
TAG:encoder=Lavf63.16.100
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.0999792  TARGET:-23 LUFS    M:-120.7 S:-120.7     I: -70.0 LUFS       LRA:   0.0 LU  FTPK: -35.6 -35.9 dBFS  TPK: -35.6 -35.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.199979   TARGET:-23 LUFS    M:-120.7 S:-120.7     I: -70.0 LUFS       LRA:   0.0 LU  FTPK: -28.5 -29.2 dBFS  TPK: -28.5 -29.2 dBFS
...
</persisted-output>
```

**Full output**, from the separately saved file [blrka4gls.txt](../assets/tool-outputs/blrka4gls.txt):

<!-- copy line=8990 part=0.0 field="saved-output:blrka4gls.txt" bytes=515238 fenced=1 -->
```text
[INFO] streaming-encode gate {"renderJobId":"[IDENTIFIER REDACTED]","enabled":true,"reason":"single_worker","configFlag":true,"durationCapEnabled":false,"outputFormat":"mp4","workerCount":1,"durationSeconds":295,"maxDurationSeconds":240}
  ██████████████████████░░░  90%  Encoding frame 8810/8850
  ██████████████████████░░░  90%  Encoding frame 8850/8850
  ██████████████████████░░░  90%  Assembling final video
  ████████████████████████░  99%  Assembling final video
  █████████████████████████  100%  Render complete

◇  [PROJECT FOLDER]\brag-output\brag.mp4
   55.6 MB · 4m 55.0s video · rendered in 11m 39.6s
   screenshot capture · hardware gpu · compile 10.5s · extract 4.8s · audio 10.1s · probe 3.8s · setup 0.0s · capture 11m 23.2s · encode (during capture) 11m 23.2s · assemble 0.6s
   Keep editing by chatting with Framey in the HyperFrames desktop app → https://hyperframes.studio/studio/download?os=windows&src=cli
@hf-result {"version":1,"operation":"render","reference_background":{"kind":"solid","rgb":[25,40,57]}}
codec_name=h264
width=1920
height=1080
pix_fmt=yuv420p
r_frame_rate=30/1
duration=295.000000
nb_frames=8850
codec_name=aac
sample_rate=48000
channels=2
r_frame_rate=0/0
duration=295.000000
nb_frames=13830
duration=295.000000
size=58256936
bit_rate=1579849
TAG:major_brand=isom
TAG:minor_version=512
TAG:compatible_brands=isomiso2avc1mp41
TAG:hyperframes_version=0.10.75
TAG:hyperframes_renderer=hyperframes
TAG:encoder=Lavf63.16.100
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.0999792  TARGET:-23 LUFS    M:-120.7 S:-120.7     I: -70.0 LUFS       LRA:   0.0 LU  FTPK: -35.6 -35.9 dBFS  TPK: -35.6 -35.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.199979   TARGET:-23 LUFS    M:-120.7 S:-120.7     I: -70.0 LUFS       LRA:   0.0 LU  FTPK: -28.5 -29.2 dBFS  TPK: -28.5 -29.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.299979   TARGET:-23 LUFS    M:-120.7 S:-120.7     I: -70.0 LUFS       LRA:   0.0 LU  FTPK: -27.0 -27.4 dBFS  TPK: -27.0 -27.4 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.399979   TARGET:-23 LUFS    M: -38.1 S:-120.7     I: -38.1 LUFS       LRA:   0.0 LU  FTPK: -31.5 -31.0 dBFS  TPK: -27.0 -27.4 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.499979   TARGET:-23 LUFS    M: -34.9 S:-120.7     I: -36.2 LUFS       LRA:   0.0 LU  FTPK: -17.8 -19.0 dBFS  TPK: -17.8 -19.0 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.599979   TARGET:-23 LUFS    M: -29.5 S:-120.7     I: -32.7 LUFS       LRA:   0.0 LU  FTPK: -14.4 -15.2 dBFS  TPK: -14.4 -15.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.699979   TARGET:-23 LUFS    M: -28.4 S:-120.7     I: -31.2 LUFS       LRA:   0.0 LU  FTPK: -18.5 -18.9 dBFS  TPK: -14.4 -15.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.799979   TARGET:-23 LUFS    M: -28.5 S:-120.7     I: -30.5 LUFS       LRA:   0.0 LU  FTPK: -28.7 -31.3 dBFS  TPK: -14.4 -15.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.899979   TARGET:-23 LUFS    M: -28.4 S:-120.7     I: -30.1 LUFS       LRA:   0.0 LU  FTPK: -13.8 -13.9 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 0.999979   TARGET:-23 LUFS    M: -29.6 S:-120.7     I: -30.0 LUFS       LRA:   0.0 LU  FTPK: -15.9 -16.8 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.099979   TARGET:-23 LUFS    M: -29.6 S:-120.7     I: -29.9 LUFS       LRA:   0.0 LU  FTPK: -23.0 -23.8 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.199979   TARGET:-23 LUFS    M: -29.6 S:-120.7     I: -29.9 LUFS       LRA:   0.0 LU  FTPK: -30.2 -31.0 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.299979   TARGET:-23 LUFS    M: -28.6 S:-120.7     I: -29.8 LUFS       LRA:   0.0 LU  FTPK: -15.0 -15.4 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.399979   TARGET:-23 LUFS    M: -29.7 S:-120.7     I: -29.7 LUFS       LRA:   0.0 LU  FTPK: -25.9 -25.4 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.499979   TARGET:-23 LUFS    M: -31.2 S:-120.7     I: -29.8 LUFS       LRA:   0.0 LU  FTPK: -28.0 -31.2 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.599979   TARGET:-23 LUFS    M: -29.0 S:-120.7     I: -29.8 LUFS       LRA:   0.0 LU  FTPK: -14.7 -16.2 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.699979   TARGET:-23 LUFS    M: -27.2 S:-120.7     I: -29.5 LUFS       LRA:   0.0 LU  FTPK: -13.9 -15.2 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.799979   TARGET:-23 LUFS    M: -26.8 S:-120.7     I: -29.3 LUFS       LRA:   0.0 LU  FTPK: -22.6 -21.8 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.899979   TARGET:-23 LUFS    M: -26.5 S:-120.7     I: -29.1 LUFS       LRA:   0.0 LU  FTPK: -25.6 -24.3 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 1.999979   TARGET:-23 LUFS    M: -26.7 S:-120.7     I: -28.9 LUFS       LRA:   0.0 LU  FTPK: -15.2 -16.8 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.099979   TARGET:-23 LUFS    M: -29.3 S:-120.7     I: -28.9 LUFS       LRA:   0.0 LU  FTPK: -24.7 -25.4 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.199979   TARGET:-23 LUFS    M: -29.9 S:-120.7     I: -29.0 LUFS       LRA:   0.0 LU  FTPK: -16.8 -16.9 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.299979   TARGET:-23 LUFS    M: -29.6 S:-120.7     I: -29.0 LUFS       LRA:   0.0 LU  FTPK: -22.9 -22.7 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.399979   TARGET:-23 LUFS    M: -29.7 S:-120.7     I: -29.0 LUFS       LRA:   0.0 LU  FTPK: -19.0 -18.8 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.499979   TARGET:-23 LUFS    M: -29.1 S:-120.7     I: -29.0 LUFS       LRA:   0.0 LU  FTPK: -19.5 -20.8 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.599979   TARGET:-23 LUFS    M: -29.0 S:-120.7     I: -29.0 LUFS       LRA:   0.0 LU  FTPK: -17.7 -19.4 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.699979   TARGET:-23 LUFS    M: -29.0 S:-120.7     I: -29.0 LUFS       LRA:   0.0 LU  FTPK: -23.6 -23.4 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.799979   TARGET:-23 LUFS    M: -26.8 S:-120.7     I: -28.9 LUFS       LRA:   0.0 LU  FTPK: -14.1 -15.0 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.899979   TARGET:-23 LUFS    M: -27.1 S:-120.7     I: -28.8 LUFS       LRA:   0.0 LU  FTPK: -21.9 -20.2 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 2.999979   TARGET:-23 LUFS    M: -27.7 S: -29.0     I: -28.8 LUFS       LRA:  20.0 LU  FTPK: -30.8 -31.3 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.099979   TARGET:-23 LUFS    M: -26.6 S: -28.7     I: -28.7 LUFS       LRA:  20.2 LU  FTPK: -14.4 -14.6 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.199979   TARGET:-23 LUFS    M: -28.2 S: -28.5     I: -28.7 LUFS       LRA:  20.2 LU  FTPK: -16.4 -17.0 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.299979   TARGET:-23 LUFS    M: -28.3 S: -28.4     I: -28.6 LUFS       LRA:  20.2 LU  FTPK: -24.7 -24.1 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.399979   TARGET:-23 LUFS    M: -28.3 S: -28.4     I: -28.6 LUFS       LRA:   0.6 LU  FTPK: -35.4 -30.6 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.499979   TARGET:-23 LUFS    M: -29.3 S: -28.3     I: -28.7 LUFS       LRA:   0.7 LU  FTPK: -15.4 -16.0 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.599979   TARGET:-23 LUFS    M: -30.7 S: -28.6     I: -28.7 LUFS       LRA:   0.7 LU  FTPK: -26.3 -26.3 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.699979   TARGET:-23 LUFS    M: -30.9 S: -28.7     I: -28.8 LUFS       LRA:   0.7 LU  FTPK: -15.4 -16.0 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.799979   TARGET:-23 LUFS    M: -29.3 S: -28.5     I: -28.8 LUFS       LRA:   0.7 LU  FTPK: -23.9 -24.0 dBFS  TPK: -13.8 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.899979   TARGET:-23 LUFS    M: -27.4 S: -28.2     I: -28.7 LUFS       LRA:   0.8 LU  FTPK: -13.6 -14.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 3.999979   TARGET:-23 LUFS    M: -27.0 S: -28.2     I: -28.7 LUFS       LRA:   0.8 LU  FTPK: -22.5 -22.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.099979   TARGET:-23 LUFS    M: -27.0 S: -28.3     I: -28.6 LUFS       LRA:   0.8 LU  FTPK: -23.3 -23.3 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.199979   TARGET:-23 LUFS    M: -26.5 S: -28.1     I: -28.5 LUFS       LRA:   0.8 LU  FTPK: -14.7 -14.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.299979   TARGET:-23 LUFS    M: -29.0 S: -28.2     I: -28.6 LUFS       LRA:   0.8 LU  FTPK: -25.2 -25.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.399979   TARGET:-23 LUFS    M: -29.2 S: -28.2     I: -28.6 LUFS       LRA:   0.5 LU  FTPK: -15.9 -16.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.499979   TARGET:-23 LUFS    M: -27.7 S: -28.0     I: -28.5 LUFS       LRA:   0.6 LU  FTPK: -17.0 -17.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.599979   TARGET:-23 LUFS    M: -27.8 S: -27.9     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -16.7 -16.8 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.699979   TARGET:-23 LUFS    M: -27.5 S: -28.3     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -19.0 -21.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.799979   TARGET:-23 LUFS    M: -27.5 S: -28.3     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -14.5 -15.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.899979   TARGET:-23 LUFS    M: -29.2 S: -28.3     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -25.6 -25.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 4.999979   TARGET:-23 LUFS    M: -27.2 S: -28.0     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -14.2 -14.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.099979   TARGET:-23 LUFS    M: -27.1 S: -28.0     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -20.3 -21.1 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.199979   TARGET:-23 LUFS    M: -27.5 S: -28.0     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -14.3 -15.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.299979   TARGET:-23 LUFS    M: -27.4 S: -28.1     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -21.4 -22.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.399979   TARGET:-23 LUFS    M: -29.2 S: -28.0     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -15.1 -15.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.499979   TARGET:-23 LUFS    M: -29.6 S: -28.0     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -23.6 -25.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.599979   TARGET:-23 LUFS    M: -29.7 S: -28.1     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -16.4 -16.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.699979   TARGET:-23 LUFS    M: -28.4 S: -28.0     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -15.9 -16.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.799979   TARGET:-23 LUFS    M: -30.5 S: -28.4     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -27.1 -27.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.899979   TARGET:-23 LUFS    M: -30.2 S: -28.4     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -14.8 -16.3 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 5.999979   TARGET:-23 LUFS    M: -28.4 S: -28.2     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -16.5 -16.8 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.099979   TARGET:-23 LUFS    M: -27.3 S: -28.1     I: -28.5 LUFS       LRA:   0.7 LU  FTPK: -15.6 -15.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.199979   TARGET:-23 LUFS    M: -26.8 S: -28.2     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -24.4 -24.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.299979   TARGET:-23 LUFS    M: -26.9 S: -28.2     I: -28.4 LUFS       LRA:   0.7 LU  FTPK: -14.5 -15.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.399979   TARGET:-23 LUFS    M: -27.4 S: -28.1     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -22.2 -22.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.499979   TARGET:-23 LUFS    M: -30.0 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -26.7 -27.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.599979   TARGET:-23 LUFS    M: -29.9 S: -28.1     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -15.2 -15.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.699979   TARGET:-23 LUFS    M: -29.8 S: -28.1     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -17.9 -17.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.799979   TARGET:-23 LUFS    M: -29.7 S: -28.1     I: -28.5 LUFS       LRA:   0.6 LU  FTPK: -23.0 -22.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.899979   TARGET:-23 LUFS    M: -28.7 S: -28.4     I: -28.5 LUFS       LRA:   0.6 LU  FTPK: -19.4 -21.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 6.999979   TARGET:-23 LUFS    M: -28.8 S: -28.4     I: -28.5 LUFS       LRA:   0.6 LU  FTPK: -17.7 -18.1 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.099979   TARGET:-23 LUFS    M: -27.9 S: -28.2     I: -28.5 LUFS       LRA:   0.6 LU  FTPK: -14.0 -14.7 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.199979   TARGET:-23 LUFS    M: -26.6 S: -28.1     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -14.0 -16.3 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.299979   TARGET:-23 LUFS    M: -27.2 S: -28.1     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -24.6 -24.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.399979   TARGET:-23 LUFS    M: -27.2 S: -28.1     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -15.3 -15.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.499979   TARGET:-23 LUFS    M: -27.2 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -20.4 -20.3 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.599979   TARGET:-23 LUFS    M: -28.3 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -15.9 -16.7 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.699979   TARGET:-23 LUFS    M: -28.2 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -25.6 -25.1 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.799979   TARGET:-23 LUFS    M: -28.6 S: -28.3     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -15.8 -16.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.899979   TARGET:-23 LUFS    M: -29.3 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -21.7 -22.3 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 7.999979   TARGET:-23 LUFS    M: -31.3 S: -28.6     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -26.6 -26.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.099979   TARGET:-23 LUFS    M: -30.0 S: -28.6     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -15.7 -16.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.199979   TARGET:-23 LUFS    M: -28.0 S: -28.3     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -14.4 -15.1 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.299979   TARGET:-23 LUFS    M: -27.3 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -16.9 -16.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.399979   TARGET:-23 LUFS    M: -26.7 S: -28.3     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -23.4 -22.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.499979   TARGET:-23 LUFS    M: -26.7 S: -28.2     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -14.2 -14.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.599979   TARGET:-23 LUFS    M: -27.7 S: -28.1     I: -28.3 LUFS       LRA:   0.6 LU  FTPK: -21.4 -22.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.699979   TARGET:-23 LUFS    M: -29.3 S: -28.3     I: -28.4 LUFS       LRA:   0.6 LU  FTPK: -26.7 -26.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.799979   TARGET:-23 LUFS    M: -26.3 S: -27.7     I: -28.3 LUFS       LRA:   0.6 LU  FTPK: -14.7 -14.3 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.899979   TARGET:-23 LUFS    M: -25.5 S: -27.5     I: -28.3 LUFS       LRA:   0.6 LU  FTPK: -17.3 -15.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 8.999979   TARGET:-23 LUFS    M: -24.7 S: -27.4     I: -28.2 LUFS       LRA:   0.6 LU  FTPK: -18.2 -17.7 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.099979   TARGET:-23 LUFS    M: -24.2 S: -27.6     I: -28.1 LUFS       LRA:   0.9 LU  FTPK: -18.4 -18.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.199979   TARGET:-23 LUFS    M: -25.5 S: -27.5     I: -28.1 LUFS       LRA:   1.0 LU  FTPK: -15.0 -16.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.299979   TARGET:-23 LUFS    M: -25.0 S: -27.2     I: -28.0 LUFS       LRA:   1.1 LU  FTPK: -14.1 -14.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.399979   TARGET:-23 LUFS    M: -24.9 S: -27.0     I: -28.0 LUFS       LRA:   1.1 LU  FTPK: -14.7 -15.1 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.499979   TARGET:-23 LUFS    M: -25.2 S: -26.9     I: -27.9 LUFS       LRA:   1.1 LU  FTPK: -22.6 -20.5 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.599979   TARGET:-23 LUFS    M: -25.5 S: -26.9     I: -27.9 LUFS       LRA:   1.4 LU  FTPK: -15.9 -17.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.699979   TARGET:-23 LUFS    M: -26.9 S: -26.9     I: -27.9 LUFS       LRA:   1.5 LU  FTPK: -15.6 -16.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.799979   TARGET:-23 LUFS    M: -27.5 S: -26.8     I: -27.9 LUFS       LRA:   1.6 LU  FTPK: -18.1 -19.2 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.899979   TARGET:-23 LUFS    M: -25.8 S: -26.6     I: -27.8 LUFS       LRA:   1.6 LU  FTPK: -15.3 -15.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 9.999979   TARGET:-23 LUFS    M: -25.6 S: -26.5     I: -27.8 LUFS       LRA:   1.6 LU  FTPK: -16.1 -16.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.099979  TARGET:-23 LUFS    M: -25.3 S: -26.5     I: -27.8 LUFS       LRA:   1.7 LU  FTPK: -18.0 -17.9 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.199979  TARGET:-23 LUFS    M: -25.8 S: -26.7     I: -27.7 LUFS       LRA:   1.7 LU  FTPK: -22.7 -22.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.299979  TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -27.7 LUFS       LRA:   1.9 LU  FTPK: -17.0 -17.1 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.399979  TARGET:-23 LUFS    M: -25.4 S: -26.3     I: -27.7 LUFS       LRA:   1.9 LU  FTPK: -14.1 -14.8 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.499979  TARGET:-23 LUFS    M: -25.2 S: -26.2     I: -27.7 LUFS       LRA:   1.9 LU  FTPK: -14.6 -15.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.599979  TARGET:-23 LUFS    M: -25.1 S: -26.3     I: -27.6 LUFS       LRA:   2.0 LU  FTPK: -21.8 -21.4 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.699979  TARGET:-23 LUFS    M: -24.7 S: -26.1     I: -27.6 LUFS       LRA:   2.0 LU  FTPK: -14.7 -14.0 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.799979  TARGET:-23 LUFS    M: -25.3 S: -25.9     I: -27.6 LUFS       LRA:   2.2 LU  FTPK: -16.3 -17.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.899979  TARGET:-23 LUFS    M: -25.5 S: -25.9     I: -27.5 LUFS       LRA:   2.2 LU  FTPK: -17.2 -19.6 dBFS  TPK: -13.6 -13.9 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 10.999979  TARGET:-23 LUFS    M: -21.5 S: -24.9     I: -27.4 LUFS       LRA:   2.2 LU  FTPK:  -6.0  -6.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.099979  TARGET:-23 LUFS    M: -21.6 S: -24.9     I: -27.3 LUFS       LRA:   2.4 LU  FTPK: -19.0 -19.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.199979  TARGET:-23 LUFS    M: -21.8 S: -24.9     I: -27.2 LUFS       LRA:   2.6 LU  FTPK: -18.0 -20.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.299979  TARGET:-23 LUFS    M: -21.9 S: -24.9     I: -27.1 LUFS       LRA:   2.6 LU  FTPK: -18.9 -21.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.399979  TARGET:-23 LUFS    M: -26.0 S: -24.9     I: -27.1 LUFS       LRA:   3.5 LU  FTPK: -16.2 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.499979  TARGET:-23 LUFS    M: -24.8 S: -24.7     I: -27.1 LUFS       LRA:   3.5 LU  FTPK: -14.0 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.599979  TARGET:-23 LUFS    M: -24.7 S: -24.6     I: -27.0 LUFS       LRA:   3.5 LU  FTPK: -14.6 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.699979  TARGET:-23 LUFS    M: -25.1 S: -24.6     I: -27.0 LUFS       LRA:   3.5 LU  FTPK: -23.3 -23.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.799979  TARGET:-23 LUFS    M: -24.7 S: -24.7     I: -27.0 LUFS       LRA:   3.6 LU  FTPK: -16.0 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.899979  TARGET:-23 LUFS    M: -25.3 S: -24.7     I: -27.0 LUFS       LRA:   3.8 LU  FTPK: -15.9 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 11.999979  TARGET:-23 LUFS    M: -25.1 S: -24.7     I: -27.0 LUFS       LRA:   3.8 LU  FTPK: -18.2 -18.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.099979  TARGET:-23 LUFS    M: -23.9 S: -24.5     I: -26.9 LUFS       LRA:   3.8 LU  FTPK: -14.5 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.199979  TARGET:-23 LUFS    M: -24.1 S: -24.5     I: -26.9 LUFS       LRA:   3.8 LU  FTPK: -13.9 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.299979  TARGET:-23 LUFS    M: -24.5 S: -24.6     I: -26.9 LUFS       LRA:   3.8 LU  FTPK: -19.1 -21.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.399979  TARGET:-23 LUFS    M: -25.0 S: -24.7     I: -26.8 LUFS       LRA:   3.8 LU  FTPK: -19.7 -22.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.499979  TARGET:-23 LUFS    M: -25.9 S: -24.6     I: -26.8 LUFS       LRA:   3.8 LU  FTPK: -15.3 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.599979  TARGET:-23 LUFS    M: -24.6 S: -24.4     I: -26.8 LUFS       LRA:   3.8 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.699979  TARGET:-23 LUFS    M: -24.5 S: -24.4     I: -26.8 LUFS       LRA:   3.8 LU  FTPK: -15.1 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.799979  TARGET:-23 LUFS    M: -24.5 S: -24.4     I: -26.8 LUFS       LRA:   3.8 LU  FTPK: -18.1 -19.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.899979  TARGET:-23 LUFS    M: -24.5 S: -24.5     I: -26.7 LUFS       LRA:   3.9 LU  FTPK: -14.4 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 12.999979  TARGET:-23 LUFS    M: -26.1 S: -24.5     I: -26.7 LUFS       LRA:   3.9 LU  FTPK: -19.8 -19.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.099979  TARGET:-23 LUFS    M: -26.2 S: -24.5     I: -26.7 LUFS       LRA:   4.0 LU  FTPK: -14.6 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.199979  TARGET:-23 LUFS    M: -24.7 S: -24.3     I: -26.7 LUFS       LRA:   4.0 LU  FTPK: -14.6 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.299979  TARGET:-23 LUFS    M: -24.4 S: -24.2     I: -26.7 LUFS       LRA:   4.0 LU  FTPK: -17.0 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.399979  TARGET:-23 LUFS    M: -24.1 S: -24.3     I: -26.7 LUFS       LRA:   4.0 LU  FTPK: -17.7 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.499979  TARGET:-23 LUFS    M: -24.4 S: -24.4     I: -26.6 LUFS       LRA:   4.0 LU  FTPK: -21.7 -18.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.599979  TARGET:-23 LUFS    M: -25.7 S: -24.3     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -17.1 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.699979  TARGET:-23 LUFS    M: -24.7 S: -24.2     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -14.4 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.799979  TARGET:-23 LUFS    M: -25.0 S: -24.3     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -17.1 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.899979  TARGET:-23 LUFS    M: -25.2 S: -24.3     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -22.8 -22.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 13.999979  TARGET:-23 LUFS    M: -25.5 S: -25.1     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -14.9 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.099979  TARGET:-23 LUFS    M: -27.3 S: -25.1     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -15.3 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.199979  TARGET:-23 LUFS    M: -26.5 S: -25.0     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -15.3 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.299979  TARGET:-23 LUFS    M: -25.7 S: -25.0     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.399979  TARGET:-23 LUFS    M: -25.3 S: -25.0     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -15.5 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.499979  TARGET:-23 LUFS    M: -25.9 S: -25.2     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -21.7 -20.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.599979  TARGET:-23 LUFS    M: -27.2 S: -25.3     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -22.4 -22.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.699979  TARGET:-23 LUFS    M: -27.4 S: -25.2     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -16.0 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.799979  TARGET:-23 LUFS    M: -25.5 S: -25.1     I: -26.6 LUFS       LRA:   4.1 LU  FTPK: -13.7 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.899979  TARGET:-23 LUFS    M: -25.2 S: -25.2     I: -26.5 LUFS       LRA:   4.1 LU  FTPK: -17.1 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 14.999979  TARGET:-23 LUFS    M: -25.0 S: -25.3     I: -26.5 LUFS       LRA:   4.1 LU  FTPK: -20.0 -21.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.099979  TARGET:-23 LUFS    M: -24.5 S: -25.3     I: -26.5 LUFS       LRA:   4.1 LU  FTPK: -16.5 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.199979  TARGET:-23 LUFS    M: -25.5 S: -25.3     I: -26.5 LUFS       LRA:   4.1 LU  FTPK: -17.8 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.299979  TARGET:-23 LUFS    M: -24.2 S: -25.1     I: -26.5 LUFS       LRA:   4.1 LU  FTPK: -14.7 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.399979  TARGET:-23 LUFS    M: -23.7 S: -25.1     I: -26.5 LUFS       LRA:   4.1 LU  FTPK: -14.8 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.499979  TARGET:-23 LUFS    M: -23.8 S: -25.0     I: -26.4 LUFS       LRA:   4.1 LU  FTPK: -18.5 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.599979  TARGET:-23 LUFS    M: -24.0 S: -25.2     I: -26.4 LUFS       LRA:   4.1 LU  FTPK: -18.1 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.699979  TARGET:-23 LUFS    M: -25.1 S: -25.2     I: -26.4 LUFS       LRA:   4.1 LU  FTPK: -15.7 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.799979  TARGET:-23 LUFS    M: -25.7 S: -25.2     I: -26.4 LUFS       LRA:   4.1 LU  FTPK: -19.6 -21.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.899979  TARGET:-23 LUFS    M: -24.3 S: -25.0     I: -26.4 LUFS       LRA:   4.1 LU  FTPK: -13.8 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 15.999979  TARGET:-23 LUFS    M: -24.6 S: -25.0     I: -26.4 LUFS       LRA:   4.0 LU  FTPK: -17.1 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.099979  TARGET:-23 LUFS    M: -24.7 S: -25.0     I: -26.4 LUFS       LRA:   4.0 LU  FTPK: -18.7 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.199979  TARGET:-23 LUFS    M: -23.4 S: -25.0     I: -26.3 LUFS       LRA:   4.0 LU  FTPK: -15.5 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.299979  TARGET:-23 LUFS    M: -24.1 S: -25.0     I: -26.3 LUFS       LRA:   4.0 LU  FTPK: -16.9 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.399979  TARGET:-23 LUFS    M: -23.1 S: -24.8     I: -26.3 LUFS       LRA:   4.0 LU  FTPK: -14.3 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.499979  TARGET:-23 LUFS    M: -22.7 S: -24.7     I: -26.2 LUFS       LRA:   4.0 LU  FTPK: -14.4 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.599979  TARGET:-23 LUFS    M: -23.3 S: -24.6     I: -26.2 LUFS       LRA:   4.0 LU  FTPK: -14.6 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.699979  TARGET:-23 LUFS    M: -23.5 S: -24.8     I: -26.2 LUFS       LRA:   4.0 LU  FTPK: -16.1 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.799979  TARGET:-23 LUFS    M: -24.2 S: -24.7     I: -26.2 LUFS       LRA:   4.0 LU  FTPK: -15.1 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.899979  TARGET:-23 LUFS    M: -24.3 S: -24.6     I: -26.2 LUFS       LRA:   4.0 LU  FTPK: -16.8 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 16.999979  TARGET:-23 LUFS    M: -23.2 S: -24.3     I: -26.1 LUFS       LRA:   4.0 LU  FTPK: -13.7 -13.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.099979  TARGET:-23 LUFS    M: -23.1 S: -24.3     I: -26.1 LUFS       LRA:   4.1 LU  FTPK: -16.5 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.199979  TARGET:-23 LUFS    M: -23.5 S: -24.3     I: -26.1 LUFS       LRA:   4.1 LU  FTPK: -21.6 -21.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.299979  TARGET:-23 LUFS    M: -23.8 S: -24.4     I: -26.1 LUFS       LRA:   4.1 LU  FTPK: -21.6 -21.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.399979  TARGET:-23 LUFS    M: -26.0 S: -24.4     I: -26.1 LUFS       LRA:   4.0 LU  FTPK: -18.0 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.499979  TARGET:-23 LUFS    M: -25.4 S: -24.2     I: -26.1 LUFS       LRA:   4.0 LU  FTPK: -13.8 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.599979  TARGET:-23 LUFS    M: -23.8 S: -24.0     I: -26.1 LUFS       LRA:   4.0 LU  FTPK: -13.8 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.699979  TARGET:-23 LUFS    M: -23.0 S: -23.9     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -15.1 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.799979  TARGET:-23 LUFS    M: -23.2 S: -24.1     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -20.0 -21.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.899979  TARGET:-23 LUFS    M: -24.2 S: -24.1     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -15.4 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 17.999979  TARGET:-23 LUFS    M: -26.0 S: -24.1     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -20.0 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.099979  TARGET:-23 LUFS    M: -24.8 S: -23.9     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -13.3 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.199979  TARGET:-23 LUFS    M: -24.2 S: -24.0     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -19.7 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.299979  TARGET:-23 LUFS    M: -24.5 S: -24.1     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -20.5 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.399979  TARGET:-23 LUFS    M: -24.9 S: -24.3     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -24.7 -23.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.499979  TARGET:-23 LUFS    M: -27.0 S: -24.2     I: -26.0 LUFS       LRA:   4.1 LU  FTPK: -16.4 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.599979  TARGET:-23 LUFS    M: -25.4 S: -24.1     I: -26.0 LUFS       LRA:   4.2 LU  FTPK: -13.8 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.699979  TARGET:-23 LUFS    M: -24.9 S: -24.1     I: -26.0 LUFS       LRA:   4.2 LU  FTPK: -15.1 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.799979  TARGET:-23 LUFS    M: -24.5 S: -24.1     I: -25.9 LUFS       LRA:   4.2 LU  FTPK: -22.0 -21.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.899979  TARGET:-23 LUFS    M: -24.2 S: -24.2     I: -25.9 LUFS       LRA:   4.2 LU  FTPK: -15.6 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 18.999979  TARGET:-23 LUFS    M: -24.6 S: -24.1     I: -25.9 LUFS       LRA:   4.2 LU  FTPK: -16.1 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.099979  TARGET:-23 LUFS    M: -23.8 S: -24.0     I: -25.9 LUFS       LRA:   4.2 LU  FTPK: -14.1 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.199979  TARGET:-23 LUFS    M: -22.6 S: -24.0     I: -25.9 LUFS       LRA:   4.2 LU  FTPK: -13.2 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.299979  TARGET:-23 LUFS    M: -23.1 S: -24.1     I: -25.9 LUFS       LRA:   4.2 LU  FTPK: -19.1 -18.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.399979  TARGET:-23 LUFS    M: -23.2 S: -24.1     I: -25.8 LUFS       LRA:   4.2 LU  FTPK: -14.7 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.499979  TARGET:-23 LUFS    M: -23.1 S: -24.1     I: -25.8 LUFS       LRA:   4.2 LU  FTPK: -16.7 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.599979  TARGET:-23 LUFS    M: -23.4 S: -24.0     I: -25.8 LUFS       LRA:   4.2 LU  FTPK: -15.6 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.699979  TARGET:-23 LUFS    M: -22.4 S: -23.9     I: -25.8 LUFS       LRA:   4.3 LU  FTPK: -14.2 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.799979  TARGET:-23 LUFS    M: -22.5 S: -23.9     I: -25.8 LUFS       LRA:   4.3 LU  FTPK: -15.8 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.899979  TARGET:-23 LUFS    M: -22.8 S: -23.8     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -17.2 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 19.999979  TARGET:-23 LUFS    M: -23.5 S: -24.0     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -18.0 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.099979  TARGET:-23 LUFS    M: -25.2 S: -24.1     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -20.3 -21.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.199979  TARGET:-23 LUFS    M: -24.5 S: -24.0     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -11.7 -12.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.299979  TARGET:-23 LUFS    M: -23.7 S: -23.8     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -12.6 -12.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.399979  TARGET:-23 LUFS    M: -23.9 S: -23.8     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -19.5 -20.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.499979  TARGET:-23 LUFS    M: -23.5 S: -23.9     I: -25.7 LUFS       LRA:   4.3 LU  FTPK: -14.5 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.599979  TARGET:-23 LUFS    M: -23.4 S: -23.9     I: -25.7 LUFS       LRA:   4.4 LU  FTPK: -14.7 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.699979  TARGET:-23 LUFS    M: -23.4 S: -23.9     I: -25.6 LUFS       LRA:   4.4 LU  FTPK: -14.3 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.799979  TARGET:-23 LUFS    M: -22.3 S: -23.7     I: -25.6 LUFS       LRA:   4.4 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.899979  TARGET:-23 LUFS    M: -22.1 S: -23.6     I: -25.6 LUFS       LRA:   4.4 LU  FTPK: -15.3 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 20.999979  TARGET:-23 LUFS    M: -23.0 S: -23.6     I: -25.6 LUFS       LRA:   4.4 LU  FTPK: -20.2 -21.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.099979  TARGET:-23 LUFS    M: -23.0 S: -23.7     I: -25.6 LUFS       LRA:   4.4 LU  FTPK: -15.1 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.199979  TARGET:-23 LUFS    M: -23.7 S: -23.6     I: -25.5 LUFS       LRA:   4.4 LU  FTPK: -15.5 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.299979  TARGET:-23 LUFS    M: -22.9 S: -23.4     I: -25.5 LUFS       LRA:   4.4 LU  FTPK: -14.2 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.399979  TARGET:-23 LUFS    M: -22.3 S: -23.3     I: -25.5 LUFS       LRA:   4.5 LU  FTPK: -14.1 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.499979  TARGET:-23 LUFS    M: -22.6 S: -23.2     I: -25.5 LUFS       LRA:   4.5 LU  FTPK: -16.3 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.599979  TARGET:-23 LUFS    M: -22.6 S: -23.3     I: -25.5 LUFS       LRA:   4.5 LU  FTPK: -15.0 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.699979  TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -25.5 LUFS       LRA:   4.6 LU  FTPK: -16.6 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.799979  TARGET:-23 LUFS    M: -22.9 S: -23.1     I: -25.4 LUFS       LRA:   4.6 LU  FTPK: -15.8 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.899979  TARGET:-23 LUFS    M: -22.4 S: -23.0     I: -25.4 LUFS       LRA:   4.7 LU  FTPK: -13.7 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 21.999979  TARGET:-23 LUFS    M: -22.6 S: -23.0     I: -25.4 LUFS       LRA:   4.7 LU  FTPK: -16.7 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.099979  TARGET:-23 LUFS    M: -23.0 S: -23.1     I: -25.4 LUFS       LRA:   4.7 LU  FTPK: -16.5 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.199979  TARGET:-23 LUFS    M: -24.0 S: -23.2     I: -25.4 LUFS       LRA:   4.7 LU  FTPK: -17.9 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.299979  TARGET:-23 LUFS    M: -25.6 S: -23.3     I: -25.4 LUFS       LRA:   4.9 LU  FTPK: -16.6 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.399979  TARGET:-23 LUFS    M: -24.9 S: -23.2     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -12.5 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.499979  TARGET:-23 LUFS    M: -24.6 S: -23.2     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.599979  TARGET:-23 LUFS    M: -24.4 S: -23.4     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -22.7 -21.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.699979  TARGET:-23 LUFS    M: -24.8 S: -23.6     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -19.7 -19.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.799979  TARGET:-23 LUFS    M: -26.4 S: -23.6     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -18.0 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.899979  TARGET:-23 LUFS    M: -27.0 S: -23.6     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -19.1 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 22.999979  TARGET:-23 LUFS    M: -25.0 S: -23.5     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -14.0 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.099979  TARGET:-23 LUFS    M: -24.7 S: -23.5     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -18.1 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.199979  TARGET:-23 LUFS    M: -24.6 S: -23.6     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -15.4 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.299979  TARGET:-23 LUFS    M: -23.9 S: -23.7     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -16.2 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.399979  TARGET:-23 LUFS    M: -24.6 S: -23.6     I: -25.4 LUFS       LRA:   5.0 LU  FTPK: -16.3 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.499979  TARGET:-23 LUFS    M: -23.2 S: -23.5     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -13.7 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.599979  TARGET:-23 LUFS    M: -23.0 S: -23.6     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -14.7 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.699979  TARGET:-23 LUFS    M: -23.7 S: -23.7     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -18.6 -19.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.799979  TARGET:-23 LUFS    M: -23.4 S: -23.8     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.899979  TARGET:-23 LUFS    M: -23.8 S: -23.7     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -15.8 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 23.999979  TARGET:-23 LUFS    M: -23.4 S: -23.6     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -17.9 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.099979  TARGET:-23 LUFS    M: -22.5 S: -23.6     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -14.3 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.199979  TARGET:-23 LUFS    M: -22.8 S: -23.7     I: -25.3 LUFS       LRA:   5.0 LU  FTPK: -17.3 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.299979  TARGET:-23 LUFS    M: -23.1 S: -23.8     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -16.6 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.399979  TARGET:-23 LUFS    M: -23.8 S: -23.9     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -19.0 -19.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.499979  TARGET:-23 LUFS    M: -25.3 S: -24.0     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -19.0 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.599979  TARGET:-23 LUFS    M: -24.0 S: -23.9     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.699979  TARGET:-23 LUFS    M: -24.4 S: -24.0     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -14.7 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.799979  TARGET:-23 LUFS    M: -24.5 S: -24.1     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -23.8 -21.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.899979  TARGET:-23 LUFS    M: -23.7 S: -24.2     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -15.0 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 24.999979  TARGET:-23 LUFS    M: -24.3 S: -24.1     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -15.2 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.099979  TARGET:-23 LUFS    M: -23.6 S: -24.1     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -16.1 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.199979  TARGET:-23 LUFS    M: -22.5 S: -23.9     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -13.9 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.299979  TARGET:-23 LUFS    M: -22.7 S: -23.8     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.399979  TARGET:-23 LUFS    M: -23.2 S: -23.9     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.499979  TARGET:-23 LUFS    M: -23.2 S: -23.9     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -14.3 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.599979  TARGET:-23 LUFS    M: -23.4 S: -23.7     I: -25.2 LUFS       LRA:   5.0 LU  FTPK: -16.6 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.699979  TARGET:-23 LUFS    M: -22.3 S: -23.5     I: -25.1 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.799979  TARGET:-23 LUFS    M: -22.0 S: -23.4     I: -25.1 LUFS       LRA:   5.0 LU  FTPK: -14.4 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.899979  TARGET:-23 LUFS    M: -22.0 S: -23.3     I: -25.1 LUFS       LRA:   5.0 LU  FTPK: -15.0 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 25.999979  TARGET:-23 LUFS    M: -22.1 S: -23.3     I: -25.1 LUFS       LRA:   4.9 LU  FTPK: -15.8 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.099979  TARGET:-23 LUFS    M: -22.7 S: -23.2     I: -25.1 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.199979  TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -25.1 LUFS       LRA:   5.0 LU  FTPK: -13.5 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.299979  TARGET:-23 LUFS    M: -22.4 S: -23.1     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.399979  TARGET:-23 LUFS    M: -22.7 S: -23.1     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -17.3 -17.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.499979  TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -18.9 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.599979  TARGET:-23 LUFS    M: -24.9 S: -23.3     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -17.0 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.699979  TARGET:-23 LUFS    M: -26.6 S: -23.4     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -19.1 -20.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.799979  TARGET:-23 LUFS    M: -24.6 S: -23.2     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -13.3 -12.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.899979  TARGET:-23 LUFS    M: -24.4 S: -23.3     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -16.5 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 26.999979  TARGET:-23 LUFS    M: -24.3 S: -23.4     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -21.1 -21.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.099979  TARGET:-23 LUFS    M: -24.7 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -20.5 -22.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.199979  TARGET:-23 LUFS    M: -27.2 S: -23.7     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -19.1 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.299979  TARGET:-23 LUFS    M: -26.0 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -13.4 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.399979  TARGET:-23 LUFS    M: -25.0 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -14.5 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.499979  TARGET:-23 LUFS    M: -24.7 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -18.5 -19.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.599979  TARGET:-23 LUFS    M: -24.3 S: -23.7     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -14.8 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.699979  TARGET:-23 LUFS    M: -24.0 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.799979  TARGET:-23 LUFS    M: -23.7 S: -23.5     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.899979  TARGET:-23 LUFS    M: -22.3 S: -23.4     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -13.9 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 27.999979  TARGET:-23 LUFS    M: -22.7 S: -23.5     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -17.3 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.099979  TARGET:-23 LUFS    M: -23.5 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -14.7 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.199979  TARGET:-23 LUFS    M: -23.3 S: -23.6     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -16.9 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.299979  TARGET:-23 LUFS    M: -23.9 S: -23.5     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -15.0 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.399979  TARGET:-23 LUFS    M: -22.9 S: -23.4     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.499979  TARGET:-23 LUFS    M: -22.4 S: -23.5     I: -25.0 LUFS       LRA:   5.0 LU  FTPK: -14.4 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.599979  TARGET:-23 LUFS    M: -22.7 S: -23.5     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -17.1 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.699979  TARGET:-23 LUFS    M: -23.1 S: -23.7     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -16.9 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.799979  TARGET:-23 LUFS    M: -24.5 S: -23.8     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -21.7 -20.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.899979  TARGET:-23 LUFS    M: -25.6 S: -23.9     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -19.4 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 28.999979  TARGET:-23 LUFS    M: -24.2 S: -23.8     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -13.7 -13.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.099979  TARGET:-23 LUFS    M: -24.5 S: -23.9     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -18.8 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.199979  TARGET:-23 LUFS    M: -24.4 S: -24.1     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -15.2 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.299979  TARGET:-23 LUFS    M: -23.6 S: -24.1     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.399979  TARGET:-23 LUFS    M: -24.3 S: -24.1     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -15.5 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.499979  TARGET:-23 LUFS    M: -23.2 S: -23.9     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -14.4 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.599979  TARGET:-23 LUFS    M: -22.7 S: -23.8     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -15.6 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.699979  TARGET:-23 LUFS    M: -22.9 S: -23.7     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -17.5 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.799979  TARGET:-23 LUFS    M: -22.8 S: -23.8     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -15.7 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.899979  TARGET:-23 LUFS    M: -23.0 S: -23.7     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 29.999979  TARGET:-23 LUFS    M: -22.9 S: -23.6     I: -24.9 LUFS       LRA:   5.0 LU  FTPK: -15.5 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.099979  TARGET:-23 LUFS    M: -22.2 S: -23.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.199979  TARGET:-23 LUFS    M: -22.5 S: -23.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.4 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.299979  TARGET:-23 LUFS    M: -22.4 S: -23.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.9 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.399979  TARGET:-23 LUFS    M: -22.1 S: -23.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.5 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.499979  TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.5 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.599979  TARGET:-23 LUFS    M: -22.0 S: -23.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.699979  TARGET:-23 LUFS    M: -22.2 S: -23.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.7 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.799979  TARGET:-23 LUFS    M: -22.6 S: -23.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.8 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.899979  TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.1 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 30.999979  TARGET:-23 LUFS    M: -24.4 S: -23.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.3 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.099979  TARGET:-23 LUFS    M: -24.9 S: -23.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.9 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.199979  TARGET:-23 LUFS    M: -24.1 S: -23.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.0 -12.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.299979  TARGET:-23 LUFS    M: -24.1 S: -23.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -19.8 -20.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.399979  TARGET:-23 LUFS    M: -24.2 S: -23.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -19.1 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.499979  TARGET:-23 LUFS    M: -25.0 S: -23.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -24.3 -24.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.599979  TARGET:-23 LUFS    M: -26.1 S: -23.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.4 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.699979  TARGET:-23 LUFS    M: -24.5 S: -23.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.799979  TARGET:-23 LUFS    M: -24.3 S: -23.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.0 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.899979  TARGET:-23 LUFS    M: -24.2 S: -23.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -23.5 -20.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 31.999979  TARGET:-23 LUFS    M: -23.6 S: -23.4     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.7 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.099979  TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.199979  TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -13.3 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.299979  TARGET:-23 LUFS    M: -21.8 S: -23.1     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.399979  TARGET:-23 LUFS    M: -22.7 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -20.7 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.499979  TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.4 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.599979  TARGET:-23 LUFS    M: -23.8 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.5 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.699979  TARGET:-23 LUFS    M: -23.9 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.1 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.799979  TARGET:-23 LUFS    M: -22.5 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -13.7 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.899979  TARGET:-23 LUFS    M: -22.2 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.7 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 32.999979  TARGET:-23 LUFS    M: -22.6 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.099979  TARGET:-23 LUFS    M: -22.9 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.1 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.199979  TARGET:-23 LUFS    M: -24.3 S: -23.4     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -19.2 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.299979  TARGET:-23 LUFS    M: -23.9 S: -23.4     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -13.2 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.399979  TARGET:-23 LUFS    M: -23.6 S: -23.5     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.499979  TARGET:-23 LUFS    M: -24.1 S: -23.6     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -20.8 -18.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.599979  TARGET:-23 LUFS    M: -23.7 S: -23.7     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.6 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.699979  TARGET:-23 LUFS    M: -23.5 S: -23.6     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.4 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.799979  TARGET:-23 LUFS    M: -23.2 S: -23.6     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -15.7 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.899979  TARGET:-23 LUFS    M: -22.1 S: -23.4     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 33.999979  TARGET:-23 LUFS    M: -22.1 S: -23.3     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -17.2 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.099979  TARGET:-23 LUFS    M: -22.8 S: -23.4     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -15.7 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.199979  TARGET:-23 LUFS    M: -22.6 S: -23.4     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -15.3 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.299979  TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -14.8 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.399979  TARGET:-23 LUFS    M: -22.1 S: -23.1     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.499979  TARGET:-23 LUFS    M: -21.5 S: -22.9     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -14.0 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.599979  TARGET:-23 LUFS    M: -21.7 S: -22.8     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -16.1 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.699979  TARGET:-23 LUFS    M: -21.6 S: -22.9     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -15.1 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.799979  TARGET:-23 LUFS    M: -21.9 S: -22.7     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -15.7 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.899979  TARGET:-23 LUFS    M: -21.9 S: -22.6     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -16.0 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 34.999979  TARGET:-23 LUFS    M: -21.9 S: -22.6     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -14.5 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.099979  TARGET:-23 LUFS    M: -22.7 S: -22.7     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -19.2 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.199979  TARGET:-23 LUFS    M: -23.7 S: -22.9     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -20.7 -20.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.299979  TARGET:-23 LUFS    M: -25.1 S: -23.0     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -23.8 -22.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.399979  TARGET:-23 LUFS    M: -27.9 S: -23.0     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -21.9 -21.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.499979  TARGET:-23 LUFS    M: -26.0 S: -22.9     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -13.1 -13.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.599979  TARGET:-23 LUFS    M: -25.6 S: -23.1     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -14.8 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.699979  TARGET:-23 LUFS    M: -26.0 S: -23.2     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -26.9 -24.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.799979  TARGET:-23 LUFS    M: -26.1 S: -23.4     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -19.2 -19.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.899979  TARGET:-23 LUFS    M: -28.9 S: -23.5     I: -24.5 LUFS       LRA:   5.1 LU  FTPK: -21.0 -21.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 35.999979  TARGET:-23 LUFS    M: -30.4 S: -23.6     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -22.6 -23.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.099979  TARGET:-23 LUFS    M: -26.4 S: -23.6     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -14.5 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.199979  TARGET:-23 LUFS    M: -26.1 S: -23.6     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -20.4 -18.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.299979  TARGET:-23 LUFS    M: -26.3 S: -23.8     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -25.0 -25.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.399979  TARGET:-23 LUFS    M: -26.9 S: -23.9     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -29.7 -29.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.499979  TARGET:-23 LUFS    M: -30.0 S: -24.0     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -20.8 -20.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.599979  TARGET:-23 LUFS    M: -26.3 S: -23.9     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.699979  TARGET:-23 LUFS    M: -25.4 S: -24.0     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -14.9 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.799979  TARGET:-23 LUFS    M: -25.0 S: -24.2     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -24.0 -24.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.899979  TARGET:-23 LUFS    M: -25.1 S: -24.4     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -22.0 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 36.999979  TARGET:-23 LUFS    M: -27.7 S: -24.5     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -22.9 -22.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.099979  TARGET:-23 LUFS    M: -28.9 S: -24.6     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -15.7 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.199979  TARGET:-23 LUFS    M: -26.2 S: -24.7     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -13.9 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.299979  TARGET:-23 LUFS    M: -25.9 S: -24.9     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -21.5 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.399979  TARGET:-23 LUFS    M: -25.6 S: -25.1     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -21.0 -21.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.499979  TARGET:-23 LUFS    M: -25.8 S: -25.4     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -22.4 -22.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.599979  TARGET:-23 LUFS    M: -28.0 S: -25.7     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -20.7 -20.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.699979  TARGET:-23 LUFS    M: -25.8 S: -25.7     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -13.6 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.799979  TARGET:-23 LUFS    M: -25.8 S: -25.9     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -16.4 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.899979  TARGET:-23 LUFS    M: -26.0 S: -26.3     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -29.2 -28.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 37.999979  TARGET:-23 LUFS    M: -25.4 S: -26.5     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -17.8 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.099979  TARGET:-23 LUFS    M: -27.1 S: -26.5     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -18.2 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.199979  TARGET:-23 LUFS    M: -26.0 S: -26.3     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -14.1 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.299979  TARGET:-23 LUFS    M: -24.5 S: -26.1     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -14.8 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.399979  TARGET:-23 LUFS    M: -24.8 S: -26.1     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -18.5 -19.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.499979  TARGET:-23 LUFS    M: -25.3 S: -26.4     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -22.6 -22.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.599979  TARGET:-23 LUFS    M: -26.6 S: -26.5     I: -24.6 LUFS       LRA:   5.1 LU  FTPK: -20.3 -20.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.699979  TARGET:-23 LUFS    M: -28.7 S: -26.4     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -19.4 -21.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.799979  TARGET:-23 LUFS    M: -25.7 S: -26.0     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -13.6 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.899979  TARGET:-23 LUFS    M: -25.4 S: -26.0     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -19.1 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 38.999979  TARGET:-23 LUFS    M: -25.3 S: -26.0     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -22.4 -22.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.099979  TARGET:-23 LUFS    M: -25.0 S: -26.2     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -17.8 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.199979  TARGET:-23 LUFS    M: -27.9 S: -26.2     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -22.4 -23.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.299979  TARGET:-23 LUFS    M: -26.9 S: -26.1     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -14.2 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.399979  TARGET:-23 LUFS    M: -25.6 S: -25.8     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -14.8 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.499979  TARGET:-23 LUFS    M: -25.6 S: -25.8     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -20.5 -20.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.599979  TARGET:-23 LUFS    M: -25.5 S: -26.1     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -22.4 -20.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.699979  TARGET:-23 LUFS    M: -26.5 S: -26.2     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -20.9 -20.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.799979  TARGET:-23 LUFS    M: -28.4 S: -26.2     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -23.3 -22.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.899979  TARGET:-23 LUFS    M: -25.6 S: -25.9     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -13.4 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 39.999979  TARGET:-23 LUFS    M: -25.8 S: -25.9     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -18.9 -19.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.099979  TARGET:-23 LUFS    M: -26.3 S: -26.0     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -30.3 -29.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.199979  TARGET:-23 LUFS    M: -26.1 S: -26.2     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -15.7 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.299979  TARGET:-23 LUFS    M: -29.3 S: -26.2     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -19.2 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.399979  TARGET:-23 LUFS    M: -27.1 S: -26.1     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -14.4 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.499979  TARGET:-23 LUFS    M: -26.0 S: -26.0     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.599979  TARGET:-23 LUFS    M: -26.0 S: -26.0     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -20.3 -20.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.699979  TARGET:-23 LUFS    M: -26.5 S: -26.3     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -24.5 -23.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.799979  TARGET:-23 LUFS    M: -28.7 S: -26.4     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -20.5 -21.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.899979  TARGET:-23 LUFS    M: -29.2 S: -26.3     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -21.1 -21.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 40.999979  TARGET:-23 LUFS    M: -25.8 S: -26.1     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -13.9 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.099979  TARGET:-23 LUFS    M: -25.4 S: -26.1     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -19.2 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.199979  TARGET:-23 LUFS    M: -25.2 S: -26.3     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -21.0 -20.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.299979  TARGET:-23 LUFS    M: -25.2 S: -26.4     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -21.6 -21.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.399979  TARGET:-23 LUFS    M: -28.5 S: -26.5     I: -24.7 LUFS       LRA:   5.1 LU  FTPK: -22.6 -23.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.499979  TARGET:-23 LUFS    M: -26.9 S: -26.3     I: -24.8 LUFS       LRA:   5.1 LU  FTPK: -14.6 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.599979  TARGET:-23 LUFS    M: -25.9 S: -26.2     I: -24.8 LUFS       LRA:   5.1 LU  FTPK: -15.9 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.699979  TARGET:-23 LUFS    M: -25.8 S: -26.1     I: -24.8 LUFS       LRA:   5.1 LU  FTPK: -21.1 -21.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.799979  TARGET:-23 LUFS    M: -25.5 S: -26.5     I: -24.8 LUFS       LRA:   5.1 LU  FTPK: -21.8 -19.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.899979  TARGET:-23 LUFS    M: -27.1 S: -26.6     I: -24.8 LUFS       LRA:   5.1 LU  FTPK: -20.8 -21.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 41.999979  TARGET:-23 LUFS    M: -28.4 S: -26.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -22.1 -20.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.099979  TARGET:-23 LUFS    M: -25.6 S: -26.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.199979  TARGET:-23 LUFS    M: -25.9 S: -26.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -20.9 -19.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.299979  TARGET:-23 LUFS    M: -25.7 S: -26.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.399979  TARGET:-23 LUFS    M: -24.8 S: -26.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.2 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.499979  TARGET:-23 LUFS    M: -26.8 S: -26.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.6 -19.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.599979  TARGET:-23 LUFS    M: -24.7 S: -26.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.699979  TARGET:-23 LUFS    M: -24.6 S: -26.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.4 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.799979  TARGET:-23 LUFS    M: -25.4 S: -26.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -19.6 -21.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.899979  TARGET:-23 LUFS    M: -25.5 S: -26.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.9 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 42.999979  TARGET:-23 LUFS    M: -26.3 S: -26.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.099979  TARGET:-23 LUFS    M: -25.3 S: -25.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.5 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.199979  TARGET:-23 LUFS    M: -24.1 S: -25.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.299979  TARGET:-23 LUFS    M: -24.1 S: -25.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -20.5 -20.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.399979  TARGET:-23 LUFS    M: -24.9 S: -25.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -21.6 -20.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.499979  TARGET:-23 LUFS    M: -25.9 S: -25.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -22.2 -21.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.599979  TARGET:-23 LUFS    M: -27.7 S: -25.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.3 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.699979  TARGET:-23 LUFS    M: -25.4 S: -25.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.799979  TARGET:-23 LUFS    M: -24.7 S: -25.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.3 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.899979  TARGET:-23 LUFS    M: -23.9 S: -25.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.7 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 43.999979  TARGET:-23 LUFS    M: -23.9 S: -25.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.0 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.099979  TARGET:-23 LUFS    M: -25.5 S: -25.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -20.1 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.199979  TARGET:-23 LUFS    M: -25.2 S: -25.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.2 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.299979  TARGET:-23 LUFS    M: -24.7 S: -25.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.2 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.399979  TARGET:-23 LUFS    M: -25.3 S: -25.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -23.5 -24.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.499979  TARGET:-23 LUFS    M: -25.4 S: -25.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.6 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.599979  TARGET:-23 LUFS    M: -27.0 S: -25.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -21.7 -22.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.699979  TARGET:-23 LUFS    M: -30.2 S: -25.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -21.9 -21.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.799979  TARGET:-23 LUFS    M: -26.0 S: -25.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.9 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.899979  TARGET:-23 LUFS    M: -26.0 S: -25.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -20.3 -19.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 44.999979  TARGET:-23 LUFS    M: -26.1 S: -25.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -24.3 -23.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.099979  TARGET:-23 LUFS    M: -25.3 S: -25.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.3 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.199979  TARGET:-23 LUFS    M: -26.6 S: -25.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.299979  TARGET:-23 LUFS    M: -24.6 S: -25.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.4 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.399979  TARGET:-23 LUFS    M: -23.8 S: -25.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.499979  TARGET:-23 LUFS    M: -24.2 S: -25.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -20.5 -21.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.599979  TARGET:-23 LUFS    M: -24.3 S: -25.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.5 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.699979  TARGET:-23 LUFS    M: -25.0 S: -25.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.3 -17.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.799979  TARGET:-23 LUFS    M: -25.0 S: -25.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.6 -18.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.899979  TARGET:-23 LUFS    M: -23.4 S: -24.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.3 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 45.999979  TARGET:-23 LUFS    M: -23.6 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.0 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.099979  TARGET:-23 LUFS    M: -23.7 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.7 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.199979  TARGET:-23 LUFS    M: -24.4 S: -25.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -22.6 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.299979  TARGET:-23 LUFS    M: -26.8 S: -25.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -22.2 -22.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.399979  TARGET:-23 LUFS    M: -25.7 S: -25.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.499979  TARGET:-23 LUFS    M: -25.9 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.8 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.599979  TARGET:-23 LUFS    M: -25.2 S: -24.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -20.4 -20.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.699979  TARGET:-23 LUFS    M: -23.9 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.6 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.799979  TARGET:-23 LUFS    M: -24.1 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.4 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.899979  TARGET:-23 LUFS    M: -24.0 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.5 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 46.999979  TARGET:-23 LUFS    M: -23.1 S: -24.8     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.1 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.099979  TARGET:-23 LUFS    M: -23.7 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.0 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.199979  TARGET:-23 LUFS    M: -23.6 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.0 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.299979  TARGET:-23 LUFS    M: -23.4 S: -24.8     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.5 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.399979  TARGET:-23 LUFS    M: -23.8 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.2 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.499979  TARGET:-23 LUFS    M: -22.8 S: -24.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.9 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.599979  TARGET:-23 LUFS    M: -23.0 S: -24.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.0 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.699979  TARGET:-23 LUFS    M: -23.3 S: -24.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.1 -19.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.799979  TARGET:-23 LUFS    M: -23.4 S: -24.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.7 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.899979  TARGET:-23 LUFS    M: -24.3 S: -24.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.7 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 47.999979  TARGET:-23 LUFS    M: -24.4 S: -24.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.5 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.099979  TARGET:-23 LUFS    M: -23.5 S: -23.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.199979  TARGET:-23 LUFS    M: -23.9 S: -24.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.4 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.299979  TARGET:-23 LUFS    M: -23.8 S: -24.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.5 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.399979  TARGET:-23 LUFS    M: -24.5 S: -24.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -21.7 -22.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.499979  TARGET:-23 LUFS    M: -26.9 S: -24.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -23.0 -20.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.599979  TARGET:-23 LUFS    M: -25.2 S: -24.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.9 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.699979  TARGET:-23 LUFS    M: -25.7 S: -24.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.2 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.799979  TARGET:-23 LUFS    M: -25.9 S: -24.3     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -26.2 -26.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.899979  TARGET:-23 LUFS    M: -25.7 S: -24.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.2 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 48.999979  TARGET:-23 LUFS    M: -28.9 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.9 -22.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.099979  TARGET:-23 LUFS    M: -29.1 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.8 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.199979  TARGET:-23 LUFS    M: -25.9 S: -24.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.299979  TARGET:-23 LUFS    M: -26.1 S: -24.4     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -21.2 -20.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.399979  TARGET:-23 LUFS    M: -25.9 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.2 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.499979  TARGET:-23 LUFS    M: -25.3 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.8 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.599979  TARGET:-23 LUFS    M: -26.7 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.1 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.699979  TARGET:-23 LUFS    M: -24.2 S: -24.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.8 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.799979  TARGET:-23 LUFS    M: -24.2 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.7 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.899979  TARGET:-23 LUFS    M: -24.7 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -22.0 -22.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 49.999979  TARGET:-23 LUFS    M: -24.3 S: -24.8     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.4 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.099979  TARGET:-23 LUFS    M: -25.0 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK:  -6.8  -6.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.199979  TARGET:-23 LUFS    M: -24.1 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.299979  TARGET:-23 LUFS    M: -23.2 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.7 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.399979  TARGET:-23 LUFS    M: -23.3 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.4 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.499979  TARGET:-23 LUFS    M: -23.9 S: -24.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -16.3 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.599979  TARGET:-23 LUFS    M: -25.1 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -21.7 -24.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.699979  TARGET:-23 LUFS    M: -27.0 S: -25.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -25.2 -21.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.799979  TARGET:-23 LUFS    M: -25.4 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.6 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.899979  TARGET:-23 LUFS    M: -25.7 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -18.2 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 50.999979  TARGET:-23 LUFS    M: -24.8 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -19.9 -19.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.099979  TARGET:-23 LUFS    M: -23.3 S: -25.1     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.2 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.199979  TARGET:-23 LUFS    M: -24.1 S: -25.0     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.1 -18.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.299979  TARGET:-23 LUFS    M: -23.1 S: -24.9     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.7 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.399979  TARGET:-23 LUFS    M: -23.1 S: -24.8     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.0 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.499979  TARGET:-23 LUFS    M: -23.6 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.5 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.599979  TARGET:-23 LUFS    M: -23.2 S: -24.7     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.699979  TARGET:-23 LUFS    M: -23.6 S: -24.6     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -15.8 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.799979  TARGET:-23 LUFS    M: -23.5 S: -24.5     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -17.4 -18.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.899979  TARGET:-23 LUFS    M: -22.6 S: -24.2     I: -24.8 LUFS       LRA:   5.0 LU  FTPK: -13.7 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 51.999979  TARGET:-23 LUFS    M: -22.6 S: -24.0     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.2 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.099979  TARGET:-23 LUFS    M: -22.2 S: -23.9     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.6 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.199979  TARGET:-23 LUFS    M: -21.6 S: -23.8     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.2 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.299979  TARGET:-23 LUFS    M: -21.9 S: -23.6     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.9 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.399979  TARGET:-23 LUFS    M: -21.5 S: -23.4     I: -24.7 LUFS       LRA:   4.9 LU  FTPK: -13.0 -13.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.499979  TARGET:-23 LUFS    M: -21.4 S: -23.3     I: -24.7 LUFS       LRA:   4.9 LU  FTPK: -13.5 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.599979  TARGET:-23 LUFS    M: -21.6 S: -23.2     I: -24.7 LUFS       LRA:   4.9 LU  FTPK: -15.9 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.699979  TARGET:-23 LUFS    M: -21.5 S: -23.2     I: -24.7 LUFS       LRA:   4.9 LU  FTPK: -15.9 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.799979  TARGET:-23 LUFS    M: -21.9 S: -23.1     I: -24.7 LUFS       LRA:   4.9 LU  FTPK: -16.4 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.899979  TARGET:-23 LUFS    M: -22.2 S: -23.0     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.0 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 52.999979  TARGET:-23 LUFS    M: -22.3 S: -22.9     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -13.8 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.099979  TARGET:-23 LUFS    M: -22.7 S: -23.0     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -17.9 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.199979  TARGET:-23 LUFS    M: -23.2 S: -23.0     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -18.3 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.299979  TARGET:-23 LUFS    M: -23.7 S: -23.1     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -19.6 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.399979  TARGET:-23 LUFS    M: -24.4 S: -23.1     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -19.0 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.499979  TARGET:-23 LUFS    M: -25.2 S: -23.1     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -20.3 -19.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.599979  TARGET:-23 LUFS    M: -25.7 S: -23.1     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -18.4 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.699979  TARGET:-23 LUFS    M: -26.2 S: -23.0     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -19.9 -20.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.799979  TARGET:-23 LUFS    M: -27.0 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -22.0 -22.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.899979  TARGET:-23 LUFS    M: -27.1 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -19.2 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 53.999979  TARGET:-23 LUFS    M: -26.5 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.8 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.099979  TARGET:-23 LUFS    M: -25.0 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.199979  TARGET:-23 LUFS    M: -24.2 S: -23.2     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.7 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.299979  TARGET:-23 LUFS    M: -23.8 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.399979  TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -17.7 -18.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.499979  TARGET:-23 LUFS    M: -24.3 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -18.5 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.599979  TARGET:-23 LUFS    M: -24.3 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.8 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.699979  TARGET:-23 LUFS    M: -23.9 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.3 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.799979  TARGET:-23 LUFS    M: -24.1 S: -23.3     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -18.5 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.899979  TARGET:-23 LUFS    M: -23.6 S: -23.4     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -15.3 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 54.999979  TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -16.8 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.099979  TARGET:-23 LUFS    M: -23.2 S: -23.5     I: -24.7 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.199979  TARGET:-23 LUFS    M: -22.8 S: -23.6     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -14.7 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.299979  TARGET:-23 LUFS    M: -23.3 S: -23.6     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -18.1 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.399979  TARGET:-23 LUFS    M: -23.8 S: -23.8     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -16.9 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.499979  TARGET:-23 LUFS    M: -24.4 S: -23.9     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -18.3 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.599979  TARGET:-23 LUFS    M: -24.6 S: -24.0     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -17.8 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.699979  TARGET:-23 LUFS    M: -24.7 S: -24.2     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -18.6 -18.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.799979  TARGET:-23 LUFS    M: -24.6 S: -24.2     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -17.1 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.899979  TARGET:-23 LUFS    M: -24.4 S: -24.3     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -18.5 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 55.999979  TARGET:-23 LUFS    M: -24.7 S: -24.4     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -19.8 -20.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.099979  TARGET:-23 LUFS    M: -24.6 S: -24.5     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -18.4 -19.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.199979  TARGET:-23 LUFS    M: -24.3 S: -24.4     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -13.9 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.299979  TARGET:-23 LUFS    M: -23.5 S: -24.3     I: -24.6 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.399979  TARGET:-23 LUFS    M: -23.1 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.1 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.499979  TARGET:-23 LUFS    M: -23.0 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.8 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.599979  TARGET:-23 LUFS    M: -23.3 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.3 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.699979  TARGET:-23 LUFS    M: -24.4 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -19.9 -19.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.799979  TARGET:-23 LUFS    M: -24.5 S: -24.0     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.3 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.899979  TARGET:-23 LUFS    M: -24.1 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.5 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 56.999979  TARGET:-23 LUFS    M: -23.5 S: -23.8     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.7 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.099979  TARGET:-23 LUFS    M: -22.7 S: -23.8     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.1 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.199979  TARGET:-23 LUFS    M: -22.5 S: -23.7     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.5 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.299979  TARGET:-23 LUFS    M: -22.4 S: -23.7     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.399979  TARGET:-23 LUFS    M: -22.3 S: -23.6     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.6 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.499979  TARGET:-23 LUFS    M: -22.3 S: -23.5     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.2 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.599979  TARGET:-23 LUFS    M: -22.6 S: -23.5     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.7 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.699979  TARGET:-23 LUFS    M: -23.2 S: -23.6     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -18.8 -18.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.799979  TARGET:-23 LUFS    M: -24.0 S: -23.5     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -18.5 -19.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.899979  TARGET:-23 LUFS    M: -25.0 S: -23.7     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -19.5 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 57.999979  TARGET:-23 LUFS    M: -25.6 S: -23.8     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.8 -20.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.099979  TARGET:-23 LUFS    M: -26.0 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.4 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.199979  TARGET:-23 LUFS    M: -25.5 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.3 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.299979  TARGET:-23 LUFS    M: -25.1 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.7 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.399979  TARGET:-23 LUFS    M: -24.7 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.2 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.499979  TARGET:-23 LUFS    M: -24.5 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.9 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.599979  TARGET:-23 LUFS    M: -25.3 S: -24.0     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -21.3 -20.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.699979  TARGET:-23 LUFS    M: -25.4 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.7 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.799979  TARGET:-23 LUFS    M: -25.4 S: -24.0     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.8 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.899979  TARGET:-23 LUFS    M: -25.4 S: -24.0     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -19.3 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 58.999979  TARGET:-23 LUFS    M: -24.6 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.0 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.099979  TARGET:-23 LUFS    M: -24.5 S: -23.9     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.3 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.199979  TARGET:-23 LUFS    M: -24.5 S: -24.0     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.2 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.299979  TARGET:-23 LUFS    M: -24.1 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.4 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.399979  TARGET:-23 LUFS    M: -24.7 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -18.4 -19.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.499979  TARGET:-23 LUFS    M: -24.4 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -14.3 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.599979  TARGET:-23 LUFS    M: -24.1 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.7 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.699979  TARGET:-23 LUFS    M: -24.4 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -18.1 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.799979  TARGET:-23 LUFS    M: -23.8 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.8 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.899979  TARGET:-23 LUFS    M: -23.6 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.5 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 59.999979  TARGET:-23 LUFS    M: -23.5 S: -24.1     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.5 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.099979  TARGET:-23 LUFS    M: -23.5 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -18.3 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.199979  TARGET:-23 LUFS    M: -23.6 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.6 -17.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.299979  TARGET:-23 LUFS    M: -24.1 S: -24.3     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.9 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.399979  TARGET:-23 LUFS    M: -24.2 S: -24.4     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.5 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.499979  TARGET:-23 LUFS    M: -24.6 S: -24.6     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -18.6 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.599979  TARGET:-23 LUFS    M: -24.2 S: -24.5     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -14.7 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.699979  TARGET:-23 LUFS    M: -23.9 S: -24.5     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.8 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.799979  TARGET:-23 LUFS    M: -24.1 S: -24.4     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.9 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.899979  TARGET:-23 LUFS    M: -23.6 S: -24.4     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.3 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 60.999979  TARGET:-23 LUFS    M: -24.1 S: -24.3     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -17.8 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.099979  TARGET:-23 LUFS    M: -24.6 S: -24.3     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -15.7 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.199979  TARGET:-23 LUFS    M: -23.6 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.299979  TARGET:-23 LUFS    M: -23.6 S: -24.2     I: -24.6 LUFS       LRA:   4.9 LU  FTPK: -16.7 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.399979  TARGET:-23 LUFS    M: -23.2 S: -24.1     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -16.4 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.499979  TARGET:-23 LUFS    M: -22.7 S: -24.0     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -17.0 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.599979  TARGET:-23 LUFS    M: -23.0 S: -23.9     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -16.3 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.699979  TARGET:-23 LUFS    M: -22.4 S: -23.8     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -14.5 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.799979  TARGET:-23 LUFS    M: -22.7 S: -23.8     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -16.9 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.899979  TARGET:-23 LUFS    M: -23.1 S: -23.7     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -18.8 -19.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 61.999979  TARGET:-23 LUFS    M: -23.6 S: -23.8     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -18.0 -18.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.099979  TARGET:-23 LUFS    M: -25.0 S: -23.8     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -18.7 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.199979  TARGET:-23 LUFS    M: -24.8 S: -23.8     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -14.9 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.299979  TARGET:-23 LUFS    M: -24.5 S: -23.8     I: -24.6 LUFS       LRA:   4.6 LU  FTPK: -15.3 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.399979  TARGET:-23 LUFS    M: -24.9 S: -23.8     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -18.9 -20.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.499979  TARGET:-23 LUFS    M: -24.5 S: -23.8     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -17.1 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.599979  TARGET:-23 LUFS    M: -24.5 S: -23.8     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -17.3 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.699979  TARGET:-23 LUFS    M: -25.0 S: -23.9     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -19.6 -19.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.799979  TARGET:-23 LUFS    M: -23.4 S: -23.7     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -13.6 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.899979  TARGET:-23 LUFS    M: -23.7 S: -23.8     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 62.999979  TARGET:-23 LUFS    M: -24.5 S: -24.0     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -21.3 -22.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.099979  TARGET:-23 LUFS    M: -23.8 S: -23.9     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -17.3 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.199979  TARGET:-23 LUFS    M: -24.9 S: -23.9     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -18.2 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.299979  TARGET:-23 LUFS    M: -23.9 S: -23.8     I: -24.6 LUFS       LRA:   4.5 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.399979  TARGET:-23 LUFS    M: -23.0 S: -23.8     I: -24.6 LUFS       LRA:   4.4 LU  FTPK: -14.9 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.499979  TARGET:-23 LUFS    M: -23.4 S: -23.7     I: -24.6 LUFS       LRA:   4.4 LU  FTPK: -17.3 -18.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.599979  TARGET:-23 LUFS    M: -23.0 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -16.2 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.699979  TARGET:-23 LUFS    M: -23.2 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -16.4 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.799979  TARGET:-23 LUFS    M: -23.6 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -19.4 -19.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.899979  TARGET:-23 LUFS    M: -22.8 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -14.5 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 63.999979  TARGET:-23 LUFS    M: -23.4 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -17.3 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.099979  TARGET:-23 LUFS    M: -24.1 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -17.2 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.199979  TARGET:-23 LUFS    M: -23.3 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -16.8 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.299979  TARGET:-23 LUFS    M: -23.6 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -14.8 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.399979  TARGET:-23 LUFS    M: -22.6 S: -23.5     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -14.8 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.499979  TARGET:-23 LUFS    M: -22.2 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -15.6 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.599979  TARGET:-23 LUFS    M: -22.6 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -17.4 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.699979  TARGET:-23 LUFS    M: -23.0 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -17.1 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.799979  TARGET:-23 LUFS    M: -23.6 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -17.0 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.899979  TARGET:-23 LUFS    M: -24.1 S: -23.7     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -17.5 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 64.999979  TARGET:-23 LUFS    M: -23.4 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -14.3 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.099979  TARGET:-23 LUFS    M: -23.9 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -19.5 -19.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.199979  TARGET:-23 LUFS    M: -24.2 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.299979  TARGET:-23 LUFS    M: -23.6 S: -23.6     I: -24.5 LUFS       LRA:   4.4 LU  FTPK: -15.9 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.399979  TARGET:-23 LUFS    M: -24.1 S: -23.5     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -17.8 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.499979  TARGET:-23 LUFS    M: -23.1 S: -23.4     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -14.6 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.599979  TARGET:-23 LUFS    M: -22.8 S: -23.4     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -15.7 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.699979  TARGET:-23 LUFS    M: -23.0 S: -23.3     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -17.6 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.799979  TARGET:-23 LUFS    M: -22.9 S: -23.4     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -16.0 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.899979  TARGET:-23 LUFS    M: -23.2 S: -23.3     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -16.8 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 65.999979  TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -16.7 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.099979  TARGET:-23 LUFS    M: -22.6 S: -23.2     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -14.7 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.199979  TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -16.4 -17.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.299979  TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -24.5 LUFS       LRA:   4.3 LU  FTPK: -17.7 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.399979  TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -17.3 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.499979  TARGET:-23 LUFS    M: -24.3 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -17.9 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.599979  TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -14.4 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.699979  TARGET:-23 LUFS    M: -23.3 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -15.6 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.799979  TARGET:-23 LUFS    M: -23.9 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -18.9 -20.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.899979  TARGET:-23 LUFS    M: -23.6 S: -23.4     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -15.6 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 66.999979  TARGET:-23 LUFS    M: -24.0 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -16.5 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.099979  TARGET:-23 LUFS    M: -23.6 S: -23.2     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -15.8 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.199979  TARGET:-23 LUFS    M: -22.7 S: -23.3     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -13.6 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.299979  TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.5 LUFS       LRA:   4.1 LU  FTPK: -19.5 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.399979  TARGET:-23 LUFS    M: -23.7 S: -23.5     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -16.2 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.499979  TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -14.9 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.599979  TARGET:-23 LUFS    M: -23.5 S: -23.4     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -16.5 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.699979  TARGET:-23 LUFS    M: -22.4 S: -23.3     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -14.5 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.799979  TARGET:-23 LUFS    M: -22.3 S: -23.3     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -15.9 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.899979  TARGET:-23 LUFS    M: -22.9 S: -23.3     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -17.4 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 67.999979  TARGET:-23 LUFS    M: -22.9 S: -23.3     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -15.4 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.099979  TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -17.1 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.199979  TARGET:-23 LUFS    M: -23.6 S: -23.2     I: -24.5 LUFS       LRA:   3.9 LU  FTPK: -14.2 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.299979  TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.4 LUFS       LRA:   3.9 LU  FTPK: -14.8 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.399979  TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -18.5 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.499979  TARGET:-23 LUFS    M: -23.2 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -15.5 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.599979  TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -15.9 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.699979  TARGET:-23 LUFS    M: -22.8 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -15.4 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.799979  TARGET:-23 LUFS    M: -21.9 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.5 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.899979  TARGET:-23 LUFS    M: -22.3 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -18.0 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 68.999979  TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -18.8 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.099979  TARGET:-23 LUFS    M: -22.8 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.0 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.199979  TARGET:-23 LUFS    M: -23.6 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -16.1 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.299979  TARGET:-23 LUFS    M: -23.3 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.7 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.399979  TARGET:-23 LUFS    M: -23.1 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -16.6 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.499979  TARGET:-23 LUFS    M: -24.1 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -19.3 -19.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.599979  TARGET:-23 LUFS    M: -24.6 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -20.2 -20.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.699979  TARGET:-23 LUFS    M: -25.3 S: -23.4     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -19.8 -20.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.799979  TARGET:-23 LUFS    M: -24.6 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.6 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.899979  TARGET:-23 LUFS    M: -22.9 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.1 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 69.999979  TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -16.3 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.099979  TARGET:-23 LUFS    M: -22.1 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -16.4 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.199979  TARGET:-23 LUFS    M: -23.1 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -17.4 -20.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.299979  TARGET:-23 LUFS    M: -24.4 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -17.1 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.399979  TARGET:-23 LUFS    M: -23.6 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -13.7 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.499979  TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.4 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.599979  TARGET:-23 LUFS    M: -22.8 S: -23.2     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -18.9 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.699979  TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -19.2 -19.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.799979  TARGET:-23 LUFS    M: -24.6 S: -23.4     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -14.8 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.899979  TARGET:-23 LUFS    M: -24.8 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -16.7 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 70.999979  TARGET:-23 LUFS    M: -23.8 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -13.7 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.099979  TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -18.7 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.199979  TARGET:-23 LUFS    M: -23.3 S: -23.4     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -15.3 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.299979  TARGET:-23 LUFS    M: -23.0 S: -23.3     I: -24.4 LUFS       LRA:   3.8 LU  FTPK: -15.1 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.399979  TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -15.0 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.499979  TARGET:-23 LUFS    M: -22.0 S: -23.1     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -13.6 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.599979  TARGET:-23 LUFS    M: -21.9 S: -23.2     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -15.0 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.699979  TARGET:-23 LUFS    M: -22.6 S: -23.3     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -19.8 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.799979  TARGET:-23 LUFS    M: -22.7 S: -23.4     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -14.9 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.899979  TARGET:-23 LUFS    M: -23.2 S: -23.3     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -14.7 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 71.999979  TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -16.6 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.099979  TARGET:-23 LUFS    M: -22.2 S: -23.2     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -14.1 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.199979  TARGET:-23 LUFS    M: -22.5 S: -23.2     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -16.9 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.299979  TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.4 LUFS       LRA:   3.7 LU  FTPK: -15.4 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.399979  TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -20.2 -19.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.499979  TARGET:-23 LUFS    M: -24.7 S: -23.3     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -18.1 -19.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.599979  TARGET:-23 LUFS    M: -23.7 S: -23.1     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -13.9 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.699979  TARGET:-23 LUFS    M: -23.6 S: -23.0     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -14.6 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.799979  TARGET:-23 LUFS    M: -23.2 S: -23.1     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -15.9 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.899979  TARGET:-23 LUFS    M: -22.4 S: -23.2     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -15.6 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 72.999979  TARGET:-23 LUFS    M: -22.2 S: -23.1     I: -24.4 LUFS       LRA:   3.6 LU  FTPK: -14.5 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.099979  TARGET:-23 LUFS    M: -21.6 S: -23.0     I: -24.3 LUFS       LRA:   3.6 LU  FTPK: -14.4 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.199979  TARGET:-23 LUFS    M: -21.3 S: -22.8     I: -24.3 LUFS       LRA:   3.6 LU  FTPK: -14.4 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.299979  TARGET:-23 LUFS    M: -21.8 S: -22.8     I: -24.3 LUFS       LRA:   3.6 LU  FTPK: -18.9 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.399979  TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.0 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.499979  TARGET:-23 LUFS    M: -22.8 S: -22.9     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.4 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.599979  TARGET:-23 LUFS    M: -23.1 S: -22.8     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.9 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.699979  TARGET:-23 LUFS    M: -22.0 S: -22.7     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.5 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.799979  TARGET:-23 LUFS    M: -22.0 S: -22.6     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.9 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.899979  TARGET:-23 LUFS    M: -22.7 S: -22.7     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -17.0 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 73.999979  TARGET:-23 LUFS    M: -22.6 S: -22.7     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -16.5 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.099979  TARGET:-23 LUFS    M: -23.4 S: -22.7     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -17.2 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.199979  TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.7 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.299979  TARGET:-23 LUFS    M: -22.5 S: -22.6     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.0 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.399979  TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -17.1 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.499979  TARGET:-23 LUFS    M: -23.2 S: -22.8     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -16.9 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.599979  TARGET:-23 LUFS    M: -24.5 S: -22.9     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -18.7 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.699979  TARGET:-23 LUFS    M: -25.3 S: -22.9     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -19.6 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.799979  TARGET:-23 LUFS    M: -23.8 S: -22.8     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -13.4 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.899979  TARGET:-23 LUFS    M: -23.6 S: -22.9     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -16.6 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 74.999979  TARGET:-23 LUFS    M: -23.6 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -20.5 -20.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.099979  TARGET:-23 LUFS    M: -24.1 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -19.0 -18.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.199979  TARGET:-23 LUFS    M: -25.6 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -16.9 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.299979  TARGET:-23 LUFS    M: -24.6 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.0 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.399979  TARGET:-23 LUFS    M: -24.0 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.1 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.499979  TARGET:-23 LUFS    M: -23.7 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -17.7 -19.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.599979  TARGET:-23 LUFS    M: -23.7 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.4 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.699979  TARGET:-23 LUFS    M: -23.8 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.8 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.799979  TARGET:-23 LUFS    M: -23.1 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.8 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.899979  TARGET:-23 LUFS    M: -22.0 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -13.2 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 75.999979  TARGET:-23 LUFS    M: -22.1 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.8 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.099979  TARGET:-23 LUFS    M: -22.4 S: -23.2     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.3 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.199979  TARGET:-23 LUFS    M: -22.1 S: -23.2     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.1 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.299979  TARGET:-23 LUFS    M: -22.4 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -15.5 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.399979  TARGET:-23 LUFS    M: -21.8 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -13.9 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.499979  TARGET:-23 LUFS    M: -21.9 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.9 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.599979  TARGET:-23 LUFS    M: -22.7 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -18.6 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.699979  TARGET:-23 LUFS    M: -23.3 S: -23.3     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -16.4 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.799979  TARGET:-23 LUFS    M: -24.3 S: -23.3     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -17.7 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.899979  TARGET:-23 LUFS    M: -24.9 S: -23.3     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -17.8 -18.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 76.999979  TARGET:-23 LUFS    M: -23.4 S: -23.2     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.0 -13.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.099979  TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -16.2 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.199979  TARGET:-23 LUFS    M: -22.8 S: -23.3     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.2 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.299979  TARGET:-23 LUFS    M: -22.0 S: -23.2     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.4 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.399979  TARGET:-23 LUFS    M: -22.1 S: -23.1     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.3 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.499979  TARGET:-23 LUFS    M: -21.5 S: -23.0     I: -24.3 LUFS       LRA:   3.5 LU  FTPK: -14.6 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.599979  TARGET:-23 LUFS    M: -21.6 S: -22.9     I: -24.2 LUFS       LRA:   3.5 LU  FTPK: -14.5 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.699979  TARGET:-23 LUFS    M: -22.3 S: -22.9     I: -24.2 LUFS       LRA:   3.5 LU  FTPK: -19.4 -19.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.799979  TARGET:-23 LUFS    M: -22.5 S: -22.9     I: -24.2 LUFS       LRA:   3.5 LU  FTPK: -13.8 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.899979  TARGET:-23 LUFS    M: -22.6 S: -22.8     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.8 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 77.999979  TARGET:-23 LUFS    M: -22.2 S: -22.7     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.7 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.099979  TARGET:-23 LUFS    M: -21.3 S: -22.5     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.6 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.199979  TARGET:-23 LUFS    M: -21.6 S: -22.5     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -17.1 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.299979  TARGET:-23 LUFS    M: -22.2 S: -22.6     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.6 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.399979  TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.8 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.499979  TARGET:-23 LUFS    M: -22.7 S: -22.4     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.7 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.599979  TARGET:-23 LUFS    M: -22.3 S: -22.3     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.0 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.699979  TARGET:-23 LUFS    M: -22.6 S: -22.4     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.2 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.799979  TARGET:-23 LUFS    M: -23.0 S: -22.5     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -19.6 -18.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.899979  TARGET:-23 LUFS    M: -24.0 S: -22.6     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.1 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 78.999979  TARGET:-23 LUFS    M: -25.3 S: -22.7     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -17.8 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.099979  TARGET:-23 LUFS    M: -24.9 S: -22.7     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.3 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.199979  TARGET:-23 LUFS    M: -23.5 S: -22.7     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.2 -13.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.299979  TARGET:-23 LUFS    M: -23.4 S: -22.8     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -18.9 -18.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.399979  TARGET:-23 LUFS    M: -23.7 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -18.9 -19.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.499979  TARGET:-23 LUFS    M: -24.7 S: -23.0     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -22.6 -24.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.599979  TARGET:-23 LUFS    M: -25.3 S: -23.0     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.9 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.699979  TARGET:-23 LUFS    M: -24.2 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.9 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.799979  TARGET:-23 LUFS    M: -24.0 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -17.8 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.899979  TARGET:-23 LUFS    M: -23.7 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -20.0 -20.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 79.999979  TARGET:-23 LUFS    M: -23.6 S: -23.0     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.6 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.099979  TARGET:-23 LUFS    M: -23.8 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.7 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.199979  TARGET:-23 LUFS    M: -22.7 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.7 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.299979  TARGET:-23 LUFS    M: -21.9 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.0 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.399979  TARGET:-23 LUFS    M: -22.7 S: -23.1     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -18.8 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.499979  TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.2 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.599979  TARGET:-23 LUFS    M: -23.4 S: -23.2     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.2 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.699979  TARGET:-23 LUFS    M: -23.5 S: -23.1     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.2 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.799979  TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.4 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.899979  TARGET:-23 LUFS    M: -22.5 S: -23.2     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -17.4 -17.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 80.999979  TARGET:-23 LUFS    M: -22.7 S: -23.2     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -18.0 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.099979  TARGET:-23 LUFS    M: -23.2 S: -23.4     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.9 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.199979  TARGET:-23 LUFS    M: -24.4 S: -23.5     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -20.0 -18.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.299979  TARGET:-23 LUFS    M: -23.9 S: -23.4     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.6 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.399979  TARGET:-23 LUFS    M: -23.6 S: -23.4     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.1 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.499979  TARGET:-23 LUFS    M: -23.7 S: -23.5     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.7 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.599979  TARGET:-23 LUFS    M: -23.4 S: -23.6     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -17.1 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.699979  TARGET:-23 LUFS    M: -23.5 S: -23.6     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.1 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.799979  TARGET:-23 LUFS    M: -23.1 S: -23.4     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.4 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.899979  TARGET:-23 LUFS    M: -22.4 S: -23.3     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.8 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 81.999979  TARGET:-23 LUFS    M: -22.5 S: -23.3     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -18.2 -18.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.099979  TARGET:-23 LUFS    M: -23.0 S: -23.3     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -18.2 -19.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.199979  TARGET:-23 LUFS    M: -23.0 S: -23.3     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.8 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.299979  TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -16.0 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.399979  TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.9 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.499979  TARGET:-23 LUFS    M: -21.9 S: -23.0     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -13.6 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.599979  TARGET:-23 LUFS    M: -22.5 S: -23.0     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -19.3 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.699979  TARGET:-23 LUFS    M: -22.1 S: -23.0     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.3 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.799979  TARGET:-23 LUFS    M: -22.1 S: -22.9     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.7 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.899979  TARGET:-23 LUFS    M: -22.0 S: -22.7     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -15.2 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 82.999979  TARGET:-23 LUFS    M: -21.4 S: -22.7     I: -24.2 LUFS       LRA:   3.6 LU  FTPK: -14.1 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.099979  TARGET:-23 LUFS    M: -21.8 S: -22.7     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -16.4 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.199979  TARGET:-23 LUFS    M: -22.2 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -15.2 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.299979  TARGET:-23 LUFS    M: -23.3 S: -22.9     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -16.7 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.399979  TARGET:-23 LUFS    M: -23.8 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -16.7 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.499979  TARGET:-23 LUFS    M: -22.8 S: -22.7     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -13.4 -13.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.599979  TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -14.4 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.699979  TARGET:-23 LUFS    M: -22.3 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK:  -7.7  -7.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.799979  TARGET:-23 LUFS    M: -22.7 S: -22.9     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -16.2 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.899979  TARGET:-23 LUFS    M: -24.0 S: -22.9     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -16.6 -18.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 83.999979  TARGET:-23 LUFS    M: -24.1 S: -22.9     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -16.5 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.099979  TARGET:-23 LUFS    M: -23.7 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.199979  TARGET:-23 LUFS    M: -23.8 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -18.0 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.299979  TARGET:-23 LUFS    M: -23.4 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -14.2 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.399979  TARGET:-23 LUFS    M: -22.6 S: -22.8     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -14.4 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.499979  TARGET:-23 LUFS    M: -22.4 S: -22.7     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -15.3 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.599979  TARGET:-23 LUFS    M: -21.5 S: -22.5     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -13.5 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.699979  TARGET:-23 LUFS    M: -21.6 S: -22.6     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -15.2 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.799979  TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -17.1 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.899979  TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -14.6 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 84.999979  TARGET:-23 LUFS    M: -22.5 S: -22.5     I: -24.1 LUFS       LRA:   3.6 LU  FTPK: -14.8 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.099979  TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -16.3 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.199979  TARGET:-23 LUFS    M: -21.9 S: -22.5     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.3 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.299979  TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -16.0 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.399979  TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.8 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.499979  TARGET:-23 LUFS    M: -22.3 S: -22.5     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -17.7 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.599979  TARGET:-23 LUFS    M: -23.4 S: -22.6     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -21.7 -20.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.699979  TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -13.6 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.799979  TARGET:-23 LUFS    M: -23.3 S: -22.6     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.3 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.899979  TARGET:-23 LUFS    M: -23.1 S: -22.7     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 85.999979  TARGET:-23 LUFS    M: -21.9 S: -22.7     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -15.4 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.099979  TARGET:-23 LUFS    M: -21.7 S: -22.6     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.3 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.199979  TARGET:-23 LUFS    M: -21.0 S: -22.4     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.299979  TARGET:-23 LUFS    M: -21.0 S: -22.4     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.399979  TARGET:-23 LUFS    M: -21.6 S: -22.4     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -19.3 -19.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.499979  TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.5 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.599979  TARGET:-23 LUFS    M: -22.5 S: -22.4     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.5 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.699979  TARGET:-23 LUFS    M: -22.5 S: -22.4     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -16.1 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.799979  TARGET:-23 LUFS    M: -21.6 S: -22.3     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -13.8 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.899979  TARGET:-23 LUFS    M: -21.7 S: -22.2     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -16.1 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 86.999979  TARGET:-23 LUFS    M: -22.5 S: -22.2     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -17.2 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.099979  TARGET:-23 LUFS    M: -21.9 S: -22.2     I: -24.1 LUFS       LRA:   3.7 LU  FTPK: -14.4 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.199979  TARGET:-23 LUFS    M: -21.8 S: -22.0     I: -24.0 LUFS       LRA:   3.7 LU  FTPK: -13.9 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.299979  TARGET:-23 LUFS    M: -21.1 S: -21.9     I: -24.0 LUFS       LRA:   3.7 LU  FTPK: -14.5 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.399979  TARGET:-23 LUFS    M: -21.1 S: -22.0     I: -24.0 LUFS       LRA:   3.7 LU  FTPK: -14.4 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.499979  TARGET:-23 LUFS    M: -22.0 S: -22.1     I: -24.0 LUFS       LRA:   3.7 LU  FTPK: -16.5 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.599979  TARGET:-23 LUFS    M: -23.2 S: -22.2     I: -24.0 LUFS       LRA:   3.7 LU  FTPK: -17.3 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.699979  TARGET:-23 LUFS    M: -24.5 S: -22.2     I: -24.0 LUFS       LRA:   3.7 LU  FTPK: -16.8 -18.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.799979  TARGET:-23 LUFS    M: -23.9 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.1 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.899979  TARGET:-23 LUFS    M: -22.6 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -13.5 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 87.999979  TARGET:-23 LUFS    M: -22.2 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.6 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.099979  TARGET:-23 LUFS    M: -22.2 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -17.0 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.199979  TARGET:-23 LUFS    M: -22.4 S: -22.3     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.6 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.299979  TARGET:-23 LUFS    M: -22.7 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -15.8 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.399979  TARGET:-23 LUFS    M: -22.3 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -14.5 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.499979  TARGET:-23 LUFS    M: -22.5 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -14.9 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.599979  TARGET:-23 LUFS    M: -22.7 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -17.3 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.699979  TARGET:-23 LUFS    M: -23.1 S: -22.3     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -15.4 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.799979  TARGET:-23 LUFS    M: -23.4 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -15.6 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.899979  TARGET:-23 LUFS    M: -22.9 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.0 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 88.999979  TARGET:-23 LUFS    M: -22.1 S: -22.2     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -13.9 -13.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.099979  TARGET:-23 LUFS    M: -22.4 S: -22.4     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -17.3 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.199979  TARGET:-23 LUFS    M: -22.7 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.6 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.299979  TARGET:-23 LUFS    M: -22.3 S: -22.4     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -14.6 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.399979  TARGET:-23 LUFS    M: -22.7 S: -22.4     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.6 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.499979  TARGET:-23 LUFS    M: -22.0 S: -22.3     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.599979  TARGET:-23 LUFS    M: -21.9 S: -22.4     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -14.9 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.699979  TARGET:-23 LUFS    M: -22.3 S: -22.4     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -17.8 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.799979  TARGET:-23 LUFS    M: -22.6 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -17.0 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.899979  TARGET:-23 LUFS    M: -23.2 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.7 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 89.999979  TARGET:-23 LUFS    M: -23.5 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.2 -17.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.099979  TARGET:-23 LUFS    M: -22.7 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -13.5 -13.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.199979  TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -17.5 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.299979  TARGET:-23 LUFS    M: -23.4 S: -22.8     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.9 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.399979  TARGET:-23 LUFS    M: -22.9 S: -22.8     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.9 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.499979  TARGET:-23 LUFS    M: -23.1 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -13.8 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.599979  TARGET:-23 LUFS    M: -22.1 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -14.6 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.699979  TARGET:-23 LUFS    M: -21.9 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.2 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.799979  TARGET:-23 LUFS    M: -22.1 S: -22.6     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.3 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.899979  TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.9 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 90.999979  TARGET:-23 LUFS    M: -23.0 S: -22.6     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -15.8 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.099979  TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -13.5 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.199979  TARGET:-23 LUFS    M: -22.1 S: -22.5     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -13.9 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.299979  TARGET:-23 LUFS    M: -22.5 S: -22.6     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -17.6 -19.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.399979  TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.5 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.499979  TARGET:-23 LUFS    M: -23.2 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.5 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.599979  TARGET:-23 LUFS    M: -24.1 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -17.2 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.699979  TARGET:-23 LUFS    M: -23.2 S: -22.6     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -14.3 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.799979  TARGET:-23 LUFS    M: -23.4 S: -22.7     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -17.4 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.899979  TARGET:-23 LUFS    M: -23.6 S: -22.8     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.9 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 91.999979  TARGET:-23 LUFS    M: -23.6 S: -22.9     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.6 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.099979  TARGET:-23 LUFS    M: -24.2 S: -22.8     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -16.1 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.199979  TARGET:-23 LUFS    M: -23.1 S: -22.8     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -13.3 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.299979  TARGET:-23 LUFS    M: -22.4 S: -22.8     I: -24.0 LUFS       LRA:   3.9 LU  FTPK: -14.5 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.399979  TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.6 -17.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.499979  TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -18.1 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.599979  TARGET:-23 LUFS    M: -23.7 S: -23.0     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -17.3 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.699979  TARGET:-23 LUFS    M: -23.8 S: -23.0     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.0 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.799979  TARGET:-23 LUFS    M: -23.0 S: -22.9     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -14.7 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.899979  TARGET:-23 LUFS    M: -23.2 S: -23.0     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -17.8 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 92.999979  TARGET:-23 LUFS    M: -23.0 S: -23.0     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -17.0 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.099979  TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -16.0 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.199979  TARGET:-23 LUFS    M: -23.5 S: -23.0     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -15.0 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.299979  TARGET:-23 LUFS    M: -22.3 S: -22.8     I: -24.0 LUFS       LRA:   3.8 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.399979  TARGET:-23 LUFS    M: -22.1 S: -22.8     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -13.8 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.499979  TARGET:-23 LUFS    M: -22.5 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.7 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.599979  TARGET:-23 LUFS    M: -22.6 S: -23.1     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.2 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.699979  TARGET:-23 LUFS    M: -23.2 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.1 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.799979  TARGET:-23 LUFS    M: -23.4 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.0 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.899979  TARGET:-23 LUFS    M: -22.6 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.2 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 93.999979  TARGET:-23 LUFS    M: -22.7 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.8 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.099979  TARGET:-23 LUFS    M: -22.9 S: -23.1     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.9 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.199979  TARGET:-23 LUFS    M: -22.6 S: -23.1     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.7 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.299979  TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.6 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.399979  TARGET:-23 LUFS    M: -22.4 S: -23.0     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -13.8 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.499979  TARGET:-23 LUFS    M: -22.2 S: -22.9     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.2 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.599979  TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.6 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.699979  TARGET:-23 LUFS    M: -22.4 S: -22.9     I: -23.9 LUFS       LRA:   3.8 LU  FTPK:  -6.6  -6.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.799979  TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.8 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.899979  TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.1 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 94.999979  TARGET:-23 LUFS    M: -21.8 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.3 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.099979  TARGET:-23 LUFS    M: -22.1 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.0 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.199979  TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.4 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.299979  TARGET:-23 LUFS    M: -22.2 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.2 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.399979  TARGET:-23 LUFS    M: -22.6 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.2 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.499979  TARGET:-23 LUFS    M: -21.8 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -13.4 -12.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.599979  TARGET:-23 LUFS    M: -21.7 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.6 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.699979  TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.7 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.799979  TARGET:-23 LUFS    M: -22.1 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.2 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.899979  TARGET:-23 LUFS    M: -22.3 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.8 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 95.999979  TARGET:-23 LUFS    M: -22.2 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.0 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.099979  TARGET:-23 LUFS    M: -21.7 S: -22.3     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.4 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.199979  TARGET:-23 LUFS    M: -22.3 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.2 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.299979  TARGET:-23 LUFS    M: -23.1 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.6 -16.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.399979  TARGET:-23 LUFS    M: -23.2 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.8 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.499979  TARGET:-23 LUFS    M: -23.3 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.5 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.599979  TARGET:-23 LUFS    M: -22.2 S: -22.3     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -13.2 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.699979  TARGET:-23 LUFS    M: -22.2 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.5 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.799979  TARGET:-23 LUFS    M: -22.7 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -18.1 -17.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.899979  TARGET:-23 LUFS    M: -23.2 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.0 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 96.999979  TARGET:-23 LUFS    M: -24.0 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.4 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.099979  TARGET:-23 LUFS    M: -23.6 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.9 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.199979  TARGET:-23 LUFS    M: -23.0 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.9 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.299979  TARGET:-23 LUFS    M: -23.2 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.8 -17.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.399979  TARGET:-23 LUFS    M: -23.5 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.3 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.499979  TARGET:-23 LUFS    M: -23.2 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.0 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.599979  TARGET:-23 LUFS    M: -22.9 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.6 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.699979  TARGET:-23 LUFS    M: -21.9 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -13.4 -13.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.799979  TARGET:-23 LUFS    M: -22.0 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.6 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.899979  TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -18.5 -18.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 97.999979  TARGET:-23 LUFS    M: -22.5 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.5 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.099979  TARGET:-23 LUFS    M: -23.3 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -16.0 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.199979  TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -12.4 -12.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.299979  TARGET:-23 LUFS    M: -21.9 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -12.6 -12.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.399979  TARGET:-23 LUFS    M: -22.3 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -17.2 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.499979  TARGET:-23 LUFS    M: -22.0 S: -22.7     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.8 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.599979  TARGET:-23 LUFS    M: -21.8 S: -22.6     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -14.6 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.699979  TARGET:-23 LUFS    M: -21.8 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.9 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.799979  TARGET:-23 LUFS    M: -21.2 S: -22.4     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -13.6 -13.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.899979  TARGET:-23 LUFS    M: -21.4 S: -22.5     I: -23.9 LUFS       LRA:   3.8 LU  FTPK: -15.6 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 98.999979  TARGET:-23 LUFS    M: -22.1 S: -22.6     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -17.9 -17.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.099979  TARGET:-23 LUFS    M: -22.4 S: -22.6     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -15.2 -15.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.199979  TARGET:-23 LUFS    M: -22.7 S: -22.5     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -14.1 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.299979  TARGET:-23 LUFS    M: -22.0 S: -22.4     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -14.1 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.399979  TARGET:-23 LUFS    M: -21.8 S: -22.4     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -15.1 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.499979  TARGET:-23 LUFS    M: -22.0 S: -22.4     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -17.2 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.599979  TARGET:-23 LUFS    M: -22.3 S: -22.5     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -15.8 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.699979  TARGET:-23 LUFS    M: -22.7 S: -22.4     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -16.4 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.799979  TARGET:-23 LUFS    M: -23.0 S: -22.4     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -18.8 -18.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.899979  TARGET:-23 LUFS    M: -22.1 S: -22.3     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -13.6 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 99.999979  TARGET:-23 LUFS    M: -22.4 S: -22.3     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -16.0 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.099979 TARGET:-23 LUFS    M: -22.8 S: -22.3     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -17.7 -17.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.199979 TARGET:-23 LUFS    M: -22.0 S: -22.3     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -14.7 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.299979 TARGET:-23 LUFS    M: -22.3 S: -22.2     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -15.1 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.399979 TARGET:-23 LUFS    M: -21.8 S: -22.1     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -14.1 -14.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.499979 TARGET:-23 LUFS    M: -21.6 S: -22.1     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -14.1 -15.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.599979 TARGET:-23 LUFS    M: -22.2 S: -22.2     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -16.8 -16.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.699979 TARGET:-23 LUFS    M: -22.6 S: -22.3     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -15.8 -15.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.799979 TARGET:-23 LUFS    M: -22.9 S: -22.2     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -14.8 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.899979 TARGET:-23 LUFS    M: -22.7 S: -22.1     I: -23.8 LUFS       LRA:   3.8 LU  FTPK: -16.1 -16.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 100.999979 TARGET:-23 LUFS    M: -22.0 S: -22.1     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -13.7 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.099979 TARGET:-23 LUFS    M: -22.3 S: -22.2     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.5 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.199979 TARGET:-23 LUFS    M: -22.7 S: -22.2     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.5 -17.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.299979 TARGET:-23 LUFS    M: -23.6 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -19.1 -20.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.399979 TARGET:-23 LUFS    M: -24.0 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.0 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.499979 TARGET:-23 LUFS    M: -23.0 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.2 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.599979 TARGET:-23 LUFS    M: -23.3 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.2 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.699979 TARGET:-23 LUFS    M: -22.5 S: -22.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.5 -16.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.799979 TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.4 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.899979 TARGET:-23 LUFS    M: -22.5 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.8 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 101.999979 TARGET:-23 LUFS    M: -22.1 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.4 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.099979 TARGET:-23 LUFS    M: -21.7 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.1 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.199979 TARGET:-23 LUFS    M: -22.2 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.3 -15.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.299979 TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.5 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.399979 TARGET:-23 LUFS    M: -21.6 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.1 -14.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.499979 TARGET:-23 LUFS    M: -21.8 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -13.8 -14.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.599979 TARGET:-23 LUFS    M: -21.3 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -13.9 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.699979 TARGET:-23 LUFS    M: -21.5 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.7 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.799979 TARGET:-23 LUFS    M: -22.0 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.6 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.899979 TARGET:-23 LUFS    M: -22.2 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.6 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 102.999979 TARGET:-23 LUFS    M: -22.8 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.0 -15.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.099979 TARGET:-23 LUFS    M: -22.9 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.2 -13.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.199979 TARGET:-23 LUFS    M: -22.4 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.1 -14.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.299979 TARGET:-23 LUFS    M: -22.9 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -18.0 -18.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.399979 TARGET:-23 LUFS    M: -23.1 S: -22.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.5 -15.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.499979 TARGET:-23 LUFS    M: -22.8 S: -22.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.8 -17.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.599979 TARGET:-23 LUFS    M: -23.0 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.3 -15.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.699979 TARGET:-23 LUFS    M: -22.2 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.1 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.799979 TARGET:-23 LUFS    M: -22.1 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.0 -16.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.899979 TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -17.2 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 103.999979 TARGET:-23 LUFS    M: -22.1 S: -22.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.3 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.099979 TARGET:-23 LUFS    M: -22.0 S: -22.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -13.5 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.199979 TARGET:-23 LUFS    M: -21.5 S: -22.2     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -12.8 -14.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.299979 TARGET:-23 LUFS    M: -20.9 S: -22.1     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.6 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.399979 TARGET:-23 LUFS    M: -21.0 S: -22.0     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.0 -14.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.499979 TARGET:-23 LUFS    M: -21.3 S: -22.1     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -15.4 -15.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.599979 TARGET:-23 LUFS    M: -21.4 S: -22.0     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -15.8 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.699979 TARGET:-23 LUFS    M: -21.8 S: -22.0     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -14.8 -14.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.799979 TARGET:-23 LUFS    M: -22.6 S: -22.1     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -16.0 -16.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.899979 TARGET:-23 LUFS    M: -23.8 S: -22.2     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -22.4 -22.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 104.999979 TARGET:-23 LUFS    M: -25.7 S: -22.3     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -19.6 -21.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.099979 TARGET:-23 LUFS    M: -28.3 S: -22.5     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -20.5 -20.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.199979 TARGET:-23 LUFS    M: -30.2 S: -22.6     I: -23.7 LUFS       LRA:   3.9 LU  FTPK: -21.9 -23.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.299979 TARGET:-23 LUFS    M: -29.1 S: -22.7     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.4 -16.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.399979 TARGET:-23 LUFS    M: -28.6 S: -22.9     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -19.9 -21.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.499979 TARGET:-23 LUFS    M: -29.6 S: -23.1     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -29.3 -28.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.599979 TARGET:-23 LUFS    M: -28.9 S: -23.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.7 -17.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.699979 TARGET:-23 LUFS    M: -29.6 S: -23.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.6 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.799979 TARGET:-23 LUFS    M: -28.8 S: -23.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -20.8 -21.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.899979 TARGET:-23 LUFS    M: -28.6 S: -23.7     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -24.2 -24.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 105.999979 TARGET:-23 LUFS    M: -28.8 S: -23.8     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -17.8 -18.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.099979 TARGET:-23 LUFS    M: -29.5 S: -23.9     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -27.4 -27.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.199979 TARGET:-23 LUFS    M: -32.0 S: -24.2     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -31.8 -32.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.299979 TARGET:-23 LUFS    M: -29.1 S: -24.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -14.5 -14.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.399979 TARGET:-23 LUFS    M: -27.4 S: -24.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.4 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.499979 TARGET:-23 LUFS    M: -26.6 S: -24.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -19.6 -19.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.599979 TARGET:-23 LUFS    M: -26.1 S: -24.6     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -25.7 -25.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.699979 TARGET:-23 LUFS    M: -26.7 S: -24.9     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -19.5 -19.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.799979 TARGET:-23 LUFS    M: -28.2 S: -25.0     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -25.4 -26.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.899979 TARGET:-23 LUFS    M: -29.8 S: -25.2     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -29.3 -28.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 106.999979 TARGET:-23 LUFS    M: -30.0 S: -25.6     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.1 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.099979 TARGET:-23 LUFS    M: -31.4 S: -26.0     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -24.3 -26.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.199979 TARGET:-23 LUFS    M: -32.4 S: -26.4     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -21.8 -22.4 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.299979 TARGET:-23 LUFS    M: -31.6 S: -27.0     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -24.4 -24.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.399979 TARGET:-23 LUFS    M: -31.6 S: -27.5     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -22.2 -23.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.499979 TARGET:-23 LUFS    M: -28.9 S: -27.8     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -15.4 -16.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.599979 TARGET:-23 LUFS    M: -28.8 S: -28.3     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -22.1 -22.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.699979 TARGET:-23 LUFS    M: -29.5 S: -29.0     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -34.6 -35.8 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.799979 TARGET:-23 LUFS    M: -28.8 S: -29.1     I: -23.8 LUFS       LRA:   3.9 LU  FTPK: -16.4 -16.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.899979 TARGET:-23 LUFS    M: -30.0 S: -29.1     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -16.9 -16.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 107.999979 TARGET:-23 LUFS    M: -29.1 S: -28.9     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -23.2 -23.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.099979 TARGET:-23 LUFS    M: -29.0 S: -29.1     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -23.7 -26.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.199979 TARGET:-23 LUFS    M: -29.4 S: -29.0     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -15.1 -14.9 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.299979 TARGET:-23 LUFS    M: -30.7 S: -29.2     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -30.4 -30.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.399979 TARGET:-23 LUFS    M: -33.1 S: -29.4     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -33.1 -33.2 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.499979 TARGET:-23 LUFS    M: -31.3 S: -29.2     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -16.8 -17.3 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.599979 TARGET:-23 LUFS    M: -29.0 S: -29.0     I: -23.8 LUFS       LRA:   4.0 LU  FTPK: -15.6 -15.1 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.699979 TARGET:-23 LUFS    M: -27.8 S: -29.0     I: -23.9 LUFS       LRA:   4.0 LU  FTPK: -19.8 -21.6 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.799979 TARGET:-23 LUFS    M: -27.1 S: -29.1     I: -23.9 LUFS       LRA:   4.0 LU  FTPK: -24.4 -24.5 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.899979 TARGET:-23 LUFS    M: -26.9 S: -28.9     I: -23.9 LUFS       LRA:   4.0 LU  FTPK: -14.8 -14.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 108.999979 TARGET:-23 LUFS    M: -28.7 S: -29.0     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -26.5 -25.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.099979 TARGET:-23 LUFS    M: -29.5 S: -29.0     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -15.3 -15.7 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.199979 TARGET:-23 LUFS    M: -29.9 S: -28.9     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -21.8 -21.0 dBFS  TPK:  -6.0  -6.3 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.299979 TARGET:-23 LUFS    M: -28.3 S: -28.8     I: -23.9 LUFS       LRA:   4.1 LU  FTPK:  -6.3  -6.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.399979 TARGET:-23 LUFS    M: -28.1 S: -29.1     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -19.0 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.499979 TARGET:-23 LUFS    M: -28.5 S: -29.3     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -25.8 -27.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.599979 TARGET:-23 LUFS    M: -28.2 S: -29.3     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -18.5 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.699979 TARGET:-23 LUFS    M: -28.6 S: -29.2     I: -23.9 LUFS       LRA:   4.1 LU  FTPK: -16.2 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.799979 TARGET:-23 LUFS    M: -29.0 S: -29.2     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -24.0 -24.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.899979 TARGET:-23 LUFS    M: -29.2 S: -29.3     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -32.2 -34.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 109.999979 TARGET:-23 LUFS    M: -28.6 S: -29.1     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -14.7 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.099979 TARGET:-23 LUFS    M: -29.1 S: -28.9     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -15.7 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.199979 TARGET:-23 LUFS    M: -28.2 S: -28.8     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -21.1 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.299979 TARGET:-23 LUFS    M: -28.2 S: -28.9     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -31.2 -31.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.399979 TARGET:-23 LUFS    M: -28.4 S: -28.8     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -16.3 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.499979 TARGET:-23 LUFS    M: -29.9 S: -29.1     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -27.7 -27.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.599979 TARGET:-23 LUFS    M: -31.0 S: -29.0     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -15.6 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.699979 TARGET:-23 LUFS    M: -28.0 S: -28.7     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -20.9 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.799979 TARGET:-23 LUFS    M: -26.6 S: -28.4     I: -23.9 LUFS       LRA:   4.2 LU  FTPK: -15.5 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.899979 TARGET:-23 LUFS    M: -26.0 S: -28.4     I: -23.9 LUFS       LRA:   4.3 LU  FTPK: -22.2 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 110.999979 TARGET:-23 LUFS    M: -26.0 S: -28.5     I: -23.9 LUFS       LRA:   4.4 LU  FTPK: -25.9 -26.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.099979 TARGET:-23 LUFS    M: -26.5 S: -28.3     I: -23.9 LUFS       LRA:   4.5 LU  FTPK: -20.3 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.199979 TARGET:-23 LUFS    M: -28.6 S: -28.3     I: -23.9 LUFS       LRA:   4.6 LU  FTPK: -24.7 -25.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.299979 TARGET:-23 LUFS    M: -29.2 S: -28.3     I: -23.9 LUFS       LRA:   4.6 LU  FTPK: -15.8 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.399979 TARGET:-23 LUFS    M: -29.5 S: -28.2     I: -23.9 LUFS       LRA:   4.6 LU  FTPK: -26.4 -27.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.499979 TARGET:-23 LUFS    M: -31.6 S: -28.3     I: -23.9 LUFS       LRA:   4.6 LU  FTPK: -23.6 -23.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.599979 TARGET:-23 LUFS    M: -31.5 S: -28.6     I: -23.9 LUFS       LRA:   4.7 LU  FTPK: -23.7 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.699979 TARGET:-23 LUFS    M: -32.5 S: -28.7     I: -23.9 LUFS       LRA:   4.7 LU  FTPK: -22.7 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.799979 TARGET:-23 LUFS    M: -32.5 S: -28.8     I: -23.9 LUFS       LRA:   4.9 LU  FTPK: -26.5 -26.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.899979 TARGET:-23 LUFS    M: -30.6 S: -28.8     I: -23.9 LUFS       LRA:   5.1 LU  FTPK: -17.4 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 111.999979 TARGET:-23 LUFS    M: -31.6 S: -28.8     I: -23.9 LUFS       LRA:   5.2 LU  FTPK: -29.9 -31.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.099979 TARGET:-23 LUFS    M: -32.3 S: -28.9     I: -23.9 LUFS       LRA:   5.2 LU  FTPK: -35.8 -33.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.199979 TARGET:-23 LUFS    M: -31.0 S: -28.9     I: -23.9 LUFS       LRA:   5.2 LU  FTPK: -16.8 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.299979 TARGET:-23 LUFS    M: -31.6 S: -29.1     I: -23.9 LUFS       LRA:   5.2 LU  FTPK: -19.3 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.399979 TARGET:-23 LUFS    M: -30.1 S: -29.1     I: -24.0 LUFS       LRA:   5.2 LU  FTPK: -20.1 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.499979 TARGET:-23 LUFS    M: -29.9 S: -29.1     I: -24.0 LUFS       LRA:   5.4 LU  FTPK: -26.5 -28.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.599979 TARGET:-23 LUFS    M: -30.7 S: -29.2     I: -24.0 LUFS       LRA:   5.5 LU  FTPK: -19.3 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.699979 TARGET:-23 LUFS    M: -31.8 S: -29.5     I: -24.0 LUFS       LRA:   5.6 LU  FTPK: -24.6 -24.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.799979 TARGET:-23 LUFS    M: -33.2 S: -29.5     I: -24.0 LUFS       LRA:   5.6 LU  FTPK: -20.9 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.899979 TARGET:-23 LUFS    M: -32.7 S: -29.4     I: -24.0 LUFS       LRA:   5.6 LU  FTPK: -27.9 -26.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 112.999979 TARGET:-23 LUFS    M: -30.7 S: -29.5     I: -24.0 LUFS       LRA:   5.6 LU  FTPK: -19.2 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.099979 TARGET:-23 LUFS    M: -29.2 S: -29.5     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -18.3 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.199979 TARGET:-23 LUFS    M: -28.7 S: -29.6     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -20.7 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.299979 TARGET:-23 LUFS    M: -28.3 S: -29.5     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -22.0 -23.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.399979 TARGET:-23 LUFS    M: -29.1 S: -29.6     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -22.2 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.499979 TARGET:-23 LUFS    M: -30.1 S: -29.5     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -23.3 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.599979 TARGET:-23 LUFS    M: -29.7 S: -29.4     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -17.8 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.699979 TARGET:-23 LUFS    M: -29.2 S: -29.7     I: -24.0 LUFS       LRA:   5.7 LU  FTPK: -19.1 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.799979 TARGET:-23 LUFS    M: -29.2 S: -30.2     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -23.1 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.899979 TARGET:-23 LUFS    M: -29.1 S: -30.3     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -23.3 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 113.999979 TARGET:-23 LUFS    M: -29.9 S: -30.3     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -25.4 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.099979 TARGET:-23 LUFS    M: -31.3 S: -30.6     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -27.6 -26.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.199979 TARGET:-23 LUFS    M: -29.3 S: -30.3     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -16.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.299979 TARGET:-23 LUFS    M: -29.2 S: -30.3     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -25.6 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.399979 TARGET:-23 LUFS    M: -28.6 S: -30.1     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -21.4 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.499979 TARGET:-23 LUFS    M: -27.3 S: -29.9     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -21.3 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.599979 TARGET:-23 LUFS    M: -27.7 S: -29.7     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -16.5 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.699979 TARGET:-23 LUFS    M: -26.5 S: -29.3     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -16.1 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.799979 TARGET:-23 LUFS    M: -26.5 S: -29.2     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -19.6 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.899979 TARGET:-23 LUFS    M: -26.2 S: -29.1     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -21.4 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 114.999979 TARGET:-23 LUFS    M: -26.7 S: -29.0     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -23.7 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.099979 TARGET:-23 LUFS    M: -27.0 S: -28.7     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -18.6 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.199979 TARGET:-23 LUFS    M: -25.5 S: -28.3     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -14.4 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.299979 TARGET:-23 LUFS    M: -26.0 S: -28.3     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -19.3 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.399979 TARGET:-23 LUFS    M: -26.2 S: -28.4     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -27.9 -25.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.499979 TARGET:-23 LUFS    M: -26.3 S: -28.2     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -17.8 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.599979 TARGET:-23 LUFS    M: -28.3 S: -28.1     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -23.2 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.699979 TARGET:-23 LUFS    M: -27.7 S: -27.9     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -13.8 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.799979 TARGET:-23 LUFS    M: -25.6 S: -27.6     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -13.8 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.899979 TARGET:-23 LUFS    M: -25.9 S: -27.5     I: -24.0 LUFS       LRA:   5.9 LU  FTPK: -22.0 -19.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 115.999979 TARGET:-23 LUFS    M: -26.2 S: -27.6     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -25.0 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.099979 TARGET:-23 LUFS    M: -27.4 S: -27.7     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -25.5 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.199979 TARGET:-23 LUFS    M: -31.0 S: -27.7     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -27.6 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.299979 TARGET:-23 LUFS    M: -27.7 S: -27.4     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -14.3 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.399979 TARGET:-23 LUFS    M: -26.2 S: -27.2     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -17.4 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.499979 TARGET:-23 LUFS    M: -25.0 S: -27.0     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -17.1 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.599979 TARGET:-23 LUFS    M: -23.8 S: -26.8     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -17.3 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.699979 TARGET:-23 LUFS    M: -24.4 S: -26.7     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -15.8 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.799979 TARGET:-23 LUFS    M: -24.2 S: -26.5     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -14.9 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.899979 TARGET:-23 LUFS    M: -24.6 S: -26.4     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -16.5 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 116.999979 TARGET:-23 LUFS    M: -24.7 S: -26.2     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -17.4 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.099979 TARGET:-23 LUFS    M: -25.1 S: -26.1     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -18.6 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.199979 TARGET:-23 LUFS    M: -25.4 S: -26.0     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -17.2 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.299979 TARGET:-23 LUFS    M: -24.4 S: -25.8     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -14.8 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.399979 TARGET:-23 LUFS    M: -24.9 S: -25.8     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -17.8 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.499979 TARGET:-23 LUFS    M: -25.4 S: -25.8     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -21.6 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.599979 TARGET:-23 LUFS    M: -25.5 S: -25.8     I: -24.0 LUFS       LRA:   5.8 LU  FTPK: -16.2 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.699979 TARGET:-23 LUFS    M: -26.6 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.8 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.799979 TARGET:-23 LUFS    M: -26.7 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.4 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.899979 TARGET:-23 LUFS    M: -25.0 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.6 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 117.999979 TARGET:-23 LUFS    M: -25.3 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.9 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.099979 TARGET:-23 LUFS    M: -25.4 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.7 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.199979 TARGET:-23 LUFS    M: -25.1 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.1 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.299979 TARGET:-23 LUFS    M: -27.1 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.3 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.399979 TARGET:-23 LUFS    M: -25.5 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.9 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.499979 TARGET:-23 LUFS    M: -25.6 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.0 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.599979 TARGET:-23 LUFS    M: -25.7 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.5 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.699979 TARGET:-23 LUFS    M: -24.6 S: -25.4     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -16.7 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.799979 TARGET:-23 LUFS    M: -25.1 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.4 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.899979 TARGET:-23 LUFS    M: -24.3 S: -25.3     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.8 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 118.999979 TARGET:-23 LUFS    M: -24.7 S: -25.3     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -18.0 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.099979 TARGET:-23 LUFS    M: -24.9 S: -25.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.4 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.199979 TARGET:-23 LUFS    M: -25.7 S: -25.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.9 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.299979 TARGET:-23 LUFS    M: -26.3 S: -25.2     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -16.3 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.399979 TARGET:-23 LUFS    M: -24.9 S: -25.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.5 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.499979 TARGET:-23 LUFS    M: -24.7 S: -25.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -15.1 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.599979 TARGET:-23 LUFS    M: -24.7 S: -25.2     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.9 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.699979 TARGET:-23 LUFS    M: -24.8 S: -25.3     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -15.2 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.799979 TARGET:-23 LUFS    M: -26.0 S: -25.4     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.6 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.899979 TARGET:-23 LUFS    M: -27.3 S: -25.4     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.2 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 119.999979 TARGET:-23 LUFS    M: -25.7 S: -25.4     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.9 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.099979 TARGET:-23 LUFS    M: -26.3 S: -25.4     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.6 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.199979 TARGET:-23 LUFS    M: -26.4 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.299979 TARGET:-23 LUFS    M: -25.4 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.3 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.399979 TARGET:-23 LUFS    M: -27.5 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -23.7 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.499979 TARGET:-23 LUFS    M: -25.9 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.3 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.599979 TARGET:-23 LUFS    M: -26.1 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.8 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.699979 TARGET:-23 LUFS    M: -27.0 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.4 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.799979 TARGET:-23 LUFS    M: -26.2 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.5 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.899979 TARGET:-23 LUFS    M: -27.5 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -18.5 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 120.999979 TARGET:-23 LUFS    M: -25.8 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.3 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.099979 TARGET:-23 LUFS    M: -26.0 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.4 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.199979 TARGET:-23 LUFS    M: -25.7 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -18.5 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.299979 TARGET:-23 LUFS    M: -26.2 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.3 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.399979 TARGET:-23 LUFS    M: -27.3 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -18.7 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.499979 TARGET:-23 LUFS    M: -25.5 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.0 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.599979 TARGET:-23 LUFS    M: -25.8 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -16.3 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.699979 TARGET:-23 LUFS    M: -26.1 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -25.1 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.799979 TARGET:-23 LUFS    M: -26.2 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.2 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.899979 TARGET:-23 LUFS    M: -27.4 S: -26.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.8 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 121.999979 TARGET:-23 LUFS    M: -28.3 S: -26.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.3 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.099979 TARGET:-23 LUFS    M: -25.7 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.8 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.199979 TARGET:-23 LUFS    M: -25.9 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.9 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.299979 TARGET:-23 LUFS    M: -26.1 S: -26.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.1 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.399979 TARGET:-23 LUFS    M: -25.5 S: -26.2     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.0 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.499979 TARGET:-23 LUFS    M: -27.7 S: -26.4     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.3 -23.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.599979 TARGET:-23 LUFS    M: -25.7 S: -26.2     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.4 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.699979 TARGET:-23 LUFS    M: -25.3 S: -26.2     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.4 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.799979 TARGET:-23 LUFS    M: -25.4 S: -26.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.4 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.899979 TARGET:-23 LUFS    M: -24.1 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.3 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 122.999979 TARGET:-23 LUFS    M: -24.9 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.2 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.099979 TARGET:-23 LUFS    M: -24.6 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -15.2 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.199979 TARGET:-23 LUFS    M: -25.1 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.0 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.299979 TARGET:-23 LUFS    M: -25.4 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.9 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.399979 TARGET:-23 LUFS    M: -25.9 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.1 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.499979 TARGET:-23 LUFS    M: -26.4 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -18.6 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.599979 TARGET:-23 LUFS    M: -25.2 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.3 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.699979 TARGET:-23 LUFS    M: -25.2 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -15.7 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.799979 TARGET:-23 LUFS    M: -25.5 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -24.6 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.899979 TARGET:-23 LUFS    M: -25.6 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.2 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 123.999979 TARGET:-23 LUFS    M: -26.3 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.1 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.099979 TARGET:-23 LUFS    M: -27.8 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.8 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.199979 TARGET:-23 LUFS    M: -25.5 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.6 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.299979 TARGET:-23 LUFS    M: -25.4 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -20.1 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.399979 TARGET:-23 LUFS    M: -25.8 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -23.1 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.499979 TARGET:-23 LUFS    M: -26.0 S: -26.0     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -24.4 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.599979 TARGET:-23 LUFS    M: -29.0 S: -26.1     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -23.5 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.699979 TARGET:-23 LUFS    M: -27.4 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.6 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.799979 TARGET:-23 LUFS    M: -26.7 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.3 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.899979 TARGET:-23 LUFS    M: -25.9 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -19.3 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 124.999979 TARGET:-23 LUFS    M: -24.5 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -16.8 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.099979 TARGET:-23 LUFS    M: -25.0 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -16.9 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.199979 TARGET:-23 LUFS    M: -24.4 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.5 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.299979 TARGET:-23 LUFS    M: -24.9 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.2 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.399979 TARGET:-23 LUFS    M: -25.2 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -16.8 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.499979 TARGET:-23 LUFS    M: -25.8 S: -25.5     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.8 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.599979 TARGET:-23 LUFS    M: -26.6 S: -25.7     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -18.9 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.699979 TARGET:-23 LUFS    M: -25.5 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -14.8 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.799979 TARGET:-23 LUFS    M: -25.6 S: -25.6     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -15.0 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.899979 TARGET:-23 LUFS    M: -26.0 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -22.5 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 125.999979 TARGET:-23 LUFS    M: -26.0 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -17.4 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.099979 TARGET:-23 LUFS    M: -26.5 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.3 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.199979 TARGET:-23 LUFS    M: -28.0 S: -25.9     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -23.3 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.299979 TARGET:-23 LUFS    M: -25.4 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -13.5 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.399979 TARGET:-23 LUFS    M: -25.4 S: -25.8     I: -24.1 LUFS       LRA:   5.8 LU  FTPK: -21.9 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.499979 TARGET:-23 LUFS    M: -25.9 S: -25.8     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -17.9 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.599979 TARGET:-23 LUFS    M: -25.1 S: -25.9     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -19.9 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.699979 TARGET:-23 LUFS    M: -27.4 S: -26.1     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -21.9 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.799979 TARGET:-23 LUFS    M: -26.3 S: -25.9     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -14.5 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.899979 TARGET:-23 LUFS    M: -25.9 S: -25.9     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -16.9 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 126.999979 TARGET:-23 LUFS    M: -25.9 S: -25.8     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -16.1 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.099979 TARGET:-23 LUFS    M: -24.5 S: -25.6     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -15.9 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.199979 TARGET:-23 LUFS    M: -24.3 S: -25.7     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -15.9 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.299979 TARGET:-23 LUFS    M: -23.9 S: -25.6     I: -24.2 LUFS       LRA:   5.8 LU  FTPK: -17.2 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.399979 TARGET:-23 LUFS    M: -24.6 S: -25.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -21.4 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.499979 TARGET:-23 LUFS    M: -25.0 S: -25.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.2 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.599979 TARGET:-23 LUFS    M: -26.3 S: -25.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -21.1 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.699979 TARGET:-23 LUFS    M: -27.3 S: -25.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.2 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.799979 TARGET:-23 LUFS    M: -26.1 S: -25.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.0 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.899979 TARGET:-23 LUFS    M: -25.8 S: -25.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.3 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 127.999979 TARGET:-23 LUFS    M: -25.7 S: -25.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -22.0 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.099979 TARGET:-23 LUFS    M: -25.1 S: -25.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.5 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.199979 TARGET:-23 LUFS    M: -25.4 S: -25.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -21.6 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.299979 TARGET:-23 LUFS    M: -27.0 S: -25.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -25.0 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.399979 TARGET:-23 LUFS    M: -26.0 S: -25.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -14.8 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.499979 TARGET:-23 LUFS    M: -26.8 S: -25.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -22.3 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.599979 TARGET:-23 LUFS    M: -27.7 S: -25.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.1 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.699979 TARGET:-23 LUFS    M: -26.1 S: -25.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.4 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.799979 TARGET:-23 LUFS    M: -27.4 S: -26.0     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -21.2 -22.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.899979 TARGET:-23 LUFS    M: -25.5 S: -25.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.7 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 128.999979 TARGET:-23 LUFS    M: -24.5 S: -25.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.6 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.099979 TARGET:-23 LUFS    M: -24.5 S: -25.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.8 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.199979 TARGET:-23 LUFS    M: -23.7 S: -25.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.5 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.299979 TARGET:-23 LUFS    M: -24.0 S: -25.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.5 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.399979 TARGET:-23 LUFS    M: -23.4 S: -25.3     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.8 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.499979 TARGET:-23 LUFS    M: -23.8 S: -25.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.8 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.599979 TARGET:-23 LUFS    M: -23.7 S: -25.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.6 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.699979 TARGET:-23 LUFS    M: -24.3 S: -25.1     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.7 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.799979 TARGET:-23 LUFS    M: -25.3 S: -25.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.2 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.899979 TARGET:-23 LUFS    M: -24.6 S: -25.1     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.5 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 129.999979 TARGET:-23 LUFS    M: -23.8 S: -24.9     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -14.0 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.099979 TARGET:-23 LUFS    M: -23.7 S: -25.0     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.6 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.199979 TARGET:-23 LUFS    M: -23.8 S: -25.1     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.1 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.299979 TARGET:-23 LUFS    M: -24.1 S: -25.1     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -18.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.399979 TARGET:-23 LUFS    M: -25.7 S: -25.0     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -20.7 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.499979 TARGET:-23 LUFS    M: -24.3 S: -24.9     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.2 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.599979 TARGET:-23 LUFS    M: -24.0 S: -24.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.699979 TARGET:-23 LUFS    M: -24.3 S: -24.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.8 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.799979 TARGET:-23 LUFS    M: -23.7 S: -24.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.6 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.899979 TARGET:-23 LUFS    M: -24.9 S: -24.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.7 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 130.999979 TARGET:-23 LUFS    M: -24.2 S: -24.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.7 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.099979 TARGET:-23 LUFS    M: -24.1 S: -24.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -18.4 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.199979 TARGET:-23 LUFS    M: -24.5 S: -24.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -18.4 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.299979 TARGET:-23 LUFS    M: -23.8 S: -24.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.4 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.399979 TARGET:-23 LUFS    M: -24.0 S: -24.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.1 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.499979 TARGET:-23 LUFS    M: -23.3 S: -24.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.9 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.599979 TARGET:-23 LUFS    M: -23.3 S: -24.1     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.9 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.699979 TARGET:-23 LUFS    M: -23.4 S: -24.1     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.6 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.799979 TARGET:-23 LUFS    M: -23.5 S: -24.0     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.7 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.899979 TARGET:-23 LUFS    M: -23.9 S: -24.0     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.5 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 131.999979 TARGET:-23 LUFS    M: -23.5 S: -24.0     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.5 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.099979 TARGET:-23 LUFS    M: -22.8 S: -23.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -14.4 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.199979 TARGET:-23 LUFS    M: -22.7 S: -23.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.1 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.299979 TARGET:-23 LUFS    M: -22.6 S: -23.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -14.7 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.399979 TARGET:-23 LUFS    M: -22.7 S: -23.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.499979 TARGET:-23 LUFS    M: -23.6 S: -23.8     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.1 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.599979 TARGET:-23 LUFS    M: -23.0 S: -23.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.4 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.699979 TARGET:-23 LUFS    M: -23.2 S: -23.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.799979 TARGET:-23 LUFS    M: -23.6 S: -23.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -20.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.899979 TARGET:-23 LUFS    M: -23.1 S: -23.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.1 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 132.999979 TARGET:-23 LUFS    M: -23.8 S: -23.7     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.2 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.099979 TARGET:-23 LUFS    M: -23.0 S: -23.6     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.7 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.199979 TARGET:-23 LUFS    M: -22.9 S: -23.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -18.7 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.299979 TARGET:-23 LUFS    M: -23.1 S: -23.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -18.5 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.399979 TARGET:-23 LUFS    M: -23.0 S: -23.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.6 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.499979 TARGET:-23 LUFS    M: -23.4 S: -23.5     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.5 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.599979 TARGET:-23 LUFS    M: -23.0 S: -23.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.7 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.699979 TARGET:-23 LUFS    M: -23.1 S: -23.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.4 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.799979 TARGET:-23 LUFS    M: -23.3 S: -23.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -19.6 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.899979 TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -18.5 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 133.999979 TARGET:-23 LUFS    M: -24.0 S: -23.4     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.2 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.099979 TARGET:-23 LUFS    M: -23.6 S: -23.3     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.7 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.199979 TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -13.8 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.299979 TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.5 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.399979 TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -15.7 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.499979 TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -16.5 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.599979 TARGET:-23 LUFS    M: -23.6 S: -23.2     I: -24.2 LUFS       LRA:   5.7 LU  FTPK: -17.7 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.699979 TARGET:-23 LUFS    M: -23.0 S: -23.1     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -13.8 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.799979 TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -19.0 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.899979 TARGET:-23 LUFS    M: -23.7 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -19.1 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 134.999979 TARGET:-23 LUFS    M: -23.6 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -16.0 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.099979 TARGET:-23 LUFS    M: -24.6 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -18.0 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.199979 TARGET:-23 LUFS    M: -23.8 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -13.7 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.299979 TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -16.9 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.399979 TARGET:-23 LUFS    M: -23.7 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -17.5 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.499979 TARGET:-23 LUFS    M: -23.1 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -14.8 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.599979 TARGET:-23 LUFS    M: -23.1 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -16.3 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.699979 TARGET:-23 LUFS    M: -22.7 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -14.2 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.799979 TARGET:-23 LUFS    M: -22.5 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -13.8 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.899979 TARGET:-23 LUFS    M: -22.7 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -17.6 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 135.999979 TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -19.0 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.099979 TARGET:-23 LUFS    M: -23.8 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -17.4 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.199979 TARGET:-23 LUFS    M: -24.1 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -16.4 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.299979 TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -13.9 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.399979 TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -16.3 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.499979 TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -15.7 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.599979 TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -16.3 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.699979 TARGET:-23 LUFS    M: -24.2 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -17.9 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.799979 TARGET:-23 LUFS    M: -23.7 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -14.0 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.899979 TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -17.4 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 136.999979 TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -17.9 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.099979 TARGET:-23 LUFS    M: -22.7 S: -23.3     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -14.5 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.199979 TARGET:-23 LUFS    M: -22.8 S: -23.4     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -15.6 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.299979 TARGET:-23 LUFS    M: -22.2 S: -23.2     I: -24.1 LUFS       LRA:   5.7 LU  FTPK: -14.0 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.399979 TARGET:-23 LUFS    M: -22.5 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.2 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.499979 TARGET:-23 LUFS    M: -23.2 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.599979 TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.4 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.699979 TARGET:-23 LUFS    M: -24.4 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -15.4 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.799979 TARGET:-23 LUFS    M: -24.3 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.6 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.899979 TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.7 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 137.999979 TARGET:-23 LUFS    M: -23.6 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -15.4 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.099979 TARGET:-23 LUFS    M: -23.7 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.0 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.199979 TARGET:-23 LUFS    M: -23.8 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.5 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.299979 TARGET:-23 LUFS    M: -24.1 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.4 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.399979 TARGET:-23 LUFS    M: -23.6 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.8 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.499979 TARGET:-23 LUFS    M: -24.0 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -19.1 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.599979 TARGET:-23 LUFS    M: -24.2 S: -23.6     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -20.1 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.699979 TARGET:-23 LUFS    M: -24.3 S: -23.6     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.9 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.799979 TARGET:-23 LUFS    M: -26.0 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -19.2 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.899979 TARGET:-23 LUFS    M: -24.6 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.4 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 138.999979 TARGET:-23 LUFS    M: -24.2 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -19.3 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.099979 TARGET:-23 LUFS    M: -24.6 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -19.0 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.199979 TARGET:-23 LUFS    M: -24.0 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -18.2 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.299979 TARGET:-23 LUFS    M: -25.0 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -20.7 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.399979 TARGET:-23 LUFS    M: -24.3 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -14.1 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.499979 TARGET:-23 LUFS    M: -24.0 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.2 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.599979 TARGET:-23 LUFS    M: -23.8 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.8 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.699979 TARGET:-23 LUFS    M: -23.2 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -15.1 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.799979 TARGET:-23 LUFS    M: -23.3 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.2 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.899979 TARGET:-23 LUFS    M: -23.3 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.8 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 139.999979 TARGET:-23 LUFS    M: -23.2 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.4 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.099979 TARGET:-23 LUFS    M: -23.5 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -18.2 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.199979 TARGET:-23 LUFS    M: -23.8 S: -23.9     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.6 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.299979 TARGET:-23 LUFS    M: -23.7 S: -24.0     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.2 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.399979 TARGET:-23 LUFS    M: -23.7 S: -23.9     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -15.8 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.499979 TARGET:-23 LUFS    M: -23.1 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -14.6 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.599979 TARGET:-23 LUFS    M: -23.1 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -19.5 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.699979 TARGET:-23 LUFS    M: -23.4 S: -23.9     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -19.8 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.799979 TARGET:-23 LUFS    M: -23.6 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -18.3 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.899979 TARGET:-23 LUFS    M: -24.6 S: -23.9     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -20.9 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 140.999979 TARGET:-23 LUFS    M: -23.8 S: -23.9     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.9 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.099979 TARGET:-23 LUFS    M: -23.4 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -18.9 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.199979 TARGET:-23 LUFS    M: -23.8 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -21.3 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.299979 TARGET:-23 LUFS    M: -23.3 S: -23.8     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.8 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.399979 TARGET:-23 LUFS    M: -23.7 S: -23.9     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.2 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.499979 TARGET:-23 LUFS    M: -23.2 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.9 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.599979 TARGET:-23 LUFS    M: -23.0 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.3 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.699979 TARGET:-23 LUFS    M: -23.4 S: -23.7     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -18.8 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.799979 TARGET:-23 LUFS    M: -23.4 S: -23.6     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -16.0 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.899979 TARGET:-23 LUFS    M: -23.7 S: -23.6     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -15.8 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 141.999979 TARGET:-23 LUFS    M: -23.5 S: -23.6     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -17.0 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.099979 TARGET:-23 LUFS    M: -22.6 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -13.7 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.199979 TARGET:-23 LUFS    M: -22.3 S: -23.4     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -15.5 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.299979 TARGET:-23 LUFS    M: -22.3 S: -23.3     I: -24.1 LUFS       LRA:   5.6 LU  FTPK: -14.9 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.399979 TARGET:-23 LUFS    M: -22.6 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -20.6 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.499979 TARGET:-23 LUFS    M: -23.2 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -17.6 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.599979 TARGET:-23 LUFS    M: -23.1 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -13.8 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.699979 TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -17.3 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.799979 TARGET:-23 LUFS    M: -23.6 S: -23.4     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -20.8 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.899979 TARGET:-23 LUFS    M: -23.5 S: -23.4     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -16.0 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 142.999979 TARGET:-23 LUFS    M: -24.5 S: -23.4     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -19.5 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.099979 TARGET:-23 LUFS    M: -23.8 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -13.2 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.199979 TARGET:-23 LUFS    M: -23.3 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -18.3 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.299979 TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -18.3 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.399979 TARGET:-23 LUFS    M: -23.3 S: -23.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -15.8 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.499979 TARGET:-23 LUFS    M: -24.3 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -19.7 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.599979 TARGET:-23 LUFS    M: -24.4 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -14.0 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.699979 TARGET:-23 LUFS    M: -24.3 S: -23.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -15.8 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.799979 TARGET:-23 LUFS    M: -24.4 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -17.8 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.899979 TARGET:-23 LUFS    M: -23.9 S: -23.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -17.9 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 143.999979 TARGET:-23 LUFS    M: -23.8 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -16.6 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.099979 TARGET:-23 LUFS    M: -23.9 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -17.1 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.199979 TARGET:-23 LUFS    M: -24.2 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -18.3 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.299979 TARGET:-23 LUFS    M: -24.4 S: -23.5     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -17.3 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.399979 TARGET:-23 LUFS    M: -24.7 S: -23.6     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -17.5 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.499979 TARGET:-23 LUFS    M: -25.4 S: -23.7     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -20.3 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.599979 TARGET:-23 LUFS    M: -24.9 S: -23.7     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -15.1 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.699979 TARGET:-23 LUFS    M: -24.6 S: -23.7     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -15.8 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.799979 TARGET:-23 LUFS    M: -24.5 S: -23.7     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -18.6 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.899979 TARGET:-23 LUFS    M: -24.5 S: -23.9     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -19.5 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 144.999979 TARGET:-23 LUFS    M: -24.5 S: -23.9     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -15.5 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.099979 TARGET:-23 LUFS    M: -25.5 S: -24.1     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -19.9 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.199979 TARGET:-23 LUFS    M: -25.7 S: -24.2     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -15.6 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.299979 TARGET:-23 LUFS    M: -25.3 S: -24.3     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -16.9 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.399979 TARGET:-23 LUFS    M: -26.4 S: -24.3     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -19.4 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.499979 TARGET:-23 LUFS    M: -25.6 S: -24.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.599979 TARGET:-23 LUFS    M: -25.8 S: -24.6     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -19.4 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.699979 TARGET:-23 LUFS    M: -25.8 S: -24.6     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -13.9 -12.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.799979 TARGET:-23 LUFS    M: -24.2 S: -24.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -13.5 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.899979 TARGET:-23 LUFS    M: -23.9 S: -24.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -16.5 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 145.999979 TARGET:-23 LUFS    M: -23.2 S: -24.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -14.1 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.099979 TARGET:-23 LUFS    M: -22.8 S: -24.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -16.7 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.199979 TARGET:-23 LUFS    M: -23.4 S: -24.4     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -18.5 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.299979 TARGET:-23 LUFS    M: -22.8 S: -24.3     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -13.4 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.399979 TARGET:-23 LUFS    M: -23.1 S: -24.3     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -16.5 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.499979 TARGET:-23 LUFS    M: -22.9 S: -24.2     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -13.7 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.599979 TARGET:-23 LUFS    M: -22.5 S: -24.1     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -14.2 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.699979 TARGET:-23 LUFS    M: -22.9 S: -24.1     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -15.5 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.799979 TARGET:-23 LUFS    M: -22.3 S: -24.0     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -13.9 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.899979 TARGET:-23 LUFS    M: -22.7 S: -24.0     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -17.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 146.999979 TARGET:-23 LUFS    M: -23.4 S: -24.1     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -17.9 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.099979 TARGET:-23 LUFS    M: -23.3 S: -24.0     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -16.1 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.199979 TARGET:-23 LUFS    M: -24.3 S: -24.0     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -17.5 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.299979 TARGET:-23 LUFS    M: -23.4 S: -23.9     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -12.9 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.399979 TARGET:-23 LUFS    M: -23.0 S: -23.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.9 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.499979 TARGET:-23 LUFS    M: -23.4 S: -23.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.8 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.599979 TARGET:-23 LUFS    M: -22.8 S: -23.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.9 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.699979 TARGET:-23 LUFS    M: -23.1 S: -23.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -14.0 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.799979 TARGET:-23 LUFS    M: -23.3 S: -23.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.8 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.899979 TARGET:-23 LUFS    M: -22.6 S: -23.5     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.4 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 147.999979 TARGET:-23 LUFS    M: -22.9 S: -23.5     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.2 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.099979 TARGET:-23 LUFS    M: -22.8 S: -23.4     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -14.9 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.199979 TARGET:-23 LUFS    M: -22.3 S: -23.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.3 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.299979 TARGET:-23 LUFS    M: -22.6 S: -23.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.3 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.399979 TARGET:-23 LUFS    M: -22.2 S: -23.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.2 -12.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.499979 TARGET:-23 LUFS    M: -22.3 S: -23.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.8 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.599979 TARGET:-23 LUFS    M: -22.4 S: -22.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.2 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.699979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.0 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.799979 TARGET:-23 LUFS    M: -22.8 S: -22.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.0 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.899979 TARGET:-23 LUFS    M: -22.3 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.7 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 148.999979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.8 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.099979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.2 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.199979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.5 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.299979 TARGET:-23 LUFS    M: -23.3 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.7 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.399979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.4 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.499979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.3 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.599979 TARGET:-23 LUFS    M: -23.0 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.4 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.699979 TARGET:-23 LUFS    M: -23.1 S: -22.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.6 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.799979 TARGET:-23 LUFS    M: -24.0 S: -23.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.9 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.899979 TARGET:-23 LUFS    M: -23.8 S: -22.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.5 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 149.999979 TARGET:-23 LUFS    M: -22.9 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.9 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.099979 TARGET:-23 LUFS    M: -22.6 S: -22.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.4 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.199979 TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.2 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.299979 TARGET:-23 LUFS    M: -22.0 S: -22.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.0 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.399979 TARGET:-23 LUFS    M: -22.6 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.6 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.499979 TARGET:-23 LUFS    M: -22.4 S: -22.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.5 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.599979 TARGET:-23 LUFS    M: -22.6 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.0 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.699979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.2 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.799979 TARGET:-23 LUFS    M: -22.0 S: -22.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.7 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.899979 TARGET:-23 LUFS    M: -22.0 S: -22.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.2 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 150.999979 TARGET:-23 LUFS    M: -21.5 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.6 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.099979 TARGET:-23 LUFS    M: -21.7 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.2 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.199979 TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.0 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.299979 TARGET:-23 LUFS    M: -22.3 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.7 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.399979 TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.7 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.499979 TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.2 -12.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.599979 TARGET:-23 LUFS    M: -22.2 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.6 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.699979 TARGET:-23 LUFS    M: -22.5 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.0 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.799979 TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.5 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.899979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.8 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 151.999979 TARGET:-23 LUFS    M: -23.1 S: -22.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.1 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.099979 TARGET:-23 LUFS    M: -22.7 S: -22.5     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.5 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.199979 TARGET:-23 LUFS    M: -22.9 S: -22.5     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -15.7 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.299979 TARGET:-23 LUFS    M: -23.0 S: -22.5     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -15.4 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.399979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.5 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.499979 TARGET:-23 LUFS    M: -22.8 S: -22.5     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -15.9 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.599979 TARGET:-23 LUFS    M: -22.2 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -13.5 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.699979 TARGET:-23 LUFS    M: -22.1 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.8 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.799979 TARGET:-23 LUFS    M: -22.1 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.5 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.899979 TARGET:-23 LUFS    M: -22.0 S: -22.3     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.6 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 152.999979 TARGET:-23 LUFS    M: -22.4 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -15.2 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.099979 TARGET:-23 LUFS    M: -22.1 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -13.5 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.199979 TARGET:-23 LUFS    M: -22.2 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.0 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.299979 TARGET:-23 LUFS    M: -22.5 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.6 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.399979 TARGET:-23 LUFS    M: -22.5 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.8 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.499979 TARGET:-23 LUFS    M: -23.0 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.6 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.599979 TARGET:-23 LUFS    M: -22.9 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -13.3 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.699979 TARGET:-23 LUFS    M: -22.7 S: -22.4     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.6 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.799979 TARGET:-23 LUFS    M: -23.0 S: -22.5     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.5 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.899979 TARGET:-23 LUFS    M: -22.9 S: -22.5     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.5 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 153.999979 TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.4 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.099979 TARGET:-23 LUFS    M: -23.2 S: -22.6     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.0 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.199979 TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -13.3 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.299979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.4 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.399979 TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -15.9 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.499979 TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.0 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.599979 TARGET:-23 LUFS    M: -23.5 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.6 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.699979 TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -13.7 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.799979 TARGET:-23 LUFS    M: -23.1 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.7 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.899979 TARGET:-23 LUFS    M: -23.2 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -16.8 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 154.999979 TARGET:-23 LUFS    M: -23.0 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.2 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.099979 TARGET:-23 LUFS    M: -23.4 S: -22.8     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -15.9 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.199979 TARGET:-23 LUFS    M: -22.6 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -14.0 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.299979 TARGET:-23 LUFS    M: -22.8 S: -22.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.2 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.399979 TARGET:-23 LUFS    M: -23.3 S: -22.8     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -18.1 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.499979 TARGET:-23 LUFS    M: -23.4 S: -22.8     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -16.6 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.599979 TARGET:-23 LUFS    M: -24.3 S: -22.9     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -17.3 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.699979 TARGET:-23 LUFS    M: -23.3 S: -22.9     I: -24.0 LUFS       LRA:   5.0 LU  FTPK:  -6.0  -7.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.799979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -14.0 -13.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.899979 TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -16.5 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 155.999979 TARGET:-23 LUFS    M: -23.0 S: -23.0     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -16.0 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.099979 TARGET:-23 LUFS    M: -23.9 S: -23.1     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -16.1 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.199979 TARGET:-23 LUFS    M: -25.0 S: -23.2     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -17.3 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.299979 TARGET:-23 LUFS    M: -24.0 S: -23.1     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -13.2 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.399979 TARGET:-23 LUFS    M: -23.9 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.1 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.499979 TARGET:-23 LUFS    M: -23.8 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -15.9 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.599979 TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.2 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.699979 TARGET:-23 LUFS    M: -23.4 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -15.5 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.799979 TARGET:-23 LUFS    M: -22.7 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -13.4 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.899979 TARGET:-23 LUFS    M: -23.0 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.8 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 156.999979 TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -17.1 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.099979 TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -15.3 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.199979 TARGET:-23 LUFS    M: -23.1 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.5 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.299979 TARGET:-23 LUFS    M: -22.3 S: -23.1     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -13.8 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.399979 TARGET:-23 LUFS    M: -22.4 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -17.0 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.499979 TARGET:-23 LUFS    M: -22.9 S: -23.2     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -19.1 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.599979 TARGET:-23 LUFS    M: -22.7 S: -23.1     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -14.6 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.699979 TARGET:-23 LUFS    M: -22.9 S: -23.1     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -14.6 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.799979 TARGET:-23 LUFS    M: -22.6 S: -23.1     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -14.5 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.899979 TARGET:-23 LUFS    M: -22.0 S: -23.0     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -13.7 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 157.999979 TARGET:-23 LUFS    M: -22.2 S: -23.0     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.2 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.099979 TARGET:-23 LUFS    M: -22.4 S: -23.0     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.8 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.199979 TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -15.7 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.299979 TARGET:-23 LUFS    M: -23.1 S: -23.1     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -17.7 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.399979 TARGET:-23 LUFS    M: -22.7 S: -22.9     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -13.3 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.499979 TARGET:-23 LUFS    M: -22.5 S: -22.9     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.8 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.599979 TARGET:-23 LUFS    M: -22.4 S: -22.8     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -14.1 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.699979 TARGET:-23 LUFS    M: -21.9 S: -22.9     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -14.1 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.799979 TARGET:-23 LUFS    M: -22.2 S: -22.9     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.3 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.899979 TARGET:-23 LUFS    M: -21.9 S: -22.7     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -13.3 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 158.999979 TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.5 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.099979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.6 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.199979 TARGET:-23 LUFS    M: -22.4 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.2 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.299979 TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.6 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.399979 TARGET:-23 LUFS    M: -21.8 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -13.6 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.499979 TARGET:-23 LUFS    M: -22.0 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.4 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.599979 TARGET:-23 LUFS    M: -22.4 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -17.0 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.699979 TARGET:-23 LUFS    M: -22.7 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.6 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.799979 TARGET:-23 LUFS    M: -23.3 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.9 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.899979 TARGET:-23 LUFS    M: -23.3 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.5 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 159.999979 TARGET:-23 LUFS    M: -22.7 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -13.8 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.099979 TARGET:-23 LUFS    M: -22.9 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.5 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.199979 TARGET:-23 LUFS    M: -23.0 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.9 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.299979 TARGET:-23 LUFS    M: -23.0 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -17.4 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.399979 TARGET:-23 LUFS    M: -23.9 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -18.7 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.499979 TARGET:-23 LUFS    M: -23.4 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.2 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.599979 TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.4 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.699979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.5 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.799979 TARGET:-23 LUFS    M: -22.1 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.9 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.899979 TARGET:-23 LUFS    M: -22.2 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.4 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 160.999979 TARGET:-23 LUFS    M: -22.4 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -14.3 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.099979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -17.5 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.199979 TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.4 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.299979 TARGET:-23 LUFS    M: -22.9 S: -22.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.2 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.399979 TARGET:-23 LUFS    M: -22.8 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -16.9 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.499979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -14.1 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.599979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.5 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.699979 TARGET:-23 LUFS    M: -23.2 S: -22.7     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -18.0 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.799979 TARGET:-23 LUFS    M: -23.2 S: -22.7     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.1 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.899979 TARGET:-23 LUFS    M: -23.5 S: -22.8     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -17.8 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 161.999979 TARGET:-23 LUFS    M: -24.1 S: -22.9     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -19.8 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.099979 TARGET:-23 LUFS    M: -23.7 S: -22.9     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -14.6 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.199979 TARGET:-23 LUFS    M: -24.1 S: -23.0     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -17.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.299979 TARGET:-23 LUFS    M: -24.3 S: -23.1     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -15.4 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.399979 TARGET:-23 LUFS    M: -24.1 S: -23.2     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -17.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.499979 TARGET:-23 LUFS    M: -25.2 S: -23.3     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -18.5 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.599979 TARGET:-23 LUFS    M: -24.8 S: -23.2     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -14.0 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.699979 TARGET:-23 LUFS    M: -24.6 S: -23.3     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -18.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.799979 TARGET:-23 LUFS    M: -25.1 S: -23.4     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -19.8 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.899979 TARGET:-23 LUFS    M: -25.3 S: -23.5     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -20.1 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 162.999979 TARGET:-23 LUFS    M: -25.6 S: -23.6     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -13.7 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.099979 TARGET:-23 LUFS    M: -26.2 S: -23.6     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -17.7 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.199979 TARGET:-23 LUFS    M: -26.9 S: -23.8     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -23.8 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.299979 TARGET:-23 LUFS    M: -27.4 S: -23.9     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -23.9 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.399979 TARGET:-23 LUFS    M: -27.5 S: -23.9     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -18.7 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.499979 TARGET:-23 LUFS    M: -27.4 S: -24.0     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -24.1 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.599979 TARGET:-23 LUFS    M: -26.8 S: -24.2     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -13.4 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.699979 TARGET:-23 LUFS    M: -25.8 S: -24.3     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -20.9 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.799979 TARGET:-23 LUFS    M: -27.0 S: -24.5     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -24.7 -23.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.899979 TARGET:-23 LUFS    M: -28.0 S: -24.7     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -27.4 -25.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 163.999979 TARGET:-23 LUFS    M: -29.1 S: -24.9     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -26.1 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.099979 TARGET:-23 LUFS    M: -32.3 S: -25.1     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -27.3 -26.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.199979 TARGET:-23 LUFS    M: -29.5 S: -25.2     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -18.4 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.299979 TARGET:-23 LUFS    M: -27.5 S: -25.4     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -20.2 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.399979 TARGET:-23 LUFS    M: -26.4 S: -25.5     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -15.9 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.499979 TARGET:-23 LUFS    M: -25.4 S: -25.6     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -21.3 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.599979 TARGET:-23 LUFS    M: -26.3 S: -25.9     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -24.4 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.699979 TARGET:-23 LUFS    M: -26.1 S: -25.9     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -16.5 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.799979 TARGET:-23 LUFS    M: -26.1 S: -26.0     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -19.9 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.899979 TARGET:-23 LUFS    M: -27.1 S: -26.2     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -24.3 -23.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 164.999979 TARGET:-23 LUFS    M: -27.2 S: -26.3     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -24.0 -25.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.099979 TARGET:-23 LUFS    M: -27.2 S: -26.5     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -15.5 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.199979 TARGET:-23 LUFS    M: -28.1 S: -26.6     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -21.2 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.299979 TARGET:-23 LUFS    M: -28.4 S: -26.8     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -24.1 -27.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.399979 TARGET:-23 LUFS    M: -28.7 S: -27.0     I: -24.0 LUFS       LRA:   4.4 LU  FTPK: -25.6 -27.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.499979 TARGET:-23 LUFS    M: -27.4 S: -26.8     I: -24.0 LUFS       LRA:   4.4 LU  FTPK:  -6.2  -6.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.599979 TARGET:-23 LUFS    M: -27.2 S: -27.0     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -24.2 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.699979 TARGET:-23 LUFS    M: -26.5 S: -27.1     I: -24.0 LUFS       LRA:   4.5 LU  FTPK: -15.0 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.799979 TARGET:-23 LUFS    M: -25.7 S: -27.1     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -20.8 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.899979 TARGET:-23 LUFS    M: -28.2 S: -27.2     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -22.9 -27.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 165.999979 TARGET:-23 LUFS    M: -28.6 S: -27.4     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -22.2 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.099979 TARGET:-23 LUFS    M: -29.2 S: -27.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -25.0 -23.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.199979 TARGET:-23 LUFS    M: -31.4 S: -27.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -30.0 -25.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.299979 TARGET:-23 LUFS    M: -28.1 S: -27.3     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -14.5 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.399979 TARGET:-23 LUFS    M: -28.1 S: -27.5     I: -24.0 LUFS       LRA:   4.6 LU  FTPK: -25.7 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.499979 TARGET:-23 LUFS    M: -27.8 S: -27.6     I: -24.0 LUFS       LRA:   4.7 LU  FTPK: -15.4 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.599979 TARGET:-23 LUFS    M: -26.6 S: -27.5     I: -24.0 LUFS       LRA:   4.7 LU  FTPK: -21.3 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.699979 TARGET:-23 LUFS    M: -28.3 S: -27.7     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -24.0 -24.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.799979 TARGET:-23 LUFS    M: -26.8 S: -27.5     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -16.3 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.899979 TARGET:-23 LUFS    M: -26.4 S: -27.3     I: -24.0 LUFS       LRA:   4.8 LU  FTPK: -20.8 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 166.999979 TARGET:-23 LUFS    M: -27.1 S: -27.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -23.1 -23.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.099979 TARGET:-23 LUFS    M: -27.4 S: -27.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -22.6 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.199979 TARGET:-23 LUFS    M: -27.6 S: -27.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.6 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.299979 TARGET:-23 LUFS    M: -28.2 S: -27.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.6 -22.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.399979 TARGET:-23 LUFS    M: -28.8 S: -27.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -28.5 -29.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.499979 TARGET:-23 LUFS    M: -29.0 S: -27.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -22.5 -25.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.599979 TARGET:-23 LUFS    M: -29.5 S: -27.7     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -17.9 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.699979 TARGET:-23 LUFS    M: -29.4 S: -27.8     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -24.9 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.799979 TARGET:-23 LUFS    M: -28.4 S: -28.0     I: -24.0 LUFS       LRA:   5.0 LU  FTPK: -14.8 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.899979 TARGET:-23 LUFS    M: -26.8 S: -27.8     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -20.3 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 167.999979 TARGET:-23 LUFS    M: -27.5 S: -27.7     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -25.0 -23.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.099979 TARGET:-23 LUFS    M: -28.3 S: -28.0     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -28.5 -27.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.199979 TARGET:-23 LUFS    M: -29.2 S: -28.1     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -27.6 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.299979 TARGET:-23 LUFS    M: -32.9 S: -28.1     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -30.9 -27.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.399979 TARGET:-23 LUFS    M: -30.3 S: -27.9     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.8 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.499979 TARGET:-23 LUFS    M: -28.4 S: -28.1     I: -24.0 LUFS       LRA:   5.1 LU  FTPK: -17.8 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.599979 TARGET:-23 LUFS    M: -27.1 S: -28.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.0 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.699979 TARGET:-23 LUFS    M: -25.7 S: -27.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -20.0 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.799979 TARGET:-23 LUFS    M: -26.2 S: -28.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -23.2 -23.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.899979 TARGET:-23 LUFS    M: -25.8 S: -27.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.7 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 168.999979 TARGET:-23 LUFS    M: -25.7 S: -27.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.7 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.099979 TARGET:-23 LUFS    M: -26.5 S: -27.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.3 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.199979 TARGET:-23 LUFS    M: -27.0 S: -27.5     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.7 -23.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.299979 TARGET:-23 LUFS    M: -27.0 S: -27.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.5 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.399979 TARGET:-23 LUFS    M: -27.6 S: -27.5     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -21.2 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.499979 TARGET:-23 LUFS    M: -28.2 S: -27.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.4 -25.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.599979 TARGET:-23 LUFS    M: -28.4 S: -27.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -27.1 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.699979 TARGET:-23 LUFS    M: -28.9 S: -27.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.4 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.799979 TARGET:-23 LUFS    M: -28.9 S: -27.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.1 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.899979 TARGET:-23 LUFS    M: -28.9 S: -28.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -29.6 -25.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 169.999979 TARGET:-23 LUFS    M: -25.7 S: -27.5     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -13.9 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.099979 TARGET:-23 LUFS    M: -25.7 S: -27.4     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.2 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.199979 TARGET:-23 LUFS    M: -25.1 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.0 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.299979 TARGET:-23 LUFS    M: -24.5 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -21.0 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.399979 TARGET:-23 LUFS    M: -26.3 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.0 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.499979 TARGET:-23 LUFS    M: -26.0 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.7 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.599979 TARGET:-23 LUFS    M: -26.7 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.4 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.699979 TARGET:-23 LUFS    M: -27.5 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.6 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.799979 TARGET:-23 LUFS    M: -26.4 S: -26.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -18.0 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.899979 TARGET:-23 LUFS    M: -27.6 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -23.8 -23.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 170.999979 TARGET:-23 LUFS    M: -26.9 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.4 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.099979 TARGET:-23 LUFS    M: -25.9 S: -26.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.8 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.199979 TARGET:-23 LUFS    M: -26.8 S: -26.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.8 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.299979 TARGET:-23 LUFS    M: -26.9 S: -26.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -20.0 -23.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.399979 TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.0 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.499979 TARGET:-23 LUFS    M: -27.4 S: -26.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.1 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.599979 TARGET:-23 LUFS    M: -27.9 S: -26.8     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -23.3 -24.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.699979 TARGET:-23 LUFS    M: -28.2 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -25.2 -25.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.799979 TARGET:-23 LUFS    M: -28.4 S: -26.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.6 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.899979 TARGET:-23 LUFS    M: -28.7 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -25.0 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 171.999979 TARGET:-23 LUFS    M: -28.7 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -27.9 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.099979 TARGET:-23 LUFS    M: -26.7 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -14.0 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.199979 TARGET:-23 LUFS    M: -27.5 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.8 -22.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.299979 TARGET:-23 LUFS    M: -28.3 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.0 -27.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.399979 TARGET:-23 LUFS    M: -28.7 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -30.8 -30.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.499979 TARGET:-23 LUFS    M: -32.8 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -23.3 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.599979 TARGET:-23 LUFS    M: -30.0 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.9 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.699979 TARGET:-23 LUFS    M: -28.2 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.4 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.799979 TARGET:-23 LUFS    M: -27.2 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.3 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.899979 TARGET:-23 LUFS    M: -25.5 S: -26.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -14.6 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 172.999979 TARGET:-23 LUFS    M: -26.2 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -25.5 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.099979 TARGET:-23 LUFS    M: -26.1 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -18.0 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.199979 TARGET:-23 LUFS    M: -25.7 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -20.3 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.299979 TARGET:-23 LUFS    M: -26.9 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.4 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.399979 TARGET:-23 LUFS    M: -27.1 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -23.2 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.499979 TARGET:-23 LUFS    M: -26.8 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.9 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.599979 TARGET:-23 LUFS    M: -27.2 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.6 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.699979 TARGET:-23 LUFS    M: -26.3 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK:  -6.5  -6.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.799979 TARGET:-23 LUFS    M: -26.5 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -21.5 -26.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.899979 TARGET:-23 LUFS    M: -26.8 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.1 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 173.999979 TARGET:-23 LUFS    M: -26.9 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -21.4 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.099979 TARGET:-23 LUFS    M: -28.3 S: -27.5     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.6 -24.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.199979 TARGET:-23 LUFS    M: -26.5 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -14.9 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.299979 TARGET:-23 LUFS    M: -27.2 S: -27.3     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.9 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.399979 TARGET:-23 LUFS    M: -27.6 S: -27.4     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -20.1 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.499979 TARGET:-23 LUFS    M: -26.9 S: -27.4     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.8 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.599979 TARGET:-23 LUFS    M: -28.7 S: -27.4     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -23.9 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.699979 TARGET:-23 LUFS    M: -27.0 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.7 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.799979 TARGET:-23 LUFS    M: -26.7 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -22.5 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.899979 TARGET:-23 LUFS    M: -27.5 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -26.0 -24.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 174.999979 TARGET:-23 LUFS    M: -25.7 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.8 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.099979 TARGET:-23 LUFS    M: -26.8 S: -27.1     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -21.3 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.199979 TARGET:-23 LUFS    M: -26.1 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.2 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.299979 TARGET:-23 LUFS    M: -25.0 S: -26.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -18.1 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.399979 TARGET:-23 LUFS    M: -25.9 S: -26.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.0 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.499979 TARGET:-23 LUFS    M: -26.2 S: -26.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -20.7 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.599979 TARGET:-23 LUFS    M: -26.4 S: -26.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -15.3 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.699979 TARGET:-23 LUFS    M: -27.4 S: -26.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -18.8 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.799979 TARGET:-23 LUFS    M: -28.1 S: -26.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -19.3 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.899979 TARGET:-23 LUFS    M: -28.5 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -26.7 -25.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 175.999979 TARGET:-23 LUFS    M: -29.1 S: -26.9     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.8 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.099979 TARGET:-23 LUFS    M: -29.0 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -23.9 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.199979 TARGET:-23 LUFS    M: -29.0 S: -27.2     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -26.4 -24.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.299979 TARGET:-23 LUFS    M: -27.0 S: -27.0     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -16.0 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.399979 TARGET:-23 LUFS    M: -27.6 S: -27.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -23.9 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.499979 TARGET:-23 LUFS    M: -28.6 S: -27.2     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -25.7 -27.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.599979 TARGET:-23 LUFS    M: -29.0 S: -27.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -29.4 -31.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.699979 TARGET:-23 LUFS    M: -32.7 S: -27.6     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -24.8 -24.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.799979 TARGET:-23 LUFS    M: -30.7 S: -27.4     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -17.0 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.899979 TARGET:-23 LUFS    M: -29.0 S: -27.5     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -19.1 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 176.999979 TARGET:-23 LUFS    M: -27.6 S: -27.5     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -23.4 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.099979 TARGET:-23 LUFS    M: -25.8 S: -27.2     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -15.9 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.199979 TARGET:-23 LUFS    M: -26.1 S: -27.3     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -23.6 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.299979 TARGET:-23 LUFS    M: -25.7 S: -27.2     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -17.1 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.399979 TARGET:-23 LUFS    M: -25.5 S: -27.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -20.5 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.499979 TARGET:-23 LUFS    M: -26.5 S: -27.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -20.7 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.599979 TARGET:-23 LUFS    M: -27.0 S: -27.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -21.5 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.699979 TARGET:-23 LUFS    M: -26.8 S: -27.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.4 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.799979 TARGET:-23 LUFS    M: -26.8 S: -27.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.5 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.899979 TARGET:-23 LUFS    M: -27.1 S: -27.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.6 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 177.999979 TARGET:-23 LUFS    M: -27.2 S: -27.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -24.0 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.099979 TARGET:-23 LUFS    M: -27.7 S: -27.3     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.5 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.199979 TARGET:-23 LUFS    M: -27.7 S: -27.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -21.8 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.299979 TARGET:-23 LUFS    M: -27.7 S: -27.6     I: -24.2 LUFS       LRA:   5.2 LU  FTPK: -24.0 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.399979 TARGET:-23 LUFS    M: -25.0 S: -27.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.9 -12.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.499979 TARGET:-23 LUFS    M: -24.5 S: -27.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.9 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.599979 TARGET:-23 LUFS    M: -24.3 S: -26.9     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.1 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.699979 TARGET:-23 LUFS    M: -23.7 S: -26.8     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -19.0 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.799979 TARGET:-23 LUFS    M: -25.4 S: -26.8     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -22.5 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.899979 TARGET:-23 LUFS    M: -25.5 S: -26.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.9 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 178.999979 TARGET:-23 LUFS    M: -25.7 S: -26.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -20.1 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.099979 TARGET:-23 LUFS    M: -26.8 S: -26.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -23.2 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.199979 TARGET:-23 LUFS    M: -25.5 S: -26.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.7 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.299979 TARGET:-23 LUFS    M: -26.3 S: -26.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -21.8 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.399979 TARGET:-23 LUFS    M: -25.3 S: -26.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.2 -12.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.499979 TARGET:-23 LUFS    M: -24.2 S: -26.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.9 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.599979 TARGET:-23 LUFS    M: -24.4 S: -25.8     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.6 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.699979 TARGET:-23 LUFS    M: -23.9 S: -25.7     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.0 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.799979 TARGET:-23 LUFS    M: -24.1 S: -25.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.5 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.899979 TARGET:-23 LUFS    M: -24.1 S: -25.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.6 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 179.999979 TARGET:-23 LUFS    M: -23.3 S: -25.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.5 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.099979 TARGET:-23 LUFS    M: -23.3 S: -25.3     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.5 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.199979 TARGET:-23 LUFS    M: -23.3 S: -25.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.6 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.299979 TARGET:-23 LUFS    M: -23.1 S: -25.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.2 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.399979 TARGET:-23 LUFS    M: -23.8 S: -25.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.8 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.499979 TARGET:-23 LUFS    M: -22.9 S: -24.7     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.4 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.599979 TARGET:-23 LUFS    M: -23.3 S: -24.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.3 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.699979 TARGET:-23 LUFS    M: -23.9 S: -24.7     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -19.3 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.799979 TARGET:-23 LUFS    M: -24.0 S: -24.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -20.1 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.899979 TARGET:-23 LUFS    M: -25.3 S: -24.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.8 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 180.999979 TARGET:-23 LUFS    M: -24.0 S: -24.3     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.5 -13.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.099979 TARGET:-23 LUFS    M: -23.8 S: -24.3     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.7 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.199979 TARGET:-23 LUFS    M: -23.7 S: -24.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.4 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.299979 TARGET:-23 LUFS    M: -23.3 S: -24.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.7 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.399979 TARGET:-23 LUFS    M: -24.4 S: -24.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.7 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.499979 TARGET:-23 LUFS    M: -23.9 S: -24.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.9 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.599979 TARGET:-23 LUFS    M: -23.3 S: -24.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.0 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.699979 TARGET:-23 LUFS    M: -23.4 S: -24.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.799979 TARGET:-23 LUFS    M: -23.2 S: -23.9     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.6 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.899979 TARGET:-23 LUFS    M: -23.1 S: -23.9     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.2 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 181.999979 TARGET:-23 LUFS    M: -23.4 S: -23.8     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.6 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.099979 TARGET:-23 LUFS    M: -22.7 S: -23.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.9 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.199979 TARGET:-23 LUFS    M: -22.9 S: -23.6     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -19.4 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.299979 TARGET:-23 LUFS    M: -23.0 S: -23.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.9 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.399979 TARGET:-23 LUFS    M: -22.8 S: -23.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.4 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.499979 TARGET:-23 LUFS    M: -23.3 S: -23.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.0 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.599979 TARGET:-23 LUFS    M: -22.6 S: -23.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.8 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.699979 TARGET:-23 LUFS    M: -22.9 S: -23.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -19.5 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.799979 TARGET:-23 LUFS    M: -23.7 S: -23.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.2 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.899979 TARGET:-23 LUFS    M: -23.4 S: -23.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.6 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 182.999979 TARGET:-23 LUFS    M: -24.0 S: -23.5     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.5 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.099979 TARGET:-23 LUFS    M: -23.1 S: -23.3     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.0 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.199979 TARGET:-23 LUFS    M: -22.8 S: -23.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.0 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.299979 TARGET:-23 LUFS    M: -23.2 S: -23.4     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -18.7 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.399979 TARGET:-23 LUFS    M: -22.4 S: -23.3     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.8 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.499979 TARGET:-23 LUFS    M: -22.3 S: -23.2     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.7 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.599979 TARGET:-23 LUFS    M: -21.7 S: -23.1     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -13.3 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.699979 TARGET:-23 LUFS    M: -21.4 S: -23.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -14.3 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.799979 TARGET:-23 LUFS    M: -21.9 S: -23.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.8 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.899979 TARGET:-23 LUFS    M: -22.5 S: -22.9     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -16.3 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 183.999979 TARGET:-23 LUFS    M: -23.0 S: -23.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -15.4 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.099979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.2 LUFS       LRA:   5.1 LU  FTPK: -17.6 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.199979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -12.9 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.299979 TARGET:-23 LUFS    M: -23.0 S: -22.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -18.7 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.399979 TARGET:-23 LUFS    M: -23.0 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.4 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.499979 TARGET:-23 LUFS    M: -22.6 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.1 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.599979 TARGET:-23 LUFS    M: -23.1 S: -22.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.1 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.699979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.6 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.799979 TARGET:-23 LUFS    M: -22.7 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.9 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.899979 TARGET:-23 LUFS    M: -23.5 S: -22.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -20.4 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 184.999979 TARGET:-23 LUFS    M: -23.2 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.4 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.099979 TARGET:-23 LUFS    M: -23.5 S: -22.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.3 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.199979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.6 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.299979 TARGET:-23 LUFS    M: -22.4 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.8 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.399979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.4 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.499979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.1 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.599979 TARGET:-23 LUFS    M: -23.3 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.1 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.699979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.2 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.799979 TARGET:-23 LUFS    M: -22.3 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.899979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.8 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 185.999979 TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.1 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.099979 TARGET:-23 LUFS    M: -23.1 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.9 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.199979 TARGET:-23 LUFS    M: -23.5 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.5 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.299979 TARGET:-23 LUFS    M: -23.0 S: -22.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.0 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.399979 TARGET:-23 LUFS    M: -23.4 S: -22.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -19.0 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.499979 TARGET:-23 LUFS    M: -23.7 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.4 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.599979 TARGET:-23 LUFS    M: -23.4 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.6 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.699979 TARGET:-23 LUFS    M: -24.0 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.9 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.799979 TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.0 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.899979 TARGET:-23 LUFS    M: -22.6 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.6 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 186.999979 TARGET:-23 LUFS    M: -23.0 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -18.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.099979 TARGET:-23 LUFS    M: -22.8 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.4 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.199979 TARGET:-23 LUFS    M: -23.6 S: -23.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.3 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.299979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.8 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.399979 TARGET:-23 LUFS    M: -23.1 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.0 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.499979 TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.4 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.599979 TARGET:-23 LUFS    M: -22.8 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -14.5 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.699979 TARGET:-23 LUFS    M: -23.1 S: -23.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -18.0 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.799979 TARGET:-23 LUFS    M: -23.1 S: -23.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.9 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.899979 TARGET:-23 LUFS    M: -22.5 S: -22.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -13.6 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 187.999979 TARGET:-23 LUFS    M: -23.0 S: -23.0     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.0 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.099979 TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.8 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.199979 TARGET:-23 LUFS    M: -23.4 S: -23.2     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -15.3 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.299979 TARGET:-23 LUFS    M: -24.0 S: -23.1     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.5 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.399979 TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.0 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.499979 TARGET:-23 LUFS    M: -23.5 S: -23.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.9 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.599979 TARGET:-23 LUFS    M: -23.9 S: -23.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.6 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.699979 TARGET:-23 LUFS    M: -23.9 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.5 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.799979 TARGET:-23 LUFS    M: -25.1 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.7 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.899979 TARGET:-23 LUFS    M: -23.8 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.6 -12.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 188.999979 TARGET:-23 LUFS    M: -23.8 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.3 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.099979 TARGET:-23 LUFS    M: -24.5 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.8 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.199979 TARGET:-23 LUFS    M: -24.6 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.4 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.299979 TARGET:-23 LUFS    M: -26.1 S: -23.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.1 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.399979 TARGET:-23 LUFS    M: -24.9 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.6 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.499979 TARGET:-23 LUFS    M: -24.3 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.7 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.599979 TARGET:-23 LUFS    M: -23.9 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.3 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.699979 TARGET:-23 LUFS    M: -23.2 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.1 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.799979 TARGET:-23 LUFS    M: -23.6 S: -23.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.7 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.899979 TARGET:-23 LUFS    M: -23.8 S: -23.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.8 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 189.999979 TARGET:-23 LUFS    M: -22.8 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.099979 TARGET:-23 LUFS    M: -22.9 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.8 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.199979 TARGET:-23 LUFS    M: -22.9 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.6 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.299979 TARGET:-23 LUFS    M: -22.2 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.7 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.399979 TARGET:-23 LUFS    M: -22.6 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.3 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.499979 TARGET:-23 LUFS    M: -21.9 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.8 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.599979 TARGET:-23 LUFS    M: -21.9 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.9 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.699979 TARGET:-23 LUFS    M: -22.1 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.1 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.799979 TARGET:-23 LUFS    M: -22.3 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.6 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.899979 TARGET:-23 LUFS    M: -23.2 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.9 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 190.999979 TARGET:-23 LUFS    M: -22.5 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.8 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.099979 TARGET:-23 LUFS    M: -22.7 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.7 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.199979 TARGET:-23 LUFS    M: -23.0 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.8 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.299979 TARGET:-23 LUFS    M: -22.6 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.9 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.399979 TARGET:-23 LUFS    M: -23.3 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.8 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.499979 TARGET:-23 LUFS    M: -22.8 S: -23.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.599979 TARGET:-23 LUFS    M: -22.6 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.6 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.699979 TARGET:-23 LUFS    M: -23.0 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.4 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.799979 TARGET:-23 LUFS    M: -22.9 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.8 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.899979 TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.1 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 191.999979 TARGET:-23 LUFS    M: -23.8 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.3 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.099979 TARGET:-23 LUFS    M: -23.1 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.199979 TARGET:-23 LUFS    M: -23.4 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.1 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.299979 TARGET:-23 LUFS    M: -23.7 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.399979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.9 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.499979 TARGET:-23 LUFS    M: -23.6 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.599979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -12.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.699979 TARGET:-23 LUFS    M: -22.8 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.9 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.799979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.3 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.899979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.0 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 192.999979 TARGET:-23 LUFS    M: -23.3 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.2 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.099979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.3 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.199979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.1 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.299979 TARGET:-23 LUFS    M: -23.1 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.3 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.399979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.499979 TARGET:-23 LUFS    M: -24.1 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.4 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.599979 TARGET:-23 LUFS    M: -23.7 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.3 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.699979 TARGET:-23 LUFS    M: -23.4 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.3 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.799979 TARGET:-23 LUFS    M: -23.1 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.7 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.899979 TARGET:-23 LUFS    M: -22.7 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.8 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 193.999979 TARGET:-23 LUFS    M: -22.6 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.3 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.099979 TARGET:-23 LUFS    M: -22.8 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.7 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.199979 TARGET:-23 LUFS    M: -23.1 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.0 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.299979 TARGET:-23 LUFS    M: -23.6 S: -23.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.6 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.399979 TARGET:-23 LUFS    M: -24.3 S: -23.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -19.6 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.499979 TARGET:-23 LUFS    M: -24.8 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -20.9 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.599979 TARGET:-23 LUFS    M: -25.1 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -19.1 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.699979 TARGET:-23 LUFS    M: -25.6 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -19.7 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.799979 TARGET:-23 LUFS    M: -26.0 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -22.5 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.899979 TARGET:-23 LUFS    M: -26.5 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -23.0 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 194.999979 TARGET:-23 LUFS    M: -27.2 S: -23.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -22.3 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.099979 TARGET:-23 LUFS    M: -28.0 S: -23.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -24.3 -23.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.199979 TARGET:-23 LUFS    M: -27.0 S: -23.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.0 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.299979 TARGET:-23 LUFS    M: -25.8 S: -23.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.8 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.399979 TARGET:-23 LUFS    M: -25.7 S: -24.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -21.6 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.499979 TARGET:-23 LUFS    M: -24.4 S: -24.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.4 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.599979 TARGET:-23 LUFS    M: -25.0 S: -24.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -20.8 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.699979 TARGET:-23 LUFS    M: -25.8 S: -24.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.1 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.799979 TARGET:-23 LUFS    M: -25.2 S: -24.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.9 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.899979 TARGET:-23 LUFS    M: -26.9 S: -24.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -23.4 -22.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 195.999979 TARGET:-23 LUFS    M: -26.6 S: -24.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.7 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.099979 TARGET:-23 LUFS    M: -26.7 S: -24.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -22.1 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.199979 TARGET:-23 LUFS    M: -28.4 S: -25.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -25.5 -25.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.299979 TARGET:-23 LUFS    M: -25.2 S: -24.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -12.9 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.399979 TARGET:-23 LUFS    M: -24.7 S: -24.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.7 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.499979 TARGET:-23 LUFS    M: -23.6 S: -24.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.6 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.599979 TARGET:-23 LUFS    M: -22.0 S: -24.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.1 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.699979 TARGET:-23 LUFS    M: -22.0 S: -24.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.7 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.799979 TARGET:-23 LUFS    M: -21.5 S: -24.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.2 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.899979 TARGET:-23 LUFS    M: -21.9 S: -24.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.0 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 196.999979 TARGET:-23 LUFS    M: -22.5 S: -24.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.7 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.099979 TARGET:-23 LUFS    M: -23.2 S: -24.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.4 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.199979 TARGET:-23 LUFS    M: -23.7 S: -24.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.2 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.299979 TARGET:-23 LUFS    M: -22.9 S: -24.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.1 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.399979 TARGET:-23 LUFS    M: -23.0 S: -24.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.3 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.499979 TARGET:-23 LUFS    M: -23.3 S: -24.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.2 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.599979 TARGET:-23 LUFS    M: -23.4 S: -24.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.8 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.699979 TARGET:-23 LUFS    M: -24.1 S: -24.2     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.8 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.799979 TARGET:-23 LUFS    M: -23.9 S: -24.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.8 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.899979 TARGET:-23 LUFS    M: -22.9 S: -24.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 197.999979 TARGET:-23 LUFS    M: -22.9 S: -23.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.3 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.099979 TARGET:-23 LUFS    M: -22.7 S: -23.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.8 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.199979 TARGET:-23 LUFS    M: -22.6 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.9 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.299979 TARGET:-23 LUFS    M: -23.3 S: -23.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.2 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.399979 TARGET:-23 LUFS    M: -22.9 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.7 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.499979 TARGET:-23 LUFS    M: -23.4 S: -23.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.7 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.599979 TARGET:-23 LUFS    M: -23.6 S: -23.5     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.8 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.699979 TARGET:-23 LUFS    M: -23.3 S: -23.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.2 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.799979 TARGET:-23 LUFS    M: -23.4 S: -23.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.3 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.899979 TARGET:-23 LUFS    M: -22.5 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 198.999979 TARGET:-23 LUFS    M: -22.7 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.5 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.099979 TARGET:-23 LUFS    M: -22.7 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.3 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.199979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.7 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.299979 TARGET:-23 LUFS    M: -23.3 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.6 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.399979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.8 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.499979 TARGET:-23 LUFS    M: -22.7 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.0 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.599979 TARGET:-23 LUFS    M: -23.0 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.6 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.699979 TARGET:-23 LUFS    M: -23.0 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.9 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.799979 TARGET:-23 LUFS    M: -23.4 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.4 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.899979 TARGET:-23 LUFS    M: -23.3 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.7 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 199.999979 TARGET:-23 LUFS    M: -22.4 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.6 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.099979 TARGET:-23 LUFS    M: -22.5 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.1 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.199979 TARGET:-23 LUFS    M: -22.8 S: -23.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.9 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.299979 TARGET:-23 LUFS    M: -22.8 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.8 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.399979 TARGET:-23 LUFS    M: -23.7 S: -23.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.3 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.499979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.5 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.599979 TARGET:-23 LUFS    M: -22.8 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.6 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.699979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.9 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.799979 TARGET:-23 LUFS    M: -22.0 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.7 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.899979 TARGET:-23 LUFS    M: -22.3 S: -22.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.9 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 200.999979 TARGET:-23 LUFS    M: -21.8 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.4 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.099979 TARGET:-23 LUFS    M: -22.1 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.2 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.199979 TARGET:-23 LUFS    M: -22.4 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.2 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.299979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.9 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.399979 TARGET:-23 LUFS    M: -22.9 S: -22.8     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.1 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.499979 TARGET:-23 LUFS    M: -22.1 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -13.8 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.599979 TARGET:-23 LUFS    M: -22.0 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.1 -15.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.699979 TARGET:-23 LUFS    M: -22.1 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.1 -15.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.799979 TARGET:-23 LUFS    M: -22.3 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -15.1 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.899979 TARGET:-23 LUFS    M: -22.7 S: -22.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.9 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 201.999979 TARGET:-23 LUFS    M: -23.2 S: -22.7     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.9 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.099979 TARGET:-23 LUFS    M: -22.5 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -12.9 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.199979 TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.7 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.299979 TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -14.8 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.399979 TARGET:-23 LUFS    M: -22.1 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -15.2 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.499979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.599979 TARGET:-23 LUFS    M: -22.3 S: -22.5     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -13.6 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.699979 TARGET:-23 LUFS    M: -22.5 S: -22.5     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -15.9 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.799979 TARGET:-23 LUFS    M: -23.0 S: -22.5     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -16.0 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.899979 TARGET:-23 LUFS    M: -22.9 S: -22.5     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -15.6 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 202.999979 TARGET:-23 LUFS    M: -23.2 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -15.7 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.099979 TARGET:-23 LUFS    M: -22.5 S: -22.5     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -13.1 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.199979 TARGET:-23 LUFS    M: -22.9 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -19.7 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.299979 TARGET:-23 LUFS    M: -23.3 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -18.1 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.399979 TARGET:-23 LUFS    M: -23.9 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -17.5 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.499979 TARGET:-23 LUFS    M: -24.0 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK:  -7.6  -8.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.599979 TARGET:-23 LUFS    M: -23.0 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -13.4 -14.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.699979 TARGET:-23 LUFS    M: -22.6 S: -22.6     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -13.4 -14.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.799979 TARGET:-23 LUFS    M: -22.4 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.0 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.899979 TARGET:-23 LUFS    M: -22.5 S: -22.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.6 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 203.999979 TARGET:-23 LUFS    M: -22.7 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.099979 TARGET:-23 LUFS    M: -23.1 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.8 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.199979 TARGET:-23 LUFS    M: -22.4 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -12.9 -13.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.299979 TARGET:-23 LUFS    M: -22.8 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.2 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.399979 TARGET:-23 LUFS    M: -23.1 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.0 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.499979 TARGET:-23 LUFS    M: -22.7 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.5 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.599979 TARGET:-23 LUFS    M: -23.6 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.2 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.699979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.0 -13.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.799979 TARGET:-23 LUFS    M: -22.9 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -19.2 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.899979 TARGET:-23 LUFS    M: -23.4 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.1 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 204.999979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.9 -14.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.099979 TARGET:-23 LUFS    M: -23.1 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.1 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.199979 TARGET:-23 LUFS    M: -22.3 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.5 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.299979 TARGET:-23 LUFS    M: -22.2 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.1 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.399979 TARGET:-23 LUFS    M: -22.3 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.7 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.499979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.599979 TARGET:-23 LUFS    M: -23.4 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.8 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.699979 TARGET:-23 LUFS    M: -23.1 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.8 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.799979 TARGET:-23 LUFS    M: -23.2 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.1 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.899979 TARGET:-23 LUFS    M: -23.4 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.5 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 205.999979 TARGET:-23 LUFS    M: -23.4 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.2 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.099979 TARGET:-23 LUFS    M: -23.5 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.7 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.199979 TARGET:-23 LUFS    M: -23.9 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.5 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.299979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.8 -13.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.399979 TARGET:-23 LUFS    M: -22.8 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.1 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.499979 TARGET:-23 LUFS    M: -23.0 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.2 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.599979 TARGET:-23 LUFS    M: -22.5 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.1 -15.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.699979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.8 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.799979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.7 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.899979 TARGET:-23 LUFS    M: -23.1 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.3 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 206.999979 TARGET:-23 LUFS    M: -23.6 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -19.0 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.099979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.5 -14.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.199979 TARGET:-23 LUFS    M: -23.6 S: -23.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.0 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.299979 TARGET:-23 LUFS    M: -22.7 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -12.7 -12.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.399979 TARGET:-23 LUFS    M: -22.6 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.1 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.499979 TARGET:-23 LUFS    M: -22.5 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.8 -13.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.599979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.3 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.699979 TARGET:-23 LUFS    M: -22.8 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.0 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.799979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.6 -14.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.899979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.2 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 207.999979 TARGET:-23 LUFS    M: -22.8 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.6 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.099979 TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.7 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.199979 TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.2 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.299979 TARGET:-23 LUFS    M: -23.2 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.399979 TARGET:-23 LUFS    M: -22.4 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.3 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.499979 TARGET:-23 LUFS    M: -22.5 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -18.1 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.599979 TARGET:-23 LUFS    M: -22.9 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.699979 TARGET:-23 LUFS    M: -22.6 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.7 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.799979 TARGET:-23 LUFS    M: -23.2 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.6 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.899979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.0 -13.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 208.999979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.6 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.099979 TARGET:-23 LUFS    M: -22.9 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.199979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.5 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.299979 TARGET:-23 LUFS    M: -22.9 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.6 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.399979 TARGET:-23 LUFS    M: -22.2 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.9 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.499979 TARGET:-23 LUFS    M: -22.2 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.0 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.599979 TARGET:-23 LUFS    M: -22.5 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.0 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.699979 TARGET:-23 LUFS    M: -22.7 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.7 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.799979 TARGET:-23 LUFS    M: -23.2 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.899979 TARGET:-23 LUFS    M: -23.0 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.2 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 209.999979 TARGET:-23 LUFS    M: -22.7 S: -22.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.8 -13.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.099979 TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.5 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.199979 TARGET:-23 LUFS    M: -22.9 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.9 -14.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.299979 TARGET:-23 LUFS    M: -22.7 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.6 -15.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.399979 TARGET:-23 LUFS    M: -23.3 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -18.4 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.499979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.0 -13.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.599979 TARGET:-23 LUFS    M: -22.6 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.7 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.699979 TARGET:-23 LUFS    M: -22.9 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.7 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.799979 TARGET:-23 LUFS    M: -22.5 S: -22.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.5 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.899979 TARGET:-23 LUFS    M: -23.2 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.5 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 210.999979 TARGET:-23 LUFS    M: -23.3 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.7 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.099979 TARGET:-23 LUFS    M: -23.5 S: -22.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.7 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.199979 TARGET:-23 LUFS    M: -24.4 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.4 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.299979 TARGET:-23 LUFS    M: -24.3 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.8 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.399979 TARGET:-23 LUFS    M: -23.8 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.7 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.499979 TARGET:-23 LUFS    M: -23.6 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.4 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.599979 TARGET:-23 LUFS    M: -23.3 S: -22.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.4 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.699979 TARGET:-23 LUFS    M: -23.3 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.4 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.799979 TARGET:-23 LUFS    M: -23.7 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -18.5 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.899979 TARGET:-23 LUFS    M: -23.9 S: -23.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.9 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 211.999979 TARGET:-23 LUFS    M: -24.0 S: -23.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.7 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.099979 TARGET:-23 LUFS    M: -23.4 S: -23.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.2 -13.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.199979 TARGET:-23 LUFS    M: -23.4 S: -23.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.4 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.299979 TARGET:-23 LUFS    M: -23.3 S: -23.2     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.5 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.399979 TARGET:-23 LUFS    M: -23.5 S: -23.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.8 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.499979 TARGET:-23 LUFS    M: -25.1 S: -23.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -19.8 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.599979 TARGET:-23 LUFS    M: -24.6 S: -23.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.699979 TARGET:-23 LUFS    M: -25.1 S: -23.5     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.7 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.799979 TARGET:-23 LUFS    M: -25.8 S: -23.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.899979 TARGET:-23 LUFS    M: -24.7 S: -23.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.2 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 212.999979 TARGET:-23 LUFS    M: -25.8 S: -23.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.5 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.099979 TARGET:-23 LUFS    M: -25.8 S: -23.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.0 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.199979 TARGET:-23 LUFS    M: -25.1 S: -23.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -19.4 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.299979 TARGET:-23 LUFS    M: -26.1 S: -24.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.5 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.399979 TARGET:-23 LUFS    M: -25.2 S: -24.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.6 -14.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.499979 TARGET:-23 LUFS    M: -24.8 S: -24.2     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.0 -14.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.599979 TARGET:-23 LUFS    M: -25.1 S: -24.2     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.7 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.699979 TARGET:-23 LUFS    M: -25.5 S: -24.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -21.5 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.799979 TARGET:-23 LUFS    M: -25.6 S: -24.5     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.5 -15.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.899979 TARGET:-23 LUFS    M: -26.3 S: -24.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -21.5 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 213.999979 TARGET:-23 LUFS    M: -26.8 S: -24.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.1 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.099979 TARGET:-23 LUFS    M: -26.3 S: -24.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -21.5 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.199979 TARGET:-23 LUFS    M: -26.3 S: -24.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -14.1 -14.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.299979 TARGET:-23 LUFS    M: -26.6 S: -24.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -24.5 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.399979 TARGET:-23 LUFS    M: -26.6 S: -25.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -19.5 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.499979 TARGET:-23 LUFS    M: -26.7 S: -25.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -22.3 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.599979 TARGET:-23 LUFS    M: -28.4 S: -25.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -25.5 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.699979 TARGET:-23 LUFS    M: -26.4 S: -25.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -13.8 -13.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.799979 TARGET:-23 LUFS    M: -25.9 S: -25.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -18.2 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.899979 TARGET:-23 LUFS    M: -25.9 S: -25.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -22.2 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 214.999979 TARGET:-23 LUFS    M: -25.0 S: -25.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.1 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.099979 TARGET:-23 LUFS    M: -26.3 S: -25.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -21.1 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.199979 TARGET:-23 LUFS    M: -26.9 S: -25.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -19.1 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.299979 TARGET:-23 LUFS    M: -27.0 S: -26.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -21.1 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.399979 TARGET:-23 LUFS    M: -28.6 S: -26.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.4 -23.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.499979 TARGET:-23 LUFS    M: -27.5 S: -26.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -15.5 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.599979 TARGET:-23 LUFS    M: -26.8 S: -26.2     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.2 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.699979 TARGET:-23 LUFS    M: -26.8 S: -26.2     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.799979 TARGET:-23 LUFS    M: -27.1 S: -26.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -23.1 -25.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.899979 TARGET:-23 LUFS    M: -27.6 S: -26.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -16.9 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 215.999979 TARGET:-23 LUFS    M: -28.5 S: -26.5     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -23.5 -23.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.099979 TARGET:-23 LUFS    M: -29.6 S: -26.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -22.2 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.199979 TARGET:-23 LUFS    M: -29.0 S: -26.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -23.9 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.299979 TARGET:-23 LUFS    M: -29.4 S: -26.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -17.6 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.399979 TARGET:-23 LUFS    M: -30.0 S: -27.0     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -28.1 -24.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.499979 TARGET:-23 LUFS    M: -30.2 S: -27.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -21.7 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.599979 TARGET:-23 LUFS    M: -30.9 S: -27.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -24.9 -24.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.699979 TARGET:-23 LUFS    M: -33.2 S: -27.5     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -29.6 -27.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.799979 TARGET:-23 LUFS    M: -32.0 S: -27.7     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -18.8 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.899979 TARGET:-23 LUFS    M: -31.5 S: -27.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -27.2 -25.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 216.999979 TARGET:-23 LUFS    M: -32.1 S: -27.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -26.3 -24.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.099979 TARGET:-23 LUFS    M: -32.2 S: -28.1     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -30.6 -29.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.199979 TARGET:-23 LUFS    M: -34.6 S: -28.4     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -31.6 -30.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.299979 TARGET:-23 LUFS    M: -35.6 S: -28.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -24.9 -26.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.399979 TARGET:-23 LUFS    M: -35.7 S: -28.6     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -26.3 -26.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.499979 TARGET:-23 LUFS    M: -35.8 S: -28.8     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -29.9 -29.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.599979 TARGET:-23 LUFS    M: -33.6 S: -28.9     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -20.5 -23.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.699979 TARGET:-23 LUFS    M: -31.9 S: -29.3     I: -24.0 LUFS       LRA:   4.9 LU  FTPK: -22.2 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.799979 TARGET:-23 LUFS    M: -31.8 S: -29.5     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -24.0 -24.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.899979 TARGET:-23 LUFS    M: -31.8 S: -29.8     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -28.3 -29.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 217.999979 TARGET:-23 LUFS    M: -32.1 S: -30.2     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -21.8 -23.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.099979 TARGET:-23 LUFS    M: -33.9 S: -30.4     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -29.0 -29.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.199979 TARGET:-23 LUFS    M: -25.4 S: -29.1     I: -24.1 LUFS       LRA:   4.9 LU  FTPK:  -7.9  -7.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.299979 TARGET:-23 LUFS    M: -25.3 S: -29.3     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -24.6 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.399979 TARGET:-23 LUFS    M: -25.3 S: -29.3     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -21.9 -21.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.499979 TARGET:-23 LUFS    M: -25.2 S: -29.7     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -23.2 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.599979 TARGET:-23 LUFS    M: -32.8 S: -29.9     I: -24.1 LUFS       LRA:   4.9 LU  FTPK: -21.3 -23.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.699979 TARGET:-23 LUFS    M: -32.8 S: -30.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -26.3 -25.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.799979 TARGET:-23 LUFS    M: -30.3 S: -29.9     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.0 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.899979 TARGET:-23 LUFS    M: -30.4 S: -30.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -24.9 -23.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 218.999979 TARGET:-23 LUFS    M: -30.9 S: -30.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -33.4 -33.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.099979 TARGET:-23 LUFS    M: -29.6 S: -30.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.0 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.199979 TARGET:-23 LUFS    M: -30.8 S: -30.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -18.9 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.299979 TARGET:-23 LUFS    M: -30.8 S: -30.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -27.2 -26.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.399979 TARGET:-23 LUFS    M: -30.8 S: -30.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -37.8 -33.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.499979 TARGET:-23 LUFS    M: -31.8 S: -30.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.9 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.599979 TARGET:-23 LUFS    M: -33.2 S: -30.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -28.8 -28.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.699979 TARGET:-23 LUFS    M: -33.4 S: -30.3     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -17.9 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.799979 TARGET:-23 LUFS    M: -31.8 S: -30.4     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -26.4 -26.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.899979 TARGET:-23 LUFS    M: -29.9 S: -30.1     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -16.4 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 219.999979 TARGET:-23 LUFS    M: -29.5 S: -30.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -24.9 -24.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.099979 TARGET:-23 LUFS    M: -29.5 S: -30.0     I: -24.1 LUFS       LRA:   5.0 LU  FTPK: -25.8 -25.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.199979 TARGET:-23 LUFS    M: -29.0 S: -29.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.2 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.299979 TARGET:-23 LUFS    M: -31.5 S: -29.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -27.6 -28.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.399979 TARGET:-23 LUFS    M: -31.7 S: -29.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -18.5 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.499979 TARGET:-23 LUFS    M: -30.2 S: -29.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -19.5 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.599979 TARGET:-23 LUFS    M: -30.3 S: -29.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -19.2 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.699979 TARGET:-23 LUFS    M: -30.0 S: -29.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -21.5 -24.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.799979 TARGET:-23 LUFS    M: -30.0 S: -29.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.0 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.899979 TARGET:-23 LUFS    M: -31.7 S: -29.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -28.1 -27.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 220.999979 TARGET:-23 LUFS    M: -29.6 S: -29.3     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.4 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.099979 TARGET:-23 LUFS    M: -29.6 S: -29.3     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -22.6 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.199979 TARGET:-23 LUFS    M: -29.9 S: -30.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -16.8 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.299979 TARGET:-23 LUFS    M: -29.9 S: -30.8     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -23.9 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.399979 TARGET:-23 LUFS    M: -31.7 S: -30.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.5 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.499979 TARGET:-23 LUFS    M: -32.0 S: -30.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -26.1 -27.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.599979 TARGET:-23 LUFS    M: -32.2 S: -30.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -18.9 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.699979 TARGET:-23 LUFS    M: -30.9 S: -30.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -18.4 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.799979 TARGET:-23 LUFS    M: -33.0 S: -30.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -29.6 -30.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.899979 TARGET:-23 LUFS    M: -32.7 S: -30.9     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.3 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 221.999979 TARGET:-23 LUFS    M: -30.9 S: -30.7     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -19.2 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.099979 TARGET:-23 LUFS    M: -29.8 S: -30.6     I: -24.1 LUFS       LRA:   5.1 LU  FTPK: -17.6 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.199979 TARGET:-23 LUFS    M: -29.3 S: -30.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -26.8 -26.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.299979 TARGET:-23 LUFS    M: -29.4 S: -30.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.0 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.399979 TARGET:-23 LUFS    M: -29.9 S: -30.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -24.7 -24.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.499979 TARGET:-23 LUFS    M: -32.5 S: -30.7     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -29.2 -30.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.599979 TARGET:-23 LUFS    M: -32.4 S: -30.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -17.7 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.699979 TARGET:-23 LUFS    M: -32.3 S: -30.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -20.3 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.799979 TARGET:-23 LUFS    M: -32.2 S: -30.6     I: -24.1 LUFS       LRA:   5.2 LU  FTPK: -25.6 -24.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.899979 TARGET:-23 LUFS    M: -31.2 S: -30.9     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -21.9 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 222.999979 TARGET:-23 LUFS    M: -31.3 S: -30.9     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -20.2 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.099979 TARGET:-23 LUFS    M: -30.4 S: -30.7     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -17.0 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.199979 TARGET:-23 LUFS    M: -29.1 S: -30.6     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -16.4 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.299979 TARGET:-23 LUFS    M: -29.7 S: -30.6     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -27.1 -26.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.399979 TARGET:-23 LUFS    M: -29.7 S: -30.6     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -17.8 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.499979 TARGET:-23 LUFS    M: -29.7 S: -30.7     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -22.9 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.599979 TARGET:-23 LUFS    M: -30.8 S: -30.7     I: -24.1 LUFS       LRA:   5.3 LU  FTPK: -18.4 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.699979 TARGET:-23 LUFS    M: -30.7 S: -30.7     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -28.0 -27.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.799979 TARGET:-23 LUFS    M: -31.1 S: -30.8     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -18.3 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.899979 TARGET:-23 LUFS    M: -31.8 S: -30.7     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -24.1 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 223.999979 TARGET:-23 LUFS    M: -33.8 S: -31.2     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -29.1 -29.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.099979 TARGET:-23 LUFS    M: -32.5 S: -31.1     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -18.2 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.199979 TARGET:-23 LUFS    M: -30.5 S: -30.9     I: -24.1 LUFS       LRA:   5.4 LU  FTPK: -17.0 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.299979 TARGET:-23 LUFS    M: -29.8 S: -30.7     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -19.8 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.399979 TARGET:-23 LUFS    M: -29.2 S: -30.8     I: -24.1 LUFS       LRA:   5.5 LU  FTPK: -25.9 -25.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.499979 TARGET:-23 LUFS    M: -29.2 S: -30.7     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -16.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.599979 TARGET:-23 LUFS    M: -30.2 S: -30.6     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -23.9 -25.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.699979 TARGET:-23 LUFS    M: -31.8 S: -30.8     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -29.1 -29.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.799979 TARGET:-23 LUFS    M: -28.8 S: -30.2     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -17.1 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.899979 TARGET:-23 LUFS    M: -28.0 S: -30.0     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -19.7 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 224.999979 TARGET:-23 LUFS    M: -27.2 S: -29.9     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -20.7 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.099979 TARGET:-23 LUFS    M: -26.7 S: -30.1     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -20.8 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.199979 TARGET:-23 LUFS    M: -28.0 S: -30.0     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -17.6 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.299979 TARGET:-23 LUFS    M: -27.5 S: -29.7     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -16.7 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.399979 TARGET:-23 LUFS    M: -27.3 S: -29.5     I: -24.2 LUFS       LRA:   5.5 LU  FTPK: -17.6 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.499979 TARGET:-23 LUFS    M: -27.7 S: -29.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -25.0 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.599979 TARGET:-23 LUFS    M: -27.9 S: -29.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.4 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.699979 TARGET:-23 LUFS    M: -29.4 S: -29.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.1 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.799979 TARGET:-23 LUFS    M: -30.0 S: -29.3     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.7 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.899979 TARGET:-23 LUFS    M: -28.3 S: -29.1     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.9 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 225.999979 TARGET:-23 LUFS    M: -28.1 S: -29.0     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.6 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.099979 TARGET:-23 LUFS    M: -27.8 S: -29.0     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.6 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.199979 TARGET:-23 LUFS    M: -28.3 S: -29.2     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -25.2 -24.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.299979 TARGET:-23 LUFS    M: -29.4 S: -29.0     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.5 -19.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.399979 TARGET:-23 LUFS    M: -27.9 S: -28.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.6 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.499979 TARGET:-23 LUFS    M: -27.7 S: -28.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.3 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.599979 TARGET:-23 LUFS    M: -27.6 S: -28.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -24.4 -23.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.699979 TARGET:-23 LUFS    M: -27.2 S: -28.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.3 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.799979 TARGET:-23 LUFS    M: -27.8 S: -28.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.7 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.899979 TARGET:-23 LUFS    M: -28.0 S: -28.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.7 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 226.999979 TARGET:-23 LUFS    M: -26.7 S: -28.1     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.099979 TARGET:-23 LUFS    M: -26.9 S: -28.0     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -21.3 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.199979 TARGET:-23 LUFS    M: -27.2 S: -28.0     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.5 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.299979 TARGET:-23 LUFS    M: -27.4 S: -28.1     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -21.4 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.399979 TARGET:-23 LUFS    M: -28.5 S: -28.0     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.8 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.499979 TARGET:-23 LUFS    M: -27.3 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.6 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.599979 TARGET:-23 LUFS    M: -27.2 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.0 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.699979 TARGET:-23 LUFS    M: -27.6 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -25.9 -26.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.799979 TARGET:-23 LUFS    M: -27.2 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.6 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.899979 TARGET:-23 LUFS    M: -27.8 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.4 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 227.999979 TARGET:-23 LUFS    M: -27.6 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.7 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.099979 TARGET:-23 LUFS    M: -26.4 S: -27.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.199979 TARGET:-23 LUFS    M: -26.6 S: -27.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.4 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.299979 TARGET:-23 LUFS    M: -27.0 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -21.6 -23.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.399979 TARGET:-23 LUFS    M: -27.5 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.2 -25.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.499979 TARGET:-23 LUFS    M: -28.4 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.8 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.599979 TARGET:-23 LUFS    M: -27.1 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.6 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.699979 TARGET:-23 LUFS    M: -27.0 S: -27.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.7 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.799979 TARGET:-23 LUFS    M: -27.0 S: -27.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.6 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.899979 TARGET:-23 LUFS    M: -27.0 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.9 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 228.999979 TARGET:-23 LUFS    M: -28.6 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.3 -22.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.099979 TARGET:-23 LUFS    M: -28.7 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.199979 TARGET:-23 LUFS    M: -27.2 S: -27.3     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.0 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.299979 TARGET:-23 LUFS    M: -26.9 S: -27.2     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.4 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.399979 TARGET:-23 LUFS    M: -26.6 S: -27.3     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.3 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.499979 TARGET:-23 LUFS    M: -26.8 S: -27.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -24.1 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.599979 TARGET:-23 LUFS    M: -28.2 S: -27.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.6 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.699979 TARGET:-23 LUFS    M: -27.2 S: -27.2     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.7 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.799979 TARGET:-23 LUFS    M: -27.4 S: -27.3     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.5 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.899979 TARGET:-23 LUFS    M: -27.7 S: -27.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -25.4 -24.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 229.999979 TARGET:-23 LUFS    M: -28.0 S: -27.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.5 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.099979 TARGET:-23 LUFS    M: -29.8 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.9 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.199979 TARGET:-23 LUFS    M: -29.0 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.5 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.299979 TARGET:-23 LUFS    M: -28.2 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.7 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.399979 TARGET:-23 LUFS    M: -27.8 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.0 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.499979 TARGET:-23 LUFS    M: -28.4 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -24.1 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.599979 TARGET:-23 LUFS    M: -29.7 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -24.9 -25.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.699979 TARGET:-23 LUFS    M: -29.9 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.4 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.799979 TARGET:-23 LUFS    M: -28.0 S: -27.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.2 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.899979 TARGET:-23 LUFS    M: -27.7 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.7 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 230.999979 TARGET:-23 LUFS    M: -27.5 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.5 -23.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.099979 TARGET:-23 LUFS    M: -27.0 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.9 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.199979 TARGET:-23 LUFS    M: -28.0 S: -27.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.2 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.299979 TARGET:-23 LUFS    M: -26.7 S: -27.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.2 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.399979 TARGET:-23 LUFS    M: -26.2 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.2 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.499979 TARGET:-23 LUFS    M: -26.3 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -21.2 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.599979 TARGET:-23 LUFS    M: -26.5 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.7 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.699979 TARGET:-23 LUFS    M: -27.6 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.2 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.799979 TARGET:-23 LUFS    M: -28.2 S: -27.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.2 -24.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.899979 TARGET:-23 LUFS    M: -26.8 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.2 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 231.999979 TARGET:-23 LUFS    M: -27.1 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.7 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.099979 TARGET:-23 LUFS    M: -27.2 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -21.2 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.199979 TARGET:-23 LUFS    M: -25.9 S: -27.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.9 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.299979 TARGET:-23 LUFS    M: -26.6 S: -27.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.3 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.399979 TARGET:-23 LUFS    M: -25.6 S: -27.3     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.499979 TARGET:-23 LUFS    M: -25.2 S: -27.2     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.7 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.599979 TARGET:-23 LUFS    M: -25.8 S: -27.1     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.0 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.699979 TARGET:-23 LUFS    M: -26.0 S: -27.3     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.6 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.799979 TARGET:-23 LUFS    M: -26.6 S: -27.2     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.4 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.899979 TARGET:-23 LUFS    M: -26.8 S: -27.1     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.4 -19.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 232.999979 TARGET:-23 LUFS    M: -25.7 S: -26.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.0 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.099979 TARGET:-23 LUFS    M: -25.6 S: -26.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.3 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.199979 TARGET:-23 LUFS    M: -26.0 S: -26.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -23.9 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.299979 TARGET:-23 LUFS    M: -26.3 S: -26.9     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -24.2 -24.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.399979 TARGET:-23 LUFS    M: -28.5 S: -26.9     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -20.5 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.499979 TARGET:-23 LUFS    M: -27.9 S: -26.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.5 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.599979 TARGET:-23 LUFS    M: -26.3 S: -26.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -16.3 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.699979 TARGET:-23 LUFS    M: -25.5 S: -26.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -17.5 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.799979 TARGET:-23 LUFS    M: -25.7 S: -26.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.3 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.899979 TARGET:-23 LUFS    M: -26.7 S: -26.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -18.0 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 233.999979 TARGET:-23 LUFS    M: -28.5 S: -26.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.4 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.099979 TARGET:-23 LUFS    M: -27.3 S: -26.4     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -15.6 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.199979 TARGET:-23 LUFS    M: -26.8 S: -26.5     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -22.1 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.299979 TARGET:-23 LUFS    M: -27.1 S: -26.6     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -23.1 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.399979 TARGET:-23 LUFS    M: -27.4 S: -26.8     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -27.1 -25.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.499979 TARGET:-23 LUFS    M: -29.5 S: -26.7     I: -24.2 LUFS       LRA:   5.6 LU  FTPK: -19.1 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.599979 TARGET:-23 LUFS    M: -27.9 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.2 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.699979 TARGET:-23 LUFS    M: -27.3 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.6 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.799979 TARGET:-23 LUFS    M: -27.0 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -24.4 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.899979 TARGET:-23 LUFS    M: -26.7 S: -26.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.1 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 234.999979 TARGET:-23 LUFS    M: -27.2 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.7 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.099979 TARGET:-23 LUFS    M: -26.3 S: -26.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.5 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.199979 TARGET:-23 LUFS    M: -25.1 S: -26.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -15.9 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.299979 TARGET:-23 LUFS    M: -25.6 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.5 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.399979 TARGET:-23 LUFS    M: -25.7 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.1 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.499979 TARGET:-23 LUFS    M: -25.6 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.1 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.599979 TARGET:-23 LUFS    M: -25.9 S: -26.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.1 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.699979 TARGET:-23 LUFS    M: -24.9 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.5 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.799979 TARGET:-23 LUFS    M: -25.0 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.4 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.899979 TARGET:-23 LUFS    M: -25.3 S: -26.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.7 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 235.999979 TARGET:-23 LUFS    M: -26.0 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -20.3 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.099979 TARGET:-23 LUFS    M: -27.7 S: -26.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -22.7 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.199979 TARGET:-23 LUFS    M: -27.0 S: -26.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -14.6 -14.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.299979 TARGET:-23 LUFS    M: -26.2 S: -26.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -14.9 -15.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.399979 TARGET:-23 LUFS    M: -26.4 S: -26.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -22.1 -23.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.499979 TARGET:-23 LUFS    M: -26.0 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.1 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.599979 TARGET:-23 LUFS    M: -25.9 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.3 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.699979 TARGET:-23 LUFS    M: -25.9 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.8 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.799979 TARGET:-23 LUFS    M: -24.8 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.8 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.899979 TARGET:-23 LUFS    M: -24.6 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.8 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 236.999979 TARGET:-23 LUFS    M: -25.5 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -22.5 -24.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.099979 TARGET:-23 LUFS    M: -25.5 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.6 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.199979 TARGET:-23 LUFS    M: -26.2 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.0 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.299979 TARGET:-23 LUFS    M: -25.4 S: -25.9     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.9 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.399979 TARGET:-23 LUFS    M: -24.7 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.7 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.499979 TARGET:-23 LUFS    M: -25.1 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.9 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.599979 TARGET:-23 LUFS    M: -25.0 S: -25.8     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.3 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.699979 TARGET:-23 LUFS    M: -25.4 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.3 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.799979 TARGET:-23 LUFS    M: -25.4 S: -25.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.6 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.899979 TARGET:-23 LUFS    M: -24.9 S: -25.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.3 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 237.999979 TARGET:-23 LUFS    M: -25.1 S: -25.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.2 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.099979 TARGET:-23 LUFS    M: -25.5 S: -25.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.0 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.199979 TARGET:-23 LUFS    M: -26.5 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -20.5 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.299979 TARGET:-23 LUFS    M: -28.1 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.0 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.399979 TARGET:-23 LUFS    M: -27.4 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -14.9 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.499979 TARGET:-23 LUFS    M: -27.1 S: -25.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.3 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.599979 TARGET:-23 LUFS    M: -26.9 S: -25.8     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -25.0 -24.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.699979 TARGET:-23 LUFS    M: -27.2 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.9 -22.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.799979 TARGET:-23 LUFS    M: -28.8 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -20.4 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.899979 TARGET:-23 LUFS    M: -29.4 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.5 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 238.999979 TARGET:-23 LUFS    M: -27.5 S: -26.0     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.3 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.099979 TARGET:-23 LUFS    M: -27.1 S: -26.0     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -20.5 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.199979 TARGET:-23 LUFS    M: -27.1 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.8 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.299979 TARGET:-23 LUFS    M: -26.4 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.1 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.399979 TARGET:-23 LUFS    M: -27.1 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.0 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.499979 TARGET:-23 LUFS    M: -25.7 S: -26.0     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.1 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.599979 TARGET:-23 LUFS    M: -25.5 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.5 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.699979 TARGET:-23 LUFS    M: -26.2 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.2 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.799979 TARGET:-23 LUFS    M: -25.9 S: -26.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.9 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.899979 TARGET:-23 LUFS    M: -26.3 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.3 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 239.999979 TARGET:-23 LUFS    M: -25.9 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -20.4 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.099979 TARGET:-23 LUFS    M: -25.0 S: -26.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.7 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.199979 TARGET:-23 LUFS    M: -25.3 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.8 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.299979 TARGET:-23 LUFS    M: -25.6 S: -26.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.2 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.399979 TARGET:-23 LUFS    M: -26.3 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.4 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.499979 TARGET:-23 LUFS    M: -27.8 S: -26.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.5 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.599979 TARGET:-23 LUFS    M: -26.5 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.699979 TARGET:-23 LUFS    M: -26.9 S: -26.5     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.1 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.799979 TARGET:-23 LUFS    M: -27.0 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -26.2 -24.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.899979 TARGET:-23 LUFS    M: -26.2 S: -26.7     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.5 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 240.999979 TARGET:-23 LUFS    M: -26.8 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.7 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.099979 TARGET:-23 LUFS    M: -26.1 S: -26.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.6 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.199979 TARGET:-23 LUFS    M: -25.0 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.5 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.299979 TARGET:-23 LUFS    M: -25.2 S: -26.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.5 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.399979 TARGET:-23 LUFS    M: -25.7 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.7 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.499979 TARGET:-23 LUFS    M: -25.7 S: -26.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.7 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.599979 TARGET:-23 LUFS    M: -26.0 S: -26.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.1 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.699979 TARGET:-23 LUFS    M: -24.8 S: -26.0     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.6 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.799979 TARGET:-23 LUFS    M: -24.5 S: -25.9     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.8 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.899979 TARGET:-23 LUFS    M: -24.5 S: -25.8     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -17.5 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 241.999979 TARGET:-23 LUFS    M: -24.5 S: -25.8     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -18.2 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.099979 TARGET:-23 LUFS    M: -22.6 S: -25.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK:  -7.6  -7.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.199979 TARGET:-23 LUFS    M: -22.5 S: -25.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.1 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.299979 TARGET:-23 LUFS    M: -22.5 S: -25.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.399979 TARGET:-23 LUFS    M: -22.6 S: -25.1     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.9 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.499979 TARGET:-23 LUFS    M: -25.9 S: -25.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.4 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.599979 TARGET:-23 LUFS    M: -27.4 S: -25.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.7 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.699979 TARGET:-23 LUFS    M: -29.1 S: -25.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.5 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.799979 TARGET:-23 LUFS    M: -27.1 S: -25.2     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -15.9 -15.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.899979 TARGET:-23 LUFS    M: -26.9 S: -25.3     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -19.5 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 242.999979 TARGET:-23 LUFS    M: -26.9 S: -25.4     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -23.6 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.099979 TARGET:-23 LUFS    M: -27.2 S: -25.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -23.1 -25.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.199979 TARGET:-23 LUFS    M: -29.7 S: -25.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -21.6 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.299979 TARGET:-23 LUFS    M: -28.6 S: -25.6     I: -24.3 LUFS       LRA:   5.6 LU  FTPK: -16.1 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.399979 TARGET:-23 LUFS    M: -27.5 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.0 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.499979 TARGET:-23 LUFS    M: -27.2 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -21.0 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.599979 TARGET:-23 LUFS    M: -26.8 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.2 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.699979 TARGET:-23 LUFS    M: -26.5 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.7 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.799979 TARGET:-23 LUFS    M: -26.2 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.5 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.899979 TARGET:-23 LUFS    M: -24.9 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.4 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 243.999979 TARGET:-23 LUFS    M: -25.2 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.5 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.099979 TARGET:-23 LUFS    M: -26.0 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.3 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.199979 TARGET:-23 LUFS    M: -25.8 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.2 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.299979 TARGET:-23 LUFS    M: -26.4 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.5 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.399979 TARGET:-23 LUFS    M: -25.4 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.9 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.499979 TARGET:-23 LUFS    M: -24.9 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.8 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.599979 TARGET:-23 LUFS    M: -25.2 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.4 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.699979 TARGET:-23 LUFS    M: -25.6 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.3 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.799979 TARGET:-23 LUFS    M: -27.0 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -23.7 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.899979 TARGET:-23 LUFS    M: -28.1 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -22.2 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 244.999979 TARGET:-23 LUFS    M: -26.7 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.1 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.099979 TARGET:-23 LUFS    M: -26.9 S: -26.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -21.5 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.199979 TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.6 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.299979 TARGET:-23 LUFS    M: -26.1 S: -26.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.6 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.399979 TARGET:-23 LUFS    M: -26.8 S: -26.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.1 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.499979 TARGET:-23 LUFS    M: -25.7 S: -26.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.8 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.599979 TARGET:-23 LUFS    M: -25.2 S: -26.3     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.1 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.699979 TARGET:-23 LUFS    M: -25.4 S: -26.2     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -20.1 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.799979 TARGET:-23 LUFS    M: -25.3 S: -26.3     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.3 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.899979 TARGET:-23 LUFS    M: -25.5 S: -26.2     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.6 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 245.999979 TARGET:-23 LUFS    M: -25.4 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.8 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.099979 TARGET:-23 LUFS    M: -24.7 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.199979 TARGET:-23 LUFS    M: -25.0 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.0 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.299979 TARGET:-23 LUFS    M: -24.9 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.3 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.399979 TARGET:-23 LUFS    M: -24.5 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.0 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.499979 TARGET:-23 LUFS    M: -25.0 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.0 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.599979 TARGET:-23 LUFS    M: -24.5 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.8 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.699979 TARGET:-23 LUFS    M: -24.7 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.5 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.799979 TARGET:-23 LUFS    M: -25.1 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.4 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.899979 TARGET:-23 LUFS    M: -25.6 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -20.6 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 246.999979 TARGET:-23 LUFS    M: -27.0 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.7 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.099979 TARGET:-23 LUFS    M: -27.4 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.5 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.199979 TARGET:-23 LUFS    M: -26.6 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -15.9 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.299979 TARGET:-23 LUFS    M: -26.6 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -22.1 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.399979 TARGET:-23 LUFS    M: -26.7 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -21.7 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.499979 TARGET:-23 LUFS    M: -27.5 S: -26.0     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -27.1 -26.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.599979 TARGET:-23 LUFS    M: -28.6 S: -26.0     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.8 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.699979 TARGET:-23 LUFS    M: -27.0 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.4 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.799979 TARGET:-23 LUFS    M: -26.8 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.5 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.899979 TARGET:-23 LUFS    M: -26.7 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -26.0 -23.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 247.999979 TARGET:-23 LUFS    M: -26.1 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.3 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.099979 TARGET:-23 LUFS    M: -26.2 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.6 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.199979 TARGET:-23 LUFS    M: -25.0 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -15.7 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.299979 TARGET:-23 LUFS    M: -24.3 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.9 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.399979 TARGET:-23 LUFS    M: -25.2 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -23.3 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.499979 TARGET:-23 LUFS    M: -26.1 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.599979 TARGET:-23 LUFS    M: -26.3 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.6 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.699979 TARGET:-23 LUFS    M: -26.4 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.6 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.799979 TARGET:-23 LUFS    M: -25.0 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.4 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.899979 TARGET:-23 LUFS    M: -24.7 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.1 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 248.999979 TARGET:-23 LUFS    M: -25.1 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.3 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.099979 TARGET:-23 LUFS    M: -25.4 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.3 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.199979 TARGET:-23 LUFS    M: -26.8 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -21.7 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.299979 TARGET:-23 LUFS    M: -26.4 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -15.5 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.399979 TARGET:-23 LUFS    M: -26.1 S: -26.0     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.499979 TARGET:-23 LUFS    M: -26.5 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -23.5 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.599979 TARGET:-23 LUFS    M: -26.2 S: -26.2     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.0 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.699979 TARGET:-23 LUFS    M: -26.0 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.9 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.799979 TARGET:-23 LUFS    M: -25.7 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.3 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.899979 TARGET:-23 LUFS    M: -24.6 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.8 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 249.999979 TARGET:-23 LUFS    M: -24.6 S: -25.8     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -19.7 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.099979 TARGET:-23 LUFS    M: -25.3 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.3 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.199979 TARGET:-23 LUFS    M: -25.1 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.7 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.299979 TARGET:-23 LUFS    M: -25.4 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.3 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.399979 TARGET:-23 LUFS    M: -24.6 S: -25.6     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.6 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.499979 TARGET:-23 LUFS    M: -24.0 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.2 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.599979 TARGET:-23 LUFS    M: -24.2 S: -25.3     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.7 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.699979 TARGET:-23 LUFS    M: -24.1 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.4 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.799979 TARGET:-23 LUFS    M: -24.4 S: -25.2     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.2 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.899979 TARGET:-23 LUFS    M: -24.4 S: -25.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -18.4 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 250.999979 TARGET:-23 LUFS    M: -24.4 S: -25.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -16.9 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.099979 TARGET:-23 LUFS    M: -25.2 S: -25.2     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -22.0 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.199979 TARGET:-23 LUFS    M: -26.2 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -23.2 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.299979 TARGET:-23 LUFS    M: -27.7 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -26.4 -25.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.399979 TARGET:-23 LUFS    M: -30.4 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -24.5 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.499979 TARGET:-23 LUFS    M: -28.5 S: -25.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -15.8 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.599979 TARGET:-23 LUFS    M: -28.1 S: -25.5     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.4 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.699979 TARGET:-23 LUFS    M: -28.5 S: -25.7     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -29.0 -27.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.799979 TARGET:-23 LUFS    M: -28.6 S: -25.9     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -21.6 -22.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.899979 TARGET:-23 LUFS    M: -31.4 S: -26.0     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -23.5 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 251.999979 TARGET:-23 LUFS    M: -32.9 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -24.9 -25.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.099979 TARGET:-23 LUFS    M: -28.9 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -17.0 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.199979 TARGET:-23 LUFS    M: -28.6 S: -26.1     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -23.0 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.299979 TARGET:-23 LUFS    M: -28.8 S: -26.2     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -27.4 -27.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.399979 TARGET:-23 LUFS    M: -29.4 S: -26.4     I: -24.3 LUFS       LRA:   5.5 LU  FTPK: -32.2 -31.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.499979 TARGET:-23 LUFS    M: -32.5 S: -26.5     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -23.2 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.599979 TARGET:-23 LUFS    M: -28.8 S: -26.4     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -16.5 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.699979 TARGET:-23 LUFS    M: -27.9 S: -26.5     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -17.2 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.799979 TARGET:-23 LUFS    M: -27.5 S: -26.7     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -26.3 -26.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.899979 TARGET:-23 LUFS    M: -27.6 S: -26.9     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -24.5 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 252.999979 TARGET:-23 LUFS    M: -30.2 S: -27.0     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -25.4 -25.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.099979 TARGET:-23 LUFS    M: -31.4 S: -27.1     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -17.9 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.199979 TARGET:-23 LUFS    M: -28.7 S: -27.2     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -16.5 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.299979 TARGET:-23 LUFS    M: -28.4 S: -27.3     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -23.8 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.399979 TARGET:-23 LUFS    M: -28.1 S: -27.6     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -23.5 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.499979 TARGET:-23 LUFS    M: -28.3 S: -27.9     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -24.8 -25.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.599979 TARGET:-23 LUFS    M: -30.5 S: -28.2     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -23.3 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.699979 TARGET:-23 LUFS    M: -28.3 S: -28.2     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -16.0 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.799979 TARGET:-23 LUFS    M: -28.3 S: -28.4     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -18.8 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.899979 TARGET:-23 LUFS    M: -28.5 S: -28.8     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -31.8 -31.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 253.999979 TARGET:-23 LUFS    M: -27.9 S: -29.0     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -20.2 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.099979 TARGET:-23 LUFS    M: -29.6 S: -29.0     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -20.7 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.199979 TARGET:-23 LUFS    M: -28.6 S: -28.9     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -16.6 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.299979 TARGET:-23 LUFS    M: -27.0 S: -28.6     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -17.2 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.399979 TARGET:-23 LUFS    M: -27.3 S: -28.6     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -20.7 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.499979 TARGET:-23 LUFS    M: -27.8 S: -28.9     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -25.1 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.599979 TARGET:-23 LUFS    M: -29.1 S: -29.0     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -22.9 -23.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.699979 TARGET:-23 LUFS    M: -31.2 S: -28.9     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -21.9 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.799979 TARGET:-23 LUFS    M: -28.2 S: -28.5     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -16.2 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.899979 TARGET:-23 LUFS    M: -27.9 S: -28.5     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -21.5 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 254.999979 TARGET:-23 LUFS    M: -27.8 S: -28.5     I: -24.4 LUFS       LRA:   5.5 LU  FTPK: -24.8 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.099979 TARGET:-23 LUFS    M: -27.5 S: -28.7     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -20.4 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.199979 TARGET:-23 LUFS    M: -30.4 S: -28.7     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -24.8 -25.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.299979 TARGET:-23 LUFS    M: -29.5 S: -28.6     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -16.6 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.399979 TARGET:-23 LUFS    M: -28.1 S: -28.3     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -17.3 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.499979 TARGET:-23 LUFS    M: -28.1 S: -28.3     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -23.0 -23.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.599979 TARGET:-23 LUFS    M: -28.0 S: -28.6     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -24.8 -23.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.699979 TARGET:-23 LUFS    M: -29.0 S: -28.7     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -23.5 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.799979 TARGET:-23 LUFS    M: -30.9 S: -28.7     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -25.9 -24.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.899979 TARGET:-23 LUFS    M: -28.1 S: -28.4     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -16.1 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 255.999979 TARGET:-23 LUFS    M: -28.3 S: -28.4     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -21.4 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.099979 TARGET:-23 LUFS    M: -28.8 S: -28.5     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -32.9 -31.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.199979 TARGET:-23 LUFS    M: -28.6 S: -28.7     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -18.3 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.299979 TARGET:-23 LUFS    M: -31.8 S: -28.7     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -21.8 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.399979 TARGET:-23 LUFS    M: -29.6 S: -28.6     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -16.8 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.499979 TARGET:-23 LUFS    M: -28.5 S: -28.5     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -18.7 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.599979 TARGET:-23 LUFS    M: -28.5 S: -28.5     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -22.6 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.699979 TARGET:-23 LUFS    M: -29.0 S: -28.8     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -26.9 -25.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.799979 TARGET:-23 LUFS    M: -31.2 S: -28.9     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -23.1 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.899979 TARGET:-23 LUFS    M: -31.7 S: -28.8     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -23.7 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 256.999979 TARGET:-23 LUFS    M: -28.3 S: -28.6     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -16.1 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.099979 TARGET:-23 LUFS    M: -27.8 S: -28.6     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -21.3 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.199979 TARGET:-23 LUFS    M: -27.7 S: -28.8     I: -24.4 LUFS       LRA:   5.6 LU  FTPK: -23.3 -23.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.299979 TARGET:-23 LUFS    M: -27.7 S: -28.9     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -24.0 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.399979 TARGET:-23 LUFS    M: -31.0 S: -29.0     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -25.0 -26.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.499979 TARGET:-23 LUFS    M: -29.4 S: -28.8     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -17.2 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.599979 TARGET:-23 LUFS    M: -28.4 S: -28.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -18.3 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.699979 TARGET:-23 LUFS    M: -28.3 S: -28.6     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -23.6 -24.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.799979 TARGET:-23 LUFS    M: -28.0 S: -29.0     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -24.2 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.899979 TARGET:-23 LUFS    M: -29.6 S: -29.1     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -23.4 -24.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 257.999979 TARGET:-23 LUFS    M: -30.9 S: -29.0     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -24.3 -23.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.099979 TARGET:-23 LUFS    M: -28.0 S: -28.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -15.7 -15.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.199979 TARGET:-23 LUFS    M: -28.3 S: -28.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -23.6 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.299979 TARGET:-23 LUFS    M: -28.2 S: -28.9     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -19.1 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.399979 TARGET:-23 LUFS    M: -27.2 S: -28.9     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -19.7 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.499979 TARGET:-23 LUFS    M: -29.3 S: -28.9     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -21.1 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.599979 TARGET:-23 LUFS    M: -27.2 S: -28.6     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -16.7 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.699979 TARGET:-23 LUFS    M: -27.0 S: -28.6     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -17.9 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.799979 TARGET:-23 LUFS    M: -27.9 S: -28.5     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -22.3 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.899979 TARGET:-23 LUFS    M: -28.0 S: -28.8     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -20.4 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 258.999979 TARGET:-23 LUFS    M: -28.8 S: -28.7     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.5 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.099979 TARGET:-23 LUFS    M: -27.8 S: -28.4     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -18.0 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.199979 TARGET:-23 LUFS    M: -26.5 S: -28.2     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.5 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.299979 TARGET:-23 LUFS    M: -26.6 S: -28.2     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -23.0 -22.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.399979 TARGET:-23 LUFS    M: -27.4 S: -28.4     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -24.2 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.499979 TARGET:-23 LUFS    M: -28.4 S: -28.4     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -24.7 -24.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.599979 TARGET:-23 LUFS    M: -30.2 S: -28.4     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -20.7 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.699979 TARGET:-23 LUFS    M: -27.9 S: -28.1     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.6 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.799979 TARGET:-23 LUFS    M: -27.2 S: -27.9     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.8 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.899979 TARGET:-23 LUFS    M: -26.4 S: -27.8     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -19.3 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 259.999979 TARGET:-23 LUFS    M: -26.4 S: -28.1     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -20.1 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.099979 TARGET:-23 LUFS    M: -28.0 S: -28.1     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -22.8 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.199979 TARGET:-23 LUFS    M: -27.7 S: -27.9     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.0 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.299979 TARGET:-23 LUFS    M: -27.2 S: -27.7     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -15.5 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.399979 TARGET:-23 LUFS    M: -27.8 S: -27.8     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -25.7 -26.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.499979 TARGET:-23 LUFS    M: -27.9 S: -27.9     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -18.1 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.599979 TARGET:-23 LUFS    M: -29.5 S: -28.0     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -24.2 -25.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.699979 TARGET:-23 LUFS    M: -32.7 S: -28.1     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -24.8 -23.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.799979 TARGET:-23 LUFS    M: -28.5 S: -27.8     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.2 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.899979 TARGET:-23 LUFS    M: -28.4 S: -27.8     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -22.8 -22.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 260.999979 TARGET:-23 LUFS    M: -28.6 S: -27.8     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -26.5 -25.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.099979 TARGET:-23 LUFS    M: -27.8 S: -28.0     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -20.9 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.199979 TARGET:-23 LUFS    M: -29.1 S: -27.9     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -19.5 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.299979 TARGET:-23 LUFS    M: -27.1 S: -27.7     I: -24.4 LUFS       LRA:   5.8 LU  FTPK: -16.9 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.399979 TARGET:-23 LUFS    M: -26.3 S: -27.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -16.8 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.499979 TARGET:-23 LUFS    M: -26.7 S: -27.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -22.7 -23.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.599979 TARGET:-23 LUFS    M: -26.8 S: -27.8     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -20.0 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.699979 TARGET:-23 LUFS    M: -27.4 S: -27.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -18.9 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.799979 TARGET:-23 LUFS    M: -27.5 S: -27.6     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -20.2 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.899979 TARGET:-23 LUFS    M: -25.9 S: -27.4     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -16.9 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 261.999979 TARGET:-23 LUFS    M: -26.1 S: -27.4     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -20.5 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.099979 TARGET:-23 LUFS    M: -26.2 S: -27.5     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -19.5 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.199979 TARGET:-23 LUFS    M: -26.9 S: -27.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -25.2 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.299979 TARGET:-23 LUFS    M: -29.4 S: -27.7     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -24.9 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.399979 TARGET:-23 LUFS    M: -28.3 S: -27.6     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -16.3 -16.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.499979 TARGET:-23 LUFS    M: -28.4 S: -27.5     I: -24.4 LUFS       LRA:   5.7 LU  FTPK: -16.3 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.599979 TARGET:-23 LUFS    M: -27.7 S: -27.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.9 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.699979 TARGET:-23 LUFS    M: -26.4 S: -27.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.1 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.799979 TARGET:-23 LUFS    M: -26.6 S: -27.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.8 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.899979 TARGET:-23 LUFS    M: -26.5 S: -27.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.0 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 262.999979 TARGET:-23 LUFS    M: -25.6 S: -27.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.6 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.099979 TARGET:-23 LUFS    M: -26.2 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.3 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.199979 TARGET:-23 LUFS    M: -26.1 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.5 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.299979 TARGET:-23 LUFS    M: -25.9 S: -27.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.8 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.399979 TARGET:-23 LUFS    M: -26.3 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.8 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.499979 TARGET:-23 LUFS    M: -25.3 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.5 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.599979 TARGET:-23 LUFS    M: -25.5 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.5 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.699979 TARGET:-23 LUFS    M: -25.8 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.5 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.799979 TARGET:-23 LUFS    M: -25.9 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.5 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.899979 TARGET:-23 LUFS    M: -26.8 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.1 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 263.999979 TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.9 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.099979 TARGET:-23 LUFS    M: -26.0 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.7 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.199979 TARGET:-23 LUFS    M: -26.4 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.7 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.299979 TARGET:-23 LUFS    M: -26.3 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.1 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.399979 TARGET:-23 LUFS    M: -27.0 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -24.1 -25.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.499979 TARGET:-23 LUFS    M: -29.4 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -25.6 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.599979 TARGET:-23 LUFS    M: -27.6 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.1 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.699979 TARGET:-23 LUFS    M: -28.2 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.6 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.799979 TARGET:-23 LUFS    M: -28.3 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -29.2 -28.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.899979 TARGET:-23 LUFS    M: -28.1 S: -27.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.4 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 264.999979 TARGET:-23 LUFS    M: -31.4 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.6 -24.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.099979 TARGET:-23 LUFS    M: -31.6 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.3 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.199979 TARGET:-23 LUFS    M: -28.4 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.7 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.299979 TARGET:-23 LUFS    M: -28.6 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -23.8 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.399979 TARGET:-23 LUFS    M: -28.4 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.0 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.499979 TARGET:-23 LUFS    M: -27.8 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.3 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.599979 TARGET:-23 LUFS    M: -29.1 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.7 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.699979 TARGET:-23 LUFS    M: -26.7 S: -27.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.5 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.799979 TARGET:-23 LUFS    M: -26.7 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.3 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.899979 TARGET:-23 LUFS    M: -27.2 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -24.6 -25.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 265.999979 TARGET:-23 LUFS    M: -26.8 S: -27.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.8 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.099979 TARGET:-23 LUFS    M: -28.3 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.5 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.199979 TARGET:-23 LUFS    M: -27.2 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.299979 TARGET:-23 LUFS    M: -26.2 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.4 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.399979 TARGET:-23 LUFS    M: -26.4 S: -27.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.0 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.499979 TARGET:-23 LUFS    M: -26.4 S: -27.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.8 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.599979 TARGET:-23 LUFS    M: -27.6 S: -27.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -24.3 -26.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.699979 TARGET:-23 LUFS    M: -29.5 S: -27.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -27.5 -24.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.799979 TARGET:-23 LUFS    M: -27.9 S: -27.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.0 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.899979 TARGET:-23 LUFS    M: -28.2 S: -27.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.1 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 266.999979 TARGET:-23 LUFS    M: -27.3 S: -27.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.5 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.099979 TARGET:-23 LUFS    M: -25.8 S: -27.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.7 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.199979 TARGET:-23 LUFS    M: -26.7 S: -27.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.6 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.299979 TARGET:-23 LUFS    M: -25.7 S: -27.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.0 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.399979 TARGET:-23 LUFS    M: -25.7 S: -27.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.4 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.499979 TARGET:-23 LUFS    M: -26.1 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.0 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.599979 TARGET:-23 LUFS    M: -25.7 S: -27.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.8 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.699979 TARGET:-23 LUFS    M: -26.1 S: -27.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.4 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.799979 TARGET:-23 LUFS    M: -26.0 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.9 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.899979 TARGET:-23 LUFS    M: -25.1 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.3 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 267.999979 TARGET:-23 LUFS    M: -25.1 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.6 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.099979 TARGET:-23 LUFS    M: -24.7 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.0 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.199979 TARGET:-23 LUFS    M: -24.1 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.8 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.299979 TARGET:-23 LUFS    M: -24.4 S: -26.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.4 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.399979 TARGET:-23 LUFS    M: -24.0 S: -26.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -15.4 -15.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.499979 TARGET:-23 LUFS    M: -23.9 S: -25.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.0 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.599979 TARGET:-23 LUFS    M: -24.1 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.6 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.699979 TARGET:-23 LUFS    M: -24.0 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.5 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.799979 TARGET:-23 LUFS    M: -24.4 S: -25.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.8 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.899979 TARGET:-23 LUFS    M: -24.7 S: -25.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.5 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 268.999979 TARGET:-23 LUFS    M: -24.8 S: -25.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.4 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.099979 TARGET:-23 LUFS    M: -25.2 S: -25.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.2 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.199979 TARGET:-23 LUFS    M: -25.7 S: -25.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.8 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.299979 TARGET:-23 LUFS    M: -26.2 S: -25.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.0 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.399979 TARGET:-23 LUFS    M: -26.9 S: -25.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.4 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.499979 TARGET:-23 LUFS    M: -27.7 S: -25.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.8 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.599979 TARGET:-23 LUFS    M: -28.2 S: -25.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.9 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.699979 TARGET:-23 LUFS    M: -28.7 S: -25.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.4 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.799979 TARGET:-23 LUFS    M: -29.5 S: -25.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -24.6 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.899979 TARGET:-23 LUFS    M: -29.6 S: -25.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.8 -22.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 269.999979 TARGET:-23 LUFS    M: -29.0 S: -25.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.3 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.099979 TARGET:-23 LUFS    M: -27.5 S: -25.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.3 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.199979 TARGET:-23 LUFS    M: -26.7 S: -25.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.2 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.299979 TARGET:-23 LUFS    M: -26.3 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.3 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.399979 TARGET:-23 LUFS    M: -26.2 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.2 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.499979 TARGET:-23 LUFS    M: -26.8 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.9 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.599979 TARGET:-23 LUFS    M: -26.8 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.3 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.699979 TARGET:-23 LUFS    M: -26.4 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.7 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.799979 TARGET:-23 LUFS    M: -26.6 S: -25.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.0 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.899979 TARGET:-23 LUFS    M: -26.1 S: -25.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.8 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 270.999979 TARGET:-23 LUFS    M: -25.9 S: -25.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.2 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.099979 TARGET:-23 LUFS    M: -25.7 S: -26.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.5 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.199979 TARGET:-23 LUFS    M: -25.3 S: -26.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.2 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.299979 TARGET:-23 LUFS    M: -25.8 S: -26.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.6 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.399979 TARGET:-23 LUFS    M: -26.3 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.4 -20.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.499979 TARGET:-23 LUFS    M: -26.9 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.8 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.599979 TARGET:-23 LUFS    M: -27.1 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.3 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.699979 TARGET:-23 LUFS    M: -27.2 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.0 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.799979 TARGET:-23 LUFS    M: -27.1 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.6 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.899979 TARGET:-23 LUFS    M: -27.0 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.0 -20.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 271.999979 TARGET:-23 LUFS    M: -27.2 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.3 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.099979 TARGET:-23 LUFS    M: -27.1 S: -27.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.9 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.199979 TARGET:-23 LUFS    M: -26.8 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.4 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.299979 TARGET:-23 LUFS    M: -26.0 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.5 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.399979 TARGET:-23 LUFS    M: -25.6 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.6 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.499979 TARGET:-23 LUFS    M: -25.5 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.4 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.599979 TARGET:-23 LUFS    M: -25.8 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.8 -19.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.699979 TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.4 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.799979 TARGET:-23 LUFS    M: -27.0 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.8 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.899979 TARGET:-23 LUFS    M: -26.6 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.2 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 272.999979 TARGET:-23 LUFS    M: -26.0 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.2 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.099979 TARGET:-23 LUFS    M: -25.2 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.6 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.199979 TARGET:-23 LUFS    M: -25.0 S: -26.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.1 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.299979 TARGET:-23 LUFS    M: -24.9 S: -26.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.9 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.399979 TARGET:-23 LUFS    M: -24.8 S: -26.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.1 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.499979 TARGET:-23 LUFS    M: -24.8 S: -26.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.6 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.599979 TARGET:-23 LUFS    M: -25.1 S: -26.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.2 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.699979 TARGET:-23 LUFS    M: -25.7 S: -26.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.4 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.799979 TARGET:-23 LUFS    M: -26.5 S: -26.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.1 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.899979 TARGET:-23 LUFS    M: -27.5 S: -26.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -22.0 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 273.999979 TARGET:-23 LUFS    M: -28.1 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.3 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.099979 TARGET:-23 LUFS    M: -28.5 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.9 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.199979 TARGET:-23 LUFS    M: -28.0 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.9 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.299979 TARGET:-23 LUFS    M: -27.6 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.2 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.399979 TARGET:-23 LUFS    M: -27.2 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.1 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.499979 TARGET:-23 LUFS    M: -27.0 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.6 -19.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.599979 TARGET:-23 LUFS    M: -27.8 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -23.7 -23.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.699979 TARGET:-23 LUFS    M: -27.9 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.2 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.799979 TARGET:-23 LUFS    M: -27.9 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.2 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.899979 TARGET:-23 LUFS    M: -27.9 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.8 -21.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 274.999979 TARGET:-23 LUFS    M: -27.1 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.5 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.099979 TARGET:-23 LUFS    M: -27.0 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.8 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.199979 TARGET:-23 LUFS    M: -27.0 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.6 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.299979 TARGET:-23 LUFS    M: -26.6 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.9 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.399979 TARGET:-23 LUFS    M: -27.2 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.9 -22.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.499979 TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.6 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.599979 TARGET:-23 LUFS    M: -26.6 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.9 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.699979 TARGET:-23 LUFS    M: -26.9 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.7 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.799979 TARGET:-23 LUFS    M: -26.3 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.3 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.899979 TARGET:-23 LUFS    M: -26.1 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.1 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 275.999979 TARGET:-23 LUFS    M: -26.0 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.0 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.099979 TARGET:-23 LUFS    M: -25.9 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.8 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.199979 TARGET:-23 LUFS    M: -26.1 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.0 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.299979 TARGET:-23 LUFS    M: -26.6 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.4 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.399979 TARGET:-23 LUFS    M: -26.7 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.1 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.499979 TARGET:-23 LUFS    M: -27.1 S: -27.1     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.0 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.599979 TARGET:-23 LUFS    M: -26.7 S: -27.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.4 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.699979 TARGET:-23 LUFS    M: -26.4 S: -27.0     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.0 -19.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.799979 TARGET:-23 LUFS    M: -26.6 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.4 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.899979 TARGET:-23 LUFS    M: -26.1 S: -26.9     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.8 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 276.999979 TARGET:-23 LUFS    M: -26.6 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.2 -20.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.099979 TARGET:-23 LUFS    M: -27.0 S: -26.8     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.2 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.199979 TARGET:-23 LUFS    M: -26.1 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -16.9 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.299979 TARGET:-23 LUFS    M: -26.1 S: -26.7     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.2 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.399979 TARGET:-23 LUFS    M: -25.7 S: -26.6     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.0 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.499979 TARGET:-23 LUFS    M: -25.2 S: -26.5     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.4 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.599979 TARGET:-23 LUFS    M: -25.5 S: -26.4     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -18.8 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.699979 TARGET:-23 LUFS    M: -24.9 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.2 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.799979 TARGET:-23 LUFS    M: -25.2 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -19.3 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.899979 TARGET:-23 LUFS    M: -25.6 S: -26.2     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.2 -22.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 277.999979 TARGET:-23 LUFS    M: -26.2 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -20.5 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.099979 TARGET:-23 LUFS    M: -27.5 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -21.1 -21.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.199979 TARGET:-23 LUFS    M: -27.3 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.3 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.299979 TARGET:-23 LUFS    M: -27.0 S: -26.3     I: -24.5 LUFS       LRA:   5.7 LU  FTPK: -17.6 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.399979 TARGET:-23 LUFS    M: -27.3 S: -26.3     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -21.4 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.499979 TARGET:-23 LUFS    M: -27.0 S: -26.3     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -19.6 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.599979 TARGET:-23 LUFS    M: -27.0 S: -26.3     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -19.8 -21.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.699979 TARGET:-23 LUFS    M: -27.5 S: -26.4     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -22.1 -21.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.799979 TARGET:-23 LUFS    M: -25.9 S: -26.2     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -16.4 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.899979 TARGET:-23 LUFS    M: -26.2 S: -26.3     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -19.0 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 278.999979 TARGET:-23 LUFS    M: -27.0 S: -26.4     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -23.7 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.099979 TARGET:-23 LUFS    M: -26.2 S: -26.4     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -19.7 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.199979 TARGET:-23 LUFS    M: -27.3 S: -26.4     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -20.7 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.299979 TARGET:-23 LUFS    M: -26.4 S: -26.3     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -17.2 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.399979 TARGET:-23 LUFS    M: -25.5 S: -26.3     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -17.4 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.499979 TARGET:-23 LUFS    M: -25.9 S: -26.2     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -19.9 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.599979 TARGET:-23 LUFS    M: -25.5 S: -26.2     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -18.7 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.699979 TARGET:-23 LUFS    M: -25.7 S: -26.2     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -18.9 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.799979 TARGET:-23 LUFS    M: -26.1 S: -26.2     I: -24.5 LUFS       LRA:   5.6 LU  FTPK: -21.9 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.899979 TARGET:-23 LUFS    M: -25.3 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.8 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 279.999979 TARGET:-23 LUFS    M: -25.9 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.7 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.099979 TARGET:-23 LUFS    M: -26.5 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.8 -21.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.199979 TARGET:-23 LUFS    M: -25.8 S: -26.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.3 -19.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.299979 TARGET:-23 LUFS    M: -26.1 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.4 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.399979 TARGET:-23 LUFS    M: -25.1 S: -26.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.3 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.499979 TARGET:-23 LUFS    M: -24.7 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.2 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.599979 TARGET:-23 LUFS    M: -25.1 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.9 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.699979 TARGET:-23 LUFS    M: -25.5 S: -26.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.6 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.799979 TARGET:-23 LUFS    M: -26.1 S: -26.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.5 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.899979 TARGET:-23 LUFS    M: -26.5 S: -26.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.9 -20.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 280.999979 TARGET:-23 LUFS    M: -25.9 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.6 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.099979 TARGET:-23 LUFS    M: -26.4 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.1 -21.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.199979 TARGET:-23 LUFS    M: -26.7 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.7 -18.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.299979 TARGET:-23 LUFS    M: -26.1 S: -26.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.4 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.399979 TARGET:-23 LUFS    M: -26.6 S: -26.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.3 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.499979 TARGET:-23 LUFS    M: -25.6 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.7 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.599979 TARGET:-23 LUFS    M: -25.3 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.2 -17.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.699979 TARGET:-23 LUFS    M: -25.5 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.1 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.799979 TARGET:-23 LUFS    M: -25.4 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.4 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.899979 TARGET:-23 LUFS    M: -25.6 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.3 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 281.999979 TARGET:-23 LUFS    M: -25.5 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.2 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.099979 TARGET:-23 LUFS    M: -25.0 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.3 -17.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.199979 TARGET:-23 LUFS    M: -25.5 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.8 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.299979 TARGET:-23 LUFS    M: -25.9 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.3 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.399979 TARGET:-23 LUFS    M: -26.1 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.8 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.499979 TARGET:-23 LUFS    M: -26.8 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.3 -20.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.599979 TARGET:-23 LUFS    M: -25.9 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.8 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.699979 TARGET:-23 LUFS    M: -25.9 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.3 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.799979 TARGET:-23 LUFS    M: -26.4 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.4 -23.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.899979 TARGET:-23 LUFS    M: -26.1 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.1 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 282.999979 TARGET:-23 LUFS    M: -26.5 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.1 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.099979 TARGET:-23 LUFS    M: -26.1 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.3 -18.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.199979 TARGET:-23 LUFS    M: -25.2 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.4 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.299979 TARGET:-23 LUFS    M: -25.9 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.0 -19.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.399979 TARGET:-23 LUFS    M: -26.1 S: -26.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.5 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.499979 TARGET:-23 LUFS    M: -25.9 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.2 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.599979 TARGET:-23 LUFS    M: -26.0 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.8 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.699979 TARGET:-23 LUFS    M: -24.9 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.1 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.799979 TARGET:-23 LUFS    M: -24.8 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.3 -18.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.899979 TARGET:-23 LUFS    M: -25.4 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.7 -19.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 283.999979 TARGET:-23 LUFS    M: -25.4 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.0 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.099979 TARGET:-23 LUFS    M: -26.3 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.9 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.199979 TARGET:-23 LUFS    M: -26.1 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.6 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.299979 TARGET:-23 LUFS    M: -25.5 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.3 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.399979 TARGET:-23 LUFS    M: -26.0 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.6 -19.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.499979 TARGET:-23 LUFS    M: -25.7 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.9 -16.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.599979 TARGET:-23 LUFS    M: -25.4 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.4 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.699979 TARGET:-23 LUFS    M: -25.3 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.0 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.799979 TARGET:-23 LUFS    M: -24.5 S: -25.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.1 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.899979 TARGET:-23 LUFS    M: -24.8 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.5 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 284.999979 TARGET:-23 LUFS    M: -25.4 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.5 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.099979 TARGET:-23 LUFS    M: -25.3 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.3 -16.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.199979 TARGET:-23 LUFS    M: -26.1 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.4 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.299979 TARGET:-23 LUFS    M: -25.8 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.1 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.399979 TARGET:-23 LUFS    M: -25.6 S: -25.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.1 -19.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.499979 TARGET:-23 LUFS    M: -26.6 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.8 -22.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.599979 TARGET:-23 LUFS    M: -27.1 S: -25.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.7 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.699979 TARGET:-23 LUFS    M: -27.8 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.3 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.799979 TARGET:-23 LUFS    M: -27.1 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.899979 TARGET:-23 LUFS    M: -25.4 S: -25.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.6 -16.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 285.999979 TARGET:-23 LUFS    M: -25.0 S: -25.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.8 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.099979 TARGET:-23 LUFS    M: -24.6 S: -25.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.8 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.199979 TARGET:-23 LUFS    M: -22.0 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK:  -6.6  -6.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.299979 TARGET:-23 LUFS    M: -22.5 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.2 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.399979 TARGET:-23 LUFS    M: -22.2 S: -24.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.2 -15.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.499979 TARGET:-23 LUFS    M: -22.1 S: -24.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.8 -16.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.599979 TARGET:-23 LUFS    M: -25.3 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.5 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.699979 TARGET:-23 LUFS    M: -25.9 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.9 -22.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.799979 TARGET:-23 LUFS    M: -27.1 S: -25.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.2 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.899979 TARGET:-23 LUFS    M: -27.3 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.2 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 286.999979 TARGET:-23 LUFS    M: -26.2 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.2 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.099979 TARGET:-23 LUFS    M: -25.9 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.2 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.199979 TARGET:-23 LUFS    M: -25.8 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.8 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.299979 TARGET:-23 LUFS    M: -25.5 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.6 -17.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.399979 TARGET:-23 LUFS    M: -25.7 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.5 -16.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.499979 TARGET:-23 LUFS    M: -24.6 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.4 -16.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.599979 TARGET:-23 LUFS    M: -24.4 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.6 -18.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.699979 TARGET:-23 LUFS    M: -25.1 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.2 -20.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.799979 TARGET:-23 LUFS    M: -25.2 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.3 -17.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.899979 TARGET:-23 LUFS    M: -25.7 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.2 -18.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 287.999979 TARGET:-23 LUFS    M: -25.6 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.2 -18.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.099979 TARGET:-23 LUFS    M: -24.7 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.7 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.199979 TARGET:-23 LUFS    M: -25.0 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.3 -18.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.299979 TARGET:-23 LUFS    M: -25.4 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.0 -18.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.399979 TARGET:-23 LUFS    M: -25.9 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.8 -21.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.499979 TARGET:-23 LUFS    M: -27.2 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.9 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.599979 TARGET:-23 LUFS    M: -26.2 S: -24.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.1 -16.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.699979 TARGET:-23 LUFS    M: -26.1 S: -24.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.9 -16.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.799979 TARGET:-23 LUFS    M: -25.7 S: -24.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.4 -19.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.899979 TARGET:-23 LUFS    M: -24.9 S: -25.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.0 -17.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 288.999979 TARGET:-23 LUFS    M: -24.7 S: -24.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.099979 TARGET:-23 LUFS    M: -24.1 S: -24.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.8 -17.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.199979 TARGET:-23 LUFS    M: -23.8 S: -25.3     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.0 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.299979 TARGET:-23 LUFS    M: -24.3 S: -25.4     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.3 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.399979 TARGET:-23 LUFS    M: -25.1 S: -25.5     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.5 -18.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.499979 TARGET:-23 LUFS    M: -25.3 S: -25.4     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.9 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.599979 TARGET:-23 LUFS    M: -25.6 S: -25.4     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.5 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.699979 TARGET:-23 LUFS    M: -24.5 S: -25.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.0 -16.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.799979 TARGET:-23 LUFS    M: -24.5 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.5 -18.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.899979 TARGET:-23 LUFS    M: -25.2 S: -25.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.5 -19.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 289.999979 TARGET:-23 LUFS    M: -25.1 S: -25.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -18.8 -17.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.099979 TARGET:-23 LUFS    M: -25.9 S: -25.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.7 -19.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.199979 TARGET:-23 LUFS    M: -25.6 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.6 -17.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.299979 TARGET:-23 LUFS    M: -25.3 S: -25.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -16.8 -17.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.399979 TARGET:-23 LUFS    M: -25.8 S: -25.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.4 -20.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.499979 TARGET:-23 LUFS    M: -26.2 S: -25.4     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.3 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.599979 TARGET:-23 LUFS    M: -27.6 S: -25.5     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.2 -21.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.699979 TARGET:-23 LUFS    M: -28.7 S: -25.5     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -23.1 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.799979 TARGET:-23 LUFS    M: -27.5 S: -25.5     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -17.1 -17.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.899979 TARGET:-23 LUFS    M: -27.5 S: -25.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.7 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 290.999979 TARGET:-23 LUFS    M: -27.5 S: -25.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -24.7 -24.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.099979 TARGET:-23 LUFS    M: -28.1 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -23.5 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.199979 TARGET:-23 LUFS    M: -30.0 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.9 -20.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.299979 TARGET:-23 LUFS    M: -29.4 S: -25.9     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -19.4 -19.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.399979 TARGET:-23 LUFS    M: -28.9 S: -26.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.3 -20.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.499979 TARGET:-23 LUFS    M: -28.8 S: -26.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.9 -25.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.599979 TARGET:-23 LUFS    M: -29.0 S: -26.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.2 -21.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.699979 TARGET:-23 LUFS    M: -29.4 S: -26.3     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -21.7 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.799979 TARGET:-23 LUFS    M: -29.1 S: -26.3     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.1 -21.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.899979 TARGET:-23 LUFS    M: -28.2 S: -26.4     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -20.0 -20.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 291.999979 TARGET:-23 LUFS    M: -28.5 S: -26.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.7 -23.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.099979 TARGET:-23 LUFS    M: -29.0 S: -27.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.4 -22.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.199979 TARGET:-23 LUFS    M: -29.0 S: -27.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.4 -22.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.299979 TARGET:-23 LUFS    M: -29.7 S: -27.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -23.4 -23.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.399979 TARGET:-23 LUFS    M: -29.4 S: -27.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -22.1 -22.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.499979 TARGET:-23 LUFS    M: -29.7 S: -27.5     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -23.1 -22.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.599979 TARGET:-23 LUFS    M: -30.8 S: -27.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -27.2 -26.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.699979 TARGET:-23 LUFS    M: -31.7 S: -28.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -25.4 -25.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.799979 TARGET:-23 LUFS    M: -33.1 S: -28.3     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -27.1 -27.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.899979 TARGET:-23 LUFS    M: -34.1 S: -28.5     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -27.4 -28.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 292.999979 TARGET:-23 LUFS    M: -33.1 S: -28.7     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -23.8 -23.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.099979 TARGET:-23 LUFS    M: -33.2 S: -29.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -26.8 -27.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.199979 TARGET:-23 LUFS    M: -33.3 S: -29.3     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -25.6 -27.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.299979 TARGET:-23 LUFS    M: -32.8 S: -29.6     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -26.0 -26.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.399979 TARGET:-23 LUFS    M: -33.6 S: -29.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -26.7 -26.8 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.499979 TARGET:-23 LUFS    M: -33.5 S: -30.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -27.3 -27.4 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.599979 TARGET:-23 LUFS    M: -33.9 S: -30.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -27.5 -28.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.699979 TARGET:-23 LUFS    M: -35.0 S: -30.2     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -33.4 -33.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.799979 TARGET:-23 LUFS    M: -35.9 S: -30.8     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -28.6 -28.9 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.899979 TARGET:-23 LUFS    M: -37.0 S: -31.0     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -28.7 -29.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 293.999979 TARGET:-23 LUFS    M: -37.3 S: -31.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -30.4 -32.3 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.099979 TARGET:-23 LUFS    M: -36.9 S: -31.1     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -30.2 -30.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.199979 TARGET:-23 LUFS    M: -37.9 S: -31.4     I: -24.6 LUFS       LRA:   5.6 LU  FTPK: -35.1 -34.0 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.299979 TARGET:-23 LUFS    M: -39.3 S: -31.8     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -34.6 -35.1 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.399979 TARGET:-23 LUFS    M: -40.5 S: -32.0     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -35.6 -35.6 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.499979 TARGET:-23 LUFS    M: -42.3 S: -32.2     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -35.9 -36.7 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.599979 TARGET:-23 LUFS    M: -43.3 S: -32.5     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -37.9 -38.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.699979 TARGET:-23 LUFS    M: -44.6 S: -32.9     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -39.7 -40.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.799979 TARGET:-23 LUFS    M: -46.4 S: -33.3     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -46.5 -46.5 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.899979 TARGET:-23 LUFS    M: -49.4 S: -33.9     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -47.7 -48.2 dBFS  TPK:  -6.0  -6.2 dBFS
[Parsed_ebur128_1 @ 00000220bf3b2780] t: 294.999979 TARGET:-23 LUFS    M: -54.1 S: -34.2     I: -24.6 LUFS       LRA:   5.7 LU  FTPK: -62.4 -62.0 dBFS  TPK:  -6.0  -6.2 dBFS
    I:         -24.6 LUFS
    LRA:         5.7 LU
    Peak:       -6.0 dBFS
decode exit 0
40
0
c1e96a2 docs: add privacy-sanitized AI conversation exports
ba2e47f2

real	0m21.981s
user	0m0.422s
sys	0m0.810s

```
