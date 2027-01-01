import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqExplorer } from "@/components/sections/FaqExplorer";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { getContent } from "@/content";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("faq", "/faq");

export default async function FaqPage({ params }: LocaleParams) {
  const { faq } = getContent(await pageLocale(params));
  const t = await getTranslations("faqPage");
  const tn = await getTranslations("nav");
  return (
    <>
      <PageHero crumbs={[{ label: tn("faq"), href: "/faq" }]} title={t("title")} lead={t("lead")} />
      <section className="section"><div className="wrap"><FaqExplorer items={faq} /></div></section>
      <FinalCta />
      <JsonLd data={{ "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
