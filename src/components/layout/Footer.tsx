import { Clock, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon } from "@/components/brand/SocialIcons";
import { getContent } from "@/content";
import { clinic } from "@/data/clinic";
import { serviceSlugs } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { LanguageLinks } from "./LanguageMenu";
import { ManageCookies } from "./ManageCookies";
import { navItems } from "./nav-items";

const legal = [
  ["privacy", "/privacy-policy"],
  ["notice", "/legal-notice"],
  ["cookies", "/cookie-policy"],
  ["terms", "/terms-and-conditions"],
] as const;

export function Footer() {
  const t = useTranslations();
  const { services } = getContent(useLocale());
  const link = "inline-flex min-h-10 items-center text-muted transition-colors hover:text-link hover:underline";
  const heading = "mb-2 text-base font-semibold";
  return (
    <footer className="border-t border-line bg-surface max-md:pb-20">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.35fr_1.4fr]">
        <div>
          <Logo size={72} />
          <p className="mt-5 max-w-[34ch] text-muted">{t("footer.about")}</p>
          <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2.5 font-semibold text-link hover:underline">
            <FacebookIcon className="size-5" />
            {t("cta.facebook")}
          </a>
        </div>
        <nav aria-label={t("footer.navigation")}>
          <h2 className={heading}>{t("footer.navigation")}</h2>
          <ul>{navItems.map((n) => <li key={n.key}><Link href={n.href} className={link}>{t(`nav.${n.key}`)}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t("footer.services")}>
          <h2 className={heading}>{t("footer.services")}</h2>
          <ul>{serviceSlugs.map((s) => <li key={s}><Link href={`/services/${s}`} className={`${link} leading-snug`}>{services[s].name}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className={heading}>{t("footer.contact")}</h2>
          <ul className="space-y-4 text-muted">
            <li className="flex gap-3"><MapPin className="mt-1 size-4.5 shrink-0 text-link" aria-hidden /><a href={clinic.maps} target="_blank" rel="noopener noreferrer" className="hover:text-link hover:underline">{t("common.address")}</a></li>
            <li className="flex gap-3"><Phone className="mt-3 size-4.5 shrink-0 text-link" aria-hidden /><span>{clinic.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex min-h-10 items-center hover:text-link hover:underline"><span className="ltr">{p.display}</span></a>)}</span></li>
            <li className="flex gap-3"><Clock className="mt-1 size-4.5 shrink-0 text-link" aria-hidden />
              <span>
                <span className="ltr block rtl:text-end">{clinic.hours.map((h) => `${h.open}–${h.close}`).join(" / ")}</span>
                <span className="block">{t("schedule.womenDays")}</span>
                <span className="block">{t("schedule.menDays")}</span>
                <span className="block">{t("schedule.fridayClosed")}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line py-5 text-sm">
          <ul aria-label={t("footer.legal")} className="flex flex-wrap gap-x-6">
            {legal.map(([key, href]) => <li key={key}><Link href={href} className={link}>{t(`footer.${key}`)}</Link></li>)}
            <li><ManageCookies className={link} /></li>
          </ul>
          <ul aria-label={t("footer.language")} className="-mx-3 flex flex-wrap"><LanguageLinks itemClassName="text-sm [&_svg:last-child:not(:first-child)]:hidden" /></ul>
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 pb-8 text-sm text-muted">
          <p>{t("footer.rights", { year: String(new Date().getFullYear()) })}</p>
          <p>{t("footer.photos")}</p>
        </div>
      </div>
    </footer>
  );
}
