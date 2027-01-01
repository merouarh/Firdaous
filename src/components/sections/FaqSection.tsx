import { useLocale, useTranslations } from "next-intl";
import { Accordion } from "@/components/ui/Accordion";
import { TextLink } from "@/components/ui/ButtonLink";
import { getContent } from "@/content";

export function FaqSection() {
  const t = useTranslations("faqSection");
  const items = getContent(useLocale()).faq.filter((f) => f.featured).map(({ q, a }) => ({ q, a }));
  return (
    <section className="section">
      <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="h2 max-w-[12ch]">{t("title")}</h2>
          <p className="lead mt-4 mb-4">{t("text")}</p>
          <TextLink href="/faq">{t("all")}</TextLink>
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}
