import parse, { domToReact } from "html-react-parser";
import clsx from "clsx";

export const CTA = ({
  attributes,
  className
}: {
  attributes: any,
  className?: string
}) => {
  const html = attributes?.content ?? '';

  const options = {
    replace: (domNode: any) => {
      if (domNode.type === "tag") {
        if (domNode.name === "a") {
          const href = domNode.attribs?.href || "#";

          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "flashy-cta border-none outline-none relative cursor-pointer bg-[#181A1B]",
                className
              )}
            >
              {domToReact(domNode.children, options)}
            </a>
          );
        }

        if (domNode.name === "span") {
          return (
            <span
              className="block font-medium z-1 backface-hidden py-2 px-6 md:px-8 relative backdrop-blur-md text-xs md:text-sm"
              style={{ lineHeight: "inherit" }}
            >
              {domToReact(domNode.children, options)}
            </span>
          );
        }
      }
    },
  };

  const content = parse(html, options);

  return <>{content}</>;
};
