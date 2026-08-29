/* PPTX 几何 QA：解析幻灯片 XML，估算文本框换行行数，检查纵向溢出 / 越界 / 文本框互相遮挡 */
const fs = require("fs");
const JSZip = require("jszip");

const EMU_IN = 914400;
const WORD = "年终总结_魔幻电影海报版.pptx";

function charW(ch, sz) {
  const c = ch.codePointAt(0);
  if (c === 0x20 || c === 0x3000) return sz * 0.5;
  if (c >= 0x2e80 && c <= 0x9fff || c >= 0xff00 && c <= 0xffef) return sz * 1.02; // CJK / 全角
  if (/[0-9]/.test(ch)) return sz * 0.55;
  return sz * 0.55;
}
function wrapLines(s, availPt, sz) {
  let lines = 0, i = 0;
  while (i < s.length) {
    let w = 0;
    while (i < s.length && w + charW(s[i], sz) <= availPt * 0.99) { w += charW(s[i], sz); i++; }
    lines++;
  }
  return lines;
}

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(WORD));
  const presXml = await zip.file("ppt/presentation.xml").async("text");
  const sm = presXml.match(/<p:sldSz[^>]*cx="(\d+)"[^>]*cy="(\d+)"/) || presXml.match(/<p:sldSz[^>]*cy="(\d+)"[^>]*cx="(\d+)"/);
  const SW = Number(sm[1]) / EMU_IN, SH = Number(sm[2]) / EMU_IN;
  console.log(`画布 ${SW.toFixed(2)} × ${SH.toFixed(2)} in`);

  let sidx = 0, totalIssues = 0;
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
      const paras = [...body[1].matchAll(/<a:p>([\s\S]*?)<\/a:p>/g)].map(p => {
        const runs = [...p[1].matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(r => r[1]);
        return runs.join("");
      });
      const text = paras.join("｜");
      boxes.push({
        x: Number(off[1]) / EMU_IN, y: Number(off[2]) / EMU_IN,
        w: Number(ext[1]) / EMU_IN, h: Number(ext[2]) / EMU_IN,
        sz, paras, text: text.slice(0, 40)
      });
    }
    const issues = [];
    for (const b of boxes) {
      if (b.text.trim().length === 0) continue;
      if (b.x + b.w > SW + 0.02 || b.y + b.h > SH + 0.02 || b.x < -0.02 || b.y < -0.02)
        issues.push(`越界 right=${(b.x + b.w).toFixed(2)} bottom=${(b.y + b.h).toFixed(2)} :: ${b.text}`);
      const availPt = b.w * 72;
      let needH = 0;
      for (const p of b.paras) {
        if (p.trim().length === 0) { needH += b.sz * 0.6 / 72; continue; }
        needH += wrapLines(p, availPt, b.sz) * b.sz * 1.28 / 72;
      }
      if (needH > b.h * 1.1 + 0.08 && b.sz >= 11)
        issues.push(`文字溢出 估${needH.toFixed(2)}in 框${b.h.toFixed(2)}in @${b.sz}pt :: ${b.text}`);
    }
    const tbs = boxes.filter(b => b.text.trim().length > 0);
    for (let i = 0; i < tbs.length; i++) {
      for (let j = i + 1; j < tbs.length; j++) {
        const a = tbs[i], c = tbs[j];
        const ox = Math.max(0, Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x));
        const oy = Math.max(0, Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y));
        if (ox > 0.05 && oy > 0.05) {
          const area = ox * oy, minA = Math.min(a.w * a.h, c.w * c.h);
          if (area / minA > 0.15)
            issues.push(`重叠${((area / minA) * 100).toFixed(0)}% :: [${a.text}] × [${c.text}]`);
        }
      }
    }
    totalIssues += issues.length;
    console.log(`\n=== slide_${String(sidx).padStart(2, "0")} ===`);
    if (!issues.length) console.log("  OK");
    else issues.forEach(x => console.log("  ! " + x));
  }
  console.log(`\n共 ${sidx} 页，问题 ${totalIssues} 条`);
  process.exit(totalIssues ? 0 : 0);
})().catch(e => { console.error(e); process.exit(1); });