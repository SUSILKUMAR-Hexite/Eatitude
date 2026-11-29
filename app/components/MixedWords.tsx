import parse, { domToReact, type DOMNode, type Element } from "html-react-parser";
import { JSX } from "react";
import clsx from "clsx";
import { AttrsType } from "@/utils/types";
import { BrushStroke } from "./motion/DrawUnderline";

/**
 * Renders WordPress inline markup with its meaning kept:
 *   <mark>   → highlighted phrase (orange + a brush stroke that draws itself in)
 *   <em>     → orange gradient text (one-off shimmer when it first appears)
 *   <strong>/<b> → bold
 * The legacy class names (highlight / gradient-bold / bold) are kept for /admin.
 */
export const renderInline = (html: string, { href, anim = true }: { href?: string; anim?: boolean } = {}) =>
  parse(html, {
    replace: (domNode: DOMNode) => {
      if (domNode.type !== "tag") return;
      const node = domNode as Element;
      const children = domToReact(node.children as DOMNode[]);

      const InnerTag = (href ? "a" : "span") as "a" | "span";
      const linkProps = href ? { href } : {};

      switch (node.name) {
        case "strong":
          return (
            <InnerTag {...linkProps} className="bold">
              {children}
            </InnerTag>
          );
        case "mark":
          return (
            <InnerTag
              {...linkProps}
              className={clsx("highlight mark", { "no-anim": !anim })}
              data-anim={anim ? "" : undefined}
            >
              {children}
              {anim && <BrushStroke />}
            </InnerTag>
          );
        case "em":
          return (
            <InnerTag {...linkProps} className="gradient-bold em">
              {children}
            </InnerTag>
          );
      }
    },
  });

export const MixedWords = ({
  attributes,
  className,
  tag,
  href,
  anim = true,
}: {
  attributes: AttrsType;
  className?: string;
  href?: string;
  tag?: keyof JSX.IntrinsicElements;
  anim?: boolean;
}) => {
  const html = attributes?.content ?? "";

  const Tag: keyof JSX.IntrinsicElements = tag ?? "p";

  const content = renderInline(html, { href, anim });

  return <Tag className={clsx("mixed-words", className)}>{content}</Tag>;
};
