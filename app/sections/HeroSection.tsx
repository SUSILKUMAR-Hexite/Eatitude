import { Section } from "@components";
// import { googleFormLink } from "@/page";
import { ClassMapType, GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/components/BlockRenderer";
import { classMap, componentMap, tagMap } from "@/pageUtils";

const extendedClassMap: ClassMapType = {
  ...classMap,
  description: 'text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base',
}

const extendedTagMap = {
  ...tagMap,
  title: 'h1',
  titleCnt: 'h1',
}

export const HeroSection = ({ blocks }: { blocks: GroupedEditorBlock[] }) => {
  return (
    <Section id="hero-section">
      <div className="light-ray" />
      <BlockRenderer classMap={extendedClassMap} componentMap={componentMap} blocks={blocks} tagMap={extendedTagMap}/>
    </Section>
  );
};
