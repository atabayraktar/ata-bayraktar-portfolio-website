"use client";

import { scroller } from "@/lib/lenis";

export default function ProjectLink({ slug, className, children }: { slug: string; className?: string; children: React.ReactNode }) {
  const go = (e: React.MouseEvent) => {
    // the card exists twice: in the desktop grid and in the mobile swiper; only one of them is displayed
    const el = [...document.querySelectorAll<HTMLElement>(`[data-project="${slug}"]`)].find((x) => x.offsetParent !== null);
    if (!el) return;
    e.preventDefault();
    const inSwiper = el.closest<HTMLElement>(".gal");
    if (inSwiper) window.dispatchEvent(new CustomEvent("ata:slide-to", { detail: slug }));
    const box = inSwiper ?? el;
    const pulse = () => { el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); };
    const lenis = scroller.current;
    if (lenis) { lenis.scrollTo(box, { offset: -120, duration: 1.3 }); setTimeout(pulse, 1250); }
    else { box.scrollIntoView({ block: "center" }); pulse(); }
  };
  return <a href={`#project-${slug}`} onClick={go} className={className}>{children}</a>;
}
