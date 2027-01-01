import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/FinalCta";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getContent } from "@/content";
import { type ServiceSlug, serviceSlugs, serviceVisuals } from "@/data/services";
import { pageLocale, readLocale } from "@/lib/page";
import { absoluteUrl, pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => serviceSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const { slug } = await params;
  const s = getContent(locale).services[slug as ServiceSlug];
  return s ? pageMetadata({ locale, path: `/services/${slug}`, title: s.metaTitle, description: s.metaDescription }) : {};
}

export default async function ServicePage({ params }: Props) {
  const locale = await pageLocale(params);
  const slug = (await params).slug as ServiceSlug;
  const s = getContent(locale).services[slug];
  if (!s) notFound();
  const t = await getTranslations("servicePage");
  const tn = await getTranslations("nav");
  const { image, position } = serviceVisuals[slug];
  const at = serviceSlugs.indexOf(slug);
  const related = [1, 2, 3].map((n) => serviceSlugs[(at + n) % serviceSlugs.length]);
  return (
    <>
      <PageHero crumbs={[{ label: tn("services"), href: "/services" }, { label: s.name, href: `/services/${slug}` }]} title={s.name} lead={s.lead} image={{ src: image, alt: "", position }}><WhatsAppButton /></PageHero>

      <section className="section">
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            {s.description.map((p, i) => <p key={p} className={i ? "mt-5 max-w-[62ch] text-muted" : "max-w-[34ch] text-[clamp(1.25rem,1.1rem+0.7vw,1.65rem)] leading-snug font-medium rtl:leading-relaxed"}>{p}</p>)}
            <h2 className="h2 mt-16">{t("objectives")}</h2>
            <ul className="mt-6 border-t border-line">{s.objectives.map((o) => <li key={o} className="flex items-start gap-4 border-b border-line py-4 text-lg"><Check className="mt-1 size-5.5 shrink-0 text-link" aria-hidden />{o}</li>)}</ul>
          </div>
          <div className="leaf self-start bg-men p-7 sm:p-10 lg:sticky lg:top-28">
            <h2 className="h3 text-[1.55rem]">{t("needs")}</h2>
            <ul className="mt-5 space-y-3">{s.needs.map((n) => <li key={n} className="relative ps-6 font-medium before:absolute before:start-0 before:top-[0.55em] before:size-2.5 before:rounded-full before:bg-brand">{n}</li>)}</ul>
            <p className="mt-7 text-sm text-muted">{t("needsNote")}</p>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap">
          <h2 className="h2">{t("session")}</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {s.session.map((step, i) => <li key={step} className="border-t-4 border-brand pt-5"><span className="text-3xl font-bold text-link tabular-nums">{i + 1}</span><p className="mt-2 max-w-[32ch] font-medium">{step}</p></li>)}
          </ol>
          <div className="mt-14 grid gap-x-20 gap-y-3 border-t border-line pt-10 lg:grid-cols-[1fr_1.7fr]"><h2 className="h3">{t("techniques")}</h2><p className="max-w-[62ch] text-muted">{t("techniquesText")}</p></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.7fr]"><h2 className="h2 max-w-[12ch]">{t("faq")}</h2><Accordion items={s.faq} /></div>
      </section>

      <section className="section bg-surface">
        <div className="wrap">
          <h2 className="h2 mb-10">{t("related")}</h2>
          <ul className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <li key={r} className={i === 2 ? "sm:max-lg:hidden" : ""}><ServiceCard slug={r} /></li>)}</ul>
        </div>
      </section>
      <FinalCta />
      <JsonLd data={{ "@type": "Service", name: s.name, serviceType: s.name, description: s.metaDescription, url: absoluteUrl(locale, `/services/${slug}`), provider: { "@id": `${siteUrl}/#clinic` }, areaServed: { "@type": "City", name: "Chlef" } }} />
    </>
  );
}
