// components/SimpleBlockRenderer.tsx
import React, { JSX } from "react";
import { NewMixedWords } from "@/components/NewMixedWords";
import { NewCTA } from "@/components/NewCTA";

type Block = {
  __typename?: string;
  attributesJSON?: string | null;
  innerBlocks?: Block[] | null;
};

function safeParse(json?: string | null) {
  if (!json) return {};
  try {
    return JSON.parse(json);
  } catch {
    return {};
  }
}

export default function BlockRenderer({
  blocks,
  classMap = {},
}: {
  blocks?: Block[] | null;
  classMap?: Record<string, string>;
}) {
  if (!blocks || blocks.length === 0) return null;

  const renderBlocks = (bs?: Block[] | null): React.ReactNode | null => {
    if (!bs || bs.length === 0) return null;

    return bs.map((b, i) => {
      const attrs: any = safeParse(b.attributesJSON);
      const uniqueKey = attrs?.id || i;
      const reference = attrs?.reference as string | undefined;
      const className = (reference && classMap[reference]) || "";

      let rendered: React.ReactNode = null;

      switch (b.__typename) {
        case "EatitudeBlocksMixedWordsSectionBlock":
          rendered = (
            <NewMixedWords
              key={`mw-${uniqueKey}`}
              data={{ ...attrs, className }}
            />
          );
          break;

        case "EatitudeBlocksPrimaryBtnSectionBlock":
          rendered = (
            <NewCTA key={`cta-${uniqueKey}`} data={{ ...attrs, className }} />
          );
          break;

        case "EatitudeBlocksCustomTextBlock": {
          const Tag = (attrs.tag || "p") as keyof JSX.IntrinsicElements;
          rendered = (
            <Tag
              key={`txt-${uniqueKey}`}
              className={className || undefined}
              dangerouslySetInnerHTML={{ __html: attrs.text }}
            />
          );
          break;
        }

        case "CoreGroupBlock": {
          const Tag = (attrs.tagName || "div") as keyof JSX.IntrinsicElements;
          rendered = (
            <Tag key={`grp-${i}`} className={className || undefined}>
              {renderBlocks(b.innerBlocks)}
            </Tag>
          );
          return rendered;
        }

        default:
          rendered = <div key={`fb-${i}`} className={className || undefined} />;
      }

      const nested = renderBlocks(b.innerBlocks);

      return (
        <React.Fragment key={`frag-${i}`}>
          {rendered}
          {nested}
        </React.Fragment>
      );
    });
  };

  return <>{renderBlocks(blocks)}</>;
}
