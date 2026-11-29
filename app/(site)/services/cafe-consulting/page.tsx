import { MixedWords, CTA, Accordion, SectionHeading, FramedPanel } from "@/components";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/utils/schema";
import { ServicesRenderer } from "../page";
import { Stagger } from "@/components/motion/Stagger";
import { Block, PageHero, bodyText, titleXL } from "@/components/service";

const primaryTextClass = bodyText;

// Same look as StepTrack; the step lines carry <mark> highlights, so they render through MixedWords.
const STEPS = [
  "Trusted by &nbsp;<mark>&nbsp;350+ brands&nbsp;</mark> across India",
  "<mark>&nbsp;2,000+ menus crafted&nbsp;</mark> with precision and purpose",
  "<mark>&nbsp;End-to-end support:&nbsp;</mark> concept to daily operations",
  "<mark>&nbsp;Proven 8 M Framework&nbsp;</mark> built for café profitability",
];

const CafeSteps = () => (
  <div
    className="step-track -mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
    tabIndex={0}
    role="region"
    aria-label="Steps"
  >
    <Stagger
      as="ol"
      className="relative flex flex-col border-l border-line pl-8 lg:flex-row lg:gap-4 lg:border-l-0 lg:pl-0"
    >
      {STEPS.map((content, index) => (
        <li
          key={`cafe-step-${index}`}
          className="relative pb-10 last:pb-0 lg:w-[min(22rem,80vw)] lg:shrink-0 lg:snap-start lg:pb-0"
        >
          <div className="absolute -left-[calc(2rem+0.45rem)] top-1 h-3.5 w-3.5 rounded-full border border-brand bg-bg lg:hidden" />
          <div className="flex h-full flex-col gap-6 lg:border lg:border-line lg:bg-surface lg:p-8">
            <span className="text-[clamp(2.5rem,2rem+2vw,4rem)] font-bold leading-none tracking-[-0.05em] text-brand">
              {index + 1}
            </span>
            <MixedWords
              className="text-lg font-medium leading-snug md:text-xl"
              attributes={{ content }}
            />
          </div>
        </li>
      ))}
    </Stagger>
  </div>
);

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
    <main className="flex min-w-[300px] flex-1 flex-col">
      <PageHero>
        <h1 className={titleXL}>
          Café Consulting Services
        </h1>
        <p className="text-display-sm font-light italic text-text/90">
          Your Café Deserves More Than Just Good Coffee
        </p>
        <p className={`${primaryTextClass} max-w-2xl`}>
          At <strong>Eatitude</strong>,{" "}
          <strong>India&apos;s leading food and beverage consultants,</strong> we
          help <strong>café owners</strong> and <strong>entrepreneurs</strong>{" "}
          build spaces that are as profitable as they are inviting. No matter
          where you are—just starting, scaling up, or wanting to revive your
          business, our expert café consultants bring{" "}
          <strong>25+ years</strong> of F&B experience to every cup, counter,
          and concept.
        </p>
      </PageHero>
      <Block border>
        <SectionHeading>
          <MixedWords
            attributes={{
              content: `<em>Café Consulting Services</em> We Offer`,
            }}
            tag="h2"
          />
        </SectionHeading>
        <div className="w-full">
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
      </Block>
      <Block border>
        <SectionHeading>
          <h2>
            Why Choose Eatitude?
          </h2>
        </SectionHeading>
        <CafeSteps />
      </Block>
      <section className="relative w-full py-20 md:py-28">
        <div className="container-x">
          <FramedPanel className="flex flex-col items-center text-center">
            <SectionHeading center>
              <h2>
                Let&apos;s Brew Something Remarkable
              </h2>
              <p>
                Have a café idea or a challenge to solve? Our café consulting team
                is ready to help.
              </p>
            </SectionHeading>
            <CTA
              attributes={{
                content:
                  "<a href='/contact'><span>Talk to Our F&B Experts</span></a>",
              }}
              className="mt-10 whitespace-nowrap"
            />
          </FramedPanel>
        </div>
      </section>
      <Block border className="lg:grid lg:grid-cols-12 lg:gap-x-10">
        <SectionHeading className="lg:col-span-4">
          <h2>
            Frequently Asked Questions (FAQs)
          </h2>
        </SectionHeading>
        <div className="lg:col-span-8">
          <JsonLd data={faqSchema(accordionData)} />
          <Accordion accordionData={accordionData} />
        </div>
      </Block>
    </main>
  );
}
