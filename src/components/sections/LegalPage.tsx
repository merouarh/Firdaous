import { useLocale } from "next-intl";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { getContent } from "@/content";
import type { LegalSlug } from "@/content/types";
import { type LocaleParams, readLocale } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

/** [Bracketed] passages still need an answer from the clinic, so they are marked. */
const marked = (text: string) =>
  text.split(/(\[[^\]]+\])/).map((part, i) => (part.startsWith("[") ? <mark key={i} className="rounded-md bg-women px-1.5 py-0.5 font-semibold text-royal-ink">{part.slice(1, -1)}</mark> : part));

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = getContent(useLocale()).legal[slug];
  return (
    <>
      <PageHero crumbs={[{ label: doc.title, href: `/${slug}` }]} title={doc.title} lead={doc.intro} />
      <div className="wrap section">
        {doc.sections.map((s) => (
          <section key={s.heading} className="grid gap-x-16 gap-y-3 border-b border-line py-9 first:pt-0 last:border-0 lg:grid-cols-[1fr_2fr]">
            <h2 className="h3">{s.heading}</h2>
            <div className="max-w-[68ch] space-y-3.5">
              {s.paragraphs.map((p) => <p key={p}>{marked(p)}</p>)}
              {s.list && <ul className="space-y-2">{s.list.map((l) => <li key={l} className="relative ps-5 before:absolute before:start-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-brand">{marked(l)}</li>)}</ul>}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

export const legalMetadata = (slug: LegalSlug) =>
  async ({ params }: LocaleParams): Promise<Metadata> => {
    const locale = await readLocale(params);
    const doc = getContent(locale).legal[slug];
    return pageMetadata({ locale, path: `/${slug}`, title: doc.title, description: doc.metaDescription });
  };
