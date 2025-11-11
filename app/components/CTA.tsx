import { JSX } from "react";

interface CTAProps {
  children: React.ReactNode | string;
  className?: string;
  href?: string;
  tag?: keyof JSX.IntrinsicElements;
}

export const CTA = ({ children, className, href = "#", tag = "a" }: CTAProps) => {
  const CTATag = tag as keyof JSX.IntrinsicElements;

  return (
    <CTATag className={`flashy-cta border-none outline-none relative cursor-pointer bg-[#181A1B] ${className}`} href={href}>
      <span className="block font-medium z-1 backface-hidden py-2 px-6 md:px-8 relative backdrop-blur-md text-xs md:text-sm">{children}</span>
    </CTATag>
  );
};
