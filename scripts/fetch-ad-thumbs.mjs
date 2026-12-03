// Pulls a frame of every Drive ad demo in content/ads.ts into public/ads/<slug>.webp.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const src = readFileSync(new URL("../content/ads.ts", import.meta.url), "utf8");
const list = [...src.matchAll(/name: "([^"]+)".*?demo: d\("([^"]+)"\)/g)];
const out = new URL("../public/ads/", import.meta.url);
mkdirSync(out, { recursive: true });
export const slug = (n) => n.toLocaleLowerCase("tr").normalize("NFD").replace(/[^a-z]/g, "");
let failed = 0;
for (const [, name, id] of list) {
  const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`);
  if (!res.ok) { failed++; console.log("FAIL", res.status, name); continue; }
  const img = sharp(Buffer.from(await res.arrayBuffer()));
  const m = await img.metadata();
  writeFileSync(new URL(`${slug(name)}.webp`, out), await img.webp({ quality: 70 }).toBuffer());
  console.log(res.status, name, m.width, m.height);
}
process.exit(failed ? 1 : 0);
