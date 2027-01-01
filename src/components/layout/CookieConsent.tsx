"use client";
import { AnimatePresence, m } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ribbonEase } from "@/animations/presets";
import { useConsent } from "@/hooks/useConsent";
import { Link } from "@/i18n/navigation";
import { type Consent, consentStore } from "@/lib/consent";

export function CookieConsent() {
  const { open, consent } = useConsent();
  return (
    <AnimatePresence>{open && <Panel key="consent" initial={consent ?? { map: false, analytics: false }} startDetailed={consent !== null} />}</AnimatePresence>
  );
}

function Panel({ initial, startDetailed }: { initial: Consent; startDetailed: boolean }) {
  const t = useTranslations("consent");
  const [detailed, setDetailed] = useState(startDetailed);
  const [choice, setChoice] = useState(initial);
  const button = "min-h-11 flex-1 rounded-full px-4 py-2 text-sm leading-snug font-semibold transition-colors";
  // Accept and reject carry the same visual weight on purpose.
  const strong = `${button} bg-ink text-bg hover:bg-action hover:text-white`;
  return (
    <m.section
      aria-label={t("title")}
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.45, ease: ribbonEase }}
      className="fixed inset-x-3 bottom-3 z-50 max-h-[85dvh] overflow-y-auto rounded-3xl border border-line bg-raised p-5 shadow-float sm:inset-x-auto sm:start-5 sm:bottom-5 sm:w-[27rem]"
    >
      <h2 className="text-lg font-semibold">{t("title")}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{t("text")} <Link href="/cookie-policy" className="text-link underline underline-offset-2">{t("policy")}</Link></p>
      {detailed && (
        <div className="mt-4 divide-y divide-line border-y border-line">
          <Row title={t("necessary")} text={t("necessaryText")} checked disabled />
          <Row title={t("map")} text={t("mapText")} checked={choice.map} onChange={(map) => setChoice((c) => ({ ...c, map }))} />
          <Row title={t("analytics")} text={t("analyticsText")} checked={choice.analytics} onChange={(analytics) => setChoice((c) => ({ ...c, analytics }))} />
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={strong} onClick={() => consentStore.save({ map: true, analytics: true })}>{t("accept")}</button>
        <button type="button" className={strong} onClick={() => consentStore.save({ map: false, analytics: false })}>{t("reject")}</button>
        {detailed ? (
          <button type="button" className={`${button} basis-full border border-line hover:border-link`} onClick={() => consentStore.save(choice)}>{t("save")}</button>
        ) : (
          <button type="button" className={`${button} basis-full border border-line hover:border-link`} onClick={() => setDetailed(true)}>{t("customize")}</button>
        )}
      </div>
    </m.section>
  );
}

function Row({ title, text, checked, disabled, onChange }: { title: string; text: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <label className={`flex items-center justify-between gap-4 py-3 ${disabled ? "" : "cursor-pointer"}`}>
      <span><span className="block text-sm font-semibold">{title}</span><span className="block text-sm leading-snug text-muted">{text}</span></span>
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className="relative h-7 w-12 shrink-0 rounded-full bg-[#7b8a91] transition-colors peer-checked:bg-action peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand peer-disabled:opacity-60 after:absolute after:start-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5" />
    </label>
  );
}
