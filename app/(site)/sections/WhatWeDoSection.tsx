import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Section } from "@components";
import { JSX } from "react";
import { MixedWords } from "@/components/MixedWords";
import { StickySteps } from "@/components/motion/StickySteps";
import clsx from "clsx";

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

type WhatWeDo = { whatWeDoTitle: string; whatWeDoDescription: string };

/**
 * Sticky-scroll steps: the pinned left column shows the current step number
 * and title (desktop); the items scroll on the right. Stacked on mobile.
 */
export const WhatWeDoBody = async ({ className }: { className?: string } = {}) => {
  const data = await fetchQueryData(WHAT_WE_DO_QUERY);

  if (!data) return null;

  const { whatWeDo } = data?.acfOptionsWhatWeDo?.whatWeDo;

  if (!whatWeDo) return null;

  const items = whatWeDo as WhatWeDo[];
  const steps = items.map((item, index) => ({
    num: String(index + 1).padStart(2, "0"),
    title: item.whatWeDoTitle,
  }));

  return (
    <StickySteps steps={steps} className={clsx("w-full", className)}>
      <ul className="flex flex-col">
        {items.map((whatWeDoInfo, index: number) => {
          const { whatWeDoTitle, whatWeDoDescription } = whatWeDoInfo;

          const numBadge = `${index + 1}.`;

          const whatWeDoTitleProps = {
            attributes: {
              content: `<em>${whatWeDoTitle}</em>`,
            },
            className: "text-display-md font-bold",
            tag: "h3" as keyof JSX.IntrinsicElements,
          };

          return (
            <li
              key={`what-we-do-card-${index}`}
              data-step={index}
              className="flex flex-col justify-center border-t border-line py-12 lg:min-h-[62vh] lg:py-16"
            >
              <div className="reveal flex flex-col gap-5">
                <span className="text-sm font-semibold tabular-nums tracking-[0.2em] text-brand">{numBadge}</span>
                <MixedWords {...whatWeDoTitleProps} />
                <p className="max-w-xl text-lead font-light text-muted">
                  {whatWeDoDescription}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </StickySteps>
  );
};

const extendedClassMap = {
  ...classMap,
  whatWeDoBody: "mt-6",
  fancyCTA: "mt-6 self-start",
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
    <Section className="border-t border-line py-24 md:py-32 lg:py-40">
      <div className="container-x flex flex-col items-start gap-10">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
        />
      </div>
    </Section>
  );
};
