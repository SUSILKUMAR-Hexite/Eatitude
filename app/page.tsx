import {
  HeroSection,
  OurStorySection,
  AchievementsSection,
  OurServicesSection,
  ResultSection,
  WhoWeServeSection,
  WhatWeDoSection,
  OurProcessSection,
  CareersSection,
  TrustedBySection,
} from "@/sections";
import { Section } from "./components";

export default function Home() {
  return (
    <div className="overflow-x-hidden min-w-[300px]">
      <main className="flex flex-col justify-center items-center">
        <HeroSection />
        <OurStorySection />
        <AchievementsSection />
        <OurServicesSection />
        <ResultSection />
        <WhoWeServeSection />
        <WhatWeDoSection />
        <OurProcessSection />
        <CareersSection />
        <TrustedBySection />
      </main>
    </div>
  );
}
