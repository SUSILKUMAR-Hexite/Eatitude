import parse from "html-react-parser";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { AttrsType, GroupedEditorBlock } from "@/utils/types";
import { Section } from "@components";
import { ScrollTextFill } from "@/components/motion/ScrollTextFill";
import { splitWords } from "@/components/motion/splitWords";
import { MixedWords } from "@/components/MixedWords";
import { JSX } from "react";

/** Heading: the framework now has 8 M's, so "7th M" reads "8th M" (no-op once updated in WordPress). */
const EighthMTitle = ({ attributes, className, tag }: { attributes: AttrsType; className?: string; tag?: keyof JSX.IntrinsicElements }) => (
  <MixedWords
    attributes={{ ...attributes, content: (attributes?.content ?? "").replace(/\b7th\b/i, "8th") }}
    className={className}
    tag={tag}
  />
);

/** Statement paragraph whose words fill from muted to full colour as you scroll. */
const ScrollFillParagraph = ({ attributes, className }: { attributes: AttrsType; className?: string }) => {
  const html = attributes?.content ?? "";
  const parsed = parse(html);

  // Only plain text can be split into words; anything with markup renders as before.
  if (typeof parsed !== "string") {
    return <p className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  const { nodes, count } = splitWords(parsed);
  return (
    <ScrollTextFill words={count}>
      <p className={className}>{nodes}</p>
    </ScrollTextFill>
  );
};

const extendedClassMap = {
  ...classMap,
  leading: "reveal max-w-6xl",
  title: "text-[clamp(2.75rem,1.5rem+6.2vw,8.5rem)] font-bold leading-[0.95] tracking-[-0.045em]",
  titleCnt: "text-[clamp(2.75rem,1.5rem+6.2vw,8.5rem)] font-bold leading-[0.95] tracking-[-0.045em]",
  descriptionContainer: "mt-12 max-w-5xl lg:mt-16",
  description: "text-[clamp(1.5rem,1.05rem+2vw,3rem)] font-medium leading-[1.2] tracking-[-0.02em] text-text",
  descriptionItalic: "statement-note reveal mt-12 text-sm font-medium italic tracking-wide text-brand-soft",
  fancyCTA: "mt-8",
};

const extendedComponentMap = {
  ...componentMap,
  description: ScrollFillParagraph,
  titleCnt: EighthMTitle,
};

const extendedTagMap = {
  ...tagMap,
  title: "h2",
  titleCnt: "h2",
};

export const ResultSection = ({ blocks }: { blocks: GroupedEditorBlock[] }) => {
  return (
    <Section className="overflow-hidden border-y border-line bg-surface py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/2 hidden aspect-square w-[46rem] -translate-y-1/2 rounded-full border border-line lg:block" />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 hidden aspect-square w-[30rem] -translate-y-1/2 rounded-full border border-brand/25 lg:block" />
      <div className="container-x relative flex flex-col items-start">
        <BlockRenderer classMap={extendedClassMap} componentMap={extendedComponentMap} tagMap={extendedTagMap} blocks={blocks} />
      </div>
    </Section>
  );
};
