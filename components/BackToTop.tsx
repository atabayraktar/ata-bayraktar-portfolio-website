"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { scroller } from "@/lib/lenis";

/** Sticky bottom-left button; shows once the visitor is well past the hero. */
export default function BackToTop() {
  const t = useTranslations("nav");
  const [show, setShow] = useState(false);
  const [lift, setLift] = useState(0);

  useEffect(() => {
    // once the footer scrolls into view, push the button up so it rests just above the footer line
    const footer = document.querySelector("footer");
    const on = () => {
      setShow(window.scrollY > window.innerHeight * 1.2);
      const top = footer?.getBoundingClientRect().top ?? Infinity;
      setLift(Math.max(0, window.innerHeight - top));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  const up = () => {
    if (scroller.current) scroller.current.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={up}
      aria-label={t("top")}
      data-show={show ? "" : undefined}
      tabIndex={show ? 0 : -1}
      style={{ marginBottom: lift }}
      className="to-top icon-btn neon fixed bottom-5 z-50 bg-night sm:bottom-6"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
    </button>
  );
}
