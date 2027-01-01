import { MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FacebookIcon, WhatsAppIcon } from "@/components/brand/SocialIcons";
import { ClinicMap } from "@/components/sections/ClinicMap";
import { ContactForm } from "@/components/sections/ContactForm";
import { WeekSchedule } from "@/components/sections/WeekSchedule";
import { ButtonAnchor } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/data/clinic";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("contact", "/contact");

export default async function ContactPage({ params }: LocaleParams) {
  await pageLocale(params);
  const t = await getTranslations("contactPage");
  const tc = await getTranslations("cta");
  const tn = await getTranslations("nav");
  const tf = await getTranslations("contactForm");
  const tg = await getTranslations("common");
  return (
    <>
      <PageHero crumbs={[{ label: tn("contact"), href: "/contact" }]} title={t("title")} lead={t("lead")}>
        <WhatsAppButton size="lg" />
        <ButtonAnchor href={`tel:${clinic.phones[0].tel}`}><Phone className="size-5 text-link" aria-hidden />{tc("call")}</ButtonAnchor>
      </PageHero>
      <section className="section"><div className="wrap"><WeekSchedule /></div></section>
      <section className="section bg-surface">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="h3">{t("phones")}</h2>
            <ul className="mt-3 border-t border-line">
              {clinic.phones.map((p) => (
                <li key={p.tel} className="border-b border-line">
                  <a href={`tel:${p.tel}`} className="flex min-h-16 items-center gap-4 hover:text-link">
                    {p.whatsapp ? <WhatsAppIcon className="size-5.5 shrink-0 text-link" /> : <Phone className="size-5.5 shrink-0 text-link" aria-hidden />}
                    <span><span className="ltr block text-xl font-semibold tabular-nums rtl:text-end">{p.display}</span>{p.whatsapp && <span className="block text-sm text-muted">{t("whatsappNumber")}</span>}</span>
                  </a>
                </li>
              ))}
            </ul>
            <h2 className="h3 mt-10">{t("address")}</h2>
            <p className="mt-3 flex gap-4 text-lg"><MapPin className="mt-1 size-5.5 shrink-0 text-link" aria-hidden />{tg("address")}</p>
            <h2 className="h3 mt-10">{t("social")}</h2>
            <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-4 text-lg font-semibold text-link hover:underline"><FacebookIcon className="size-5.5" />{tc("facebook")}</a>
          </div>
          <div><h2 className="h3 mb-4">{t("map")}</h2><ClinicMap /></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.4fr]"><div><h2 className="h2">{tf("title")}</h2><p className="lead mt-4">{tf("text")}</p></div><ContactForm /></div>
      </section>
    </>
  );
}
