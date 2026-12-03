import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

/**
 * "/" has no content of its own. On Firebase it is a 301 to /en (firebase.json);
 * this page only covers local previews and hosts without that redirect.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  robots: { index: false, follow: true },
  alternates: { canonical: "/en" },
};

export default function Root() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en" />
      <Link href="/en" className="sr-only">{site.name}</Link>
    </>
  );
}
