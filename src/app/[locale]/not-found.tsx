import { useTranslations } from "next-intl";
import { LogoFigure } from "@/components/brand/LogoFigure";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="section"><div className="wrap flex flex-col items-start gap-6">
      <LogoFigure className="h-40" />
      <h1 className="h1">{t("title")}</h1>
      <p className="lead">{t("text")}</p>
      <div className="flex flex-wrap gap-3"><ButtonLink href="/">{t("home")}</ButtonLink><WhatsAppButton /></div>
    </div></section>
  );
}
