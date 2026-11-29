import { ClassMapType, GroupedEditorBlock } from "@/utils/types";
import React, { JSX } from "react";

type BlockRendererProps = {
  blocks?: GroupedEditorBlock[];
  classMap?: ClassMapType;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress/GraphQL data (data layer kept unchanged)
  componentMap?: Record<string, React.ComponentType<any>>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress/GraphQL data (data layer kept unchanged)
  acfData?: Record<string, any>;
  tagMap?: Record<string, string>;
};

export const BlockRenderer = ({
  blocks,
  classMap = {},
  componentMap = {},
  acfData = {},
  tagMap = {},
}: BlockRendererProps) => {
  if (!blocks || blocks.length === 0) return null;

  const renderBlocks = (
    innerBlocks?: GroupedEditorBlock[] | null
  ): React.ReactNode => {
    if (!innerBlocks || innerBlocks.length === 0) return null;

    return innerBlocks.map((block, index) => {
      const { anchor, clientId, type } = block;
      const attributes = block?.attributes || {};
      const safeAnchor = anchor ?? "";

      const className =
        (safeAnchor && (classMap as Record<string, string>)[safeAnchor]) || "";

      const acfForThisBlock = safeAnchor ? acfData[safeAnchor] : undefined;
      const ComponentForThisBlock = safeAnchor
        ? componentMap[safeAnchor]
        : undefined;

      const groupTagFromMap = safeAnchor ? tagMap[safeAnchor] : undefined;

      const componentProps = {
        block,
        className,
        acf: acfForThisBlock,
        anchor: safeAnchor,
        attributes,
        type,
        tag: tagMap[safeAnchor],
      };

      if (ComponentForThisBlock) {
        if (type === "CoreGroup" && groupTagFromMap) {
          const Tag = groupTagFromMap as keyof JSX.IntrinsicElements;

          return (
            <Tag key={clientId} className={className || undefined}>
              <ComponentForThisBlock {...componentProps} />
            </Tag>
          );
        }

        return <ComponentForThisBlock key={clientId} {...componentProps} />;
      }

      switch (type) {
        case "CoreGroup": {
          const children = renderBlocks(block.innerBlocks);

          if (!groupTagFromMap && !className) {
            return <React.Fragment key={clientId}>{children}</React.Fragment>;
          }

          const groupTagName = groupTagFromMap || "div";
          const Tag = groupTagName as keyof JSX.IntrinsicElements;

          return (
            <Tag key={clientId} className={className || undefined}>
              {children}
            </Tag>
          );
        }

        case "CoreParagraph": {
          const content = attributes?.content || "";

          return (
            <p
              key={clientId}
              className={className}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          );
        }

        case "CoreHeading": {
          const content = attributes?.content || "";
          const level = attributes?.level || 1;
          const Tag = `h${level}` as keyof JSX.IntrinsicElements;

          return (
            <Tag
              key={clientId}
              className={className}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          );
        }

        default: {
          return (
            <div key={`fallback-${clientId}-${index}`} className="testing" />
          );
        }
      }
    });
  };

  return <>{renderBlocks(blocks)}</>;
};
