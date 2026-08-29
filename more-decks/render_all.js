/* 批量截图 + 构建 pptx：处理 more-decks 下所有风格
   用法: node render_all.js
   依赖: puppeteer-core, pptxgenjs (从 ppt-variants/node_modules 引用) */
const puppeteer = require("../ppt-variants/node_modules/puppeteer-core");
const pptxgen = require("../ppt-variants/node_modules/pptxgenjs");
const fs = require("fs");
const path = require("path");
const content = require("../jingge-decks/content");

const OUT = __dirname;
const CHROME = path.join("C:", "Program Files", "Google", "Chrome", "Application", "chrome.exe");
const W = 1920, H = 1080;
const N_SLIDES = content.slides.length; // 10

// 获取所有风格目录（有 index.html 的子目录）
const styles = fs.readdirSync(OUT).filter(name => {
  return fs.statSync(path.join(OUT, name)).isDirectory() &&
    fs.existsSync(path.join(OUT, name, "index.html"));
});

console.log(`Found ${styles.length} styles: ${styles.join(", ")}\n`);

// 从 content.js 提取每页的 notes 作为演讲者备注
const notesArr = content.slides.map(s => s.notes || "");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: [
      `--window-size=${W},${H}`,
      "--force-device-scale-factor=1",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--enable-webgl",
      "--use-gl=swiftshader",
      "--ignore-gpu-blocklist",
    ],
  });

  for (const styleId of styles) {
    const styleDir = path.join(OUT, styleId);
    const shotsDir = path.join(styleDir, "shots");
    fs.mkdirSync(shotsDir, { recursive: true });

    const htmlPath = path.join(styleDir, "index.html");
    const fileUrl = `file:///${htmlPath.replace(/\\/g, "/")}`;

    const page = await browser.newPage();
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });

    try {
      await page.goto(fileUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
    } catch (e) {
      console.log(`  ⚠ ${styleId}: goto failed, retrying...`);
      await page.goto(fileUrl, { waitUntil: "load", timeout: 60000 });
    }

    // 等字体加载
    try {
      await page.evaluate(() => document.fonts.ready);
    } catch (e) {}
    await new Promise(r => setTimeout(r, 3000));

    // 截图每一页
    for (let i = 0; i < N_SLIDES; i++) {
      await page.evaluate((idx) => {
        var slides = document.querySelectorAll('.slide');
        slides.forEach(function(el, j) {
          el.classList.toggle('active', j === idx);
        });
      }, i);
      await new Promise(r => setTimeout(r, 1500));

      const file = path.join(shotsDir, `slide-${String(i + 1).padStart(2, "0")}.png`);
      await page.screenshot({ path: file, type: "png", clip: { x: 0, y: 0, width: W, height: H } });
    }

    await page.close();
    console.log(`  ✓ screenshots: ${styleId} (${N_SLIDES} slides)`);

    // 构建 pptx
    const pres = new pptxgen();
    pres.defineLayout({ name: "WIDE16x9", width: 13.333, height: 7.5 });
    pres.layout = "WIDE16x9";
    pres.author = "嘉伟";
    pres.title = `2026年终总结 · ${styleId}`;

    for (let i = 0; i < N_SLIDES; i++) {
      const slide = pres.addSlide();
      slide.background = { color: "000000" };
      const imgFile = path.join(shotsDir, `slide-${String(i + 1).padStart(2, "0")}.png`);
      if (fs.existsSync(imgFile)) {
        slide.addImage({ path: imgFile, x: 0, y: 0, w: 13.333, h: 7.5 });
      }
      if (notesArr[i]) {
        slide.addNotes(notesArr[i]);
      }
    }

    const pptxPath = path.join(styleDir, `2026年终总结_${styleId}.pptx`);
    await pres.writeFile({ fileName: pptxPath });
    const stat = fs.statSync(pptxPath);
    console.log(`  ✓ pptx: ${styleId} (${(stat.size / 1024).toFixed(0)}KB)`);
  }

  await browser.close();
  console.log(`\nAll done: ${styles.length} styles × ${N_SLIDES} slides`);
})().catch(e => { console.error(e); process.exit(1); });
