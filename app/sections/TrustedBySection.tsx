import { MixedWords } from "@components";

export const TrustedBySection = () => {
  return (
    <section className="min-h-svh max-w-4xl flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative ">
      <div className="light-ray" />
      <MixedWords
        className="text-center font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10"
        tag="h2"
      >
        7th <span className="gradient-bold">M</span> - Leading to "
        <span className="gradient-bold">Money</span>"
      </MixedWords>
      <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base max-w-[600px]">
        Because every idea deserves to make money, our strategies help your
        business grow with measurable results.
      </p>
    </section>
  );
};
