import Image from "next/image";
import { getTranslations } from "next-intl/server";
import aboutImage from "@/assets/images/about.jpg";
import careImage from "@/assets/images/art-mobilite.jpg";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { TeamSection } from "@/components/sections/TeamSection";
import { WeekSchedule } from "@/components/sections/WeekSchedule";
import { PageHero } from "@/components/ui/PageHero";
import { RevealImage } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("about", "/about");

export default async function AboutPage({ params }: LocaleParams) {
  await pageLocale(params);
  const t = await getTranslations("about");
  const tn = await getTranslations("nav");
  return (
    <>
      <PageHero crumbs={[{ label: tn("about"), href: "/about" }]} title={t("title")} lead={t("lead")} image={{ src: aboutImage, alt: t("imageAlt"), position: "50% 30%" }}><WhatsAppButton /></PageHero>
      <section className="section">
        <div className="wrap grid gap-x-20 gap-y-6 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="h2">{t("missionTitle")}</h2>
          <p className="h2 max-w-[26ch] text-link">{t("mission")}</p>
        </div>
        <div className="wrap mt-16 grid gap-x-20 gap-y-8 lg:mt-24 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="h2 max-w-[12ch]">{t("valuesTitle")}</h2>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {(["v1", "v2", "v3", "v4"] as const).map((v) => <div key={v} className="border-t border-line py-7"><dt className="h3 font-semibold">{t(`${v}.title`)}</dt><dd className="mt-1.5 max-w-[40ch] text-muted">{t(`${v}.text`)}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section bg-surface">
        <div className="wrap grid items-center gap-x-20 gap-y-10 lg:grid-cols-2">
          <div><h2 className="h2">{t("philosophyTitle")}</h2><p className="lead mt-6">{t("philosophy1")}</p><p className="mt-4 max-w-[62ch] text-muted">{t("philosophy2")}</p></div>
          <RevealImage className="leaf relative aspect-[5/4] overflow-hidden bg-line"><Image src={careImage} alt={t("philosophyAlt")} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover object-[50%_35%]" /></RevealImage>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="mb-16 grid gap-x-20 gap-y-4 border-b border-line pb-14 lg:grid-cols-[1fr_1.7fr]"><h2 className="h2 max-w-[16ch]">{t("environmentTitle")}</h2><p className="lead">{t("environment")}</p></div>
          <WeekSchedule />
        </div>
      </section>
      <TeamSection />
      <Gallery />
      <FinalCta />
    </>
  );
}
