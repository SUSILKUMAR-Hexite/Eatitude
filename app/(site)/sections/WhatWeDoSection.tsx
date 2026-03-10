import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Card, Section } from "@components";
import { JSX } from "react";
import { MixedWords } from "@/components/MixedWords";

const WHAT_WE_DO_QUERY = `query indexPageData {
 acfOptionsWhatWeDo {
    whatWeDo {
      whatWeDo {
        whatWeDoDescription
        whatWeDoTitle
      }
    }
  }
}`;

export const WhatWeDoBody = async () => {
  const data = await fetchQueryData(WHAT_WE_DO_QUERY);

  if (!data) return null;

  const { whatWeDo } = data?.acfOptionsWhatWeDo?.whatWeDo;

  if (!whatWeDo) return null;
  return (
    <ul className="flex flex-col gap-4 md:gap-8 max-w-2xl my-4 md:my-6">
      {whatWeDo.map((whatWeDoInfo: any, index: number) => {
        const { whatWeDoTitle, whatWeDoDescription } = whatWeDoInfo;

        const numBadge = `${index + 1}.`;

        const whatWeDoTitleProps = {
          attributes: {
            content: `<em>${whatWeDoTitle}</em>`,
          },
          className:
            "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10",
          tag: "h3" as keyof JSX.IntrinsicElements,
        };

        return (
          <li key={`what-we-do-card-${index}`}>
            <Card className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-6 px-5 md:px-8 py-4 md:py-6 rounded-2xl">
              <div>
                <span
                  className="text-5xl md:text-7xl font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent leading-number relative"
                  data-num={numBadge}
                >
                  {numBadge}
                </span>
              </div>
              <div className="flex-1">
                <MixedWords {...whatWeDoTitleProps} />
                <p className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                  {whatWeDoDescription}
                </p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

const extendedClassMap = {
  ...classMap,
  fancyCTA: "leading-6 text-center",
};

const extendedComponentMap = {
  ...componentMap,
  whatWeDoBody: WhatWeDoBody,
};

export const WhatWeDoSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="relative max-w-5xl my-6">
      <div className="bubble orange top-left opacity-50" />
      <div className="bubble gray bottom-right opacity-50" />
      <BlockRenderer
        classMap={extendedClassMap}
        componentMap={extendedComponentMap}
        blocks={blocks}
      />
    </Section>
  );
};
