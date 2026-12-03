"use client";

import { useEffect, useRef } from "react";
import { createAscii } from "@/lib/asciiGl";

export default function AsciiBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let destroy: (() => void) | null = null;
    let dead = false;
    document.fonts.ready.then(() => {
      if (dead) return;
      destroy = createAscii(cv, reduced);
      if (!destroy) cv.hidden = true;
    });
    return () => { dead = true; destroy?.(); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-dvh w-full" />;
}
