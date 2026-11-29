import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Section } from "@components";
import { Stagger } from "@/components/motion/Stagger";
import Image from "next/image";
import clsx from "clsx";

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

type Client = { trustedByTitle: string; trustedByLink: string | null; trustedByLogo: { title: string; link: string } };

/** Logo wall: grayscale logos in a hairline grid, coloured on hover, staggered in. */
const TrustedByBody = async ({ className }: { className?: string }) => {
  const data = await fetchQueryData(TRUSTED_BY_QUERY);

  if (!data) return null;

  const { trustedBy: clients } = data?.acfOptionsTrustedBy?.trustedBy;

  if (!clients) return null;

  return (
    <div className={clsx("w-full", className)}>
      <Stagger as="ul" className="hairline-grid grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:grid-cols-5">
        {(clients as Client[]).map((client, index: number) => {
          const { trustedByTitle, trustedByLink, trustedByLogo } = client;

          const { title, link } = trustedByLogo;

          const wrapperClass =
            "group relative flex aspect-[4/3] w-full items-center justify-center p-8";

          const Children = () => (
            <>
              <Image
                src={link}
                alt={`${title}'s Logo`}
                className="max-h-20 w-auto object-contain opacity-60 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                width={160}
                height={160}
                sizes="(min-width: 1024px) 160px, 112px"
              />
              <h6 className="absolute bottom-3 left-4 text-xs font-medium text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {trustedByTitle}
              </h6>
            </>
          );

          return (
            <li key={`trusted-by-${index}`}>
              {trustedByLink ? (
                <a href={link} className={wrapperClass}>
                  <Children />
                </a>
              ) : (
                <div className={wrapperClass}>
                  <Children />
                </div>
              )}
            </li>
          );
        })}
      </Stagger>
    </div>
  );
};

const extendedClassMap = {
  ...classMap,
  descriptionContainer: "max-w-2xl",
  description: "text-lead font-light text-muted",
  trustedByBody: "mt-14",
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
    <Section className="py-24 md:py-32">
      <div className="container-x flex flex-col gap-6">
        <BlockRenderer
          blocks={blocks}
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
        />
      </div>
    </Section>
  );
};
