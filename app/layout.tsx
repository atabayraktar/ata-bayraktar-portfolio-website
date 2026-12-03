import type { Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import AsciiLoader from "@/components/AsciiLoader";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal"], variable: "--font-mono-src", display: "swap" });

export const viewport: Viewport = { themeColor: "#0a0a0a" };

/** Shared root: keeps the WebGL background and smooth scroll alive across locale switches (soft navigation, no reload). */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AsciiLoader />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
