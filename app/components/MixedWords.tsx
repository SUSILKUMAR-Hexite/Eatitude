import parse, { domToReact } from "html-react-parser";
import { JSX } from "react";
import clsx from "clsx";
import { AttrsType } from "@/utils/types";

export const MixedWords = ({
  attributes,
  className,
  tag,
  anim = true,
}: {
  attributes: AttrsType;
  className?: string;
  tag?: keyof JSX.IntrinsicElements;
  anim?: boolean;
}) => {
  const html = attributes?.content ?? "";

  const Tag: keyof JSX.IntrinsicElements = tag ?? "p";

  const content = parse(html, {
    replace: (domNode: any) => {
      if (domNode.type === "tag") {
        switch (domNode.name) {
          case "strong":
            return <span className="bold">{domToReact(domNode.children)}</span>;
          case "mark":
            return (
              <span className={clsx("highlight", { "no-anim": !anim })}>
                {domToReact(domNode.children)}
              </span>
            );
          case "em":
            return (
              <span className="gradient-bold">
                {domToReact(domNode.children)}
              </span>
            );
        }
      }
    },
  });

  return <Tag className={clsx("mixed-words", className)}>{content}</Tag>;
};
