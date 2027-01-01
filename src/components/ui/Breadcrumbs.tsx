import { ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const all = [{ label: t("home"), href: "/" }, ...items];
  return (
    <>
      <nav aria-label={t("breadcrumb")} className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-1.5">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="flip-rtl size-3.5 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="py-2 text-ink">{c.label}</span>
              ) : (
                <Link href={c.href} className="py-2 hover:text-link hover:underline">{c.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(locale, c.href) })),
        }}
      />
    </>
  );
}
