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
      title: "Operational Efficiency",
      description:
        "We streamline processes to ensure smooth operations and increase overall efficiency, making every service seamless.",
    },
    {
      title: "Financial Planning",
      description:
        "We develop strong financial strategies to maximize profits, control costs, and ensure long-term sustainability.",
    },
    {
      title: "Customer Experience",
      description:
        "We enhance service quality to boost customer satisfaction and encourage repeat business, creating loyal patrons.",
    },
    {
      title: "Team Training",
      description:
        "We empower your staff with training programs that foster skill development and motivation, ensuring exceptional service.",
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
      "Our strategies help pubs enhance ambiance, boost sales, and build a loyal customer base.",
  },
  {
    serviceTitle: "Fine Dining Restaurant",
    serviceDescription:
      "Elevate service standards and refine operational processes for a premium dining experience.",
  },
  {
    serviceTitle: "Casual Dining Restaurant",
    serviceDescription:
      "Implement effective strategies to enhance guest satisfaction and increase table turnover.",
  },
  {
    serviceTitle: "Quick Service Restaurant",
    serviceDescription:
      "Improve speed and efficiency to meet high customer demands and streamline service delivery.",
  },
  {
    serviceTitle: "Restaurant",
    serviceDescription:
      "Comprehensive solutions to improve all aspects of your restaurant, from operations to customer service.",
  },
  {
    serviceTitle: "Bistro",
    serviceDescription:
      "Enhance the cozy charm of your bistro with efficient management and unique customer experiences.",
  },
  {
    serviceTitle: "Cafe",
    serviceDescription:
      "Boost your cafe's appeal with our strategies for superior service, ambiance, and menu offerings.",
  },
  {
    serviceTitle: "Bakery",
    serviceDescription:
      "We help bakeries streamline operations, maintain quality, and attract more customers with delectable offerings.",
  },
  {
    serviceTitle: "Kiosk",
    serviceDescription:
      "Optimize kiosk operations to maximize visibility and attract a diverse clientele.",
  },
  {
    serviceTitle: "Food Truck",
    serviceDescription:
      "We manage food truck logistics and menu planning for memorable culinary experiences on the go.",
  },
];

export default async function ManagementConsulting() {
  const titleProps = {
    attributes: {
      content: `Elevate Your F&B; Business With<br/> An <em>Expert Management Consulting</em> Solution`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Our <em>Management Consulting</em> Process`,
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
            We specialize in guiding restaurants and food service businesses to enhance operations and increase profitability.
          </p>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Management Consulting Approach
          </h2>
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
            Our approach combines strategic analysis, innovative solutions, and practical implementation to ensure your restaurant excels in every aspect.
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
            Step-by-Step to Operational Excellence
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
                    Operational Analysis
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Evaluate current processes to identify inefficiencies and opportunities for improvement.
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
                    Strategic Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Develop tailored strategies to optimize financial performance and streamline operations.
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
                    Implementation Support
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Assist in executing plans, ensuring smooth transitions and effective adoption of new practices.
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
                    Ongoing Evaluation
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Monitor progress and refine strategies based on performance metrics to ensure sustained success.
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
