// Extra desktop shots per freelance project (inner pages / scrolled sections) from content/shots.json
// into public/projects/<slug>-x<n>.webp. Same Playwright setup as shoot-projects.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "C:/Users/ataba/.claude/pipeline-scripts/node_modules/playwright");
const plan = JSON.parse(readFileSync(new URL("../content/shots.json", import.meta.url), "utf8"));
const src = readFileSync(new URL("../content/projects.ts", import.meta.url), "utf8");
const urls = Object.fromEntries([...src.matchAll(/f\("([^"]+)".*?url: "([^"]+)"/g)].map(([, s, u]) => [s, u]));
const settle = { "nip-mimarlik": 9000 };
const noScrollbar = "html,body,*{scrollbar-width:none!important}::-webkit-scrollbar{display:none!important;width:0!important}";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", locale: "tr-TR" });
let failed = 0;
for (const [slug, shots] of Object.entries(plan)) {
  if (process.env.ONLY && !process.env.ONLY.split(",").includes(slug)) continue;
  for (const [i, s] of shots.entries()) {
    const page = await ctx.newPage();
    try {
      await page.goto(new URL(s.path ?? "/", urls[slug]).href, { waitUntil: "load", timeout: 45000 });
      await page.waitForTimeout(2000 + (settle[slug] ?? 0));
      const consent = page.getByRole("button", { name: /kabul|accept|tümünü|allow|onayla/i }).first();
      if (await consent.isVisible().catch(() => false)) await consent.click({ timeout: 2000 }).catch(() => {});
      await page.addStyleTag({ content: noScrollbar });
      if (s.y) { await page.mouse.move(700, 450); for (let d = 0; d < s.y; d += 300) { await page.mouse.wheel(0, 300); await page.waitForTimeout(120); } await page.evaluate((y) => window.scrollTo(0, y), s.y); }
      await page.waitForTimeout(1500);
      const buf = await page.screenshot({ type: "png" });
      writeFileSync(new URL(`../public/projects/${slug}-x${i + 1}.webp`, import.meta.url), await sharp(buf).webp({ quality: 72 }).toBuffer());
      console.log("ok", slug, i + 1);
    } catch (e) { failed++; console.log("FAIL", slug, i + 1, e.message.split("\n")[0]); }
    await page.close();
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
