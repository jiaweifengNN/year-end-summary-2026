/* 把 deck 截图封装成 16:9 pptx，每页全幅贴图 + 演讲者备注
   用法: node build_pptx.js <deck-name>
   例: node build_pptx.js magazine
       node build_pptx.js swiss  */
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");

const deck = process.argv[2] || "magazine";
const deckDir = path.resolve(__dirname, "..", deck);
const shotsDir = path.join(deckDir, "shots");
const outPath = path.join(deckDir, `2026年终总结_${deck === "magazine" ? "电子杂志版" : "瑞士国际主义版"}.pptx`);

// ── 演讲稿段落（按演讲稿.md 第1-10页提取，用作演讲者备注）──
const NOTES = {
  page1: `各位好，我是嘉伟。2026年，用一句话概括——忙碌、充实、有不少收获，也发现了不少新方向。今天花十五分钟，跟大家聊聊这一年。`,
  page2: `今年全年，我交付了多个项目，目标达成率稳定，关键指标达标。核心工作集中在三个方面。其中项目A是今年投入最大的，从需求到上线全程主导；项目B解决了一个历史遗留问题；项目C为明年打下了基础。整体来看，今年的产出对得起投入，但也有一些值得复盘的地方，接下来细说。`,
  page3: `今年有三个亮点，先说最让我震撼的一个。第一，AI直接改UI图片。8月份改光源扶摇项目的主机UI界面，有个图片显示有阴影。正常流程是开会确定改哪里，传达给CDIC，等他们返稿——周期很长。结果我跟AI说了一句"有阴影要怎么改"，它直接把工程里的图片改好了。不是改代码，是改图片本身。整条CDIC协作链路AI全替代了。三个亮点的共同点：都不是靠堆人堆出来的，是靠方法和技术手段提效。`,
  page4: `直面问题，才能走更远。今年有四个不足。这四条里，有些是能力问题，有些是流程问题，有些是认知问题。能改的马上改，需要时间的列入明年计划。`,
  page5: `今年最大的收获不是某个项目，而是能力边界扩了。技术上，新掌握了多项技能。认知上，最大的转变是从"靠人"到"靠工具"。今年加了多个新技能点，也换了一种看问题的方式。`,
  page6: `四个季度，四个里程碑。每个季度都有一个关键词，串起来就是一条成长曲线。`,
  page7: `反思比总结更重要。三个问题，坦率回答。第一，做对了什么？第二，踩了什么坑？文档编写。我们经常写CDR、CTR这种Word文档，版本号、DS号、评审人这些信息全是手动填的，人手填就会出错。根因是格式全靠人盯，人盯就会漏。第三，如果重来一次？做一个网页表单模板，填完一键生成格式锁死的Word文档。格式问题不该靠人盯，应该靠工具锁死。`,
  page8: `先说一个痛点。现在公司所有人共用一套AI算力——机房里大约1000张卡，跑着GLM、DeepSeek、Kimi等模型实例。优点是卡利用率高，但缺点也很明显：第一，很卡，经常晚上挂着第二天早上来看结果；第二，记忆混杂，所有部门的问题都混到同一个模型里。我的期望是：在同一机房里，给不同部门分独立的卡和独立的模型实例。模型扩缩容技术上完全可行，改个参数重启就行，停机5到15分钟。底部三条行动项：调研方案、撰写论证报告、推动硬件申请。`,
  page9: `终极目标是层级模型架构。类似公司的管理架构：每个部门有一个专属模型，相当于部门领导，蒸馏本部门的知识；最上面还有一个CEO统筹模型。举两个场景：硬件场景，工程师画完原理图丢给硬件部专属模型审，模型基于历史积累直接预判问题；软件场景，新原理图上有陌生芯片，打开软件部专属模型一问，之前哪个项目用过、代码在哪、踩过什么坑，秒出答案。核心理念：改版经验和踩坑教训不应该只存在于某一个人的脑子里。沉淀进模型，团队里每个人都能拥有全部知识。新人来了不用到处问人，老员工走了知识不会带走。`,
  page10: `总结一下。今年做了多个项目，踩了几个坑，长了多个技能点。明年最想推动的是部门专属AI算力和层级模型架构——让知识不再依赖个人，让团队整体变强。感谢聆听。`,
};

// ── 幻灯片 → 演讲稿备注映射 ──
// magazine: 14页
const MAGAZINE_MAP = [
  NOTES.page1,  // 1. 封面
  NOTES.page2,  // 2. 这一年(概览过渡)
  NOTES.page2,  // 3. 三个数字(总结数据)
  NOTES.page2,  // 4. 三件事(总结内容)
  NOTES.page3,  // 5. Quote(AI改图震撼)
  NOTES.page3,  // 6. AI直接改图(亮点详述)
  NOTES.page4,  // 7. 复盘(不足引入)
  NOTES.page4,  // 8. 四道题(不足列表)
  NOTES.page5,  // 9. 知识能力认知(成长)
  NOTES.page7,  // 10. 格式交工具(反思-文档自动化)
  NOTES.page8,  // 11. 显卡记忆(未来规划引入)
  NOTES.page8,  // 12. 专属算力(未来规划详述)
  NOTES.page9,  // 13. 知识留团队(层级模型)
  NOTES.page10, // 14. 感谢聆听(结尾)
];

// swiss: 14页
const SWISS_MAP = [
  NOTES.page1,  // 1. 封面
  NOTES.page2,  // 2. 做了什么悟了什么(概览)
  NOTES.page2,  // 3. 三件事(总结)
  NOTES.page3,  // 4. Quote(AI边界)
  NOTES.page3,  // 5. AI改图(亮点)
  NOTES.page4,  // 6. 四道题(不足)
  NOTES.page5,  // 7. 能力边界(成长)
  NOTES.page7,  // 8. 格式交工具(反思)
  NOTES.page6,  // 9. manifesto(成长时间线)
  NOTES.page8,  // 10. 卡的再分配(未来规划)
  NOTES.page8,  // 11. 为什么是现在(未来规划续)
  NOTES.page9,  // 12. 知识留团队(层级模型)
  NOTES.page9,  // 13. Quote(经验属团队)
  NOTES.page10, // 14. 结尾
];

const notesMap = deck === "magazine" ? MAGAZINE_MAP : SWISS_MAP;

// ── 构建 pptx ──
const pres = new pptxgen();
pres.defineLayout({ name: "WIDE16x9", width: 13.333, height: 7.5 });
pres.layout = "WIDE16x9";
pres.author = "嘉伟";
pres.title = `2026年终总结 · ${deck === "magazine" ? "电子杂志版" : "瑞士国际主义版"}`;

const N = 14;
for (let i = 0; i < N; i++) {
  const slide = pres.addSlide();
  slide.background = { color: "000000" };

  const imgFile = path.join(shotsDir, `slide-${String(i + 1).padStart(2, "0")}.png`);
  if (fs.existsSync(imgFile)) {
    // 全幅贴图: 13.333" × 7.5"
    slide.addImage({
      path: imgFile,
      x: 0, y: 0, w: 13.333, h: 7.5,
    });
  } else {
    console.warn(`  ⚠ missing: ${imgFile}`);
  }

  // 演讲者备注
  if (notesMap[i]) {
    slide.addNotes(notesMap[i]);
  }
}

pres.writeFile({ fileName: outPath }).then(() => {
  const stat = fs.statSync(outPath);
  console.log(`✓ ${deck}: ${outPath} (${(stat.size / 1024).toFixed(0)}KB, ${N} slides)`);
}).catch(e => {
  console.error(e);
  process.exit(1);
});
