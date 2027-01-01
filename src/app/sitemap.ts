import type { MetadataRoute } from "next";
import { legalSlugs } from "@/content/types";
import { articleSlugs } from "@/data/articles";
import { serviceSlugs } from "@/data/services";
import { routing } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

const paths = ["/", "/about", "/services", ...serviceSlugs.map((s) => `/services/${s}`), "/team", "/conseils", ...articleSlugs.map((s) => `/conseils/${s}`), "/faq", "/contact", ...legalSlugs.map((s) => `/${s}`)];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => routing.locales.map((locale) => ({ url: absoluteUrl(locale, path), alternates: { languages: languageAlternates(path) } })));
}
