import { LegalPage, legalMetadata } from "@/components/sections/LegalPage";
import { type LocaleParams, pageLocale } from "@/lib/page";

export const generateMetadata = legalMetadata("terms-and-conditions");

export default async function Page({ params }: LocaleParams) {
  await pageLocale(params);
  return <LegalPage slug="terms-and-conditions" />;
}
