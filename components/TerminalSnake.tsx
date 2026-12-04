"use client";

import { useEffect, useRef, useState } from "react";

/** ASCII snake inside the hero terminal (/snake). Arrows/WASD or swipe; Q/Esc quits. Walls wrap around. */
const W = 26, H = 11, TICK = 120;
type P = { x: number; y: number };
type Game = { snake: P[]; food: P; score: number; started: boolean; over: boolean };
const DIRS: Record<string, P> = {
  ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 },
};
const COPY = {
  en: { help: "arrows / wasd / swipe · q to quit", touchHelp: "swipe to steer · ✕ to quit", score: "score", best: "best", start: "press an arrow (or swipe) to start", touchStart: "tap start, then swipe to steer", go: "start", quit: "quit snake" },
  tr: { help: "oklar / wasd / kaydır · çıkmak için q", touchHelp: "yön için kaydır · çıkmak için ✕", score: "skor", best: "rekor", start: "başlamak için bir ok tuşuna bas (ya da kaydır)", touchStart: "başla'ya bas, sonra kaydırarak yönlendir", go: "başla", quit: "yılandan çık" },
};
const isTouch = () => window.matchMedia("(pointer: coarse)").matches;
const freeCell = (snake: P[]): P => {
  let p: P;
  do p = { x: Math.floor(Math.random() * W), y: Math.floor(Math.random() * H) };
  while (snake.some((s) => s.x === p.x && s.y === p.y));
  return p;
};

export default function TerminalSnake({ loc, onExit }: { loc: "tr" | "en"; onExit: (score: number) => void }) {
  const c = COPY[loc];
  const [best] = useState(() => Number(localStorage.getItem("ata-snake-best") ?? 0));
  const [touch] = useState(isTouch);
  const [g, setG] = useState<Game>({ snake: [{ x: 6, y: 5 }, { x: 5, y: 5 }, { x: 4, y: 5 }], food: { x: 16, y: 5 }, score: 0, started: false, over: false });
  const dir = useRef<P>({ x: 1, y: 0 });
  const queued = useRef<P | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const exit = useRef(onExit);
  useEffect(() => { exit.current = onExit; }, [onExit]);

  // game over (or quit): save the record once and hand control back to the terminal
  useEffect(() => {
    if (!g.over) return;
    localStorage.setItem("ata-snake-best", String(Math.max(best, g.score)));
    exit.current(g.score);
  }, [g.over, g.score, best]);

  // touch screens: swipes steer the snake, so once it starts the page must not scroll until the game is closed
  useEffect(() => {
    if (!touch || !g.started) return;
    const html = document.documentElement;
    const prev = [html.style.overflow, html.style.overscrollBehavior, document.body.style.overflow];
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    document.body.style.overflow = "hidden";
    const block = (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); };
    document.addEventListener("touchmove", block, { passive: false });
    return () => {
      document.removeEventListener("touchmove", block);
      [html.style.overflow, html.style.overscrollBehavior, document.body.style.overflow] = prev;
    };
  }, [touch, g.started]);

  // touch screens start with a button: it closes the keyboard left over from typing /snake,
  // brings the board to the middle of the screen, and only then locks the page and starts
  const start = () => {
    (document.activeElement as HTMLElement | null)?.blur();
    box.current?.scrollIntoView({ block: "center" });
    setG((s) => ({ ...s, started: true }));
  };

  useEffect(() => {
    if (!touch) box.current?.focus({ preventScroll: true });
    // the terminal scrolls down when the game opens, but this component loads a moment later: scroll again now
    // that the board exists, so the whole game (and the start button) shows inside the terminal
    const log = box.current?.closest<HTMLElement>(".term-body");
    if (log) log.scrollTop = log.scrollHeight;
    let started = false;
    const turn = (d: P) => {
      if (touch && !started) return; // on touch only the start button starts
      const cur = queued.current ?? dir.current;
      if (d.x === -cur.x && d.y === -cur.y) return; // no reversing into yourself
      queued.current = d;
      setG((s) => (s.started ? s : { ...s, started: true }));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "q" || e.key === "Escape") { e.preventDefault(); setG((s) => ({ ...s, over: true })); return; }
      const d = DIRS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (d) { e.preventDefault(); turn(d); }
    };
    let sx = 0, sy = 0;
    const el = box.current!;
    const ts = (e: TouchEvent) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    const te = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
      turn(Math.abs(dx) > Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) });
    };
    window.addEventListener("keydown", onKey);
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchend", te, { passive: true });

    const id = setInterval(() => {
      if (queued.current) { dir.current = queued.current; queued.current = null; }
      const d = dir.current;
      setG((s) => {
        started = s.started;
        if (!s.started || s.over) return s;
        const h = s.snake[0];
        const n = { x: (h.x + d.x + W) % W, y: (h.y + d.y + H) % H };
        if (s.snake.some((p) => p.x === n.x && p.y === n.y)) return { ...s, over: true };
        const ate = n.x === s.food.x && n.y === s.food.y;
        const snake = [n, ...(ate ? s.snake : s.snake.slice(0, -1))];
        return { ...s, snake, food: ate ? freeCell(snake) : s.food, score: s.score + (ate ? 1 : 0) };
      });
    }, TICK);
    return () => { clearInterval(id); window.removeEventListener("keydown", onKey); el.removeEventListener("touchstart", ts); el.removeEventListener("touchend", te); };
  }, [touch]);

  const rows: React.ReactNode[] = [];
  for (let y = 0; y < H; y++) {
    const cells: React.ReactNode[] = [];
    for (let x = 0; x < W; x++) {
      const i = g.snake.findIndex((p) => p.x === x && p.y === y);
      if (i === 0) cells.push(<span key={x} className="tn">@</span>);
      else if (i > 0) cells.push(<span key={x} className="text-signal">o</span>);
      else if (g.food.x === x && g.food.y === y) cells.push(<span key={x} className="text-bone">*</span>);
      else cells.push(<span key={x} className="text-ash/20">·</span>);
    }
    rows.push(<div key={y}>{cells}</div>);
  }

  return (
    <div ref={box} tabIndex={0} aria-label="snake" className="mt-2 inline-block touch-none select-none outline-none">
      <div className="flex items-center justify-between gap-6 text-ash/70">
        <span>{c.score} <span className="tn">{g.score}</span></span>
        <span className="flex items-center gap-3">
          {c.best} {Math.max(best, g.score)}
          {touch && (
            <button
              type="button"
              aria-label={c.quit}
              onClick={() => setG((s) => ({ ...s, over: true }))}
              className="mb-1 flex h-8 w-8 items-center justify-center border border-signal/40 text-bone active:bg-signal/20"
            >
              ✕
            </button>
          )}
        </span>
      </div>
      <div className="relative my-1">
        <div className="term-snake whitespace-pre border border-signal/30 px-2 py-1 leading-[1.15] tracking-[0.25em]">{rows}</div>
        {touch && !g.started && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <button type="button" onClick={start} className="tn border border-signal/60 bg-black px-6 py-2 text-[0.9rem] tracking-[0.2em] active:bg-signal/20">
              {c.go}
            </button>
          </div>
        )}
      </div>
      <div className="text-ash/60">{touch ? (g.started ? c.touchHelp : c.touchStart) : g.started ? c.help : c.start}</div>
    </div>
  );
}
