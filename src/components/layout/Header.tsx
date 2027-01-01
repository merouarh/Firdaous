"use client";
import { ChevronDown, Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { serviceIcons } from "@/data/service-icons";
import type { ServiceSlug } from "@/data/services";
import { Link, usePathname } from "@/i18n/navigation";
import { Dropdown } from "./Dropdown";
import { LanguageMenu } from "./LanguageMenu";
import { MobileMenu } from "./MobileMenu";
import { navItems } from "./nav-items";
import { ThemeToggle } from "./ThemeToggle";

export type ServiceLink = { slug: ServiceSlug; name: string; short: string };

export function Header({ services }: { services: ServiceLink[] }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const item = (on: boolean) => `relative flex h-11 items-center gap-1 rounded-full px-2 text-[0.86rem] font-medium whitespace-nowrap transition-colors hover:text-link min-[85rem]:px-2.5 min-[85rem]:text-[0.9rem] 2xl:px-3.5 2xl:text-[0.95rem] ${on ? "text-link" : ""}`;
  const mark = <span aria-hidden className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-brand" />;

  return (
    <>
      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-line bg-bg/94 backdrop-blur-xl" : "border-transparent bg-bg"}`}>
        <div className="mx-auto flex h-19 max-w-[96rem] items-center gap-1 px-[clamp(0.75rem,3vw,2.5rem)] sm:gap-2">
          <Link href="/" aria-label={`${tc("brand")}, ${tc("home")}`} className="me-auto min-w-0 rounded-2xl xl:shrink-0 xl:me-2">
            <Logo />
          </Link>

          <nav aria-label={t("label")} className="mx-auto hidden xl:block">
            <ul className="flex items-center">
              {navItems.map(({ key, href }) => (
                <li key={key}>
                  {key === "services" ? (
                    <Dropdown hover buttonClassName={item(active(href))} panelClassName="start-0 w-[40rem]" label={<>{t(key)}<ChevronDown className="size-4 opacity-60" aria-hidden />{active(href) && mark}</>}>
                      {(close) => (
                        <>
                          <ul className="grid grid-cols-2 gap-1">
                            {services.map((s) => {
                              const Icon = serviceIcons[s.slug];
                              return (
                                <li key={s.slug}>
                                  <Link href={`/services/${s.slug}`} onClick={close} className="flex h-full gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-surface">
                                    <Icon className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />
                                    <span>
                                      <span className="block leading-snug font-semibold">{s.name}</span>
                                      <span className="mt-1 line-clamp-2 block text-sm leading-snug text-muted">{s.short}</span>
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                          <Link href="/services" onClick={close} className="mt-1 flex min-h-12 items-center justify-center rounded-2xl bg-surface font-semibold text-link hover:underline">{t("allServices")}</Link>
                        </>
                      )}
                    </Dropdown>
                  ) : (
                    <Link href={href} aria-current={active(href) ? "page" : undefined} className={item(active(href))}>{t(key)}{active(href) && mark}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <LanguageMenu />
          <div className="max-xs:hidden"><ThemeToggle /></div>
          <div className="hidden md:block"><WhatsAppButton size="sm" className="whitespace-nowrap" /></div>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label={t("open")} aria-expanded={menuOpen} className="grid size-11 shrink-0 place-items-center rounded-full bg-surface xl:hidden">
            <Menu className="size-5.5" aria-hidden />
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} services={services} isActive={active} />
    </>
  );
}
