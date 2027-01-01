"use client";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { type FaqCategory, faqCategories, type FaqItem } from "@/content/types";

/** Ignores accents, Arabic vowel marks and letter variants, so "premiere" finds "première". */
const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0655]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/’/g, "'");

export function FaqExplorer({ items }: { items: FaqItem[] }) {
  const t = useTranslations("faqSection");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory | null>(null);
  const words = fold(query).split(/\s+/).filter(Boolean);
  const found = items.filter((i) => (!category || i.category === category) && words.every((w) => fold(`${i.q} ${i.a}`).includes(w)));
  const chip = (on: boolean) => `min-h-11 rounded-full border px-4.5 font-semibold transition-colors ${on ? "border-action bg-action text-white" : "border-line hover:border-link hover:text-link"}`;
  return (
    <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.9fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <label htmlFor="faq-search" className="font-semibold">{t("search")}</label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input id="faq-search" type="text" role="searchbox" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("placeholder")} autoComplete="off" className="h-14 w-full rounded-full border border-[#8495a0] bg-bg ps-12 pe-12 placeholder:text-muted" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label={t("clear")} className="absolute end-1.5 top-1.5 grid size-11 place-items-center rounded-full hover:bg-surface"><X className="size-4.5" aria-hidden /></button>}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!category} onClick={() => setCategory(null)} className={chip(!category)}>{t("allCategories")}</button>
          {faqCategories.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>{t(c)}</button>)}
        </div>
        <p role="status" className="mt-5 text-muted">{t("results", { count: found.length })}</p>
      </div>
      <div className="space-y-12">
        {faqCategories.map((c) => {
          const group = found.filter((f) => f.category === c);
          return group.length > 0 && <section key={c}><h2 className="h3 mb-4">{t(c)}</h2><Accordion items={group} /></section>;
        })}
        {found.length === 0 && <p className="lead">{t("empty")}</p>}
      </div>
    </div>
  );
}
