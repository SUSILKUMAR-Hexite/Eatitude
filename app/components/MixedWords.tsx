import parse, { domToReact } from "html-react-parser";
import { JSX } from "react";
import clsx from "clsx";
import { AttrsType } from "@/utils/types";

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

  const content = parse(html, {
    replace: (domNode: any) => {
      if (domNode.type === "tag") {
        const children = domToReact(domNode.children);

        const InnerTag = (href ? "a" : "span") as "a" | "span";
        const linkProps = href ? { href } : {};

        switch (domNode.name) {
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
                className={clsx("highlight", { "no-anim": !anim })}
              >
                {children}
              </InnerTag>
            );
          case "em":
            return (
              <InnerTag {...linkProps} className="gradient-bold">
                {children}
              </InnerTag>
            );
        }
      }
    },
  });

  return <Tag className={clsx("mixed-words", className)}>{content}</Tag>;
};
