import { JSX, Fragment } from "react";

const segmentClassProvider = (type: string) => {
  switch (type) {
    case "colored-highlight":
      return "gradient-bold";
    case "highlight":
      return "highlight";
    case "bold":
      return "bold";
    default:
      return "";
  }
};

export const NewMixedWords = ({ data }: { data: any }) => {
  const { segments, tag, className } = data;

  const Tag = (tag || "p") as keyof JSX.IntrinsicElements;

  return (
    <Tag className={`mixed-words ${className}`}>
      {segments.map((segment: any) => {
        const { type, id, value } = segment;

        const className = segmentClassProvider(type);

        const isText = type === "text";

        const isLineBreak = type === "line-break";

        return (
          <Fragment key={id}>
            {!isText && !isLineBreak ? (
              <span key={id} className={className || undefined}>
                {value}
              </span>
            ) : isLineBreak ? (
              <br />
            ) : (
              value
            )}
          </Fragment>
        );
      })}
    </Tag>
  );
};
