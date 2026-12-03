"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { scroller } from "@/lib/lenis";

/**
 * Wheel smoothing for mouse/trackpad users. Touch-only devices keep native scrolling (Lenis would not smooth
 * touch anyway), so phones skip the library and its per-frame loop entirely. Loaded lazily, off the critical path.
 * Every caller of `scroller.current` already falls back to native scrolling when it is null.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none) and (pointer: coarse)").matches) return;
    let lenis: Lenis | null = null;
    let raf = 0;
    let dead = false;
    import("lenis").then(({ default: L }) => {
      if (dead) return;
      // no `anchors`: header links scroll themselves (see Header go()), so Lenis must not hijack the same clicks
      lenis = new L();
      scroller.current = lenis;
      raf = requestAnimationFrame(function loop(t) {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      });
    });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
      scroller.current = null;
    };
  }, []);
  return null;
}
