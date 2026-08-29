/* ============================================================
   2026 年终总结 · 魔幻电影海报版
   设计系统：深渊蓝黑夜景 + 鎏金主色 + 亮金强调 + 深绯红语义
   字体：Georgia（拉丁 / 数字，海报衬线）+ 微软雅黑（中文）
   画布：13.33 × 7.5 (LAYOUT_WIDE)
   内容与原版 10 页一一对应；原版占位处保留〔占位〕，等嘉伟填充
   ============================================================ */
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "嘉伟";
pres.title = "2026 年终总结 · 魔幻电影海报版";

const W = 13.33, H = 7.5, M = 0.6;

/* ---------- 调色板（全篇唯一来源） ---------- */
const C = {
  BG:      "0B0E17",  // 深渊夜蓝黑
  BG2:     "111827",  // 面板底
  GOLD:    "C9A227",  // 鎏金主色
  GOLDHI:  "F0D77B",  // 亮金强调
  GOLDDIM: "8A7A45",  // 金灰分隔
  CRIMSON: "8F2D2D",  // 深绯红（现状/问题语义）
  TEXT:    "EAE3DC",  // 暖白正文
  MUTED:   "9197AB",  // 灰蓝辅助
  LINE:    "2A3350",  // 暗线
};
const F_CN = "微软雅黑", F_LT = "Georgia";

const glow = (c = "C9A227", blur = 14, op = 0.45) => ({ type: "outer", color: c, blur, offset: 0, angle: 0, opacity: op });

function S() {
  const s = pres.addSlide();
  s.background = { color: C.BG };
  return s;
}
function star(s, x, y, size = 13, op = 0.3) {
  s.addText("✦", { x, y, w: size / 2 + 0.1, h: size / 2 + 0.1, fontSize: size, color: C.GOLD, align: "center", valign: "middle", margin: 0, transparency: Math.round((1 - op) * 100) });
}
function kicker(s, text) {
  s.addText(text, { x: M, y: 0.5, w: 9, h: 0.32, fontSize: 13, color: C.GOLD, charSpacing: 3, bold: true, margin: 0, fontFace: F_CN });
}
function title(s, text) {
  s.addText(text, { x: M, y: 0.9, w: 11, h: 0.8, fontSize: 36, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
}
function rule(s, y, x = M, w = W - 2 * M, color = C.LINE) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width: 1 } });
}
function footer(s, n) {
  s.addText("2026 年终总结 · 嘉伟", { x: M, y: H - 0.55, w: 6, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  s.addText("〔 " + n + " / 10 〕", { x: W - M - 2, y: H - 0.55, w: 2, h: 0.3, fontSize: 12, color: C.GOLD, align: "right", margin: 0, fontFace: F_LT });
}
/* 面板：细金描边卡片 */
function panel(s, x, y, w, h, fill = C.BG2, line = C.GOLDDIM) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: line, width: 1 }, shadow: shadow() });
}
function chip(s, x, y, w, h, text, fill, color, size = 12, font = F_CN) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0 } });
  s.addText(text, { x: x + 0.05, y, w: w - 0.1, h, fontSize: size, color, bold: true, align: "center", valign: "middle", margin: 0, fontFace: font, charSpacing: 1 });
}
function shadow() { return { type: "outer", color: "000000", blur: 8, offset: 3, angle: 90, opacity: 0.4 }; }

/* ==================== 1 · 封面 ==================== */
{
  let s = S();
  s.addText("2026", { x: 3.1, y: 0.6, w: 7.1, h: 1.9, fontSize: 90, bold: true, color: "1D2542", fontFace: F_LT, margin: 0 });
  star(s, 1.0, 0.75); star(s, W - 1.6, 1.0, 16, 0.45); star(s, 1.5, H - 1.5, 12, 0.25); star(s, W - 1.2, H - 1.3, 13, 0.3);
  s.addText("A JIAWEI FILM · ANNUAL EPIC", { x: 0, y: 1.2, w: W, h: 0.35, fontSize: 13, color: C.GOLD, charSpacing: 5, align: "center", margin: 0, fontFace: F_LT });
  s.addText("✦", { x: W / 2 - 0.18, y: 1.58, w: 0.36, h: 0.36, fontSize: 13, color: C.GOLD, align: "center", margin: 0 });
  s.addText("年 终 总 结", { x: 1.67, y: 1.95, w: 10, h: 1.55, fontSize: 66, bold: true, color: C.GOLDHI, align: "center", margin: 0, fontFace: F_CN, charSpacing: 10, shadow: glow() });
  s.addText("嘉 伟 的 年 度 故 事", { x: 0, y: 3.55, w: W, h: 0.5, fontSize: 20, color: C.TEXT, align: "center", margin: 0, fontFace: F_CN, charSpacing: 8 });
  s.addShape("line", { x: W / 2 - 1.85, y: 4.42, w: 3.7, h: 0, line: { color: C.GOLDDIM, width: 1 } });
  s.addText("✦", { x: W / 2 - 0.13, y: 4.31, w: 0.26, h: 0.26, fontSize: 10, color: C.GOLD, align: "center", margin: 0 });
  s.addText("一部关于忙碌、成长与远方的电影", { x: 0, y: 4.58, w: W, h: 0.4, fontSize: 14, color: C.MUTED, align: "center", margin: 0, fontFace: F_CN });
  s.addText("导演 / 主演 · 嘉伟　　　◆　　　岁末献映 · 2026.12", { x: 0, y: 6.35, w: W, h: 0.35, fontSize: 13, color: C.MUTED, align: "center", margin: 0, fontFace: F_CN, charSpacing: 2 });
}

/* ==================== 2 · 工作总结 ==================== */
{
  let s = S();
  kicker(s, "第 1 幕 · 全年总览"); title(s, "工作总结");
  rule(s, 1.85);
  s.addText("年度三项指标", { x: M, y: 2.1, w: 5, h: 0.35, fontSize: 14, bold: true, color: C.GOLD, margin: 0, fontFace: F_CN });
  const st = [
    ["××", "交付项目", "〔 待填入 〕"],
    ["××", "目标达成率", "〔 待填入 〕"],
    ["××", "关键指标", "〔 待填入 〕"],
  ];
  st.forEach((d, i) => {
    const x = M + i * 2.3;
    s.addText(d[0], { x, y: 2.6, w: 2.05, h: 1.25, fontSize: 56, bold: true, color: C.GOLDHI, fontFace: F_LT, margin: 0, shadow: glow() });
    s.addText(d[1], { x, y: 3.95, w: 2.05, h: 0.35, fontSize: 15, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
    s.addText(d[2], { x, y: 4.3, w: 2.05, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  });
  /* 右侧 · 黄金档案 */
  panel(s, 7.4, 2.1, 5.3, 4.4);
  s.addText("黄金档案", { x: 7.7, y: 2.35, w: 3, h: 0.35, fontSize: 13, bold: true, color: C.GOLD, charSpacing: 2, margin: 0, fontFace: F_CN });
  s.addText([
    { text: "全年：忙碌、充实，有不少收获，也发现了不少新方向。", options: { breakLine: true } },
    { text: "核心工作集中在三个方面，逐一展开：", options: { breakLine: true } },
  ], { x: 7.7, y: 2.8, w: 4.7, h: 0.9, fontSize: 13.5, color: C.TEXT, lineSpacing: 16, margin: 0, fontFace: F_CN });
  const rows = [["①　主轴一", "〔 简述 〕"], ["②　主轴二", "〔 简述 〕"], ["③　主轴三", "〔 简述 〕"]];
  rows.forEach((r, i) => {
    const y = 3.85 + i * 0.72;
    s.addText(r[0], { x: 7.7, y, w: 1.7, h: 0.35, fontSize: 13.5, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
    s.addText(r[1], { x: 9.4, y, w: 3.0, h: 0.35, fontSize: 12.5, color: C.MUTED, margin: 0, fontFace: F_CN });
  });
  s.addText("项目 A 全程主导 · 项目 B 解决历史遗留 · 项目 C 为明年铺路", { x: 7.7, y: 6.05, w: 4.7, h: 0.35, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  footer(s, 2);
}

/* ==================== 3 · 工作亮点 ==================== */
{
  let s = S();
  kicker(s, "第 2 幕 · 高光时刻"); title(s, "工作亮点");
  rule(s, 1.85);
  s.addText("NO.1", { x: M, y: 2.15, w: 3, h: 0.4, fontSize: 15, bold: true, color: C.GOLD, charSpacing: 3, margin: 0, fontFace: F_LT });
  s.addText("1", { x: M, y: 2.65, w: 2.2, h: 1.5, fontSize: 92, bold: true, color: C.GOLDHI, fontFace: F_LT, margin: 0, shadow: glow() });
  s.addText("智能改图", { x: 2.95, y: 3.0, w: 3.2, h: 0.6, fontSize: 27, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
  s.addText("代替 CDIC 协作链路，AI 直接改好工程图片", { x: 2.95, y: 3.6, w: 4.4, h: 0.35, fontSize: 13, color: C.GOLD, margin: 0, fontFace: F_CN });
  s.addText("传统链路", { x: M, y: 4.3, w: 1.5, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  s.addText("开会确定 → 传达 CDIC → 等返稿", { x: 1.9, y: 4.3, w: 4.8, h: 0.3, fontSize: 12.5, color: C.MUTED, margin: 0, fontFace: F_CN });
  s.addText("AI 直达", { x: M, y: 4.75, w: 1.5, h: 0.3, fontSize: 12, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
  s.addText("说需求 → AI 直接改好图片", { x: 1.9, y: 4.75, w: 4.8, h: 0.3, fontSize: 14, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
  s.addText("八月 · 光源扶摇项目主机 UI。一句「有阴影怎么改」，AI 直接把工程里的图片改好了——不是改代码，是改图片本身。", { x: M, y: 5.3, w: 6.3, h: 0.9, fontSize: 12.5, color: C.TEXT, lineSpacing: 15, margin: 0, fontFace: F_CN });
  s.addText("「AI 的能力边界，比我想象的更大。」", { x: M, y: 6.25, w: 6.3, h: 0.4, fontSize: 14, bold: true, color: C.GOLD, margin: 0, fontFace: F_CN });
  /* 右侧两张待定卡 */
  [["亮点 二", "〔 待定型 〕"], ["亮点 三", "〔 待定型 〕"]].forEach((d, i) => {
    const y = 2.15 + i * 2.3;
    panel(s, 7.5, y, 5.2, 2.0, C.BG2, C.GOLDDIM);
    s.addText(d[0], { x: 7.8, y: y + 0.35, w: 2, h: 0.4, fontSize: 16, bold: true, color: C.GOLD, margin: 0, fontFace: F_CN });
    s.addText(d[1], { x: 7.8, y: y + 0.85, w: 4.6, h: 0.4, fontSize: 13, color: C.MUTED, margin: 0, fontFace: F_CN });
  });
  footer(s, 3);
}

/* ==================== 4 · 工作不足 ==================== */
{
  let s = S();
  kicker(s, "第 3 幕 · 直面暗影"); title(s, "工作不足");
  rule(s, 1.85);
  const rr = ["不足一", "不足二", "不足三", "不足四"];
  rr.forEach((r, i) => {
    const y = 2.15 + i * 1.16;
    s.addText(["I", "II", "III", "IV"][i], { x: M, y, w: 0.9, h: 0.6, fontSize: 24, bold: true, color: C.GOLD, fontFace: F_LT, margin: 0 });
    s.addText(r + "　〔 待补 〕", { x: 1.6, y, w: 4.4, h: 0.5, fontSize: 16, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
    s.addText("问题 / 根因 / 改进方向 —— 待填入", { x: 10.6, y, w: 2.4, h: 0.45, fontSize: 12, color: C.MUTED, align: "right", margin: 0, fontFace: F_CN });
    if (i < 3) rule(s, y + 0.72);
  });
  s.addText("能改的马上改；需要时间的，列入明年计划。", { x: 5.4, y: 6.7, w: 7.3, h: 0.4, fontSize: 14, bold: true, color: C.GOLD, align: "right", margin: 0, fontFace: F_CN });
  footer(s, 4);
}

/* ==================== 5 · 成长收获 ==================== */
{
  let s = S();
  kicker(s, "第 4 幕 · 新的烛火"); title(s, "成长收获");
  rule(s, 1.85);
  s.addText("技能清单", { x: M, y: 2.15, w: 4, h: 0.35, fontSize: 13, bold: true, color: C.GOLD, margin: 0, fontFace: F_CN });
  ["〔技能一〕", "〔技能二〕", "〔技能三〕", "〔技能四〕", "〔技能五〕"].forEach((t, i) => {
    const x = M + i * 1.32;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.6, w: 1.18, h: 0.55, fill: { color: C.BG }, line: { color: C.GOLDDIM, width: 1 }, rectRadius: 0.08 });
    s.addText(t, { x: x + 0.05, y: 2.6, w: 1.08, h: 0.55, fontSize: 12, color: C.MUTED, align: "center", valign: "middle", margin: 0, fontFace: F_CN });
  });
  s.addText("保持好奇，持续点亮", { x: M, y: 3.4, w: 6, h: 0.4, fontSize: 13, color: C.MUTED, margin: 0, fontFace: F_CN });
  /* 三张成长卡 */
  const g = [["知识层面", "〔 学会了什么新方法论 〕"], ["能力层面", "〔 哪些能力被点亮 〕"], ["认知层面", "〔 思维方式发生了怎样的转变 〕"]];
  g.forEach((d, i) => {
    const y = 4.05 + i * 0.92;
    s.addText("0" + (i + 1), { x: M, y, w: 0.7, h: 0.4, fontSize: 15, bold: true, color: C.GOLD, fontFace: F_LT, margin: 0 });
    s.addText(d[0], { x: 1.35, y, w: 2.6, h: 0.4, fontSize: 15, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
    s.addText(d[1], { x: 4.2, y, w: 2.6, h: 0.4, fontSize: 12.5, color: C.MUTED, margin: 0, fontFace: F_CN });
    rule(s, y + 0.55);
  });
  s.addText("今年最大的成长：换了一种看问题的方式。", { x: M, y: 6.85, w: 8, h: 0.4, fontSize: 14, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
  footer(s, 5);
}

/* ==================== 6 · 成长之路 ==================== */
{
  let s = S();
  kicker(s, "第 5 幕 · 四幕四季"); title(s, "成长之路");
  rule(s, 1.85);
  s.addShape(pres.shapes.LINE, { x: 1.1, y: 3.05, w: W - 2.2, h: 0, line: { color: C.GOLDDIM, width: 1 } });
  const Q = ["Q1", "Q2", "Q3", "Q4"];
  Q.forEach((q, i) => {
    const cx = 1.7 + i * 2.85;
    s.addShape(pres.shapes.OVAL, { x: cx - 0.26, y: 2.82, w: 0.52, h: 0.52, fill: { color: C.BG }, line: { color: C.GOLD, width: 1.5 } });
    s.addText(q, { x: cx - 0.22, y: 2.92, w: 0.44, h: 0.32, fontSize: 13, bold: true, color: C.GOLDHI, align: "center", margin: 0, fontFace: F_LT });
    s.addText(q, { x: cx - 1.15, y: 2.2, w: 2.3, h: 0.35, fontSize: 13, bold: true, color: C.GOLD, align: "center", margin: 0, fontFace: F_CN });
    panel(s, cx - 1.22, 3.4, 2.44, 2.0, C.BG2, C.GOLDDIM);
    s.addText("〔" + q + " 里程碑〕", { x: cx - 1.12, y: 3.7, w: 2.24, h: 0.4, fontSize: 14, bold: true, color: C.TEXT, align: "center", margin: 0, fontFace: F_CN });
    s.addText("关键事件与成长 · 待补", { x: cx - 1.12, y: 4.25, w: 2.24, h: 0.35, fontSize: 12, color: C.MUTED, align: "center", margin: 0, fontFace: F_CN });
  });
  s.addText("四个季度串成一条成长曲线，每个节点都算数。", { x: M, y: 6.25, w: 9, h: 0.4, fontSize: 14, bold: true, color: C.GOLD, margin: 0, fontFace: F_CN });
  footer(s, 6);
}

/* ==================== 7 · 经验反思 ==================== */
{
  let s = S();
  kicker(s, "第 6 幕 · 复盘与重来"); title(s, "经验反思");
  rule(s, 1.85);
  const re = [
    ["做对了什么", "〔 待补 〕"],
    ["踩了什么坑", "CDR / CTR 等文档全靠手填——版本号、DS 号、评审人，人手填就会出错。"],
    ["如果重来", "把格式交给工具：网页填参数，一键生成格式锁死的 Word。"],
  ];
  re.forEach((d, i) => {
    const y = 2.15 + i * 1.5;
    s.addText("0" + (i + 1), { x: M, y, w: 0.7, h: 0.5, fontSize: 17, bold: true, color: C.GOLD, fontFace: F_LT, margin: 0 });
    s.addText(d[0], { x: 1.35, y, w: 2.2, h: 0.4, fontSize: 16, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
    s.addText(d[1], { x: 1.35, y: y + 0.5, w: 5.5, h: 0.8, fontSize: 12.5, color: C.MUTED, margin: 0, fontFace: F_CN });
  });
  /* 右侧 · 对比图 */
  const px = 7.6, pw = 5.1;
  s.addText("现状 · 手填 Word", { x: px, y: 2.1, w: 2.6, h: 0.35, fontSize: 13, bold: true, color: C.CRIMSON, margin: 0, fontFace: F_CN });
  panel(s, px, 2.5, pw, 1.55, C.BG2, C.CRIMSON);
  s.addShape(pres.shapes.RECTANGLE, { x: px + 0.25, y: 2.78, w: 0.55, h: 0.62, fill: { color: "2B579A" }, line: { width: 0 } });
  s.addText("W", { x: px + 0.25, y: 2.82, w: 0.55, h: 0.55, fontSize: 24, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, fontFace: F_LT });
  s.addText([{ text: "版本号 · 凭记忆填", options: { breakLine: true } }, { text: "DS 号 · 一忙就漏", options: { breakLine: true } }, { text: "评审人 · 写错被退回", options: {} }],
    { x: px + 1.05, y: 2.75, w: 3.7, h: 0.95, fontSize: 12.5, color: "D69B9B", line: 13, margin: 0, fontFace: F_CN });
  s.addText("→", { x: px + 1.7, y: 4.12, w: 1.6, h: 0.45, fontSize: 22, bold: true, color: C.GOLD, align: "center", valign: "middle", margin: 0 });
  s.addText("期望 · 表单一键生成", { x: px, y: 4.75, w: 2.6, h: 0.35, fontSize: 13, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
  panel(s, px, 5.15, pw, 1.5, C.BG2, C.GOLD);
  s.addText("版本号〔V1.2〕　DS 号〔DS-2026-088〕　评审人〔张工〕", { x: px + 0.25, y: 5.35, w: 4.6, h: 0.35, fontSize: 12, color: C.TEXT, margin: 0, fontFace: F_CN });
  chip(s, px + 0.25, 5.85, 1.55, 0.42, "一键生成 Word", C.GOLD, "1A1404", 12);
  s.addText("格式已锁死 ✓", { x: px + 2.0, y: 5.88, w: 2.4, h: 0.35, fontSize: 12.5, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
  /* 核心理念条 */
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 6.55, w: W - 2 * M, h: 0.62, fill: { color: "1C1420" }, line: { color: C.CRIMSON, width: 1 } });
  s.addText("核心理念：格式问题不该靠人盯，应该靠工具锁死。", { x: M, y: 6.6, w: W - 2 * M, h: 0.5, fontSize: 15, bold: true, color: C.GOLDHI, align: "center", valign: "middle", margin: 0, fontFace: F_CN });
  footer(s, 7);
}

/* ==================== 8 · 未来规划 ==================== */
{
  let s = S();
  kicker(s, "第 7 幕 · 未来规划"); title(s, "未来规划 · 软件部门专属 AI 算力");
  rule(s, 1.85);
  /* 左 · 现状 */
  panel(s, M, 2.1, 5.15, 4.05);
  chip(s, M + 0.25, 2.35, 2.3, 0.4, "现 况 · 共享算力池", C.CRIMSON, "F3E2E2");
  s.addText("1000", { x: M + 0.25, y: 2.95, w: 1.9, h: 0.85, fontSize: 48, bold: true, color: C.GOLD, fontFace: F_LT, margin: 0 });
  s.addText("张 GPU 卡 · 同一机房", { x: M + 1.95, y: 3.35, w: 3.0, h: 0.35, fontSize: 14, bold: true, color: C.TEXT, margin: 0, fontFace: F_CN });
  s.addText("GLM 5.2 × 37 · DeepSeek V × 50 · Kimi × 15", { x: M + 0.25, y: 3.9, w: 4.6, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  s.addText("硬件 / 软件 / 算法共用一个实例池", { x: M + 0.25, y: 4.2, w: 4.6, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  s.addText("优点：卡利用率高 · 资源不浪费", { x: M + 0.25, y: 4.6, w: 4.6, h: 0.3, fontSize: 12.5, color: C.GOLD, margin: 0, fontFace: F_CN });
  s.addText("缺点：记忆混杂 · 算力争抢 · 卡顿严重", { x: M + 0.25, y: 4.95, w: 4.6, h: 0.3, fontSize: 12.5, color: "D69B9B", margin: 0, fontFace: F_CN });
  s.addText("现状：晚上挂着跑任务，早上起来看结果。", { x: M + 0.25, y: 5.4, w: 4.6, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  /* 中间箭头 */
  s.addText("→", { x: 6.15, y: 3.6, w: 1.0, h: 0.7, fontSize: 34, bold: true, color: C.GOLD, align: "center", valign: "middle", margin: 0, shadow: glow() });
  s.addText("拆分", { x: 6.2, y: 4.45, w: 0.9, h: 0.3, fontSize: 12, color: C.MUTED, align: "center", margin: 0, fontFace: F_CN });
  /* 右 · 期望 */
  panel(s, 7.3, 2.1, 5.4, 4.05);
  chip(s, 7.55, 2.35, 2.6, 0.4, "未 来 · 部门专属算力", C.GOLD, "1A1404");
  const dept = [["软件部", "5 → 10 张", true], ["行政部", "5 → 2 张", false], ["硬件部", "5 → 8 张", false]];
  dept.forEach((d, i) => {
    const y = 2.95 + i * 0.93;
    panel(s, 7.55, y, 5.0, 0.68, "131C2E", d[2] ? C.GOLDHI : C.GOLDDIM);
    s.addText(d[0], { x: 7.8, y: y + 0.16, w: 1.3, h: 0.35, fontSize: 14, bold: true, color: d[2] ? C.GOLDHI : C.TEXT, margin: 0, fontFace: F_CN });
    s.addText(d[1], { x: 9.1, y: y + 0.16, w: 1.4, h: 0.35, fontSize: 15, bold: true, color: C.GOLD, fontFace: F_LT, margin: 0 });
    s.addText("独立模型 · 独立记忆", { x: 10.5, y: y + 0.2, w: 2.0, h: 0.3, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  });
  s.addText("记忆跟模型走，不跟卡走。vLLM 改参数重启即可，停机 5–15 分钟。", { x: 7.55, y: 5.5, w: 5.0, h: 0.6, fontSize: 12, color: C.MUTED, lineSpacing: 14, margin: 0, fontFace: F_CN });
  /* 行动项 */
  const act = ["① 调研方案", "② 撰写论证报告", "③ 推动硬件申请"];
  act.forEach((a, i) => {
    const x = M + i * 2.05;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 6.45, w: 1.9, h: 0.5, fill: { color: "1B2330" }, line: { color: C.GOLD, width: 1 }, rectRadius: 0.1 });
    s.addText(a, { x: x + 0.05, y: 6.45, w: 1.8, h: 0.5, fontSize: 12.5, bold: true, color: C.TEXT, align: "center", valign: "middle", margin: 0, fontFace: F_CN });
  });
  footer(s, 8);
}

/* ==================== 9 · 终极展望 ==================== */
{
  let s = S();
  kicker(s, "第 8 幕 · 终极展望"); title(s, "终极展望 · 层级模型架构");
  rule(s, 1.85);
  /* CEO 顶层 */
  panel(s, 4.5, 2.15, 4.3, 0.95, "221B0E", C.GOLD);
  s.addText("CEO 统筹模型", { x: 4.6, y: 2.25, w: 2.6, h: 0.4, fontSize: 16, bold: true, color: C.GOLDHI, align: "center", margin: 0, fontFace: F_CN });
  s.addText("统筹 · 蒸馏 · 调度", { x: 4.6, y: 2.68, w: 4.1, h: 0.3, fontSize: 12, color: C.GOLD, align: "center", margin: 0, fontFace: F_CN });
  s.addShape(pres.shapes.LINE, { x: 6.65, y: 3.1, w: 0, h: 0.5, line: { color: C.GOLDDIM, width: 1 } });
  s.addShape(pres.shapes.LINE, { x: 2.6, y: 3.6, w: 8.1, h: 0, line: { color: C.GOLDDIM, width: 1 } });
  /* 五个部门模型 */
  const deps = [["软件", "模型"], ["硬件", "模型"], ["机械", "模型"], ["算法", "模型"], ["行政", "模型"]];
  deps.forEach((d, i) => {
    const x = 1.35 + i * 2.45;
    s.addShape(pres.shapes.LINE, { x: x + 0.9, y: 3.6, w: 0, h: 0.45, line: { color: C.GOLDDIM, width: 1 } });
    panel(s, x, 4.05, 1.8, 1.0, "131A2C", C.GOLDDIM);
    s.addText(d[0] + " · 专属模型", { x: x + 0.08, y: 4.2, w: 1.64, h: 0.35, fontSize: 13.5, bold: true, color: C.TEXT, align: "center", margin: 0, fontFace: F_CN });
    s.addText("蒸馏部门知识", { x: x + 0.08, y: 4.62, w: 1.64, h: 0.3, fontSize: 12, color: C.MUTED, align: "center", margin: 0, fontFace: F_CN });
  });
  /* 三个场景 */
  const sc = [
    ["原理图评审", "温度传感器 / 电容放置 / 激光功率检测"],
    ["新芯片驱动", "DAC SPI · 秒查历史项目代码"],
    ["跨部门·新项目", "谁做过 / 踩过什么错 / 新人急速融入"],
  ];
  sc.forEach((c, i) => {
    const x = M + i * 3.3;
    panel(s, x, 5.75, 3.0, 1.05, "101A2C", C.GOLD);
    s.addText(c[0], { x: x + 0.15, y: 5.9, w: 2.7, h: 0.35, fontSize: 14, bold: true, color: C.GOLDHI, margin: 0, fontFace: F_CN });
    s.addText(c[1], { x: x + 0.15, y: 6.25, w: 2.7, h: 0.35, fontSize: 12, color: C.MUTED, margin: 0, fontFace: F_CN });
  });
  footer(s, 9);
}

/* ==================== 10 · 结尾 ==================== */
{
  let s = S();
  star(s, 1.0, 0.75); star(s, W - 1.6, 1.0, 16, 0.45); star(s, 1.5, H - 1.5, 12, 0.25); star(s, W - 1.2, H - 1.3, 13, 0.3);
  s.addText("THE END · 岁末献映", { x: 0, y: 1.5, w: W, h: 0.35, fontSize: 13, color: C.GOLD, charSpacing: 5, align: "center", margin: 0, fontFace: F_LT });
  s.addText("感谢聆听", { x: 1.9, y: 2.2, w: 9.5, h: 1.5, fontSize: 64, bold: true, color: C.GOLDHI, align: "center", margin: 0, fontFace: F_CN, charSpacing: 10, shadow: glow() });
  s.addShape("line", { x: W / 2 - 1.85, y: 4.15, w: 3.7, h: 0, line: { color: C.GOLDDIM, width: 1 } });
  s.addText("✦", { x: W / 2 - 0.13, y: 4.04, w: 0.26, h: 0.26, fontSize: 10, color: C.GOLD, align: "center", margin: 0 });
  s.addText("嘉伟 · 2026", { x: 0, y: 4.4, w: W, h: 0.5, fontSize: 18, color: C.TEXT, align: "center", margin: 0, fontFace: F_CN, charSpacing: 4 });
  s.addText("后会有期，2027 我们再启程", { x: 0, y: 5.1, w: W, h: 0.4, fontSize: 14, color: C.GOLD, align: "center", margin: 0, fontFace: F_CN });
}

pres.writeFile({ fileName: "年终总结_魔幻电影海报版.pptx" }).then(() => console.log("done"));