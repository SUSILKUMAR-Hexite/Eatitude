import { Section } from "@components";
import { GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { MixedWords } from "@/components/MixedWords";
import { SnapSlider } from "@/components/motion/SnapSlider";
import { JSX } from "react";

const OUR_SERVICES_QUERY = `query indexPageData {
  acfOptionsOurServices {
    ourServices {
      ourService {
        fieldGroupName
        serviceDescription
        serviceIcon
        serviceTitle
      }
    }
  }
}`;

type OurService = { serviceTitle: string; serviceIcon: string; serviceDescription: string };

// The 8th M. Shown after the WordPress services until it is added in WordPress
// (then the WordPress entry is used and this one is skipped).
const MONEY_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.25"/><path d="M8.5 7.5h7M8.5 10.5h7M10 7.5c2.6 0 4 1.2 4 3s-1.4 3-4 3H8.5l5.5 4"/></svg>`;
const LEAD_TO_MONEY: OurService = {
  serviceTitle: "Lead to Money",
  serviceIcon: MONEY_ICON,
  serviceDescription:
    "Because every idea deserves to make money, our strategies help your business grow with measurable results.",
};
const withEighthM = (services: OurService[]) =>
  services.some((s) => /money/i.test(s.serviceTitle)) ? services : [...services, LEAD_TO_MONEY];

/**
 * The framework as a horizontal slider of large cards (scroll-snap, swipe,
 * prev/next buttons). The track bleeds off the right edge on desktop.
 */
const OurServicesBody = async ({ className }: { className?: string }) => {
  const data = await fetchQueryData(OUR_SERVICES_QUERY);

  if (!data) return null;

  const { ourService: ourServices } = data?.acfOptionsOurServices?.ourServices;

  if (!ourServices) return null;

  return (
    <SnapSlider
      label="Our services"
      pin
      className={className}
      scrollClassName="-mr-4 sm:-mr-6 lg:mr-[calc(50%-50vw)]"
      trackClassName="pr-4 sm:pr-6 lg:pr-[max(2.5rem,calc(50vw-40rem+2.5rem))]"
    >
      {withEighthM(ourServices as OurService[]).map((ourService, index: number) => {
        const { serviceTitle, serviceIcon, serviceDescription } = ourService;

        const serviceTitleProps = {
          attributes : {
            // Titles are trimmed: the old &nbsp; padding only existed for the previous
            // highlight block and made titles sit off the column line.
            content: `<mark>${serviceTitle.trim()}</mark>`
          },
          className: "text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)] font-semibold leading-none tracking-[-0.03em]",
          tag: 'h3' as keyof JSX.IntrinsicElements
        }

        return (
          <li
            key={`service-card-${index}`}
            className="svc-row group w-[82vw] max-w-[24rem] shrink-0 snap-start sm:w-[22rem] lg:w-[24rem]"
          >
            <article className="relative flex h-full min-h-[25rem] flex-col overflow-hidden border border-line bg-surface p-7 transition-[transform,border-color] duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:border-brand md:p-8">
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 aspect-square w-60 rounded-full bg-[radial-gradient(closest-side,rgb(233_111_36/0.14),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-full border border-line text-brand transition-colors duration-300 group-hover:border-brand">
                  <div
                    className="h-7 w-7"
                    dangerouslySetInnerHTML={{ __html: serviceIcon }}
                  />
                </div>
                <span
                  aria-hidden
                  data-num={String(index + 1).padStart(2, "0")}
                  className="text-[3.5rem] font-bold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)] before:content-[attr(data-num)]"
                />
              </div>
              <div className="relative flex flex-col gap-4 pt-20 md:pt-24">
                <MixedWords {...serviceTitleProps}/>
                <p className="text-sm font-light leading-6 text-muted md:text-[0.95rem] md:leading-7">
                  {serviceDescription}
                </p>
              </div>
            </article>
          </li>
        );
      })}
    </SnapSlider>
  );
};

const extendedComponentMap = {
  ...componentMap,
  ourServicesBody: OurServicesBody,
};

const extendedClassMap = {
  ...classMap,
  leading: "section-head reveal lg:col-span-7",
  ourServicesTertiaryWrapper: "reveal lg:col-span-4 lg:col-start-9 lg:self-end",
  descriptionItalic: "border-l border-brand pl-5 text-base font-light italic leading-7 text-muted",
  ourServicesBody: "min-w-0 lg:col-span-12",
};

export const OurServicesSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="py-24 md:py-32 lg:py-40" id="our-services-section">
      <div className="container-x grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
        />
      </div>
    </Section>
  );
};
