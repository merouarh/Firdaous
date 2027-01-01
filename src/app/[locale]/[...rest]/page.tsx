import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageLocale } from "@/lib/page";
import NotFound from "../not-found";

const staticExport = process.env.STATIC_EXPORT === "1";

/** A static host needs a ready-made 404 page; scripts/build-pages.mjs turns this one into 404.html. */
export const generateStaticParams = () => (staticExport ? [{ rest: ["not-found"] }] : []);
export const metadata: Metadata = { robots: { index: false } };

/** Sends unknown addresses to the translated 404 page. */
export default async function CatchAll({ params }: { params: Promise<{ locale: string; rest: string[] }> }) {
  await pageLocale(params);
  if (!staticExport) notFound();
  return <NotFound />;
}
