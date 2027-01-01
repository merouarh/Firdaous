import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type Props = { crumbs: Crumb[]; title: string; lead?: string; image?: { src: StaticImageData; alt: string; position?: string }; children?: ReactNode };

export function PageHero({ crumbs, title, lead, image, children }: Props) {
  return (
    <section className="border-b border-line bg-surface">
      <div className={`wrap grid gap-x-16 gap-y-10 pt-6 ${image ? "pb-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pb-16" : "pb-14 lg:pb-20"}`}>
        <div className="min-w-0">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1 mt-8 max-w-[20ch] lg:mt-12">{title}</h1>
          {lead && <p className="lead mt-5">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="leaf relative aspect-[4/3] overflow-hidden bg-line">
            <Image src={image.src} alt={image.alt} fill preload placeholder="blur" sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" style={{ objectPosition: image.position }} />
          </div>
        )}
      </div>
    </section>
  );
}
