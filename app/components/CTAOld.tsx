import { JSX } from "react";

interface CTAProps {
  children: React.ReactNode | string;
  className?: string;
  href?: string;
  tag?: keyof JSX.IntrinsicElements;
  style?: any
}

export const CTA = ({ children, className, href = "#", tag = "a", style }: CTAProps) => {
  const CTATag = tag as keyof JSX.IntrinsicElements;

  return (
    <CTATag className={`flashy-cta border-none outline-none relative cursor-pointer bg-[#181A1B] ${className}`} href={href} style={style} target="_blank">
      <span className="block font-medium z-1 backface-hidden py-2 px-6 md:px-8 relative backdrop-blur-md text-xs md:text-sm" style={{lineHeight: 'inherit'}}>{children}</span>
    </CTATag>
  );
};
