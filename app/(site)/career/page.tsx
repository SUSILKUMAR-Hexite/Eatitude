import { MixedWords, OutroSection, SectionHeading } from "@/components";
import { PageHero, titleXL } from "@/components/service";
import { CareerCards } from "@/(site)/sections";
import { JSX } from "react";
import { CareersForm } from "./components/CareersForm";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { BlockRenderer } from "@/utils/BlockRenderer";
import groupByParent from "@/utils/groupByParent";

const QUERY: string = `query indexPageData {
  nodeByUri(uri: "/career") {
    ... on Page {
      id
      editorBlocks {
        clientId
        type
        parentClientId
        ... on CoreParagraph {
          anchor
          attributes {
            content
            anchor
          }
        }
        ... on CoreGroup {
          anchor
        }
        ... on CoreHeading {
          anchor
          attributes {
            content
            level
            anchor
          }
        }
        ... on CoreImage {
          anchor
          attributes {
            alt
            url
            title
          }
        }
        ... on ContactForm7ContactFormSelector {
          apiVersion
          attributes {
            id
            hash
          }
          clientId
        }
      }
    }
  }
}`;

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
  const data = await fetchQueryData(QUERY);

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
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
      </PageHero>
      <section className="relative w-full border-t border-line py-20 md:py-28">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          <SectionHeading className="lg:col-span-5 lg:self-start lg:sticky lg:top-32">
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
          <div className="lg:col-span-6 lg:col-start-7">
            <CareerCards />
            {/* <CTA {...CTAProps} /> */}
          </div>
        </div>
      </section>
      <section className="relative w-full border-t border-line py-20 md:py-28">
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
  );
}
