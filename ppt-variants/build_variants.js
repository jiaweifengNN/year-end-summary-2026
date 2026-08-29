/* ============================================================
   2026 年终总结 · 三个风格版本（同一内容模型，三种设计系统）
   风格 A · 日式和纸   （灵感：slidesage japanese-editorial 令牌）
   风格 B · 瑞士国际主义（灵感：guizang swiss + 克莱因蓝）
   风格 C · 极简奢华   （灵感：slidesage minimalist-luxury 令牌）
   内容与原版 + 演讲稿一致；原版未填的板块保留［待补］
   画布统一 13.33 × 7.5 (LAYOUT_WIDE)
   ============================================================ */
const pptxgen = require("pptxgenjs");
const W = 13.33, H = 7.5;
const F_CN = "微软雅黑", F_LT = "Georgia", F_SANS = "Arial";

/* ---------------- 内容模型（三版共用） ---------------- */
const C = {
  cover: { kicker: "JIAWEI · ANNUAL REPORT", title: "年终总结", sub: "2026 · 嘉伟的年度故事" },
  s2: {
    no: "01", title: "工作总结", lead: "忙碌、充实，有不少收获，也发现了不少新方向。",
    metrics: [["××", "交付项目"], ["××", "目标达成率"], ["××", "关键指标"]],
    pillars: [
      ["主轴一", "［简述］"], ["主轴二", "［简述］"], ["主轴三", "［简述］"],
    ],
    note: "项目 A 全程主导 · 项目 B 解决遗留 · 项目 C 为明年铺路。数字待填入。",
  },
  s3: {
    no: "02", title: "工作亮点", hero: "智能改图",
    heroSub: "一句需求，AI 直接改好工程里的图片",
    oldFlow: "传统链路　开会 → 传达 CDIC → 等返稿",
    newFlow: "AI 直达　  说需求 → AI 改好图片 （2026.08 光源扶摇项目主机 UI）",
    story: "「有阴影怎么改」一句话下去，AI 直接把工程图片改好了——不是改代码，是改图片本身。替代了提需求 → 制作 → 返稿整条协作链路。",
    takeaway: "AI 的能力边界，比想象中更大。",
    pend: [["亮点二", "［待补］"], ["亮点三", "［待补］"]],
  },
  s4: {
    no: "03", title: "工作不足", rows: ["不足一", "不足二", "不足三", "不足四"],
    step: "问题 / 根因 / 改进方向 —— 待填入",
    motto: "能改的马上改；需要时间的列入明年计划。",
  },
  s5: {
    no: "04", title: "成长收获", skills: ["技能一", "技能二", "技能三", "技能四", "技能五"],
    growth: [
      ["知识层面", "［新方法 / 新知识待补］"],
      ["能力层面", "［被点亮的技能待补］"],
      ["认知层面", "［视角转变待补］"],
    ],
    motto: "今年最大的成长：换了一种看问题的方式。",
  },
  s6: {
    no: "05", title: "成长之路", qt: [["Q1", "［Q1 里程碑］"], ["Q2", "［Q2 里程碑］"], ["Q3", "［Q3 里程碑］"], ["Q4", "［Q4 里程碑］"]],
    motto: "四个季度串成一条成长曲线。",
  },
  s7: {
    no: "06", title: "经验反思",
    list: [
      ["做对了什么", "［待补］"],
      ["踩了什么坑", "CDR / CTR 等文档全靠手填——版本号、DS 号、评审人，人手填就会出错。"],
      ["如果重来", "把格式交给工具：网页填参数，一键生成格式锁死的 Word。"],
    ],
    now: "手填 Word", now_pts: ["版本号 · 凭记忆填", "DS 号 · 一忙就漏", "评审人 · 写错被退回"],
    future: "表单一键生成", form: "版本号 ［V1.2］　DS 号 ［DS-2026-088］　评审人 ［张工］",
    btn: "一键生成 Word", ok: "格式已锁死 ✓",
    credo: "格式问题不该靠人盯，应该靠工具锁死。",
  },
  s8: {
    no: "07", title: "未来规划", subtitle: "软件部门专属 AI 算力",
    leftTitle: "现状 · 共享算力池", leftBig: "1000", leftBigTxt: "张 GPU 卡 · 同一机房",
    leftInst: "GLM 5.2 × 37 · DeepSeek V × 50 · Kimi × 15　共池调度",
    leftPro: "优点 卡利用率高说 · 资源不浪费", leftCon: "缺点 记忆混杂 · 算力争抢 · 卡顿严重",
    arrow: "拆分",
    rightTitle: "期望 · 部门专属算力", dept: [["软件部", "5 → 10 张", 1], ["行政部", "5 → 2 张", 0], ["硬件部", "5 → 8 张", 0]],
    rightNote: "独立模型 · 独立记忆；vLLM 改参数重启即可，停机 5–15 分钟。",
    acts: ["发布方案评审", "撰写论证报告", "推动硬件申请"],
  },
  s9: {
    no: "08", title: "终极展望", subtitle: "层级模型架构",
    ceo: "CEO 统筹模型", ceo2: "统筹 · 蒸馏 · 调度",
    deps: ["软件", "硬件", "机械", "算法", "行政"], depsSub: "专属模型 · 蒸馏部门知识",
    scenes: [
      ["原理图评审", "温度 / 电容 / 激光功率检测"],
      ["新芯片驱动", "DAC SPI · 秒查历史代码"],
      ["跨部门新项目", "谁做过 · 踩过什么 · 新人融入"],
    ],
    credo: "经验属于团队，不属于某一个人。",
  },
  s10: { kicker: "THE END", title: "感谢聆听", sub: "嘉伟 · 2026", down: "后会有期，2027 再见。" },
};
const PAGES = [
  ["cover"], ["s2"], ["s3"], ["s4"], ["s5"], ["s6"], ["s7"], ["s8"], ["s9"], ["s10"],
];

/* 页脚页码（封面结尾不加） */
function footer(s, style, n) {
  if (n <= 1 || n >= 10) return;
  s.addText(style.footL || "2026 年终总结 · 嘉伟", { x: style.mx, y: H - 0.55, w: 6, h: 0.3, fontSize: 10.5, color: style.muted, margin: 0, fontFace: F_CN });
  s.addText(String(n).padStart(2, "0") + " / 10", { x: W - style.mx - 2, y: H - 0.55, w: 2, h: 0.3, fontSize: 11, color: style.faint, align: "right", margin: 0, fontFace: style.fNum });
}
/* 安全字体：CJK 与 Latin 分开文本框 */
function T(s, text, o = {}) {
  const font = o.font || F_CN;
  const opt = { x: o.x, y: o.y, w: o.w, h: o.h, fontSize: o.size || 14, color: o.color, bold: o.bold, align: o.align, valign: o.valign, margin: 0, fontFace: font, charSpacing: o.track, lineSpacing: o.lead, italic: o.italic };
  if (o.fill) opt.fill = { color: o.fill };
  if (o.line2) opt.line2 = o.line2;
  s.addText(text, opt);
  return s;
}
function ruleX(s, x, y, w, color, width = 1) { s.addShape("line", { x, y, w, h: 0, line: { color, width } }); }
function rectF(s, x, y, w, h, fill, lineC) { s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: lineC ? { color: lineC, width: 1 } : { width: 0 } }); }

/* ============================================================
   风格 B · 瑞士国际主义（存到瑞士 last）
   风格 C · 极简奢华
   风格 A · 向后定义：风格 A 先写
   ============================================================ */
/* ---------- 风格A 日式和纸 ---------- */
function buildWashi() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; pres.author = "嘉伟"; pres.title = "2026 年终总结 · 日式和纸风";
  const st = {
    bg: "F6F3EC", alt: "ECE6DA", ink: "2B2A28", soft: "7A756B", accent: "C5524B", pine: "3F6F66",
    lineC: "D8D1C2", fNum: F_LT, foot: "2026 年终总结 · 嘉伟", mx: 0.85, my: 0.75, faint: "8F8A80",
  };
  const S = () => { const s = pres.addSlide(); s.background = { color: st.bg }; return s; };
  function seal(s, x, y, size = 0.42) { rectF(s, x, y, size, size, st.accent); T(s, "结", { x, y, w: size, h: size, size: size * 30, color: "FFFFFF", align: "center", valign: "middle" }); }
  function ring(s, x, y, d = 0.6) { s.addShape("oval", { x, y, w: d, h: d, fill: { type: "none" }, line: { color: st.accent, width: 1 } }); }
  function kick(s, txt) { T(s, "・" + txt, { x: st.mx, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true }); }
  function head(s, txt) { T(s, txt, { x: st.mx, y: 0.85, w: 11, h: 0.7, size: 34, color: st.ink, bold: true }); }
  function footNote(s, n, fty = {}) { footer(s, { ...st, fNum: st.f }, n); }
  return { pres, S, st, seal, ring, header, head, foot: footNote, T };
}
/* ---------- 风格 B：瑞士国际主义 ---------- */
function buildSwiss() {
  const pres = new pptxgen();  pres.layout = "LAYOUT_WIDE"; pres.author = "嘉伟"; pres.title = "2026 年终总结 · 瑞士国际主义";
  const st = { paper: "#FAFAF8", ink: "#0A0A0A", grey1: "#F0F0EE", grey2: "#D4D4D2", grey3: "#737373", accent: "#002FA7", f: F_CN, fL: F_SANS };
  const S = () => { const s = pres.addSlide(); s.background = { color: st.paper }; return s; };
  function T(s, txt, o = {}) {
    const opt = { x: o.x, y: o.y, w: o.w, h: o.h, fontSize: o.size || 14, color: o.color || st.ink, bold: o.bold, align: o.align, valign: o.valign, margin: 0, fontFace: o.font || st.f, charSpacing: o.track, lineSpacing: o.lead };
    if (o.fill) opt.fill = { color: o.fill };
    s.addText(txt, opt);
  }
  ...
}