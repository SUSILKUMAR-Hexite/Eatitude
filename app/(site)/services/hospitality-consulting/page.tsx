import { MixedWords, CTA, SectionHeading, FramedPanel } from "@/components";
import { Block, NumberedRows, PageHero, StepTrack, bodyText, titleXL } from "@/components/service";

export default async function HospitalityConsulting() {
  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <MixedWords
          attributes={{
            content: `<em>Elevate Your Hospitality</em> Experience with Structure`,
          }}
          className={titleXL}
          tag="h1"
        />
        <p className={`${bodyText} max-w-2xl`}>
          Deliver consistent, high-quality guest experiences with expert hospitality consulting. We help you design service systems that align with your brand, improve efficiency, and enhance customer satisfaction.
        </p>
      </PageHero>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{ content: `Why <em>Hospitality Setups Struggle</em>` }}
            tag="h2"
          />
          <p>
            Many F&B businesses face service challenges not due to lack of effort, but due to lack of structure.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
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
          <p className={bodyText}>
            Without defined systems, customer experience becomes unpredictable.
          </p>
        </div>
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <MixedWords
            attributes={{
              content: `What Is <em>F&B-Focused Hospitality Consulting?</em>`,
            }}
            tag="h2"
          />
          <p>
            Hospitality consulting focuses on building structured service systems that deliver a seamless and consistent experience.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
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
              "title": "Service Design & Standardization",
              "description": "Create clear service guidelines to ensure consistent and reliable guest experiences."
            },
            {
              "title": "Guest Experience Planning",
              "description": "Structure each stage of the customer interaction for a smooth and well-managed flow."
            },
            {
              "title": "Staff Training & Development",
              "description": "Train teams to deliver confident, professional, and consistent service."
            },
            {
              "title": "Kitchen & Service Coordination",
              "description": "Align back-end operations with front-end service to reduce delays and improve efficiency."
            },
            {
              "title": "Brand Experience Alignment",
              "description": "Ensure every customer interaction reflects your brand identity and positioning."
            }
          ]}
        />
      </Block>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-5">
          <h2>Why You Need Expert Hospitality Consulting?</h2>
          <p>
            Great hospitality is not accidental — it is built through systems and training.
          </p>
          <p>
            Without structure, service becomes inconsistent, affecting customer satisfaction and repeat business.
          </p>
        </SectionHeading>
        <div className="reveal flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <NumberedRows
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
      </Block>
      <section className="relative w-full py-20 md:py-28">
        <div className="container-x">
          <FramedPanel className="flex flex-col items-center text-center">
            <SectionHeading center>
              <MixedWords
                attributes={{
                  content: `Build a <em>Consistent Hospitality Experience</em>`,
                }}
                tag="h2"
              />
              <p>
                Don’t leave customer experience to chance — build it with clarity and structure.
              </p>
              <p>
                Create a hospitality system that delivers consistency, efficiency, and lasting impressions.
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
