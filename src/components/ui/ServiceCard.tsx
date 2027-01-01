import Image from "next/image";
import { useLocale } from "next-intl";
import { getContent } from "@/content";
import { serviceIcons } from "@/data/service-icons";
import { type ServiceSlug, serviceVisuals } from "@/data/services";
import { Link } from "@/i18n/navigation";

/** `aspect` varies by place in the grid, so the photos are not six equal tiles. */
export function ServiceCard({ slug, aspect = "aspect-[4/3]", sizes = "(min-width: 1024px) 33vw, 92vw" }: { slug: ServiceSlug; aspect?: string; sizes?: string }) {
  const { name, short } = getContent(useLocale()).services[slug];
  const { image, position } = serviceVisuals[slug];
  const Icon = serviceIcons[slug];
  return (
    <Link href={`/services/${slug}`} className="group block rounded-[2rem]">
      <div className={`relative overflow-hidden rounded-[2rem] bg-line transition-[border-radius] duration-700 ease-ribbon group-hover:rounded-se-[7rem] ${aspect}`}>
        <Image src={image} alt="" fill placeholder="blur" sizes={sizes} style={{ objectPosition: position }} className="object-cover transition-transform duration-[1.2s] ease-ribbon group-hover:scale-[1.045]" />
      </div>
      <div className="flex gap-4 pt-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-men text-link transition-colors duration-300 group-hover:bg-action group-hover:text-white"><Icon className="size-5.5" strokeWidth={1.75} aria-hidden /></span>
        <div>
          <h3 className="h3 transition-colors group-hover:text-link">{name}</h3>
          <p className="mt-1.5 max-w-[52ch] text-muted">{short}</p>
        </div>
      </div>
    </Link>
  );
}
