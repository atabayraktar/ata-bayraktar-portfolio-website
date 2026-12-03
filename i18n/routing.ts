import { defineRouting } from "next-intl/routing";

/** Static export: the locale is always in the URL (/en, /tr). No middleware, no cookie. */
export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];
