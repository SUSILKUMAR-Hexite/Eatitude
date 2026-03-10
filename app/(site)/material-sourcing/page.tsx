// import { fetchQueryData } from "@/utils/fetchQueryData";

import {
  Card,
  MixedWords,
  Section,
  OutroSection,
  Services,
} from "@/components";
import { JSX } from "react";

import { WhileInViewCard } from "@/components/WhileInViewCard";

const OurApproaches = () => {
  const ourApproaches = [
    {
      title: "Quality Sourcing",
      description:
        "We ensure you get the finest ingredients by connecting you with top suppliers who prioritize quality and freshness.",
    },
    {
      title: "Cost Efficiency",
      description:
        "Optimize your budget with strategic sourcing that balances cost and quality, helping you achieve the best value for your ingredients.",
    },
    {
      title: "Sustainability Focus",
      description:
        "Our consulting emphasizes sustainable sourcing practices, ensuring your kitchen supports environmental and ethical standards.",
    },
    {
      title: "Trend Analysis",
      description:
        "Stay ahead of the culinary curve by incorporating the latest food trends and ingredients into your menu, delighting your customers with innovative dishes.",
    },
  ];

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.6fr))] gap-4 justify-center">
      {ourApproaches.map((ourSolution: any, index: number) => {
        const { title, description } = ourSolution;

        const numBadge = `${index + 1}.`;

        const ourSolutionTitleProps = {
          attributes: {
            content: `<em>${title}</em>`,
          },
          className:
            "font-bold text-lg md:text-xl lg:text-2xl leading-8 md:leading-10",
          tag: "h3" as keyof JSX.IntrinsicElements,
        };

        return (
          <li key={`what-we-do-card-${index}`}>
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
                <MixedWords {...ourSolutionTitleProps} />
                <p className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                  {description}
                </p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

const services = [
  {
    serviceTitle: "Pub",
    serviceDescription:
      "Optimize your pub's supply chain for consistent quality.",
  },
  {
    serviceTitle: "Fine Dining Restaurant",
    serviceDescription:
      "Ensure premium ingredients for gourmet experiences.",
  },
  {
    serviceTitle: "Casual Dining Restaurant",
    serviceDescription:
      "Streamline supply for diverse and appealing menus.",
  },
  {
    serviceTitle: "Quick Service Restaurant",
    serviceDescription:
      "Boost efficiency with high-quality, quick-turn supplies.",
  },
  {
    serviceTitle: "Restaurant",
    serviceDescription:
      "Enhance overall operations with reliable materials.",
  },
  {
    serviceTitle: "Bistro",
    serviceDescription:
      "Curate unique offerings with specialized supplies.",
  },
  {
    serviceTitle: "Cafe",
    serviceDescription:
      "Support fresh, artisanal coffee and pastry options.",
  },
  {
    serviceTitle: "Bakery",
    serviceDescription:
      "Provide top-tier ingredients for delightful baked goods.",
  },
  {
    serviceTitle: "Kiosk",
    serviceDescription:
      "Ensure convenient access to essential supplies.",
  },
  {
    serviceTitle: "Food Truck",
    serviceDescription:
      "Equip your mobile kitchen for top-notch service.",
  },
];

export default async function MaterialSourcing() {
  const titleProps = {
    attributes: {
      content: `Expert <em>Food Items And Ingredients</em> Consulting`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Our Comprehensive Approach To <em>Materials Consulting</em>`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <MixedWords {...titleProps} />
          <p className="text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base">
            Elevate your culinary creations with our expert consulting services for food items and ingredients. We guide you in sourcing the best materials to enhance flavor, quality, and sustainability in your kitchen.
          </p>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Approach
          </h2>
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
            At Eatitude, our approach to materials consulting is comprehensive and tailored to meet your unique needs.
          </p>
        </div>
        <OurApproaches />
      </Section>
      <Services services={services} />
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...anotherTitleProps} />
          <p className="text-center leading-6 md:leading-7 max-w-4xl text-xs md:text-sm lg:text-base">
            At Eatitude, our comprehensive approach to materials consulting ensures that your food items and ingredients are of the highest quality.
          </p>
        </div>
        <div className="timeline max-w-2xl mt-4">
          <ul className="flex flex-col gap-4 lg:gap-8 relative">
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  1
                </span>
              </div>
              <aside className="max-w-lg mt-4">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Needs Assessment
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We begin by understanding your specific requirements and goals, tailoring our consulting to meet your unique needs.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  2
                </span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Supplier Identification
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Identify and connect with reputable suppliers who offer high-quality and sustainable food items and ingredients.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  3
                </span>
              </div>
              <aside className="max-w-lg mt-4">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Quality Assurance
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Implement rigorous quality checks and standards to ensure every ingredient meets your expectations and enhances your culinary offerings.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  4
                </span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Continuous Support
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Provide ongoing support and adjustments to your sourcing strategy, ensuring you continuously receive the best materials for your kitchen.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <OutroSection />
    </main>
  );
}
