"use client";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { useRef } from "react";

const steps = ["s1", "s2", "s3", "s4"] as const;
/** Each step sits on a crest or a dip of the ribbon line. */
const offsets = ["lg:pt-22", "lg:pt-6", "lg:pt-22", "lg:pt-6"];

export function Approach() {
  const t = useTranslations("approach");
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 82%", "end 62%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const draw = useTransform(smooth, (v) => (reduced ? 1 : v));
  return (
    <section className="section bg-surface">
      <div className="wrap">
        <h2 className="h2">{t("title")}</h2>
        <p className="lead mt-3">{t("text")}</p>
        <div ref={ref} className="relative mt-12 lg:mt-10">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden className="flip-rtl absolute inset-x-0 top-0 hidden h-32 w-full overflow-visible lg:block">
            <path d="M0 104C8 109 16 112 26 112C130 112 180 52 283 52C386 52 436 112 539 112C642 112 692 52 796 52C880 52 940 76 1000 96" fill="none" stroke="var(--line)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
            <m.path style={{ pathLength: draw }} d="M0 104C8 109 16 112 26 112C130 112 180 52 283 52C386 52 436 112 539 112C642 112 692 52 796 52C880 52 940 76 1000 96" fill="none" stroke="var(--brand)" strokeWidth="5" />
          </svg>
          <span aria-hidden className="absolute start-[1.4rem] top-4 bottom-10 w-1 rounded-full bg-line lg:hidden" />
          <m.span aria-hidden style={{ scaleY: draw }} className="absolute start-[1.4rem] top-4 bottom-10 w-1 origin-top rounded-full bg-brand lg:hidden" />
          <ol className="relative grid gap-9 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s} className={`flex gap-5 lg:block ${offsets[i]}`}>
                <span className={`grid size-12 shrink-0 place-items-center rounded-full text-lg font-bold text-white tabular-nums ring-8 ring-surface lg:size-16 lg:text-xl ${i % 2 ? "bg-royal" : "bg-action"}`}>{`0${i + 1}`}</span>
                <div className="lg:mt-6">
                  <h3 className="h3">{t(`${s}.title`)}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-muted">{t(`${s}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
