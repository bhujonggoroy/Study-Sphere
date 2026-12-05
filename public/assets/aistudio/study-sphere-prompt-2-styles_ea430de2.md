# Study Sphere: recreate EXACTLY, part 2 of 5

You are a senior front-end engineer recreating a finished project called **Study Sphere** (React 18 + TypeScript strict + Vite 6 + react-router-dom 6 HashRouter + lucide-react + plain CSS + vitest). The work is split into 5 small parts. This message is **only part 2: The global stylesheet**.

## Rules
1. Create ONLY the files listed below, at the exact paths, with the exact contents shown. Do not rename, reformat, "improve", add or omit anything.
2. Do not create any other file and do not touch files from other parts. If a file from an earlier part already exists, leave it unchanged.
3. No new dependencies, no new features, no placeholder content, no redesign.
4. Nothing to run. Only confirm the file exists and is complete (it ends with the `prefers-reduced-motion` rule).
5. When done, reply with a short list of the files you created and any problem you hit. Then STOP and wait for part 3. Do not continue on your own.

## FILES

### `src/styles.css`
```css
:root {
  --paper: #f4f6f8;
  --surface: #ffffff;
  --ink: #14213d;
  --muted: #5b6678;
  --line: #d6dce5;
  --accent: #2447d6;
  --accent-soft: #e4eafc;
  --mark: #ffd23f;
  --danger: #b3261e;
  --ok: #1d7a4c;
  --serif: 'Fraunces', Georgia, 'Times New Roman', serif;
  --sans: 'IBM Plex Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --radius: 6px;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-width: 320px; background: var(--paper); color: var(--ink); font: 400 16px/1.65 var(--sans); -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button, input, textarea { font: inherit; color: inherit; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
h1, h2, h3 { font-family: var(--serif); line-height: 1.15; letter-spacing: -0.01em; margin: 0; }
.muted, small { color: var(--muted); }
small { font-size: 13px; }
.skip { position: absolute; left: -999px; top: 8px; background: var(--ink); color: #fff; padding: 8px 12px; z-index: 50; }
.skip:focus { left: 8px; }

/* Shell and navigation */
.shell { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
.topbar { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; gap: 20px; padding: 0 max(4vw, 20px); height: 64px; background: var(--surface); border-bottom: 1px solid var(--line); }
.brand { display: flex; align-items: center; gap: 10px; font: 700 20px var(--serif); white-space: nowrap; }
.brand-mark { width: 32px; height: 32px; display: grid; place-items: center; background: var(--ink); color: var(--mark); border-radius: 8px; font: 700 18px var(--serif); }
.desktop-nav { display: flex; gap: 2px; margin-left: 8px; }
.nav-link { padding: 8px 11px; border-radius: var(--radius); font-size: 14px; font-weight: 500; color: var(--muted); }
.nav-link:hover { color: var(--ink); background: var(--paper); }
.nav-link.active { color: var(--ink); box-shadow: inset 0 -3px 0 var(--mark); border-radius: 0; }
.menu-btn { display: none; margin-left: auto; background: none; border: 0; padding: 8px; cursor: pointer; }
.mobile-nav { display: none; background: var(--surface); border-bottom: 1px solid var(--line); padding: 6px max(4vw, 20px) 12px; flex-direction: column; }
.mobile-nav .nav-link { padding: 12px 4px; font-size: 16px; border-bottom: 1px solid var(--paper); }
.footer { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 24px max(4vw, 20px); border-top: 1px solid var(--line); color: var(--muted); font-size: 13px; margin-top: 64px; }

/* Search */
.search { position: relative; margin-left: auto; }
.search-field { display: flex; align-items: center; gap: 8px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--paper); padding: 0 10px; height: 38px; color: var(--muted); }
.search-field:focus-within { border-color: var(--accent); background: #fff; }
.search-field input[type='search'] { border: 0; outline: 0; box-shadow: none; background: transparent; width: 190px; padding: 0; font-size: 14px; }
.search-field input[type='search']:focus { box-shadow: none; }
.search-results { position: absolute; right: 0; top: 44px; width: 340px; max-width: 92vw; list-style: none; margin: 0; padding: 6px; background: #fff; border: 1px solid var(--line); border-radius: var(--radius); box-shadow: 0 12px 30px rgb(20 33 61 / .14); }
.search-results button { width: 100%; text-align: left; background: none; border: 0; padding: 9px 10px; border-radius: 4px; cursor: pointer; display: flex; flex-direction: column; }
.search-results button.on { background: var(--accent-soft); }
.search-empty { padding: 10px; color: var(--muted); font-size: 14px; }

/* Pages */
.page { width: min(1080px, 92%); margin: 0 auto; padding: 44px 0 0; }
.page.narrow { width: min(760px, 92%); }
.page-heading { margin-bottom: 28px; }
.page-heading h1 { font-size: clamp(30px, 4vw, 42px); }
.page-heading p { margin: 10px 0 0; color: var(--muted); max-width: 60ch; }
.lead { font-size: 18px; color: var(--muted); max-width: 58ch; }
.note { margin-top: 32px; padding-left: 14px; border-left: 3px solid var(--mark); color: var(--muted); font-size: 14px; max-width: 70ch; }
.alert { color: var(--danger); font-size: 14px; margin: 8px 0; }
.crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-bottom: 18px; font-size: 14px; color: var(--muted); }
.crumbs > span { display: inline-flex; align-items: center; gap: 4px; }
.crumbs a:hover { color: var(--accent); text-decoration: underline; }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; border: 1px solid var(--line); background: var(--surface); border-radius: var(--radius); font-size: 14px; font-weight: 600; cursor: pointer; }
.btn:hover { border-color: var(--ink); }
.btn.primary { background: var(--ink); border-color: var(--ink); color: #fff; }
.btn.primary:hover { background: var(--accent); border-color: var(--accent); }
.actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px; }
.row { display: flex; gap: 10px; flex-wrap: wrap; }
input:not([type='range']), textarea { width: 100%; padding: 10px 12px; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; }
input:not([type='range']):focus, textarea:focus { border-color: var(--accent); outline: 0; box-shadow: 0 0 0 3px var(--accent-soft); }
textarea { min-height: 180px; resize: vertical; }
.empty { border: 1px dashed var(--line); border-radius: var(--radius); padding: 28px; background: var(--surface); }
.empty p { margin: 6px 0 0; color: var(--muted); }
.empty a { color: var(--accent); text-decoration: underline; }

/* Home */
.hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 48px; align-items: center; padding-bottom: 24px; }
.hero h1 { font-size: clamp(34px, 5vw, 54px); }
.demo { margin: 0; padding: 18px; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; background-image: linear-gradient(var(--paper) 1px, transparent 1px), linear-gradient(90deg, var(--paper) 1px, transparent 1px); background-size: 24px 24px; }
.demo svg { width: 100%; height: auto; display: block; background: rgb(255 255 255 / .85); border-radius: 6px; }
.demo .ax { stroke: var(--muted); stroke-width: 1.2; }
.demo .tick { font-size: 11px; fill: var(--muted); }
.demo .curve { fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linejoin: round; }
.demo .band { fill: var(--mark); opacity: .55; }
.demo .guide { stroke: var(--ink); stroke-dasharray: 4 4; stroke-width: 1.2; }
.demo .anno { font-size: 13px; font-weight: 600; fill: var(--ink); }
.demo figcaption { padding-top: 14px; font-size: 14px; }
.demo figcaption label { display: block; margin-bottom: 4px; }
.demo input[type='range'] { width: 100%; accent-color: var(--accent); }
.demo p { margin: 8px 0 0; color: var(--muted); }
.block { margin-top: 56px; }
.block h2 { font-size: 24px; margin-bottom: 16px; }
.paths { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
.paths a { display: flex; flex-direction: column; gap: 4px; padding: 18px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.paths a:hover { border-color: var(--ink); }
.paths span { color: var(--muted); font-size: 14px; }

/* Library, course, topic */
.level { margin-bottom: 36px; }
.level > h2 { font-size: 26px; padding-bottom: 8px; border-bottom: 2px solid var(--ink); margin-bottom: 16px; }
.semesters { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
.semester h3 { font: 600 14px var(--sans); color: var(--muted); margin-bottom: 8px; }
.semester ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.semester a { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; align-items: baseline; padding: 14px 16px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.semester a:hover { border-color: var(--ink); }
.semester .code { font: 600 13px/1 var(--sans); background: var(--accent-soft); color: var(--accent); padding: 4px 7px; border-radius: 4px; }
.semester small { grid-column: 2; }
.topic-list { list-style: none; margin: 0; padding: 0; counter-reset: t; border-top: 1px solid var(--line); }
.topic-list li { counter-increment: t; border-bottom: 1px solid var(--line); }
.topic-list a { display: grid; grid-template-columns: 1fr auto auto; gap: 16px; align-items: center; padding: 16px 8px; }
.topic-list a:hover { background: var(--surface); }
.t-main b { display: block; }
.t-tag { font-size: 13px; color: var(--muted); }
.status { font-size: 12px; font-weight: 600; padding: 3px 9px; border-radius: 99px; border: 1px solid var(--line); white-space: nowrap; color: var(--muted); background: var(--surface); }
.status.draft { border-color: var(--mark); background: #fff7d6; color: #6b5200; }
.status.ready { border-color: var(--ok); color: var(--ok); }
.topic-head h1 { font-size: clamp(32px, 5vw, 46px); margin: 6px 0 12px; }
.meta { color: var(--muted); font-size: 14px; margin: 0; }
.callout { margin: 32px 0; padding: 18px 20px; background: #fff7d6; border-left: 4px solid var(--mark); border-radius: 0 var(--radius) var(--radius) 0; }
.callout p { margin: 4px 0 0; color: #4a3d00; }
.pager { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 48px; }
.pager a { display: flex; flex-direction: column; padding: 14px 16px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.pager a:hover { border-color: var(--ink); }
.pager .next { text-align: right; grid-column: 2; }

/* Roadmaps */
.roadmap { display: grid; grid-template-columns: 280px 1fr; gap: 32px; }
.roadmap-menu { display: flex; flex-direction: column; gap: 6px; }
.roadmap-menu button { text-align: left; padding: 12px 14px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); cursor: pointer; display: flex; flex-direction: column; }
.roadmap-menu button.on { border-color: var(--ink); box-shadow: inset 4px 0 0 var(--mark); }
.roadmap-body { padding: 24px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.roadmap-body ol { margin: 20px 0 0; padding-left: 22px; display: grid; gap: 10px; }

/* Notes and PDFs */
.notes { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; align-items: start; }
.notes h2, .pdf-add h2 { font-size: 20px; margin-bottom: 12px; }
.editor { display: grid; gap: 10px; }
.note-card, .pdf-list li { display: flex; justify-content: space-between; gap: 12px; padding: 14px 16px; margin-bottom: 8px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.note-card p { margin: 4px 0 0; color: var(--muted); font-size: 14px; white-space: pre-wrap; overflow-wrap: anywhere; }
.tools { display: flex; gap: 4px; }
.tools button, .icon { background: none; border: 0; padding: 8px; border-radius: 4px; cursor: pointer; color: var(--muted); }
.tools button:hover, .icon:hover { background: var(--paper); color: var(--ink); }
.pdf-add { padding: 20px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); margin-bottom: 24px; }
.pdf-add .row input { flex: 1 1 200px; width: auto; }
.pdf-list { list-style: none; margin: 0; padding: 0; }
.pdf-list li { align-items: center; }
.pdf-list li > div { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.pdf-list b { overflow-wrap: anywhere; }

/* Prose (About) */
.prose h2 { font-size: 22px; margin: 28px 0 8px; }
.prose p, .prose li { max-width: 65ch; }
.prose a { color: var(--accent); text-decoration: underline; }

/* Responsive */
@media (max-width: 980px) {
  .desktop-nav { display: none; }
  .menu-btn { display: block; margin-left: 4px; }
  .mobile-nav { display: flex; }
  .hero, .roadmap, .notes { grid-template-columns: minmax(0, 1fr); }
  .hero { gap: 28px; }
}
@media (max-width: 560px) {
  .topbar { gap: 10px; }
  .search { min-width: 0; flex: 1; }
  .search-field input[type='search'] { width: 100%; min-width: 0; }
  .menu-btn { margin-left: 0; }
  .search-results { left: 0; right: auto; }
  .topic-list a { grid-template-columns: 1fr; gap: 6px; }
  .topic-list .t-tag { display: none; }
  .brand { font-size: 18px; }
  .pager { grid-template-columns: 1fr; }
  .pager .next { grid-column: auto; text-align: left; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
```
