import { Section } from "@components";
import { GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { MixedWords } from "@/components/MixedWords";
import { Stagger } from "@/components/motion/Stagger";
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

/**
 * The framework as an editorial index: one full-width hairline row per "M"
 * with a large index, icon, display title and description. On hover the row
 * gets an orange edge, the icon nudges and the title's brush stroke draws in.
 */
const OurServicesBody = async ({ className }: { className?: string }) => {
  const data = await fetchQueryData(OUR_SERVICES_QUERY);

  if (!data) return null;

  const { ourService: ourServices } = data?.acfOptionsOurServices?.ourServices;

  if (!ourServices) return null;

  return (
    <div className={className}>
      <Stagger as="ul" className="svc-list border-t border-line">
        {(ourServices as OurService[]).map((ourService, index: number) => {
          const { serviceTitle, serviceIcon, serviceDescription } = ourService;

          const serviceTitleProps = {
            attributes : {
              // Titles are trimmed: the old &nbsp; padding only existed for the previous
              // highlight block and made titles sit off the column line.
              content: `<mark>${serviceTitle.trim()}</mark>`
            },
            className: "text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] font-semibold leading-none tracking-[-0.03em]",
            tag: 'h3' as keyof JSX.IntrinsicElements
          }

          return (
            <li key={`service-card-${index}`} className="svc-row hover-row group border-b border-line">
              <article className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 py-7 md:py-9 lg:grid-cols-12 lg:gap-x-10">
                <span
                  aria-hidden
                  data-num={String(index + 1).padStart(2, "0")}
                  className="hidden text-sm font-semibold tabular-nums tracking-[0.2em] text-line-strong transition-colors duration-200 before:content-[attr(data-num)] group-hover:text-brand lg:col-span-1 lg:block"
                />
                <div className="grid h-12 w-12 place-items-center rounded-full border border-line text-brand transition-[transform,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-brand md:h-14 md:w-14 lg:col-span-1">
                  <div
                    className="h-6 w-6 md:h-7 md:w-7"
                    dangerouslySetInnerHTML={{ __html: serviceIcon }}
                  />
                </div>
                <div className="lg:col-span-4">
                  <MixedWords {...serviceTitleProps}/>
                </div>
                <p className="col-span-2 max-w-xl text-sm font-light leading-6 text-muted md:text-base md:leading-7 lg:col-span-6 lg:col-start-7">
                  {serviceDescription}
                </p>
              </article>
            </li>
          );
        })}
      </Stagger>
    </div>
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
  ourServicesBody: "lg:col-span-12",
};

export const OurServicesSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="py-24 md:py-32 lg:py-40" id="our-services-section">
      <div className="container-x grid gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
        />
      </div>
    </Section>
  );
};
