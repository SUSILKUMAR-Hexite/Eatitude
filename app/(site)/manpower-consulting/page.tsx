import { MixedWords, CTA, OutroSection, SectionHeading } from "@/components";
import { JSX } from "react";
import { CareerCards } from "@/(site)/sections";
import { PageHero, titleXL } from "@/components/service";

const primaryTextClass =
  "text-lead font-light text-text/80 text-pretty";

export default async function ManPowerConsulting() {
  const titleProps = {
    attributes: {
      content: `Restaurant Manpower <em>Supplier Services</em><br/> for Skilled, Reliable Staff`,
    },
    className: "text-display-sm font-semibold text-text/90",
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Apply for Jobs</span></a>',
    },
    className: "whitespace-nowrap",
  };

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <h1 className={titleXL}>
          Restaurant Staffing Solutions
        </h1>
        <MixedWords {...titleProps} />
        <p className={`${primaryTextClass} max-w-2xl`}>
          Boost your restaurant&apos;s efficiency and customer satisfaction with
          Eatitude&apos;s premier manpower solutions. Trust us for professional
          staffing services.
        </p>
        <CTA {...CTAProps} />
      </PageHero>
      <section className="relative w-full border-t border-line py-20 md:py-28">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading>
              <h3>
                <strong className="font-bold">
                  Our Job Openings
                </strong>
              </h3>
              <p>
                Explore exciting career opportunities with us! Browse our latest
                job openings and find a role that fuels your passion and advances
                your career in the dynamic food and beverage industry.
              </p>
            </SectionHeading>
          </div>
          <div className="flex flex-col items-start gap-10 lg:col-span-6 lg:col-start-7">
            <CareerCards/>
            <CTA {...CTAProps}/>
          </div>
        </div>
      </section>
      <OutroSection/>
    </main>
  );
}
