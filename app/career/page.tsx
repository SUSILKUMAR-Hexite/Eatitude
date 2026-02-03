import { MixedWords, Section, CTA, OutroSection } from "@/components";
import { CareerCards } from "@/sections";
import { JSX } from "react";
import { CareersForm } from "./components/CareersForm";

const headingClass =
  "font-bold text-lg md:text-xl lg:text-2xl policy-heading bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg policy-primary-text";

export default async function Career() {
  const titleProps = {
    attributes: {
      content: `Join <em>Our Team</em>`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Apply for Jobs</span></a>',
    },
    className:
      "text-xs lg:text-sm inline-block w-fit text-center whitespace-nowrap self-center",
  };

  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <div className="flex flex-col gap-4 md:gap-6 lg:gap-8 mx-auto w-full px-6 pt-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...titleProps} />
        </div>
        <div className="flex flex-col gap-3 md:gap-5 max-w-5xl mx-auto w-full">
          <h2>
            <strong data-text="Our Job Openings" className={`${headingClass}`}>
              Our Job Openings
            </strong>
          </h2>
          <p className={`${primaryTextClass}`}>
            Explore exciting career opportunities with us! Browse our latest job
            openings and find a role that fuels your passion and advances your
            career in the dynamic food and beverage industry.
          </p>
          <CareerCards />
          <CTA {...CTAProps} />
        </div>
      </div>
      <div className="flex flex-col gap-12 w-full max-w-6xl items-center justify-center my-4">
        <section className="flex gap-4 items-center justify-center w-full px-2 flex-col">
        <CareersForm />
        </section>
      </div>
      <OutroSection />
    </main>
  );
}
