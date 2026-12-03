"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperT } from "swiper";
import { Keyboard, Navigation, Pagination, Zoom } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/zoom";

export type Slide = { src: string; alt: string; w: number; h: number; title?: string; href?: string };

const OUT_MS = 280;

/** Fullscreen viewer: fades/scales in and out, closes on ESC or a click outside the image. */
function Lightbox({ slides, start, onClose, labels }: { slides: Slide[]; start: number; onClose: () => void; labels: { close: string; demo: string } }) {
  const [shown, setShown] = useState(false);
  const closing = useRef(false);
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    setTimeout(onClose, OUT_MS);
  }, [onClose]);

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    window.addEventListener("keydown", esc, true);
    return () => { cancelAnimationFrame(id); window.removeEventListener("keydown", esc, true); };
  }, [close]);

  return createPortal(
    <div data-open={shown ? "" : undefined} className="lb gal fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-label={labels.close}>
      <div className="lb-backdrop absolute inset-0" aria-hidden />
      <button type="button" onClick={close} aria-label={labels.close} className="icon-btn neon absolute right-4 top-4 z-20 bg-night" autoFocus>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      <Swiper
        modules={[Navigation, Pagination, Keyboard, Zoom]}
        initialSlide={start}
        zoom={{ maxRatio: 2 }}
        navigation
        pagination={{ clickable: true }}
        keyboard
        onClick={(_, e) => { if (!(e.target as HTMLElement).closest("img,a,.swiper-button-prev,.swiper-button-next,.swiper-pagination")) close(); }}
        className="lb-stage h-full"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.src}>
            <div className="swiper-zoom-container px-4 py-16 sm:px-20">
              <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="90vw" className="rounded-sharp" style={{ width: "auto", height: "auto", maxWidth: "min(100%, 1200px)", maxHeight: "100%" }} />
            </div>
            {s.title && <p className="pointer-events-none absolute inset-x-0 bottom-9 text-center text-ash">{s.title}</p>}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>,
    document.body,
  );
}

export default function Gallery({ slides, labels, index, onIndex }: { slides: Slide[]; labels: { zoom: string; close: string; demo: string; gallery: string }; index?: number; onIndex?: (i: number) => void }) {
  const [zoom, setZoom] = useState<number | null>(null);
  const sw = useRef<SwiperT | null>(null);

  useEffect(() => {
    if (index !== undefined && sw.current && sw.current.activeIndex !== index) sw.current.slideTo(index);
  }, [index]);

  return (
    <div className="gal min-w-0" aria-label={labels.gallery}>
      <Swiper
        modules={[Navigation, Pagination, Keyboard]}
        navigation
        pagination={{ clickable: true }}
        keyboard={{ enabled: zoom === null }}
        spaceBetween={12}
        speed={500}
        onSwiper={(s) => { sw.current = s; }}
        onSlideChange={(s) => onIndex?.(s.activeIndex)}
        className="frame !pb-8"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={s.src}>
            <button type="button" onClick={() => setZoom(i)} aria-label={`${labels.zoom}: ${s.title ?? s.alt}`} className="relative block aspect-[16/10] w-full cursor-zoom-in bg-well">
              <Image src={s.src} alt={s.alt} fill sizes="(max-width:1023px) 90vw, 700px" className={s.h > s.w ? "object-contain" : "object-cover object-top"} />
            </button>
            {(s.title || s.href) && (
              <p className="mono flex items-center justify-between gap-3 px-3 pt-2">
                <span className="font-semibold">{s.title}</span>
                {s.href && <a href={s.href} target="_blank" rel="noopener noreferrer" className="lnk">{labels.demo}</a>}
              </p>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      {zoom !== null && <Lightbox slides={slides} start={zoom} onClose={() => setZoom(null)} labels={labels} />}
    </div>
  );
}
