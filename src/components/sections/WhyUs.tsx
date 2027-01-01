import { CalendarDays, HeartHandshake, Layers, MapPin, Stethoscope, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { LogoFigure } from "@/components/brand/LogoFigure";

const reasons = [["r1", UserRound], ["r2", Stethoscope], ["r3", Layers], ["r4", CalendarDays], ["r5", HeartHandshake], ["r6", MapPin]] as const;

export function WhyUs() {
  const t = useTranslations("why");
  return (
    <section className="section">
      <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <div className="lg:sticky lg:top-32">
            <h2 className="h2 max-w-[15ch]">{t("title")}</h2>
            <LogoFigure className="mt-10 hidden h-72 lg:block" />
          </div>
        </div>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {reasons.map(([k, Icon]) => (
            <li key={k} className="border-t border-line py-7">
              <Icon className="size-7 text-link" strokeWidth={1.6} aria-hidden />
              <h3 className="h3 mt-4">{t(`${k}.title`)}</h3>
              <p className="mt-1.5 max-w-[40ch] text-muted">{t(`${k}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
