import parse, { domToReact, type DOMNode, type Element, type HTMLReactParserOptions } from "html-react-parser";
import clsx from "clsx";
import { MagneticButton } from "./motion/MagneticButton";

/**
 * Parses the WordPress CTA markup `<a href="…"><span>Label</span></a>` and
 * renders it as the site button. Internal links open in the same tab,
 * external links in a new one. Add `cta-outline` to className for
 * the secondary variant.
 */
export const CTA = ({
  attributes,
  className,
}: {
  attributes: { content?: string } | undefined;
  className?: string;
}) => {
  const html = attributes?.content ?? "";

  const options: HTMLReactParserOptions = {
    replace: (domNode: DOMNode) => {
      if (domNode.type !== "tag") return;
      const node = domNode as Element;

      if (node.name === "a") {
        // eatitude.com links become site-relative ("/contact") so they stay on this site and tab.
        const href = (node.attribs?.href || "#").replace(/^https?:\/\/(www\.)?eatitude\.com(?=\/|$)/i, "") || "/";
        const external = /^https?:\/\//i.test(href);

        return (
          <MagneticButton
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={clsx("cta", className)}
          >
            {domToReact(node.children as DOMNode[], options)}
          </MagneticButton>
        );
      }

      if (node.name === "span") {
        return <span className="cta-label">{domToReact(node.children as DOMNode[], options)}</span>;
      }
    },
  };

  const content = parse(html, options);

  return <>{content}</>;
};
