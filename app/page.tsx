import { HeroSection } from "./sections";
import AchievementsSection from "./sections/AchievementsSection";
import OurServicesSection from "./sections/OurServicesSection";
import OurStorySection from "./sections/OurStorySection";

export default function Home() {
  return (
    <div className="overflow-x-hidden min-w-[300px]">
      <main className="flex flex-col justify-center items-center mx-6 my-4">
        {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        /> */}
        <HeroSection />
        <OurStorySection/>
        <AchievementsSection/>
        <OurServicesSection/>
      </main>
    </div>
  );
}
