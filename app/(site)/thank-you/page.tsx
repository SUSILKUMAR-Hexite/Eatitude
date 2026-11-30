import { Suspense } from "react";
import { PageHero } from "@/components/service";
import { DEFAULT_CONTENT, ThankYouContent, ThankYouMessage } from "./ThankYouContent";

export default function ThankYou() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero className="flex min-h-[70svh] flex-col justify-center">
        <Suspense fallback={<ThankYouMessage content={DEFAULT_CONTENT} />}>
          <ThankYouContent />
        </Suspense>
      </PageHero>
    </main>
  );
}
