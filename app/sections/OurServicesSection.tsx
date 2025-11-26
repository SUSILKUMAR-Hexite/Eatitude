import { Card, Section } from "@components";
import { GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/components/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { MixedWords } from "@/components/MixedWords";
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

const OurServicesBody = async () => {
  const data = await fetchQueryData(OUR_SERVICES_QUERY);

  if (!data) return null;

  const { ourService: ourServices } = data?.acfOptionsOurServices?.ourServices;

  if (!ourServices) return null;

  return (
    <div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.6fr))] gap-4 justify-center">
        {ourServices.map((ourService: any, index: number) => {
          const { serviceTitle, serviceIcon, serviceDescription } = ourService;

          const serviceTitleProps = {
            attributes : {
              content: `<mark>&nbsp;${serviceTitle}&nbsp;</mark>`
            },
            className: 'text-sm md:text-base lg:text-lg font-extralight',
            tag: 'h4' as keyof JSX.IntrinsicElements
          }

          return (
            <li key={`service-card-${index}`}>
              <Card className="flex p-4 rounded-2xl gap-4 md:gap-6 h-full">
                <div className="p-4 bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-lg self-start">
                  <div
                    className="w-8 h-8 lg:w-12 lg:h-12"
                    dangerouslySetInnerHTML={{ __html: serviceIcon }}
                    style={{ color: "#181A1B" }}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <MixedWords {...serviceTitleProps}/>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    {serviceDescription}
                  </p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const extendedComponentMap = {
  ...componentMap,
  ourServicesBody: OurServicesBody,
};

const extendedClassMap = {
  ...classMap,
  subtitleCnt: "text-sm md:text-base lg:text-lg text-center font-extralight",
  descriptionItalic: "text-sm md:text-base lg:text-lg text-center font-extralight italic max-w-3xl my-5",
};

export const OurServicesSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="max-w-5xl my-6" id="our-services-section">
      <BlockRenderer
        classMap={extendedClassMap}
        componentMap={extendedComponentMap}
        blocks={blocks}
      />
    </Section>
  );
};
