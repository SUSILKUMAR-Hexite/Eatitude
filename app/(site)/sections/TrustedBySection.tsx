import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Section, Card } from "@components";
import Image from "next/image";

const TRUSTED_BY_QUERY = `query indexPageData {
   acfOptionsTrustedBy {
    trustedBy {
      trustedBy {
        fieldGroupName
        trustedByLink
        trustedByTitle
        trustedByLogo {
          altText
          title
          link
        }
      }
    }
  }
}`;

const TrustedByBody = async () => {
  const data = await fetchQueryData(TRUSTED_BY_QUERY);

  if (!data) return null;

  const { trustedBy: clients } = data?.acfOptionsTrustedBy?.trustedBy;

  if (!clients) return null;

  return (
    <div className="max-w-5xl my-6">
      <ul className="flex flex-wrap gap-2 lg:gap-4 justify-center">
        {clients.map((client: any, index: number) => {
          const { trustedByTitle, trustedByLink, trustedByLogo } = client;

          const { title, link } = trustedByLogo;

          const wrapperClass =
            "trusted-by-wrapper w-full h-full relative rounded-xl overflow-hidden";

          const Children = () => (
            <>
              <div className="absolute w-full h-full flex items-center justify-center p-2">
                <h6 className="font-bold text-sm md:text-base lg:text-lg text-center">
                  {trustedByTitle}
                </h6>
              </div>
              <Image
                src={link}
                alt={`${title}'s Logo`}
                className="w-full h-full object-contain aspect-square"
                width={160}
                height={160}
                sizes="(min-width: 1024px) 160px, 112px"
              />
            </>
          );

          return (
            <li key={`trusted-by-${index}`}>
              <Card className="flex p-0.5 rounded-xl w-full md:w-fit overflow-hidden max-w-28 max-h-28 lg:max-w-40 lg:max-h-40">
                {trustedByLink ? (
                  <a href={link} className={wrapperClass}>
                    <Children />
                  </a>
                ) : (
                  <div className={wrapperClass}>
                    <Children />
                  </div>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const extendedClassMap = {
  ...classMap,
  descriptionContainer: "max-w-[600px]",
  description:
    "text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base",
};

const extendedComponentMap = {
  ...componentMap,
  trustedByBody: TrustedByBody,
};

export const TrustedBySection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="my-6 pt-16 trusted-by">
      <div className="light-ray" />
      <BlockRenderer
        blocks={blocks}
        classMap={extendedClassMap}
        componentMap={extendedComponentMap}
      />
    </Section>
  );
};
