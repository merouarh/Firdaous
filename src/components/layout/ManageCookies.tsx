"use client";
import { useTranslations } from "next-intl";
import { consentStore } from "@/lib/consent";

export function ManageCookies({ className }: { className?: string }) {
  const t = useTranslations("consent");
  return <button type="button" onClick={consentStore.reopen} className={className}>{t("manage")}</button>;
}
