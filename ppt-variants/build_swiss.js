/* ============================================================
   风格 B · 瑞士国际主义（Swiss International）
   灵感：guizang swiss（克莱因蓝 IKB 主题）+ 网格点阵 · 极致字号对比
   纸白底 + 墨黑 + 克莱因蓝功能色；无衬线；大数字
   ============================================================ */
const pptxgen = require("pptxgenjs");
const C = require("./content.js");
const W = 13.33, H = 7.5;
const F = "微软雅黑", FL = "Arial";

const st = {
  paper: "FAFAF8", ink: "0A0A0A", grey1: "F0F0EC", grey2: "D4D4D2", grey3: "737373", accent: "002FA7",
};
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; pres.author = "嘉伟"; pres.title = "2026 年终总结 · 瑞士国际主义";
const S = () => { const s = pres.addSlide(); s.background = { color: st.paper }; return s; };

function T(s, txt, o) {
  const opt = { x: o.x, y: o.y, w: o.w, h: o.h, fontSize: o.size || 14, color: o.color || st.ink, bold: o.bold, align: o.align, valign: o.valign, margin: 0, fontFace: o.font || F, charSpacing: o.track, lineSpacing: o.lead };
  if (o.fill) opt.fill = { color: o.fill };
  s.addText(txt, opt);
}
function line(s, x, y, w, color = st.ink, width = 1) { s.addShape("line", { x, y, w, h: 0, line: { color, width } }); }
function vline(s, x, y, h, color = st.ink, width = 1) { s.addShape("line", { x, y, w: 0, h, line: { color, width } }); }
function box(s, x, y, w, h, fill, borderC, borderW = 1.5) { s.addShape("rect", { x, y, w, h, fill: fill ? { color: fill } : { color: st.paper }, line: borderC ? { color: borderC, width: borderW } : { width: 0 } }); }
function foot(s, n) { T(s, "JIAWEI / 2026", { x: 0.6, y: H - 0.5, w: 5, h: 0.3, size: 10, color: st.grey3, track: 2, font: FL }); if (n > 1 && n < 10) T(s, String(n).padStart(2, "0"), { x: W - 1.8, y: H - 0.72, w: 1.2, h: 0.55, size: 26, bold: true, align: "right", font: FL }); }
function kick(s, no, lab) { T(s, "[" + no + "]", { x: 0.6, y: 0.45, w: 1.6, h: 0.3, size: 12, bold: true, color: st.accent, font: FL }); if (lab) T(s, lab, { x: 1.9, y: 0.45, w: 6, h: 0.3, size: 11, color: st.grey3, track: 2, font: FL }); }
function head(s, txt) { T(s, txt, { x: 0.6, y: 0.82, w: 12, h: 0.8, size: 42, bold: true }); line(s, 0.6, 1.95, W - 1.2); }

/* ===== 1 封面 ===== */
{
  const s = S();
  for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) box(s, 0.55 + c * 0.22, 6.1 + r * 0.18, 0.06, 0.06, st.ink, null, 0);
  T(s, "JIAWEI / 2026", { x: 0.6, y: 0.55, w: 5, h: 0.35, size: 12, track: 3, font: FL });
  T(s, "ANNUAL REVIEW", { x: W - 3.4, y: 0.55, w: 2.8, h: 0.35, size: 11, color: st.grey3, align: "right", track: 3, font: FL });
  box(s, 0.6, 5.7, 0.5, 0.5, st.accent, null, 0);
  T(s, "年终总结", { x: 0.6, y: 2.1, w: 9, h: 1.6, size: 88, bold: true });
  T(s, "嘉伟的年度故事 · 2026", { x: 0.6, y: 3.95, w: 8, h: 0.5, size: 17, color: st.grey3, track: 2 });
  T(s, "忙碌、充实，有不少收获，也发现了不少新方向。", { x: 0.6, y: 4.55, w: 9, h: 0.4, size: 13, color: st.grey3 });
  line(s, 0.6, 5.35, 12.1);
  const rr = ["RESPONSIBLE  嘉伟", "FORMAT  13.33 × 7.5", "TYPE  微软雅黑", "GOAL  年度汇报"];
  rr.forEach((r, i) => T(s, r, { x: 9.0, y: 2.15 + i * 0.5, w: 3.8, h: 0.3, size: 11, color: st.grey3, align: "right", font: FL }));
}

/* ===== 2 工作总结 ===== */
{
  const s = S();
  kick(s, "01"); head(s, "工作总结");
  line(s, 0.6, 2.2, W - 1.2);
  T(s, "忙碌、充实，有不少收获，也发现了不少新方向。", { x: 0.6, y: 2.0, w: 10, h: 0.4, size: 14 });
  C.s2.metrics.forEach((m, i) => {
    const x = 0.6 + i * 4.1;
    box(s, x, 3.1, 3.9, 1.95, null, st.ink, 1.5);
    T(s, m[0], { x, y: 3.45, w: 3.9, h: 0.9, size: 44, bold: true, align: "center", font: FL });
    T(s, m[1].toUpperCase(), { x, y: 4.42, w: 3.9, h: 0.35, size: 12, color: st.grey3, align: "center", track: 2 });
    T(s, "[ 待填入 ]", { x, y: 4.78, w: 3.9, h: 0.3, size: 10, color: st.grey3, align: "center", font: FL });
  });
  line(s, 0.6, 5.5, W - 1.2);
  C.s2.pillars.forEach((p, i) => {
    const x = 0.6 + i * 4.1;
    T(s, "№" + (i + 1) + "  " + p[0], { x, y: 5.85, w: 3.9, h: 0.35, size: 14, bold: true });
    T(s, p[1], { x, y: 6.25, w: 3.9, h: 0.3, size: 12, color: st.grey3 });
  });
  T(s, C.s2.note, { x: 0.6, y: 6.7, w: 12, h: 0.3, size: 11, color: st.grey3 });
  foot(s, 2);
}

/* ===== 3 工作亮点 ===== */
{
  const s = S();
  kick(s, "02"); head(s, "工作亮点");
  T(s, "№1", { x: 0.6, y: 1.85, w: 3, h: 0.4, size: 14, color: st.accent, bold: true, font: FL });
  T(s, "智能改图", { x: 0.6, y: 2.15, w: 6, h: 0.8, size: 34, bold: true });
  T(s, "说需求 → AI 改好图片", { x: 0.6, y: 3.05, w: 6, h: 0.4, size: 15, color: st.accent, bold: true });
  T(s, "传统链路　开会 → 传达 CDI → 等返稿", { x: 0.6, y: 3.55, w: 6.2, h: 0.35, size: 13, color: st.grey3 });
  box(s, 0.6, 4.2, 6.2, 0.05, st.ink, null, 0);
  T(s, C.s3.story, { x: 0.6, y: 4.5, w: 6.2, h: 1.0, size: 12, color: st.grey3, lead: 15 });
  T(s, C.s3.takeaway, { x: 0.6, y: 5.65, w: 6.2, h: 0.4, size: 14, bold: true });
  C.s3.pend.forEach((p, i) => {
    const y = 2.1 + i * 1.9;
    box(s, 7.4, y, 5.3, 1.7, st.grey1, null, 0);
    T(s, "0" + (i + 2), { x: 7.65, y: y + 0.15, w: 1, h: 0.35, size: 13, bold: true, color: st.accent, font: FL });
    T(s, p[0], { x: 8.6, y: y + 0.15, w: 2, h: 0.35, size: 15, bold: true });
    T(s, p[1], { x: 7.65, y: y + 0.65, w: 4.8, h: 0.35, size: 13, color: st.grey3 });
    T(s, "[ TBD ]", { x: 7.65, y: y + 1.15, w: 2, h: 0.3, size: 10, color: st.grey3, font: FL });
  });
  foot(s, 3);
}

/* ===== 4 工作不足 ===== */
{
  const s = S();
  kick(s, "03"); head(s, "工作不足");
  C.s4.rows.forEach((r, i) => {
    const y = 2.0 + i * 1.1;
    T(s, "0" + (i + 1), { x: 0.6, y, w: 1.4, h: 0.6, size: 30, bold: true, color: st.accent, font: FL });
    T(s, r + "　［待补］", { x: 2.2, y: y + 0.1, w: 6, h: 0.45, size: 17, bold: true });
    T(s, C.s4.step, { x: 9.4, y: y + 0.18, w: 3.2, h: 0.3, size: 11, color: st.grey3, align: "right" });
    if (i < 3) line(s, 0.6, y + 0.78, W - 1.2);
  });
  T(s, C.s4.motto, { x: 6.2, y: 6.6, w: 6.5, h: 0.4, size: 14, bold: true, align: "right" });
  foot(s, 4);
}

/* ===== 5 成长收获 ===== */
{
  const s = S();
  kick(s, "04"); head(s, "成长收获");
  C.s5.skills.forEach((sk, i) => {
    const x = 0.6 + i * 2.42;
    box(s, x, 2.1, 2.2, 0.65, null, st.ink, 1);
    T(s, sk, { x, y: 2.1, w: 2.2, h: 0.65, size: 13, bold: true, align: "center", valign: "middle" });
  });
  C.s5.growth.forEach((g, i) => {
    const y = 3.35 + i * 1.0;
    T(s, "/ 0" + (i + 1), { x: 0.6, y, w: 1.6, h: 0.4, size: 15, bold: true, color: st.accent, font: FL });
    T(s, g[0], { x: 2.3, y, w: 3, h: 0.4, size: 16, bold: true });
    T(s, g[1], { x: 5.5, y, w: 6.5, h: 0.4, size: 13, color: st.grey3 });
    if (i < 2) line(s, 0.6, y + 0.55, W - 1.2);
  });
  T(s, C.s5.motto, { x: 0.6, y: 6.85, w: 10, h: 0.4, size: 14, bold: true });
  foot(s, 5);
}

/* ===== 6 成长之路 ===== */
{
  const s = S();
  kick(s, "05"); head(s, "成长之路");
  line(s, 1.2, 3.45, W - 2.4, st.ink, 2);
  C.s6.qt.forEach((q, i) => {
    const cx = 1.6 + i * 2.95;
    box(s, cx - 0.32, 3.13, 0.64, 0.64, st.accent, null, 0);
    T(s, q[0], { x: cx - 0.28, y: 3.2, w: 0.6, h: 0.5, size: 15, bold: true, color: "FFFFFF", align: "center", valign: "middle", font: FL });
    T(s, q[0] + " 季度", { x: cx - 1.3, y: 2.3, w: 2.6, h: 0.35, size: 12, color: st.grey3, align: "center", track: 2 });
    box(s, cx - 1.3, 4.0, 2.6, 1.7, null, st.ink, 1);
    T(s, q[1], { x: cx - 1.2, y: 4.3, w: 2.4, h: 0.4, size: 14, bold: true, align: "center" });
    T(s, "关键事件 · 待补", { x: cx - 1.2, y: 4.9, w: 2.4, h: 0.3, size: 11, color: st.grey3, align: "center" });
    T(s, "——", { x: cx - 1.2, y: 5.25, w: 2.4, h: 0.3, size: 18, color: st.grey2, align: "center", font: FL });
  });
  T(s, C.s6.motto, { x: 0.6, y: 6.3, w: 10, h: 0.4, size: 14, bold: true });
  foot(s, 6);
}

/* ===== 7 经验反思 ===== */
{
  const s = S();
  kick(s, "06"); head(s, "经验反思");
  C.s7.list.forEach((r, i) => {
    const y = 2.0 + i * 1.35;
    T(s, "0" + (i + 1), { x: 0.6, y, w: 1.2, h: 0.5, size: 24, bold: true, color: st.accent, font: FL });
    T(s, r[0], { x: 2.1, y, w: 3, h: 0.4, size: 16, bold: true });
    T(s, r[1], { x: 2.1, y: y + 0.45, w: 5.0, h: 0.7, size: 12, color: st.grey3, lead: 14 });
  });
  T(s, "NOW · " + C.s7.now, { x: 7.6, y: 1.8, w: 3.5, h: 0.3, size: 11, bold: true, color: st.grey3, font: FL });
  box(s, 7.6, 2.15, 5.2, 1.7, st.grey1, null, 0);
  box(s, 7.85, 2.45, 0.5, 0.6, "2B579A", null, 0);
  T(s, "W", { x: 7.85, y: 2.48, w: 0.5, h: 0.54, size: 22, bold: true, color: "FFFFFF", align: "center", valign: "middle", font: FL });
  C.s7.nowPts.forEach((p, i) => T(s, "— " + p, { x: 8.65, y: 2.35 + i * 0.42, w: 4.0, h: 0.3, size: 12, color: st.grey3 }));
  T(s, "→", { x: 8.85, y: 3.95, w: 1.6, h: 0.6, size: 26, bold: true, align: "center", color: st.accent, font: FL });
  T(s, "未来 · " + C.s7.future, { x: 7.6, y: 4.75, w: 4, h: 0.3, size: 12, bold: true, color: st.accent });
  box(s, 7.6, 5.1, 5.2, 1.1, st.ink, null, 0);
  T(s, C.s7.form, { x: 7.9, y: 5.3, w: 4.6, h: 0.35, size: 11, color: "FFFFFF" });
  T(s, C.s7.btn + "  " + C.s7.ok, { x: 7.9, y: 5.75, w: 4.6, h: 0.35, size: 13, bold: true, color: st.accent });
  T(s, C.s7.credo, { x: 0.6, y: 6.2, w: 12, h: 0.4, size: 16, bold: true, align: "center" });
  foot(s, 7);
}

/* ===== 8 未来规划 ===== */
{
  const s = S();
  kick(s, "07"); head(s, "未来规划");
  T(s, C.s8.subtitle, { x: 0.6, y: 1.7, w: 9, h: 0.4, size: 15, bold: true, color: st.grey3 });
  box(s, 0.6, 2.3, 5.5, 4.05, null, st.ink, 1.5);
  T(s, "现状", { x: 0.85, y: 2.55, w: 2, h: 0.4, size: 14, bold: true });
  T(s, C.s8.leftBig, { x: 0.85, y: 3.05, w: 2.6, h: 1.0, size: 64, bold: true, font: FL });
  T(s, "张 GPU 卡 · 同一机房", { x: 3.4, y: 3.45, w: 2.4, h: 0.4, size: 13, bold: true });
  T(s, C.s8.leftInst, { x: 0.85, y: 4.3, w: 4.6, h: 0.9, size: 11.5, color: st.grey3, lead: 14 });
  T(s, C.s8.leftShare, { x: 0.85, y: 5.15, w: 4.6, h: 0.3, size: 11.5, color: st.grey3 });
  line(s, 0.85, 5.55, 4.6);
  T(s, C.s8.leftPro, { x: 0.85, y: 5.75, w: 4.6, h: 0.3, size: 12, bold: true, color: st.accent });
  T(s, C.s8.leftCon, { x: 0.85, y: 6.05, w: 4.6, h: 0.3, size: 12, color: st.grey3 });
  T(s, "→", { x: 6.0, y: 3.4, w: 1.2, h: 0.8, size: 40, bold: true, align: "center", color: st.accent, font: FL });
  T(s, "CHANGE", { x: 6.1, y: 4.4, w: 1.1, h: 0.3, size: 10, color: st.grey3, align: "center", font: FL });
  box(s, 7.5, 2.2, 5.2, 4.1, st.ink, null, 0);
  T(s, "未来 · " + C.s8.rightTitle, { x: 7.75, y: 2.5, w: 4.6, h: 0.4, size: 15, bold: true, color: "FFFFFF" });
  C.s8.dept.forEach((d, i) => {
    const y = 3.25 + i * 0.85;
    T(s, d[0], { x: 7.75, y, w: 1.6, h: 0.35, size: 15, bold: true, color: "FFFFFF" });
    T(s, d[1], { x: 9.4, y, w: 1.9, h: 0.35, size: 16, bold: true, color: d[2] ? "FFD500" : "FFFFFF", font: FL });
    T(s, "独立模型 · 独立记忆", { x: 11.3, y: y + 0.02, w: 1.3, h: 0.35, size: 10, color: st.grey2 });
  });
  T(s, C.s8.rightNote, { x: 7.75, y: 5.4, w: 4.6, h: 0.55, size: 11, color: st.grey2, lead: 13 });
  T(s, C.s8.tech, { x: 7.75, y: 5.95, w: 4.6, h: 0.3, size: 11, color: st.grey2 });
  C.s8.acts.forEach((a, i) => {
    const x = 0.6 + i * 3.9;
    box(s, x, 6.55, 3.6, 0.5, st.grey1, st.ink, 1);
    T(s, "0" + (i + 1) + " " + a, { x: x + 0.1, y: 6.55, w: 3.4, h: 0.5, size: 12.5, bold: true, align: "center", valign: "middle" });
  });
  foot(s, 8);
}

/* ===== 9 终极展望 ===== */
{
  const s = S();
  kick(s, "08"); head(s, "终极展望");
  T(s, C.s9.subtitle, { x: 0.6, y: 1.7, w: 9, h: 0.4, size: 15, bold: true, color: st.grey3 });
  box(s, 4.7, 2.1, 4.0, 0.85, st.accent, null, 0);
  T(s, C.s9.ceo, { x: 4.8, y: 2.2, w: 3.8, h: 0.5, size: 18, bold: true, color: "FFFFFF", align: "center" });
  T(s, C.s9.ceo2, { x: 4.8, y: 2.62, w: 3.8, h: 0.28, size: 11, color: "FFFFFF", align: "center" });
  vline(s, 6.7, 3.05, 0.35, st.grey3, 2);
  line(s, 2.2, 3.45, 9.0, st.grey3, 1);
  C.s9.deps.forEach((d, i) => {
    const x = 1.4 + i * 2.4;
    vline(s, x + 1.0, 3.45, 0.25, st.grey3, 1);
    box(s, x, 3.75, 2.0, 1.05, null, st.ink, 1.5);
    T(s, d, { x: x + 0.05, y: 3.95, w: 1.9, h: 0.4, size: 15, bold: true, align: "center" });
    T(s, "蒸馏知识", { x: x + 0.05, y: 4.38, w: 1.9, h: 0.28, size: 10, color: st.grey3, align: "center" });
  });
  C.s9.scenes.forEach((sc, i) => {
    const x = 0.6 + i * 4.2;
    box(s, x, 5.35, 3.9, 1.05, null, st.grey2, 1);
    T(s, "0" + (i + 1) + "  " + sc[0], { x: x + 0.2, y: 5.55, w: 3.5, h: 0.35, size: 13, bold: true, color: st.accent });
    T(s, sc[1], { x: x + 0.2, y: 5.95, w: 3.5, h: 0.3, size: 11, color: st.grey3 });
  });
  T(s, C.s9.credo, { x: 0.6, y: 6.85, w: 12, h: 0.4, size: 15, bold: true, align: "center" });
  foot(s, 9);
}

/* ===== 10 结尾 ===== */
{
  const s = S();
  T(s, "THANK YOU", { x: 0.6, y: 1.2, w: 12, h: 0.4, size: 13, color: st.grey3, track: 5, align: "center", font: FL });
  T(s, "感谢聆听", { x: 0.6, y: 2.5, w: 12, h: 1.4, size: 72, bold: true, align: "center" });
  line(s, 5.3, 4.35, 2.7, st.ink, 2);
  T(s, C.s10.sub, { x: 0.6, y: 4.6, w: 12, h: 0.5, size: 20, align: "center", track: 4 });
  T(s, C.s10.down, { x: 0.6, y: 5.35, w: 12, h: 0.4, size: 14, color: st.grey3, align: "center" });
  box(s, 6.0, 6.1, 1.3, 0.5, st.accent, null, 0);
  T(s, "2027", { x: 6.0, y: 6.1, w: 1.3, h: 0.5, size: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", font: FL });
}

pres.writeFile({ fileName: "年终总结_瑞士国际主义.pptx" }).then(() => console.log("swiss done"));