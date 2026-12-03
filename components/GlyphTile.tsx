const CH = ".:-=+*";

/** Deterministic ASCII planet-field tile for projects without a screenshot. */
export default function GlyphTile({ name, rows = 8, cols = 44 }: { name: string; rows?: number; cols?: number }) {
  const r = { s: [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) };
  const rnd = () => ((r.s = (r.s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const cx = 0.3 + rnd() * 0.4, cy = 0.35 + rnd() * 0.3, rad = 0.16 + rnd() * 0.06;
  const text = Array.from({ length: rows }, (_, y) =>
    Array.from({ length: cols }, (_, x) => {
      const dx = (x / cols - cx) * 2.1, dy = (y / rows - cy) * 0.95, d = Math.hypot(dx, dy);
      if (d < rad) return CH[Math.min(5, Math.floor((1 - d / rad) * 4 + (dx < 0 ? 1.4 : 0)))];
      if (Math.abs(dy * 3 + dx * 0.9) < 0.12 && d < rad * 2.3 && d > rad * 1.2) return "-";
      return rnd() < 0.035 ? "." : " ";
    }).join(""),
  ).join("\n");
  return <pre aria-hidden className="absolute inset-0 m-0 flex items-center justify-center overflow-hidden text-[10px] leading-[1.1] text-signal/45">{text}</pre>;
}
