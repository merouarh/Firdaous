import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { PageHero } from "@/components/ui/PageHero";
import { articleSlugs } from "@/data/articles";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("tips", "/conseils");

export default async function TipsPage({ params }: LocaleParams) {
  await pageLocale(params);
  const t = await getTranslations("tipsPage");
  const tn = await getTranslations("nav");
  const [first, ...rest] = articleSlugs;
  return (
    <>
      <PageHero crumbs={[{ label: tn("tips"), href: "/conseils" }]} title={t("title")} lead={t("lead")} />
      <section className="section"><div className="wrap">
        <ArticleCard slug={first} wide />
        <ul className="mt-16 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{rest.map((s) => <li key={s}><ArticleCard slug={s} /></li>)}</ul>
        <p className="mt-16 flex max-w-[72ch] gap-4 border-t border-line pt-8 text-muted"><Info className="mt-1 size-5 shrink-0 text-link" aria-hidden />{t("disclaimer")}</p>
      </div></section>
      <FinalCta />
    </>
  );
}
