"use client";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ribbonEase } from "@/animations/presets";
import { gallery } from "@/data/gallery";
import { GalleryArt } from "./GalleryArt";

const spans = ["sm:col-span-7 sm:row-span-2", "sm:col-span-5", "sm:col-span-5", "sm:col-span-12"];
const heights = ["aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-96", "aspect-[16/10]", "aspect-[16/10]", "aspect-[4/3] sm:aspect-[3/1]"];

export function Gallery() {
  const t = useTranslations("gallery");
  const tc = useTranslations("common");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + gallery.length) % gallery.length));

  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isOpen]);

  const current = isOpen ? gallery[index] : null;
  const hasAllPhotos = gallery.every((g) => g.photo);
  const control = "grid size-12 place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/25";
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="h2">{t("title")}</h2>
        <p className="lead mt-3 mb-10">{t(hasAllPhotos ? "textReady" : "text")}</p>
        <ul className="grid gap-4 sm:grid-cols-12">
          {gallery.map((g, i) => (
            <li key={g.id} className={spans[i]}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`${t("view")} : ${t(`${g.id}.title`)}${g.photo ? "" : `, ${t("photoSoon")}`}`} className={`group relative block w-full overflow-hidden rounded-[2rem] text-start ${heights[i]}`}>
                <span className="absolute inset-0 transition-transform duration-[1.2s] ease-ribbon group-hover:scale-[1.04]">
                  {g.photo ? <Image src={g.photo} alt="" fill placeholder="blur" sizes="(min-width: 640px) 55vw, 92vw" className="object-cover" /> : <GalleryArt id={g.id} />}
                </span>
                <span className="absolute start-4 bottom-4 rounded-2xl bg-raised px-4 py-2.5 leading-snug shadow-float">
                  <span className="block font-semibold">{t(`${g.id}.title`)}</span>
                  {!g.photo && <span className="block text-sm text-muted">{t("photoSoon")}</span>}
                </span>
                <span className="absolute end-4 top-4 grid size-11 place-items-center rounded-full bg-raised text-link transition-transform duration-300 group-hover:scale-110"><Expand className="size-4.5" aria-hidden /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label={t("title")}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onKeyDown={(e) => {
          const forward = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
          const back = forward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
          if (e.key === forward) move(1);
          if (e.key === back) move(-1);
        }}
        className="m-auto w-[min(64rem,94vw)] max-w-none overflow-visible bg-transparent backdrop:bg-[#0b1012]/88 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="text-white">
            <div className="mb-3 flex justify-end"><button type="button" onClick={() => setIndex(null)} aria-label={tc("close")} className={control}><X className="size-5" aria-hidden /></button></div>
            <div className="relative aspect-[4/3] max-h-[68dvh] w-full overflow-hidden rounded-[2rem] sm:aspect-[3/2]">
              <AnimatePresence initial={false}>
                <m.div key={current.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: ribbonEase }}>
                  {current.photo ? <Image src={current.photo} alt={t(`${current.id}.title`)} fill sizes="94vw" className="object-cover" /> : <GalleryArt id={current.id} />}
                </m.div>
              </AnimatePresence>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div aria-live="polite"><p className="text-lg font-semibold">{t(`${current.id}.title`)}</p><p className="text-sm text-white/80">{current.photo ? t(`${current.id}.text`) : t("photoSoon")}</p></div>
              <div className="flex gap-2">
                <button type="button" onClick={() => move(-1)} aria-label={t("prev")} className={control}><ChevronLeft className="flip-rtl size-5" aria-hidden /></button>
                <button type="button" onClick={() => move(1)} aria-label={t("next")} className={control}><ChevronRight className="flip-rtl size-5" aria-hidden /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
