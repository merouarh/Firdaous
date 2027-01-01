import { Quote } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FacebookIcon } from "@/components/brand/SocialIcons";
import { ButtonAnchor } from "@/components/ui/ButtonLink";
import { clinic } from "@/data/clinic";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const t = useTranslations("testimonials");
  const tc = useTranslations("cta");
  const locale = useLocale();
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <h2 className="h2">{t("title")}</h2>
        {testimonials.length > 0 ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((r) => (
              <li key={r.name + r.text.fr}>
                <figure className="flex h-full flex-col rounded-[2rem] bg-raised p-7">
                  <Quote className="flip-rtl size-8 text-brand" aria-hidden />
                  <blockquote className="mt-4 flex-1 text-lg">{r.text[locale] ?? r.text.fr}</blockquote>
                  <figcaption className="mt-5 font-semibold">{r.name}{r.source && <span className="block text-sm font-normal text-muted">{r.source}</span>}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 grid gap-x-16 gap-y-7 border-t border-line pt-10 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <Quote className="flip-rtl size-16 text-brand lg:size-24" strokeWidth={1.2} aria-hidden />
            <div><p className="h3 max-w-[30ch]">{t("emptyTitle")}</p><p className="mt-3 max-w-[60ch] text-muted">{t("emptyText")}</p></div>
            <ButtonAnchor href={clinic.facebook} external><FacebookIcon className="size-5 text-link" />{tc("facebook")}</ButtonAnchor>
          </div>
        )}
      </div>
    </section>
  );
}
