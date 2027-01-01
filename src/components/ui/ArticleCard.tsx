import Image from "next/image";
import { useLocale } from "next-intl";
import { getContent } from "@/content";
import { articleMeta, type ArticleSlug } from "@/data/articles";
import { Link } from "@/i18n/navigation";

export function ArticleCard({ slug, wide }: { slug: ArticleSlug; wide?: boolean }) {
  const a = getContent(useLocale()).articles[slug];
  const { image, position } = articleMeta[slug];
  return (
    <Link href={`/conseils/${slug}`} className={`group grid gap-x-12 gap-y-5 rounded-[2rem] ${wide ? "lg:grid-cols-[1.4fr_1fr] lg:items-center" : ""}`}>
      <div className={`relative overflow-hidden rounded-[2rem] bg-line transition-[border-radius] duration-700 ease-ribbon group-hover:rounded-se-[7rem] ${wide ? "aspect-[4/3] lg:aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Image src={image} alt="" fill placeholder="blur" sizes={wide ? "(min-width: 1024px) 55vw, 92vw" : "(min-width: 1024px) 32vw, 92vw"} style={{ objectPosition: position }} className="object-cover transition-transform duration-[1.2s] ease-ribbon group-hover:scale-[1.045]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-link">{a.topic}</p>
        <h2 className={`mt-1.5 transition-colors group-hover:text-link ${wide ? "h2" : "h3"}`}>{a.title}</h2>
        <p className="mt-2.5 max-w-[52ch] text-muted">{a.excerpt}</p>
      </div>
    </Link>
  );
}
