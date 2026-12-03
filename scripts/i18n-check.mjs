import fs from "node:fs";

const load = (l) => JSON.parse(fs.readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
const keys = (o, p = "") =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}${Array.isArray(v) ? `[${v.length}]` : ""}`],
  );
const [tr, en] = ["tr", "en"].map((l) => new Set(keys(load(l))));
const diff = [...[...tr].filter((k) => !en.has(k)).map((k) => `en missing ${k}`), ...[...en].filter((k) => !tr.has(k)).map((k) => `tr missing ${k}`)];
if (diff.length) {
  console.error(diff.join("\n"));
  process.exit(1);
}
console.log(`i18n ok: ${tr.size} keys in tr and en`);
