import { MixedWords, OutroSection, SectionHeading } from "@/components";
import { PageHero, titleXL } from "@/components/service";
import { JSX } from "react";
import { CareersForm } from "./components/CareersForm";
import { CareerOpenings, CareerTrackProvider, TrackSwitch, type Opening } from "./components/CareerTrack";
import { getOptions, getPage } from "@/lib/cms/content";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { BlockRenderer } from "@/utils/BlockRenderer";
import groupByParent from "@/utils/groupByParent";

const extendedTagMap = {
  ...tagMap,
  careerFormSection: "section",
};

const extendedClassMap = {
  ...classMap,
  careerFormSection: "flex w-full min-w-0 flex-col gap-6",
};

const extendedComponentMap = {
  ...componentMap,
  careerFormSection: CareersForm,
};

const headingClass = "text-display-md font-bold";

const primaryTextClass = "text-lead font-light text-muted";

export default async function Career() {
  const [data, openings] = await Promise.all([getPage("/career").then((nodeByUri) => ({ nodeByUri })), getOptions("careers")]);
  const roles: Opening[] = openings?.acfOptionsCareers?.careers?.career ?? [];
  const internal = roles.filter((r) => r.careerType === "internal");
  const external = roles.filter((r) => r.careerType !== "internal");

  const blocks = groupByParent(data?.nodeByUri?.editorBlocks ?? []);

  const { innerBlocks } = blocks[0] || {};

  if (!innerBlocks) return null;

  const titleProps = {
    attributes: {
      content: `Join <em>Our Team</em>`,
    },
    className: titleXL,
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  return (
    <CareerTrackProvider>
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
      </PageHero>
      <section className="relative w-full border-t border-line py-20 md:py-28">
        <div className="container-x flex flex-col gap-12 lg:gap-16">
          <SectionHeading className="max-w-3xl">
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
          </SectionHeading>
          <TrackSwitch />
          <CareerOpenings internal={internal} external={external} />
        </div>
      </section>
      <section id="apply" className="relative w-full scroll-mt-24 border-t border-line py-20 md:py-28">
        <div className="container-x flex flex-col gap-12">
          <BlockRenderer
            classMap={extendedClassMap}
            componentMap={extendedComponentMap}
            tagMap={extendedTagMap}
            blocks={innerBlocks}
          />
        </div>
      </section>
      <OutroSection />
    </main>
    </CareerTrackProvider>
  );
}
