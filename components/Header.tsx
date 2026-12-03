"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import LocaleSwitch from "./LocaleSwitch";
import { scroller } from "@/lib/lenis";

const ids = ["experience", "education", "stack", "projects"] as const;
const spy = ["top", ...ids];

export default function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [flick, setFlick] = useState(false);
  const landed = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // A #section hash only lives while the visitor stays there. `landed` is set when a jump finishes
    // (see go() below, or after a page load with a hash); scrolling ~40% of a screen away from it clears the hash.
    let idle = setTimeout(() => { if (window.location.hash) landed.current = window.scrollY; }, 900);
    const onHashScroll = () => {
      if (landed.current === null || !window.location.hash) return;
      if (Math.abs(window.scrollY - landed.current) > window.innerHeight * 0.4) {
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
        landed.current = null;
      }
    };
    const onHash = () => { clearTimeout(idle); landed.current = null; idle = setTimeout(() => { landed.current = window.scrollY; }, 900); };
    window.addEventListener("scroll", onHashScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? "" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    spy.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => {
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onHashScroll);
      window.removeEventListener("hashchange", onHash);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // header links scroll themselves, then write the hash and remember where the jump ended
  const go = (e: React.MouseEvent, id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    landed.current = null;
    const done = () => {
      history.pushState(history.state, "", `#${id}`);
      landed.current = window.scrollY;
    };
    const lenis = scroller.current;
    if (lenis) lenis.scrollTo(el, { offset: -(parseFloat(getComputedStyle(el).scrollMarginTop) || 0), onComplete: done });
    else { el.scrollIntoView(); done(); }
  };

  const link = (id: string, big = false) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id}
      onClick={(e) => go(e, id)}
      className={big ? "flex min-h-11 items-center text-[1.125rem] font-bold text-bone neon-t" : "lnk mono flex items-center"}
    >
      <span className="inline-block w-[1.5ch] text-signal" aria-hidden>{active === id ? ">" : ""}</span>
      {t(id)}
    </a>
  );

  return (
    <header
      className={`hdr inset-x-0 top-0 transition-[background-color,border-color,backdrop-filter] duration-300 ${scrolled || open ? "border-b border-line bg-night/80 backdrop-blur-[10px]" : "border-b border-transparent"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:bg-night focus:p-2">{t("skip")}</a>
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" onClick={(e) => { e.preventDefault(); landed.current = null; history.replaceState(history.state, "", window.location.pathname + window.location.search); if (scroller.current) scroller.current.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" }); }} className="logo inline-flex min-h-11 min-w-11 items-center text-[1.375rem] text-bone" aria-label="ata">ata</a>
        <div className="flex items-center gap-3 sm:gap-8">
          <nav aria-label={t("primary")} className="hidden items-center gap-6 min-[720px]:flex lg:gap-8">
            {ids.map((id) => link(id))}
          </nav>
          <LocaleSwitch />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => { setOpen((o) => !o); setFlick(true); }}
            onAnimationEnd={() => setFlick(false)}
            aria-label={open ? t("close") : t("menu")}
            data-open={open ? "" : undefined}
            className={`burger neon-t relative inline-flex min-h-11 min-w-11 items-center justify-center text-ash min-[720px]:hidden ${flick ? "flick" : ""}`}
          >
            {/* two bars that slide together and cross into an X */}
            <span aria-hidden /><span aria-hidden />
          </button>
        </div>
      </div>
      <nav
        id="menu-panel"
        aria-label={t("primary")}
        data-open={open ? "" : undefined}
        inert={!open}
        className="menu-panel absolute inset-x-0 top-full border-b border-line bg-raised min-[720px]:hidden"
      >
        <div className="shell flex flex-col gap-4 py-8">{ids.map((id) => link(id, true))}</div>
      </nav>
    </header>
  );
}
