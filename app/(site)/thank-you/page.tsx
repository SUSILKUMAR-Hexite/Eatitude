import { Suspense } from "react";
import { HeroArt } from "@/components/motion/HeroArt";
import { DEFAULT_CONTENT, ThankYouContent, ThankYouMessage } from "./ThankYouContent";

export default function ThankYou() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <section className="relative w-full">
        <div className="container-x grid min-h-[70svh] items-center gap-12 py-16 lg:grid-cols-12">
          <div className="page-hero flex flex-col items-start gap-6 lg:col-span-7">
            <Suspense fallback={<ThankYouMessage content={DEFAULT_CONTENT} />}>
              <ThankYouContent />
            </Suspense>
          </div>
          <div aria-hidden className="hero-in [--d:0.3s] hidden lg:col-span-5 lg:block">
            <HeroArt compact />
          </div>
        </div>
      </section>
    </main>
  );
}
