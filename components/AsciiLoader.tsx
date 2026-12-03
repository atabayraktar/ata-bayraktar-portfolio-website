"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AsciiBackground = dynamic(() => import("./AsciiBackground"), { ssr: false });

export default function AsciiLoader() {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const start = () => {
      if ("requestIdleCallback" in window) requestIdleCallback(() => setGo(true), { timeout: 2500 });
      else setTimeout(() => setGo(true), 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return go ? <AsciiBackground /> : null;
}
