"use client";
import { m } from "framer-motion";
import type { ReactNode } from "react";
import { ribbonEase } from "@/animations/presets";

/** Uncovers an image along the brand diagonal the first time it scrolls into view. */
export function RevealImage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      // The clipped element has no visible area, so trigger on its box edge.
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 1.05, ease: ribbonEase }}
      data-reveal
    >
      {children}
    </m.div>
  );
}

/** Quiet entrance for a whole group. Used sparingly. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.7, ease: ribbonEase, delay }} data-reveal>
      {children}
    </m.div>
  );
}
