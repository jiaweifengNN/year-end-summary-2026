/* ============================================================
   瑞士国际主义 deck 生成器（guizang-ppt-skill · 风格 B · Swiss locked mode）
   主题：🔵 克莱因蓝 IKB（模板默认主题，无需换色）
   内容源：演讲稿.md / DESIGN.md / README.md / STORY.md（不参考原 pptx）
   版式映射（14 页 · 13 个不同登记版式 · 无连续 3 页同结构）：
     1 SWISS-COVER-ASCII  封面（IKB 满屏 + ASCII 呼吸场）
     2 S03 Split Statement 定调：做了什么，悟了什么
     3 S05 Three Sub-cards 三条主线（项目 A/B/C）
     4 S09 Dot Matrix     金句：AI 的能力边界
     5 S08 Duo Compare    传统链路 vs AI 直达
     6 S19 Four Cards     工作不足四条
     7 S13 Three Forces   知识/能力/认知
     8 S11 H-Timeline     文档自动化四步
     9 S12 Manifesto      格式交给工具（ink 通栏）
    10 S06 KPI Tower      卡数分配 5/10/8/2（真实数据）
    11 S18 Why Now        为什么是现在（三论点）
    12 S17 System Diagram 知识体系同心圆
    13 S09 Dot Matrix     经验属于团队
    14 SWISS-CLOSING-ASCII 封底三条 takeaway
   ============================================================ */
const fs = require("fs");
const path = require("path");

const TEMPLATE = path.resolve(__dirname, "../../_skills_study/guizang-ppt-skill-mod/assets/template-swiss.html");
const OUT = path.resolve(__dirname, "index.html");

let html = fs.readFileSync(TEMPLATE, "utf8");

/* 1. 标题 */
html = html.replace(
  "<title>[必填] 替换为 PPT 标题 · Deck Title</title>",
  "<title>2026 年终总结 · 嘉伟的年度故事（瑞士国际主义版）</title>"
);

/* 2. 补齐模板缺失的版式类（技能预检规则：缺失类补进 <style>，不逐页 inline） */
const supplement = `
  /* ===== swiss layout supplement：base 模板缺失的版式类（按 layouts-swiss.md 规格） ===== */
  .h-statement{font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(5.8vw,10.2vh);line-height:1.12;letter-spacing:-.03em;color:var(--text-primary)}
  .stmt-anchor{font-family:var(--mono);font-size:max(12px,.78vw);letter-spacing:.2em;text-transform:uppercase;color:var(--text-helper)}
  .lead-col{display:flex;flex-direction:column;gap:1.8vh}
  .big-num{font-family:var(--sans);font-weight:200;font-size:min(3vw,5.6vh);line-height:.9;letter-spacing:-.02em;color:var(--accent);font-feature-settings:"tnum"}
  .sub-card-stack{display:flex;flex-direction:column;gap:2vh;min-height:0}
  .sub-card h4{font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.3vw);letter-spacing:-.01em;color:var(--text-primary);margin:0 0 .8vh}
  .sub-card p{font-family:var(--sans-zh),var(--sans);font-weight:400;font-size:max(16px,.95vw);line-height:1.55;color:var(--text-secondary);margin:0}
  .timeline-h .th-node{align-self:stretch;height:100%;flex:1;align-items:center}
  .th-node.up .label{bottom:calc(50% + 1.6vh)}
  .th-node.down .label{top:calc(50% + 1.6vh)}
  .th-node .label .num{font-family:var(--mono);font-size:max(12px,.75vw);letter-spacing:.16em;color:var(--text-helper)}
  .th-node .label .lbl{font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(17px,1.15vw);color:var(--text-primary)}
  .th-node .label .sub{font-family:var(--sans-zh),var(--sans);font-weight:400;font-size:max(13px,.8vw);color:var(--text-secondary);line-height:1.45}
  .tower-lbl{font-family:var(--mono);font-size:max(12px,.75vw);letter-spacing:.14em;text-transform:uppercase;color:var(--text-secondary)}
  .tower-col .num-mega{font-size:min(4.6vw,8.5vh)}
  .fc-col{display:flex;flex-direction:column;gap:1.1vh;border-top:1px solid var(--border-subtle);padding-top:2.2vh}
  .fc-col h3{font-family:var(--sans),var(--sans-zh);font-weight:300;font-size:min(2.3vw,4.8vh);line-height:1.1;letter-spacing:-.02em;color:var(--text-primary);margin:0}
  .three-forces{display:grid;grid-template-columns:5fr 11fr;gap:2vw;flex:1;min-height:0;margin-top:4vh}
  .hero-ink-col{background:var(--ink);color:var(--paper);padding:3.2vh 1.8vw;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
  .force-card{padding:2.2vh 1.8vw;display:grid;grid-template-columns:auto 1fr;gap:1.8vw;align-items:center}
  .force-num{font-family:var(--sans);font-weight:200;font-size:min(4.2vw,7.6vh);line-height:.9;color:var(--accent);letter-spacing:-.02em;font-feature-settings:"tnum"}
  .force-card h4{font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.3vw);color:var(--text-primary);margin:0 0 .7vh}
  .force-card p{font-family:var(--sans-zh),var(--sans);font-weight:400;font-size:max(16px,.95vw);line-height:1.55;color:var(--text-secondary);margin:0}
  .why-now-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4vw;flex:1;margin-top:5vh;min-height:0}
  .why-col{display:flex;flex-direction:column;gap:1.8vh}
  .why-col .body{font-family:var(--sans-zh),var(--sans);font-weight:400;font-size:max(16px,.98vw);line-height:1.6;color:var(--text-secondary)}
  .why-num-bottom{font-family:var(--sans);font-weight:200;font-size:min(8.4vw,14vh);line-height:.9;letter-spacing:-.04em;color:var(--text-helper);font-feature-settings:"tnum";margin-top:auto}
  .system-diagram{display:grid;grid-template-rows:1fr auto;gap:2vh;flex:1;min-height:0;margin-top:3vh}
  .sys-label{display:flex;flex-direction:column;gap:.8vh}
  .manifesto-top{flex:1;display:grid;grid-template-columns:7fr 5fr;gap:3vw;align-content:center}
  .ink-banner-full{margin:3vh -5vw -4.4vh;background:var(--ink);color:var(--paper);padding:3.2vh 5vw;display:flex;align-items:center;justify-content:space-between;gap:2vw}
  .ink-banner-full .banner-line{font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(3.2vw,6vh);letter-spacing:-.02em;line-height:1.15}
  .ink-banner-full svg{width:2.6vw;height:2.6vw;min-width:26px;min-height:26px;opacity:.9}
`;
html = html.replace("</style>", supplement + "\n</style>");

/* 3. 十四页内容 */
const slides = `
<!-- ===== 1 · 封面 · SWISS-COVER-ASCII ===== -->
<section class="slide accent" data-layout="SWISS-COVER-ASCII" data-animate="hero">
  <div class="canvas-card">
    <canvas class="ascii-bg" aria-hidden="true"></canvas>
    <div class="chrome-min">
      <div class="l">嘉伟 · 2026 年终总结 · Annual Review</div>
      <div class="r">SS · 26.12 · 01 / 14</div>
    </div>
    <div style="flex:1;padding:0;display:grid;grid-template-rows:auto 1fr auto;gap:2.6vh">
      <div data-anim="kicker" class="t-meta" style="color:rgba(255,255,255,.78);letter-spacing:.22em">ANNUAL REVIEW · JIAWEI</div>
      <h1 data-anim="title" style="align-self:center;font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(11.6vw,19vh);line-height:.94;letter-spacing:-.025em;color:#fff">年终<span style="font-style:italic;font-weight:300">总结</span></h1>
      <div data-anim="bottom" style="display:grid;grid-template-rows:auto auto;gap:1.6vh;border-top:1px solid rgba(255,255,255,.22);padding-top:2vh">
        <div data-anim="lead" class="lead" style="max-width:52ch;color:rgba(255,255,255,.86);font-weight:300">忙碌、充实，有不少收获，也发现了不少新方向。十五分钟，讲完这一年。</div>
        <div style="display:flex;justify-content:space-between;align-items:end">
          <div class="t-meta" style="color:rgba(255,255,255,.6)">嘉伟 · 2026.12</div>
          <div class="t-meta" style="color:rgba(255,255,255,.6)">→ swipe / arrow keys</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== 2 · 定调 · S03 Split Statement ===== -->
<section class="slide split" data-layout="S03" data-animate="statement">
  <div class="canvas-card">
    <div class="split-half">
      <div class="half b-ink" style="padding:5.6vh 3.6vw 4.4vh;justify-content:space-between">
        <div class="chrome-min">
          <div class="l">定调 · Setup</div>
          <div class="r">02 / 14</div>
        </div>
        <h1 data-anim="line" style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(5.8vw,10.2vh);line-height:1.1;letter-spacing:-.03em;color:#fff">做了什么，<br>悟了什么。</h1>
        <div class="t-meta" style="color:rgba(255,255,255,.6)">— Statement 01 · 2026</div>
      </div>
      <div class="half" style="padding:5.6vh 3.6vw 4.4vh;justify-content:space-between;background:var(--grey-1)">
        <div class="chrome-min">
          <div class="l">这一年的主线</div>
          <div class="r">SETUP</div>
        </div>
        <div data-anim style="display:flex;flex-direction:column;gap:2.4vh">
          <p class="lead" style="font-weight:300;max-width:40ch">交付了〔××〕个项目，目标达成率〔××〕%，关键指标〔××〕——数字年底填上，故事现在开讲。</p>
          <p class="body-sm">核心工作集中在三个方面：项目 A 从需求到上线全程主导；项目 B 解决了一个历史遗留问题；项目 C 为明年打下了基础。</p>
        </div>
        <div class="t-meta" style="color:var(--text-helper)">嘉伟 · 年终总结 2026</div>
      </div>
    </div>
  </div>
</section>

<!-- ===== 3 · 三条主线 · S05 Three Sub-cards ===== -->
<section class="slide" data-layout="S05" data-animate="stack-build">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">全年主线 · Main Lines</div>
      <div class="r">03 / 14</div>
    </div>
    <div style="flex:1;padding:0;display:grid;grid-template-rows:auto 1fr;gap:4vh;min-height:0">
      <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
        <div class="t-meta">PIPELINE · 三条主线</div>
        <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">这一年做了三件事</h2>
      </div>
      <div style="display:grid;grid-template-columns:4fr 8fr;gap:2.4vw;align-items:stretch;min-height:0">
        <div class="lead-col" style="justify-content:center">
          <span class="t-cat" style="color:var(--accent)">Three Streams</span>
          <p class="body-sm">交付、达成率、关键指标——数字先占位；三件事，先讲清楚。</p>
        </div>
        <div class="sub-card-stack">
          <article class="card-fill sub-card" style="flex:1;justify-content:center">
            <span class="big-num">01</span>
            <h4>项目 A · 全程主导</h4>
            <p>投入最大——从需求到上线，全程主导。</p>
          </article>
          <article class="card-fill sub-card" style="flex:1;justify-content:center">
            <span class="big-num">02</span>
            <h4>项目 B · 解决遗留</h4>
            <p>解决了一个历史遗留问题。</p>
          </article>
          <article class="card-fill sub-card" style="flex:1;justify-content:center">
            <span class="big-num">03</span>
            <h4>项目 C · 打基础</h4>
            <p>为明年打下了基础。</p>
          </article>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== 4 · 金句 · S09 Dot Matrix ===== -->
<section class="slide" data-layout="S09" data-animate="statement">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">工作亮点 · Highlight</div>
      <div class="r">04 / 14</div>
    </div>
    <span class="ring-mat" style="position:absolute;left:4vw;bottom:7vh;width:16vw;height:16vw"></span>
    <span class="dot-mat" style="position:absolute;right:0;top:0;width:34vw;height:30vh"></span>
    <div style="flex:1;padding:0;display:grid;grid-template-rows:auto 1fr auto;gap:3vh;position:relative;z-index:1">
      <div data-anim="line" class="t-meta">HIGHLIGHT · 光源扶摇项目 · 2026.08</div>
      <h1 class="h-statement" data-anim>“AI 的能力边界，<br>比我以为的要大得多。”</h1>
      <div data-anim style="display:flex;flex-direction:column;gap:1.2vh;max-width:62ch">
        <p class="body-sm">八月，改光源扶摇项目的主机 UI。一句「有阴影怎么改」，AI 直接把工程里的图片改好了——不是改代码，是改图片本身。</p>
        <span class="stmt-anchor">— 一次认知刷新</span>
      </div>
    </div>
  </div>
</section>

<!-- ===== 5 · 对比 · S08 Duo Compare ===== -->
<section class="slide" data-layout="S08" data-animate="duo-mirror">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">工作亮点 · Case</div>
      <div class="r">05 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
      <div class="t-meta">BEFORE / AFTER · 一次协作链路的替代</div>
      <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">AI 直接改图</h2>
    </div>
    <div class="duo-compare" style="margin-top:5vh">
      <div class="col" style="display:flex;flex-direction:column;gap:1.6vh">
        <span class="t-cat" style="color:var(--text-helper)">BEFORE · 传统流程</span>
        <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:300;font-size:min(2.6vw,5.4vh);line-height:1.15;letter-spacing:-.02em;color:var(--text-primary)">开会 → 传达 → 等返稿</h3>
        <ul style="margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:1.2vh;font-family:var(--sans-zh),var(--sans);font-size:max(16px,.95vw);line-height:1.55;color:var(--text-secondary);font-weight:400">
          <li>开会确定 UI 改哪里</li>
          <li>传达给 CDIC 制作</li>
          <li>等返稿，周期很长</li>
        </ul>
      </div>
      <span class="vrule"></span>
      <div class="col" style="display:flex;flex-direction:column;gap:1.6vh">
        <span class="t-cat" style="color:var(--accent)">AFTER · AI 直达</span>
        <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:300;font-size:min(2.6vw,5.4vh);line-height:1.15;letter-spacing:-.02em;color:var(--text-primary)">说需求 → 图已改好</h3>
        <ul style="margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:1.2vh;font-family:var(--sans-zh),var(--sans);font-size:max(16px,.95vw);line-height:1.55;color:var(--text-secondary);font-weight:400">
          <li>一句「有阴影怎么改」</li>
          <li>AI 直接改好工程里的图片</li>
          <li>整条沟通链路全省</li>
        </ul>
      </div>
    </div>
    <div class="t-meta" style="color:var(--text-helper);margin-top:2.5vh">不是改代码，是改图片本身 —— 整条协作链路被替代。</div>
  </div>
</section>

<!-- ===== 6 · 工作不足 · S19 Four Cards ===== -->
<section class="slide" data-layout="S19" data-animate="four-cards">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">工作不足 · Gaps</div>
      <div class="r">06 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:2vh">
      <div style="height:12px;background:var(--accent)"></div>
      <div style="display:flex;flex-direction:column;gap:1.2vh">
        <div class="t-meta">GAPS · 直面问题</div>
        <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">四道待解的题</h2>
      </div>
    </div>
    <div data-anim="up" class="four-cards" style="margin-top:5vh">
      <div class="fc-col">
        <div class="t-meta">— 01 / GAP</div>
        <h3>不足一</h3>
        <p class="body-sm">问题 / 根因 / 改进方向 —— 〔待填〕</p>
      </div>
      <div class="fc-col">
        <div class="t-meta">— 02 / GAP</div>
        <h3>不足二</h3>
        <p class="body-sm">问题 / 根因 / 改进方向 —— 〔待填〕</p>
      </div>
      <div class="fc-col">
        <div class="t-meta">— 03 / GAP</div>
        <h3>不足三</h3>
        <p class="body-sm">问题 / 根因 / 改进方向 —— 〔待填〕</p>
      </div>
      <div class="fc-col">
        <div class="t-meta">— 04 / GAP</div>
        <h3>不足四</h3>
        <p class="body-sm">问题 / 根因 / 改进方向 —— 〔待填〕</p>
      </div>
    </div>
    <div class="t-meta" style="color:var(--text-helper);margin-top:3vh">能改的马上改；需要时间的，列入明年计划。</div>
  </div>
</section>

<!-- ===== 7 · 成长收获 · S13 Three Forces ===== -->
<section class="slide" data-layout="S13" data-animate="three-forces">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">成长收获 · Growth</div>
      <div class="r">07 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
      <div class="t-meta">GROWTH · 往外长了一寸</div>
      <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(5.8vw,10.2vh);line-height:1.02;letter-spacing:-.03em;color:var(--text-primary)">能力边界，<br>往外推了一寸。</h2>
    </div>
    <div data-anim="up" class="three-forces">
      <div class="hero-ink-col">
        <span class="dot-mat" style="position:absolute;right:0;bottom:0;width:11vw;height:11vw;opacity:.4"></span>
        <span class="t-cat" style="color:rgba(255,255,255,.6)">Skills & Mindset</span>
        <div style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(3.4vw,6.4vh);line-height:1.12;letter-spacing:-.02em">今年最大的收获<br>不是某个项目，<br>是边界扩了。</div>
        <div class="t-meta" style="color:rgba(255,255,255,.6)">技能一 · 二 · 三 · 四 · 五 〔待补〕</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:1.8vh;min-height:0">
        <article class="card-fill force-card" style="flex:1">
          <div class="force-num">01</div>
          <div>
            <h4>知识层面</h4>
            <p>〔新知识 / 新方法论，待补〕</p>
          </div>
        </article>
        <article class="card-fill force-card" style="flex:1">
          <div class="force-num">02</div>
          <div>
            <h4>能力层面</h4>
            <p>〔被点亮的技能，待补〕</p>
          </div>
        </article>
        <article class="card-fill force-card" style="flex:1">
          <div class="force-num">03</div>
          <div>
            <h4>认知层面</h4>
            <p>〔视角与思维的转变，待补〕—— 换了一种看问题的方式。</p>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

<!-- ===== 8 · 反思流程 · S11 Horizontal Timeline ===== -->
<section class="slide" data-layout="S11" data-animate="timeline-walk">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">经验反思 · Reflection</div>
      <div class="r">08 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
      <div class="t-meta">DOC PIPELINE · 文档自动化</div>
      <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">把格式交给工具</h2>
    </div>
    <div class="timeline-h" style="margin-top:2vh">
      <div class="th-node down">
        <span class="dot"></span>
        <div class="label"><span class="num">01</span><span class="lbl">手填 Word</span><span class="sub">版本号 / DS 号 / 评审人，全凭记忆</span></div>
      </div>
      <div class="th-node up">
        <span class="dot"></span>
        <div class="label"><span class="num">02</span><span class="lbl">根因：靠人盯</span><span class="sub">格式没有锁死，人盯就会漏</span></div>
      </div>
      <div class="th-node down">
        <span class="dot"></span>
        <div class="label"><span class="num">03</span><span class="lbl">网页表单</span><span class="sub">人只填关键字段，其余不用管</span></div>
      </div>
      <div class="th-node up">
        <span class="dot"></span>
        <div class="label"><span class="num">04</span><span class="lbl">一键生成</span><span class="sub">格式锁死的 Word，想错都错不了</span></div>
      </div>
    </div>
    <div class="t-meta" style="color:var(--text-helper);margin-top:2vh">CDR / CTR 这类文档的格式问题，解法是工具，不是自觉。</div>
  </div>
</section>

<!-- ===== 9 · 宣言 · S12 Manifesto + Ink Banner ===== -->
<section class="slide" data-layout="S12" data-animate="manifesto">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">经验反思 · Manifesto</div>
      <div class="r">09 / 14</div>
    </div>
    <div class="manifesto-top">
      <div data-anim="line" style="display:flex;flex-direction:column;gap:2vh">
        <span class="t-cat" style="color:var(--accent)">Manifesto · 反思的结论</span>
        <div style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(5.8vw,10.2vh);line-height:1.08;letter-spacing:-.03em;color:var(--text-primary)">人只管填内容，<br>格式交给工具。</div>
      </div>
      <div data-anim style="display:flex;flex-direction:column;gap:1.6vh;justify-content:flex-end">
        <p class="body-sm">CDR / CTR 这类文档，过去全靠手填——版本号、DS 号、评审人，一忙就错，格式五花八门。</p>
        <p class="body-sm">构想：网页表单只填关键字段，一键生成格式锁死的 Word。HTML 表单 + python-docx，成熟方案。</p>
      </div>
    </div>
    <div data-anim="up" class="ink-banner-full">
      <div class="banner-line">格式问题不该靠人盯，应该靠工具锁死。</div>
      <div style="display:flex;gap:1.2vw;align-items:center">
        <i data-lucide="lock"></i>
        <i data-lucide="file-check"></i>
        <i data-lucide="list-checks"></i>
      </div>
    </div>
  </div>
</section>

<!-- ===== 10 · 算力数据 · S06 KPI Tower ===== -->
<section class="slide" data-layout="S06" data-animate="measure-up">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">未来规划 · Plan</div>
      <div class="r">10 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
      <div class="t-meta">PLAN · 软件部门专属 AI 算力</div>
      <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">一张卡的再分配</h2>
      <p class="lead" style="font-weight:300;max-width:60ch">机房 1000 张 GPU 卡，按调用量动态扩缩容——不是买新卡，是重新分配。</p>
    </div>
    <div class="bar-towers" style="margin-top:3vh">
      <div class="bar-tower">
        <div class="cap"><i data-lucide="layout-grid"></i></div>
        <div style="display:flex;flex-direction:column;gap:.4vh;margin:1vh 0 1.2vh">
          <span class="num-mega">5</span>
          <span class="tower-lbl">现状 · 各部均分</span>
        </div>
        <div class="body-block" style="height:16vh;background:var(--grey-2);min-height:0"></div>
      </div>
      <div class="bar-tower">
        <div class="cap"><i data-lucide="code"></i></div>
        <div style="display:flex;flex-direction:column;gap:.4vh;margin:1vh 0 1.2vh">
          <span class="num-mega" style="color:var(--accent)">10</span>
          <span class="tower-lbl">软件部 · 5→10 张</span>
        </div>
        <div class="body-block" style="height:32vh;background:var(--accent);min-height:0"></div>
      </div>
      <div class="bar-tower">
        <div class="cap"><i data-lucide="cpu"></i></div>
        <div style="display:flex;flex-direction:column;gap:.4vh;margin:1vh 0 1.2vh">
          <span class="num-mega">8</span>
          <span class="tower-lbl">硬件部 · 5→8 张</span>
        </div>
        <div class="body-block" style="height:26vh;background:var(--grey-3);min-height:0"></div>
      </div>
      <div class="bar-tower">
        <div class="cap"><i data-lucide="users"></i></div>
        <div style="display:flex;flex-direction:column;gap:.4vh;margin:1vh 0 1.2vh">
          <span class="num-mega">2</span>
          <span class="tower-lbl">行政部 · 5→2 张</span>
        </div>
        <div class="body-block" style="height:7vh;background:var(--grey-3);min-height:0"></div>
      </div>
    </div>
    <div class="t-meta" style="color:var(--text-helper);margin-top:2vh">GLM 5.2 × 37 · DeepSeek V × 50 · Kimi × 15 —— 记忆跟模型走，不跟卡走。</div>
  </div>
</section>

<!-- ===== 11 · 为什么是现在 · S18 Why Now ===== -->
<section class="slide" data-layout="S18" data-animate="why-now">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">未来规划 · Why Now</div>
      <div class="r">11 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
      <div class="t-meta">WHY NOW · 三个理由</div>
      <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">为什么是现在</h2>
    </div>
    <div data-anim="up" class="why-now-grid">
      <div class="why-col">
        <div style="display:flex;flex-direction:column;gap:1vh">
          <span class="t-cat" style="color:var(--text-helper)">01 · 效率</span>
          <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.5vw);color:var(--text-primary)">算力在争抢</h3>
          <p class="body">共享池里，各部门抢同一批实例——晚上挂着跑任务，早上看结果。</p>
        </div>
        <div class="why-num-bottom">01</div>
      </div>
      <div class="why-col">
        <div style="display:flex;flex-direction:column;gap:1vh">
          <span class="t-cat" style="color:var(--text-helper)">02 · 记忆</span>
          <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.5vw);color:var(--text-primary)">记忆在流失</h3>
          <p class="body">硬件、软件、行政的问题混进同一批模型，无法形成部门级知识沉淀。</p>
        </div>
        <div class="why-num-bottom">02</div>
      </div>
      <div class="why-col">
        <div style="display:flex;flex-direction:column;gap:1vh">
          <span class="t-cat" style="color:var(--accent)">03 · 落地</span>
          <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.5vw);color:var(--text-primary)">落地很简单</h3>
          <p class="body">vLLM 改参数重启即可，停机 5–15 分钟；K8s 平台可滚动更新。</p>
        </div>
        <div class="why-num-bottom" style="color:var(--accent)">03</div>
      </div>
    </div>
    <div class="t-meta" style="color:var(--text-helper);margin-top:2vh">下一步：调研方案 → 论证报告 → 推动硬件申请。</div>
  </div>
</section>

<!-- ===== 12 · 知识体系 · S17 System Diagram ===== -->
<section class="slide" data-layout="S17" data-animate="system-diagram">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">终极展望 · Vision</div>
      <div class="r">12 / 14</div>
    </div>
    <div data-anim="line" style="display:flex;flex-direction:column;gap:1.2vh">
      <div class="t-meta">VISION · 层级模型架构</div>
      <h2 style="font-family:var(--sans),var(--sans-zh);font-weight:200;font-size:min(6.4vw,11.2vh);line-height:1;letter-spacing:-.03em;color:var(--text-primary)">让知识留在团队里</h2>
    </div>
    <div data-anim="up" class="system-diagram">
      <div style="display:grid;grid-template-columns:2fr 3fr;gap:2vw;min-height:0">
        <div style="display:flex;flex-direction:column;gap:1.6vh;justify-content:center">
          <span class="t-cat" style="color:var(--text-helper)">层级模型 · 三层知识体系</span>
          <p class="body-sm">类比公司管理架构：部门模型蒸馏本部门知识，CEO 模型统筹全局，经验沉淀为全员资产。</p>
          <p class="body-sm">硬件：原理图评审预判温度 / 电容 / 激光功率检测；软件：新 DAC SPI 芯片，秒查历史项目代码。</p>
        </div>
        <div style="display:flex;align-items:center;justify-content:center;min-height:0">
          <svg viewBox="0 0 400 400" style="height:48vh;max-height:100%">
            <circle cx="200" cy="200" r="182" fill="none" stroke="var(--border-strong)" stroke-width="1"/>
            <circle cx="200" cy="200" r="130" fill="none" stroke="var(--ink)" stroke-width="1.2"/>
            <circle cx="200" cy="200" r="76" fill="var(--accent)" opacity="0.92"/>
          </svg>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2vw;border-top:1px solid var(--border-subtle);padding-top:2vh">
        <div class="sys-label">
          <span class="t-meta">内核 · 部门专属模型</span>
          <p class="body-sm">软件 / 硬件 / 机械 / 算法 / 行政——各自蒸馏本部门的踩坑与经验。</p>
        </div>
        <div class="sys-label">
          <span class="t-meta">中层 · CEO 统筹模型</span>
          <p class="body-sm">统筹、蒸馏五个部门模型的输出；跨部门问题秒答。</p>
        </div>
        <div class="sys-label">
          <span class="t-meta">外层 · 团队每个人</span>
          <p class="body-sm">知识不再依赖个人——新人快速融入，老员工走了知识不带走。</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== 13 · 金句 · S09 Dot Matrix ===== -->
<section class="slide" data-layout="S09" data-animate="statement">
  <div class="canvas-card">
    <div class="chrome-min">
      <div class="l">终极展望 · Credo</div>
      <div class="r">13 / 14</div>
    </div>
    <span class="dot-mat" style="position:absolute;right:0;top:0;width:32vw;height:28vh"></span>
    <span class="ring-mat" style="position:absolute;left:5vw;bottom:8vh;width:15vw;height:15vw"></span>
    <div style="flex:1;padding:0;display:grid;grid-template-rows:auto 1fr auto;gap:3vh;position:relative;z-index:1">
      <div data-anim="line" class="t-meta">CREDO · 最想说的一句话</div>
      <h1 class="h-statement" data-anim>“经验属于团队，<br>不属于某一个人。”</h1>
      <div data-anim style="display:flex;flex-direction:column;gap:1.2vh;max-width:60ch">
        <p class="body-sm">老员工走了，知识不带走；新人来了，不用口口相传——这就是层级模型的终点。</p>
        <span class="stmt-anchor">— Vision · 2027</span>
      </div>
    </div>
  </div>
</section>

<!-- ===== 14 · 收尾 · SWISS-CLOSING-ASCII ===== -->
<section class="slide split" data-layout="SWISS-CLOSING-ASCII" data-animate="split-statement">
  <div class="canvas-card">
    <div class="split-half">
      <div class="half b-accent" style="padding:5.6vh 3.6vw 4.4vh;justify-content:space-between;position:relative;overflow:hidden">
        <canvas class="ascii-bg" aria-hidden="true"></canvas>
        <div class="chrome-min" style="margin-bottom:0;position:relative;z-index:1">
          <div class="l">14 / 14</div>
          <div class="r">CLOSING</div>
        </div>
        <div data-anim="manifesto" style="display:flex;flex-direction:column;gap:2vh;position:relative;z-index:1">
          <div class="t-meta" style="color:rgba(255,255,255,.78);letter-spacing:.22em;margin-bottom:1.6vh">MANIFESTO</div>
          <h2 style="font-family:var(--sans),var(--sans-zh);font-size:min(8vw,14vh);line-height:.96;letter-spacing:-.025em;font-weight:200;color:#fff">让知识留下来，<br>团队整体<span style="font-style:italic;font-weight:300">变强</span>。</h2>
          <div style="font-family:var(--sans-zh),var(--sans);font-size:max(14px,1vw);line-height:1.6;color:rgba(255,255,255,.82);font-weight:400;max-width:36ch;margin-top:1.4vh">部门专属算力 + 层级模型——明年，见行动。</div>
        </div>
        <div data-anim="signature" style="display:flex;justify-content:space-between;align-items:end;border-top:1px solid rgba(255,255,255,.22);padding-top:2vh;position:relative;z-index:1">
          <div class="t-meta" style="color:rgba(255,255,255,.62)">嘉伟 · 软件部</div>
          <div class="t-meta" style="color:rgba(255,255,255,.62)">26.12</div>
        </div>
      </div>
      <div class="half" style="padding:5.6vh 3.6vw 4.4vh;justify-content:space-between">
        <div class="chrome-min">
          <div class="l">TAKEAWAYS</div>
          <div class="r">03 RULES</div>
        </div>
        <div data-anim="rules" style="display:flex;flex-direction:column;gap:0">
          <div style="display:grid;grid-template-columns:auto 1fr;gap:2vw;align-items:start;padding:2.6vh 0;border-top:1px solid var(--border-subtle)">
            <div style="font-family:var(--sans);font-weight:200;font-size:min(4.4vw,7.8vh);line-height:.9;color:var(--text-primary)">01</div>
            <div>
              <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.8vw);line-height:1.2;letter-spacing:-.015em;color:var(--text-primary);margin-bottom:1vh">AI 直接改图</h3>
              <p style="font-family:var(--sans-zh),var(--sans);font-size:max(16px,.94vw);line-height:1.6;color:var(--text-secondary);font-weight:400">一句需求，工程图片直接改好——能力边界比想象更大。</p>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:auto 1fr;gap:2vw;align-items:start;padding:2.6vh 0;border-top:1px solid var(--border-subtle)">
            <div style="font-family:var(--sans);font-weight:200;font-size:min(4.4vw,7.8vh);line-height:.9;color:var(--text-primary)">02</div>
            <div>
              <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.8vw);line-height:1.2;letter-spacing:-.015em;color:var(--text-primary);margin-bottom:1vh">格式交给工具</h3>
              <p style="font-family:var(--sans-zh),var(--sans);font-size:max(16px,.94vw);line-height:1.6;color:var(--text-secondary);font-weight:400">网页表单一键生成格式锁死的 Word，想错都错不了。</p>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:auto 1fr;gap:2vw;align-items:start;padding:2.6vh 0;border-top:1px solid var(--border-subtle);border-bottom:2px solid var(--accent)">
            <div style="font-family:var(--sans);font-weight:200;font-size:min(4.4vw,7.8vh);line-height:.9;color:var(--accent)">03</div>
            <div>
              <h3 style="font-family:var(--sans),var(--sans-zh);font-weight:400;font-size:max(18px,1.8vw);line-height:1.2;letter-spacing:-.015em;color:var(--accent);margin-bottom:1vh">部门专属算力</h3>
              <p style="font-family:var(--sans-zh),var(--sans);font-size:max(16px,.94vw);line-height:1.6;color:var(--text-secondary);font-weight:400">记忆跟模型走，不跟卡走——经验属于团队。</p>
            </div>
          </div>
        </div>
        <div data-anim="foot" class="t-meta" style="color:var(--text-helper);text-align:right">→ 完 · END OF ANNUAL REVIEW</div>
      </div>
    </div>
  </div>
</section>
`;

/* 4. 拼装：替换 SLIDES_HERE 注释与示例区，保留后面的脚本 */
const a = html.indexOf("<!-- SLIDES_HERE");
const b = html.indexOf('<div id="nav">');
if (a < 0 || b < 0) throw new Error("template markers not found");
html = html.slice(0, a) + slides + "\n</div>\n\n" + html.slice(b);

fs.writeFileSync(OUT, html);
console.log("index.html written:", OUT, "|", html.length, "bytes");
console.log("必填残留:", (html.match(/必填/g) || []).length);
console.log("slide 数:", (html.match(/<section class="slide/g) || []).length);
console.log("data-layout:", [...html.matchAll(/data-layout="([^"]+)"/g)].map(m => m[1]).join(","));
console.log("data-anim 数:", (html.match(/data-anim/g) || []).length);