"use client";

import { useEffect, useRef, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { routing } from "@/i18n/routing";

export default function LocaleSwitch() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const router = useRouter();
  const hash = useRef("");
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (hash.current) window.history.replaceState(null, "", window.location.pathname + window.location.search + hash.current);
    hash.current = "";
  }, [locale]);

  // New language has rendered: fade the page back in.
  useEffect(() => { document.documentElement.removeAttribute("data-switching"); }, [locale]);

  const go = (l: (typeof routing.locales)[number]) => {
    if (l === locale) return;
    hash.current = window.location.hash;
    // Static export: each language is its own page (/en, /tr). The shared root layout (WebGL, smooth scroll) stays mounted.
    // No view-transition snapshot (it freezes the page while loading); the page stays live and dims softly instead.
    document.documentElement.setAttribute("data-switching", "");
    startTransition(() => router.push("/" + l, { scroll: false }));
  };

  const names = { tr: "Türkçe", en: "English" } as const;
  return (
    <div className="flex items-center gap-2" role="group" aria-label={t("lang")}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
        {i > 0 && <span className="mono text-line-plus" aria-hidden>/</span>}
        <button
          type="button"
          lang={l}
          aria-label={names[l]}
          aria-pressed={l === locale}
          onClick={() => go(l)}
          className={`flex min-h-11 min-w-6 items-center justify-center rounded-sharp transition-opacity ${l === locale ? "cursor-default opacity-100" : "cursor-pointer opacity-40 hover:opacity-80"}`}
        >
          <svg viewBox="0 0 18 12" width="18" height="12" className="rounded-[2px]" aria-hidden>
            {l === "tr" ? (<><rect width="18" height="12" fill="#E30A17" /><circle cx="6.6" cy="6" r="2.9" fill="#fff" /><circle cx="7.3" cy="6" r="2.3" fill="#E30A17" /><path d="m10.6 6 2.2-.7-1.4 1.8V4.9l1.4 1.8z" fill="#fff" /></>) : (<><rect width="18" height="12" fill="#012169" /><path d="m0 0 18 12M18 0 0 12" stroke="#fff" strokeWidth="2.4" /><path d="m0 0 18 12M18 0 0 12" stroke="#C8102E" strokeWidth="0.9" /><path d="M9 0v12M0 6h18" stroke="#fff" strokeWidth="4" /><path d="M9 0v12M0 6h18" stroke="#C8102E" strokeWidth="2.2" /></>)}
          </svg>
        </button>
        </span>
      ))}
    </div>
  );
}
