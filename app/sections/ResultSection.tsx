import { BlockRenderer } from "@/components/BlockRenderer";
import { googleFormLink } from "@/page";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { GroupedEditorBlock } from "@/utils/types";
import { Section } from "@components";

const extendedClassMap = {
  ...classMap,
  descriptionItalic:
    "text-sm md:text-base lg:text-lg text-center font-medium italic max-w-3xl my-5",
    descriptionContainer: 'max-w-[600px]',
    description: 'text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base'
};

const extendedTagMap = {
  ...tagMap,
  title: 'h2',
  titleCnt: 'h2',
}

export const ResultSection = ({ blocks }: { blocks: GroupedEditorBlock[] }) => {
  return (
    <Section>
      <div className="light-ray" />
      <BlockRenderer classMap={extendedClassMap} componentMap={componentMap} tagMap={extendedTagMap} blocks={blocks} />
    </Section>
  );
};
