// import { fetchQueryData } from "@/utils/fetchQueryData";

import { MixedWords, SectionHeading, Services } from "@/components";
import { Block, EditorialSplit, NumberedRows, PageHero, StepTrack, titleXL } from "@/components/service";
import { JSX } from "react";

const OurApproachBody = () => {
  const ourApproaches = [
    {
      ourApproachTitle: "Menu Design",
      ourApproachDescription:
        "We design visually appealing and easy-to-navigate menus, enhancing the dining experience from the start.",
    },
    {
      ourApproachTitle: "Pricing Strategy",
      ourApproachDescription:
        "Our pricing strategy ensures quality and affordability, offering exceptional value without compromising taste.",
    },
    {
      ourApproachTitle: "Dish Description",
      ourApproachDescription:
        "We provide detailed descriptions and allergen info, helping customers choose dishes that suit their needs.",
    },
    {
      ourApproachTitle: "Menu Test",
      ourApproachDescription:
        "We test and refine our menu regularly based on customer feedback and trends to exceed expectations.",
    },
  ];

  return (
    <NumberedRows
      columns={2}
      services={ourApproaches.map(({ ourApproachTitle, ourApproachDescription }) => ({
        title: ourApproachTitle,
        description: ourApproachDescription,
      }))}
    />
  );
};

export default async function MenuInnovationStrategy() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  const titleProps = {
    attributes: {
      content: `<em>Master Your Menu</em> With Eatitude's<br/> Expert Planning Services`,
    },
    className: titleXL,
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `<em>Our Menu</em> Planning Process`,
    },
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  const anotherSubtitleProps = {
    attributes: {
      content: `<mark>&nbsp;Step-by-Step&nbsp;</mark>&nbsp; to Menu Excellence`,
    },
    tag: "p" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
        <p className="max-w-2xl text-lead font-light text-text/80 text-pretty">
          Unlock the full potential of your restaurant with Eatitude&apos;s bespoke
          menu planning services.
        </p>
      </PageHero>
      <EditorialSplit
        className="border-t border-line"
        heading={
          <SectionHeading>
            <h2>
              Our Approach
            </h2>
          </SectionHeading>
        }
      >
        <p className="text-lead font-light text-text/80 text-pretty lg:pt-16">
          We believe every great menu tells a story. Our approach combines
          strategic analysis, creative innovation, and operational
          practicality to ensure your menu not only looks good but performs
          well.
        </p>
      </EditorialSplit>
      <section className="relative w-full pb-20 md:pb-28">
        <div className="container-x">
          <OurApproachBody />
        </div>
      </section>
      <Services />
      <Block border>
        <SectionHeading>
          <MixedWords {...anotherTitleProps} />
          <MixedWords {...anotherSubtitleProps} />
        </SectionHeading>
        <StepTrack
          steps={[
            {
              title: "Menu Conceptualization",
              description:
                "Develop innovative menu concepts that align with the restaurant's vision and engage the target audience.",
            },
            {
              title: "Recipe Development",
              description:
                "Craft and refine recipes, balancing flavors, textures, and scalability for consistent restaurant operations.",
            },
            {
              title: "Menu Engineering",
              description:
                "Optimize menu placement and pricing to boost profits, using data and psychology to highlight key items.",
            },
            {
              title: "Menu Rollout",
              description:
                "Introduce new menus, gather feedback, and refine offerings to enhance the dining experience continuously.",
            },
          ]}
        />
      </Block>
    </main>
  );
}
