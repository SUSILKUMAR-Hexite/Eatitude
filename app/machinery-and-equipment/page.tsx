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

const OurSolutions = () => {
  const ourSolutions = [
    {
      title: "Needs Assessment",
      description:
        "We thoroughly assess your kitchen’s requirements to recommend the most suitable equipment that matches your operational goals and budget.",
    },
    {
      title: "Equipment Selection",
      description:
        "Our experts help you choose high-quality, durable kitchen equipment that enhances productivity and maintains food quality standards.",
    },
    {
      title: "Custom Solutions",
      description:
        "We provide tailored solutions to fit your unique kitchen layout and workflow, ensuring seamless integration and optimal performance.",
    },
    {
      title: "Ongoing Support",
      description:
        "Our commitment extends beyond installation, offering continuous support and maintenance services to keep your kitchen running smoothly.",
    },
  ];

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.6fr))] gap-4 justify-center">
      {ourSolutions.map((ourSolution: any, index: number) => {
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
      "Boost efficiency with durable and specialized bar equipment.",
  },
  {
    serviceTitle: "Fine Dining Restaurant",
    serviceDescription:
      "Enhance service with premium, high-performance kitchen tools.",
  },
  {
    serviceTitle: "Casual Dining Restaurant",
    serviceDescription:
      "Optimize kitchen workflow with versatile, reliable equipment.",
  },
  {
    serviceTitle: "Quick Service Restaurant",
    serviceDescription:
      "Speed up service with efficient, fast-cooking appliances.",
  },
  {
    serviceTitle: "Restaurant",
    serviceDescription:
      "Elevate operations with a full range of commercial-grade tools.",
  },
  {
    serviceTitle: "Bistro",
    serviceDescription:
      "Improve service with compact, efficient kitchen solutions.",
  },
  {
    serviceTitle: "Cafe",
    serviceDescription:
      "Streamline preparation with specialized coffee and pastry equipment.",
  },
  {
    serviceTitle: "Bakery",
    serviceDescription:
      "Ensure consistency with top-tier baking ovens and mixers.",
  },
  {
    serviceTitle: "Kiosk",
    serviceDescription:
      "Maximize space with compact, multi-functional equipment.",
  },
  {
    serviceTitle: "Food Truck",
    serviceDescription:
      "Equip your mobile kitchen with efficient, portable tools.",
  },
];

export default async function MachineryAndEquipment() {
  const titleProps = {
    attributes: {
      content: `Comprehensive <em>Kitchen Equipment</em><br/> Consulting For Your Culinary Success`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Comprehensive <em>Kitchen Equipment Consultant</em><br/> Services for Optimal Efficiency`,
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
            We guide you in selecting and optimizing the best machinery to
            enhance your culinary operations, ensuring efficiency, quality, and
            profitability in your food and beverage business.
          </p>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Customized Kitchen Equipment Solutions Approach
          </h2>
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
            At Eatitude, we believe that every kitchen is unique, and so are its
            needs. Our approach to kitchen equipment consulting is tailored to
            fit the specific requirements of your culinary operations
          </p>
        </div>
        <OurSolutions />
      </Section>
      <Services services={services} />
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...anotherTitleProps} />
          <p className="text-center leading-6 md:leading-7 max-w-4xl text-xs md:text-sm lg:text-base">
            Equipping your kitchen with the best tools and machinery is a
            crucial aspect of ensuring operational efficiency and delivering
            high-quality culinary experiences.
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
                    Initial Consultation
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We start with a comprehensive consultation to understand
                    your specific kitchen needs, operational challenges, and
                    culinary goals.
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
                    Detailed Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Based on the initial consultation, we develop a detailed
                    plan that includes equipment specifications, layout designs,
                    and budget considerations.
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
                    Professional Installation
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Our team of experts handles the installation of your kitchen
                    equipment, ensuring that everything is set up correctly and
                    efficiently.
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
                    Training and Support
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    We provide thorough training for your staff on the new
                    equipment, ensuring they can operate it effectively.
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
