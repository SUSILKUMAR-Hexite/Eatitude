import { webPageSchema } from "@/utils/schema";
import { DESCRIPTION, PATH, TITLE } from "./layout";
import { Accordion, MixedWords, SectionHeading } from "@/components";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/utils/schema";
import { Block, NumberedRows, PageHero, StepTrack, type RowItem, titleXL } from "@/components/service";
import { Stagger } from "@/components/motion/Stagger";
import { JSX } from "react";

/** Numbered rows used by the service pages (restaurant, café). */
export const ServicesRenderer = ({ services }: { services: RowItem[] }) => <NumberedRows services={services} />;

const ArrowIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="row-arrow h-7 w-7 shrink-0 md:h-9 md:w-9">
    <path d="M5 19 19 5m0 0H9m10 0v10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Large hoverable index rows: the description and arrow reveal on hover (always visible on touch). */
const IndexRows = ({ services }: { services: RowItem[] }) => (
  <Stagger as="ul" className="w-full border-t border-line">
    {services.map((service, index: number) => {
      const { title, description, link } = service;

      const numBadge = `${index + 1}.`;

      const serviceTitleProps = {
        attributes: {
          content: `<em>${title}</em>`,
        },
        className: "text-display-sm font-semibold md:text-display-md",
        tag: "h3" as keyof JSX.IntrinsicElements,
        ...(link && { href: link }),
      };

      return (
        <li key={`what-we-do-card-${index}`} className="index-row hover-row border-b border-line">
          <div className="grid grid-cols-[2.5rem_1fr_auto] items-start gap-3 py-7 md:grid-cols-[5rem_1fr_auto] md:py-9">
            <span className="pt-2 text-sm font-semibold tabular-nums tracking-[0.12em] text-line-strong">
              {numBadge}
            </span>
            <div className="min-w-0">
              <MixedWords {...serviceTitleProps} />
              {description && (
                <div className="index-row-desc">
                  <div>
                    <p
                      className="max-w-2xl pt-3 text-sm font-light leading-6 text-muted md:text-base md:leading-7"
                      dangerouslySetInnerHTML={{ __html: description }}
                    />
                  </div>
                </div>
              )}
            </div>
            <ArrowIcon />
          </div>
        </li>
      );
    })}
  </Stagger>
);

const accordionData = [
  {
    label: "What services does Eatitude offer for restaurants and food businesses?",
    desc: "Eatitude provides professional restaurant consulting services including concept development, menu planning, operational setup, cost control, branding strategy, and business growth consulting for restaurants, cafés, cloud kitchens, and hospitality brands."
  },
  {
    label: "Who can benefit from Eatitude’s food and beverage consulting services?",
    desc: "Our consulting services are designed for entrepreneurs, restaurant owners, café operators, hotel F&B teams, and cloud kitchen businesses who want to launch, optimize, or scale their food and beverage operations."
  },
  {
    label: "Can Eatitude help start a new restaurant or café from scratch?",
    desc: "<b>Yes.</b> Eatitude offers end-to-end restaurant startup consulting, guiding clients from concept development and business planning to menu design, kitchen setup, branding, and operational launch."
  },
  {
    label: "How does Eatitude help improve restaurant profitability?",
    desc: "We analyze operational workflows, food costs, supplier management, and menu pricing strategies to reduce expenses and increase profit margins while maintaining quality and customer experience."
  },
  {
    label: "Do you provide consulting for cloud kitchens and delivery-only brands?",
    desc: "<b>Yes.</b> Eatitude specializes in consulting for cloud kitchens and delivery-focused food brands, helping with concept positioning, menu engineering, delivery platform optimization, and scalable operations."
  },
  {
    label: "What makes Eatitude different from other restaurant consultants?",
    desc: "Eatitude combines industry expertise, practical operational knowledge, and strategic business planning to deliver customized solutions that help food businesses grow sustainably and competitively."
  },
  {
    label: "Do you offer menu development and menu engineering services?",
    desc: "<b>Yes.</b> Our team helps design profitable menus, optimize pricing strategies, and create dishes that balance customer demand, operational efficiency, and food cost management."
  },
  {
    label: "How can I get started with Eatitude’s consulting services?",
    desc: "You can contact Eatitude through our website to schedule a consultation. Our team will understand your business goals and recommend the right consulting strategy for your restaurant or food business."
  },
  {
    label: "Why would a restaurant or food business owner need a consultant?",
    desc: "Running a restaurant, café, cloud kitchen, or hospitality brand comes with unique challenges. A business consultant provides <b>expert guidance, industry insights, and practical solutions</b> to help you grow efficiently and profitably. From optimizing operations and reducing costs to improving customer experience or launching a new concept, a consultant gives you the <b>perspective and expertise</b> to make informed decisions and achieve sustainable success."
  },
  {
    label: "What skills does a business consultant have?",
    desc: "At Eatitude, our consultants combine analytical thinking, strategic planning, and industry knowledge to deliver actionable solutions. Key skills include:",
    lists: [
      { label: "<b>Analytical Expertise:</b> Assessing business performance and identifying opportunities." },
      { label: "<b>Strategic Thinking:</b> Designing growth strategies tailored to your goals and market trends." },
      { label: "<b>Industry Knowledge:</b> Deep understanding of restaurants, cafés, hotels, and cloud kitchens." },
      { label: "<b>Communication & Coaching:</b> Guiding your team and explaining strategies clearly for smooth implementation." },
      { label: "<b>Project Management:</b> Ensuring timely execution of plans while maximizing resources." },
      { label: "<b>Adaptability:</b> Customizing solutions to meet your unique business needs." }
    ],
  },
  {
    label: "How does Eatitude help my business?",
    desc: "We don’t just offer advice — we act as a <b>trusted guide</b> to scale your food and hospitality business successfully, helping you implement strategies that deliver measurable results."
  },
];

export default async function Services() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <JsonLd data={webPageSchema("CollectionPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />
      <PageHero>
        <MixedWords
          attributes={{
            content: `Restaurant & Food <em>Business Consulting Services</em>`,
          }}
          className={titleXL}
          tag="h1"
        />
        <MixedWords
          attributes={{
            content: `At <b>Eatitude</b>, we offer expert <b>food and beverage consultant services</b> for restaurants, cafés, cloud kitchens, hotels, and hospitality brands. Our team delivers <b>strategic consulting and business strategy solutions</b> to help food businesses launch, grow, and scale successfully. Through smart planning and industry expertise, we optimize operations, menus, and brand positioning. Our <b>cost optimization strategies</b> help improve profitability while building sustainable and scalable F&B businesses.`,
          }}
          className="max-w-3xl text-base font-light leading-7 text-text/80 text-pretty md:text-lg md:leading-8"
        />
      </PageHero>
      <Block border>
        <SectionHeading>
          <MixedWords
            attributes={{ content: `Our <em>Expert Consulting</em> Services` }}
            className="!max-w-none text-display-lg font-bold text-text"
          />
          <p>
            Helping your food and hospitality business succeed with tailored
            consulting solution solutions.
          </p>
        </SectionHeading>
        <StepTrack
          steps={[
            { title: "Core Consulting Services" },
            { title: "Specialized Consulting Services" },
            { title: "Industry-Specific Consulting" },
          ]}
        />
      </Block>
      <Block border>
        <SectionHeading>
          <h2>
            Core Consulting Services
          </h2>
        </SectionHeading>
        <IndexRows
          services={[
                {
                  title: "Restaurant Consulting Services",
                  link: '/services/restaurant-consulting',
                  description:
                    "Strategic guidance for launching and scaling successful restaurants.<br/> We help streamline operations, improve profitability, and build strong restaurant brands.",
                },
                {
                  title: "Café Consulting Services",
                  link: '/services/cafe-consulting',
                  description:
                    "End-to-end consulting for specialty cafés and coffee concepts.<br/> We assist with café setup, menu planning, workflow design, and brand identity.",
                },
                {
                  title: "Cloud Kitchen Consulting",
                  link: '/services/cloud-kitchen-consulting',
                  description:
                    "Build profitable delivery-focused kitchen models with optimized operations.<br/> Our consulting covers kitchen setup, delivery strategy, menu design, and cost control.",
                },
                {
                  title: "QSR Consulting",
                  link: '/services/qsr-consulting',
                  description:
                    "Develop efficient and scalable quick service restaurant models.<br/> We focus on speed of service, standardized operations, and franchise-ready systems.",
                },
                {
                  title: "Food & Beverage Business Consulting",
                  link: '/services/food-beverage-business-consulting',
                  description:
                    "Comprehensive consulting for all types of F&B ventures. <br/>We help entrepreneurs develop strategies for growth, branding, and operational success.",
                },
                {
                  title: "Hospitality Consulting (F&B-Focused)",
                  link: '/services/hospitality-consulting',
                  description:
                    "Expert advisory services for hospitality businesses with a strong F&B component. <br/>We optimize dining concepts, guest experiences, and revenue opportunities.",
                },
              ]}
        />
      </Block>
      <Block border>
        <SectionHeading>
          <h2>
            Specialized Consulting
          </h2>
        </SectionHeading>
        <IndexRows
          services={[
                {
                  title: "Restaurant Concept Development",
                  description:
                    "Transform ideas into compelling restaurant concepts.<br/> We design unique themes, dining experiences, and brand stories that attract customers.",
                },
                {
                  title: "Menu Engineering & Menu Optimization",
                  description:
                    "Create profitable and well-balanced menus that drive sales.<br/> We analyze pricing, food costs, and menu psychology to maximize profitability.",
                },
                {
                  title: "Kitchen Planning & Equipment Layout",
                  description:
                    "Design efficient kitchens that support smooth restaurant operations.<br/> We plan layouts, workflows, and equipment selection for productivity and compliance.",
                },
                {
                  title: "F&B Brand Strategy & Positioning",
                  description:
                    "Build strong and memorable food brands that stand out in the market.<br/> We define brand voice, positioning, and marketing strategies for long-term success.",
                },
                {
                  title: "Food Costing & Profitability Consulting",
                  description:
                    "Control food costs while maintaining quality and consistency.<br/> We develop pricing strategies, costing systems, and profitability frameworks.",
                },
                {
                  title: "SOP Development for Restaurants",
                  description:
                    "Create standardized operating procedures for consistent performance.<br/> Our SOP frameworks help maintain quality, efficiency, and staff accountability.",
                },
                {
                  title: "Staff Training & Operations Consulting",
                  description:
                    "Train restaurant teams for operational excellence and service quality.<br/> We develop training modules, management systems, and performance standards.",
                },
                {
                  title: "Vendor Sourcing & Supply Chain Consulting",
                  description:
                    "Connect your business with reliable vendors and supply partners.<br/> We streamline procurement systems to reduce costs and improve supply consistency.",
                },
                {
                  title: "Restaurant Turnaround Consulting",
                  description:
                    "Revitalize underperforming restaurants with strategic improvements.<br/> We analyze operations, optimize menus, and rebuild profitable business models.",
                },
                {
                  title: "Franchise Development Consulting",
                  description:
                    "Prepare restaurant brands for successful franchise expansion.<br/> We develop franchise systems, manuals, and scalable business frameworks.",
                },
              ]}
        />
      </Block>
      <Block border>
        <SectionHeading>
          <h2>
            Industry-Specific Consulting
          </h2>
        </SectionHeading>
        <IndexRows
          services={[
                {
                  title: "Luxury Dining Consulting",
                  description:
                    "Create exceptional fine dining experiences with premium positioning.<br/> We focus on service standards, culinary direction, and guest experience design.",
                },
                {
                  title: "Casual Dining Restaurant Consulting",
                  description:
                    "Develop engaging casual dining concepts with strong operational models.<br/> We help balance customer experience, menu appeal, and operational efficiency.",
                },
                {
                  title: "Bakery & Dessert Consulting",
                  description:
                    "Launch or optimize bakery and dessert brands with profitable menus.<br/> We assist with product development, pricing, and bakery production systems.",
                },
                {
                  title: "Bar & Beverage Program Consulting",
                  description:
                    "Design innovative beverage programs that enhance guest experience.<br/> We create cocktail menus, bar workflows, and beverage profitability strategies.",
                },
                {
                  title: "Hotel F&B Consulting",
                  description:
                    "Strengthen hotel dining concepts and F&B revenue streams.<br/> We optimize restaurant operations, banquet services, and guest dining experiences.",
                }
              ]}
        />
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-4">
          <h2>
            FAQ
          </h2>
        </SectionHeading>
        <div className="lg:col-span-8">
          <JsonLd data={faqSchema(accordionData)} />
          <Accordion accordionData={accordionData}/>
        </div>
      </Block>
    </main>
  );
}
