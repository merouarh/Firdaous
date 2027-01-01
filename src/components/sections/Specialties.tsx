import { useTranslations } from "next-intl";
import { TextLink } from "@/components/ui/ButtonLink";
import { ServiceGrid } from "./ServiceGrid";

export function Specialties() {
  const t = useTranslations("specialties");
  return (
    <section className="section">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-14">
          <div>
            <h2 className="h2">{t("title")}</h2>
            <p className="lead mt-3">{t("text")}</p>
          </div>
          <TextLink href="/services">{t("all")}</TextLink>
        </div>
        <ServiceGrid />
      </div>
    </section>
  );
}
