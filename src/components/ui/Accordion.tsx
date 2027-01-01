"use client";
import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { ribbonEase } from "@/animations/presets";
import type { QA } from "@/content/types";

export function Accordion({ items, headingLevel = 3 }: { items: QA[]; headingLevel?: 2 | 3 }) {
  const [open, setOpen] = useState<string | null>(null);
  const id = useId();
  const Heading = `h${headingLevel}` as "h2" | "h3";
  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === item.q;
        return (
          <div key={item.q} className="border-b border-line">
            <Heading className="text-[1.05rem] leading-snug font-semibold sm:text-lg">
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : item.q)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-start transition-colors hover:text-link"
              >
                {item.q}
                <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 ${isOpen ? "rotate-45 bg-action text-white" : "bg-surface text-link"}`}>
                  <Plus className="size-4.5" aria-hidden />
                </span>
              </button>
            </Heading>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`}>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.38, ease: ribbonEase }} className="overflow-hidden">
                    <p className="max-w-[68ch] pe-12 pb-6 text-muted">{item.a}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
