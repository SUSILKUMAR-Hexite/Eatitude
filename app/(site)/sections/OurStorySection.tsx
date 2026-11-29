import { Section } from "@components";
import Image from "next/image";
import { ClassMapType, GroupedEditorBlock } from "@/utils/types";
import { classMap, componentMap } from "@/pageUtils";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { Parallax } from "@/components/motion/Parallax";

/** Founder portrait in a tall framed panel: clip-path reveal + scroll parallax. */
const OurStoryCoverImage = ({ block, className }: { block: GroupedEditorBlock; className?: string }) => {
  const attributes = block.innerBlocks[0]?.attributes ?? {};

  const { url, title } = attributes;

  return (
    <figure className={className}>
      <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
        <div aria-hidden className="absolute left-1/2 top-[12%] aspect-square w-[78%] -translate-x-1/2 rounded-full border border-brand/40" />
        <div aria-hidden className="absolute left-1/2 top-[20%] aspect-square w-[58%] -translate-x-1/2 rounded-full border border-line" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ember to-transparent" />
        <Parallax className="absolute inset-0 flex items-end justify-center" distance={36}>
          <Image
            src={url}
            alt={title}
            title={title}
            className="h-[94%] w-auto max-w-none object-contain"
            style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,.45))" }}
            width={859}
            height={1024}
            sizes="(min-width: 1024px) 34vw, 90vw"
          />
        </Parallax>
        <div aria-hidden className="absolute bottom-0 left-0 h-px w-1/3 bg-brand" />
      </div>
    </figure>
  );
};

const extendedClassMap: ClassMapType = {
  ...classMap,
  leading: "section-head reveal lg:col-span-8",
  ourStoryTertiaryWrapper: "reveal flex flex-col gap-6 lg:col-span-6 lg:col-start-7",
  ourStoryArticle: "grid items-start gap-12 lg:col-span-12 lg:grid-cols-12 lg:gap-x-10",
  description: "text-lead font-light text-text/80",
  descriptionCnt: "text-lead font-light text-text/80",
  ourStoryFigure: "lg:sticky lg:top-32 lg:col-span-5",
  ourStoryFigureCaption: "dropcap-first reveal flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:pt-8",
};

const tagMap = {
  ourStoryArticle: "article",
  ourStoryFigureCaption: "figcaption",
};

const extendedComponentMap = {
  ...componentMap,
  ourStoryFigure: OurStoryCoverImage,
};

export const OurStorySection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="py-24 md:py-32 lg:py-40" id="our-story-section">
      <div className="container-x grid gap-y-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
          tagMap={tagMap}
        />
      </div>
    </Section>
  );
};
