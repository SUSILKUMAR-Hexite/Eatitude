import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Card, Section, MixedWords } from "@components";
import { JSX } from "react";
import { FancyCard } from "@/components/FancyCard";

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

  const modified = ourProcesses.map((process: any) => {
    const {ourProcessDescription, ourProcessIcon, ourProcessTitle} = process;

    return {title: ourProcessTitle, description: ourProcessDescription, icon: ourProcessIcon}
  })

  return <FancyCard infos={modified}/>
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
