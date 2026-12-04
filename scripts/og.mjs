// Share-preview images (WhatsApp, LinkedIn, X, Slack...): public/og/ata.png, 1200x630.
// New image = new file name: LinkedIn and others cache the picture by URL, a changed picture at the old URL never shows.
// Just the neon "ata" logo on black, the same mark as the favicon. Both locales use this one picture;
// the title and description under it come from messages/*.json (meta).
// PNG on purpose: WhatsApp and LinkedIn do not render WebP previews.
// The logo sits in the centre so WhatsApp's square thumbnail crop still shows all of it.
// Rendered in Chromium because the logo font is WOFF2 and the glow is a CSS text-shadow.
// Playwright is not a project dependency: set PLAYWRIGHT_MODULE or keep the pipeline-scripts copy.
// Run: npm run og
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "C:/Users/ataba/.claude/pipeline-scripts/node_modules/playwright");

const root = fileURLToPath(new URL("..", import.meta.url));
const font = (await readFile(`${root}scripts/assets/logo-at.woff2`)).toString("base64");

// same glow as .logo:hover in app/globals.css, scaled up for a 230px logo
const html = `<!doctype html><html><head><style>
@font-face { font-family: "Ata Logo"; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 800; }
html, body { margin: 0; width: 1200px; height: 630px; background: #000; }
body { display: flex; align-items: center; justify-content: center; }
.logo { font-family: "Ata Logo"; font-weight: 800; font-size: 230px; letter-spacing: -0.02em; line-height: 1; color: #E0AAFF;
  text-shadow: 0 0 6px rgb(224 170 255 / 0.95), 0 0 20px rgb(176 38 255 / 0.9), 0 0 50px rgb(157 78 221 / 0.8),
    0 0 100px rgb(157 78 221 / 0.55), 0 0 170px rgb(176 38 255 / 0.35); }
</style></head><body><div class="logo">ata</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const buf = await page.screenshot({ type: "png" });
await browser.close();

await mkdir(`${root}public/og`, { recursive: true });
await writeFile(`${root}public/og/ata.png`, buf);
console.log(`public/og/ata.png ${(buf.length / 1024).toFixed(0)} KB`);
