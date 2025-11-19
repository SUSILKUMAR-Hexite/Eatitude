import { JSX } from "react";

export const NewCTA = ({ data }: { data: any }) => {
  const { type, text, url } = data;

  const isLink = type === "link";

  const Tag = (isLink ? "a" : "button") as keyof JSX.IntrinsicElements;

  const mergedClass = `flashy-cta border-none outline-none relative cursor-pointer bg-[#181A1B]`;

  return (
    <Tag className={mergedClass} href={url || "#"}>
      <span
        className="block font-medium z-1 backface-hidden py-2 px-6 md:px-8 relative backdrop-blur-md text-xs md:text-sm text-center"
        style={{ lineHeight: "inherit" }}
      >
        {text}
      </span>
    </Tag>
  );
};
