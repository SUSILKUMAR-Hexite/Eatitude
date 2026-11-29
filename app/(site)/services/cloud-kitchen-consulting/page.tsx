import { MixedWords, CTA, SectionHeading, FramedPanel } from "@/components";
import { Block, NumberedRows, PageHero, StepTrack, bodyText, titleXL } from "@/components/service";

export default async function CloudKitchenConsulting() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords
          attributes={{
            content: `Build a Profitable & Scalable <em>Cloud Kitchen</em>`,
          }}
          className={titleXL}
          tag="h1"
        />
        <p className={`${bodyText} max-w-2xl`}>
          Start and grow a profitable cloud kitchen with expert consulting. We
          help you design a delivery-first food business focused on speed,
          consistency, and profit.
        </p>
      </PageHero>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{ content: `Cloud Kitchens <em>Struggles</em>` }}
            tag="h2"
          />
          <p>
            Most cloud kitchens fail not because of food, but due to lack of
            systems.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
            label="Common issues:"
            services={[
              {
                title: "Poor menu engineering ",
              },
              {
                title: "Inefficient kitchen workflow ",
              },
              {
                title: "Weak packaging strategy",
              },
              {
                title: "No cost control & profit planning",
              },
            ]}
          />
          <p className={bodyText}>
            Without the right setup, losses grow quickly.
          </p>
        </div>
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{
              content: `What Is <em>Cloud Kitchen Consulting?</em>`,
            }}
            tag="h2"
          />
          <p>
            Cloud kitchen consulting helps you build a scalable and profitable
            food business, not just a kitchen.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
            label="We focus on:"
            services={[
              {
                title: "Speed & efficiency",
              },
              {
                title: "Consistency in operations",
              },
              {
                title: "Strong profit margins",
              },
              {
                title: "Delivery-optimized systems",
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
              "title": "Menu Engineering",
              "description": "Design profitable menus based on prep time, ingredient usage, and delivery performance."
            },
            {
              "title": "Kitchen Workflow Optimization",
              "description": "Structured kitchen setup to reduce delays, improve speed, and increase efficiency."
            },
            {
              "title": "Packaging Strategy",
              "description": "Ensure food quality, better customer experience, and strong brand recall."
            },
            {
              "title": "Cost Control & Profit Planning",
              "description": "Track costs, standardize portions, and optimize pricing for better margins."
            }
          ]}
        />
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{
              content: `Why You Need <em>Expert Consulting?</em>`,
            }}
            tag="h2"
          />
          <p>
            Cloud kitchens depend entirely on systems, speed, and smart
            decisions. One wrong setup can lead to continuous losses.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
            label="Who This Is For?"
            services={[
              {
                title: "Food entrepreneurs",
              },
              {
                title: "Restaurants going online",
              },
              {
                title: "Home chefs scaling up",
              },
              {
                title: "F&B investors",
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
                  content: `Build a <em>Profitable Cloud Kitchen</em> Today`,
                }}
                tag="h2"
              />
              <p>
                Don’t just start — build a system that performs consistently.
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
