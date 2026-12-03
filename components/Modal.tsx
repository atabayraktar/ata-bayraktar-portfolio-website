"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { scroller } from "@/lib/lenis";

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),textarea:not([disabled])';

/** Animated dialog shell: portal, scroll lock, focus trap, ESC, focus return. Stays mounted while animating out. */
export default function Modal({ open, onClose, labelId, wide, outside, children }: { open: boolean; onClose: () => void; labelId: string; wide?: boolean; outside?: React.ReactNode; children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLElement | null>(null);

  if (open && !mounted) setMounted(true);
  if (!open && shown) setShown(false);

  useEffect(() => {
    if (!mounted) return;
    prev.current = document.activeElement as HTMLElement | null;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    document.documentElement.style.overflow = "hidden";
    scroller.current?.stop();
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.style.overflow = "";
      scroller.current?.start();
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (shown) {
      const s = sheet.current;
      (s?.querySelector<HTMLElement>("[data-autofocus]") ?? s)?.focus({ preventScroll: true });
      const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", esc);
      return () => window.removeEventListener("keydown", esc);
    }
    const tm = setTimeout(() => { setMounted(false); prev.current?.focus({ preventScroll: true }); }, 340);
    return () => clearTimeout(tm);
  }, [shown, mounted, onClose]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !sheet.current) return;
    const els = [...(sheet.current.parentElement ?? sheet.current).querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!els.length) return;
    const first = els[0], last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  if (!mounted) return null;
  return createPortal(
    <div data-open={shown ? "" : undefined} className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center" onKeyDown={onKey}>
      <div className="m-backdrop absolute inset-0" onClick={onClose} aria-hidden />
      {/* wrapper carries the size so `outside` controls (e.g. project prev/next) can sit around the sheet */}
      <div className={`relative w-full sm:m-4 ${wide ? "sm:w-[min(74rem,100%-48px)]" : "sm:w-[min(44rem,100%-32px)]"}`}>
        <div
          ref={sheet}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          tabIndex={-1}
          className={`m-sheet relative max-h-[92dvh] w-full ${wide ? `!h-[100dvh] !max-h-none !rounded-none sm:!h-auto ${outside ? "sm:!max-h-[calc(100dvh-112px)]" : "sm:!max-h-[calc(100dvh-32px)]"} sm:!rounded-sharp` : ""} overflow-y-auto overscroll-contain rounded-t-sharp border border-signal/30 bg-raised p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_0_40px_rgb(167_139_250/0.12)] outline-none sm:max-h-[calc(100dvh-32px)] sm:rounded-sharp ${wide ? "sm:p-10" : "sm:p-8"}`}
        >
          {children}
        </div>
        {outside && <div className="m-out">{outside}</div>}
      </div>
    </div>,
    document.body,
  );
}
