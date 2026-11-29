// import { fetchQueryData } from "@/utils/fetchQueryData";

import { MixedWords, OutroSection, SectionHeading, Services } from "@/components";
import { EditorialSplit, Block, NumberedRows, PageHero, StepTrack, titleXL } from "@/components/service";
import { JSX } from "react";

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

const approaches = [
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

export default async function MachineryAndEquipment() {
  const titleProps = {
    attributes: {
      content: `Comprehensive <em>Kitchen Equipment</em><br/> Consulting For Your Culinary Success`,
    },
    className: titleXL,
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `Comprehensive <em>Kitchen Equipment Consultant</em><br/> Services for Optimal Efficiency`,
    },
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords {...titleProps} />
        <p className="max-w-2xl text-lead font-light text-text/80 text-pretty">
          We guide you in selecting and optimizing the best machinery to
          enhance your culinary operations, ensuring efficiency, quality, and
          profitability in your food and beverage business.
        </p>
      </PageHero>
      <EditorialSplit
        className="border-t border-line"
        heading={
          <SectionHeading>
            <h2 className="text-display-md">
              Our Customized Kitchen Equipment Solutions Approach
            </h2>
          </SectionHeading>
        }
      >
        <p className="text-lead font-light text-text/80 text-pretty lg:pt-16">
          At Eatitude, we believe that every kitchen is unique, and so are its
          needs. Our approach to kitchen equipment consulting is tailored to
          fit the specific requirements of your culinary operations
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
            Equipping your kitchen with the best tools and machinery is a
            crucial aspect of ensuring operational efficiency and delivering
            high-quality culinary experiences.
          </p>
        </SectionHeading>
        <StepTrack
          steps={[
            {
              title: "Initial Consultation",
              description:
                "We start with a comprehensive consultation to understand your specific kitchen needs, operational challenges, and culinary goals.",
            },
            {
              title: "Detailed Planning",
              description:
                "Based on the initial consultation, we develop a detailed plan that includes equipment specifications, layout designs, and budget considerations.",
            },
            {
              title: "Professional Installation",
              description:
                "Our team of experts handles the installation of your kitchen equipment, ensuring that everything is set up correctly and efficiently.",
            },
            {
              title: "Training and Support",
              description:
                "We provide thorough training for your staff on the new equipment, ensuring they can operate it effectively.",
            },
          ]}
        />
      </Block>
      <OutroSection />
    </main>
  );
}
