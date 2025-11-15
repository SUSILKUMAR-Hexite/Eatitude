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
  TestimonialsSection,
  BlogsSection,
} from "@/sections";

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
        <TestimonialsSection/>
        <BlogsSection/>
      </main>
    </div>
  );
}
