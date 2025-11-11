import { HeroSection } from "./sections";

export default function Home() {
  return (
    <div className="">
      <main className="flex justify-center">
        {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        /> */}
        <HeroSection />
      </main>
    </div>
  );
}
