import React, { JSX } from "react";
import { NewMixedWords } from "@/components/NewMixedWords";
import { NewCTA } from "@/components/NewCTA";
import Image from "next/image";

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

export const BlockRenderer = ({
  blocks,
  classMap = {},
  tagMap = {},
  componentMap = {},
  acfData = {}
}: {
  blocks?: Block[] | null;
  classMap?: Record<string, string>;
  tagMap?: Record<string, string>;
  componentMap?: Record<string, React.ComponentType<any>>;
  acfData?: Record<string, any>;
}) => {
  if (!blocks || blocks.length === 0) return null;

  const renderBlocks = (
    innerBlocks?: Block[] | null
  ): React.ReactNode | null => {
    if (!innerBlocks || innerBlocks.length === 0) return null;

    return innerBlocks.map((block, i) => {
      const attrs: any = safeParse(block.attributesJSON);
      const anchor = (attrs?.anchor as string) || undefined;
      const uniqueKey = attrs?.id || i;
      const reference = attrs?.reference as string | undefined;
      const className =
        (reference && classMap[reference]) || (anchor && classMap[anchor]);

      let rendered: React.ReactNode = null;

      switch (block.__typename) {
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
          const groupTagName = anchor && tagMap[anchor];
          const Tag = (groupTagName ||
            attrs.tagName ||
            "div") as keyof JSX.IntrinsicElements;

            const ComponentForThisGroup = anchor ? componentMap[anchor] : null;

            const acfForThisGroup = anchor ? acfData[anchor] : null;

          rendered = (
            <Tag key={`grp-${i}`} className={className || undefined}>
              {renderBlocks(block.innerBlocks)}
              {
                ComponentForThisGroup ? (
                  <ComponentForThisGroup data={acfForThisGroup}/>
                ) : null
              }
            </Tag>
          );
          return rendered;
        }

        case "EatitudeBlocksImageUploadBlock": {
          const { title, alt, url, id, width, height } = attrs.image;

          
          const proxiedURL = url.replace(
              "http://eatitude-wordpress.local/wp-content/uploads/",
              "/wp-media/"
            );
            
          rendered = (
            <Image key={id} src={proxiedURL} className={className || undefined} alt={alt} title={title} width={width} height={height}/>
          );

          return rendered;
        }

        default:
          rendered = <div key={`fb-${i}`} className={className || undefined} />;
      }

      const nested = renderBlocks(block.innerBlocks);

      return (
        <React.Fragment key={`frag-${i}`}>
          {rendered}
          {nested}
        </React.Fragment>
      );
    });
  };

  return <>{renderBlocks(blocks)}</>;
};
