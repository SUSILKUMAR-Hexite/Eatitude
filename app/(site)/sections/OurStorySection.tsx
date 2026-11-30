import { Section } from "@components";
import Image from "next/image";
import { ClassMapType, GroupedEditorBlock } from "@/utils/types";
import { classMap, componentMap } from "@/pageUtils";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { Parallax } from "@/components/motion/Parallax";

/**
 * Founder portrait: an uncropped cut-out on a framed panel with an offset
 * outline behind it. Sticky on desktop so it travels alongside the story.
 */
const OurStoryCoverImage = ({ block, className }: { block: GroupedEditorBlock; className?: string }) => {
  const attributes = block.innerBlocks[0]?.attributes ?? {};

  const { url, title } = attributes;

  return (
    <figure className={className}>
      <div className="relative">
        {/* Offset outline frame */}
        <div aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 border border-brand/40 md:translate-x-6 md:translate-y-6" />
        <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_38%,rgb(233_111_36/0.22),transparent_70%)]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ember/80 to-transparent" />
          <Parallax className="absolute inset-x-0 bottom-0 top-[6%] flex items-end justify-center" distance={14} scale={1}>
            <Image
              src={url}
              alt={title}
              title={title}
              className="h-full w-auto max-w-full object-contain object-bottom"
              style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,.45))" }}
              width={859}
              height={1024}
              sizes="(min-width: 1024px) 34vw, 90vw"
            />
          </Parallax>
          {/* Corner marks */}
          <span aria-hidden className="absolute left-4 top-4 h-5 w-5 border-l border-t border-brand" />
          <span aria-hidden className="absolute bottom-4 right-4 h-5 w-5 border-b border-r border-brand" />
        </div>
      </div>
    </figure>
  );
};

// Desktop layout: the article is display:contents so the portrait (cols 1-5,
// sticky, spanning both text rows) and the story column (cols 7-12) share one
// grid with the closing paragraphs.
const pullQuote =
  "[&>p:nth-child(2)]:my-2 [&>p:nth-child(2)]:border-l-2 [&>p:nth-child(2)]:border-brand [&>p:nth-child(2)]:pl-6 [&>p:nth-child(2)]:text-display-sm [&>p:nth-child(2)]:font-medium [&>p:nth-child(2)]:leading-snug [&>p:nth-child(2)]:text-text";

const extendedClassMap: ClassMapType = {
  ...classMap,
  leading: "section-head section-head--split reveal lg:col-span-12 lg:row-start-1",
  ourStoryArticle: "grid gap-12 lg:contents",
  ourStoryFigure: "mx-auto w-full max-w-[26rem] lg:max-w-none lg:sticky lg:top-28 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:self-start",
  ourStoryFigureCaption: `dropcap-first reveal flex flex-col gap-7 lg:col-span-6 lg:col-start-7 lg:row-start-2 ${pullQuote}`,
  ourStoryTertiaryWrapper:
    "reveal flex flex-col gap-6 border-t border-line pt-10 lg:col-span-6 lg:col-start-7 lg:row-start-3",
  description: "text-lead font-light text-text/75",
  descriptionCnt: "text-lead font-light text-text/80",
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
      <div className="container-x grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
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
