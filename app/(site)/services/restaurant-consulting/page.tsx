import { MixedWords, CTA, SectionHeading } from "@/components";
import { ServicesRenderer } from "../page";
import { Block, FigureCards, PageHero, StatsBand, StepTrack, bodyText, titleXL } from "@/components/service";

const primaryTextClass = bodyText;

export default async function RestaurantConsulting() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <h1 className={titleXL}>
          Restaurant Consulting Services
        </h1>
        <MixedWords
          attributes={{
            content: `Plan, Launch and Grow a <em>Profitable Restaurant</em>`,
          }}
          className="text-display-sm font-semibold text-text/90"
          tag="h2"
        />
        <p className={`${primaryTextClass} max-w-2xl`}>
          We are Eatitude, your F&B consultant partner built to drive
          measurable results. Want to scale up? Revive? Or want to start
          afresh? We do it all.
        </p>
        <CTA
          attributes={{
            content: '<a href="/contact"><span>Book Your Call Now</span></a>',
          }}
          className="whitespace-nowrap"
        />
      </PageHero>
      <section className="relative w-full border-y border-line bg-surface/40">
        <div className="container-x py-4">
          <StatsBand
            stats={[
              { count: "200+", label: "Restaurants Consulted" },
              { count: "30%", label: "Avg. Cost Reduction" },
              { count: "15+", label: "Years of F&B Expertise" },
              { count: "98%", label: "Client Retention Rate" },
            ]}
          />
        </div>
      </section>
      <section className="relative w-full py-20 md:py-28">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading>
              <MixedWords
                attributes={{
                  content: `Your Dedicated <em>Food & Beverage Consultant</em>`,
                }}
                className="text-display-md"
                tag="h2"
              />
            </SectionHeading>
            <MixedWords
              attributes={{
                content: `<b>Eatitude</b> is a full-service <b>F&B consulting firm</b> helping <b>restaurants, hotels, cloud kitchens, bistros, cafes, kiosks, QSRs, food trucks, bars, and hospitality brands</b> unlock their full potential.`,
              }}
              className="reveal border-l border-brand pl-5 text-base font-light italic leading-7 text-muted"
              tag="p"
            />
          </div>
          <div className="dropcap-first reveal flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:pt-16">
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
          <div className="mt-4 w-full lg:col-span-12 lg:mt-10">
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
        </div>
      </section>
      <Block border>
        <SectionHeading>
          <MixedWords
            attributes={{ content: `The <em>F&B Consultant</em> That <em>Thinks Like an Owner</em>` }}
            tag="h2"
          />
          <p>
            We don&apos;t just advise; we partner. Every recommendation we make is grounded in the reality of running a restaurant profitably, day after day.
          </p>
        </SectionHeading>
        <StepTrack
          steps={[
            {
              title: "Industry-Deep Expertise",
              description:
                "Our team of food and beverage consultants carries hands-on experience across QSR, fine dining, cloud kitchens, catering, and large-scale banqueting, giving us an edge most consultancies can't match.",
            },
            {
              title: "Data-Driven Decision Making",
              description:
                "Every recommendation, from restaurant menu ideas to procurement strategy, is backed by data, industry benchmarks, and real-world performance metrics.",
            },
            {
              title: "End-to-End Restaurant Consulting Services",
              description:
                "From feasibility studies and kitchen setup to launch marketing and post-opening optimization, Eatitude stays with you across the full restaurant lifecycle.",
            },
            {
              title: "Customized, Not Cookie-Cutter",
              description:
                "Our F&B consulting services are tailored to your specific market, concept, and goals, never a generic playbook. Your challenge is unique; your solution should be too.",
            },
          ]}
        />
      </Block>
      <Block border>
        <SectionHeading>
          <MixedWords
            attributes={{ content: `Proven Cost Optimization for <em>F&B Businesses</em>` }}
            tag="h2"
          />
          <MixedWords
            attributes={{
              content: `Profitability in the food and beverage industry isn't just about revenue; it's about what you keep. Our <strong>cost optimization</strong> strategies help restaurants and hospitality brands protect and grow their margins.`,
            }}
            tag="p"
          />
        </SectionHeading>
        <FigureCards
          stats={[
            { count: "30%", label: "Food Cost Reduction", description: "Average food cost reduction achieved for our clients in the first year of F&B consulting" },
            { count: "20%", label: "Labour Cost Savings", description: "Through roster optimization, SOP implementation, and cross-training programs" },
            // { count: "40%", label: "Wastage Reduction", description: "Via better forecasting, portioning standards, and procurement controls" },
            { count: "3×", label: "ROI on Consulting Fees", description: "Average return on investment reported by restaurant clients within 6 months" },
          ]}
        />
      </Block>
    </main>
  );
}
