import { MixedWords, Section, CTA } from "@/components";
import { WhileInViewCard } from "@/components/WhileInViewCard";
import { ListsRenderer } from "@/components/ListsRenderer";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg text-pretty";

export default async function QSRConsulting() {
  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <MixedWords
            attributes={{
              content: `Build a <em>Fast, Efficient & Scalable QSR</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h1"
          />
          <p className={`${primaryTextClass} text-center`}>
            Launch and grow a high-performance quick service restaurant with expert consulting. We help you design systems that deliver speed, consistency, and profitability under pressure.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{ content: `Why <em>QSR Businesses Struggle</em>` }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            Many QSRs face operational challenges not because of demand, but due to lack of structure.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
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
          <p className={primaryTextClass}>
            Without the right systems, speed drops, errors increase, and customer satisfaction declines.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{
              content: `What Is <em>QSR Consulting?</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            QSR consulting focuses on building structured, speed-driven systems that ensure consistent performance.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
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
      </Section>
      <Section className="py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Services
          </h2>
        </div>
        <div className="timeline max-w-2xl mt-4">
          <ul className="flex flex-col gap-4 lg:gap-8 relative">
            <li className="grid gap-4 lg:gap-6 lg:min-h-[120px]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  1
                </span>
              </div>
              <aside className="max-w-lg mt-4">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Menu Simplification & Optimization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Design focused menus that improve speed, reduce complexity, and increase order volume.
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
                    Kitchen Workflow Optimization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Create structured setups that eliminate bottlenecks and improve service time.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[120px]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  3
                </span>
              </div>
              <aside className="max-w-lg mt-4">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Standardization & SOP Development
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Implement clear processes to ensure consistency across every order.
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
                    Staff Training & Coordination
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Train teams to work efficiently under pressure with clear roles and responsibilities.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  5
                </span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Cost Control & Profit Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Optimize pricing, manage food costs, and reduce waste to improve margins.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">Why You Need Expert QSR Consulting?</h2>
          <p className={`${primaryTextClass} text-center`}>
            QSR businesses operate in high-pressure environments where every second matters.
          </p>
          <p className={`${primaryTextClass} text-center`}>
            Without structured systems, maintaining speed and consistency becomes difficult, directly impacting revenue and customer experience.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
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
      </section>
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <MixedWords
            attributes={{
              content: `Build a <em>QSR That Performs Under Pressure</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={`${primaryTextClass} text-center`}>
            Don’t just focus on speed — build systems that sustain it.
          </p>
          <p className={`${primaryTextClass} text-center`}>
            Create a QSR model that is efficient, consistent, and ready to scale.
          </p>
          <CTA
            attributes={{
              content: '<a href="/contact"><span>Book Your Consultation Now</span></a>',
            }}
            className="text-xs lg:text-sm inline-block w-fit text-center self-center whitespace-nowrap"
          />
        </div>
      </Section>
    </main>
  );
}
