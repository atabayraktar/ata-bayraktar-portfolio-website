"use client";

import { Children, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperT } from "swiper";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

/**
 * Below lg only (the desktop layouts stay plain grids, rendered next to this with `hidden lg:grid`).
 * Each child is one slide. `slugs[i]` names the project on slide i, so ProjectLink can bring it into view
 * through the "ata:slide-to" event.
 */
export default function MobileSwiper({ children, slugs, auto = false, twoUp = false, className = "" }: { children: React.ReactNode; slugs?: string[][]; auto?: boolean; twoUp?: boolean; className?: string }) {
  const sw = useRef<SwiperT | null>(null);
  // only read on the client; autoplay does not change the markup, so no hydration mismatch
  const [still] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (!slugs) return;
    const onSlide = (e: Event) => {
      const i = slugs.findIndex((s) => s.includes((e as CustomEvent<string>).detail));
      if (i >= 0 && sw.current) { sw.current.autoplay?.stop();
        if (auto) sw.current.slideToLoop(i, 0); else sw.current.slideTo(i, 0); }
    };
    window.addEventListener("ata:slide-to", onSlide);
    return () => window.removeEventListener("ata:slide-to", onSlide);
  }, [slugs, auto]);
  const slides = Children.toArray(children);
  return (
    <div className={`gal min-w-0 lg:hidden ${className}`}>
      <Swiper
        modules={[Pagination, Autoplay, A11y]}
        onSwiper={(s) => { sw.current = s; }}
        slidesPerView={1}
        breakpoints={twoUp ? { 640: { slidesPerView: 2 } } : undefined}
        spaceBetween={16}
        loop={auto && slides.length > 2}
        autoplay={auto && !still ? { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        pagination={{ clickable: true }}
        className="!pb-8"
      >
        {slides.map((c, i) => <SwiperSlide key={i} className="!h-auto">{c}</SwiperSlide>)}
      </Swiper>
    </div>
  );
}
