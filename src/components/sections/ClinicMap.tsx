"use client";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic } from "@/data/clinic";
import { useConsent } from "@/hooks/useConsent";
import { consentStore } from "@/lib/consent";

/** Google is contacted only once the visitor has agreed to show the map. */
export function ClinicMap() {
  const t = useTranslations("contactPage");
  const tc = useTranslations("cta");
  const { consent } = useConsent();
  return (
    <div className="leaf relative min-h-[26rem] overflow-hidden bg-men">
      {consent?.map ? (
        <iframe src={clinic.mapsEmbed} title={t("mapTitle")} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
      ) : (
        <>
          <svg viewBox="0 0 800 460" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full text-men-line"><g fill="none" stroke="currentColor"><path strokeWidth="22" d="M-20 330C160 300 260 380 420 300S680 120 840 150" /><path strokeWidth="12" d="M120-20C150 120 90 260 190 480M420-20c-30 120 60 200 10 320s20 130 60 200M640-20c-20 90 40 180 20 280s-20 140 10 220M-20 130c200-40 420 40 840-60" /></g></svg>
          <div className="relative flex min-h-[26rem] flex-col items-center justify-center gap-5 p-6 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-royal text-white"><MapPin className="size-7" aria-hidden /></span>
            <p className="max-w-[36ch] rounded-2xl bg-raised px-5 py-3">{t("mapText")}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => consentStore.save({ analytics: consent?.analytics ?? false, map: true })} className="min-h-12 rounded-full bg-action px-6 font-semibold text-white hover:bg-action-hover">{t("mapShow")}</button>
              <a href={clinic.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-raised px-6 font-semibold text-link hover:underline">{tc("directions")}</a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
