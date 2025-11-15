import { Section, SectionLeading } from "@components";

export const TrustedBySection = () => {
  return (
    <Section>
      <div className="light-ray" />
      <SectionLeading title={"Trusted by Leaders from the F&B Industry!"} />
      <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base max-w-[600px]">
        Partnering with India's most loved F&B brands to transform culinary vision into profitable reality.
      </p>
    </Section>
  );
};
