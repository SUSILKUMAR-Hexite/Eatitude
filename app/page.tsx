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
  ContactUsSection,
} from "@/sections";

import { Footer, Header } from "./components";

export const googleFormLink = "https://docs.google.com/forms/d/e/1FAIpQLSf1zbLrA0TDDG-_mf11kFEQZ3fteDRZbMzQb1u-zXtd_ccv7w/viewform?usp=header";

export default function Home() {
  return (
    <div className="overflow-x-hidden min-w-[300px]">
      <main className="flex flex-col justify-center items-center">
        <Header/>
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
        {/* <TestimonialsSection/> */}
        {/* <BlogsSection/> */}
        <ContactUsSection/>
        <Footer/>
      </main>
    </div>
  );
}
