// Shoots every live project in content/projects.ts at desktop + mobile into public/projects/<slug>-{desktop,mobile}.webp.
// Playwright is not a project dependency: set PLAYWRIGHT_MODULE or keep the pipeline-scripts copy.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "C:/Users/ataba/.claude/pipeline-scripts/node_modules/playwright");

const src = readFileSync(new URL("../content/projects.ts", import.meta.url), "utf8");
const list = [...src.matchAll(/(?:slug: |f\()"([^"]+)".*?url: "([^"]+)"/g)].map(([, slug, url]) => ({ slug, url }))
  .filter((p) => !process.env.ONLY || process.env.ONLY.split(",").includes(p.slug));
const out = new URL("../public/projects/", import.meta.url);
mkdirSync(out, { recursive: true });

// Sites with a long intro animation: extra settle time before the shot.
const settle = { "nip-mimarlik": 9000 };
const noScrollbar = "html,body,*{scrollbar-width:none!important}::-webkit-scrollbar{display:none!important;width:0!important}";

const shots = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, width: 1440 },
  { name: "mobile", viewport: { width: 390, height: 844 }, width: 390, deviceScaleFactor: 2, isMobile: true },
];

const browser = await chromium.launch();
let failed = 0;
for (const s of shots) {
  const ctx = await browser.newContext({ viewport: s.viewport, deviceScaleFactor: s.deviceScaleFactor ?? 1, isMobile: s.isMobile ?? false, reducedMotion: "reduce", locale: "tr-TR", userAgent: s.isMobile ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" : "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" });
  for (const p of list) {
    const page = await ctx.newPage();
    try {
      const res = await page.goto(p.url, { waitUntil: "load", timeout: 45000 });
      const status = res?.status() ?? 0;
      await page.waitForTimeout(2000);
      const consent = page.getByRole("button", { name: /kabul|accept|tümünü|allow|onayla/i }).first();
      if (await consent.isVisible().catch(() => false)) await consent.click({ timeout: 2000 }).catch(() => {});
      await page.addStyleTag({ content: noScrollbar });
      await page.waitForTimeout(700 + (settle[p.slug] ?? 0));
      const buf = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: s.viewport.width - (s.isMobile ? 0 : 24), height: s.viewport.height } });
      const file = new URL(`${p.slug}-${s.name}.webp`, out);
      writeFileSync(file, await sharp(buf).resize({ width: s.width * (s.deviceScaleFactor ?? 1) }).webp({ quality: 72 }).toBuffer());
      console.log(status, s.name, p.slug);
      if (status !== 200) failed++;
    } catch (e) {
      failed++;
      console.log("FAIL", s.name, p.slug, e.message.split("\n")[0]);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
