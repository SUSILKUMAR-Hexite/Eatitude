import { Section } from "@components";
import { GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { MixedWords } from "@/components/MixedWords";
import { SpotlightTiles } from "@/components/motion/SpotlightTiles";
import { Stagger } from "@/components/motion/Stagger";
import { JSX } from "react";
import clsx from "clsx";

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

// Bento placement: one large featured tile, smaller tiles around it.
const placement = [
  "md:col-span-2 lg:col-span-2 lg:row-span-2",
  "",
  "",
  "",
  "",
  "lg:col-span-2",
  "lg:col-span-2",
];

const OurServicesBody = async ({ className }: { className?: string }) => {
  const data = await fetchQueryData(OUR_SERVICES_QUERY);

  if (!data) return null;

  const { ourService: ourServices } = data?.acfOptionsOurServices?.ourServices;

  if (!ourServices) return null;

  return (
    <SpotlightTiles className={className}>
      <Stagger
        as="ul"
        className="grid auto-rows-[minmax(15rem,auto)] gap-3 md:grid-cols-2 lg:grid-cols-4"
      >
        {(ourServices as OurService[]).map((ourService, index: number) => {
          const { serviceTitle, serviceIcon, serviceDescription } = ourService;
          const featured = index === 0;

          const serviceTitleProps = {
            attributes : {
              content: `<mark>&nbsp;${serviceTitle}&nbsp;</mark>`
            },
            className: featured
              ? "text-display-md font-semibold"
              : "text-display-sm font-semibold",
            tag: 'h3' as keyof JSX.IntrinsicElements
          }

          return (
            <li key={`service-card-${index}`} className={placement[index] ?? ""}>
              <article data-tile="" className="tile flex h-full flex-col p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={clsx("tile-icon text-brand", featured ? "h-14 w-14" : "h-10 w-10")}
                    dangerouslySetInnerHTML={{ __html: serviceIcon }}
                  />
                  <span aria-hidden className="tile-index" data-num={String(index + 1).padStart(2, "0")} />
                </div>
                <div className="mt-auto flex flex-col gap-3 pt-12">
                  <MixedWords {...serviceTitleProps}/>
                  <p className={clsx("font-light text-muted", featured ? "max-w-md text-base leading-7" : "text-sm leading-6")}>
                    {serviceDescription}
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </Stagger>
    </SpotlightTiles>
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
