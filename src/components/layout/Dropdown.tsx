"use client";
import { AnimatePresence, m } from "framer-motion";
import { type FocusEvent, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { ribbonEase } from "@/animations/presets";

type Props = {
  label: ReactNode;
  ariaLabel?: string;
  buttonClassName: string;
  panelClassName: string;
  hover?: boolean;
  children: (close: () => void) => ReactNode;
};

/** Disclosure menu: click or Enter opens it, Escape closes and returns focus, arrows move between items. */
export function Dropdown({ label, ariaLabel, buttonClassName, panelClassName, hover, children }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      button.current?.focus();
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      const items = [...(root.current?.querySelectorAll<HTMLElement>("[data-panel] a") ?? [])];
      const i = items.indexOf(document.activeElement as HTMLElement);
      items[(i + (e.key === "ArrowDown" ? 1 : i < 0 ? 0 : -1) + items.length) % items.length]?.focus();
    }
  };
  const onBlur = (e: FocusEvent) => e.relatedTarget && !root.current?.contains(e.relatedTarget as Node) && setOpen(false);
  const delayed = (value: boolean, ms: number) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(value), ms);
  };
  const hoverProps = hover
    ? {
        onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && delayed(true, 80),
        onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && delayed(false, 180),
      }
    : {};

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown} onBlur={onBlur} {...hoverProps}>
      <button ref={button} type="button" aria-label={ariaLabel} aria-expanded={open} aria-controls={id} onClick={() => { clearTimeout(hoverTimer.current); setOpen((o) => !o); }} className={buttonClassName}>
        {label}
      </button>
      <div id={id}>
        <AnimatePresence>
          {open && (
            <m.div data-panel initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22, ease: ribbonEase }} className={`absolute top-full z-50 mt-2 rounded-3xl border border-line bg-raised p-2 shadow-float ${panelClassName}`}>
              {children(() => setOpen(false))}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
