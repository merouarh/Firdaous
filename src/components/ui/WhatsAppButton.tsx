import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { whatsappUrl } from "@/data/clinic";

const sizes = {
  sm: "min-h-11 px-4 text-sm gap-2",
  md: "min-h-13 px-4 text-[0.97rem] gap-2.5 sm:px-6 sm:text-base sm:gap-3",
  lg: "min-h-14 px-5 sm:px-7 text-base sm:text-lg gap-3",
};
const tones = {
  action: "bg-action text-white hover:bg-action-hover",
  light: "bg-white text-[#30248a] hover:bg-[#e6f4fb]",
};

/** The only appointment CTA of the site: opens WhatsApp with a message in the current language. */
export function WhatsAppButton({ size = "md", tone = "action", className = "" }: { size?: keyof typeof sizes; tone?: keyof typeof tones; className?: string }) {
  const t = useTranslations("cta");
  return (
    <a
      href={whatsappUrl(t("message"))}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      className={`group inline-flex items-center justify-center rounded-full py-2 text-center leading-snug font-semibold transition-[background-color,transform] duration-200 active:scale-[0.98] ${sizes[size]} ${tones[tone]} ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0 transition-transform duration-300 group-hover:-rotate-8 group-hover:scale-110" />
      <span>{t("whatsapp")}</span>
      <span className="sr-only">{t("newTab")}</span>
    </a>
  );
}
