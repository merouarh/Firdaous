import type { StaticImageData } from "next/image";
import posture from "@/assets/images/art-posture.jpg";
import dos from "@/assets/images/art-dos.jpg";
import mobilite from "@/assets/images/art-mobilite.jpg";
import recuperation from "@/assets/images/art-recuperation.jpg";
import etirements from "@/assets/images/art-etirements.jpg";
import quotidien from "@/assets/images/art-quotidien.jpg";
import reeducation from "@/assets/images/art-reeducation.jpg";
import type { ServiceSlug } from "./services";

export const articleSlugs = [
  "posture-au-quotidien",
  "sante-du-dos",
  "mobilite-articulaire",
  "recuperation-sportive",
  "bien-s-etirer",
  "bouger-chaque-jour",
  "comprendre-la-reeducation",
] as const;
export type ArticleSlug = (typeof articleSlugs)[number];

export const articleMeta: Record<ArticleSlug, { image: StaticImageData; position: string; service: ServiceSlug }> = {
  "posture-au-quotidien": { image: posture, position: "40% 40%", service: "kinesitherapie" },
  "sante-du-dos": { image: dos, position: "50% 40%", service: "kinesitherapie" },
  "mobilite-articulaire": { image: mobilite, position: "50% 35%", service: "osteopathie" },
  "recuperation-sportive": { image: recuperation, position: "50% 45%", service: "reeducation-sportive" },
  "bien-s-etirer": { image: etirements, position: "50% 50%", service: "reeducation-sportive" },
  "bouger-chaque-jour": { image: quotidien, position: "50% 50%", service: "reeducation-rhumatismale-neurologique" },
  "comprendre-la-reeducation": { image: reeducation, position: "50% 30%", service: "kinesitherapie" },
};
