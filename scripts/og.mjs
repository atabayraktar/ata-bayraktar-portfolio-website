// Share-preview images (WhatsApp, LinkedIn, X, Slack...): public/og/en.png and public/og/tr.png, 1200x630.
// PNG on purpose: WhatsApp and LinkedIn do not render WebP previews.
// Content sits in the centre so WhatsApp's square thumbnail crop still shows the name.
// Run: npm run og
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const font = (w) => readFile(`${root}scripts/assets/JetBrainsMono-${w}.ttf`);
const [regular, bold] = await Promise.all([font("Regular"), font("Bold")]);

const C = { night: "#0a0a0a", bone: "#f5f5f5", ash: "#8f8f8f", line: "#262626", signal: "#a78bfa" };
const COPY = {
  en: { role: "Front-End Developer", tags: "web design · Next.js · Shopify · SEO", place: "Çanakkale, TR" },
  tr: { role: "Front-End Geliştirici", tags: "web tasarım · Next.js · Shopify · SEO", place: "Çanakkale, TR" },
};
const DOMAIN = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://atabayraktar.com").replace(/^https?:\/\//, "").replace(/\/$/, "");

/** The site's background motif: an ASCII torus, rendered once as text. */
function torus(cols = 84, rows = 38, tilt = 1.1, spin = 0.35, R = 2, r = 0.75) {
  const RAMP = " .:-=+*#%@";
  const out = Array.from({ length: rows }, () => Array(cols).fill(" "));
  const zbuf = Array.from({ length: rows }, () => Array(cols).fill(-Infinity));
  const [st, ct, ss, cs] = [Math.sin(tilt), Math.cos(tilt), Math.sin(spin), Math.cos(spin)];
  const light = [0, 0.7071, -0.7071]; // from above, towards the viewer
  const CHAR = 13 * 0.6 / 14; // glyph width / line height
  for (let th = 0; th < Math.PI * 2; th += 0.04) {
    for (let ph = 0; ph < Math.PI * 2; ph += 0.012) {
      // point and normal on a torus around the y axis
      const k = R + r * Math.cos(th);
      let p = [k * Math.cos(ph), r * Math.sin(th), k * Math.sin(ph)];
      let n = [Math.cos(th) * Math.cos(ph), Math.sin(th), Math.cos(th) * Math.sin(ph)];
      // tilt about x, then spin about z
      const rot = ([x, y, z]) => { const y1 = y * ct - z * st, z1 = y * st + z * ct; return [x * cs - y1 * ss, x * ss + y1 * cs, z1]; };
      p = rot(p); n = rot(n);
      const ooz = 1 / (p[2] + 9);
      const x = Math.round(cols / 2 + p[0] * ooz * 9 * (cols * 0.13));
      const y = Math.round(rows / 2 - p[1] * ooz * 9 * (cols * 0.13) * CHAR);
      if (x < 0 || x >= cols || y < 0 || y >= rows || ooz <= zbuf[y][x]) continue;
      zbuf[y][x] = ooz;
      const L = n[0] * light[0] + n[1] * light[1] + n[2] * light[2];
      out[y][x] = RAMP[Math.max(1, Math.min(RAMP.length - 1, Math.round((L + 1) * 4.6)))];
    }
  }
  return out.map((row) => row.join(""));
}

const h = (type, style, children) => ({ type, props: { style, children } });

function card(locale) {
  const c = COPY[locale];
  return h("div", { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: C.night, fontFamily: "Mono", position: "relative" }, [
    // ASCII torus behind everything
    h("div", { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.signal, opacity: 0.2, fontSize: 13, lineHeight: "14px" },
      torus().map((line) => h("div", { display: "flex", whiteSpace: "pre" }, line))),
    // frame like a terminal window
    h("div", { position: "absolute", inset: 28, border: `1px solid ${C.line}`, display: "flex" }, []),
    h("div", { position: "absolute", top: 44, left: 52, display: "flex", color: C.ash, fontSize: 20 }, "ata@os:~$ whoami"),
    h("div", { position: "absolute", bottom: 44, left: 52, right: 52, display: "flex", justifyContent: "space-between", color: C.ash, fontSize: 22 }, [
      h("div", { display: "flex" }, DOMAIN),
      h("div", { display: "flex" }, c.place),
    ]),
    // centre block
    h("div", { display: "flex", flexDirection: "column", alignItems: "center" }, [
      h("div", { display: "flex", alignItems: "center", fontSize: 30, color: C.signal, marginBottom: 18 }, [
        h("div", { display: "flex", width: 12, height: 12, background: C.signal, marginRight: 14 }, []),
        c.role,
      ]),
      h("div", { display: "flex", fontSize: 92, fontWeight: 700, color: C.bone, letterSpacing: "-0.04em", lineHeight: 1 }, "Ata Bayraktar"),
      h("div", { display: "flex", fontSize: 28, color: C.ash, marginTop: 26 }, c.tags),
    ]),
  ]);
}

await mkdir(`${root}public/og`, { recursive: true });
for (const locale of Object.keys(COPY)) {
  const res = new ImageResponse(card(locale), {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Mono", data: regular, weight: 400, style: "normal" },
      { name: "Mono", data: bold, weight: 700, style: "normal" },
    ],
  });
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(`${root}public/og/${locale}.png`, buf);
  console.log(`public/og/${locale}.png ${(buf.length / 1024).toFixed(0)} KB`);
}
