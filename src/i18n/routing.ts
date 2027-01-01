import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "ar", "en"],
  defaultLocale: "fr",
  // French lives at "/", Arabic at "/ar", English at "/en".
  localePrefix: "as-needed",
  // French is always the default: never redirect from the browser language.
  localeDetection: false,
  // The language is carried by the URL, so no cookie is needed.
  localeCookie: false,
  // hreflang is declared in the page metadata.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
