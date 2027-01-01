import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const base = "inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-6 py-2 text-center leading-snug font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]";
const tones = {
  outline: "border border-line bg-bg text-ink hover:border-link hover:bg-surface",
  onDark: "border border-white/35 text-white hover:border-white hover:bg-white/10",
};
type Props = { tone?: keyof typeof tones; className?: string; children: ReactNode };

export function ButtonLink({ tone = "outline", className = "", ...props }: Props & { href: ComponentProps<typeof Link>["href"] }) {
  return <Link className={`${base} ${tones[tone]} ${className}`} {...props} />;
}

export function ButtonAnchor({ tone = "outline", className = "", external, ...props }: Props & { href: string; external?: boolean }) {
  return <a className={`${base} ${tones[tone]} ${className}`} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...props} />;
}

/** Inline link with a comfortable touch height. */
export function TextLink({ className = "", ...props }: { href: ComponentProps<typeof Link>["href"]; className?: string; children: ReactNode }) {
  return <Link className={`inline-flex min-h-11 items-center font-semibold text-link underline decoration-link/35 decoration-2 underline-offset-[6px] transition-colors hover:decoration-link ${className}`} {...props} />;
}
