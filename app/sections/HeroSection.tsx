import { CTA, MixedWords, Section } from "@components";
import { googleFormLink } from "@/page";

export const HeroSection = () => {
  return (
    <Section id="hero-section">
      <div className="light-ray"/>
      <MixedWords
        className="text-center font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10"
        tag="h1"
      >
        Serving <span className="gradient-bold">Success</span> with <span className="gradient-bold">Eatitude</span> :
        <br />
        Leading Food and Beverage Consultants in India
      </MixedWords>
      <p className="text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base">
        We're innovative food & beverage consultants helping everyone from food
        trucks to five-star hotels thrive with expert guidance. We craft
        delicious menus, optimize operations, and build marketing
        strategies—delivering tailored solutions that make your food business
        stand out and grow.
      </p>
      <CTA href={googleFormLink}>Talk to Our F&B Experts</CTA>
    </Section>
  );
};
