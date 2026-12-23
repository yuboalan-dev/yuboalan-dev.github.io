/* =========================================================
   tools/build.mjs ── GitHub 每次更新網站時自動執行（不用手動跑）
   ---------------------------------------------------------
   做三件事，結果放在 _site/（GitHub Pages 發布的就是這個資料夾）：
   1. 複製網站檔案
   2. 用瀏覽器把各分頁畫好，存成「內容已經在裡面」的 HTML
      → 搜尋引擎、LINE／FB／LinkedIn 預覽不用跑程式也看得到內容
   3. 產生正式 CV 的 PDF：cv/yuboan-cv-zh.pdf、cv/alan-yu-cv-en.pdf
      → 經歷頁上方「下載正式 CV（PDF）」直接下載這個檔（英文版開關打開時才有英文）
   4. 產生分享預覽圖 assets/og.jpg（版型在 tools/og.html，資料讀 content.js）
   CV 超過一頁時：推上 main 照樣發布，但會自動開一個 Issue 提醒；
   在 PR 裡則讓檢查失敗，修好再合併（見 .github/workflows/pages.yml）。

   本機要試跑：npm ci && npx playwright install chromium && node tools/build.mjs
   （工具版本寫在 package.json；版本不同，排版可能有細微差異，CV 頁數會對不上）
   ========================================================= */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { chromium } from "playwright";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "_site");
/* 要發布的東西：根目錄的 *.html、下面列的檔案與資料夾，其他一律不發布（列在建置紀錄裡）。
   用「列出要發布的」而不是「列出不發布的」，忘了改時是少發布，不會把內部檔案公開到網站上 */
const PUBLISH = new Set(["content.js", ".nojekyll", "src", "assets", "taica"]);
/* 分頁清單不用維護：資料夾裡有 <body data-page="..."> 的 html 都是分頁（含 404.html）。
   新增分頁只要照 src/site.js 檔頭的步驟做，這裡、sitemap.xml、前後對照都會自己找到 */
const PAGES = fs.readdirSync(ROOT).filter(f => f.endsWith(".html") && /<body[^>]*\sdata-page="/.test(fs.readFileSync(path.join(ROOT, f), "utf8"))).sort();
/* 正式網址只寫在 src/common.js 的 SITE_URL */
const SITE_URL = (fs.readFileSync(path.join(ROOT, "src/common.js"), "utf8").match(/var SITE_URL = "(https?:\/\/[^"]+\/)"/) || [])[1];
if (!SITE_URL) { console.log("::error file=src/common.js::讀不到 SITE_URL（那一行的寫法要是 var SITE_URL = \"https://…/\";）"); process.exit(1); }
/* content.js 的 english: false（英文版先關掉）時，不產生英文 CV */
const ENGLISH = !/^\s*english:\s*false\b/m.test(fs.readFileSync(path.join(ROOT, "content.js"), "utf8"));
const CVS = [
  { lang: "zh", file: "cv/yuboan-cv-zh.pdf" },
  { lang: "en", file: "cv/alan-yu-cv-en.pdf" }
  /* 完整版 PDF 不再產生（2026-11-02 CV 定位：網站只提供正式一頁版）；
     要完整版時開 /cv.html?full=1 自己列印 */
].filter(c => ENGLISH || c.lang === "zh");

/* 1. 複製檔案 */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
const skipped = [];
for (const name of fs.readdirSync(ROOT)) {
  if (!PUBLISH.has(name) && !name.endsWith(".html")) { skipped.push(name); continue; }
  fs.cpSync(path.join(ROOT, name), path.join(OUT, name), { recursive: true });
}
console.log(`不發布：${skipped.join("、")}`);

/* 用一個小伺服器把原始檔案開起來給瀏覽器讀 */
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
                ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(ROOT, p === "/" ? "index.html" : p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;

/* 本機沒有裝 Playwright 的瀏覽器時，可用 CHROME_PATH 指定已安裝的 Chrome（排版可能有細微差異，頁數以 GitHub 上的為準） */
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let failed = false;
const overflow = [];  /* 超過一頁的 CV，例：「中文 2 頁」 */
const indexable = []; /* 要給搜尋引擎的分頁網址（寫進 sitemap.xml） */

/* 資源網址加上內容雜湊（例：/src/site.js?v=3f9a1c2d），檔案一改網址就變，
   讀者的瀏覽器就不會拿暫存的舊版（GitHub Pages 預設暫存約 10 分鐘） */
const ASSETS = ["content.js", "src/style.css", "src/common.js", "src/site.js", "src/motion.js"];
const VER = Object.fromEntries(ASSETS.map(a => [a, crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, a))).digest("hex").slice(0, 8)]));
function bust(html) {
  for (const a of ASSETS) html = html.split(`"/${a}"`).join(`"/${a}?v=${VER[a]}"`).split(`"${a}"`).join(`"${a}?v=${VER[a]}"`);
  return html;
}

/* 2. 預先產生各分頁（一律用中文版；英文版由瀏覽器即時切換） */
for (const f of PAGES) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(`${BASE}/${f}`, { waitUntil: "networkidle" });
  if (errors.length) { console.log(`::error file=${f}::頁面程式錯誤：${errors.join(" / ")}`); failed = true; }
  /* 給搜尋引擎與分享預覽看的資料（site.js 的 setHead 填的）有沒有齊；noindex 的頁（404）不用 */
  const head = await page.evaluate(() => {
    const g = (sel, attr) => (document.head.querySelector(sel) || { getAttribute: () => "" }).getAttribute(attr) || "";
    return { noindex: /noindex/.test(g('meta[name="robots"]', "content")), desc: g('meta[name="description"]', "content"),
             canonical: g('link[rel="canonical"]', "href"), ogImage: g('meta[property="og:image"]', "content") };
  });
  if (!head.noindex) {
    if (!head.desc) { console.log(`::error file=content.js::${f} 沒有說明文字：請在 content.js 的 pageInfo 補上這一頁`); failed = true; }
    if (!head.canonical.startsWith(SITE_URL) || !head.ogImage.startsWith(SITE_URL)) { console.log(`::error file=src/site.js::${f} 的正式網址或分享圖網址不對（${head.canonical}）`); failed = true; }
    if (/現任/.test(head.desc)) console.log(`::warning file=content.js::${f} 的說明寫了「現任」，卸任後會過期：${head.desc}`);
    indexable.push(head.canonical);
  }
  const html = await page.evaluate(() => {
    document.body.setAttribute("data-prerendered", "zh");
    /* 內容已經畫好寫進檔案了，「請開啟 JavaScript」的備用文字不用再留（留著的話，沒開 JavaScript 的讀者會看到兩份） */
    document.querySelectorAll("noscript").forEach(el => el.remove());
    /* 動畫狀態不要存進檔案：沒有 JavaScript 的讀者（搜尋引擎、社群預覽）要直接看到內容 */
    document.documentElement.classList.remove("anim");
    document.querySelectorAll(".is-in, .flash, .is-off").forEach(el => el.classList.remove("is-in", "flash", "is-off"));
    /* 頁尾原本被加在 <script> 後面；移到 <main> 後面，site.js 執行時才找得到並清掉 */
    const f = document.querySelector("footer.contact"), m = document.getElementById("main");
    if (f && m) m.after(f);
    return "<!doctype html>\n" + document.documentElement.outerHTML;
  });
  fs.writeFileSync(path.join(OUT, f), bust(html));
  console.log(`已產生 ${f}`);
  await ctx.close();
}

fs.writeFileSync(path.join(OUT, "cv.html"), bust(fs.readFileSync(path.join(ROOT, "cv.html"), "utf8")));

/* sitemap.xml、robots.txt：依上面實際產生的分頁寫出來（repo 裡不存這兩個檔，避免跟分頁清單、網域對不上） */
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  indexable.sort().map(u => `  <url><loc>${u}</loc></url>\n`).join("") + `</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
console.log(`已產生 sitemap.xml（${indexable.length} 頁）、robots.txt`);

/* 3. 產生 CV PDF，並檢查是不是一頁 */
fs.mkdirSync(path.join(OUT, "cv"), { recursive: true });
for (const { lang, file, full } of CVS) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(`${BASE}/cv.html?lang=${lang}${full ? "&full=1" : ""}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true });
  fs.writeFileSync(path.join(OUT, file), pdf);
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) || []).length;
  console.log(`已產生 ${file}（${pages} 頁）`);
  if (pages !== 1 && !full) {
    const name = lang === "zh" ? "中文" : "英文";
    overflow.push(`${name} ${pages} 頁`);
    console.log(`::warning file=content.js::${name} CV 變成 ${pages} 頁，請精簡 content.js 的文字（CLAUDE.md 規定預設一頁）`);
  }
  await ctx.close();
}

/* 4. 分享預覽圖：照 content.js 的路線站點畫，經歷一改圖就跟著變 */
{
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/tools/og.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, "assets/og.jpg"), type: "jpeg", quality: 88 });
  console.log("已產生 assets/og.jpg");
  await ctx.close();
}

await browser.close();
server.close();
/* 把超頁結果交給 workflow 的下一步（開 Issue 或讓 PR 檢查失敗）；本機跑時沒有這個變數，就略過 */
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `cv_overflow=${overflow.join("、")}\n`);
if (failed) process.exit(1);
