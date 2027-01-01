import { getTranslations } from "next-intl/server";
import { FinalCta } from "@/components/sections/FinalCta";
import { WeekSchedule } from "@/components/sections/WeekSchedule";
import { PageHero } from "@/components/ui/PageHero";
import { TeamCard } from "@/components/ui/TeamCard";
import { team } from "@/data/team";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("team", "/team");

export default async function TeamPage({ params }: LocaleParams) {
  await pageLocale(params);
  const t = await getTranslations("teamPage");
  const tn = await getTranslations("nav");
  return (
    <>
      <PageHero crumbs={[{ label: tn("team"), href: "/team" }]} title={t("title")} lead={t("lead")} />
      <section className="section"><div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2">{team.map((p) => <TeamCard key={p.id} member={p} detailed headingLevel={2} />)}</div>
        <p className="mt-8 max-w-[62ch] text-muted">{t("scheduleNote")}</p>
      </div></section>
      <section className="section bg-surface"><div className="wrap"><WeekSchedule /></div></section>
      <FinalCta />
    </>
  );
}
