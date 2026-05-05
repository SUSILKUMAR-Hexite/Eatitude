import { MixedWords, Section, CTA } from "@/components";
import { WhileInViewCard } from "@/components/WhileInViewCard";
import { ListsRenderer } from "@/components/ListsRenderer";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg text-pretty";

export default async function FoodBeverageBusinessConsulting() {
  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <MixedWords
            attributes={{
              content: `F&B Business Consulting for <em>Profitable & Scalable</em> Food Businesses`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h1"
          />
          <p className={`${primaryTextClass} text-center`}>
            Turn your food business idea into a structured, high-performing venture. We help you plan, build, and optimize food businesses with a focus on efficiency, consistency, and long-term profitability.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{ content: `Why <em>F&B Businesses Struggle</em>` }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            Many food businesses fail not because of food quality, but due to lack of planning and structure.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
            label="Common issues:"
            services={[
              {
                title: "No clear business strategy",
              },
              {
                title: "Poor menu planning and pricing",
              },
              {
                title: "Inefficient operations",
              },
              {
                title: "Lack of cost control",
              },
              {
                title: "Limited scalability",
              },
            ]}
          />
          <p className={primaryTextClass}>
            Without the right foundation, growth becomes difficult and profits remain inconsistent.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{
              content: `What Is <em>Food & Beverage Business Consulting?</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            F&B business consulting focuses on building a complete, structured business model that performs consistently in real-world conditions.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
            label="We focus on:"
            services={[
              {
                title: "Business strategy and planning",
              },
              {
                title: "Menu and pricing optimization",
              },
              {
                title: "Operational efficiency",
              },
              {
                title: "Cost control and profitability",
              },
              {
                title: "Scalable systems and processes",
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
                    Business Strategy & Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Develop a clear roadmap for launching and growing your food business successfully.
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
                    Menu & Pricing Optimization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Create menus that balance customer appeal with strong profit margins.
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
                    Operations & Workflow Structuring
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Design efficient systems to improve speed, consistency, and overall performance.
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
                    Cost Control & Profit Management
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Track costs, reduce waste, and optimize pricing to improve financial stability.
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
                    Scalability Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Build systems that support expansion, multiple outlets, and long-term growth.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">Why You Need Expert Consulting?</h2>
          <p className={`${primaryTextClass} text-center`}>
            A food business requires more than passion — it needs structure, planning, and control.
          </p>
          <p className={`${primaryTextClass} text-center`}>
            Without expert guidance, small gaps in strategy and operations can lead to long-term challenges.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
            label="Who This Is For?"
            services={[
              {
                title: "First-time food entrepreneurs",
              },
              {
                title: "Existing businesses looking to improve performance",
              },
              {
                title: "Brands planning expansion",
              },
              {
                title: "Investors entering the F&B industry",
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
              content: `Build Your <em>Food Business the Right Way</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={`${primaryTextClass} text-center`}>
            Don’t rely on trial and error — build with clarity and strategy.
          </p>
          <p className={`${primaryTextClass} text-center`}>
            Create a food business that is efficient, profitable, and built to grow.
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
