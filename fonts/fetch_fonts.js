const fs = require("fs");
const path = require("path");
const FAMILIES = [
  ["@fontsource/noto-serif-sc", "5.2.5", [300, 400, 500, 600, 700, 900]],
  ["@fontsource/noto-sans-sc", "5.2.5", [200, 300, 400, 500, 700, 900]],
  ["@fontsource/ibm-plex-mono", "5.2.5", [300, 400, 500, 600]],
  ["@fontsource/playfair-display", "5.2.5", [400, 500, 600, 700, 800, 900]],
  ["@fontsource/source-serif-4", "5.2.5", [300, 400, 500, 600]],
  ["@fontsource/inter", "5.2.5", [200, 300, 400, 500, 600, 700, 800, 900]],
  ["@fontsource/jetbrains-mono", "5.2.5", [300, 400, 500, 600]],
];
async function fetchRetry(url, tries=5) {
  for (let i=0; i<tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (res.ok) return res;
      console.log(`  retry ${i+1}/${tries}: HTTP ${res.status}`);
    } catch(e) {
      console.log(`  retry ${i+1}/${tries}: ${e.message}`);
    }
    if (i < tries-1) await new Promise(r => setTimeout(r, 3000*(i+1)));
  }
  return null;
}
(async () => {
  let all = "";
  for (const [pkg, ver, weights] of FAMILIES) {
    for (const w of weights) {
      const url = `https://unpkg.com/${pkg}@${ver}/${w}.css`;
      const res = await fetchRetry(url);
      if (!res) { console.log("FAIL", pkg, w); continue; }
      let css = await res.text();
      const base = `https://unpkg.com/${pkg}@${ver}/files/`;
      css = css.replace(/url\(\.\/files\//g, `url(${base}`);
      all += `/* ${pkg} ${w} */\n` + css + "\n";
      console.log("ok", pkg, w, css.length, "bytes");
    }
  }
  for (const dir of ["../magazine/fonts", "../swiss/fonts"]) {
    fs.mkdirSync(path.resolve(__dirname, dir), { recursive: true });
    fs.writeFileSync(path.resolve(__dirname, dir, "fonts.css"), all);
  }
  console.log("fonts.css written,", all.length, "bytes");
})().catch(e => { console.error(e); process.exit(1); });
