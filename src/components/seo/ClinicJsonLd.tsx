import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/content";
import { clinic, week } from "@/data/clinic";
import { serviceSlugs } from "@/data/services";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/** Verified facts only: no ratings, no coordinates, no accreditation. */
export function ClinicJsonLd() {
  const t = useTranslations();
  const locale = useLocale();
  const { services } = getContent(locale);
  const openDays = week.filter((d) => d.audience !== "closed").map((d) => `https://schema.org/${d.schema}`);
  return (
    <JsonLd
      data={{
        "@type": ["MedicalBusiness", "Physiotherapy"],
        "@id": `${siteUrl}/#clinic`,
        name: clinic.name,
        alternateName: clinic.nameAr,
        description: t("meta.home.description"),
        url: absoluteUrl(locale, "/"),
        logo: `${siteUrl}/icon-512.png`,
        image: `${siteUrl}/og-${locale}.png`,
        telephone: clinic.phones.map((p) => p.tel),
        address: { "@type": "PostalAddress", streetAddress: "Cité Bensouna, à côté de l’Hôpital des Sœurs Bedj", addressLocality: "Chlef", addressCountry: "DZ" },
        areaServed: { "@type": "City", name: "Chlef" },
        hasMap: clinic.maps,
        sameAs: [clinic.facebook],
        openingHoursSpecification: clinic.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: openDays, opens: h.open, closes: h.close })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t("specialties.title"),
          itemListElement: serviceSlugs.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: services[s].name, url: absoluteUrl(locale, `/services/${s}`) } })),
        },
      }}
    />
  );
}
