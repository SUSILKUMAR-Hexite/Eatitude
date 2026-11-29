import { JSX } from "react";
import clsx from "clsx";
import { Section } from "@components";
import { renderInline } from "@/components/MixedWords";
import { HeroArt } from "@/components/motion/HeroArt";
import { AttrsType, ClassMapType, GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap, tagMap } from "@/pageUtils";

/**
 * Hero h1: each line (split on the editor's <br>) slides up inside its own
 * mask. Pure CSS, so the LCP text is painted without waiting for JS and is
 * never faded from opacity 0.
 */
const HeroTitle = ({
  attributes,
  className,
  tag,
}: {
  attributes: AttrsType;
  className?: string;
  tag?: keyof JSX.IntrinsicElements;
}) => {
  const Tag = (tag ?? "h1") as keyof JSX.IntrinsicElements;
  const lines = (attributes?.content ?? "").split(/<br\s*\/?>/i);

  return (
    <Tag className={clsx("mixed-words", className)}>
      {lines.map((line, i) => (
        <span className="hero-line" key={i}>
          <span style={{ "--line": i } as React.CSSProperties}>{renderInline(line)}</span>
        </span>
      ))}
    </Tag>
  );
};

const extendedClassMap: ClassMapType = {
  ...classMap,
  leading: "hero-head",
  title: "hero-title font-bold",
  titleCnt: "hero-title font-bold",
  descriptionContainer: "hero-in [--d:0.45s] max-w-xl",
  description: "text-lead font-light text-muted",
  fancyCTA: "hero-in [--d:0.6s] self-start",
};

const extendedComponentMap = {
  ...componentMap,
  titleCnt: HeroTitle,
};

const extendedTagMap = {
  ...tagMap,
  title: "h1",
  titleCnt: "h1",
};

export const HeroSection = ({ blocks }: { blocks: GroupedEditorBlock[] }) => {
  return (
    <Section id="hero-section" className="-mt-[var(--header-h)] lg:-mt-[var(--header-h-lg)]">
      <div className="container-x grid min-h-[100svh] items-center gap-x-10 gap-y-14 pb-16 pt-[calc(var(--header-h)+3.5rem)] lg:grid-cols-12 lg:pb-20 lg:pt-[calc(var(--header-h-lg)+2rem)]">
        <div className="relative z-10 flex flex-col gap-8 lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:gap-10">
          <span aria-hidden className="hero-in [--d:0.2s] flex items-center gap-3">
            <span className="h-px w-10 bg-brand" />
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          <BlockRenderer
            classMap={extendedClassMap}
            componentMap={extendedComponentMap}
            blocks={blocks}
            tagMap={extendedTagMap}
          />
        </div>
        <div className="hero-in [--d:0.3s] relative lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-mr-10 xl:-mr-16">
          <HeroArt className="max-w-[22rem] sm:max-w-md lg:max-w-none" />
        </div>
      </div>
      <div aria-hidden className="container-x pointer-events-none -mt-10 hidden pb-8 lg:block">
        <div className="flex items-center gap-4 text-line-strong">
          <span className="h-10 w-px origin-top animate-pulse bg-line-strong" />
        </div>
      </div>
    </Section>
  );
};
