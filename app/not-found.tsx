import { CTA } from "@components";
import './globals.css';

export default function NotFound() {
  const CTAProps = {
    attributes: {
      content: '<a href="/"><span>Go to Home Page</span></a>',
    },
    className:
      "text-xs lg:text-sm inline-block w-fit text-center whitespace-nowrap self-center",
  };

  return (
    <main className="min-h-svh flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1">
      <div className="flex flex-col gap-4 md:gap-5 lg:gap-6 min-h-[50vh] items-center justify-center">
        <h1 data-text="404 Page Not Found" className="font-bold text-2xl md:text-3xl lg:text-4xl policy-heading bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative">404 Page Not Found</h1>
        <CTA {...CTAProps} />
      </div>
    </main>
  );
}
