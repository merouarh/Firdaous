import type { Locale } from "@/i18n/routing";
import type { SiteContent } from "./types";
import fr from "./fr";
import ar from "./ar";
import en from "./en";

const content: Record<Locale, SiteContent> = { fr, ar, en };
export const getContent = (locale: Locale) => content[locale];
