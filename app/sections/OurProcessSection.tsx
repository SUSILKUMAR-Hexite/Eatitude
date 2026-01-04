import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Card, Section, MixedWords } from "@components";
import { JSX } from "react";

const OUR_PROCESS_QUERY = `query indexPageData {
 acfOptionsOurProcess {
    ourProcess {
      ourProcess {
        ourProcessDescription
        ourProcessIcon
        ourProcessTitle
      }
    }
  }
}`;

const OurProcessBody = async () => {
  const data = await fetchQueryData(OUR_PROCESS_QUERY);

  if (!data) return null;

  const { ourProcess: ourProcesses } = data?.acfOptionsOurProcess?.ourProcess;

  if (!ourProcesses) return null;

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.8fr))] gap-12 md:gap-16 mt-8 md:mt-12 lg:mt-14 pl-6 lg:pl-10 justify-center">
      {ourProcesses.map((ourProcess: any, index: number) => {
        const { ourProcessDescription, ourProcessIcon, ourProcessTitle } =
          ourProcess;

        const ourProcessTitleProps = {
          attributes: {
            content: `<em>${ourProcessTitle}</em>`,
          },
          className:
            "font-bold text-lg md:text-xl lg:text-2xl leading-8 md:leading-10 mb-1 md:mb-2 lg:mb-3 uppercase ml-8",
          tag: "h3" as keyof JSX.IntrinsicElements,
        };

        return (
          <li
            key={`our-process-card-${index}`}
            className="with-hovering-badge top-left relative w-full max-w-[450px]"
          >
            <Card className="rounded-2xl p-5 lg:p-6 h-full">
              <MixedWords {...ourProcessTitleProps} />
              <span className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                {ourProcessDescription}
              </span>
            </Card>
            <div className="badge flex items-center justify-center w-fit p-4">
              <div
                className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10"
                style={{ color: "#E96F24" }}
                dangerouslySetInnerHTML={{ __html: ourProcessIcon }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
};

const extendedComponentMap = {
  ...componentMap,
  ourProcessBody: OurProcessBody,
};

export const OurProcessSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="max-w-5xl my-6 our-process">
      <BlockRenderer
        classMap={classMap}
        componentMap={extendedComponentMap}
        blocks={blocks}
      />
    </Section>
  );
};
