// import { fetchQueryData } from "@/utils/fetchQueryData";

import { MixedWords, OutroSection, SectionHeading, Services } from "@/components";
import { EditorialSplit, Block, NumberedRows, PageHero, StepTrack, titleXL } from "@/components/service";
import { JSX } from "react";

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

const approaches = [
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

export default async function MaterialSourcing() {
  const titleProps = {
    attributes: {
      content: `Expert <em>Food Items And Ingredients</em> Consulting`,
    },
    className: titleXL,
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Our Comprehensive Approach To <em>Materials Consulting</em>`,
    },
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
        <p className="max-w-2xl text-lead font-light text-text/80 text-pretty">
          Elevate your culinary creations with our expert consulting services for food items and ingredients. We guide you in sourcing the best materials to enhance flavor, quality, and sustainability in your kitchen.
        </p>
      </PageHero>
      <EditorialSplit
        className="border-t border-line"
        heading={
          <SectionHeading>
            <h2 className="text-display-md">
              Our Approach
            </h2>
          </SectionHeading>
        }
      >
        <p className="text-lead font-light text-text/80 text-pretty lg:pt-16">
          At Eatitude, our approach to materials consulting is comprehensive and tailored to meet your unique needs.
        </p>
      </EditorialSplit>
      <section className="relative w-full pb-20 md:pb-28">
        <div className="container-x">
          <NumberedRows columns={2} services={approaches} />
        </div>
      </section>
      <Services services={services} />
      <Block border>
        <SectionHeading>
          <MixedWords {...anotherTitleProps} />
          <p>
            At Eatitude, our comprehensive approach to materials consulting ensures that your food items and ingredients are of the highest quality.
          </p>
        </SectionHeading>
        <StepTrack
          steps={[
            {
              title: "Needs Assessment",
              description:
                "We begin by understanding your specific requirements and goals, tailoring our consulting to meet your unique needs.",
            },
            {
              title: "Supplier Identification",
              description:
                "Identify and connect with reputable suppliers who offer high-quality and sustainable food items and ingredients.",
            },
            {
              title: "Quality Assurance",
              description:
                "Implement rigorous quality checks and standards to ensure every ingredient meets your expectations and enhances your culinary offerings.",
            },
            {
              title: "Continuous Support",
              description:
                "Provide ongoing support and adjustments to your sourcing strategy, ensuring you continuously receive the best materials for your kitchen.",
            },
          ]}
        />
      </Block>
      <OutroSection />
    </main>
  );
}
