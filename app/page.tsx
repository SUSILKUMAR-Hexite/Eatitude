import { HeroSection } from "./sections";
import AchievementsSection from "./sections/AchievementsSection";
import OurStorySection from "./sections/OurStorySection";

export default function Home() {
  return (
    <div className="">
      <main className="flex flex-col justify-center items-center overflow-x-hidden px-6 py-4 min-w-[300px]">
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
      </main>
    </div>
  );
}
