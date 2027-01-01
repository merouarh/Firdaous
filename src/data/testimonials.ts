import type { Locale } from "@/i18n/routing";

/**
 * Only add reviews that are genuine and published with the patient's consent.
 * While the list is empty, the section invites patients to share their own.
 */
export type Testimonial = { name: string; text: Partial<Record<Locale, string>> & { fr: string }; source?: string };
export const testimonials: Testimonial[] = [];
