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

// Layout: a full-width display headline, then a ruled row with the
// description (left) and the CTA (right of it). The art sits behind,
// bleeding off the bottom-right corner.
const extendedClassMap: ClassMapType = {
  ...classMap,
  leading: "hero-head lg:col-span-12 lg:col-start-1 lg:row-start-1",
  title: "hero-title font-bold",
  titleCnt: "hero-title font-bold",
  descriptionContainer:
    "hero-in [--d:0.45s] max-w-xl lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:pt-8",
  description: "text-base font-light leading-relaxed text-muted md:text-lg md:leading-8",
  fancyCTA:
    "hero-in [--d:0.6s] self-start justify-self-start lg:col-span-4 lg:col-start-7 lg:row-start-2 lg:mt-8",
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
    <Section
      id="hero-section"
      className="hero relative isolate overflow-hidden -mt-[var(--header-h)] lg:-mt-[var(--header-h-lg)]"
    >
      {/* Editorial column rules */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="container-x grid h-full grid-cols-4 lg:grid-cols-12">
          {/* One cell per column so the rules land on real column lines:
              every column on mobile (4 cols), every third column on desktop (12 cols). */}
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={clsx(
                "hero-rule h-full border-l",
                i === 0 && "border-transparent",
                (i === 1 || i === 2) && "border-line/40 lg:border-transparent",
                i === 3 && "border-line/40",
                i > 3 && "max-lg:hidden",
                i > 3 && (i % 3 === 0 ? "border-line/40" : "border-transparent"),
              )}
            />
          ))}
        </div>
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col justify-center gap-8 pb-14 pt-[calc(var(--header-h)+2rem)] lg:gap-10 lg:pb-16 lg:pt-[calc(var(--header-h-lg)+1rem)]">
        <span aria-hidden className="hero-in [--d:0.15s] flex items-center gap-3">
          <span className="h-px w-10 bg-brand" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          <span className="h-px w-24 bg-line" />
        </span>
        <div className="relative grid gap-y-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          <span aria-hidden className="hero-in [--d:0.4s] hidden h-px self-start bg-line lg:col-span-12 lg:col-start-1 lg:row-start-2 lg:block" />
          <BlockRenderer
            classMap={extendedClassMap}
            componentMap={extendedComponentMap}
            blocks={blocks}
            tagMap={extendedTagMap}
          />
        </div>

        {/* Mobile / tablet: art in the flow, below the copy */}
        <div aria-hidden className="hero-in [--d:0.3s] mx-auto mt-4 w-[min(78vw,24rem)] lg:hidden">
          <HeroArt />
        </div>
      </div>

      {/* Desktop: oversized art bleeding off the bottom-right corner, behind the type */}
      <div
        aria-hidden
        className="hero-in [--d:0.3s] pointer-events-none absolute -bottom-[16%] -right-[10%] -z-10 hidden w-[min(50vw,48rem)] lg:block"
      >
        <HeroArt className="!max-w-none" />
      </div>

      {/* Scroll cue */}
      <div aria-hidden className="hero-in [--d:0.8s] pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
        <span className="hero-cue block h-12 w-px overflow-hidden bg-line">
          <span className="block h-1/2 w-full bg-brand" />
        </span>
      </div>
    </Section>
  );
};
