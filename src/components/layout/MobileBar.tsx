"use client";
import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/data/clinic";
import { useConsent } from "@/hooks/useConsent";

/** Keeps the two ways to reach the clinic within thumb range on phones. */
export function MobileBar() {
  const t = useTranslations("cta");
  const { open } = useConsent();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 560);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const shown = past && !open;
  return (
    <div inert={!shown} className={`fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-bg/92 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg transition-transform duration-400 ease-ribbon md:hidden ${shown ? "" : "translate-y-full"}`}>
      <a href={`tel:${clinic.phones[0].tel}`} aria-label={`${t("call")} ${clinic.phones[0].display}`} className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-link"><Phone className="size-5" aria-hidden /></a>
      <WhatsAppButton size="sm" className="min-h-12 flex-1" />
    </div>
  );
}
