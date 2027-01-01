import { MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoFigure } from "@/components/brand/LogoFigure";
import { ButtonAnchor } from "@/components/ui/ButtonLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/data/clinic";

export function FinalCta() {
  const t = useTranslations("final");
  const tc = useTranslations("cta");
  return (
    <section className="relative isolate overflow-hidden bg-[#30248a] text-white">
      {/* The logo figure, drawn large, closes the page as the ribbons opened it. */}
      <LogoFigure className="absolute -end-10 -bottom-24 -z-10 h-80 [--royal:#4d3fc4] lg:-end-6 lg:top-[-14%] lg:bottom-auto lg:h-[150%]" />
      <div className="wrap pt-20 pb-56 lg:py-28">
        <div className="max-w-[41rem]">
          <h2 className="h1">{t("title")}</h2>
          <p className="mt-5 max-w-[48ch] text-lg text-white/90">{t("text")}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton tone="light" size="lg" />
            <ButtonAnchor tone="onDark" href={`tel:${clinic.phones[0].tel}`}><Phone className="size-5" aria-hidden />{tc("call")}</ButtonAnchor>
            <ButtonAnchor tone="onDark" href={clinic.maps} external><MapPin className="size-5" aria-hidden />{tc("directions")}</ButtonAnchor>
          </div>
          <p className="mt-6 max-w-[48ch] text-sm text-white/85">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
