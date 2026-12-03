"use client";

import { scroller } from "@/lib/lenis";

export default function ProjectLink({ slug, className, children }: { slug: string; className?: string; children: React.ReactNode }) {
  const go = (e: React.MouseEvent) => {
    const el = document.getElementById(`project-${slug}`);
    if (!el) return;
    e.preventDefault();
    const pulse = () => { el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); };
    const lenis = scroller.current;
    if (lenis) { lenis.scrollTo(el, { offset: -120, duration: 1.3 }); setTimeout(pulse, 1250); }
    else { el.scrollIntoView({ block: "center" }); pulse(); }
  };
  return <a href={`#project-${slug}`} onClick={go} className={className}>{children}</a>;
}
