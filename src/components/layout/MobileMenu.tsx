"use client";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ribbonEase } from "@/animations/presets";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import type { ServiceLink } from "./Header";
import { LanguageLinks } from "./LanguageMenu";
import { navItems } from "./nav-items";
import { ThemeToggle } from "./ThemeToggle";

type Props = { open: boolean; onClose: () => void; services: ServiceLink[]; isActive: (href: string) => boolean };

/** A native dialog: focus stays inside and Escape works without extra code. */
export function MobileMenu({ open, onClose, services, isActive }: Props) {
  const t = useTranslations("nav");
  const dialog = useRef<HTMLDialogElement>(null);
  const [showServices, setShowServices] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    const desktop = matchMedia("(min-width: 80rem)");
    desktop.addEventListener("change", onClose);
    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", onClose);
    };
  }, [open, onClose]);

  return (
    <dialog ref={dialog} aria-label={t("label")} onCancel={(e) => { e.preventDefault(); onClose(); }} className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-transparent">
      <AnimatePresence onExitComplete={() => dialog.current?.close()}>
        {open && (
          <m.div
            initial={{ clipPath: "ellipse(0% 0% at 50% 0%)" }}
            animate={{ clipPath: "ellipse(160% 160% at 50% 0%)" }}
            exit={{ clipPath: "ellipse(0% 0% at 50% 0%)" }}
            transition={{ duration: 0.5, ease: ribbonEase }}
            className="flex h-full flex-col bg-bg"
          >
            <div className="flex h-19 shrink-0 items-center gap-2 border-b border-line px-[clamp(0.9rem,3vw,2.5rem)]">
              <span className="me-auto"><Logo /></span>
              <ThemeToggle />
              <button type="button" onClick={onClose} aria-label={t("close")} className="grid size-11 place-items-center rounded-full bg-surface"><X className="size-5.5" aria-hidden /></button>
            </div>
            <nav aria-label={t("label")} className="flex-1 overflow-y-auto overscroll-contain px-[clamp(1.15rem,4vw,2.5rem)] py-4">
              <ul>
                {navItems.map(({ key, href }) => (
                  <li key={key} className="border-b border-line">
                    <div className="flex items-center">
                      <Link href={href} onClick={onClose} aria-current={isActive(href) ? "page" : undefined} className={`flex min-h-14 flex-1 items-center text-xl font-semibold tracking-tight rtl:tracking-normal ${isActive(href) ? "text-link" : ""}`}>{t(key)}</Link>
                      {key === "services" && (
                        <button type="button" aria-expanded={showServices} aria-label={t("allServices")} onClick={() => setShowServices((s) => !s)} className="grid size-12 place-items-center rounded-full">
                          <ChevronDown className={`size-5 transition-transform duration-300 ${showServices ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                      )}
                    </div>
                    {key === "services" && showServices && (
                      <ul className="pb-3">
                        {services.map((s) => (
                          <li key={s.slug}><Link href={`/services/${s.slug}`} onClick={onClose} className="flex min-h-12 items-center border-s-2 border-line ps-4 leading-snug text-muted">{s.name}</Link></li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 grid grid-cols-3 gap-2">
                <LanguageLinks itemClassName="justify-center border border-line !gap-2 !px-1 text-sm [&_svg:last-child:not(:first-child)]:hidden" />
              </ul>
            </nav>
            <div className="shrink-0 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><WhatsAppButton className="w-full" /></div>
          </m.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
