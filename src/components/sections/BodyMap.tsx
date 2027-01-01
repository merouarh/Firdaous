"use client";
import { AnimatePresence, m } from "framer-motion";
import { useTranslations } from "next-intl";
import { type CSSProperties, useState } from "react";
import { ribbonEase } from "@/animations/presets";
import { type BodyArea, bodyAreas } from "@/content/types";
import points from "@/data/body-points.json";
import { serviceIcons } from "@/data/service-icons";
import type { ServiceSlug } from "@/data/services";
import { Link } from "@/i18n/navigation";

export type BodyMapArea = { name: string; complaints: string[]; note: string; services: { slug: ServiceSlug; name: string }[] };

export function BodyMap({ areas }: { areas: Record<BodyArea, BodyMapArea> }) {
  const t = useTranslations("bodyMap");
  const [active, setActive] = useState<BodyArea>("back");
  const area = areas[active];
  const spot = points[active];
  return (
    <section className="section overflow-hidden bg-surface">
      <div className="wrap grid gap-x-10 gap-y-8 lg:grid-cols-[1fr_minmax(17rem,24rem)_1.05fr] lg:items-center">
        <div className="lg:self-center">
          <h2 className="h2">{t("title")}</h2>
          <p className="lead mt-5">{t("text")}</p>
          <div role="group" aria-label={t("zones")} className="mt-7 flex flex-wrap gap-2">
            {bodyAreas.map((k) => (
              <button key={k} type="button" aria-pressed={k === active} onClick={() => setActive(k)} className={`min-h-11 rounded-full border px-4.5 font-semibold transition-colors ${k === active ? "border-action bg-action text-white" : "border-line bg-bg hover:border-link hover:text-link"}`}>
                {areas[k].name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-[400/760] w-[min(68vw,15.5rem)] sm:w-72 lg:w-full lg:max-w-[21.5rem]">
          <div className="figure-layer figure-base" />
          <div className="figure-layer figure-glow" style={{ "--hx": `${spot.x}%`, "--hy": `${spot.y}%` } as CSSProperties} />
          {/* Pointer shortcut. Keyboard and screen readers use the buttons above. */}
          {bodyAreas.map((k) => (
            <button key={k} type="button" tabIndex={-1} aria-hidden data-spot={k} onClick={() => setActive(k)} style={{ left: `${points[k].x}%`, top: `${points[k].y}%` }} className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
              <span className={`rounded-full border-2 border-white shadow-float transition-[width,height,background-color] duration-400 ease-ribbon ${k === active ? "size-6 bg-royal" : "size-4 bg-action group-hover:size-5"}`} />
            </button>
          ))}
        </div>

        <div aria-live="polite" className="lg:min-h-[32rem]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }} transition={{ duration: 0.4, ease: ribbonEase }} className="leaf bg-raised p-6 shadow-float sm:p-8">
              <h3 className="h2">{area.name}</h3>
              <h4 className="mt-5 font-semibold">{t("complaints")}</h4>
              <ul className="mt-2 space-y-1.5 text-muted">
                {area.complaints.map((c) => <li key={c} className="relative ps-5 before:absolute before:start-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-brand">{c}</li>)}
              </ul>
              <h4 className="mt-6 font-semibold">{t("services")}</h4>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {area.services.map((s) => {
                  const Icon = serviceIcons[s.slug];
                  return <li key={s.slug}><Link href={`/services/${s.slug}`} className="flex min-h-12 items-center gap-3 py-2 leading-snug font-semibold text-link hover:underline"><Icon className="size-5 shrink-0" aria-hidden />{s.name}</Link></li>;
                })}
              </ul>
              <p className="mt-5 text-sm leading-relaxed">{area.note}</p>
              <p className="mt-3 text-sm text-muted">{t("disclaimer")}</p>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
