import Image from "next/image";
import { useTranslations } from "next-intl";
import { LogoFigure } from "@/components/brand/LogoFigure";
import type { team } from "@/data/team";

/** Shows a labelled placeholder until a real portrait is supplied in data/team.ts. */
export function TeamCard({ member, detailed, headingLevel = 3 }: { member: (typeof team)[number]; detailed?: boolean; headingLevel?: 2 | 3 }) {
  const t = useTranslations("team");
  const name = t(`${member.id}.name`);
  const Heading = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="grid items-stretch overflow-hidden rounded-[2rem] border border-line bg-raised sm:grid-cols-[0.85fr_1fr]">
      <div className={`relative min-h-64 overflow-hidden ${member.id === "moussa" ? "bg-men" : "bg-women"} sm:min-h-80`}>
        {member.photo ? (
          <Image src={member.photo} alt={name} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 92vw" className="object-cover" />
        ) : (
          <>
            <LogoFigure className="absolute inset-x-0 top-[9%] mx-auto h-[66%]" />
            <span className="absolute start-4 bottom-4 rounded-full bg-raised px-3.5 py-1.5 text-sm font-medium">{t("photoSoon")}</span>
          </>
        )}
      </div>
      <div className="flex flex-col justify-center p-7 lg:p-8">
        <Heading className="h3 text-[1.5rem]">{name}</Heading>
        <p className="mt-1.5 font-semibold text-link">{t(`${member.id}.role`)}</p>
        {detailed && <p className="mt-4 text-muted">{t(`${member.id}.bio`)}</p>}
      </div>
    </article>
  );
}
