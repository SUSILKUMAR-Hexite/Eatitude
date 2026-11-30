import { MixedWords, Section, CTA, Accordion } from "@/components";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/utils/schema";
import { ServicesRenderer } from "../page";
import { WhileInViewCard } from "@/components/WhileInViewCard";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg text-pretty";

  const accordionData = [
  {
    label: "What does a café consultant actually do?",
    desc: "A café consultant guides you through every stage of building or improving your café, from concept and <b>menu development to kitchen setup, staff training,</b> and <b>daily operations</b>. At Eatitude, we take a hands-on approach to ensure your café is both operationally smooth and financially profitable."
  },
  {
    label: "How much does café consulting cost?",
    desc: "Consulting fees vary depending on the scope of work, whether you need end-to-end setup support or help with a specific area like menu development or operations. We offer flexible engagement models to suit startups and established cafés alike. Reach out to us for a customised quote."
  },
  {
    label: "Can you help me set up a café from scratch with no prior experience?",
    desc: "<b>Absolutely.</b> Many of our clients are first-time café owners. <b>Our team of experienced F&B consultants walks you through every step</b>, so you don't have to figure it out alone."
  },
  {
    label: "Do you offer beverage menu development for cafés?",
    desc: "<b>Yes.</b> Our beverage consultants specialise in crafting café drink menus such as specialty <b>coffee</b>, <b>tea concepts</b>, and <b>signature cold beverages</b>, designed to suit your <b>target audience</b>, <b>pricing strategy</b>, and <b>kitchen capabilities.</b>"
  },
];

export default async function CafeConsulting() {
  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Café Consulting Services
          </h1>
          <p className="text-sm md:text-base lg:text-lg text-center font-extralight italic">
            Your Café Deserves More Than Just Good Coffee
          </p>
          <p className={`${primaryTextClass} max-w-4xl text-center`}>
            At <strong>Eatitude</strong>,{" "}
            <strong>India's leading food and beverage consultants,</strong> we
            help <strong>café owners</strong> and <strong>entrepreneurs</strong>{" "}
            build spaces that are as profitable as they are inviting. No matter
            where you are—just starting, scaling up, or wanting to revive your
            business, our expert café consultants bring{" "}
            <strong>25+ years</strong> of F&B experience to every cup, counter,
            and concept.
          </p>
        </div>
      </Section>
      <section className="w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 relative max-w-5xl my-6  section-animate px-6 py-8">
        <MixedWords
          attributes={{
            content: `<em>Café Consulting Services</em> We Offer`,
          }}
          className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center"
          tag="h2"
        />
        <div className="w-full mt-4 md:mt-6 lg:mt-8">
          <ServicesRenderer
            services={[
              {
                title: "Café Setup & Launch",
                description:
                  "Right from the beginning, we (your expert F&B consultants) manage every detail of your café setup: equipment selection, kitchen layout, vendor sourcing, and pre-launch checklists, so your opening day runs without a hitch.",
              },
              {
                title: "Menu Development",
                description:
                  "Our beverage consultants and culinary experts craft café menus that balance creativity, cost, and customer appeal, from signature brews and specialty drinks to food pairings that drive repeat visits.",
              },
              {
                title: "Branding & Concept",
                description:
                  "We help you define a café identity that stands out: name, theme, atmosphere, and customer experience, all aligned to attract your target audience and build lasting loyalty.",
              },
              {
                title: "Operations & Training",
                description:
                  "We set up lean SOPs, barista training programs, and service standards that keep your café running consistently, whether it's your first outlet or your fifth.",
              },
            ]}
          />
        </div>
      </section>
      <Section className="py-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Why Choose Eatitude?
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
                  <MixedWords
                    className="font-medium text-sm md:text-base lg:text-lg leading-6 flex-1"
                    attributes={{
                      content:
                        "Trusted by &nbsp;<mark>&nbsp;350+ brands&nbsp;</mark> across India",
                    }}
                  />
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[120px]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  2
                </span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <MixedWords
                    className="font-medium text-sm md:text-base lg:text-lg leading-6 flex-1"
                    attributes={{
                      content:
                        "<mark>&nbsp;2,000+ menus crafted&nbsp;</mark> with precision and purpose",
                    }}
                  />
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
                  <MixedWords
                    className="font-medium text-sm md:text-base lg:text-lg leading-6 flex-1"
                    attributes={{
                      content:
                        "<mark>&nbsp;End-to-end support:&nbsp;</mark> concept to daily operations",
                    }}
                  />
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[120px]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">
                  4
                </span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <MixedWords
                    className="font-medium text-sm md:text-base lg:text-lg leading-6 flex-1"
                    attributes={{
                      content:
                        "<mark>&nbsp;Proven 8 M Framework&nbsp;</mark> built for café profitability",
                    }}
                  />
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-right opacity-50" />
        <div className="bubble gray bottom-left opacity-50" />
        <div className="flex flex-col items-center">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Let's Brew Something Remarkable
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-center font-extralight my-4 md:my-6">
            Have a café idea or a challenge to solve? Our café consulting team
            is ready to help.
          </p>
          <CTA
            attributes={{
              content:
                "<a href='/contact'><span>Talk to Our F&B Experts</span></a>",
            }}
            className="text-xs lg:text-sm text-center whitespace-nowrap"
          />
        </div>
      </Section>
      <Section className="max-w-5xl my-6 mx-auto">
        <div className="flex flex-col gap-3 md:gap-5 w-full">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Frequently Asked Questions (FAQs)
          </h2>
          <JsonLd data={faqSchema(accordionData)} />
          <Accordion accordionData={accordionData} />
        </div>
      </Section>
    </main>
  );
}
