import { MixedWords, CTA, SectionHeading, FramedPanel } from "@/components";
import { Block, NumberedRows, PageHero, StepTrack, bodyText, titleXL } from "@/components/service";

export default async function FoodBeverageBusinessConsulting() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords
          attributes={{
            content: `F&B Business Consulting for <em>Profitable & Scalable</em> Food Businesses`,
          }}
          className={titleXL}
          tag="h1"
        />
        <p className={`${bodyText} max-w-2xl`}>
          Turn your food business idea into a structured, high-performing venture. We help you plan, build, and optimize food businesses with a focus on efficiency, consistency, and long-term profitability.
        </p>
      </PageHero>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{ content: `Why <em>F&B Businesses Struggle</em>` }}
            tag="h2"
          />
          <p>
            Many food businesses fail not because of food quality, but due to lack of planning and structure.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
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
          <p className={bodyText}>
            Without the right foundation, growth becomes difficult and profits remain inconsistent.
          </p>
        </div>
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{
              content: `What Is <em>Food & Beverage Business Consulting?</em>`,
            }}
            tag="h2"
          />
          <p>
            F&B business consulting focuses on building a complete, structured business model that performs consistently in real-world conditions.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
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
              "title": "Business Strategy & Planning",
              "description": "Develop a clear roadmap for launching and growing your food business successfully."
            },
            {
              "title": "Menu & Pricing Optimization",
              "description": "Create menus that balance customer appeal with strong profit margins."
            },
            {
              "title": "Operations & Workflow Structuring",
              "description": "Design efficient systems to improve speed, consistency, and overall performance."
            },
            {
              "title": "Cost Control & Profit Management",
              "description": "Track costs, reduce waste, and optimize pricing to improve financial stability."
            },
            {
              "title": "Scalability Planning",
              "description": "Build systems that support expansion, multiple outlets, and long-term growth."
            }
          ]}
        />
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <h2>Why You Need Expert Consulting?</h2>
          <p>
            A food business requires more than passion — it needs structure, planning, and control.
          </p>
          <p>
            Without expert guidance, small gaps in strategy and operations can lead to long-term challenges.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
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
      </Block>
      <section className="relative w-full py-20 md:py-28">
        <div className="container-x">
          <FramedPanel className="flex flex-col items-center text-center">
            <SectionHeading center>
              <MixedWords
                attributes={{
                  content: `Build Your <em>Food Business the Right Way</em>`,
                }}
                tag="h2"
              />
              <p>
                Don’t rely on trial and error — build with clarity and strategy.
              </p>
              <p>
                Create a food business that is efficient, profitable, and built to grow.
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
