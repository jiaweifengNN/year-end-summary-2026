const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

const deck = process.argv[2] || "magazine";
const port = process.argv[3] || "8137";
const outDir = path.resolve(__dirname, "..", deck, "shots");
fs.mkdirSync(outDir, { recursive: true });

const CHROME = "C:\Program Files\Google\Chrome\Application\chrome.exe";
const URL = `http://127.0.0.1:${port}/`;
const W = 1920, H = 1080;
const N_SLIDES = 14;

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
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 30000 });

  // 等 font + 页面完全初始化
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 5000));

  // 关闭低功耗，让 WebGL 背景 + 动效跑
  await page.evaluate(() => { window.__lowPowerMode = false; });
  await new Promise(r => setTimeout(r, 1000));

  for (let i = 0; i < N_SLIDES; i++) {
    await page.evaluate((idx) => {
      if (window.go) window.go(idx);
    }, i);
    // 翻页过渡(900ms) + 动效(~1.5s) + WebGL 重绘
    await new Promise(r => setTimeout(r, 3000));

    const file = path.join(outDir, `slide-${String(i + 1).padStart(2, "0")}.png`);
    await page.screenshot({ path: file, type: "png", clip: { x: 0, y: 0, width: W, height: H } });
    console.log(`  ✓ slide ${i + 1}/${N_SLIDES}`);
  }

  await browser.close();
  console.log(`Done: ${deck} → ${N_SLIDES} screenshots in ${outDir}`);
})().catch(e => { console.error(e); process.exit(1); });
