import type { StaticImageData } from "next/image";

/**
 * Real clinic photos go here (`photo`). Slots without one display a labelled
 * placeholder, so stock images are never passed off as the clinic.
 */
export const gallery: { id: "reception" | "treatment" | "equipment" | "care"; photo?: StaticImageData }[] = [
  { id: "reception" },
  { id: "treatment" },
  { id: "equipment" },
  { id: "care" },
];
