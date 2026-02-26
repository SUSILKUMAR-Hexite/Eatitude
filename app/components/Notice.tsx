"use client";

import { usePathname } from "next/navigation";

export const Notice = () => {
  const pathname = usePathname();

  if (pathname.startsWith("/career")) return null;

  const textClasses = "text-xs md:text-sm lg:text-base font-bold w-fit whitespace-nowrap"

  const Instruction = () => (
    <div className="flex flex-1 w-full min-w-fit lg:min-w-full gap-8 justify-evenly marquee-scroller">
      <p className={textClasses}>
        For job application visit our{" "}
        <a href="/career" className="underline">
          Careers Page
        </a>
      </p>
      <p className={textClasses}>
        Willing to Join our team? visit our{" "}
        <a href="/career" className="underline">
          Careers Page
        </a>
      </p>
    </div>
  );

  return (
    <div className="overflow-hidden">
      <div
        className="bg-linear-to-b from-[#e96f24] to-[#e27735] px-4 py-1.5 text-[#181a1b] marquee flex gap-8 w-full"
        style={{ boxShadow: "inset 0px 0px 20px rgba(0,0,0,.15)" }}
      >
        {Array.from({ length: 2 }, (_, i) => (
          <Instruction key={i} />
        ))}
      </div>
    </div>
  );
};
