import type { ArticleSlug } from "@/data/articles";
import type { ServiceSlug } from "@/data/services";

export type QA = { q: string; a: string };

export type ServiceContent = {
  name: string;
  /** Compact name for tight spaces such as the hero panel. */
  compactName?: string;
  short: string;
  lead: string;
  description: string[];
  needs: string[];
  objectives: string[];
  session: string[];
  faq: QA[];
  metaTitle: string;
  metaDescription: string;
};

export type ArticleContent = {
  title: string;
  topic: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  metaDescription: string;
};

export const bodyAreas = ["neck", "shoulder", "back", "elbow", "wrist", "hip", "knee", "ankle", "foot"] as const;
export type BodyArea = (typeof bodyAreas)[number];
export type BodyContent = { name: string; complaints: string[]; note: string; services: ServiceSlug[] };

export const faqCategories = ["appointments", "sessions", "practical"] as const;
export type FaqCategory = (typeof faqCategories)[number];
export type FaqItem = QA & { category: FaqCategory; featured?: boolean };

export const legalSlugs = ["privacy-policy", "legal-notice", "cookie-policy", "terms-and-conditions"] as const;
export type LegalSlug = (typeof legalSlugs)[number];
/** Text inside [square brackets] is highlighted as information to confirm. */
export type LegalContent = {
  title: string;
  metaDescription: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
};

export type SiteContent = {
  services: Record<ServiceSlug, ServiceContent>;
  articles: Record<ArticleSlug, ArticleContent>;
  body: Record<BodyArea, BodyContent>;
  faq: FaqItem[];
  legal: Record<LegalSlug, LegalContent>;
};
