/* PPTX 几何 QA：遍历目录下所有 pptx，逐文本框估算文本高度，检查溢出/越界/遮挡 */
const fs = require("fs");
const JSZip = require("jszip");
const EMU_IN = 914400;

function charW(ch, sz) {
  const c = ch.codePointAt(0);
  if (c === 0x20 || c === 0x3000) return sz * 0.5;
  if ((c >= 0x2e80 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef)) return sz * 1.02;
  if (/[0-9]/.test(ch)) return sz * 0.55;
  return sz * 0.55;
}
function wrapLines(str, availPt, sz) {
  let lines = 0, i = 0;
  while (i < str.length) {
    let w = 0;
    while (i < str.length && w + charW(str[i], sz) <= availPt * 0.99) { w += charW(str[i], sz); i++; }
    lines++;
    if (lines > 40) break;
  }
  return lines;
}
async function checkFile(file) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const presXml = await zip.file("ppt/presentation.xml").async("text");
  const sm = presXml.match(/<p:sldSz[^>]*cx="(\d+)"[^>]*cy="(\d+)"/) || presXml.match(/<p:sldSz[^>]*cy="(\d+)"[^>]*cx="(\d+)"/);
  const SW = Number(sm[1]) / EMU_IN, SH = Number(sm[2]) / EMU_IN;
  let sidx = 0, total = 0;
  while (zip.file(`ppt/slides/slide${sidx + 1}.xml`)) {
    sidx++;
    const xml = await zip.file(`ppt/slides/slide${sidx}.xml`).async("text");
    const boxes = [];
    const spRe = /<p:sp>([\s\S]*?)<\/p:sp>/g;
    let m;
    while ((m = spRe.exec(xml))) {
      const sp = m[1];
      const off = sp.match(/<a:off x="(-?\d+)" y="(-?\d+)"\s*\/>/);
      const ext = sp.match(/<a:ext cx="(\d+)" cy="(\d+)"\s*\/>/);
      const body = sp.match(/<a:txBody>([\s\S]*?)<\/a:txBody>/);
      if (!off || !ext || !body) continue;
      const szs = [...body[1].matchAll(/<a:rPr[^>]*sz="(\d+)"/g)].map(x => Number(x[1]) / 100);
      if (!szs.length) continue;
      const sz = Math.max(...szs);
      const paras = [...body[1].matchAll(/<a:p>([\s\S]*?)<\/a:p>/g)].map(p => [...p[1].matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(r => r[1]).join(""));
      const text = paras.join("｜").slice(0, 42);
      boxes.push({ x: +off[1] / EMU_IN, y: +off[2] / EMU_IN, w: +ext[1] / EMU_IN, h: +ext[2] / EMU_IN, sz, paras, text });
    }
    const issues = [];
    for (const b of boxes) {
      const t = b.text.trim();
      if (!t) continue;
      if (b.x + b.w > SW + 0.02 || b.y + b.h > SH + 0.02 || b.x < -0.02 || b.y < -0.02) issues.push(`越界 right=${(b.x + b.w).toFixed(2)} bottom=${(b.y + b.h).toFixed(2)} :: ${t}`);
      const avail = b.w * 72;
      let needH = 0;
      for (const p of b.paras) needH += (p.trim() ? wrapLines(p, avail, b.sz) : 0.6) * b.sz * 1.28 / 72;
      if (needH > b.h * 1.12 + 0.08 && b.sz >= 10) issues.push(`横向溢出疑 估${needH.toFixed(2)}in 框${b.h.toFixed(2)}in @${b.sz}pt :: ${t}`);
    }
    const tbs = boxes.filter(b => b.text.trim());
    for (let i = 0; i < tbs.length; i++) for (let j = i + 1; j < tbs.length; j++) {
      const a = tbs[i], c = tbs[j];
      const ox = Math.max(0, Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x));
      const oy = Math.max(0, Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y));
      if (ox > 0.05 && oy > 0.05) {
        const area = ox * oy, minA = Math.min(a.w * a.h, c.w * c.h);
        if (area / minA > 0.14) issues.push(`重叠${((area / minA) * 100).toFixed(0)}% :: [${a.text}] × [${c.text}]`);
      }
    }
    total += issues.length;
    if (issues.length) { console.log(`  slide${String(sidx).padStart(2, "0")}:`); issues.forEach(x => console.log("    ! " + x)); }
  }
  console.log(`- ${file}: ${sidx} 页, 问题 ${total}`);
  return total;
}
(async () => {
  const files = fs.readdirSync(".").filter(f => f.endsWith(".pptx"));
  let all = 0;
  for (const f of files) all += await checkFile(f);
  console.log(`\n合计 ${files.length} 个文件, ${all} 条问题`);
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });