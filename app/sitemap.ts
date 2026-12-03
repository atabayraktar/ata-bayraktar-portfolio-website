import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `${site.url}/${l}`]));
  return routing.locales.map((l) => ({
    url: `${site.url}/${l}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === routing.defaultLocale ? 1 : 0.9,
    alternates: { languages: { ...languages, "x-default": `${site.url}/${routing.defaultLocale}` } },
  }));
}
