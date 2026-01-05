// import { fetchQueryData } from "@/utils/fetchQueryData";

import { Card, MixedWords, Section, Services } from "@/components";
import { WhileInViewCard } from "@/components/WhileInViewCard";
import { JSX } from "react";
import "./page.css";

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
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.6fr))] gap-4 justify-center">
      {ourApproaches.map((ourApproach: any, index: number) => {
        const { ourApproachTitle, ourApproachDescription } = ourApproach;

        const numBadge = `${index + 1}.`;

        const ourApproachTitleProps = {
          attributes: {
            content: `<em>${ourApproachTitle}</em>`,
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
                <MixedWords {...ourApproachTitleProps} />
                <p className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                  {ourApproachDescription}
                </p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

export default async function MenuInnovationStrategy() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  const titleProps = {
    attributes: {
      content: `<em>Master Your Menu</em> With Eatitude's<br/> Expert Planning Services`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `<em>Our Menu</em> Planning Process`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  const anotherSubtitleProps = {
    attributes: {
      content: `<mark>&nbsp;Step-by-Step&nbsp;</mark>&nbsp; to Menu Excellence`,
    },
    className: "text-sm md:text-base lg:text-lg text-center font-extralight",
    tag: "p" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...titleProps} />
          <p className="text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base">
            Unlock the full potential of your restaurant with Eatitude's bespoke
            menu planning services.
          </p>
        </div>
      </Section>
      <Section animate={false} className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Approach
          </h2>
        </div>
        <div className="max-w-4xl">
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
            We believe every great menu tells a story. Our approach combines
            strategic analysis, creative innovation, and operational
            practicality to ensure your menu not only looks good but performs
            well.
          </p>
        </div>
        <OurApproachBody />
      </Section>

      <Services />
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...anotherTitleProps} />
          <MixedWords {...anotherSubtitleProps} />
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
                    Menu Conceptualization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Develop innovative menu concepts that align with the
                    restaurant's vision and engage the target audience.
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
                    Recipe Development
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Craft and refine recipes, balancing flavors, textures, and
                    scalability for consistent restaurant operations.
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
                    Menu Engineering
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Optimize menu placement and pricing to boost profits, using
                    data and psychology to highlight key items.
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
                    Menu Rollout
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Introduce new menus, gather feedback, and refine offerings
                    to enhance the dining experience continuously.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
    </main>
  );
}
