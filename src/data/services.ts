import type { StaticImageData } from "next/image";
import kine from "@/assets/images/kinesitherapie.jpg";
import osteo from "@/assets/images/osteopathie.jpg";
import sport from "@/assets/images/sport.jpg";
import curatif from "@/assets/images/massage-curatif.jpg";
import relaxant from "@/assets/images/massage-relaxant.jpg";
import neuro from "@/assets/images/neuro.jpg";

export const serviceSlugs = [
  "kinesitherapie",
  "osteopathie",
  "reeducation-sportive",
  "massage-curatif",
  "massage-relaxant",
  "reeducation-rhumatismale-neurologique",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** `position` keeps the hands and faces in frame when the photo is cropped. */
export const serviceVisuals: Record<ServiceSlug, { image: StaticImageData; position: string }> = {
  kinesitherapie: { image: kine, position: "50% 30%" },
  osteopathie: { image: osteo, position: "50% 25%" },
  "reeducation-sportive": { image: sport, position: "50% 40%" },
  "massage-curatif": { image: curatif, position: "50% 45%" },
  "massage-relaxant": { image: relaxant, position: "50% 50%" },
  "reeducation-rhumatismale-neurologique": { image: neuro, position: "50% 30%" },
};
