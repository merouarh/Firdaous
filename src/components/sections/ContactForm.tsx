"use client";
import { useTranslations } from "next-intl";
import { type FormEvent, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { whatsappUrl } from "@/data/clinic";

const subjects = ["services", "hours", "documents", "other"] as const;

/** Nothing is sent or stored here: the form writes a WhatsApp message the visitor sends. */
export function ContactForm() {
  const t = useTranslations("contactForm");
  const [errors, setErrors] = useState<{ name?: boolean; message?: boolean }>({});
  const [opened, setOpened] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    const next = { name: !name, message: message.length < 10 };
    setErrors(next);
    setOpened(false);
    const invalid = next.name ? "name" : next.message ? "message" : null;
    if (invalid) return form.current?.querySelector<HTMLElement>(`[name=${invalid}]`)?.focus();
    const subject = t(`subjects.${data.get("subject") as (typeof subjects)[number]}`);
    window.open(whatsappUrl(t("template", { name, subject, message })), "_blank", "noopener,noreferrer");
    setOpened(true);
  };

  const field = "mt-1.5 w-full rounded-2xl border bg-bg px-4 text-ink";
  const border = (bad?: boolean) => (bad ? "border-[#c02b3a] dark:border-[#ff8d99]" : "border-[#8495a0]");
  const error = "mt-1.5 text-sm font-medium text-[#b3202f] dark:text-[#ff9aa5]";
  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="cf-name" className="font-semibold">{t("name")}</label>
        <input id="cf-name" name="name" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-e" : undefined} className={`${field} h-13 ${border(errors.name)}`} />
        {errors.name && <p id="cf-name-e" className={error}>{t("errorName")}</p>}
      </div>
      <div>
        <label htmlFor="cf-subject" className="font-semibold">{t("subject")}</label>
        <select id="cf-subject" name="subject" className={`${field} h-13 ${border()}`}>{subjects.map((s) => <option key={s} value={s}>{t(`subjects.${s}`)}</option>)}</select>
      </div>
      <div>
        <label htmlFor="cf-message" className="font-semibold">{t("message")}</label>
        <textarea id="cf-message" name="message" rows={5} required maxLength={800} aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-e cf-privacy" : "cf-privacy"} className={`${field} py-3 ${border(errors.message)}`} />
        {errors.message && <p id="cf-message-e" className={error}>{t("errorMessage")}</p>}
        <p id="cf-privacy" className="mt-2 text-sm text-muted">{t("privacy")}</p>
      </div>
      <button type="submit" className="inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full border-2 border-action px-6 font-semibold text-link transition-colors hover:bg-action hover:text-white sm:w-auto"><WhatsAppIcon className="size-5" />{t("submit")}</button>
      <p role="status" className="font-medium text-link">{opened && t("opened")}</p>
    </form>
  );
}
