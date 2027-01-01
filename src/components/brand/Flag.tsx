import type { Locale } from "@/i18n/routing";

/** Drawn as SVG because Windows does not render flag emoji. */
export function Flag({ locale, className = "h-4 w-6" }: { locale: Locale; className?: string }) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className={`shrink-0 rounded-[3px] ring-1 ring-black/10 ${className}`}>
      {locale === "fr" && (
        <>
          <path fill="#fff" d="M0 0h60v40H0z" />
          <path fill="#000091" d="M0 0h20v40H0z" />
          <path fill="#e1000f" d="M40 0h20v40H40z" />
        </>
      )}
      {locale === "ar" && (
        <>
          <path fill="#fff" d="M0 0h60v40H0z" />
          <path fill="#006233" d="M0 0h30v40H0z" />
          <path fill="#d21034" d="M36.6 12.5a10 10 0 1 0 0 15 8 8 0 1 1 0-15Z" />
          <path fill="#d21034" d="m40 20-10.1 3.3 6.3-8.6v10.6l-6.3-8.6z" />
        </>
      )}
      {locale === "en" && (
        <>
          <path fill="#012169" d="M0 0h60v40H0z" />
          <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
          <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
          <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
          <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
        </>
      )}
    </svg>
  );
}
