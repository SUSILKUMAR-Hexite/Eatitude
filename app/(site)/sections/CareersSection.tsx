import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Section, MixedWords } from "@components";
import { Stagger } from "@/components/motion/Stagger";
import { JSX } from "react";
import clsx from "clsx";

const careersCoverSVG = `<svg width="100%" height="100%" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M33.4068 12.2149V20.1319H46.337V11.9873C46.9919 11.7831 47.5919 11.4328 48.0917 10.9628C48.5914 10.4929 48.9778 9.91545 49.2217 9.27425C49.6486 8.14376 49.6092 6.89004 49.1123 5.78856C48.6153 4.68707 47.7014 3.82792 46.5714 3.39985C45.9281 3.16112 45.2389 3.07165 44.556 3.13822C44.2934 2.49697 43.9016 1.9166 43.4051 1.43321C42.9086 0.949832 42.318 0.573775 41.6699 0.328434C40.5308 -0.100145 39.2757 -0.104854 38.1334 0.315166C36.9912 0.735186 36.0381 1.55193 35.448 2.61633C33.3454 2.50732 31.3178 3.72962 30.537 5.8063C30.0701 7.03684 30.11 8.40227 30.6479 9.60348C31.1858 10.8047 32.1778 11.7437 33.4068 12.2149ZM47.6833 71.8446H14.252V80H65.7466V71.8446H47.6833ZM37.6896 28.9782L40.5566 32.1137L43.5258 29.2289C41.5898 28.9951 39.6386 28.9113 37.6896 28.9782Z" fill="#181A1B"/>
<path d="M33.9955 53.9407L30.6611 59.7184H22.7414V61.0415H21.3065C21.073 61.0415 20.8491 61.1342 20.684 61.2993C20.519 61.4644 20.4262 61.6883 20.4262 61.9218C20.4262 62.1552 20.519 62.3791 20.684 62.5442C20.8491 62.7093 21.073 62.802 21.3065 62.802H22.7414V70.2966H43.2411V62.802H44.6733C44.789 62.8022 44.9037 62.7796 45.0108 62.7355C45.1178 62.6913 45.2151 62.6265 45.2971 62.5448C45.3791 62.463 45.4442 62.366 45.4886 62.2591C45.5331 62.1522 45.5561 62.0375 45.5563 61.9218C45.5552 61.6882 45.4617 61.4645 45.2963 61.2996C45.1308 61.1346 44.9069 61.0419 44.6733 61.0415H43.2411V59.7184H31.7853L34.9371 54.2528L35.3841 54.3999C40.6071 56.1101 42.8269 47.9001 37.6433 46.2008C34.1931 45.0739 28.9264 43.4742 26.7094 40.4177C26.7462 40.3864 26.7844 40.3537 26.832 40.3224C27.3144 40.0002 27.8247 39.722 28.3569 39.4911V40.1984C28.8828 40.6153 29.3693 40.9655 29.7849 41.1945C32.0074 42.9264 35.5694 44.086 38.0903 44.9063L38.6231 45.0794C41.9207 46.16 42.9877 49.181 42.5884 51.6937C42.1251 54.5921 39.9299 56.6156 37.2482 56.6156C36.6101 56.6121 35.9767 56.5068 35.3718 56.3036C35.2723 56.2722 35.1579 56.2327 35.0597 56.2L33.6671 58.4783H44.3449V59.8015H44.7141C45.7852 59.8015 46.6586 60.6749 46.6586 61.746C46.6586 62.817 45.7852 63.6891 44.7141 63.6891H44.3449V70.6046H50.3119V40.0103C50.3841 40.0689 50.4604 40.1207 50.5327 40.1834C53.6095 42.8596 53.3138 47.5172 52.8478 51.1691C52.1556 56.5924 60.6613 56.5298 61.3453 51.1691C62.1316 45.0181 61.1069 38.6763 56.542 34.1754C53.6872 31.3656 49.8622 30.0507 45.9228 29.5996L41.8635 33.5459L45.3587 37.3681L43.9279 38.6763L35.2342 29.1663C34.1509 29.293 33.0485 29.4756 31.9488 29.7495C25.8223 30.9718 16.5181 33.9874 18.1533 41.8513C19.5432 48.5269 27.9767 51.9104 33.9955 53.9407ZM46.2212 21.0544H33.5036C33.5457 22.713 34.2341 24.2895 35.422 25.4477C36.6099 26.6058 38.2033 27.2541 39.8624 27.2541C41.5215 27.2541 43.1149 26.6058 44.3029 25.4477C45.4908 24.2895 46.1792 22.713 46.2212 21.0544Z" fill="#181A1B"/>
<path d="M28.6143 53.8453L28.5966 58.4783H30.0887L32.0673 55.1807C30.9018 54.7742 29.7501 54.3288 28.6143 53.8453ZM21.0816 51.988C20.9862 52.4281 21.0543 52.8996 21.1974 53.3221C21.3568 53.7417 21.6076 54.1015 21.8801 54.419C22.1758 54.731 22.4606 54.9586 22.6732 55.1957C22.9116 55.4314 23.097 55.6931 23.225 55.9479C23.3395 56.2041 23.3804 56.4643 23.2537 56.7532C23.1392 57.0475 22.8817 57.3214 22.5819 57.5681C22.9996 57.5335 23.391 57.3497 23.6843 57.0503C24.0058 56.73 24.1367 56.17 24.0208 55.7135C23.8287 54.8005 23.101 54.1805 22.6704 53.7118C22.218 53.228 21.9237 52.6843 21.9046 52.0752C21.8896 51.4634 22.1635 50.7807 22.5819 50.1321C21.876 50.4469 21.2601 51.1009 21.0816 51.988ZM25.0319 54.5035C24.9665 54.7992 25.0142 55.1167 25.1096 55.4015C25.2186 55.6849 25.3876 55.9302 25.5715 56.1427C25.7718 56.3567 25.964 56.512 26.1084 56.6701C26.2706 56.8295 26.3946 57.008 26.4818 57.1811C26.5249 57.2642 26.549 57.3559 26.5523 57.4494C26.5556 57.543 26.538 57.6361 26.5009 57.7221C26.4246 57.921 26.2501 58.1077 26.0471 58.2739C26.3294 58.2489 26.5936 58.1243 26.7925 57.9224C26.9008 57.8012 26.9781 57.6556 27.0177 57.498C27.0573 57.3404 27.0581 57.1755 27.02 57.0176C26.8906 56.4003 26.3973 55.9792 26.1071 55.6631C25.7991 55.3361 25.6002 54.9681 25.5892 54.5566C25.5783 54.1396 25.7623 53.6763 26.0485 53.2376C25.7908 53.3528 25.5642 53.5277 25.3874 53.7478C25.2107 53.968 25.0888 54.227 25.0319 54.5035Z" fill="currentColor"/>
</svg>`;

const CAREERS_QUERY = `query indexPageData {
   acfOptionsCareers {
    careers {
      career {
        careerDescription
        careerIcon
        careerTitle
      }
    }
  }
}`;

type Career = { careerTitle: string; careerDescription: string; careerIcon: string };

const CareerBadge = ({ className }: { className?: string }) => {
  return (
    <div className={clsx("relative grid h-24 w-24 place-items-center", className)}>
      <span aria-hidden className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full border border-dashed border-copper/60 motion-reduce:animate-none" />
      <div
        className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-copper-gradient"
        style={{ color: "#181A1B" }}
      >
        <div
          className="h-9 w-9"
          dangerouslySetInnerHTML={{ __html: careersCoverSVG }}
        />
      </div>
    </div>
  );
};

const ArrowIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="row-arrow mt-1.5">
    <path d="M5 19 19 5m0 0H9m10 0v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Open roles as a vertical list with hairline separators and a hover arrow. */
export const CareerCards = async ({ className }: { className?: string } = {}) => {
  const data = await fetchQueryData(CAREERS_QUERY);

  if (!data) return null;

  const { career: careers } = data?.acfOptionsCareers?.careers;

  if (!careers) return null;

  return (
    <Stagger as="ul" className={clsx("w-full border-t border-line", className)}>
      {(careers as Career[]).map((career, index: number) => {
        const { careerTitle, careerDescription, careerIcon } = career;

        const careerTitleProps = {
          attributes: {
            content: `<em>${careerTitle}</em>`,
          },
          className:
            "text-lg font-semibold leading-snug md:text-xl",
          tag: "h3" as keyof JSX.IntrinsicElements,
        };

        return (
          <li className="hover-row w-full border-b border-line" key={`career-card-${index}`}>
            <div className="grid grid-cols-[auto_1fr_auto] items-start gap-4 py-6 md:gap-6 md:py-7">
              <div
                className="mt-0.5 h-7 w-7 text-brand"
                dangerouslySetInnerHTML={{ __html: careerIcon }}
              />
              <div>
                <MixedWords {...careerTitleProps} />
                <p className="mt-1.5 text-sm font-light leading-6 text-muted">
                  {careerDescription}
                </p>
              </div>
              <ArrowIcon />
            </div>
          </li>
        );
      })}
    </Stagger>
  );
};

const extendedClassMap = {
  ...classMap,
  leading: "section-head reveal lg:col-span-5 lg:row-start-1",
  careersTertiaryWrapper: "reveal flex flex-col gap-8 lg:col-span-5 lg:row-start-2 lg:self-start",
  careersTertiaryContainer:
    "flex flex-col gap-5 [&>p:first-child]:text-display-sm [&>p:first-child]:font-semibold [&>p:first-child]:text-text",
  description: "text-base font-light leading-7 text-muted md:text-lg md:leading-8",
  descriptionCnt: "text-base font-light leading-7 text-muted md:text-lg md:leading-8",
  careersBody: "lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1",
  fancyCTA: "mt-2 self-start justify-self-start lg:col-span-6 lg:col-start-7 lg:row-start-3",
};

const extendedComponentMap = {
  ...componentMap,
  careersBadge: CareerBadge,
  careersBody: CareerCards,
};

export const CareersSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section id="careers-section" className="py-24 md:py-32 lg:py-40">
      <div className="container-x grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-10 lg:gap-y-10">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
        />
      </div>
    </Section>
  );
};
