"use client";
import Script from "next/script";
import { useConsent } from "@/hooks/useConsent";

const id = process.env.NEXT_PUBLIC_GA_ID;

/** Renders nothing until an ID is configured AND the visitor has agreed. */
export function Analytics() {
  const { consent } = useConsent();
  if (!id || !consent?.analytics) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",${JSON.stringify(id)},{anonymize_ip:true});`}</Script>
    </>
  );
}
