import { CTA } from "@components";
import { HeroArt } from "@components/motion/HeroArt";
import "./(site)/index.css";

export default function NotFound() {
  const CTAProps = {
    attributes: {
      content: '<a href="/"><span>Go to Home Page</span></a>',
    },
    className: "whitespace-nowrap",
  };

  return (
    <main className="flex min-h-svh min-w-[300px] flex-1 flex-col justify-center overflow-hidden bg-bg text-text">
      <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-12">
        <div className="page-hero flex flex-col items-start gap-8 lg:col-span-7">
          <h1 className="page-title font-bold">404 Page Not Found</h1>
          <CTA {...CTAProps} />
        </div>
        <div aria-hidden className="hero-in [--d:0.3s] lg:col-span-5">
          <HeroArt compact className="max-w-xs lg:max-w-md" />
        </div>
      </div>
    </main>
  );
}
