import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Folder the site is served from ("/Firdaous" on GitHub Pages), empty on its own domain. Already part of siteUrl. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const absoluteUrl = (locale: Locale, path: string) => {
  const p = getPathname({ href: path, locale });
  return siteUrl + (p === "/" ? "" : p);
};

const hreflang: Record<Locale, string> = { fr: "fr-DZ", ar: "ar-DZ", en: "en" };
const ogLocale: Record<Locale, string> = { fr: "fr_DZ", ar: "ar_DZ", en: "en_GB" };
const siteName: Record<Locale, string> = { fr: "Cabinet El-Firdaous", ar: "عيادة الفردوس", en: "Cabinet El-Firdaous" };

export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(routing.locales.map((l) => [hreflang[l], absoluteUrl(l, path)])),
  "x-default": absoluteUrl(routing.defaultLocale, path),
});

type Input = { locale: Locale; path: string; title: string; description: string; type?: "website" | "article"; absoluteTitle?: boolean };

export function pageMetadata({ locale, path, title, description, type = "website", absoluteTitle }: Input): Metadata {
  // Long titles drop the suffix rather than being cut off in search results.
  const fullTitle = absoluteTitle || title.length > 42 ? title : `${title} | ${siteName[locale]}`;
  const url = absoluteUrl(locale, path);
  const images = [{ url: `${siteUrl}/og-${locale}.png`, width: 1200, height: 630, alt: siteName[locale] }];
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: siteName[locale],
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
