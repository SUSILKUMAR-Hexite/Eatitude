import { MixedWords, CTA, SectionHeading, FramedPanel } from "@/components";
import { Block, NumberedRows, PageHero, StepTrack, bodyText, titleXL } from "@/components/service";

export default async function QSRConsulting() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords
          attributes={{
            content: `Build a <em>Fast, Efficient & Scalable QSR</em>`,
          }}
          className={titleXL}
          tag="h1"
        />
        <p className={`${bodyText} max-w-2xl`}>
          Launch and grow a high-performance quick service restaurant with expert consulting. We help you design systems that deliver speed, consistency, and profitability under pressure.
        </p>
      </PageHero>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{ content: `Why <em>QSR Businesses Struggle</em>` }}
            tag="h2"
          />
          <p>
            Many QSRs face operational challenges not because of demand, but due to lack of structure.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
            label="Common issues:"
            services={[
              {
                title: "Overcomplicated menus slowing down service",
              },
              {
                title: "Inefficient kitchen workflow",
              },
              {
                title: "Inconsistent food quality",
              },
              {
                title: "Poor staff coordination",
              },
              {
                title: "Weak cost control",
              },
            ]}
          />
          <p className={bodyText}>
            Without the right systems, speed drops, errors increase, and customer satisfaction declines.
          </p>
        </div>
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{
              content: `What Is <em>QSR Consulting?</em>`,
            }}
            tag="h2"
          />
          <p>
            QSR consulting focuses on building structured, speed-driven systems that ensure consistent performance.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
            label="We focus on:"
            services={[
              {
                title: "Fast and efficient operations",
              },
              {
                title: "Simplified, high-performance menus",
              },
              {
                title: "Consistency in quality and service",
              },
              {
                title: "Cost control and margin optimization",
              },
              {
                title: "Scalable business models",
              },
            ]}
          />
        </div>
      </Block>
      <Block border>
        <SectionHeading>
          <h2>
            Our Services
          </h2>
        </SectionHeading>
        <StepTrack
          steps={[
            {
              "title": "Menu Simplification & Optimization",
              "description": "Design focused menus that improve speed, reduce complexity, and increase order volume."
            },
            {
              "title": "Kitchen Workflow Optimization",
              "description": "Create structured setups that eliminate bottlenecks and improve service time."
            },
            {
              "title": "Standardization & SOP Development",
              "description": "Implement clear processes to ensure consistency across every order."
            },
            {
              "title": "Staff Training & Coordination",
              "description": "Train teams to work efficiently under pressure with clear roles and responsibilities."
            },
            {
              "title": "Cost Control & Profit Planning",
              "description": "Optimize pricing, manage food costs, and reduce waste to improve margins."
            }
          ]}
        />
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <h2>Why You Need Expert QSR Consulting?</h2>
          <p>
            QSR businesses operate in high-pressure environments where every second matters.
          </p>
          <p>
            Without structured systems, maintaining speed and consistency becomes difficult, directly impacting revenue and customer experience.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
            label="Who This Is For?"
            services={[
              {
                title: "Entrepreneurs entering the fast-food space",
              },
              {
                title: "Restaurants shifting to a QSR model",
              },
              {
                title: "Brands planning multiple outlets",
              },
              {
                title: "Investors building scalable food concepts",
              },
            ]}
          />
        </div>
      </Block>
      <section className="relative w-full py-20 md:py-28">
        <div className="container-x">
          <FramedPanel className="flex flex-col items-center text-center">
            <SectionHeading center>
              <MixedWords
                attributes={{
                  content: `Build a <em>QSR That Performs Under Pressure</em>`,
                }}
                tag="h2"
              />
              <p>
                Don’t just focus on speed — build systems that sustain it.
              </p>
              <p>
                Create a QSR model that is efficient, consistent, and ready to scale.
              </p>
            </SectionHeading>
            <CTA
              attributes={{
                content: '<a href="/contact"><span>Book Your Consultation Now</span></a>',
              }}
              className="mt-10 whitespace-nowrap"
            />
          </FramedPanel>
        </div>
      </section>
    </main>
  );
}
