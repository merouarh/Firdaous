"use client";
import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Flag } from "@/components/brand/Flag";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Dropdown } from "./Dropdown";

export const languageNames = { fr: "Français", ar: "العربية", en: "English" } as const;

/** Plain links on purpose: a full load switches direction, font and theme cleanly. */
export function LanguageLinks({ itemClassName = "", onNavigate }: { itemClassName?: string; onNavigate?: () => void }) {
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <>
      {routing.locales.map((l) => (
        <li key={l}>
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${getPathname({ href: pathname, locale: l })}`} hrefLang={l} lang={l} aria-current={l === locale ? "true" : undefined} onClick={onNavigate} className={`flex min-h-11 items-center gap-3 rounded-2xl px-3 font-medium transition-colors hover:bg-surface ${l === locale ? "text-link" : ""} ${itemClassName}`}>
            <Flag locale={l} />
            <span className={l === "ar" ? "font-[family-name:var(--font-cairo)]" : ""}>{languageNames[l]}</span>
            {l === locale && <Check className="ms-auto size-4" aria-hidden />}
          </a>
        </li>
      ))}
    </>
  );
}

export function LanguageMenu() {
  const t = useTranslations("settings");
  const locale = useLocale();
  return (
    <Dropdown
      ariaLabel={`${t("language")} (${languageNames[locale]})`}
      buttonClassName="flex h-11 items-center gap-1.5 rounded-full px-2 text-sm sm:px-3 xl:px-2 2xl:px-3 font-semibold transition-colors hover:bg-surface"
      panelClassName="end-0 w-48"
      label={
        <>
          <Flag locale={locale} />
          <span aria-hidden className="uppercase max-xs:hidden xl:hidden 2xl:inline">{locale}</span>
          <ChevronDown className="size-4 opacity-60" aria-hidden />
        </>
      }
    >
      {() => <ul><LanguageLinks /></ul>}
    </Dropdown>
  );
}
