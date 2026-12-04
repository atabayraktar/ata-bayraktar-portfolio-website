import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { site } from "@/content/site";
import HtmlLang from "@/components/HtmlLang";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const OG_LOCALE = { en: "en_US", tr: "tr_TR" } as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const title = t("title");
  const description = t("description");
  // PNG (not WebP): WhatsApp, LinkedIn and X only render JPEG/PNG previews. 1200x630 = the size they all crop to.
  const image = { url: `/og/${l}.png`, width: 1200, height: 630, alt: title, type: "image/png" };
  return {
    metadataBase: new URL(site.url),
    // tab shows just the logo word; share cards (openGraph/twitter below) keep the full title
    title: "ata",
    description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    keywords: l === "tr"
      ? ["Ata Bayraktar", "full stack geliştirici", "front-end geliştirici", "web tasarım", "web sitesi yaptırma", "Next.js", "React", "Shopify geliştirici", "SEO", "Çanakkale"]
      : ["Ata Bayraktar", "full stack developer", "front-end developer", "web design", "website development", "Next.js", "React", "Shopify developer", "SEO", "Turkey"],
    alternates: {
      canonical: `/${l}`,
      languages: { en: "/en", tr: "/tr", "x-default": "/en" },
    },
    openGraph: {
      type: "profile",
      firstName: "Ata",
      lastName: "Bayraktar",
      title,
      description,
      url: `/${l}`,
      siteName: site.name,
      locale: OG_LOCALE[l],
      alternateLocale: routing.locales.filter((x) => x !== l).map((x) => OG_LOCALE[x]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  const url = `${site.url}/${locale}`;
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    givenName: "Ata",
    familyName: "Bayraktar",
    jobTitle: locale === "tr" ? "Front-End Geliştirici" : "Front-End Developer",
    description: t("description"),
    email: `mailto:${site.email}`,
    image: `${site.url}/img/portrait-formal.webp`,
    url: site.url,
    address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: "TR" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Yaşar University" },
    hasOccupation: { "@type": "Occupation", name: "Front-End Developer", occupationLocation: { "@type": "Country", name: "Türkiye" } },
    knowsAbout: ["Front-end development", "React", "Next.js", "TypeScript", "Shopify", "Liquid", "Tailwind CSS", "Node.js", "SEO", "Web design", "Claude Code"],
    knowsLanguage: ["tr", "en"],
    sameAs: [site.github, site.linkedin],
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: ["en", "tr"], publisher: { "@id": `${site.url}/#person` } },
      { "@type": "ProfilePage", "@id": `${url}#page`, url, name: t("title"), description: t("description"), inLanguage: locale, isPartOf: { "@id": `${site.url}/#website` }, mainEntity: { "@id": `${site.url}/#person` }, primaryImageOfPage: `${site.url}/og/${locale}.png` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HtmlLang lang={locale} />
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </>
  );
}
