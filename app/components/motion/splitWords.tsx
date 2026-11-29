import { Fragment, type ReactNode } from "react";

/**
 * Splits plain text into one span per word for <ScrollTextFill>. Whitespace
 * is kept as text nodes between the spans, so the page text is identical.
 * Returns the nodes and the number of words.
 */
export const splitWords = (text: string, start = 0): { nodes: ReactNode[]; count: number } => {
  const parts = text.split(/(\s+)/);
  let i = start;
  const nodes = parts.map((part, key) => {
    if (!part) return null;
    if (/^\s+$/.test(part)) return <Fragment key={key}>{part}</Fragment>;
    const node = (
      <span key={key} className="w" style={{ "--i": i } as React.CSSProperties}>
        {part}
      </span>
    );
    i += 1;
    return node;
  });
  return { nodes, count: i - start };
};
