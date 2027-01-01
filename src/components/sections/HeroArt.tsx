import Image from "next/image";
import { useTranslations } from "next-intl";
import hero from "@/assets/images/hero.jpg";

/**
 * The photo's inner edge follows the logo's wing, with its two ribbons laid
 * along it. Paths share one 0-100 box, so edge and ribbons always line up.
 * Wide screens: the edge runs down the side. Small screens: across the top.
 */
const wide = {
  clip: "M.2 0C.02 .2 .07 .38 .2 .55C.3 .69 .27 .86 .17 1L1 1L1 0Z",
  cyan: "M22 -2C0 18 1 38 17 57C25 67 27 74 26 82C30 70 29 60 22 50C10 34 11 16 22 -2Z",
  purple: "M7 30C7 44 14 54 20 62C27 72 23 88 11 102L21 102C33 84 32 68 23 56C15 46 9 40 7 30Z",
};
const small = {
  clip: "M0 .205C.19 .035 .42 .055 .58 .12C.74 .19 .9 .15 1 .03L1 1L0 1Z",
  cyan: "M-2 21C18 -1 42 1 60 10C69 14.5 76 15.5 84 14C74 21 64 19 54 14.5C36 6.5 18 7 -2 21Z",
  purple: "M34 2.5C48 1.5 58 7 66 11C78 16.5 92 11 102 -3L102 6C92 20 76 21 64 15C54 10 46 5 34 2.5Z",
};

/** One SVG per ribbon, so the slow sway runs on the compositor and never repaints the page. */
function Ribbons({ paths, className, sway }: { paths: typeof wide; className: string; sway?: boolean }) {
  const ribbon = (d: string, fill: string, delay: string, shift: string) => (
    <div className={`absolute inset-0 ${sway ? "ribbon-sway" : ""}`} style={{ "--sway": shift } as React.CSSProperties}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="ribbon-in size-full overflow-visible" style={{ "--d": delay } as React.CSSProperties}>
        <path fill={fill} d={d} />
      </svg>
    </div>
  );
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {ribbon(paths.cyan, "var(--brand)", "0.15s", "1%")}
      {ribbon(paths.purple, "var(--royal)", "0.4s", "-0.8%")}
    </div>
  );
}

export function HeroArt() {
  const t = useTranslations("hero");
  return (
    <div className="hero-art absolute inset-0">
      <svg width="0" height="0" aria-hidden className="absolute">
        <clipPath id="hero-wide" clipPathUnits="objectBoundingBox"><path d={wide.clip} /></clipPath>
        <clipPath id="hero-wide-rtl" clipPathUnits="objectBoundingBox"><path transform="matrix(-1 0 0 1 1 0)" d={wide.clip} /></clipPath>
        <clipPath id="hero-small" clipPathUnits="objectBoundingBox"><path d={small.clip} /></clipPath>
      </svg>
      <div className="absolute inset-0 [clip-path:url(#hero-small)] lg:[clip-path:url(#hero-wide)] lg:rtl:[clip-path:url(#hero-wide-rtl)]">
        <Image src={hero} alt={t("imageAlt")} fill preload fetchPriority="high" placeholder="blur" sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover object-[44%_6%] lg:origin-bottom lg:scale-[1.14] lg:object-[46%_50%] lg:rtl:object-[52%_50%]" />
      </div>
      <Ribbons paths={small} className="lg:hidden" />
      <Ribbons paths={wide} sway className="flip-rtl max-lg:hidden" />
    </div>
  );
}
