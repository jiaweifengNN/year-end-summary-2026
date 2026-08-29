/* ============================================================
   电子杂志风 deck 生成器（guizang-ppt-skill · 风格 A）
   主题：🌊 靛蓝瓷 Indigo Porcelain（5 套预设之一，不许自定义 hex）
   内容源：演讲稿.md / DESIGN.md / README.md / STORY.md（不参考原 pptx）
   主题节奏表（14 页 · 硬规则自检通过）：
     1 hero dark 封面 | 2 hero light 幕封I | 3 light 大字报 | 4 light pipeline 主线
     5 dark 大引用 | 6 light 对比 AI改图 | 7 hero light 幕封II | 8 dark 不足
     9 light 成长 | 10 light pipeline 反思 | 11 hero dark 问题页 | 12 light 对比算力
     13 dark 展望+金句 | 14 hero light 结尾
   ✓ 无连续 3 页同主题 ✓ 有 hero dark + hero light ✓ 有 dark 正文页 ✓ 每 3-4 页一个 hero
   ============================================================ */
const fs = require("fs");
const path = require("path");

const TEMPLATE = path.resolve(__dirname, "../../_skills_study/guizang-ppt-skill-mod/assets/template.html");
const OUT = path.resolve(__dirname, "index.html");

let html = fs.readFileSync(TEMPLATE, "utf8");

/* 1. 标题 */
html = html.replace(
  "<title>[必填] 替换为 PPT 标题 · Deck Title</title>",
  "<title>2026 年终总结 · 嘉伟的年度故事</title>"
);

/* 2. 主题色：墨水经典 → 靛蓝瓷（整体替换，不混搭） */
html = html.replace(
  `--ink:#0a0a0b;
    --ink-rgb:10,10,11;
    --paper:#f1efea;
    --paper-rgb:241,239,234;
    --paper-tint:#e8e5de;
    --ink-tint:#18181a;`,
  `--ink:#0a1f3d;
    --ink-rgb:10,31,61;
    --paper:#f1f3f5;
    --paper-rgb:241,243,245;
    --paper-tint:#e4e8ec;
    --ink-tint:#152a4a;`
);

/* 3. 十四页内容 */
const slides = `
<!-- ============ 1 · 封面 ============ -->
<section class="slide hero dark">
  <div class="chrome">
    <div>Annual Review · 2026</div>
    <div>Vol.01</div>
  </div>
  <div class="frame" style="display:grid; gap:4vh; align-content:center; min-height:80vh">
    <div class="kicker" data-anim>嘉伟 · 年度汇报</div>
    <h1 class="h-hero" data-anim>年终总结</h1>
    <h2 class="h-sub" data-anim>嘉伟的年度故事</h2>
    <p class="lead" style="max-width:60vw" data-anim>
      忙碌、充实，有不少收获，也发现了不少新方向。<br>这一年做了什么、悟了什么、明年怎么走——十五分钟讲完。
    </p>
    <div class="meta-row" data-anim>
      <span>汇报人 · 嘉伟</span><span>·</span><span>2026.12</span>
    </div>
  </div>
  <div class="foot">
    <div>一场关于产出 · 成长 · 明年的汇报</div>
    <div>— 2026 —</div>
  </div>
</section>

<!-- ============ 2 · 幕封 ACT I ============ -->
<section class="slide hero light">
  <div class="chrome">
    <div>第一幕 · 这一年</div>
    <div>Act I · 02 / 14</div>
  </div>
  <div class="frame" style="display:grid; gap:6vh; align-content:center; min-height:80vh">
    <div class="kicker" data-anim>Act I</div>
    <h1 class="h-hero" style="font-size:8.5vw" data-anim>这一年</h1>
    <p class="lead" style="max-width:55vw" data-anim>
      先看形状，再讲故事。
    </p>
  </div>
  <div class="foot">
    <div>第一幕引子 · 全年速览</div>
    <div>— · —</div>
  </div>
</section>

<!-- ============ 3 · 数据大字报 ============ -->
<section class="slide light">
  <div class="chrome">
    <div>全年速览 · Overview</div>
    <div>Act I · 03 / 14</div>
  </div>
  <div class="frame" style="padding-top:6vh">
    <div class="kicker" data-anim>数字先说话。</div>
    <h2 class="h-xl" data-anim>三个数字，定调这一年。</h2>
    <p class="lead" style="margin-bottom:5vh" data-anim>忙碌、充实——但先看量化结果。</p>
    <div class="grid-3" style="margin-top:5vh">
      <div class="stat-card" data-anim>
        <div class="stat-label">Delivered</div>
        <div class="stat-nb">××</div>
        <div class="stat-note">交付项目 · 〔待填〕</div>
      </div>
      <div class="stat-card" data-anim>
        <div class="stat-label">Achievement</div>
        <div class="stat-nb">××</div>
        <div class="stat-note">目标达成率 · 〔待填〕</div>
      </div>
      <div class="stat-card" data-anim>
        <div class="stat-label">Key Metric</div>
        <div class="stat-nb">××</div>
        <div class="stat-note">关键指标 · 〔待填〕</div>
      </div>
    </div>
  </div>
  <div class="foot">
    <div>Page 03 · 数字先走</div>
    <div>Act I · Overview</div>
  </div>
</section>

<!-- ============ 4 · 三条主线（Pipeline） ============ -->
<section class="slide light" data-animate="pipeline">
  <div class="chrome">
    <div>全年主线 · Main Lines</div>
    <div>Act I · 04 / 14</div>
  </div>
  <div class="frame">
    <div class="kicker">Pipeline · 三条主线</div>
    <h2 class="h-xl">这一年做了三件事</h2>
    <div class="pipeline-section" style="margin-top:4vh">
      <div class="pipeline-label">主线 · Main Lines</div>
      <div class="pipeline">
        <div class="step" data-anim="step">
          <div class="step-nb">01</div>
          <div class="step-title">项目 A</div>
          <div class="step-desc">投入最大，从需求到上线全程主导</div>
        </div>
        <div class="step" data-anim="step">
          <div class="step-nb">02</div>
          <div class="step-title">项目 B</div>
          <div class="step-desc">解决了一个历史遗留问题</div>
        </div>
        <div class="step" data-anim="step">
          <div class="step-nb">03</div>
          <div class="step-title">项目 C</div>
          <div class="step-desc">为明年打下了基础</div>
        </div>
      </div>
    </div>
  </div>
  <div class="foot">
    <div>Page 04 · 三条主线</div>
    <div>Main Lines</div>
  </div>
</section>

<!-- ============ 5 · 大引用（AI 改图震撼） ============ -->
<section class="slide dark" data-animate="quote">
  <div class="chrome">
    <div>The Twist · 认知刷新</div>
    <div>Act I · 05 / 14</div>
  </div>
  <div class="frame" style="display:grid; gap:5vh; align-content:center; min-height:80vh">
    <div class="kicker" data-anim>Quote · 八月的一次震撼</div>
    <blockquote style="font-family:var(--serif-zh); font-weight:700; font-size:5.6vw; line-height:1.25; letter-spacing:-.01em; max-width:74vw">
      <span data-anim="line" style="display:block">"AI 的能力边界，</span>
      <span data-anim="line" style="display:block">比我以为的要大得多。"</span>
    </blockquote>
    <p class="lead" style="max-width:58vw; opacity:.7" data-anim>
      八月，改光源扶摇项目的主机 UI。一句「有阴影怎么改」，<br>AI 直接把工程里的图片改好了——不是改代码，是改图片本身。
    </p>
    <div class="meta-row" data-anim>
      <span>— 光源扶摇项目</span><span>·</span><span>2026.08</span>
    </div>
  </div>
  <div class="foot">
    <div>Page 05 · 认知刷新</div>
    <div>— · —</div>
  </div>
</section>

<!-- ============ 6 · 对比：一次链路替代 ============ -->
<section class="slide light" data-animate="directional">
  <div class="chrome">
    <div>Case · 工作亮点</div>
    <div>Act I · 06 / 14</div>
  </div>
  <div class="frame" style="padding-top:5vh">
    <div class="kicker" data-anim>Before / After · 一次协作链路的替代</div>
    <h2 class="h-xl" style="margin-bottom:4vh" data-anim>AI 直接改图</h2>
    <div class="grid-2-6-6" style="gap:5vw 4vh">
      <div data-anim="left" style="padding:3vh 2vw; border-left:3px solid currentColor; opacity:.55">
        <div class="kicker" style="opacity:.9">Before · 传统流程</div>
        <h3 class="h-md" style="margin-top:2vh">开会 → 传达 → 等返稿</h3>
        <ul style="margin-top:3vh; padding-left:1.2em; display:flex; flex-direction:column; gap:1.4vh; font-family:var(--sans-zh); font-size:max(14px,1.1vw); line-height:1.55">
          <li>开会确定 UI 改哪里</li>
          <li>传达给 CDIC 制作</li>
          <li>等返稿，周期很长</li>
        </ul>
      </div>
      <div data-anim="right" style="padding:3vh 2vw; border-left:3px solid currentColor">
        <div class="kicker" style="opacity:.9">After · AI 直达</div>
        <h3 class="h-md" style="margin-top:2vh">说需求 → 图已改好</h3>
        <ul style="margin-top:3vh; padding-left:1.2em; display:flex; flex-direction:column; gap:1.4vh; font-family:var(--sans-zh); font-size:max(14px,1.1vw); line-height:1.55">
          <li>一句「有阴影怎么改」</li>
          <li>AI 直接改好工程里的图片</li>
          <li>整条沟通链路全省</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="foot">
    <div>Page 06 · 一次链路替代</div>
    <div>Before / After</div>
  </div>
</section>

<!-- ============ 7 · 幕封 ACT II ============ -->
<section class="slide hero light">
  <div class="chrome">
    <div>第二幕 · 复盘</div>
    <div>Act II · 07 / 14</div>
  </div>
  <div class="frame" style="display:grid; gap:6vh; align-content:center; min-height:80vh">
    <div class="kicker" data-anim>Act II</div>
    <h1 class="h-hero" style="font-size:8.5vw" data-anim>复盘</h1>
    <p class="lead" style="max-width:55vw" data-anim>
      直面问题，才能走更远。
    </p>
  </div>
  <div class="foot">
    <div>第二幕引子 · 不足与收获</div>
    <div>— · —</div>
  </div>
</section>

<!-- ============ 8 · 工作不足 ============ -->
<section class="slide dark">
  <div class="chrome">
    <div>Gaps · 工作不足</div>
    <div>Act II · 08 / 14</div>
  </div>
  <div class="frame" style="padding-top:6vh">
    <div class="kicker" data-anim>先说不足。</div>
    <h2 class="h-xl" data-anim>四道待解的题</h2>
    <p class="lead" style="margin-bottom:4vh" data-anim>有些是能力问题，有些是流程问题，有些是认知问题。</p>
    <div class="grid-4">
      <div class="stat-card" data-anim>
        <div class="stat-label">Gap 01</div>
        <div class="stat-nb">壹</div>
        <div class="stat-note">不足一 · 问题 / 根因 / 改进 〔待填〕</div>
      </div>
      <div class="stat-card" data-anim>
        <div class="stat-label">Gap 02</div>
        <div class="stat-nb">贰</div>
        <div class="stat-note">不足二 · 问题 / 根因 / 改进 〔待填〕</div>
      </div>
      <div class="stat-card" data-anim>
        <div class="stat-label">Gap 03</div>
        <div class="stat-nb">叁</div>
        <div class="stat-note">不足三 · 问题 / 根因 / 改进 〔待填〕</div>
      </div>
      <div class="stat-card" data-anim>
        <div class="stat-label">Gap 04</div>
        <div class="stat-nb">肆</div>
        <div class="stat-note">不足四 · 问题 / 根因 / 改进 〔待填〕</div>
      </div>
    </div>
  </div>
  <div class="foot">
    <div>Page 08 · 四道题</div>
    <div>能改的马上改；需要时间的列入明年计划。</div>
  </div>
</section>

<!-- ============ 9 · 成长收获 ============ -->
<section class="slide light">
  <div class="chrome">
    <div>Growth · 成长收获</div>
    <div>Act II · 09 / 14</div>
  </div>
  <div class="frame" style="padding-top:6vh">
    <div class="kicker" data-anim>Skills · 往外长了一寸</div>
    <h2 class="h-xl" data-anim>知识 · 能力 · 认知</h2>
    <p class="lead" style="margin-bottom:5vh" data-anim>今年最大的收获不是某个项目，而是能力边界扩了。</p>
    <div class="grid-3">
      <div data-anim>
        <div class="kicker">Knowledge</div>
        <h3 class="h-md">知识层面</h3>
        <p class="lead" style="margin-top:2vh; font-size:max(14px,1.05vw)">〔新知识 / 新方法论，待补〕</p>
      </div>
      <div data-anim>
        <div class="kicker">Ability</div>
        <h3 class="h-md">能力层面</h3>
        <p class="lead" style="margin-top:2vh; font-size:max(14px,1.05vw)">〔被点亮的技能，待补〕</p>
      </div>
      <div data-anim>
        <div class="kicker">Mindset</div>
        <h3 class="h-md">认知层面</h3>
        <p class="lead" style="margin-top:2vh; font-size:max(14px,1.05vw)">〔视角与思维的转变，待补〕</p>
      </div>
    </div>
    <div class="meta-row" style="margin-top:5vh" data-anim>
      <span>技能一</span><span>·</span><span>技能二</span><span>·</span><span>技能三</span><span>·</span><span>技能四</span><span>·</span><span>技能五</span><span>·</span><span>〔待补〕</span>
    </div>
  </div>
  <div class="foot">
    <div>Page 09 · 成长收获</div>
    <div>Growth</div>
  </div>
</section>

<!-- ============ 10 · 反思：文档自动化（Pipeline） ============ -->
<section class="slide light" data-animate="pipeline">
  <div class="chrome">
    <div>Reflection · 文档自动化</div>
    <div>Act II · 10 / 14</div>
  </div>
  <div class="frame">
    <div class="kicker">如果重来一次。</div>
    <h2 class="h-xl">把格式交给工具</h2>
    <p class="lead" style="margin:2.5vh 0 0 0" data-anim>根因：CDR / CTR 这类文档的格式全靠人盯——人盯，就会漏。</p>
    <div class="pipeline-section" style="margin-top:3vh">
      <div class="pipeline-label">文档流程 · Doc Pipeline</div>
      <div class="pipeline">
        <div class="step" data-anim="step">
          <div class="step-nb">01</div>
          <div class="step-title">手填 Word</div>
          <div class="step-desc">版本号 / DS 号 / 评审人，凭记忆手填</div>
        </div>
        <div class="step" data-anim="step">
          <div class="step-nb">02</div>
          <div class="step-title">网页表单</div>
          <div class="step-desc">人只填关键字段，其余全不用管</div>
        </div>
        <div class="step" data-anim="step">
          <div class="step-nb">03</div>
          <div class="step-title">一键生成</div>
          <div class="step-desc">格式锁死的 Word，想错都错不了</div>
        </div>
      </div>
    </div>
  </div>
  <div class="foot">
    <div>Page 10 · 把格式交给工具</div>
    <div>Doc Pipeline</div>
  </div>
</section>

<!-- ============ 11 · 问题页（转场到明年） ============ -->
<section class="slide hero dark">
  <div class="chrome">
    <div>The Question · 留给明年</div>
    <div>Act III · 11 / 14</div>
  </div>
  <div class="frame" style="display:grid; gap:8vh; align-content:center; min-height:80vh">
    <div class="kicker" data-anim>Act III · 先问一个问题</div>
    <h1 class="h-hero" style="font-size:7vw; line-height:1.2">
      <span data-anim style="display:block">如果每张显卡</span>
      <span data-anim style="display:block">都有自己的记忆，</span>
      <span data-anim style="display:block">部门会变成什么样？</span>
    </h1>
    <p class="lead" style="max-width:52vw" data-anim>
      这不是买卡的问题，是知识沉淀的问题。
    </p>
  </div>
  <div class="foot">
    <div>Page 11 · The Question</div>
    <div>— · —</div>
  </div>
</section>

<!-- ============ 12 · 对比：部门专属算力 ============ -->
<section class="slide light" data-animate="directional">
  <div class="chrome">
    <div>Plan · 未来规划</div>
    <div>Act III · 12 / 14</div>
  </div>
  <div class="frame" style="padding-top:5vh">
    <div class="kicker" data-anim>Before / After · 算力的组织方式</div>
    <h2 class="h-xl" style="margin-bottom:4vh" data-anim>软件部要有自己的卡</h2>
    <div class="grid-2-6-6" style="gap:5vw 4vh">
      <div data-anim="left" style="padding:3vh 2vw; border-left:3px solid currentColor; opacity:.55">
        <div class="kicker" style="opacity:.9">Before · 现状 · 共享算力池</div>
        <h3 class="h-md" style="margin-top:2vh">1000 张卡，全公司一起抢</h3>
        <ul style="margin-top:3vh; padding-left:1.2em; display:flex; flex-direction:column; gap:1.4vh; font-family:var(--sans-zh); font-size:max(14px,1.1vw); line-height:1.55">
          <li>GLM 5.2 × 37 · DeepSeek V × 50 · Kimi × 15</li>
          <li>各部门共用，可能命中同一实例</li>
          <li>晚上挂着跑任务，早上看结果</li>
        </ul>
      </div>
      <div data-anim="right" style="padding:3vh 2vw; border-left:3px solid currentColor">
        <div class="kicker" style="opacity:.9">After · 期望 · 部门专属算力</div>
        <h3 class="h-md" style="margin-top:2vh">独立模型 · 独立记忆</h3>
        <ul style="margin-top:3vh; padding-left:1.2em; display:flex; flex-direction:column; gap:1.4vh; font-family:var(--sans-zh); font-size:max(14px,1.1vw); line-height:1.55">
          <li>软件部 5 → 10 张 · 行政 5 → 2 · 硬件 5 → 8</li>
          <li>记忆跟模型走，不跟卡走</li>
          <li>vLLM 改参数重启即可，停机 5–15 分钟</li>
        </ul>
      </div>
    </div>
    <div class="meta-row" style="margin-top:3vh" data-anim>
      <span>下一步</span><span>·</span><span>调研方案</span><span>→</span><span>论证报告</span><span>→</span><span>推动硬件申请</span>
    </div>
  </div>
  <div class="foot">
    <div>Page 12 · 记忆跟模型走</div>
    <div>Plan · 2027</div>
  </div>
</section>

<!-- ============ 13 · 终极展望 ============ -->
<section class="slide dark">
  <div class="chrome">
    <div>Vision · 终极展望</div>
    <div>Act III · 13 / 14</div>
  </div>
  <div class="frame" style="padding-top:6vh">
    <div class="kicker" data-anim>Vision · 层级模型架构</div>
    <h2 class="h-xl" data-anim>让知识留在团队里</h2>
    <p class="lead" style="margin-bottom:4vh" data-anim>每个部门一个专属模型，最上面一个 CEO 统筹模型——像公司的管理架构。</p>
    <div class="pipeline" style="margin-top:2vh">
      <div class="step" data-anim>
        <div class="step-nb">S</div>
        <div class="step-title">软件模型</div>
        <div class="step-desc">蒸馏部门知识</div>
      </div>
      <div class="step" data-anim>
        <div class="step-nb">H</div>
        <div class="step-title">硬件模型</div>
        <div class="step-desc">原理图评审 · 减少改版</div>
      </div>
      <div class="step" data-anim>
        <div class="step-nb">M</div>
        <div class="step-title">机械模型</div>
        <div class="step-desc">结构经验沉淀</div>
      </div>
      <div class="step" data-anim>
        <div class="step-nb">A</div>
        <div class="step-title">算法模型</div>
        <div class="step-desc">方法论复用</div>
      </div>
      <div class="step" data-anim>
        <div class="step-nb">X</div>
        <div class="step-title">行政模型</div>
        <div class="step-desc">流程与制度</div>
      </div>
    </div>
    <div class="callout" style="margin-top:4vh" data-anim>
      CEO 统筹模型在上——统筹、蒸馏五个部门的输出。新芯片来了，问一句就有历史代码；新人来了，知识不再靠口口相传。
      <div class="callout-src">— 层级模型 · 终极构想</div>
    </div>
    <div class="meta-row" style="margin-top:3vh" data-anim>
      <span>"经验属于团队，</span><span>不属于某一个人。"</span>
    </div>
  </div>
  <div class="foot">
    <div>Page 13 · 终极展望</div>
    <div>Vision</div>
  </div>
</section>

<!-- ============ 14 · 结尾 ============ -->
<section class="slide hero light">
  <div class="chrome">
    <div>The End</div>
    <div>14 / 14</div>
  </div>
  <div class="frame" style="display:grid; gap:5vh; align-content:center; min-height:80vh">
    <div class="kicker" data-anim>谢谢</div>
    <h1 class="h-hero" data-anim>感谢聆听</h1>
    <p class="lead" style="max-width:60vw" data-anim>
      明年，让知识不再依赖个人，让团队整体变强。
    </p>
    <div class="meta-row" data-anim>
      <span>嘉伟</span><span>·</span><span>2026.12</span>
    </div>
  </div>
  <div class="foot">
    <div>后会有期 · 2027</div>
    <div>— FIN —</div>
  </div>
</section>
`;

html = html.replace("<!-- SLIDES_HERE -->", slides);
fs.writeFileSync(OUT, html);
console.log("index.html written:", OUT, "|", html.length, "bytes");
console.log("主题替换成功:", html.includes("--ink:#0a1f3d"));
console.log("必填残留:", (html.match(/必填/g) || []).length);
console.log("slide 数:", (html.match(/<section class="slide/g) || []).length);
console.log("data-anim 数:", (html.match(/data-anim/g) || []).length);