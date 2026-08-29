/* ============================================================
   风格 C · 极简奢华（Minimalist Luxury）
   灵感：slidesage minimalist-luxury 设计令牌
   暖白底 + 近黑墨 + 单一古铜金强调；衬线大数字；大量留白；细线
   ============================================================ */
const pptxgen = require("pptxgenjs");
const C = require("./content.js");
const W = 13.33, H = 7.5;
const F = "微软雅黑", FL = "Georgia";

const st = {
  bg: "FBFAF7", alt: "F1EEE7", ink: "1A1A1A", soft: "8A8377", faint: "B9B09F",
  gold: "B08D57", line: "DFD9CD",
};
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; pres.author = "嘉伟"; pres.title = "2026 年终总结 · 极简奢华";
const S = () => { const s = pres.addSlide(); s.background = { color: st.bg }; return s; };

function T(s, txt, o) {
  const opt = { x: o.x, y: o.y, w: o.w, h: o.h, fontSize: o.size || 14, color: o.color || st.ink, bold: o.bold, align: o.align, valign: o.valign, margin: 0, fontFace: o.font || F, charSpacing: o.track, lineSpacing: o.lead, italic: o.italic };
  s.addText(txt, opt);
}
function hair(s, y, x = 1.0, w = W - 2.0, color = st.line) { s.addShape("line", { x, y, w, h: 0, line: { color, width: 0.75 } }); }
function kick(s, t) { T(s, t, { x: 1.0, y: 0.55, w: 8, h: 0.3, size: 11, color: st.gold, track: 3, font: FL }); }
function head(s, t) { T(s, t, { x: 1.0, y: 0.9, w: 11, h: 0.7, size: 33, bold: true }); hair(s, 1.95); }
function foot(s, n) { T(s, "JIAWEI · MMXXVI", { x: 1.0, y: H - 0.5, w: 6, h: 0.3, size: 10, color: st.soft, track: 2, font: FL }); if (n > 1 && n < 10) T(s, String(n).padStart(2, "0") + " / 10", { x: W - 3.0, y: H - 0.5, w: 2, h: 0.3, size: 10, color: st.soft, align: "right", font: FL }); }
function stat(s, x, y, num, label, sub) {
  T(s, num, { x, y, w: 3.2, h: 1.0, size: 54, bold: true, color: st.gold, font: FL });
  T(s, label, { x, y: y + 1.0, w: 3.2, h: 0.4, size: 13, color: st.ink, bold: true, track: 1 });
  if (sub) T(s, sub, { x, y: y + 1.4, w: 3.2, h: 0.3, size: 11, color: st.soft });
}

/* ===== 1 封面 ===== */
{
  const s = S();
  s.addShape("rect", { x: 0.5, y: 0.5, w: W - 1.0, h: H - 1.0, fill: { color: st.bg }, line: { color: st.soft, width: 0.75 } });
  T(s, "JIAWEI · MMXXVI", { x: 1.4, y: 1.0, w: 6, h: 0.3, size: 11, color: st.gold, track: 3, font: FL });
  T(s, "A PRIVATE ARCHIVE · 2026", { x: W - 4.6, y: 1.0, w: 3.2, h: 0.3, size: 10, color: st.soft, align: "right", track: 2 });
  T(s, "二〇二六 · 年终总结", { x: 1.4, y: 4.35, w: 8, h: 0.7, size: 40, bold: true });
  T(s, "嘉伟的年度故事", { x: 1.4, y: 5.2, w: 8, h: 0.5, size: 17, color: st.soft, track: 2 });
  T(s, "宜：回望 · 复盘 · 再出发", { x: 1.4, y: 5.95, w: 8, h: 0.4, size: 12, color: st.gold });
  hair(s, 6.55, 1.4, 4.6);
}

/* ===== 2 工作总结 ===== */
{
  const s = S();
  kick(s, "№01 · 全年总览"); head(s, "工作总结");
  const mx = 1.0;
  C.s2.metrics.forEach((m, i) => stat(s, mx + i * 3.65, 2.55, m[0], m[1], "〔待填入〕"));
  hair(s, 4.35, mx, 8.2);
  T(s, "“" + C.s2.lead + "”", { x: mx, y: 4.6, w: 8.2, h: 0.6, size: 15, italic: true, color: st.ink });
  C.s2.pillars.forEach((p, i) => {
    T(s, "0" + (i + 1), { x: mx, y: 5.45 + i * 0.55, w: 0.8, h: 0.35, size: 13, color: st.gold, font: FL });
    T(s, p[0], { x: 1.8, y: 5.45 + i * 0.55, w: 2.6, h: 0.35, size: 14, bold: true });
    T(s, p[1], { x: 4.6, y: 5.45 + i * 0.55, w: 4.4, h: 0.35, size: 12, color: st.soft });
  });
  T(s, C.s2.note, { x: 9.0, y: 2.7, w: 3.4, h: 1.2, size: 11, color: st.soft, lead: 15 });
  foot(s, 2);
}

/* ===== 3 工作亮点 ===== */
{
  const s = S();
  kick(s, "№02 · 高光时刻"); head(s, "工作亮点");
  T(s, "01", { x: 1.0, y: 2.3, w: 2.2, h: 1.3, size: 74, bold: true, color: st.gold, font: FL });
  T(s, "智能改图", { x: 3.3, y: 2.95, w: 4.4, h: 0.6, size: 27, bold: true });
  T(s, C.s3.heroSub, { x: 3.3, y: 3.6, w: 4.4, h: 0.35, size: 13, color: st.soft });
  T(s, C.s3.newFlow, { x: 1.0, y: 4.3, w: 6.6, h: 0.35, size: 14, bold: true });
  T(s, C.s3.oldFlow, { x: 1.0, y: 4.75, w: 6.6, h: 0.35, size: 12.5, color: st.soft });
  T(s, C.s3.story, { x: 1.0, y: 5.35, w: 6.6, h: 0.9, size: 12, color: st.soft, lead: 15 });
  T(s, "「" + C.s3.takeaway + "」", { x: 1.0, y: 6.3, w: 6.6, h: 0.4, size: 14, bold: true, color: st.gold });
  C.s3.pend.forEach((p, i) => {
    const y = 2.4 + i * 2.0;
    T(s, "0" + (i + 2), { x: 8.4, y, w: 1, h: 0.4, size: 13, color: st.gold, font: FL });
    T(s, p[0], { x: 9.3, y, w: 3, h: 0.4, size: 16, bold: true });
    T(s, p[1], { x: 9.3, y: y + 0.45, w: 3.2, h: 0.35, size: 12, color: st.soft });
    hair(s, y + 1.1, 8.4, 3.9);
  });
  foot(s, 3);
}

/* ===== 4 工作不足 ===== */
{
  const s = S();
  kick(s, "№03 · 直面"); head(s, "工作不足");
  C.s4.rows.forEach((r, i) => {
    const y = 2.3 + i * 1.15;
    T(s, "0" + (i + 1), { x: 1.0, y, w: 1.2, h: 0.6, size: 22, color: st.gold, font: FL });
    T(s, r + "　〔待补〕", { x: 2.5, y: y + 0.1, w: 6, h: 0.5, size: 17, bold: true });
    T(s, C.s4.step, { x: 9.0, y: y + 0.2, w: 3.4, h: 0.3, size: 11, color: st.soft, align: "right" });
    if (i < 3) hair(s, y + 0.85, 1.0, 11.3);
  });
  T(s, C.s4.motto, { x: 6.5, y: 6.85, w: 5.8, h: 0.4, size: 14, bold: true, color: st.gold, align: "right" });
  foot(s, 4);
}

/* ===== 5 成长收获 ===== */
{
  const s = S();
  kick(s, "№04 · 积累"); head(s, "成长收获");
  T(s, C.s5.skills.join("　·　"), { x: 1.0, y: 2.35, w: 11.0, h: 0.5, size: 14, bold: true, color: st.soft, track: 1 });
  C.s5.growth.forEach((g, i) => {
    const y = 3.5 + i * 1.1;
    hair(s, y - 0.25, 1.0, 11.3);
    T(s, "0" + (i + 1), { x: 1.0, y, w: 1.2, h: 0.5, size: 18, color: st.gold, font: FL });
    T(s, g[0], { x: 2.4, y, w: 3, h: 0.5, size: 16, bold: true });
    T(s, g[1], { x: 5.6, y, w: 6.4, h: 0.5, size: 12.5, color: st.soft });
  });
  T(s, C.s5.motto, { x: 1.0, y: 6.8, w: 10, h: 0.4, size: 14, bold: true, color: st.gold });
  foot(s, 5);
}

/* ===== 6 成长之路 ===== */
{
  const s = S();
  kick(s, "№05 · 四季"); head(s, "成长之路");
  hair(s, 3.5, 1.2, 10.9, st.ink);
  C.s6.qt.forEach((q, i) => {
    const cx = 1.7 + i * 2.85;
    s.addShape("oval", { x: cx - 0.14, y: 3.36, w: 0.28, h: 0.28, fill: { color: st.gold }, line: { width: 0 } });
    T(s, q[0], { x: cx - 1.25, y: 1.95, w: 2.5, h: 0.35, size: 12, color: st.gold, align: "center", track: 3, font: FL });
    T(s, q[1], { x: cx - 1.25, y: 4.0, w: 2.5, h: 0.4, size: 14, bold: true, align: "center" });
    T(s, "— 待补 —", { x: cx - 1.25, y: 4.55, w: 2.5, h: 0.3, size: 11, color: st.soft, align: "center" });
  });
  T(s, C.s6.motto, { x: 1.0, y: 6.2, w: 10, h: 0.4, size: 14, bold: true });
  foot(s, 6);
}

/* ===== 7 经验反思 ===== */
{
  const s = S();
  kick(s, "№06 · 复盘"); head(s, "经验反思");
  C.s7.list.forEach((r, i) => {
    const y = 2.3 + i * 1.4;
    T(s, "0" + (i + 1), { x: 1.0, y, w: 1.2, h: 0.5, size: 17, color: st.gold, font: FL });
    T(s, r[0], { x: 2.4, y, w: 3, h: 0.4, size: 16, bold: true });
    T(s, r[1], { x: 2.4, y: y + 0.48, w: 5.2, h: 0.7, size: 12, color: st.soft, lead: 14 });
  });
  /* 右侧 Minimal 对比 */
  T(s, "IN LETTERS", { x: 8.3, y: 1.95, w: 4, h: 0.3, size: 10, color: st.gold, track: 3, font: FL });
  T(s, C.s7.now, { x: 8.3, y: 2.35, w: 4, h: 0.4, size: 15, bold: true });
  T(s, "版本号 · 凭记忆填　　疲于校验", { x: 8.3, y: 2.95, w: 4, h: 0.3, size: 11.5, color: st.soft });
  T(s, "DS 号 · 一忙就漏　　评审写错", { x: 8.3, y: 3.35, w: 4, h: 0.3, size: 11.5, color: st.soft });
  hair(s, 4.0, 8.3, 3.9);
  T(s, "将来 · " + C.s7.future, { x: 8.3, y: 4.25, w: 4.4, h: 0.4, size: 15, bold: true, color: st.gold });
  T(s, C.s7.form, { x: 8.3, y: 4.85, w: 4.2, h: 0.7, size: 11.5, color: st.soft, lead: 15 });
  T(s, C.s7.btn + "　" + C.s7.ok, { x: 8.3, y: 5.75, w: 4.2, h: 0.4, size: 13, bold: true, color: st.gold });
  T(s, "—— " + C.s7.credo + " ——", { x: 3.6, y: 6.55, w: 9.7, h: 0.4, size: 15, bold: true, color: st.gold, align: "center" });
  foot(s, 7);
}

/* ===== 8 未来规划 ===== */
{
  const s = S();
  kick(s, "№07 · 朝向明年"); head(s, "未来规划 · 部门专属 AI 算力");
  T(s, C.s8.leftTitle, { x: 1.0, y: 2.35, w: 5, h: 0.4, size: 14, bold: true });
  T(s, C.s8.leftBig, { x: 1.0, y: 2.9, w: 2.6, h: 1.1, size: 64, bold: true, color: st.soft, font: FL });
  T(s, "张 GPU 卡 · 同一机房", { x: 3.6, y: 3.4, w: 2.8, h: 0.4, size: 13, color: st.ink, bold: true });
  T(s, C.s8.leftInst, { x: 1.0, y: 4.35, w: 5.4, h: 0.7, size: 11.5, color: st.soft, lead: 14 });
  T(s, C.s8.leftShare, { x: 1.0, y: 5.1, w: 5.4, h: 0.3, size: 11.5, color: st.soft });
  T(s, "优点 · 卡利用率高　　缺点 · 记忆混杂 / 争抢 / 卡顿", { x: 1.0, y: 5.6, w: 5.4, h: 0.6, size: 12, color: st.ink, bold: true, lead: 15 });
  T(s, C.s8.arrow, { x: 5.9, y: 2.55, w: 1.2, h: 0.5, size: 18, color: st.gold, align: "center" });
  hair(s, 3.0, 5.9, 1.2, st.gold);
  T(s, C.s8.rightTitle, { x: 7.3, y: 2.35, w: 5, h: 0.4, size: 14, bold: true });
  C.s8.dept.forEach((d, i) => {
    const y = 2.95 + i * 0.8;
    T(s, d[0], { x: 7.3, y, w: 1.6, h: 0.4, size: 13, bold: true });
    T(s, d[1], { x: 9.0, y, w: 1.7, h: 0.4, size: 13.5, bold: true, color: d[2] ? st.gold : st.ink, font: FL });
    T(s, "独立模型 · 独立记忆", { x: 10.6, y: y + 0.02, w: 2.0, h: 0.35, size: 11.5, color: st.soft });
  });
  T(s, C.s8.rightNote, { x: 7.3, y: 5.35, w: 5.0, h: 0.55, size: 11, color: st.soft, lead: 13 });
  T(s, C.s8.tech, { x: 7.3, y: 5.9, w: 5.0, h: 0.3, size: 11, color: st.soft });
  T(s, C.s8.acts.map((a, i) => "0" + (i + 1) + "  " + a).join("　　·　　"), { x: 1.0, y: 6.55, w: 11.3, h: 0.4, size: 13, bold: true, color: st.ink, align: "center" });
  
  foot(s, 8);
}

/* ===== 9 终极展望 ===== */
{
  const s = S();
  kick(s, "№08 · 未尽之事"); head(s, "终极展望");
  T(s, C.s9.subtitle, { x: 1.0, y: 1.7, w: 9, h: 0.4, size: 14, bold: true, color: st.soft });
  /* CEO */
  T(s, C.s9.ceo, { x: 4.9, y: 2.35, w: 4.6, h: 0.5, size: 16, bold: true, align: "center" });
  T(s, C.s9.ceo2, { x: 4.9, y: 2.85, w: 4.6, h: 0.3, size: 11, color: st.soft, align: "center" });
  hair(s, 3.5, 5.0, 3.4, st.ink);
  C.s9.deps.forEach((d, i) => {
    const x = 1.1 + i * 2.5;
    T(s, d, { x, y: 3.75, w: 2.0, h: 0.4, size: 14, bold: true, align: "center" });
    T(s, "蒸馏", { x, y: 4.18, w: 2.0, h: 0.3, size: 11, color: st.soft, align: "center" });
    if (i < 4) hair(s, 4.0, x + 2.0, 0.5, st.faint);
  });
  C.s9.scenes.forEach((sc, i) => {
    const x = 1.0 + i * 4.35;
    T(s, "0" + (i + 1), { x, y: 5.25, w: 1, h: 0.4, size: 13, color: st.gold, font: FL });
    T(s, sc[0], { x: 1.9, y: 5.25, w: 3.4, h: 0.4, size: 13.5, bold: true });
    T(s, sc[1], { x, y: 5.7, w: 4.2, h: 0.3, size: 11, color: st.soft });
  });
  T(s, "—— " + C.s9.credo + " ——", { x: 2.0, y: 6.55, w: 9.3, h: 0.4, size: 15, bold: true, color: st.gold, align: "center" });
  foot(s, 9);
}

/* ===== 10 结尾 ===== */
{
  const s = S();
  s.addShape("rect", { x: 0.5, y: 0.5, w: W - 1.0, h: H - 1.0, fill: { color: st.bg }, line: { color: st.soft, width: 0.75 } });
  T(s, "THE END · MMXXVI", { x: 2.0, y: 1.4, w: 9.3, h: 0.3, size: 11, color: st.gold, track: 4, align: "center", font: FL });
  T(s, "感谢聆听", { x: 2.0, y: 2.5, w: 9.3, h: 1.2, size: 48, bold: true, align: "center" });
  hair(s, 4.1, 5.65, 2.0, st.gold);
  T(s, "嘉伟 · 2026", { x: 2.0, y: 4.4, w: 9.3, h: 0.5, size: 18, color: st.soft, align: "center", track: 4 });
  T(s, C.s10.down, { x: 2.0, y: 5.3, w: 9.3, h: 0.4, size: 13, color: st.gold, align: "center" });
}

pres.writeFile({ fileName: "年终总结_极简奢华.pptx" }).then(() => console.log("minimal done"));