import { HeroSection } from "./sections";
import OurStorySection from "./sections/OurStorySection";

export default function Home() {
  return (
    <div className="">
      <main className="flex flex-col justify-center items-center overflow-x-hidden">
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
      </main>
    </div>
  );
}
