/* ============================================================
   风格 A · 日式和纸（Washi Editorial）
   灵感：slidesage japanese-editorial 设计令牌
   纸米底 + 墨黑 + 绯红 + 松绿 · 衬线大数字 · 克制留白 · 圈形母题
   画布 13.33 × 7.5
   ============================================================ */
const pptxgen = require("pptxgenjs");
const C = require("./content.js");
const W = 13.33, H = 7.5;
const F_CN = "微软雅黑", F_LT = "Georgia";

const st = {
  paper: "F6F3EC", alt: "ECE6DA", ink: "2B2A28", soft: "6B6560", faint: "9A938A",
  accent: "C5524E", pine: "3F6F66", line: "D8D1C2",
};
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; pres.author = "嘉伟"; pres.title = "2026 年终总结 · 日式和纸风";
const S = () => { const s = pres.addSlide(); s.background = { color: st.paper }; return s; };

function T(s, txt, o) {
  const opt = { x: o.x, y: o.y, w: o.w, h: o.h, fontSize: o.size || 14, color: o.color || st.ink, bold: o.bold, align: o.align, valign: o.valign, margin: 0, fontFace: o.font || F_CN, charSpacing: o.track, lineSpacing: o.lead, italic: o.italic };
  if (o.fill) opt.fill = { color: o.fill };
  if (o.border) opt.line = { color: o.border, width: 1 };
  s.addText(txt, opt);
}
function rule(s, x, y, w, color = st.line) { s.addShape("line", { x, y, w, h: 0, line: { color, width: 1 } }); }
function ring(s, x, y, d, color = st.pine, w = 1) { s.addShape("oval", { x, y, w: d, h: d, fill: { type: "none" }, line: { color, width: w } }); }
function footer(s, n) { T(s, "2026 年终总结 · 嘉伟", { x: 0.85, y: H - 0.55, w: 6, h: 0.3, size: 10.5, color: st.soft, font: F_CN }); T(s, String(n).padStart(2, "0") + " / 10", { x: W - 2.85, y: H - 0.55, w: 2, h: 0.3, size: 11, color: st.faint, align: "right", font: F_LT }); }
function chip(s, x, y, w, h, txt, color, size = 13) {
  s.addShape("rect", { x, y, w, h, fill: { color: st.paper }, line: { color, width: 1 } });
  T(s, txt, { x, y, w, h, size, color: st.ink, align: "center", valign: "middle", font: F_CN });
}
function panel(s, x, y, w, h, fill = st.alt) { s.addShape("rect", { x, y, w, h, fill: { color: fill }, line: { width: 0 } }); }

/* ===== 1 封面 ===== */
{
  const s = S();
  ring(s, 10.4, 0.9, 2.35, st.pine, 1);
  ring(s, 11.15, 1.65, 0.85, st.accent, 1.2);
  T(s, C.cover.kicker, { x: 1.5, y: 1.6, w: 8, h: 0.4, size: 12, color: st.pine, track: 5, bold: true, font: F_LT });
  rule(s, 1.5, 2.3, 2.6, st.pine);
  T(s, "年终总结", { x: 1.5, y: 2.5, w: 8, h: 1.2, size: 54, bold: true, font: F_CN });
  T(s, "二十 二 六 · 嘉 伟 的 年 度 故 事", { x: 1.5, y: 3.95, w: 8, h: 0.5, size: 15, color: st.soft, track: 3, font: F_CN });
  T(s, "忙碌、充实，有不少收获，也发现了不少新方向。", { x: 1.5, y: 4.6, w: 7, h: 0.5, size: 13, color: st.soft, font: F_CN });
  // 印章
  s.addShape("rect", { x: 1.5, y: 5.7, w: 0.5, h: 0.5, fill: { color: st.accent }, line: { width: 0 } });
  T(s, "嘉", { x: 1.5, y: 5.7, w: 0.5, h: 0.5, size: 15, color: "FFFFFF", align: "center", valign: "middle", font: F_CN });
  T(s, "岁末映于案头 · 册面留白，慢慢讲", { x: 2.2, y: 5.78, w: 6, h: 0.35, size: 11, color: st.faint, font: F_CN });
}

/* ============ 2 工作总结 ============ */
{
  const s = S();
  T(s, "・ 第 01 章 · 全年总览", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "工作总结", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  rule(s, 0.85, 2.0, W - 1.7, st.line);
  T(s, "三项指标", { x: 0.85, y: 2.3, w: 4, h: 0.3, size: 12, color: st.soft, track: 2, bold: true });
  C.s2.metrics.forEach((m, i) => {
    const x = 0.85 + i * 2.55;
    T(s, m[0], { x, y: 3.1, w: 2.3, h: 1.1, size: 50, bold: true, color: st.pine, font: F_LT });
    T(s, m[1], { x, y: 4.35, w: 2.3, h: 0.35, size: 13, color: st.ink, bold: true });
    T(s, "待填入", { x, y: 4.7, w: 2.3, h: 0.3, size: 11, color: st.faint });
  });
  T(s, "年度主线", { x: 0.85, y: 5.3, w: 4, h: 0.3, size: 12, color: st.soft, bold: true, track: 2 });
  C.s2.pillars.forEach((p, i) => {
    const y = 5.75 + i * 0.42;
    T(s, "・" + p[0], { x: 0.85, y, w: 2.2, h: 0.3, size: 13, color: st.accent, bold: true });
    T(s, p[1], { x: 3.05, y, w: 4.5, h: 0.3, size: 12, color: st.soft });
  });
  /* 右侧引语卡 */
  panel(s, 7.6, 2.3, 4.9, 4.1);
  T(s, "“", { x: 7.9, y: 2.5, w: 1, h: 0.6, size: 40, color: st.accent, font: F_LT });
  T(s, C.s2.lead, { x: 8.15, y: 2.75, w: 4.0, h: 1.0, size: 15, lead: 17, color: st.ink });
  rule(s, 7.9, 4.05, 1.6, st.accent);
  T(s, C.s2.note, { x: 7.9, y: 4.3, w: 4.3, h: 1.0, size: 12, color: st.soft, lead: 15 });
  footer(s, 2);
}

/* ============ 3 工作亮点 ============ */
{
  const s = S();
  T(s, "・ 第 02 章 · 高光时刻", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "工作亮点", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  rule(s, 0.85, 2.0, W - 1.7, st.line);
  T(s, "01", { x: 0.85, y: 2.35, w: 2, h: 1.2, size: 66, bold: true, color: st.accent, font: F_LT });
  T(s, "智能改图", { x: 2.45, y: 2.85, w: 4.6, h: 0.6, size: 26, bold: true });
  T(s, "一句需求，AI 直接改好工程里的图片", { x: 2.45, y: 3.5, w: 4.6, h: 0.35, size: 12.5, color: st.pine, font: F_CN });
  T(s, "・ 传统  开会 → 传达 CDI → 等返稿", { x: 0.85, y: 4.15, w: 6.4, h: 0.35, size: 13, color: st.soft });
  T(s, "・ 现在  说需求 → AI 改好图片", { x: 0.85, y: 4.6, w: 6.4, h: 0.35, size: 13.5, color: st.ink, bold: true });
  T(s, C.s3.story, { x: 0.85, y: 5.15, w: 6.4, h: 1.0, size: 12, color: st.soft, lead: 15 });
  T(s, "“" + C.s3.takeaway + "”", { x: 0.85, y: 6.25, w: 6.4, h: 0.4, size: 14, color: st.accent, italic: true });
  /* 右侧两张待补卡 */
  C.s3.pend.forEach((p, i) => {
    const y = 2.35 + i * 1.9;
    s.addShape("rect", { x: 7.6, y, w: 5.0, h: 1.65, fill: { color: st.paper }, line: { color: st.soft, width: 1, dashType: "dash" } });
    T(s, p[0], { x: 7.9, y: y + 0.3, w: 3, h: 0.4, size: 16, bold: true });
    T(s, p[1], { x: 7.9, y: y + 0.8, w: 4.4, h: 0.35, size: 12, color: st.soft });
  });
  footer(s, 3);
}

/* ============ 4 工作不足 ============ */
{
  const s = S();
  T(s, "・ 第 03 章 · 盘点", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "工作不足", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  rule(s, 0.85, 2.0, W - 0.7, st.line);
  C.s4.rows.forEach((r, i) => {
    const y = 2.5 + i * 1.02;
    T(s, ["I", "II", "III", "IV"][i], { x: 1.1, y, w: 1.6, h: 0.6, size: 26, bold: true, color: st.accent, font: F_LT });
    T(s, r + "　［待补］", { x: 2.8, y: y + 0.08, w: 6, h: 0.5, size: 17, bold: true });
    T(s, C.s4.step, { x: 10.2, y: y + 0.18, w: 2.4, h: 0.3, size: 11, color: st.faint, align: "right" });
    if (i < 3) rule(s, 1.1, y + 0.72, W - 2.2, st.line);
  });
  T(s, C.s4.motto, { x: 6.3, y: 6.7, w: 6.2, h: 0.4, size: 13.5, color: st.pine, align: "right", bold: true });
  footer(s, 4);
}

/* ============ 5 成长收获 ============ */
{
  const s = S();
  T(s, "・ 第 04 章 · 收获", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "成长收获", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  rule(s, 0.85, 2.0, W - 1.7, st.line);
  T(s, "技能清点", { x: 0.85, y: 2.3, w: 4, h: 0.3, size: 12, color: st.soft, track: 2, bold: true });
  C.s5.skills.forEach((sk, i) => { chip(s, 0.85 + i * 1.32, 2.85, 1.18, 0.5, "・" + sk, st.pine, 12); });
  C.s5.growth.forEach((g, i) => {
    const y = 4.0 + i * 0.9;
    T(s, "0" + (i + 1), { x: 0.85, y, w: 1, h: 0.4, size: 15, bold: true, color: st.accent, font: F_LT });
    T(s, g[0], { x: 2.0, y, w: 2.6, h: 0.4, size: 15, bold: true });
    T(s, g[1], { x: 5.0, y, w: 4.5, h: 0.4, size: 12, color: st.soft });
    if (i < 2) rule(s, 0.85, y + 0.55, 8.4, st.line);
  });
  T(s, C.s5.motto, { x: 0.85, y: 6.75, w: 8, h: 0.4, size: 14, color: st.accent, bold: true });
  footer(s, 5);
}

/* ============ 6 成长之路 ============ */
{
  const s = S();
  T(s, "・ 第 05 章 · 四季行", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "成长之路", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  rule(s, 0.85, 2.0, W - 1.7, st.line);
  rule(s, 1.4, 4.0, W - 3.0, st.soft);
  C.s6.qt.forEach((q, i) => {
    const cx = 1.7 + i * 2.85;
    s.addShape("oval", { x: cx - 0.28, y: 3.6, w: 0.56, h: 0.56, fill: { color: st.paper }, line: { color: st.pine, width: 1.4 } });
    T(s, q[0], { x: cx - 0.2, y: 3.68, w: 0.4, h: 0.4, size: 12, bold: true, color: st.pine, align: "center", font: F_LT });
    T(s, q[0], { x: cx - 1.2, y: 2.5, w: 2.4, h: 0.4, size: 12, color: st.soft, align: "center", bold: true, track: 2 });
    T(s, q[1], { x: cx - 1.2, y: 4.35, w: 2.4, h: 0.4, size: 14, bold: true, align: "center", font: F_CN });
    T(s, "关键事件与成长 · 待补", { x: cx - 1.2, y: 4.85, w: 2.4, h: 0.3, size: 10.5, color: st.faint, align: "center" });
  });
  T(s, C.s6.motto, { x: 0.85, y: 6.0, w: 9, h: 0.4, size: 13.5, color: st.pine, bold: true });
  footer(s, 6);
}

/* ============ 7 经验反思 ============ */
{
  const s = S();
  T(s, "・ 第 06 章 · 复盘", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "经验反思", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  rule(s, 0.85, 2.0, W - 1.7, st.line);
  C.s7.list.forEach((r, i) => {
    const y = 2.3 + i * 1.35;
    T(s, "0" + (i + 1), { x: 0.85, y, w: 1, h: 0.5, size: 16, bold: true, color: st.accent, font: F_LT });
    T(s, r[0], { x: 2.0, y, w: 2.6, h: 0.4, size: 16, bold: true });
    T(s, r[1], { x: 2.0, y: y + 0.45, w: 5.2, h: 0.7, size: 12, color: st.soft, lead: 14 });
  });
  /* 右侧对比 */
  T(s, "现在 · " + C.s7.now, { x: 7.6, y: 2.2, w: 3, h: 0.3, size: 12, color: st.accent, bold: true });
  panel(s, 7.6, 2.55, 5.0, 1.5);
  s.addShape("rect", { x: 7.9, y: 2.8, w: 0.5, h: 0.58, fill: { color: "2B579A" }, line: { width: 0 } });
  T(s, "W", { x: 7.9, y: 2.83, w: 0.5, h: 0.52, size: 20, color: "FFFFFF", align: "center", valign: "middle", font: F_LT });
  C.s7.nowPts.forEach((p, i) => T(s, "・" + p, { x: 8.7, y: 2.85 + i * 0.34, w: 3.7, h: 0.3, size: 11.5, color: "8F6B6A" }));
  T(s, "→", { x: 8.2, y: 4.05, w: 2, h: 0.5, size: 20, color: st.pine, align: "center", font: F_LT });
  T(s, "期望 · " + C.s7.future, { x: 7.6, y: 4.7, w: 4, h: 0.3, size: 12, color: st.pine, bold: true });
  panel(s, 7.6, 5.05, 5.0, 1.25);
  T(s, C.s7.form, { x: 7.9, y: 5.25, w: 4.5, h: 0.35, size: 11, color: st.ink });
  s.addShape("rect", { x: 7.9, y: 5.75, w: 1.5, h: 0.4, fill: { color: st.pine }, line: { width: 0 } });
  T(s, C.s7.btn, { x: 7.9, y: 5.75, w: 1.5, h: 0.4, size: 10.5, color: "FFFFFF", align: "center", valign: "middle", bold: true });
  T(s, C.s7.ok, { x: 9.6, y: 5.75, w: 2.4, h: 0.4, size: 12, color: st.pine, bold: true });
  T(s, "—— " + C.s7.credo + " ——", { x: 3.4, y: 6.6, w: 9.5, h: 0.4, size: 14.5, color: st.accent, bold: true, align: "center", font: F_CN });
  footer(s, 7);
}

/* ============ 8 未来规划 ============ */
{
  const s = S();
  T(s, "・ 第 07 章 · 展望", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "未来规划", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  T(s, "· " + C.s8.subtitle, { x: 6.3, y: 1.15, w: 6.2, h: 0.4, size: 13, color: st.soft, align: "right" });
  panel(s, 0.85, 2.35, 5.3, 4.0, st.paper);
  T(s, "现 · " + C.s8.leftTitle, { x: 1.1, y: 2.6, w: 4.4, h: 0.35, size: 13, color: st.accent, bold: true });
  T(s, C.s8.leftBig, { x: 1.1, y: 3.0, w: 2.4, h: 1.0, size: 48, bold: true, font: F_LT });
  T(s, C.s8.leftBigTxt, { x: 3.3, y: 3.35, w: 2.6, h: 0.4, size: 12, color: st.ink, bold: true });
  T(s, C.s8.leftInst, { x: 1.1, y: 4.1, w: 4.8, h: 0.3, size: 11.5, color: st.soft });
  T(s, C.s8.leftShare, { x: 1.1, y: 4.45, w: 4.8, h: 0.3, size: 11.5, color: st.soft });
  T(s, "・" + C.s8.leftPro, { x: 1.1, y: 4.9, w: 4.8, h: 0.3, size: 12, color: st.pine, bold: true });
  T(s, "・" + C.s8.leftCon, { x: 1.1, y: 5.25, w: 4.8, h: 0.3, size: 12, color: st.accent, bold: true });
  T(s, "晚上挂着跑任务，早上看结果。", { x: 1.1, y: 5.65, w: 4.8, h: 0.3, size: 11, color: st.faint });
  T(s, "→", { x: 6.3, y: 3.8, w: 0.8, h: 0.6, size: 26, color: st.accent, align: "center", font: F_LT });
  T(s, C.s8.arrow, { x: 6.3, y: 4.5, w: 0.8, h: 0.3, size: 11, color: st.soft, align: "center" });
  panel(s, 7.35, 2.35, 5.3, 4.0, st.paper);
  T(s, "未来 · " + C.s8.rightTitle, { x: 7.6, y: 2.6, w: 4.6, h: 0.35, size: 13, color: st.pine, bold: true });
  C.s8.dept.forEach((d, i) => {
    const y = 3.1 + i * 0.72;
    T(s, d[0], { x: 7.6, y, w: 1.4, h: 0.35, size: 13, bold: true, color: d[2] ? st.accent : st.ink });
    T(s, d[1], { x: 9.3, y, w: 1.6, h: 0.35, size: 13.5, bold: true, color: st.ink, font: F_LT });
    T(s, "独立模型 · 独立记忆", { x: 11.0, y: y + 0.02, w: 1.6, h: 0.3, size: 10.5, color: st.faint });
    if (d[2]) rule(s, 7.6, y + 0.48, 5.0, st.accent);
  });
  T(s, "・" + C.s8.rightNote, { x: 7.6, y: 5.35, w: 4.9, h: 0.6, size: 11, color: st.soft, lead: 13 });
  T(s, C.s8.tech, { x: 7.6, y: 5.95, w: 4.9, h: 0.3, size: 11, color: st.faint });
  /* 行动项 */
  C.s8.acts.forEach((a, i) => { chip(s, 0.85 + i * 2.1, 6.6, 1.95, 0.45, a, st.pine, 13); });
  footer(s, 8);
}

/* ============ 9 终极展望 ============ */
{
  const s = S();
  T(s, "・ 第 08 章 · 匠心", { x: 0.85, y: 0.55, w: 6, h: 0.3, size: 11, color: st.pine, track: 2, bold: true });
  T(s, "终极展望", { x: 0.85, y: 0.9, w: 8, h: 0.7, size: 34, bold: true });
  T(s, "· " + C.s9.subtitle, { x: 6.3, y: 1.15, w: 6.2, h: 0.4, size: 13, color: st.soft, align: "right" });
  /* CEO 框 */
  panel(s, 4.5, 2.3, 4.3, 0.9, st.paper);
  s.addShape("rect", { x: 4.5, y: 2.3, w: 4.3, h: 0.9, fill: { color: st.paper }, line: { color: st.pine, width: 1.2 } });
  T(s, C.s9.ceo, { x: 4.6, y: 2.42, w: 4.1, h: 0.4, size: 16, bold: true, align: "center" });
  T(s, C.s9.ceo2, { x: 4.6, y: 2.85, w: 4.1, h: 0.3, size: 11, color: st.soft, align: "center" });
  rule(s, 0.85, 2.0, 0, st.pine); /* 占位零长线 */
  s.addShape("line", { x: 6.65, y: 3.2, w: 0, h: 0.3, line: { color: st.pine, width: 1 } });
  s.addShape("line", { x: 2.15, y: 3.5, w: 9.0, h: 0, line: { color: st.pine, width: 1 } });
  C.s9.deps.forEach((d, i) => {
    const x = 1.35 + i * 2.3;
    s.addShape("line", { x: x + 1.1, y: 3.48, w: 0, h: 0.26, line: { color: st.pine, width: 1 } });
    /* 框内 */
    panel(s, x, 3.75, 1.9, 1.0, st.alt);
    T(s, d, { x, y: 3.9, w: 1.9, h: 0.35, size: 14, bold: true, align: "center" });
    T(s, "蒸馏知识", { x, y: 4.32, w: 1.9, h: 0.3, size: 10.5, color: st.soft, align: "center" });
  });
  /* 场景 */
  C.s9.scenes.forEach((sc, i) => {
    const x = 0.85 + i * 4.45;
    panel(s, x, 5.25, 4.0, 1.05, st.paper);
    T(s, "０" + (i + 1) + "  " + sc[0], { x: x + 0.2, y: 5.45, w: 3.6, h: 0.35, size: 13, bold: true, color: st.accent });
    T(s, sc[1], { x: x + 0.2, y: 5.85, w: 3.6, h: 0.3, size: 10.5, color: st.soft });
  });
  T(s, "—— " + C.s9.credo + " ——", { x: 2.5, y: 6.7, w: 8.3, h: 0.4, size: 14, color: st.pine, bold: true, align: "center" });
  footer(s, 9);
}

/* ============ 10 结尾 ============ */
{
  const s = S();
  ring(s, 5.6, 1.3, 2.1, st.pine, 1);
  T(s, C.s10.kicker, { x: 2.5, y: 2.4, w: 8.3, h: 0.4, size: 12, color: st.pine, track: 5, bold: true, align: "center", font: F_LT });
  T(s, "感谢聆听", { x: 2.5, y: 2.8, w: 8.3, h: 1.1, size: 46, bold: true, align: "center" });
  T(s, "嘉 伟 · 2026", { x: 2.5, y: 4.1, w: 8.3, h: 0.5, size: 17, color: st.soft, track: 5, align: "center" });
  s.addShape("rect", { x: 6.0, y: 4.9, w: 0.5, h: 0.5, fill: { color: st.accent }, line: { width: 0 } });
  T(s, "嘉", { x: 6.0, y: 4.9, w: 0.5, h: 0.5, size: 15, color: "FFFFFF", align: "center", valign: "middle", font: F_CN });
  T(s, C.s10.down, { x: 3.4, y: 5.7, w: 6.5, h: 0.4, size: 13, color: st.faint, align: "center" });
}

pres.writeFile({ fileName: "年终总结_日式和纸.pptx" }).then(() => console.log("washi done"));