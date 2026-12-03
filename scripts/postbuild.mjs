// Runs after `next build` (static export in out/).
// 1. Image optimisation without a server: writes every raster image under public/{img,projects,ads}
//    in every width next/image may ask for (lib/image-widths.json) to out/_img/<path>-<width>.webp,
//    the URLs lib/imageLoader.ts builds. Encoded files are cached in .next/cache/img between builds.
// 2. <html lang>: the root layout is shared by both languages (so the WebGL background survives a language
//    switch), so its static HTML always says lang="en". Fix it in the Turkish page.
import { readdir, readFile, writeFile, mkdir, stat, cp } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "out");
const cache = join(root, ".next/cache/img");
const { deviceSizes, imageSizes } = JSON.parse(await readFile(join(root, "lib/image-widths.json"), "utf8"));
const widths = [...new Set([...imageSizes, ...deviceSizes])].sort((a, b) => a - b);
const DIRS = ["img", "projects", "ads"];
const RASTER = /\.(webp|png|jpe?g)$/i;

if (!existsSync(out)) throw new Error("out/ not found: run next build first");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (RASTER.test(e.name)) yield p;
  }
}

const jobs = [];
for (const d of DIRS) {
  const base = join(root, "public", d);
  if (!existsSync(base)) continue;
  for await (const src of walk(base)) {
    const rel = relative(join(root, "public"), src).replace(/\\/g, "/").replace(RASTER, "");
    const srcTime = (await stat(src)).mtimeMs;
    for (const w of widths) jobs.push({ src, srcTime, w, file: `${rel}-${w}.webp` });
  }
}

let made = 0;
async function run({ src, srcTime, w, file }) {
  const cached = join(cache, file);
  if (!existsSync(cached) || (await stat(cached)).mtimeMs < srcTime) {
    await mkdir(dirname(cached), { recursive: true });
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(cached);
    made++;
  }
}
// small worker pool: sharp is already multi-threaded per image
const queue = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()); }));
await cp(cache, join(out, "_img"), { recursive: true });
console.log(`images: ${jobs.length} variants (${made} encoded, ${jobs.length - made} from cache) -> out/_img`);

// <html lang> for the Turkish page
for (const f of ["tr.html", "tr/index.html"]) {
  const p = join(out, f);
  if (!existsSync(p)) continue;
  const html = await readFile(p, "utf8");
  await writeFile(p, html.replace(/<html lang="en"/, '<html lang="tr"'));
  console.log(`lang=tr -> out/${f}`);
}
