import { MixedWords, Section, CTA } from "@/components";
import { WhileInViewCard } from "@/components/WhileInViewCard";
import { ListsRenderer } from "@/components/ListsRenderer";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg text-pretty";

export default async function HospitalityConsulting() {
  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <MixedWords
            attributes={{
              content: `<em>Elevate Your Hospitality</em> Experience with Structure`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h1"
          />
          <p className={`${primaryTextClass} text-center`}>
            Deliver consistent, high-quality guest experiences with expert hospitality consulting. We help you design service systems that align with your brand, improve efficiency, and enhance customer satisfaction.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{ content: `Why <em>Hospitality Setups Struggle</em>` }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            Many F&B businesses face service challenges not due to lack of effort, but due to lack of structure.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
            label="Common issues:"
            services={[
              {
                title: "Inconsistent service quality",
              },
              {
                title: "Poor coordination between kitchen and service",
              },
              {
                title: "Lack of staff training and clarity",
              },
              {
                title: "Unstructured guest experience",
              },
              {
                title: "Weak brand consistency",
              },
            ]}
          />
          <p className={primaryTextClass}>
            Without defined systems, customer experience becomes unpredictable.
          </p>
        </div>
      </Section>
      <Section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords
            attributes={{
              content: `What Is <em>F&B-Focused Hospitality Consulting?</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={primaryTextClass}>
            Hospitality consulting focuses on building structured service systems that deliver a seamless and consistent experience.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
            label="We focus on:"
            services={[
              {
                title: "Service standardization",
              },
              {
                title: "Guest experience design",
              },
              {
                title: "Staff training and performance",
              },
              {
                title: "Kitchen and service coordination",
              },
              {
                title: "Brand-aligned service delivery",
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
                    Service Design & Standardization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Create clear service guidelines to ensure consistent and reliable guest experiences.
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
                    Guest Experience Planning
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Structure each stage of the customer interaction for a smooth and well-managed flow.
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
                    Staff Training & Development
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Train teams to deliver confident, professional, and consistent service.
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
                    Kitchen & Service Coordination
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Align back-end operations with front-end service to reduce delays and improve efficiency.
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
                    Brand Experience Alignment
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Ensure every customer interaction reflects your brand identity and positioning.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <div className="flex flex-col items-center gap-3 md:gap-5 max-w-5xl">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">Why You Need Expert Hospitality Consulting?</h2>
          <p className={`${primaryTextClass} text-center`}>
            Great hospitality is not accidental — it is built through systems and training.
          </p>
          <p className={`${primaryTextClass} text-center`}>
            Without structure, service becomes inconsistent, affecting customer satisfaction and repeat business.
          </p>
        </div>
        <div className="w-full mt-4 md:mt-6 lg:mt-8 flex flex-col gap-4">
          <ListsRenderer
            label="Who This Is For?"
            services={[
              {
                title: "Restaurants looking to improve service quality",
              },
              {
                title: "New F&B businesses building hospitality systems",
              },
              {
                title: "Brands aiming for consistent customer experience",
              },
              {
                title: "Businesses facing service and retention challenges",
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
              content: `Build a <em>Consistent Hospitality Experience</em>`,
            }}
            className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
            tag="h2"
          />
          <p className={`${primaryTextClass} text-center`}>
            Don’t leave customer experience to chance — build it with clarity and structure.
          </p>
          <p className={`${primaryTextClass} text-center`}>
            Create a hospitality system that delivers consistency, efficiency, and lasting impressions.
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
