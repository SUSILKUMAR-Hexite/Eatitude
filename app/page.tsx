import { AchievementsSection, CareersSection, ContactUsSection, HeroSection, OurProcessSection, OurServicesSection, OurStorySection, ResultSection, TrustedBySection, WhatWeDoSection, WhoWeServeSection } from "@/sections";

import { fetchQueryData } from "./utils/fetchQueryData";
import groupByParent from "@/utils/groupByParent";
import { SectionObjType } from "@/utils/types";
import React from "react";
import { pageRenderer } from "./utils/pageRenderer";

const BLOCK_NAME = "EatitudeLandingPageLandingPageBlock";

export const googleFormLink =
  "https://docs.google.com/forms/d/e/1FAIpQLSf1zbLrA0TDDG-_mf11kFEQZ3fteDRZbMzQb1u-zXtd_ccv7w/viewform?usp=header";

const QUERY: string = `query indexPageData {
  nodeByUri(uri: "/") {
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
      }
    }
  }
}`;

const sectionMapper = {
  heroSection: HeroSection,
  ourStorySection: OurStorySection,
  achievementsSection: AchievementsSection,
  ourServicesSection: OurServicesSection,
  resultSection: ResultSection,
  whoWeServeSection: WhoWeServeSection,
  careersSection: CareersSection,
  whatWeDoSection: WhatWeDoSection,
  ourProcessSection: OurProcessSection,
  trustedBySection: TrustedBySection,
  contactUsSection: ContactUsSection
}

export default async function Home() {
  const data = await fetchQueryData(QUERY);

  const blocks = groupByParent(data?.nodeByUri?.editorBlocks ?? []);

  const { type, innerBlocks } = blocks[0] || {};

  if (!(type === BLOCK_NAME) || !innerBlocks) return null;

  const sectionsArray: SectionObjType[] = pageRenderer(innerBlocks, sectionMapper);

  return (
    // <div className="overflow-x-hidden min-w-[300px]">
      <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px]">
        {sectionsArray.map((sectionObj: SectionObjType) => {
          const { id, component } = sectionObj;

          return <React.Fragment key={id}>{component}</React.Fragment>;
        })}
        {/* <OurServicesSection /> */}
        {/* <ResultSection /> */}
        {/* <WhoWeServeSection /> */}
        {/* <WhatWeDoSection /> */}
        {/* <OurProcessSection /> */}
        {/* <CareersSection /> */}
        {/* <TrustedBySection /> */}
        {/* <TestimonialsSection/> */}
        {/* <BlogsSection/> */}
        {/* <ContactUsSection/> */}
      </main>
    // </div>
  );
}
