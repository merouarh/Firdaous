import { Activity, Bone, Brain, Dumbbell, HandHeart, Leaf, type LucideIcon } from "lucide-react";
import type { ServiceSlug } from "./services";

export const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  kinesitherapie: Activity,
  osteopathie: Bone,
  "reeducation-sportive": Dumbbell,
  "massage-curatif": HandHeart,
  "massage-relaxant": Leaf,
  "reeducation-rhumatismale-neurologique": Brain,
};
