import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { type Locale, routing } from "@/i18n/routing";
import { pageMetadata } from "./seo";

export type LocaleParams = { params: Promise<{ locale: string }> };

/** Addresses such as /file.php skip the language routing and land here with a bogus locale. */
export async function readLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return locale;
}

/** Every page calls this first: it pins the language so the page stays static. */
export async function pageLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const locale = await readLocale(params);
  setRequestLocale(locale);
  return locale;
}

type MetaKey = "home" | "about" | "services" | "team" | "tips" | "faq" | "contact";
export const metadataFor = (key: MetaKey, path: string) =>
  async ({ params }: LocaleParams): Promise<Metadata> => {
    const locale = await readLocale(params);
    const t = await getTranslations({ locale, namespace: "meta" });
    return pageMetadata({ locale, path, title: t(`${key}.title`), description: t(`${key}.description`), absoluteTitle: key === "home" });
  };
