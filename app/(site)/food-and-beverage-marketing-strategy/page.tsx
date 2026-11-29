// import { fetchQueryData } from "@/utils/fetchQueryData";

import { MixedWords, OutroSection, SectionHeading, Services } from "@/components";
import { EditorialSplit, Block, NumberedRows, PageHero, StepTrack, titleXL } from "@/components/service";
import { JSX } from "react";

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

const approaches = [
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

export default async function FoodAndBeverageMarketingStrategy() {
  const titleProps = {
    attributes: {
      content: `<em>Innovative F&B Marketing</em><br/>  Tactics To Spice Up Your Business`,
    },
    className: titleXL,
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Our <em>Restaurant Marketing</em> Plans`,
    },
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
        <p className="max-w-2xl text-lead font-light text-text/80 text-pretty">
          Partnering with us will amplify your brand’s presence, expand your
          influence through strategic collaborations with influencers, and
          cultivate enduring customer loyalty, resulting in a formidable
          impact on your target audience.
        </p>
      </PageHero>
      <EditorialSplit
        className="border-t border-line"
        heading={
          <SectionHeading>
            <h2 className="text-display-md">
              Our Dynamic Marketing Services
            </h2>
          </SectionHeading>
        }
      >
        <p className="text-lead font-light text-text/80 text-pretty lg:pt-16">
          Boost your food and beverage business with dynamic marketing
          strategies tailored to increase visibility, customer engagement, and
          sales growth.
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
        </SectionHeading>
        <StepTrack
          steps={[
            {
              title: "Market approach and analysis",
              description:
                "We analyze your target audience, market, competitors' terrain, and current trends.",
            },
            {
              title: "Strategic marketing plan development",
              description:
                "We develop complete marketing tactics that include digital and traditional marketing strategies.",
            },
            {
              title: "Execute your marketing campaigns",
              description:
                "We could reach your target audience through social media promotions, email marketing, SEO optimization, and engaging local advertising.",
            },
            {
              title: "Monitoring, evaluation, and optimization",
              description:
                "We continuously monitor the performance of all marketing activities and campaigns using advanced analytics tools.",
            },
          ]}
        />
      </Block>
      <OutroSection />
    </main>
  );
}
