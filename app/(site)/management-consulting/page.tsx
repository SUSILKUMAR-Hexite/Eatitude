// import { fetchQueryData } from "@/utils/fetchQueryData";

import { MixedWords, OutroSection, SectionHeading, Services } from "@/components";
import { EditorialSplit, Block, NumberedRows, PageHero, StepTrack, titleXL } from "@/components/service";
import { JSX } from "react";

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

const approaches = [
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

export default async function ManagementConsulting() {
  const titleProps = {
    attributes: {
      content: `Elevate Your F&B; Business With<br/> An <em>Expert Management Consulting</em> Solution`,
    },
    className: titleXL,
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Our <em>Management Consulting</em> Process`,
    },
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
        <p className="max-w-2xl text-lead font-light text-text/80 text-pretty">
          We specialize in guiding restaurants and food service businesses to enhance operations and increase profitability.
        </p>
      </PageHero>
      <EditorialSplit
        className="border-t border-line"
        heading={
          <SectionHeading>
            <h2 className="text-display-md">
              Our Management Consulting Approach
            </h2>
          </SectionHeading>
        }
      >
        <p className="text-lead font-light text-text/80 text-pretty lg:pt-16">
          Our approach combines strategic analysis, innovative solutions, and practical implementation to ensure your restaurant excels in every aspect.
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
            Step-by-Step to Operational Excellence
          </p>
        </SectionHeading>
        <StepTrack
          steps={[
            {
              title: "Operational Analysis",
              description:
                "Evaluate current processes to identify inefficiencies and opportunities for improvement.",
            },
            {
              title: "Strategic Planning",
              description:
                "Develop tailored strategies to optimize financial performance and streamline operations.",
            },
            {
              title: "Implementation Support",
              description:
                "Assist in executing plans, ensuring smooth transitions and effective adoption of new practices.",
            },
            {
              title: "Ongoing Evaluation",
              description:
                "Monitor progress and refine strategies based on performance metrics to ensure sustained success.",
            },
          ]}
        />
      </Block>
      <OutroSection />
    </main>
  );
}
