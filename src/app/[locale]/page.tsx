import { Approach } from "@/components/sections/Approach";
import { BodyMap } from "@/components/sections/BodyMap";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Specialties } from "@/components/sections/Specialties";
import { TeamSection } from "@/components/sections/TeamSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { WeekSchedule } from "@/components/sections/WeekSchedule";
import { WhyUs } from "@/components/sections/WhyUs";
import { getContent } from "@/content";
import { type BodyArea, bodyAreas } from "@/content/types";
import type { BodyMapArea } from "@/components/sections/BodyMap";
import { type LocaleParams, metadataFor, pageLocale } from "@/lib/page";

export const generateMetadata = metadataFor("home", "/");

export default async function HomePage({ params }: LocaleParams) {
  const { body, services } = getContent(await pageLocale(params));
  const areas = Object.fromEntries(
    bodyAreas.map((k) => [k, { ...body[k], services: body[k].services.map((slug) => ({ slug, name: services[slug].name })) }]),
  ) as Record<BodyArea, BodyMapArea>;
  return (
    <div className="lazy-sections">
      <Hero />
      <section id="horaires" className="pt-16 pb-4 lg:pt-20"><div className="wrap"><WeekSchedule /></div></section>
      <Intro />
      <BodyMap areas={areas} />
      <Specialties />
      <Approach />
      <WhyUs />
      <TeamSection />
      <Gallery />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </div>
  );
}
