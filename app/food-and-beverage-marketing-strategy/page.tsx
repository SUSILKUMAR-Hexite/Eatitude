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

const services = [
  {
    serviceTitle: "Pub",
    serviceDescription:
      "Increase footfall and customer engagement with targeted campaigns.",
  },
  {
    serviceTitle: "Fine Dining Restaurant",
    serviceDescription:
      "Elevate your brand's prestige and attract high-end clientele.",
  },
  {
    serviceTitle: "Casual Dining Restaurant",
    serviceDescription:
      "Boost customer loyalty and drive repeat business.",
  },
  {
    serviceTitle: "Quick Service Restaurant",
    serviceDescription:
      "Enhance visibility and streamline promotions for faster sales.",
  },
  {
    serviceTitle: "Restaurant",
    serviceDescription:
      "Improve brand recognition and attract diverse clientele.",
  },
  {
    serviceTitle: "Bistro",
    serviceDescription:
      "Highlight your unique ambiance to draw more guests.",
  },
  {
    serviceTitle: "Cafe",
    serviceDescription:
      "Create buzz around your offerings and increase daily visits.",
  },
  {
    serviceTitle: "Bakery",
    serviceDescription:
      "Promote specialty items and seasonal treats effectively.",
  },
  {
    serviceTitle: "Kiosk",
    serviceDescription:
      "Attract passing traffic with eye-catching promotions.",
  },
  {
    serviceTitle: "Food Truck",
    serviceDescription:
      "Maximize location-based promotions for greater reach.",
  },
];

const OurMarketingServices = () => {
  const ourMarkertingServices = [
    {
      title: "Digital Marketing",
      description:
        "We specialize in extending your brand's reach to a broader audience through tactics and digital marketing initiatives.",
    },
    {
      title: "Branding and Design",
      description:
        "We offer a comprehensive suite of branding and design services to help you establish a strong and memorable brand presence.",
    },
    {
      title: "Public Relation",
      description:
        "Elevate your restaurant's reputation with our PR services through events, promotions, and social media, positioning you as a leader.",
    },
    {
      title: "Offline Marketing",
      description:
        "Boost foot traffic and customer loyalty with event sponsorships, local ads, and campaigns, connecting you with your community.",
    },
  ];

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.6fr))] gap-4 justify-center">
      {ourMarkertingServices.map((ourService: any, index: number) => {
        const { title, description } = ourService;

        const numBadge = `${index + 1}.`;

        const ourServiceTitleProps = {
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
                <MixedWords {...ourServiceTitleProps} />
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

export default async function FoodAndBeverageMarketingStrategy() {
  const titleProps = {
    attributes: {
      content: `<em>Innovative F&B Marketing</em><br/>  Tactics To Spice Up Your Business`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Our <em>Restaurant Marketing</em> Plans`,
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
            Partnering with us will amplify your brand’s presence, expand your
            influence through strategic collaborations with influencers, and
            cultivate enduring customer loyalty, resulting in a formidable
            impact on your target audience.
          </p>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Dynamic Marketing Services
          </h2>
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
            Boost your food and beverage business with dynamic marketing
            strategies tailored to increase visibility, customer engagement, and
            sales growth.
          </p>
        </div>
        <OurMarketingServices />
      </Section>
      <Services services={services} />
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...anotherTitleProps} />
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
                    Market approach and analysis
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We analyze your target audience, market, competitors'
                    terrain, and current trends.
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
                    Strategic marketing plan development
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We develop complete marketing tactics that include digital and traditional marketing strategies.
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
                    Execute your marketing campaigns
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We could reach your target audience through social media promotions, email marketing, SEO optimization, and engaging local advertising.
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
                    Monitoring, evaluation, and optimization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We continuously monitor the performance of all marketing activities and campaigns using advanced analytics tools.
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
