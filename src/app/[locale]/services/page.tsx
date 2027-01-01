import { getTranslations } from "next-intl/server";
import { FinalCta } from "@/components/sections/FinalCta";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("services", "/services");

export default async function ServicesPage({ params }: LocaleParams) {
  await pageLocale(params);
  const t = await getTranslations("servicesPage");
  const tn = await getTranslations("nav");
  const ts = await getTranslations("specialties");
  return (
    <>
      <PageHero crumbs={[{ label: tn("services"), href: "/services" }]} title={t("title")} lead={t("lead")}><WhatsAppButton /></PageHero>
      <section className="section"><div className="wrap"><h2 className="sr-only">{ts("title")}</h2><ServiceGrid /></div></section>
      <FinalCta />
    </>
  );
}
