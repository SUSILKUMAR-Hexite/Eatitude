import { Card, MixedWords, Section, CTA } from "@/components";
import { ServicesRenderer } from "../page";
import { WhileInViewCard } from "@/components/WhileInViewCard";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg text-pretty";

const StatsRendererOne = ({ stats }: { stats: any }) => {
  if (stats.length === 0) return;
  const speed = "3s";

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-8">
      {stats.map((stat: any, index: number) => {
        const { count, label } = stat;

        const actualCount = count.replace(/\D/g, "").trim();
        const suffix = `'${count.replace(/\d+/g, "").trim()}'` || `"+"`;

        return (
          <li key={`restaurant-service-stat-${index}`}>
            <Card className="p-6 flex gap-2 rounded-xl md:w-fit stats flex-col flex-1">
              <p className="text-sm md:text-base lg:text-lg font-medium">
                {label}
              </p>
              <span className="sr-only">{count}</span>
              <span
                className="w-40 h-8 md:h-10 mb-4 md:mb-6 text-3xl md:text-4xl font-bold"
                style={
                  {
                    "--count": actualCount,
                    "--suffix": suffix,
                    "--speed": speed,
                  } as React.CSSProperties
                }
              />
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

const StatsRendererTwo = ({ stats }: { stats: any }) => {
  if (stats.length === 0) return;
  const speed = "3s";

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-6">
      {stats.map((stat: any, index: number) => {
        const { count, label, description } = stat;

        const actualCount = count.replace(/\D/g, "").trim();
        const suffix = `'${count.replace(/\d+/g, "").trim()}'` || `"+"`;

        return (
          <li key={`restaurant-service-stat-${index}`} className="w-full">
            <Card className="p-6 flex gap-2 rounded-xl stats flex-col flex-1 w-full">
              <span className="sr-only">{count}</span>
              <span
                className="w-40 h-8 md:h-10 mb-4 md:mb-6 text-3xl md:text-4xl font-bold"
                style={
                  {
                    "--count": actualCount,
                    "--suffix": suffix,
                    "--speed": speed,
                  } as React.CSSProperties
                }
              />
              <p className="text-sm md:text-base lg:text-lg font-bold">
                {label}
              </p>
              <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">{description}</p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

export default async function RestaurantConsulting() {
  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Restaurant Consulting Services
          </h1>
          <MixedWords
            attributes={{
              content: `Restaurant Consulting Services That <em>Transform Your Business</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            We are Eatitude, your F&B consultant partner built to drive
            measurable results. Want to scale up? Revive? Or want to start
            afresh? We do it all.
          </p>
          <CTA
            attributes={{
              content: '<a href="/contact"><span>Book Your Call Now</span></a>',
            }}
            className="text-xs lg:text-sm inline-block w-fit text-center self-center whitespace-nowrap"
          />
        </div>
      </Section>
      <section className="w-full flex items-center relative max-w-5xl my-6 min-h-[500px] section-animate px-6 py-8">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <StatsRendererOne
          stats={[
            { count: "200+", label: "Restaurants Consulted" },
            { count: "30%", label: "Avg. Cost Reduction" },
            { count: "15+", label: "Years of F&B Expertise" },
            { count: "98%", label: "Client Retention Rate" },
          ]}
        />
      </section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <MixedWords
          attributes={{
            content: `Your Dedicated <em>Food & Beverage Consultant</em>`,
          }}
          className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
          tag="h2"
        />
        <MixedWords
          attributes={{
            content: `<b>Eatitude</b> is a full-service <b>F&B consulting firm</b> helping <b>restaurants, hotels, cloud kitchens, bistros, cafes, kiosks, QSRs, food trucks, bars, and hospitality brands</b> unlock their full potential.`,
          }}
          className="text-sm md:text-base lg:text-lg text-center font-extralight italic"
          tag="p"
        />
        <div className="flex-1 flex flex-col gap-4">
          <MixedWords
            attributes={{
              content: `Running a profitable restaurant in today's competitive market requires more than great food; it demands strategic expertise. As a specialized <mark>food beverage consultant</mark>, Eatitude bridges the gap between your culinary vision and <mark>sustainable profitability.</mark>`,
            }}
            className={primaryTextClass}
            tag="p"
          />
          <MixedWords
            attributes={{
              content: `Our team of experienced F&B consultants brings deep operational knowledge across <strong>QSR, fine dining, casual dining, cloud kitchens,</strong> and <strong>multi-outlet brands.</strong> We understand that every restaurant is unique, which is why our restaurant consulting services are never one-size-fits-all.`,
            }}
            className={primaryTextClass}
            tag="p"
          />
          <MixedWords
            attributes={{
              content: `From the moment you engage Eatitude, we embed ourselves in your business, analyzing every touchpoint from procurement and kitchen workflow to guest experience and brand positioning. <strong>The result? Actionable strategies that deliver real, measurable outcomes.</strong>`,
            }}
            className={primaryTextClass}
            tag="p"
          />
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8">
          <ServicesRenderer
            services={[
              {
                title: "Operations Consulting",
                description:
                  "Streamline workflows, reduce waste, and build systems that scale efficiently across outlets.",
              },
              {
                title: "Menu Strategy & Design",
                description:
                  "Data-driven restaurant menu design that increases average order value and reduces food cost.",
              },
              {
                title: "Financial & Cost Optimization",
                description:
                  "Identify profit leaks and implement sustainable cost optimization strategies across your P&L.",
              },
              {
                title: "Concept Development",
                description:
                  "From ideation to launch, build winning restaurant concepts with expert F&B guidance.",
              },
              {
                title: "Training & SOPs",
                description:
                  "Build a culture of consistency with structured training programs and standard operating procedures by <b>Chef Koushik (The Mad Chef India)</b>",
              },
            ]}
          />
        </div>
      </section>
      <Section className="py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{ content: `The <em>F&B Consultant</em> That <em>Thinks Like an Owner</em>` }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={`${primaryTextClass} max-w-3xl text-center`}>
            We don't just advise; we partner. Every recommendation we make is grounded in the reality of running a restaurant profitably, day after day.
          </p>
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
                    Industry-Deep Expertise
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Our team of food and beverage consultants carries hands-on experience across QSR, fine dining, cloud kitchens, catering, and large-scale banqueting, giving us an edge most consultancies can't match.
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
                    Data-Driven Decision Making
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Every recommendation, from restaurant menu ideas to procurement strategy, is backed by data, industry benchmarks, and real-world performance metrics.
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
                    End-to-End Restaurant Consulting Services
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                   From feasibility studies and kitchen setup to launch marketing and post-opening optimization, Eatitude stays with you across the full restaurant lifecycle.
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
                    Customized, Not Cookie-Cutter
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Our F&B consulting services are tailored to your specific market, concept, and goals, never a generic playbook. Your challenge is unique; your solution should be too.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <MixedWords
            attributes={{ content: `Proven Cost Optimization for <em>F&B Businesses</em>` }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
        <MixedWords
          attributes={{
            content: `Profitability in the food and beverage industry isn't just about revenue; it's about what you keep. Our <strong>cost optimization</strong> strategies help restaurants and hospitality brands protect and grow their margins.`,
          }}
          className={`${primaryTextClass} max-w-3xl text-center`}
          tag="p"
        />
        <StatsRendererTwo
          stats={[
            { count: "30%", label: "Food Cost Reduction", description: "Average food cost reduction achieved for our clients in the first year of F&B consulting" },
            { count: "20%", label: "Labour Cost Savings", description: "Through roster optimization, SOP implementation, and cross-training programs" },
            // { count: "40%", label: "Wastage Reduction", description: "Via better forecasting, portioning standards, and procurement controls" },
            { count: "3×", label: "ROI on Consulting Fees", description: "Average return on investment reported by restaurant clients within 6 months" },
          ]}
        />
      </section>
    </main>
  );
}
