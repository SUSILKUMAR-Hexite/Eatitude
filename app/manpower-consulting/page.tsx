import { Card, MixedWords, Section, CTA, OutroSection } from "@/components";
import { JSX } from "react";
import { Marquee } from "@/components/WhoWeServe";

const headingClass =
  "font-bold text-lg md:text-xl lg:text-2xl policy-heading bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg policy-primary-text";

export default async function ManPowerConsulting() {
  const titleProps = {
    attributes: {
      content: `Expert Restaurant Manpower <em>Supplier Services By Eatitude</em><br/> | Enhance Your Dining Experience With Skilled Staff`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Apply for Jobs</span></a>',
    },
    className:
      "text-xs lg:text-sm inline-block w-fit text-center whitespace-nowrap",
  };

  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Restaurant Staffing Solutions
          </h1>
          <MixedWords {...titleProps} />
          <p className="text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base">
            Boost your restaurant's efficiency and customer satisfaction with
            Eatitude's premier manpower solutions. Trust us for professional
            staffing services.
          </p>
          <CTA {...CTAProps} />
        </div>
      </Section>
      <div>
        <div className="flex flex-col gap-4 md:gap-6 lg:gap-8 max-w-5xl mx-auto px-6 py-8">
          <div className="flex flex-col gap-2">
            <h3>
              <strong
                data-text="Our Job Openings"
                className={`${headingClass}`}
              >
                Our Job Openings
              </strong>
            </h3>
            <p className={`${primaryTextClass}`}>
              Explore exciting career opportunities with us! Browse our latest
              job openings and find a role that fuels your passion and advances
              your career in the dynamic food and beverage industry.
            </p>
            <p className={`${primaryTextClass} text-center mt-4`}>
              We currently have no job openings
            </p>
          </div>
        </div>
      </div>
      <OutroSection/>
    </main>
  );
}
