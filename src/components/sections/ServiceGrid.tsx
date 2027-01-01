import { ServiceCard } from "@/components/ui/ServiceCard";
import { type ServiceSlug, serviceSlugs } from "@/data/services";

const layout: Record<ServiceSlug, { span: string; aspect: string; sizes: string }> = {
  kinesitherapie: { span: "lg:col-span-7", aspect: "aspect-[4/3] lg:aspect-auto lg:h-[27rem]", sizes: "(min-width: 1024px) 56vw, 92vw" },
  osteopathie: { span: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-auto lg:h-[27rem]", sizes: "(min-width: 1024px) 40vw, 92vw" },
  "reeducation-sportive": { span: "lg:col-span-4", aspect: "aspect-[4/3]", sizes: "(min-width: 1024px) 32vw, 92vw" },
  "massage-curatif": { span: "lg:col-span-4", aspect: "aspect-[4/3]", sizes: "(min-width: 1024px) 32vw, 92vw" },
  "massage-relaxant": { span: "sm:max-lg:col-span-1 lg:col-span-4", aspect: "aspect-[4/3]", sizes: "(min-width: 1024px) 32vw, 92vw" },
  "reeducation-rhumatismale-neurologique": { span: "lg:col-span-12", aspect: "aspect-[4/3] lg:aspect-[3/1]", sizes: "(min-width: 1024px) 92vw, 92vw" },
};

export function ServiceGrid() {
  return (
    <ul className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
      {serviceSlugs.map((s) => <li key={s} className={layout[s].span}><ServiceCard slug={s} aspect={layout[s].aspect} sizes={layout[s].sizes} /></li>)}
    </ul>
  );
}
