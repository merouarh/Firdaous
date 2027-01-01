import Image from "next/image";
import { useTranslations } from "next-intl";
import logo from "@/assets/logo.png";

export function Logo({ size = 52, showName = true, className = "" }: { size?: number; showName?: boolean; className?: string }) {
  const t = useTranslations("common");
  return (
    <span className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Image src={logo} alt={showName ? "" : t("logoAlt")} width={size} height={size} sizes={`${size}px`} className="shrink-0 rounded-full max-sm:size-11" />
      {showName && (
        <span className="min-w-0 leading-tight">
          <span className="block text-[clamp(0.84rem,3.9vw,1.02rem)] font-bold truncate tracking-[-0.02em] rtl:tracking-normal">{t("brand")}</span>
          <span className="block truncate text-xs text-muted">{t("city")}</span>
        </span>
      )}
    </span>
  );
}
