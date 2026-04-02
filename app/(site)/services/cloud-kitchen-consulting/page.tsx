import { MixedWords, Section, CTA } from "@/components";
import { WhileInViewCard } from "@/components/WhileInViewCard";
import { ListsRenderer } from "@/components/ListsRenderer";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg text-pretty";

export default async function CloudKitchenConsulting() {
  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <MixedWords
            attributes={{
              content: `Build a Profitable & Scalable <em>Cloud Kitchen</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h1"
          />
          <p className={`${primaryTextClass} text-center`}>
            Start and grow a profitable cloud kitchen with expert consulting. We
            help you design a delivery-first food business focused on speed,
            consistency, and profit.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{ content: `Cloud Kitchens <em>Struggles</em>` }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            Most cloud kitchens fail not because of food, but due to lack of
            systems.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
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
          <p className={primaryTextClass}>
            Without the right setup, losses grow quickly.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{
              content: `What Is <em>Cloud Kitchen Consulting?</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            Cloud kitchen consulting helps you build a scalable and profitable
            food business, not just a kitchen.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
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
                    Menu Engineering
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Design profitable menus based on prep time, ingredient
                    usage, and delivery performance.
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
                    Structured kitchen setup to reduce delays, improve speed,
                    and increase efficiency.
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
                    Packaging Strategy
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Ensure food quality, better customer experience, and strong
                    brand recall.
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
                    Cost Control & Profit Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Track costs, standardize portions, and optimize pricing for
                    better margins.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <MixedWords
            attributes={{
              content: `Why You Need <em>Expert Consulting?</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={`${primaryTextClass} text-center`}>
            Cloud kitchens depend entirely on systems, speed, and smart
            decisions. One wrong setup can lead to continuous losses.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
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
      </section>
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <MixedWords
            attributes={{
              content: `Build a <em>Profitable Cloud Kitchen</em> Today`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={`${primaryTextClass} text-center`}>
            Don’t just start — build a system that performs consistently.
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
