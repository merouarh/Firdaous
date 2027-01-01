import { ClipboardCheck, Hand, TrendingUp } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import intro from "@/assets/images/intro.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RevealImage } from "@/components/ui/Reveal";

const highlights = [["h1", ClipboardCheck], ["h2", Hand], ["h3", TrendingUp]] as const;

export function Intro() {
  const t = useTranslations("intro");
  const tc = useTranslations("cta");
  return (
    <section className="section">
      <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
        <RevealImage className="leaf-alt relative aspect-[5/4] overflow-hidden bg-surface">
          <Image src={intro} alt={t("imageAlt")} fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover" />
        </RevealImage>
        <div>
          <h2 className="h2 max-w-[16ch]">{t("title")}</h2>
          <p className="lead mt-6">{t("p1")}</p>
          <p className="mt-4 max-w-[62ch] text-muted">{t("p2")}</p>
          <ul className="my-8 space-y-3">
            {highlights.map(([k, Icon]) => (
              <li key={k} className="flex items-center gap-4 font-semibold"><Icon className="size-6 shrink-0 text-link" strokeWidth={1.75} aria-hidden />{t(k)}</li>
            ))}
          </ul>
          <ButtonLink href="/about">{tc("about")}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
