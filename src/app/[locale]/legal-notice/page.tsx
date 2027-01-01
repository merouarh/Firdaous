import { LegalPage, legalMetadata } from "@/components/sections/LegalPage";
import { type LocaleParams, pageLocale } from "@/lib/page";

export const generateMetadata = legalMetadata("legal-notice");

export default async function Page({ params }: LocaleParams) {
  await pageLocale(params);
  return <LegalPage slug="legal-notice" />;
}
