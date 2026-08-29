/* 为每种 Jingge 视觉风格生成自包含 HTML deck
   用法: node build_decks.js
   输出: jingge-decks/<style-name>/index.html */
const fs = require("fs");
const path = require("path");
const content = require("./content");

const SKILL = path.resolve(__dirname, "..", "..", "_skills_study", "jingge-skill", "templates");
const OUT = __dirname;

// ── 读取所有主题 CSS ──
function readTheme(name) {
  return fs.readFileSync(path.join(SKILL, "themes", name), "utf8");
}

// ── 基础布局 CSS（合并 deck-kit + layouts + transitions，去 @import）──
const BASE_CSS = `
* { box-sizing: border-box; }
html, body { margin: 0; width: 100%; min-height: 100%; overflow: hidden; }
button { border: 0; font: inherit; }
.deck { position: relative; width: 100vw; height: 100vh; isolation: isolate; }
.slide {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 28px;
  padding: clamp(34px, 5vw, 74px);
  opacity: 0;
  transform: translate3d(24px, 0, 0) scale(0.985);
  pointer-events: none;
  transition: opacity 520ms ease, transform 520ms ease;
}
.slide.active {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.slide::before {
  content: "";
  position: absolute;
  inset: 18px;
  z-index: -1;
  border: 1px solid var(--line);
  border-radius: var(--radius, 24px);
  background: var(--glass);
}
h1, h2, h3, p, blockquote { margin: 0; letter-spacing: 0; }
h1 { font-size: clamp(64px, 9vw, 128px); line-height: 0.94; font-weight: 800; }
h2 { max-width: 1080px; font-size: clamp(36px, 5vw, 72px); line-height: 1.04; font-weight: 700; }
h3 { font-size: clamp(22px, 2vw, 34px); line-height: 1.15; font-weight: 600; }
.lead { max-width: 800px; color: var(--muted); font-size: clamp(20px, 2.1vw, 30px); line-height: 1.48; }
.slide-head { display: grid; gap: 18px; align-content: start; }
.hero-stack { display: grid; gap: 24px; place-content: center; height: 100%; }
.hero-title { font-weight: 900; }
.hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 28px; align-items: center; }
.feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.bento-card, .metric-card, .glass-panel { padding: 28px; position: relative; overflow: hidden; }
.bento-card small, .metric-card small { color: var(--blue); font-weight: 900; display: block; margin-bottom: 8px; }
.bento-card h3, .metric-card h3 { margin-bottom: 10px; }
.bento-card strong, .metric-card strong { display: block; font-size: clamp(34px, 4vw, 64px); line-height: 1; }
.bento-card p, .metric-card span, .glass-panel p { color: var(--muted); font-size: clamp(16px, 1.45vw, 22px); line-height: 1.45; }
.metric-card { display: grid; gap: 8px; }
.dashboard-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.dashboard-grid.two { grid-template-columns: repeat(2, 1fr); }
.compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.glass-panel ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
.glass-panel li { color: var(--muted); font-size: clamp(16px, 1.45vw, 22px); line-height: 1.45; padding-left: 24px; position: relative; }
.glass-panel li::before { content: ""; position: absolute; left: 0; top: 0.6em; width: 8px; height: 8px; border-radius: 50%; background: var(--blue); }
.glass-panel.primary { border-color: var(--blue); }
.roadmap { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.roadmap article { padding: 28px; position: relative; overflow: hidden; display: grid; gap: 10px; align-content: start; }
.roadmap small { color: var(--blue); font-weight: 900; font-size: clamp(18px, 1.6vw, 26px); }
.roadmap strong { display: block; font-size: clamp(22px, 2vw, 34px); }
.roadmap p { color: var(--muted); font-size: clamp(16px, 1.45vw, 22px); line-height: 1.45; }
.kicker {
  width: fit-content;
  padding: 8px 13px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.controls {
  position: fixed; right: 24px; bottom: 22px; z-index: 20;
  display: flex; align-items: center; gap: 8px; padding: 8px;
  border-radius: 999px; backdrop-filter: blur(18px);
}
.controls button { width: 42px; height: 42px; border-radius: 50%; cursor: pointer; }
.controls span { min-width: 64px; text-align: center; font-size: 13px; font-weight: 700; }
aside.notes { display: none; }
`;

// ── 主题定义（7 个共享层 + 1 个独立 cyber-neon）──
const THEMES = [
  {
    id: "apple-bento-glass",
    name: "苹果便当玻璃风",
    css: readTheme("apple-bento-glass.css") + `
    body { font-family: var(--font); color: var(--ink); }
    .kicker { border: 1px solid var(--line); color: rgba(255,255,255,0.82); background: var(--glass); }
    .controls { border: 1px solid var(--line); background: rgba(10,12,18,0.52); }
    .controls button { color: var(--ink); background: var(--glass); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: rgba(255,255,255,0.08); background: linear-gradient(140deg, rgba(255,255,255,0.055), transparent 42%), rgba(255,255,255,0.018); }
    .hero-title { background: linear-gradient(120deg, #fff, #8ee7ff 34%, #ffd19a 68%, #ff8bd0); -webkit-background-clip: text; background-clip: text; color: transparent; }
    `
  },
  {
    id: "executive-clean",
    name: "商务简约风",
    css: readTheme("executive-clean.css") + `
    body { font-family: var(--font); color: var(--ink); }
    .kicker { border: 1px solid rgba(30,94,255,0.18); color: #1e5eff; background: rgba(30,94,255,0.075); }
    .controls { border: 1px solid var(--line); background: rgba(255,255,255,0.8); }
    .controls button { color: var(--ink); background: rgba(255,255,255,0.6); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: var(--line); background: rgba(255,255,255,0.6); }
    .hero-title { color: var(--ink); }
    .glass-panel, .bento-card, .metric-card, .roadmap article { border: 1px solid var(--line); background: rgba(255,255,255,0.82); box-shadow: var(--shadow); }
    `
  },
  {
    id: "semantic-dark",
    name: "深色语义风",
    css: readTheme("semantic-dark.css") + `
    body { font-family: var(--font); color: var(--ink); }
    .kicker { border: 1px solid rgba(107,183,255,0.32); color: #dce8ff; background: rgba(107,183,255,0.1); }
    .controls { border: 1px solid var(--line); background: rgba(8,12,18,0.6); }
    .controls button { color: var(--ink); background: var(--glass); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: var(--line); background: var(--glass); }
    .hero-title { color: var(--ink); }
    .glass-panel, .bento-card, .metric-card, .roadmap article { border: 1px solid var(--line); background: var(--glass); box-shadow: var(--shadow); }
    `
  },
  {
    id: "xhs-editorial",
    name: "小红书编辑风",
    css: readTheme("xhs-editorial.css") + `
    body { font-family: var(--font); color: var(--ink); }
    .kicker { border: 1px solid rgba(255,79,135,0.22); color: #ff4f87; background: rgba(255,79,135,0.08); }
    .controls { border: 1px solid var(--line); background: rgba(255,255,255,0.8); }
    .controls button { color: var(--ink); background: rgba(255,255,255,0.6); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: var(--line); background: rgba(255,255,255,0.5); }
    .hero-title { color: var(--ink); }
    .glass-panel, .bento-card, .metric-card, .roadmap article { border: 1px solid var(--line); background: rgba(255,255,255,0.78); box-shadow: var(--shadow); }
    `
  },
  {
    id: "cyber-neon",
    name: "赛博霓虹风",
    css: readTheme("cyber-neon.css")
  },
  {
    id: "warm-paper",
    name: "暖纸文学风",
    css: readTheme("warm-paper.css") + `
    body { font-family: var(--font); color: var(--ink); }
    .kicker { border: 1px solid rgba(139,90,42,0.22); color: #8b5a2a; background: rgba(184,117,53,0.08); }
    .controls { border: 1px solid var(--line); background: rgba(255,252,244,0.8); }
    .controls button { color: var(--ink); background: rgba(255,255,255,0.6); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: var(--line); background: rgba(255,252,244,0.5); }
    .hero-title { color: var(--ink); font-family: var(--font); }
    .glass-panel, .bento-card, .metric-card, .roadmap article { border: 1px solid var(--line); background: rgba(255,252,244,0.84); box-shadow: var(--shadow); }
    h1, h2, h3 { font-family: var(--font); }
    `
  },
  {
    id: "noir-bronze-editorial",
    name: "黑金杂志风",
    css: readTheme("noir-bronze-editorial.css") + `
    body { font-family: var(--font); color: var(--ink); }
    .kicker { border: 0; color: var(--muted); background: transparent; font-family: var(--serif-latin); font-style: italic; font-size: clamp(15px,1.15vw,20px); text-transform: none; letter-spacing: 0.02em; padding: 0; }
    .controls { border: 1px solid var(--line); background: rgba(10,10,10,0.7); }
    .controls button { color: var(--ink); background: var(--glass); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: var(--line); background: transparent; }
    .slide { border-bottom: 1px solid var(--line); }
    .hero-title { color: var(--ink); font-family: var(--font); font-weight: 500; }
    .hero-title em, .hero-title .em { color: var(--bronze); font-family: var(--serif-latin); font-style: normal; }
    .glass-panel, .bento-card, .metric-card, .roadmap article { border: 1px solid var(--line); background: var(--glass); border-radius: var(--radius); backdrop-filter: none; box-shadow: none; }
    .metric-card strong { color: var(--bronze); font-family: var(--serif-latin); font-weight: 300; }
    .roadmap small { color: var(--bronze); font-family: var(--mono); letter-spacing: 0.28em; }
    h1, h2, h3 { font-family: var(--font); font-weight: 500; }
    .glass-panel li::before { background: var(--bronze); border-radius: 1px; }
    .glass-panel.primary { border-color: var(--bronze); }
    `
  },
  {
    id: "editorial-cinematic-paper",
    name: "编辑电影纸感风",
    css: readTheme("editorial-cinematic-paper.css") + readTheme("editorial-cinematic-paper-core.css") + readTheme("editorial-cinematic-paper-elements.css") + readTheme("editorial-cinematic-paper-media.css") + `
    body { font-family: var(--font); color: var(--ink); background: var(--bg); }
    .kicker { border: 0; color: var(--muted); background: transparent; font-family: var(--ecp-meta); font-size: clamp(11px,0.7vw,13px); text-transform: uppercase; letter-spacing: 0.28em; padding: 0; }
    .controls { border: 1px solid var(--line); background: rgba(241,238,228,0.8); }
    .controls button { color: var(--ink); background: rgba(255,255,255,0.5); }
    .controls span { color: var(--muted); }
    .slide::before { border-color: var(--ecp-rule-soft); background: var(--ecp-surface); }
    .hero-title { color: var(--ecp-ink); font-family: var(--ecp-serif); font-weight: 600; }
    .glass-panel, .bento-card, .metric-card, .roadmap article { border: 1px solid var(--ecp-rule-soft); background: var(--ecp-surface); border-radius: 2px; box-shadow: none; backdrop-filter: none; }
    .metric-card strong { color: var(--ecp-oxblood); font-family: var(--ecp-serif); font-weight: 600; }
    .roadmap small { color: var(--ecp-oxblood); font-family: var(--ecp-meta); letter-spacing: 0.28em; }
    h1, h2, h3 { font-family: var(--ecp-serif); font-weight: 600; }
    .glass-panel li::before { background: var(--ecp-oxblood); }
    .glass-panel.primary { border-color: var(--ecp-oxblood); }
    `
  },
];

// ── 生成单页 HTML ──
function genSlide(slide, idx) {
  const noteHtml = `<aside class="notes">${(slide.notes || "").replace(/</g, "&lt;")}</aside>`;
  let body = "";

  if (slide.layout === "hero") {
    body = `<div class="hero-stack">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h1 class="hero-title">${slide.title}</h1>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>`;
  } else if (slide.layout === "metrics") {
    body = `<div class="slide-head">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h2>${slide.title}</h2>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>
    <div class="dashboard-grid${slide.metrics.length === 4 ? "" : " two"}">
      ${slide.metrics.map(m => `<article class="metric-card"><small>${m.label}</small><strong>${m.value}</strong><span>${m.note}</span></article>`).join("\n      ")}
    </div>`;
  } else if (slide.layout === "feature") {
    body = `<div class="slide-head">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h2>${slide.title}</h2>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>
    <div class="feature-grid">
      ${slide.features.map(f => `<article class="bento-card"><small>${f.num}</small><h3>${f.title}</h3><p>${f.desc}</p></article>`).join("\n      ")}
    </div>`;
  } else if (slide.layout === "compare") {
    body = `<div class="slide-head">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h2>${slide.title}</h2>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>
    <div class="compare-grid">
      <article class="glass-panel"><h3>${slide.left.title}</h3><ul>${slide.left.items.map(i => `<li>${i}</li>`).join("")}</ul></article>
      <article class="glass-panel primary"><h3>${slide.right.title}</h3><ul>${slide.right.items.map(i => `<li>${i}</li>`).join("")}</ul></article>
    </div>`;
  } else if (slide.layout === "roadmap") {
    body = `<div class="slide-head">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h2>${slide.title}</h2>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>
    <div class="roadmap">
      ${slide.phases.map(p => `<article><small>${p.num}</small><strong>${p.title}</strong><p>${p.desc}</p></article>`).join("\n      ")}
    </div>`;
  }

  const active = idx === 0 ? " active" : "";
  return `    <section class="slide${active}" data-title="${slide.title}">\n      ${body}\n      ${noteHtml}\n    </section>`;
}

// ── Deck 运行时 JS ──
const DECK_JS = `
function initDeck() {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const counter = document.querySelector("#counter");
  const prevBtn = document.querySelector("#prevBtn");
  const nextBtn = document.querySelector("#nextBtn");
  let index = 0;
  let touchStartX = 0;

  function update() {
    counter.textContent = (index + 1) + " / " + slides.length;
  }
  function go(nextIndex) {
    index = Math.max(0, Math.min(slides.length - 1, nextIndex));
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    update();
  }
  prevBtn.addEventListener("click", () => go(index - 1));
  nextBtn.addEventListener("click", () => go(index + 1));
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(index + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(index - 1); }
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(slides.length - 1);
  });
  document.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; });
  document.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 64) go(dx < 0 ? index + 1 : index - 1);
  });
  update();
}
initDeck();
`;

// ── 生成所有 deck ──
for (const theme of THEMES) {
  const dir = path.join(OUT, theme.id);
  fs.mkdirSync(dir, { recursive: true });

  const slidesHtml = content.slides.map((s, i) => genSlide(s, i)).join("\n");

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${content.title} · ${theme.name}</title>
<style>
${theme.css}
${BASE_CSS}
</style>
</head>
<body>
<main class="deck">
${slidesHtml}
</main>
<nav class="controls">
  <button id="prevBtn">‹</button>
  <span id="counter">1 / ${content.slides.length}</span>
  <button id="nextBtn">›</button>
</nav>
<script>${DECK_JS}</script>
</body>
</html>`;

  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`✓ ${theme.id} (${theme.name}) → ${dir}/index.html (${(html.length / 1024).toFixed(0)}KB)`);
}

console.log(`\nDone: ${THEMES.length} decks generated.`);
