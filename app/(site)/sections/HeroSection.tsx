import { JSX } from "react";
import clsx from "clsx";
import { Section } from "@components";
import { renderInline } from "@/components/MixedWords";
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

// Layout: a centred, symmetric composition (headline, description, CTA) over
// editorial column rules at 25 / 50 / 75 % and a soft warm glow.
const extendedClassMap: ClassMapType = {
  ...classMap,
  leading: "hero-head w-full",
  title: "hero-title mx-auto text-center font-bold",
  titleCnt: "hero-title mx-auto text-center font-bold",
  descriptionContainer: "hero-in [--d:0.45s] mx-auto max-w-4xl text-center",
  description: "text-base font-light leading-relaxed text-muted md:text-lg md:leading-8",
  fancyCTA: "hero-in [--d:0.6s] self-center",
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
              mobile (4 cols): cells 1 and 3; desktop (12 cols): cells 3 and 9. */}
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={clsx(
                "hero-rule h-full border-l",
                // Rules at 25 % and 75 % only, so nothing cuts through the centred copy.
                (i === 0 || i === 2) && "border-transparent",
                i === 1 && "border-line/40 lg:border-transparent",
                i === 3 && "border-line/40",
                i > 3 && "max-lg:hidden",
                i > 3 && (i === 9 ? "border-line/40" : "border-transparent"),
              )}
            />
          ))}
        </div>
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col items-center justify-center gap-7 pb-14 pt-[calc(var(--header-h)+2rem)] lg:gap-8 lg:pb-16 lg:pt-[calc(var(--header-h-lg)+1rem)]">
        <span aria-hidden className="hero-in [--d:0.15s] flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          <span className="h-px w-16 bg-line" />
        </span>
        <div className="relative flex flex-col items-center gap-7 lg:gap-8">
          <BlockRenderer
            classMap={extendedClassMap}
            componentMap={extendedComponentMap}
            blocks={blocks}
            tagMap={extendedTagMap}
          />
        </div>
      </div>

      {/* Soft warm glow for depth (decorative, static) */}
      <div
        aria-hidden
        className="hero-in [--d:0.3s] pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 aspect-square w-[min(120vw,72rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(233_111_36/0.16),rgb(233_111_36/0.05)_55%,transparent)]"
      />

      {/* Scroll cue */}
      <div aria-hidden className="hero-in [--d:0.8s] pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block [@media(max-height:820px)]:hidden">
        <span className="hero-cue block h-12 w-px overflow-hidden bg-line">
          <span className="block h-1/2 w-full bg-brand" />
        </span>
      </div>
    </Section>
  );
};
