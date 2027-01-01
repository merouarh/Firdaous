import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getContent } from "@/content";
import { serviceIcons } from "@/data/service-icons";
import { serviceSlugs } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { HeroArt } from "./HeroArt";

export function Hero() {
  const t = useTranslations("hero");
  const tc = useTranslations("cta");
  const { services } = getContent(useLocale());
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto lg:grid lg:min-h-[min(46rem,calc(100svh-4.75rem))] lg:max-w-none lg:grid-cols-[43%_57%]">
        <div className="relative z-10 flex flex-col justify-center px-[clamp(1.15rem,4vw,3rem)] pt-10 pb-4 sm:pt-14 lg:py-16 lg:ps-[max(clamp(1.15rem,4vw,3rem),calc((100vw-82rem)/2+3rem))] lg:pe-0">
          <h1 className="display">
            <span className="hero-line"><span>{t("line1")}</span></span>{" "}
            <span className="hero-line"><span style={{ "--d": "0.12s" } as React.CSSProperties}>{t("line2")}</span></span>
          </h1>
          <p className="lead mt-6 max-w-[46ch]">{t("text")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton />
            <ButtonLink href="/services">{tc("services")}</ButtonLink>
          </div>
        </div>
        <div className="relative max-lg:mt-4 max-lg:aspect-[1/0.92] max-lg:sm:aspect-[16/10]">
          <HeroArt />
          <nav aria-label={t("panel")} className="absolute end-[clamp(1rem,3vw,2.5rem)] bottom-5 hidden w-[min(33rem,70%)] rounded-3xl bg-raised/95 p-3 shadow-float backdrop-blur-md lg:block">
            <p className="px-3 pt-1 pb-1.5 text-sm text-muted">{t("panel")}</p>
            <ul className="grid grid-cols-2">
              {serviceSlugs.map((s) => {
                const Icon = serviceIcons[s];
                return (
                  <li key={s}>
                    <Link href={`/services/${s}`} className="flex h-full min-h-10 items-center gap-3 rounded-2xl px-3 py-1 text-[0.92rem] leading-snug font-semibold transition-colors hover:bg-surface hover:text-link">
                      <Icon className="size-4.5 shrink-0 text-link" aria-hidden />
                      {services[s].compactName ?? services[s].name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
