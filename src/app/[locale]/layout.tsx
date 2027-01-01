import type { Metadata, Viewport } from "next";
import { Cairo, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/Analytics";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBar } from "@/components/layout/MobileBar";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { ClinicJsonLd } from "@/components/seo/ClinicJsonLd";
import { getContent } from "@/content";
import { serviceSlugs } from "@/data/services";
import { dirOf, routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";
import { themeScript } from "@/lib/theme-script";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
// Preloading is left off: only Arabic pages need the full family up front.
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap", preload: false });

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Cabinet El-Firdaous",
  formatDetection: { telephone: false },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121718" },
  ],
};

/** Only what client components read is sent to the browser. */
const clientNamespaces = ["common", "cta", "nav", "settings", "schedule", "bodyMap", "approach", "gallery", "faqSection", "contactForm", "contactPage", "consent", "notFound"] as const;

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [messages, t] = await Promise.all([getMessages(), getTranslations("common")]);
  const clientMessages = Object.fromEntries(clientNamespaces.map((k) => [k, messages[k]]));
  const content = getContent(locale);
  const services = serviceSlugs.map((slug) => ({ slug, name: content.services[slug].name, short: content.services[slug].short }));
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${manrope.variable} ${cairo.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style></noscript>
      </head>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <MotionProvider>
            <a href="#main" className="sr-only z-50 rounded-full bg-action px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4">{t("skip")}</a>
            <Header services={services} />
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
            <MobileBar />
            <CookieConsent />
          </MotionProvider>
        </NextIntlClientProvider>
        <ClinicJsonLd />
        <Analytics />
      </body>
    </html>
  );
}
