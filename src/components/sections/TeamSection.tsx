import { useTranslations } from "next-intl";
import { TextLink } from "@/components/ui/ButtonLink";
import { TeamCard } from "@/components/ui/TeamCard";
import { team } from "@/data/team";

export function TeamSection({ link = true }: { link?: boolean }) {
  const t = useTranslations("team");
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div><h2 className="h2">{t("title")}</h2><p className="lead mt-3">{t("text")}</p></div>
          {link && <TextLink href="/team">{t("link")}</TextLink>}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">{team.map((p) => <TeamCard key={p.id} member={p} />)}</div>
      </div>
    </section>
  );
}
