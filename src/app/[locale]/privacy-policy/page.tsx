import { LegalPage, legalMetadata } from "@/components/sections/LegalPage";
import { type LocaleParams, pageLocale } from "@/lib/page";

export const generateMetadata = legalMetadata("privacy-policy");

export default async function Page({ params }: LocaleParams) {
  await pageLocale(params);
  return <LegalPage slug="privacy-policy" />;
}
