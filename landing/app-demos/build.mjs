// Builds everything the landing page takes from the Burrow app:
//
//   BURROW_APP=/path/to/burrow node build.mjs
//
// BURROW_APP is a checkout of the app's prod-release branch with its packages
// installed. Steps 3 and 4 use its Playwright; set CHROMIUM to a browser path if
// Playwright has not downloaded one.
//
// 1. ../demo/            the app itself on demo data (main.tsx)
// 2. ../demo/writings/   Writings, from the app repo's own demo-data build
// 3. ../demo/posters/    a picture of each demo, shown until it has loaded
// 4. ../cards.css and the cards in the pages beside it (cards.tsx)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const out = path.resolve(here, "../demo");
const app = path.resolve(process.env.BURROW_APP);
const vite = path.join(app, "node_modules/vite/bin/vite.js");
const run = (cwd, ...args) => execFileSync(process.execPath, [vite, ...args], { cwd, stdio: ["ignore", "ignore", "inherit"], env: process.env });

// 1 and 2
run(here, "build", "--config", "vite.config.mjs", "--logLevel", "error");
run(app, "build", "--config", "writings/vite.config.ts", "--mode", "prototype", "--outDir", `${out}/writings`, "--logLevel", "error");
for (const f of ["_redirects", "apple-touch-icon.png", "showcase"]) fs.rmSync(`${out}/writings/${f}`, { recursive: true, force: true });
const page = `${out}/writings/index.html`;
fs.writeFileSync(page, fs.readFileSync(page, "utf8")
  .replace(/<!--[\s\S]*?-->\s*/g, "")
  .replace(/<link rel="(apple-touch-)?icon"[^>]*>\s*/g, "")
  .replace("<head>", '<head>\n    <script src="../still.js"></script>\n    <script src="../writings-open.js"></script>\n    <link rel="stylesheet" href="../still.css">\n    <meta name="robots" content="noindex">'));

// 3
const { chromium } = createRequire(import.meta.url)("playwright");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const file = path.join(out, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(out) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
}).listen(0);
const origin = `http://localhost:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
const sharp = createRequire(path.join(app, "package.json"))("sharp");
fs.mkdirSync(`${out}/posters`, { recursive: true });
const shots = { home: "index.html#home", main: "index.html#main", thinking: "index.html#thinking", map: "index.html#map", collections: "index.html#collections", collection: "index.html#collection", "writing-0": "writings/index.html#open-0", "writing-1": "writings/index.html#open-1" };
const shoot = async (name, url, width, height, file) => {
  const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: width < 500 ? 2 : 1.25 });
  await p.goto(`${origin}/${url}`);
  await p.waitForTimeout(3500);
  await sharp(await p.screenshot()).webp({ quality: 78 }).toFile(file);
  await p.close();
};
await Promise.all(Object.entries(shots).flatMap(([name, url]) => [
  shoot(name, url, 1280, 720, `${out}/posters/${name}.webp`),
  shoot(name, url, 370, 620, `${out}/posters/${name}-m.webp`),
]));
await sharp(`${out}/posters/map.webp`).extract({ left: 0, top: 160, width: 1120, height: 740 }).resize(640).webp({ quality: 80 }).toFile(`${out}/img/map-shot.webp`);

// 4. Draw the cards with the app's stylesheet, then keep only what they use.
const { createServer } = await import(path.join(app, "node_modules/vite/dist/node/index.js"));
const dev = await createServer({ configFile: path.join(here, "vite.config.mjs"), logLevel: "error", server: { port: 0 } });
await dev.listen();
const sheet = await browser.newPage({ viewport: { width: 1200, height: 900 } });
fs.copyFileSync(`${out}/img/map-shot.webp`, path.join(here, "public/img/map-shot.webp"));
await sheet.goto(`${dev.resolvedUrls.local[0]}cards.html`);
await sheet.waitForSelector("[data-card='inv-10'] h3");
await sheet.waitForTimeout(2500);
const { cards, css } = await sheet.evaluate(() => {
  const all = [...document.querySelectorAll("[data-card]")];
  for (const c of all) {
    c.querySelectorAll("button[aria-label], [data-vaul-drawer]").forEach((b) => b.parentElement.remove());
    c.querySelectorAll("a, button").forEach((a) => { const s = document.createElement(a.classList.contains("block") || a.tagName === "BUTTON" ? "div" : "span"); s.className = a.className; s.style.cssText = a.style.cssText; s.append(...a.childNodes); a.replaceWith(s); });
    c.querySelectorAll("img").forEach((i) => { i.setAttribute("src", "demo/img/" + i.src.split("/").pop()); i.setAttribute("width", i.naturalWidth); i.setAttribute("height", i.naturalHeight); });
    c.querySelectorAll("*").forEach((e) => { e.style.opacity = ""; e.style.transform = ""; if (!e.getAttribute("style")) e.removeAttribute("style"); });
    c.removeAttribute("style");
  }
  const els = all.flatMap((c) => [...c.querySelectorAll("*")]);
  const rules = [], props = {}, vars = {};
  const walk = (list, wrap) => {
    for (const r of list) {
      if (r instanceof CSSPropertyRule) props[r.name] = r.initialValue;
      else if (r instanceof CSSMediaRule) walk(r.cssRules, [...wrap, `@media ${r.conditionText}`]);
      else if (r instanceof CSSSupportsRule) { if (CSS.supports(r.conditionText)) walk(r.cssRules, wrap); }
      else if (r instanceof CSSStyleRule) {
        if (/(^|,\s*):root|:host/.test(r.selectorText)) for (const p of r.style) if (p.startsWith("--") && !wrap.length) vars[p] = r.style.getPropertyValue(p).trim();
        if (/:hover|:root|html|body|#root|\.dark/.test(r.selectorText)) continue;
        const nested = [...(r.cssRules ?? [])].filter((n) => n instanceof CSSMediaRule || n instanceof CSSSupportsRule);
        let hit = false;
        try { hit = els.some((e) => e.matches(r.selectorText)); } catch { /* pseudo-elements */ }
        if (!hit) continue;
        const text = r.style.cssText;
        const inner = nested.filter((n) => n instanceof CSSSupportsRule).flatMap((n) => [...n.cssRules]).map((n) => n.style?.cssText ?? n.cssText).join(" ");
        if (text || inner) rules.push([wrap, r.selectorText, `${text} ${inner}`.trim()]);
      } else if (r.cssRules) walk(r.cssRules, wrap);
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, []); } catch { /* the fonts, from another origin */ } }
  const used = new Set();
  const need = (t) => { for (const [, v] of t.matchAll(/var\((--[\w-]+)/g)) if (!used.has(v)) { used.add(v); need(vars[v] ?? ""); } };
  rules.forEach((r) => need(r[2]));
  els.forEach((e) => need(e.getAttribute("style") ?? ""));
  const list = (o) => Object.entries(o).filter(([k, v]) => used.has(k) && v).map(([k, v]) => `${k}: ${v};`).join(" ");
  const css = [`.bw { ${list(vars)} }`, `.bw * { ${list(props)} }`]
    .concat(rules.map(([w, s, t]) => w.reduceRight((b, x) => `${x} { ${b} }`, `.bw :is(${s}) { ${t} }`)));
  return { cards: Object.fromEntries(all.map((c) => [c.dataset.card, c.innerHTML])), css: css.join("\n") };
});
const face = (s) => s.replace(/(&quot;|["']?)Fraunces\1(, ?Georgia)?/g, "$1Libre Baskerville$1, Georgia");
fs.writeFileSync(path.resolve(here, "../cards.css"), `/* Written by app-demos/build.mjs from the Burrow app's own styles. */\n${face(css)}\n`);
for (const name of fs.readdirSync(path.resolve(here, "..")).filter((f) => f.endsWith(".html"))) {
  const page = path.resolve(here, "..", name);
  let html = fs.readFileSync(page, "utf8");
  for (const [key, card] of Object.entries(cards)) {
    html = html.replace(new RegExp(`(<!--card:${key}-->)[\\s\\S]*?(<!--/card-->)`, "g"), (_, a, b) => a + face(card) + b);
  }
  fs.writeFileSync(page, html);
}
// Leaves at once: closing the dev server can wait forever on its dependency scan.
await browser.close();
process.exit(0);
