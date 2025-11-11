import { CTA, MixedWords } from "../components";

export const HeroSection = () => {
  return (
    <section className="min-h-svh p-4 max-w-4xl flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative ">
      <div className="light-ray"/>
      <MixedWords
        className="text-center font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10"
        tag="h1"
      >
        Serving <span className="gradient-bold">Success</span> with <span className="gradient-bold">Eatitude</span> :
        <br />
        Leading Food and Beverage Consultants in India
      </MixedWords>
      <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
        We're innovative food & beverage consultants helping everyone from food
        trucks to five-star hotels thrive with expert guidance. We craft
        delicious menus, optimize operations, and build marketing
        strategies—delivering tailored solutions that make your food business
        stand out and grow.
      </p>
      <CTA>Talk to Our F & B Experts</CTA>
    </section>
  );
};
