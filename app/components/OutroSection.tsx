import { fetchQueryData } from "@/utils/fetchQueryData";
import { Marquee } from "@/components/WhoWeServe";
import { CTA } from "@components";

const WHO_WE_SERVE_QUERY = `query indexPageData {
   acfOptionsWhoWeServe {
    whoWeServe {
      whoWeServe {
        fieldGroupName
        weServeFor
      }
    }
  }
}`;

const headingClass =
  "font-bold text-lg md:text-xl lg:text-2xl policy-heading bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg policy-primary-text";

export const OutroSection = async () => {
  const data = await fetchQueryData(WHO_WE_SERVE_QUERY);

  if (!data) return null;

  const { whoWeServe: whoWeServes } = data?.acfOptionsWhoWeServe?.whoWeServe;

  if (!whoWeServes) return null;

  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Contact Now</span></a>',
    },
    className:
      "text-xs lg:text-sm inline-block w-fit text-center whitespace-nowrap ml-auto mt-4",
  };

  return (
    <div className="who-we-serve min-h-[30vh] w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 px-6 py-8 my-8 section-animate">
      <div className="flex flex-col md:gap-6 max-w-5xl mx-auto w-full">
        <h4 className={headingClass}>
          Ready to elevate your food and
          <br /> beverage business?
        </h4>
        <p className={primaryTextClass}>
          Contact Eatitude today and start your journey to becoming an
          award-winning brand!
        </p>
        <div className="mt-4">
          {[whoWeServes].map((marqueeData: any, index: number) => (
            <Marquee
              isReverse={index !== 0}
              key={index}
              marqueeData={marqueeData}
            />
          ))}
        </div>
        <CTA {...CTAProps} />
      </div>
    </div>
  );
};
