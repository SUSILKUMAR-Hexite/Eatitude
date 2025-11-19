import { googleFormLink } from "@/page";
import { Card, CTA, MixedWords, Section, SectionLeading } from "@components";

interface whatWeDoInfoType {
  id: string;
  title: string;
  subtitle: string;
}

export const WhatWeDoSection = () => {
  const whatWeDo: whatWeDoInfoType[] = [
    {
      id: "345HJKJh1",
      title: "Startup",
      subtitle:
        "We help first-time restaurateurs and food entrepreneurs bring their ideas to life with end-to-end restaurant startup consulting services covering concept development, branding, kitchen setup, and operational readiness, ensuring a confident and impactful market entry.",
    },
    {
      id: "345HJKJh2",
      title: "Scale Up",
      subtitle:
        "For ambitious brands aiming to grow, we offer restaurant development consultancy services, which include strategic consulting, process optimization, and expansion roadmaps backed by market research—designed to scale operations sustainably and profitably.",
    },
    {
      id: "345HJKJh3",
      title: "Revival",
      subtitle:
        "We specialize in turning around struggling food businesses with targeted interventions—refining systems, enhancing guest experiences, and repositioning the brand to regain profitability and competitive edge.",
    },
  ];

  return (
    <Section className="relative max-w-5xl my-6">
      <div className="bubble orange top-left opacity-50" />
      <div className="bubble gray bottom-right opacity-50" />
      <SectionLeading
        title={"What We Do?"}
        subtitle={"From Idea to Empire, We Build with You."}
      />
      <ul className="flex flex-col gap-4 md:gap-8 max-w-2xl my-4 md:my-6">
        {whatWeDo.map((whatWeDoInfo: whatWeDoInfoType, index: number) => {
          const { id, title, subtitle } = whatWeDoInfo;

          const numBadge = `${index + 1}.`;

          return (
            <li key={id}>
              <Card className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-6 px-5 md:px-8 py-4 md:py-6 rounded-2xl">
                <div>
                  <span
                    className="text-5xl md:text-7xl font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent leading-number relative"
                    data-num={numBadge}
                  >
                    {numBadge}
                  </span>
                </div>
                <div className="flex-1">
                  <MixedWords
                    className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10"
                    tag="h4"
                  >
                    <span className="gradient-bold">{title}</span>
                  </MixedWords>
                  <p className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                    {subtitle}
                  </p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
      <CTA href={googleFormLink} className="leading-6 text-center" style={{'--borderRadius': '3em'} as React.CSSProperties}>Transform Your Restaurant’s Future with a Single Call</CTA>
    </Section>
  );
};
