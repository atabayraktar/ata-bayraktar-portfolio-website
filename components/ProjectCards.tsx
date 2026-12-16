"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useLocale } from "next-intl";
import { adBrands, adImage } from "@/content/ads";
import extraShots from "@/content/shots.json";
import GlyphTile from "./GlyphTile";
import Modal from "./Modal";
import { CloseButton } from "./ContactModal";
import WipTag from "./WipTag";
import MobileSwiper from "./MobileSwiper";
import type { Slide } from "./Gallery";

// Swiper only lives inside the project modal: keep it out of the first load and fetch it on the first interaction.
const loadGallery = () => import("./Gallery");
const Gallery = dynamic(loadGallery, { ssr: false, loading: () => <span className="frame block aspect-[16/10]" aria-hidden /> });

export type Item = {
  slug: string; name: string; url: string; wip: boolean; stack: string[]; at?: string;
  role: string; period: string; note: string; did: string[]; detail?: string; shot: boolean; logo?: string; also?: string[];
};
export type Labels = Record<"wip" | "role" | "period" | "stack" | "live" | "close" | "demo" | "prev" | "next" | "brands" | "adsHint" | "format" | "did" | "client" | "status" | "statusLive" | "zoom" | "closeZoom" | "gallery", string>;
export type Group = { key: string; title: string; items: Item[] };

const Art = ({ p, sizes }: { p: Item; sizes: string }) =>
  p.slug === "ads" ? (
    <span className="absolute inset-0 grid grid-cols-4 gap-px bg-line">
      {adBrands.slice(0, 8).map((b) => <span key={b.name} className="relative"><Image src={adImage(b.name)} alt="" fill sizes="10vw" className="object-cover" /></span>)}
    </span>
  ) : p.logo ? (
    <span className="absolute inset-0 flex items-center justify-center bg-[#f2f0ec] p-6"><Image src={p.logo} alt={p.name} width={220} height={48} className="h-auto w-[70%] max-w-[220px]" /></span>
  ) : p.shot ? (
    <Image src={`/projects/${p.slug}-desktop.webp`} alt={p.name} fill sizes={sizes} className="zoom object-cover object-top" />
  ) : <GlyphTile name={p.name} />;

const slidesOf = (p: Item): Slide[] =>
  p.slug === "ads"
    ? adBrands.map((b) => ({ src: adImage(b.name), alt: `${b.name} — ${b.format}`, w: 1600, h: 1054, title: `${b.name} — ${b.format}` }))
    : p.shot
      ? [
          { src: `/projects/${p.slug}-desktop.webp`, alt: p.name, w: 1440, h: 900 },
          ...((extraShots as Record<string, unknown[]>)[p.slug] ?? []).map((_, i) => ({ src: `/projects/${p.slug}-x${i + 1}.webp`, alt: `${p.name} (${i + 2})`, w: 1440, h: 900 })),
          { src: `/projects/${p.slug}-mobile.webp`, alt: `${p.name} (mobile)`, w: 780, h: 1688 },
          ...(p.also ?? []).flatMap((s) => [
            { src: `/projects/${s}-desktop.webp`, alt: `${p.name} (${s})`, w: 1440, h: 900 },
            { src: `/projects/${s}-mobile.webp`, alt: `${p.name} (${s}, mobile)`, w: 780, h: 1688 },
          ]),
        ]
      : [];

function AdInfo({ i, setI, l }: { i: number; setI: (i: number) => void; l: Labels }) {
  const loc = useLocale() as "tr" | "en";
  const ad = adBrands[i];
  return (
    <div className="mt-4">
      <div key={ad.name} className="ad-swap rounded-sharp border border-signal/30 bg-well/60 p-3.5">
        <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="font-semibold"><span className="text-signal" aria-hidden>&gt; </span>{ad.name} <span className="font-normal text-ash">— {ad.format}</span></span>
        </p>
        <p className="mt-2 text-[0.78rem] leading-relaxed text-ash">{ad.text[loc]}</p>
      </div>
      <p className="mono mt-3 text-ash">{l.adsHint}</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {adBrands.map((b, j) => (
          <li key={b.name}>
            <button type="button" onClick={() => setI(j)} aria-pressed={j === i} className={`chip mono rounded-sharp border px-2 py-1 text-[0.75rem] transition-colors ${j === i ? "border-signal bg-signal/15 text-bone" : "border-line text-ash"}`}>{b.name}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Nav = { pos: number; total: number; prev: () => void; next: () => void };

// wide screens: counter floats above the sheet, arrows sit in the gutters left and right of it
function OutsideNav({ nav, l }: { nav: Nav; l: Labels }) {
  const arrow = (dir: "prev" | "next") => (
    <button type="button" onClick={nav[dir]} aria-label={l[dir]} className={`icon-btn neon absolute top-1/2 hidden -translate-y-1/2 bg-night min-[1320px]:inline-flex ${dir === "prev" ? "-left-14" : "-right-14"}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} /></svg>
    </button>
  );
  return (
    <>
      <p className="mono absolute -top-9 left-1/2 hidden -translate-x-1/2 text-ash min-[1320px]:block" aria-live="polite">
        <span className="text-bone">{nav.pos}</span> / {nav.total}
      </p>
      {arrow("prev")}
      {arrow("next")}
    </>
  );
}

function Detail({ p, l, onClose, nav }: { p: Item; l: Labels; onClose: () => void; nav: Nav }) {
  const slides = slidesOf(p);
  const [ad, setAd] = useState(0);
  const isAds = p.slug === "ads";
  const top = useRef<HTMLDivElement>(null);
  // switching project inside the open modal: start the new one from the top of the sheet
  useEffect(() => { top.current?.closest(".m-sheet")?.scrollTo({ top: 0 }); }, []);
  const rows: [string, string][] = [[l.role, p.role], ...(p.at ? [[l.client, p.at] as [string, string]] : []), [l.period, p.period], [l.status, p.wip ? l.wip : l.statusLive]];
  const arrow = (dir: "prev" | "next") => (
    <button type="button" onClick={nav[dir]} aria-label={l[dir]} className="icon-btn neon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} /></svg>
    </button>
  );
  return (
    <>
      <div ref={top} className="m-field flex flex-wrap items-center gap-3 pr-14">
        <h2 id="project-title" className="text-[1.25rem]"><span className="text-signal" aria-hidden>&gt; </span>{p.name}</h2>
        {p.wip && <WipTag label={l.wip} />}
        {/* previous / next project without closing the modal; on wide screens these move outside the sheet (OutsideNav) */}
        {/* phones: always on its own line under the title, whatever the title's length */}
        <div className="flex items-center gap-2 max-sm:basis-full sm:ml-auto sm:mr-2 min-[1320px]:hidden">
          {arrow("prev")}
          <span className="mono min-w-[5ch] text-center text-ash" aria-live="polite">{nav.pos}/{nav.total}</span>
          {arrow("next")}
        </div>
      </div>
      <CloseButton onClose={onClose} label={l.close} />
      <div className="m-field mt-6 grid gap-8 lg:mt-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12" style={{ "--i": 1 } as React.CSSProperties}>
        <div className="min-w-0">
          {slides.length ? (
            <Gallery slides={slides} labels={{ zoom: l.zoom, close: l.closeZoom, demo: l.demo, gallery: l.gallery }} {...(isAds ? { index: ad, onIndex: setAd } : {})} />
          ) : (
            <span className="frame relative block aspect-[16/10]"><Art p={p} sizes="60vw" /></span>
          )}
          {/* stack + live link sit under the gallery so the left column has no empty tail */}
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="mono text-ash">{l.stack}</p>
              <p className="mono text-signal/90">{p.stack.join(" · ")}</p>
            </div>
            {p.url.startsWith("http") && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn w-full shrink-0 sm:w-auto" data-autofocus>{l.live} <span className="arr" aria-hidden>-&gt;</span></a>}
          </div>
        </div>
        <div className="min-w-0">
          <dl className="mono grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-1">
            {rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-ash">{k}</dt><dd className="text-bone">{v}</dd></div>)}
          </dl>
          <p className="mt-5 leading-relaxed">{p.detail ?? p.note}</p>
          {isAds && <AdInfo i={ad} setI={setAd} l={l} />}
          {p.did.length > 0 && !isAds && (
            <>
              <p className="mono mt-4 text-ash">{l.did}</p>
              <ul className="mt-1 flex flex-col gap-1">{p.did.map((x) => <li key={x} className="pl-[2ch] -indent-[2ch]"><span className="text-signal" aria-hidden>- </span>{x}</li>)}</ul>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default function ProjectCards({ groups, labels }: { groups: Group[]; labels: Labels }) {
  const [cur, setCur] = useState<Item | null>(null);
  const [open, setOpen] = useState(false);
  // warm the gallery chunk once the visitor starts interacting, so the first modal opens without a placeholder
  useEffect(() => {
    const evs = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;
    const warm = () => { evs.forEach((e) => window.removeEventListener(e, warm)); loadGallery(); };
    evs.forEach((e) => window.addEventListener(e, warm, { once: true, passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, warm));
  }, []);
  const close = useCallback(() => setOpen(false), []);
  // all projects in page order, wrapping around at both ends
  const all = groups.flatMap((g) => g.items);
  // the hero terminal opens a project's detail directly: window event "ata:open-detail" with the slug
  useEffect(() => {
    const onOpen = (e: Event) => {
      const p = groups.flatMap((g) => g.items).find((x) => x.slug === (e as CustomEvent<string>).detail);
      if (p) { setCur(p); setOpen(true); }
    };
    window.addEventListener("ata:open-detail", onOpen);
    return () => window.removeEventListener("ata:open-detail", onOpen);
  }, [groups]);
  const at = cur ? all.findIndex((x) => x.slug === cur.slug) : -1;
  const nav: Nav = {
    pos: at + 1,
    total: all.length,
    prev: () => setCur(all[(at - 1 + all.length) % all.length]),
    next: () => setCur(all[(at + 1) % all.length]),
  };
  const card = (p: Item) => (
    <button type="button" aria-haspopup="dialog" onClick={() => { setCur(p); setOpen(true); }} className="zoom-host row neon flex w-full flex-col pb-3 pr-2 pt-2 text-left">
      <span className="frame block aspect-[16/10]"><Art p={p} sizes="(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw" /></span>
      <span className="mt-3 flex items-baseline justify-between gap-3">
        <span className="font-semibold [overflow-wrap:anywhere]">{p.name}</span>
        {p.wip && <WipTag label={labels.wip} />}
      </span>
      <span className="mono mt-1 line-clamp-3 min-h-[3lh] text-ash">{p.note}</span>
      <span className="mono mt-auto line-clamp-2 pt-2 text-signal/80">{p.stack.join(" · ")}</span>
    </button>
  );
  return (
    <>
      <div className="flex flex-col gap-16">
        {groups.map((g) => (
          <div key={g.key}>
            <h3 className="mb-6 text-[1rem]"><span className="text-signal" aria-hidden>&gt; </span>{g.title}</h3>
            <ul className="hidden grid-cols-3 gap-x-8 gap-y-12 lg:grid">
              {g.items.map((p) => <li key={p.slug} id={`project-${p.slug}`} data-project={p.slug} className="flex scroll-mt-28 rounded-sharp">{card(p)}</li>)}
            </ul>
            {/* phones and small tablets: one auto-rotating swiper per group, two cards side by side in landscape */}
            <MobileSwiper auto twoUp slugs={g.items.map((p) => [p.slug])}>
              {g.items.map((p) => <div key={p.slug} data-project={p.slug} className="flex h-full rounded-sharp">{card(p)}</div>)}
            </MobileSwiper>
          </div>
        ))}
      </div>
      <Modal open={open} onClose={close} labelId="project-title" wide outside={cur ? <OutsideNav nav={nav} l={labels} /> : null}>{cur && <Detail key={cur.slug} p={cur} l={labels} onClose={close} nav={nav} />}</Modal>
    </>
  );
}
