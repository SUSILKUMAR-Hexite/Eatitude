import { JSX } from "react";

interface MixedWordProps {
  tag?: keyof JSX.IntrinsicElements;
  children: React.ReactNode;
  className: string;
}

export const MixedWords = ({ tag, children, className }: MixedWordProps) => {
  const WrapperTag = (tag || "p") as keyof JSX.IntrinsicElements;

  return (
    <WrapperTag className={`mixed-words ${className}`}>{children}</WrapperTag>
  );
};
                           
