import { Info } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { PageHero } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/ButtonLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getContent } from "@/content";
import { articleMeta, type ArticleSlug, articleSlugs } from "@/data/articles";
import { pageLocale, readLocale } from "@/lib/page";
import { absoluteUrl, pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articleSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const { slug } = await params;
  const a = getContent(locale).articles[slug as ArticleSlug];
  return a ? pageMetadata({ locale, path: `/conseils/${slug}`, title: a.title, description: a.metaDescription, type: "article" }) : {};
}

export default async function ArticlePage({ params }: Props) {
  const locale = await pageLocale(params);
  const slug = (await params).slug as ArticleSlug;
  const content = getContent(locale);
  const a = content.articles[slug];
  if (!a) notFound();
  const t = await getTranslations("tipsPage");
  const tn = await getTranslations("nav");
  const { image, position, service } = articleMeta[slug];
  const at = articleSlugs.indexOf(slug);
  const related = [1, 2, 3].map((n) => articleSlugs[(at + n) % articleSlugs.length]);
  return (
    <>
      <PageHero crumbs={[{ label: tn("tips"), href: "/conseils" }, { label: a.topic, href: `/conseils/${slug}` }]} title={a.title} lead={a.excerpt} image={{ src: image, alt: "", position }} />
      <div className="wrap section grid gap-x-20 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
        <article className="max-w-[68ch] space-y-12">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="h2 text-[clamp(1.5rem,1.3rem+0.9vw,2.1rem)]">{s.heading}</h2>
              {s.paragraphs.map((p) => <p key={p} className="mt-4 text-[1.08rem]">{p}</p>)}
              {s.list && <ul className="mt-5 space-y-2.5">{s.list.map((l) => <li key={l} className="relative ps-6 text-[1.08rem] before:absolute before:start-0 before:top-[0.6em] before:size-2 before:rounded-full before:bg-brand">{l}</li>)}</ul>}
            </section>
          ))}
        </article>
        <aside className="leaf self-start bg-men p-7 sm:p-9 lg:sticky lg:top-28">
          <p className="flex gap-3 text-[0.95rem]"><Info className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />{t("disclaimer")}</p>
          <p className="mt-7 font-semibold">{t("service")}</p>
          <TextLink href={`/services/${service}`} className="leading-snug">{content.services[service].name}</TextLink>
          <WhatsAppButton size="sm" className="mt-5 w-full" />
        </aside>
      </div>
      <section aria-label={t("related")} className="section bg-surface"><div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><p className="h2 font-semibold">{t("related")}</p><TextLink href="/conseils">{t("back")}</TextLink></div>
        <ul className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <li key={r} className={i === 2 ? "sm:max-lg:hidden" : ""}><ArticleCard slug={r} /></li>)}</ul>
      </div></section>
      <JsonLd data={{ "@type": "Article", headline: a.title, description: a.metaDescription, inLanguage: locale, image: new URL(image.src, siteUrl).href, mainEntityOfPage: absoluteUrl(locale, `/conseils/${slug}`), author: { "@id": `${siteUrl}/#clinic` }, publisher: { "@id": `${siteUrl}/#clinic` } }} />
    </>
  );
}
