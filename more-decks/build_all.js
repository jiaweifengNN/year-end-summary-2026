/* 统一构建脚本：为所有去重后的新风格生成自包含 HTML deck
   输出: more-decks/<style-id>/index.html
   风格来源: frontend-slides (4 presets + 13 bold) + slidesage (2) + dashi (3) = 22 种 */
const fs = require("fs");
const path = require("path");
const content = require("../jingge-decks/content");

const OUT = __dirname;

// ── 通用 deck 运行时 ──
const DECK_JS = `
function initDeck(){var s=Array.from(document.querySelectorAll('.slide')),c=document.querySelector('#counter'),p=document.querySelector('#prevBtn'),n=document.querySelector('#nextBtn'),i=0,t=0;
function u(){c.textContent=(i+1)+' / '+s.length}
function g(x){i=Math.max(0,Math.min(s.length-1,x));s.forEach(function(e,j){e.classList.toggle('active',j===i)});u()}
p.onclick=function(){g(i-1)};n.onclick=function(){g(i+1)};
document.addEventListener('keydown',function(e){if(e.key=='ArrowRight'||e.key==' '||e.key=='PageDown'){e.preventDefault();g(i+1)}else if(e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();g(i-1)}else if(e.key=='Home')g(0);else if(e.key=='End')g(s.length-1)});
document.addEventListener('touchstart',function(e){t=e.touches[0].clientX});
document.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-t;if(Math.abs(d)>64)g(d<0?i+1:i-1)});
u()}initDeck();
`;

// ── 通用基础 CSS（布局结构，不含颜色）──
function baseCSS(opts = {}) {
  const dark = opts.dark !== false;
  const ctrlBg = dark ? 'rgba(10,12,18,0.6)' : 'rgba(255,255,255,0.7)';
  const ctrlBtn = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
  const ctrlText = dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)';
  return `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden}
button{border:0;font:inherit;cursor:pointer}
.deck{position:relative;width:100vw;height:100vh}
.slide{position:absolute;inset:0;display:none;flex-direction:column;padding:clamp(40px,6vw,80px)}
.slide.active{display:flex}
h1,h2,h3,p,ul,li{margin:0}
ul{list-style:none}
.kicker{font-size:clamp(11px,0.9vw,14px);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:16px}
.slide-head{margin-bottom:32px}
h2{font-size:clamp(32px,4.5vw,64px);line-height:1.05;margin-bottom:12px}
.lead{font-size:clamp(18px,1.8vw,26px);line-height:1.5;max-width:900px}
.body-area{flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px}
.metrics-row{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.metrics-row.two{grid-template-columns:repeat(2,1fr)}
.metric-card{padding:28px;display:flex;flex-direction:column;gap:8px}
.metric-card .label{font-size:clamp(12px,1vw,16px);font-weight:700;opacity:0.7}
.metric-card .value{font-size:clamp(32px,4vw,60px);font-weight:800;line-height:1}
.metric-card .note{font-size:clamp(14px,1.2vw,18px);line-height:1.4;opacity:0.6}
.feature-row{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.feature-card{padding:28px}
.feature-card .num{font-size:clamp(16px,1.5vw,24px);font-weight:900;margin-bottom:8px}
.feature-card h3{font-size:clamp(20px,2vw,32px);margin-bottom:10px}
.feature-card p{font-size:clamp(14px,1.3vw,20px);line-height:1.45;opacity:0.7}
.compare-row{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.compare-card{padding:32px}
.compare-card h3{font-size:clamp(20px,2vw,32px);margin-bottom:16px}
.compare-card li{font-size:clamp(15px,1.4vw,21px);line-height:1.5;margin-bottom:10px;padding-left:22px;position:relative;opacity:0.8}
.compare-card li::before{content:'';position:absolute;left:0;top:0.55em;width:8px;height:8px;border-radius:50%}
.roadmap-row{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.roadmap-card{padding:28px;display:flex;flex-direction:column;gap:8px}
.roadmap-card .num{font-size:clamp(20px,2vw,32px);font-weight:900}
.roadmap-card .title{font-size:clamp(18px,1.8vw,28px);font-weight:700}
.roadmap-card .desc{font-size:clamp(14px,1.3vw,20px);line-height:1.4;opacity:0.6}
.hero-center{flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px}
h1{font-size:clamp(56px,8vw,120px);line-height:0.95;font-weight:800}
.controls{position:fixed;right:24px;bottom:22px;z-index:20;display:flex;align-items:center;gap:8px;padding:8px;border-radius:999px;background:${ctrlBg};backdrop-filter:blur(14px)}
.controls button{width:40px;height:40px;border-radius:50%;background:${ctrlBtn};color:inherit}
.controls span{min-width:56px;text-align:center;font-size:13px;font-weight:700;color:${ctrlText}}
aside.notes{display:none}
`;
}

// ── 生成单页 HTML ──
function genSlide(slide, idx, themeVars) {
  const noteHtml = `<aside class="notes">${(slide.notes || "").replace(/</g, "&lt;")}</aside>`;
  let body = "";

  if (slide.layout === "hero") {
    body = `<div class="hero-center">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h1>${slide.title}</h1>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>`;
  } else {
    let head = `<div class="slide-head">
      ${slide.kicker ? `<p class="kicker">${slide.kicker}</p>` : ""}
      <h2>${slide.title}</h2>
      ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}
    </div>`;

    let contentArea = "";
    if (slide.layout === "metrics") {
      contentArea = `<div class="metrics-row${slide.metrics.length === 4 ? "" : " two"}">
        ${slide.metrics.map(m => `<div class="metric-card"><span class="label">${m.label}</span><span class="value">${m.value}</span><span class="note">${m.note}</span></div>`).join("")}
      </div>`;
    } else if (slide.layout === "feature") {
      contentArea = `<div class="feature-row">
        ${slide.features.map(f => `<div class="feature-card"><span class="num">${f.num}</span><h3>${f.title}</h3><p>${f.desc}</p></div>`).join("")}
      </div>`;
    } else if (slide.layout === "compare") {
      contentArea = `<div class="compare-row">
        <div class="compare-card"><h3>${slide.left.title}</h3><ul>${slide.left.items.map(i => `<li>${i}</li>`).join("")}</ul></div>
        <div class="compare-card primary"><h3>${slide.right.title}</h3><ul>${slide.right.items.map(i => `<li>${i}</li>`).join("")}</ul></div>
      </div>`;
    } else if (slide.layout === "roadmap") {
      contentArea = `<div class="roadmap-row">
        ${slide.phases.map(p => `<div class="roadmap-card"><span class="num">${p.num}</span><span class="title">${p.title}</span><span class="desc">${p.desc}</span></div>`).join("")}
      </div>`;
    }
    body = head + `<div class="body-area">${contentArea}</div>`;
  }

  const active = idx === 0 ? " active" : "";
  return `<section class="slide${active}" data-title="${slide.title}">${body}${noteHtml}</section>`;
}

// ── 风格定义 ──
const STYLES = [
  // === frontend-slides 4 新 presets ===
  {
    id: "bold-signal",
    name: "Bold Signal 橙色信号",
    dark: true,
    themeCSS: `
    body{background:linear-gradient(135deg,#1a1a1a 0%,#2d2d2d 50%,#1a1a1a 100%);color:#fff;font-family:'Space Grotesk',sans-serif}
    h1,h2{font-family:'Archivo Black',sans-serif}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#FF5722;color:#1a1a1a;border-radius:16px}
    .compare-card.primary{background:#1a1a1a;color:#FF5722;border:2px solid #FF5722}
    .compare-card.primary li::before{background:#FF5722}
    .compare-card li::before{background:#1a1a1a}
    .kicker{color:#FF5722}
    .metric-card .value{color:#1a1a1a}
    .roadmap-card .num{color:#1a1a1a}
    `
  },
  {
    id: "pastel-geometry",
    name: "Pastel Geometry 粉彩几何",
    dark: false,
    themeCSS: `
    body{background:#c8d9e6;color:#1a1a1a;font-family:'Plus Jakarta Sans',sans-serif}
    h1,h2{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#faf9f7;border-radius:20px;box-shadow:0 8px 32px rgba(0,0,0,0.08)}
    .compare-card.primary{border:2px solid #7c6aad}
    .kicker{color:#7c6aad}
    .metric-card .value{color:#5a7c6a}
    .compare-card li::before{background:#9b8dc4}
    .compare-card.primary li::before{background:#f0b4d4}
    .roadmap-card .num{color:#7c6aad}
    `
  },
  {
    id: "split-pastel",
    name: "Split Pastel 双色拼贴",
    dark: false,
    themeCSS: `
    body{background:linear-gradient(90deg,#f5e6dc 50%,#e4dff0 50%);color:#1a1a1a;font-family:'Outfit',sans-serif}
    h1,h2{font-family:'Outfit',sans-serif;font-weight:800}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:rgba(255,255,255,0.8);border-radius:16px;backdrop-filter:blur(10px)}
    .compare-card.primary{background:#c8f0d8}
    .compare-card{background:#f0f0c8}
    .kicker{color:#7c6aad}
    .metric-card .value{color:#5a7c6a}
    .compare-card li::before{background:#e85d5d}
    .compare-card.primary li::before{background:#3d9f47}
    .roadmap-card .num{color:#e85d5d}
    `
  },
  {
    id: "terminal-green",
    name: "Terminal Green 终端绿",
    dark: true,
    themeCSS: `
    body{background:#0d1117;color:#c9d1d9;font-family:'JetBrains Mono',monospace}
    h1,h2{font-family:'JetBrains Mono',monospace;color:#39d353}
    .slide::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(57,211,83,0.03) 2px,rgba(57,211,83,0.03) 4px);pointer-events:none}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:rgba(57,211,83,0.08);border:1px solid rgba(57,211,83,0.2);border-radius:4px}
    .compare-card.primary{border-color:#39d353}
    .kicker{color:#39d353}
    .metric-card .value{color:#39d353}
    .metric-card .label{color:#8b949e}
    .compare-card li::before{background:#39d353;border-radius:1px}
    .roadmap-card .num{color:#39d353}
    .lead{color:#8b949e}
    .feature-card p,.metric-card .note,.compare-card li,.roadmap-card .desc{color:#8b949e}
    `
  },
  // === frontend-slides 13 新 bold 模板 ===
  {
    id: "block-frame",
    name: "BlockFrame 新粗野色块",
    dark: false,
    themeCSS: `
    body{background:#FFFDF5;color:#000;font-family:'Inter',sans-serif}
    h1,h2,h3{font-family:'Inter',sans-serif;font-weight:900;text-transform:uppercase}
    .metric-card,.feature-card,.compare-card,.roadmap-card{border:4px solid #000;box-shadow:8px 8px 0 #000;border-radius:0}
    .metric-card{background:#FE90E8}.metric-card:nth-child(2){background:#C0F7FE}.metric-card:nth-child(3){background:#99E885}.metric-card:nth-child(4){background:#F7CB46}
    .feature-card{background:#FFDC8B}.feature-card:nth-child(2){background:#FE90E8}.feature-card:nth-child(3){background:#C0F7FE}
    .compare-card{background:#99E885}.compare-card.primary{background:#FE90E8}
    .kicker{color:#000;border:3px solid #000;display:inline-block;padding:4px 8px}
    .metric-card .value{color:#000}
    .compare-card li::before{background:#000;border-radius:0;width:12px;height:12px}
    .roadmap-card{background:#F7CB46}.roadmap-card:nth-child(2){background:#FE90E8}.roadmap-card:nth-child(3){background:#C0F7FE}.roadmap-card:nth-child(4){background:#99E885}
    .roadmap-card .num{color:#000}
    `
  },
  {
    id: "bold-poster",
    name: "Bold Poster 海报印刷",
    dark: false,
    themeCSS: `
    body{background:#FFFFFF;color:#1C1410;font-family:'Libre Baskerville',serif}
    h1,h2{font-family:'Shrikhand',cursive;color:#1C1410}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#F5F2EF;border-top:3px solid #1C1410}
    .compare-card.primary{background:#D8000F;color:#fff}
    .compare-card.primary li::before{background:#fff}
    .compare-card.primary h3{color:#fff}
    .kicker{color:#D8000F;font-family:'Space Grotesk',sans-serif}
    .metric-card .value{color:#D8000F;font-family:'Shrikhand',cursive}
    .compare-card li::before{background:#D8000F}
    .roadmap-card .num{color:#D8000F;font-family:'Shrikhand',cursive}
    `
  },
  {
    id: "broadside",
    name: "Broadside 火焰印刷",
    dark: true,
    themeCSS: `
    body{background:#111111;color:#F0ECE5;font-family:'Barlow',sans-serif}
    h1,h2{font-family:'Barlow',sans-serif;font-weight:900;color:#E85D26}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#1A1A18;border:1px solid #282826}
    .compare-card.primary{background:#E85D26;color:#111}
    .compare-card.primary h3{color:#111}
    .compare-card.primary li::before{background:#111}
    .kicker{color:#E85D26}
    .metric-card .value{color:#E85D26}
    .compare-card li::before{background:#E85D26}
    .roadmap-card .num{color:#E85D26}
    .lead{color:#888880}
    `
  },
  {
    id: "coral",
    name: "Coral 珊瑚杂志",
    dark: false,
    themeCSS: `
    body{background:#F5F0E8;color:#1A1A1A;font-family:'Inter',sans-serif}
    h1,h2,h3{font-family:'Bebas Neue',sans-serif;letter-spacing:3px}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#E85D5D;color:#fff;border-radius:0}
    .metric-card:nth-child(2){background:#1A1A1A}.metric-card:nth-child(3){background:#E85D5D}.metric-card:nth-child(4){background:#1A1A1A}
    .feature-card{background:#1A1A1A;color:#fff}.feature-card:nth-child(2){background:#E85D5D}.feature-card:nth-child(3){background:#1A1A1A}
    .compare-card{background:#1A1A1A;color:#F5F0E8}.compare-card.primary{background:#E85D5D;color:#fff}
    .kicker{color:#E85D5D}
    .metric-card .value{color:#fff}
    .compare-card li::before{background:#E85D5D}
    .roadmap-card:nth-child(1){background:#E85D5D}.roadmap-card:nth-child(2){background:#1A1A1A;color:#fff}.roadmap-card:nth-child(3){background:#E85D5D}.roadmap-card:nth-child(4){background:#1A1A1A;color:#fff}
    `
  },
  {
    id: "creative-mode",
    name: "Creative Mode 创意模式",
    dark: false,
    themeCSS: `
    body{background:#EFE9D9;color:#0F0F0F;font-family:'Space Grotesk',sans-serif}
    h1,h2,h3{font-family:'Archivo Black',sans-serif;text-transform:uppercase}
    .metric-card,.feature-card,.compare-card,.roadmap-card{border:4px solid #0F0F0F;box-shadow:6px 6px 0 #0F0F0F;border-radius:0}
    .metric-card{background:#1F8A4C;color:#fff}.metric-card:nth-child(2){background:#F06CA8;color:#0F0F0F}.metric-card:nth-child(3){background:#E85A1F;color:#fff}.metric-card:nth-child(4){background:#F5C518;color:#0F0F0F}
    .feature-card{background:#1F8A4C;color:#fff}.feature-card:nth-child(2){background:#F06CA8;color:#0F0F0F}.feature-card:nth-child(3){background:#F5C518;color:#0F0F0F}
    .compare-card{background:#E85A1F;color:#fff}.compare-card.primary{background:#1F8A4C;color:#fff}
    .kicker{color:#E85A1F;font-family:'JetBrains Mono',monospace;border:3px solid #0F0F0F;padding:2px 6px;display:inline-block}
    .compare-card li::before{background:#fff}
    .roadmap-card:nth-child(1){background:#1F8A4C;color:#fff}.roadmap-card:nth-child(2){background:#F06CA8;color:#0F0F0F}.roadmap-card:nth-child(3){background:#E85A1F;color:#fff}.roadmap-card:nth-child(4){background:#F5C518;color:#0F0F0F}
    `
  },
  {
    id: "editorial-forest",
    name: "Editorial Forest 森林编辑",
    dark: false,
    themeCSS: `
    body{background:#efe7d4;color:#1a1a17;font-family:'Source Serif 4',serif}
    h1,h2,h3{font-family:'Source Serif 4',serif;font-weight:500;color:#2e4a2a}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#e6dcc4;border-radius:2px}
    .compare-card.primary{background:#2e4a2a;color:#efe7d4}
    .compare-card.primary h3{color:#efe7d4}
    .compare-card.primary li::before{background:#e89cb1}
    .kicker{color:#e89cb1;font-family:'JetBrains Mono',monospace}
    .metric-card .value{color:#2e4a2a}
    .compare-card li::before{background:#2e4a2a}
    .roadmap-card .num{color:#e89cb1;font-family:'JetBrains Mono',monospace}
    .lead{color:#3d3a32}
    `
  },
  {
    id: "emerald-editorial",
    name: "Emerald Editorial 翡翠杂志",
    dark: false,
    themeCSS: `
    body{background:#3CD896;color:#0F1A5C;font-family:'Bodoni Moda',serif}
    h1,h2,h3{font-family:'Bodoni Moda',serif;font-weight:900;color:#0F1A5C}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#F1E9D6;border-top:3px double #0F1A5C;border-bottom:3px double #0F1A5C}
    .compare-card.primary{background:#0F1A5C;color:#F1E9D6}
    .compare-card.primary h3{color:#F1E9D6}
    .compare-card.primary li::before{background:#3CD896}
    .kicker{color:#0F1A5C;border-bottom:2px solid #0F1A5C;padding-bottom:4px}
    .metric-card .value{color:#0F1A5C}
    .compare-card li::before{background:#0F1A5C}
    .roadmap-card .num{color:#0F1A5C}
    `
  },
  {
    id: "grove",
    name: "Grove 林间古典",
    dark: true,
    themeCSS: `
    body{background:#192b1b;color:#d4cfbf;font-family:'Jost',sans-serif;font-weight:300}
    h1,h2,h3{font-family:'Playfair Display',serif;font-weight:400;color:#d4cfbf}
    h1 em,h2 em{color:#c8524a;font-style:italic}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:rgba(212,207,191,0.06);border:1px solid rgba(212,207,191,0.12)}
    .compare-card.primary{background:rgba(200,82,74,0.15);border-color:#c8524a}
    .kicker{color:#c8524a;font-family:'JetBrains Mono',monospace}
    .metric-card .value{color:#c8524a;font-family:'Playfair Display',serif}
    .compare-card li::before{background:#c8524a}
    .roadmap-card .num{color:#c8524a;font-family:'JetBrains Mono',monospace}
    .lead{color:rgba(212,207,191,0.6)}
    `
  },
  {
    id: "mat",
    name: "Mat 中世纪暖材",
    dark: true,
    themeCSS: `
    body{background:#232E26;color:#F0E8D2;font-family:'DM Sans',sans-serif}
    h1,h2,h3{font-family:'Bricolage Grotesque',sans-serif;font-weight:700;color:#F0E8D2}
    .slide::after{content:'';position:absolute;bottom:0;right:0;width:50%;height:50%;background:radial-gradient(circle at bottom right,rgba(122,78,36,0.3),transparent 70%);pointer-events:none}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:rgba(240,232,210,0.06);border:1px solid rgba(240,232,210,0.12)}
    .compare-card.primary{background:rgba(192,112,48,0.15);border-color:#C07030}
    .kicker{color:#C07030;font-family:'DM Mono',monospace}
    .metric-card .value{color:#C07030}
    .compare-card li::before{background:#C07030}
    .roadmap-card .num{color:#C07030;font-family:'DM Mono',monospace}
    .lead{color:rgba(240,232,210,0.58)}
    `
  },
  {
    id: "peoples-platform",
    name: "People's Platform 运动海报",
    dark: false,
    themeCSS: `
    body{background:#F5F2EA;color:#0E0E14;font-family:'DM Mono',monospace}
    h1,h2,h3{font-family:'Alfa Slab One',serif;text-transform:uppercase;color:#2C2CDC}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#F4E9D6;border:3px solid #0E0E14;box-shadow:6px 6px 0 #E83A2A}
    .compare-card.primary{background:#2C2CDC;color:#F5F2EA;box-shadow:6px 6px 0 #E83A2A}
    .compare-card.primary h3{color:#F5F2EA}
    .compare-card.primary li::before{background:#F2A03A}
    .kicker{color:#E83A2A}
    .metric-card .value{color:#2C2CDC;font-family:'Alfa Slab One',serif}
    .compare-card li::before{background:#2C2CDC}
    .roadmap-card .num{color:#2C2CDC;font-family:'Alfa Slab One',serif}
    `
  },
  {
    id: "retro-windows",
    name: "Retro Windows 复古窗口",
    dark: false,
    themeCSS: `
    body{background:#c0c0c0;color:#000;font-family:'MS Sans Serif',Segoe UI,Tahoma,sans-serif}
    h1,h2,h3{font-family:'MS Sans Serif',Segoe UI,Tahoma,sans-serif;font-weight:bold;color:#000080}
    .slide{border:2px solid #808080;box-shadow:inset -1px -1px #808080,inset 1px 1px #fff}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#d4d0c8;border:2px solid #808080;box-shadow:inset -1px -1px #808080,inset 1px 1px #fff}
    .compare-card.primary{background:#000080;color:#fff}
    .compare-card.primary h3{color:#fff}
    .compare-card.primary li::before{background:#00ff00}
    .kicker{color:#000080;background:#d4d0c8;border:1px solid #808080;padding:2px 6px}
    .metric-card .value{color:#000080}
    .compare-card li::before{background:#000080}
    .roadmap-card .num{color:#000080}
    .controls{background:#c0c0c0;border:2px solid #808080}
    `
  },
  {
    id: "sakura-chroma",
    name: "Sakura Chroma 樱花色带",
    dark: false,
    themeCSS: `
    body{background:#F1E6CB;color:#3A2516;font-family:'Albert Sans',sans-serif}
    h1,h2,h3{font-family:'Big Shoulders Display',sans-serif;font-weight:900;color:#3A2516}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#E5D6B0;border:2px solid #3A2516}
    .metric-card:nth-child(1){border-top:6px solid #E5392A}.metric-card:nth-child(2){border-top:6px solid #E54489}.metric-card:nth-child(3){border-top:6px solid #3D9F47}.metric-card:nth-child(4){border-top:6px solid #3F8BC4}
    .compare-card.primary{background:#E5392A;color:#F1E6CB}
    .compare-card.primary h3{color:#F1E6CB}
    .compare-card.primary li::before{background:#F0BC2A}
    .kicker{color:#E5392A;font-family:'JetBrains Mono',monospace}
    .metric-card .value{color:#3A2516}
    .compare-card li::before{background:#E5392A}
    .roadmap-card:nth-child(1){border-top:6px solid #E5392A}.roadmap-card:nth-child(2){border-top:6px solid #E54489}.roadmap-card:nth-child(3){border-top:6px solid #3D9F47}.roadmap-card:nth-child(4){border-top:6px solid #3F8BC4}
    .roadmap-card .num{color:#E5392A;font-family:'JetBrains Mono',monospace}
    `
  },
  {
    id: "scatterbrain",
    name: "Scatterbrain 便利贴墙",
    dark: false,
    themeCSS: `
    body{background:#f7f5f0;color:#2d2a26;font-family:'Zilla Slab',serif}
    h1,h2,h3{font-family:'Shrikhand',cursive;color:#2d2a26}
    .metric-card,.feature-card,.compare-card,.roadmap-card{box-shadow:4px 4px 8px rgba(45,42,38,0.15);transform:rotate(-1deg)}
    .metric-card:nth-child(1){background:#ffe066}.metric-card:nth-child(2){background:#a5d8ff;transform:rotate(1deg)}.metric-card:nth-child(3){background:#ffc9c9;transform:rotate(-0.5deg)}.metric-card:nth-child(4){background:#b2f2bb;transform:rotate(0.5deg)}
    .feature-card:nth-child(1){background:#ffcc80}.feature-card:nth-child(2){background:#d0bfff;transform:rotate(1deg)}.feature-card:nth-child(3){background:#ffe066;transform:rotate(-1deg)}
    .compare-card{background:#a5d8ff}.compare-card.primary{background:#ffc9c9;transform:rotate(0.5deg)}
    .kicker{color:#e8503a;font-family:'Caveat',cursive;font-size:18px}
    .metric-card .value{color:#2d2a26}
    .compare-card li::before{background:#e8503a}
    .roadmap-card:nth-child(1){background:#ffe066}.roadmap-card:nth-child(2){background:#a5d8ff;transform:rotate(1deg)}.roadmap-card:nth-child(3){background:#ffc9c9}.roadmap-card:nth-child(4){background:#b2f2bb;transform:rotate(-0.5deg)}
    .roadmap-card .num{color:#e8503a}
    `
  },
  {
    id: "studio",
    name: "Studio 酸黄工作室",
    dark: true,
    themeCSS: `
    body{background:#1C1C1C;color:#F5D200;font-family:'Barlow',sans-serif;font-weight:900}
    h1,h2,h3{font-family:'Barlow',sans-serif;font-weight:900;text-transform:uppercase;color:#F5D200}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#242422;border:1px solid #2E2E2C}
    .compare-card.primary{background:#F5D200;color:#1C1C1C}
    .compare-card.primary h3{color:#1C1C1C}
    .compare-card.primary li::before{background:#1C1C1C}
    .kicker{color:rgba(245,210,0,0.58);font-family:'IBM Plex Mono',monospace}
    .metric-card .value{color:#F5D200}
    .metric-card .label,.metric-card .note{color:rgba(245,210,0,0.58)}
    .compare-card li{color:rgba(245,210,0,0.58)}
    .compare-card li::before{background:#F5D200}
    .roadmap-card .num{color:#F5D200}
    .roadmap-card .title,.roadmap-card .desc{color:rgba(245,210,0,0.58)}
    .lead{color:rgba(245,210,0,0.58)}
    `
  },
  // === slidesage 2 新风格 ===
  {
    id: "hand-drawn",
    name: "Hand-Drawn 手绘编辑",
    dark: false,
    themeCSS: `
    body{background:#FCFBF7;color:#33312C;font-family:'Verdana',sans-serif}
    h1,h2,h3{font-family:'Comic Sans MS','Comic Sans',cursive;color:#33312C}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#F0ECE0;border:2px dashed #D9743B;border-radius:20px}
    .compare-card.primary{background:#D9743B;color:#FCFBF7;border-style:solid}
    .compare-card.primary h3{color:#FCFBF7}
    .compare-card.primary li::before{background:#FCFBF7}
    .kicker{color:#D9743B}
    .metric-card .value{color:#D9743B;font-family:'Comic Sans MS',cursive}
    .compare-card li::before{background:#4C7A6E;border-radius:0;transform:rotate(45deg)}
    .roadmap-card .num{color:#4C7A6E}
    .lead{color:#857F72}
    `
  },
  {
    id: "soft-clay",
    name: "Soft Clay 柔和黏土",
    dark: false,
    themeCSS: `
    body{background:#F4F1FB;color:#2E2A4A;font-family:'Verdana',sans-serif}
    h1,h2,h3{font-family:'Verdana',sans-serif;color:#2E2A4A}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#E9E3FA;border-radius:24px;box-shadow:8px 8px 16px rgba(139,124,246,0.15),inset 2px 2px 4px rgba(255,255,255,0.6)}
    .compare-card.primary{background:#8B7CF6;color:#fff;box-shadow:8px 8px 16px rgba(139,124,246,0.3)}
    .compare-card.primary h3{color:#fff}
    .compare-card.primary li::before{background:#F2A65A}
    .kicker{color:#8B7CF6}
    .metric-card .value{color:#8B7CF6}
    .compare-card li::before{background:#8B7CF6}
    .roadmap-card .num{color:#F2A65A}
    .lead{color:#7B749C}
    `
  },
  // === dashi 3 新风格（从源码提取的 CSS）===
  {
    id: "dashi-code",
    name: "Dashi 深浅代码风",
    dark: false,
    themeCSS: `
    body{background:#d6d6d3;color:#161513;font-family:'Archivo','Noto Sans SC',sans-serif}
    h1,h2,h3{font-family:'Archivo',sans-serif;font-weight:800;color:#2742ec}
    .kicker{font-family:'Space Mono',monospace;color:#2742ec;border:1px solid rgba(39,66,236,0.3);padding:4px 8px}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#1a1916;color:#f3f2ee;border-radius:0;font-family:'Space Mono',monospace}
    .metric-card .value{color:#c2f53d}
    .metric-card .label{color:#908f8a}
    .metric-card .note{color:#b8b6b0}
    .feature-card h3{color:#c2f53d}
    .feature-card p{color:#b8b6b0}
    .compare-card{background:#1a1916;color:#f3f2ee}
    .compare-card.primary{background:#2742ec;color:#f3f5ff}
    .compare-card.primary h3{color:#f3f5ff}
    .compare-card.primary li::before{background:#c2f53d}
    .compare-card li::before{background:#2742ec}
    .compare-card li{color:#b8b6b0}
    .roadmap-card{background:#1a1916;color:#f3f2ee}
    .roadmap-card .num{color:#c2f53d}
    .roadmap-card .title{color:#f3f2ee}
    .roadmap-card .desc{color:#b8b6b0}
    .lead{color:#5c5b57}
    `
  },
  {
    id: "dashi-chromatogram",
    name: "Dashi 色谱图表风",
    dark: false,
    themeCSS: `
    body{background:#e9e4d6;color:#14130f;font-family:'Arimo','Noto Sans SC',sans-serif}
    h1,h2,h3{font-family:'Arimo',sans-serif;font-weight:700;color:#14130f}
    .kicker{font-family:ui-monospace,monospace;color:#d8402e;letter-spacing:0.15em;font-size:14px;text-transform:uppercase}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:#e1dccd;border-top:4px solid #d8402e;border-radius:0}
    .metric-card:nth-child(1){border-top-color:#d8402e}.metric-card:nth-child(2){border-top-color:#e2742c}.metric-card:nth-child(3){border-top-color:#efbe2e}.metric-card:nth-child(4){border-top-color:#3c9a52}
    .compare-card{border-top-color:#2c44a0}.compare-card.primary{background:#1a1814;color:#efe9da;border-top-color:#7a3c90}
    .compare-card.primary h3{color:#efe9da}
    .compare-card.primary li::before{background:#efbe2e}
    .metric-card .value{color:#d8402e;font-weight:700}
    .compare-card li::before{background:#d8402e;border-radius:0;width:10px;height:3px}
    .roadmap-card:nth-child(1){border-top-color:#d8402e}.roadmap-card:nth-child(2){border-top-color:#e2742c}.roadmap-card:nth-child(3){border-top-color:#3c9a52}.roadmap-card:nth-child(4){border-top-color:#7a3c90}
    .roadmap-card .num{color:#d8402e;font-family:ui-monospace,monospace}
    .lead{color:#3d3a32}
    `
  },
  {
    id: "dashi-growth",
    name: "Dashi 高能增长风",
    dark: true,
    themeCSS: `
    body{background:linear-gradient(135deg,#0a0a0a 0%,#1a1a2e 100%);color:#fff;font-family:'Inter','Noto Sans SC',sans-serif}
    h1,h2,h3{font-family:'Inter',sans-serif;font-weight:900;color:#00ff88}
    .metric-card,.feature-card,.compare-card,.roadmap-card{background:rgba(0,255,136,0.08);border:1px solid rgba(0,255,136,0.25);border-radius:12px}
    .compare-card.primary{background:#00ff88;color:#0a0a0a}
    .compare-card.primary h3{color:#0a0a0a}
    .compare-card.primary li::before{background:#0a0a0a}
    .kicker{color:#00ff88}
    .metric-card .value{color:#00ff88;font-weight:900}
    .metric-card .label{color:rgba(255,255,255,0.5)}
    .metric-card .note{color:rgba(255,255,255,0.4)}
    .compare-card li::before{background:#00ff88}
    .compare-card li{color:rgba(255,255,255,0.7)}
    .roadmap-card .num{color:#00ff88}
    .roadmap-card .title{color:#fff}
    .roadmap-card .desc{color:rgba(255,255,255,0.5)}
    .lead{color:rgba(255,255,255,0.6)}
    .feature-card h3{color:#00ff88}
    .feature-card p{color:rgba(255,255,255,0.5)}
    `
  },
];

// ── 生成所有 deck ──
for (const style of STYLES) {
  const dir = path.join(OUT, style.id);
  fs.mkdirSync(dir, { recursive: true });

  const slidesHtml = content.slides.map((s, i) => genSlide(s, i, style)).join("\n");

  // Auto-detect fonts from themeCSS → Fontsource @import from unpkg (Google Fonts is blocked)
  // Each entry: [fontsource pkg, [weights to load beyond 400]]
  const FONT_MAP = {
    'Archivo Black':['archivo-black',[]],'Space Grotesk':['space-grotesk',[700]],
    'Plus Jakarta Sans':['plus-jakarta-sans',[700,800]],'Outfit':['outfit',[700,800]],
    'JetBrains Mono':['jetbrains-mono',[700]],'Inter':['inter',[700,900]],
    'Bebas Neue':['bebas-neue',[]],'Shrikhand':['shrikhand',[]],'Barlow':['barlow',[700,900]],
    'Playfair Display':['playfair-display',[700]],'Bodoni Moda':['bodoni-moda',[700,900]],
    'Source Serif 4':['source-serif-4',[600]],'Bricolage Grotesque':['bricolage-grotesque',[700]],
    'DM Sans':['dm-sans',[500,700]],'DM Mono':['dm-mono',[]],'Alfa Slab One':['alfa-slab-one',[]],
    'Caveat':['caveat',[700]],'IBM Plex Mono':['ibm-plex-mono',[500,700]],
    'Big Shoulders Display':['big-shoulders-display',[900]],'Zilla Slab':['zilla-slab',[700]],
    'Fraunces':['fraunces',[700,900]],'Libre Baskerville':['libre-baskerville',[]],
    'Manrope':['manrope',[800]],'Cormorant':['cormorant',[600]],'Arimo':['arimo',[700]],
    'Space Mono':['space-mono',[700]],'Archivo':['archivo',[700,900]],'Jost':['jost',[300,400]],
  };
  const usedFonts = [];
  for (const [name, [pkg, weights]] of Object.entries(FONT_MAP)) {
    if (style.themeCSS.includes(`'${name}'`)) usedFonts.push([pkg, weights]);
  }
  const fontImports = usedFonts.map(([pkg, weights]) => {
    const urls = [`@import url('https://unpkg.com/@fontsource/${pkg}/index.css');`];
    for (const w of weights) {
      urls.push(`@import url('https://unpkg.com/@fontsource/${pkg}/${w}.css');`);
    }
    return urls.join("\n");
  }).join("\n");

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${content.title} · ${style.name}</title>
<style>
${fontImports}
${style.themeCSS}
${baseCSS(style)}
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
  console.log(`✓ ${style.id} (${style.name}) → ${(html.length / 1024).toFixed(0)}KB`);
}

console.log(`\nDone: ${STYLES.length} decks generated.`);
