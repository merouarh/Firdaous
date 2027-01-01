"use client";
import { Mars, Moon, Venus } from "lucide-react";
import { useTranslations } from "next-intl";
import { clinic, week } from "@/data/clinic";
import { useToday } from "@/hooks/useToday";

const look = {
  women: { icon: Venus, box: "bg-women border-women-line", tone: "text-royal-ink" },
  men: { icon: Mars, box: "bg-men border-men-line", tone: "text-link" },
  closed: { icon: Moon, box: "bg-surface border-line border-dashed", tone: "text-muted" },
};

/** Colour, icon and words all carry the same information, never colour alone. */
export function WeekSchedule({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const t = useTranslations("schedule");
  const today = useToday();
  const Heading = `h${headingLevel}` as "h2" | "h3";
  return (
    <div>
      <div className="mb-7 grid gap-x-12 gap-y-3 lg:grid-cols-2 lg:items-end">
        <Heading className="h2 max-w-[18ch]">{t("title")}</Heading>
        <p className="lead lg:pb-1">{t("text")}</p>
      </div>
      <ul className="grid gap-2 lg:grid-cols-7 lg:gap-2.5">
        {week.map((d) => {
          const { icon: Icon, box, tone } = look[d.audience];
          const isToday = today === d.js;
          return (
            <li key={d.key} aria-current={isToday ? "date" : undefined} className={`relative grid grid-cols-[1fr_auto] items-center gap-x-4 rounded-2xl border px-4 py-3 lg:flex lg:min-h-52 lg:flex-col lg:items-start lg:px-4 lg:py-5 ${box} ${isToday ? "outline-3 outline-offset-2 outline-brand" : ""}`}>
              <p className="flex flex-wrap items-center gap-x-2.5 text-lg font-semibold lg:block">
                {t(d.key)}
                {isToday && <span className="rounded-full bg-action px-2.5 py-0.5 text-xs font-semibold text-white lg:absolute lg:-top-3.5 lg:start-4">{t("today")}</span>}
              </p>
              <p className={`flex items-center gap-1.5 text-[0.95rem] leading-snug font-semibold max-lg:row-start-2 lg:mt-2 ${tone}`}>
                <Icon className="size-4.5 shrink-0" aria-hidden />
                {t(d.audience)}
              </p>
              {d.audience !== "closed" && (
                <dl className="text-end text-sm tabular-nums max-lg:row-span-2 max-lg:row-start-1 max-lg:col-start-2 lg:mt-auto lg:text-start">
                  {clinic.hours.map((h, i) => (
                    <div key={h.open}>
                      <dt className="sr-only">{t(i ? "afternoon" : "morning")}</dt>
                      <dd className="ltr inline-block">{h.open}–{h.close}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
