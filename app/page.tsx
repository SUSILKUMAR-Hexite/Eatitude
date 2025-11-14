import { HeroSection, OurStorySection, AchievementsSection, OurServicesSection, ResultSection, WhoWeServeSection, WhatWeDoSection, OurProcessSection, CareersSection} from "./sections";

export default function Home() {
  return (
    <div className="overflow-x-hidden min-w-[300px]">
      <main className="flex flex-col justify-center items-center mx-6 my-4">
        <HeroSection />
        <OurStorySection/>
        <AchievementsSection/>
        <OurServicesSection/>
        <ResultSection/>
        <WhoWeServeSection/>
        <WhatWeDoSection/>
        <OurProcessSection/>
        <CareersSection/>
      </main>
    </div>
  );
}
