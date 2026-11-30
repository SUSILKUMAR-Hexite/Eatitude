import { Section } from "@components";
import Image from "next/image";
import { ClassMapType, GroupedEditorBlock } from "@/utils/types";
import { classMap, componentMap } from "@/pageUtils";
import { BlockRenderer } from "@/utils/BlockRenderer";

const OurStoryCoverImage = ({ block }: { block: any }) => {
  const { attributes } = block.innerBlocks[0];

  const { alt, url, title } = attributes;

  return (
    <figure className="w-60 md:w-80 min-w-60 md:min-w-80 aspect-square mb-6 md:mb-0 bubbles md:self-start">
      <Image
        src={url}
        alt={title}
        title={title}
        className="w-full h-full object-contain"
        style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,.25)" }}
        width={400}
        height={400}
        sizes="(min-width: 768px) 400px, 90vw"
      />
    </figure>
  );
};

const extendedClassMap: ClassMapType = {
  ...classMap,
  ourStoryTertiaryWrapper: "flex flex-col gap-4 max-w-[500px] md:max-w-full",
  ourStoryArticle:
    "flex flex-col my-4 mx-0 md:mx-8 max-w-[500px] md:max-w-full md:flex-row gap-8 md:gap-4 items-center",
  description: "leading-7 md:leading-8 text-sm md:text-base lg:text-lg",
  descriptionCnt: "leading-7 md:leading-8 text-sm md:text-base lg:text-lg",
  ourStoryFigureCaption: "flex flex-col gap-4",
};

const tagMap = {
  ourStoryArticle: "article",
  ourStoryFigureCaption: "figcaption",
};

const extendedComponentMap = {
  ...componentMap,
  ourStoryFigure: OurStoryCoverImage,
};

export const OurStorySection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="max-w-5xl" id="our-story-section">
      <BlockRenderer
        classMap={extendedClassMap}
        componentMap={extendedComponentMap}
        blocks={blocks}
        tagMap={tagMap}
      />
    </Section>
  );
};

// export const OurStorySection = () => {
//   return (
//     <Section className="max-w-5xl" id="our-story-section">
//       <SectionLeading
//         title={"Our Story"}
//         subtitle={"The Journey That Defines Us"}
//       />
//       <div className="flex flex-col my-4 mx-0 md:mx-8 max-w-[500px] md:max-w-full gap-4">
//         <article className="flex flex-col md:flex-row gap-8 md:gap-4 items-center">
//           <figure className="w-60 md:w-80 min-w-60 md:min-w-80 aspect-square mb-6 md:mb-0 bubbles md:self-start">
//             <Image
//               src="/chef-holding-forks.png"
//               alt="Chef Holding Forks"
//               className="w-full h-full object-contain"
//               style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,.25)" }}
//               width={400}
//               height={400}
//             />
//           </figure>
//           <figcaption className="flex flex-col gap-4">
//             <MixedWords
//               className="leading-7 md:leading-8 text-sm md:text-base lg:text-lg"
//               tag="p"
//             >
//               Chef Koushik S., fondly known as{" "}
//               <span className="highlight">The Mad Chef</span>, found his love
//               for cooking at just five years old. A graduate of IHM Bangalore
//               with over 25 years in the F&B industry, he has built a reputation
//               as one of India’s most innovative food and beverage consultants,
//               fusing creativity with business insight.
//             </MixedWords>
//             <MixedWords
//               className="leading-7 md:leading-8 text-sm md:text-base lg:text-lg"
//               tag="p"
//             >
//               A defining moment came in 2003, when{" "}
//               <span className="highlight">Mukesh Ambani</span> introduced him as
//               The Mad Chef to{" "}
//               <span className="highlight">Amitabh Bachchan</span>—setting the
//               stage for a bold culinary journey.
//             </MixedWords>
//           </figcaption>
//         </article>
//       </div>
//         <div className="flex flex-col gap-4 max-w-[500px] md:max-w-full">
//           <MixedWords
//             className="leading-7 md:leading-8 text-sm md:text-base lg:text-lg mix-blend-difference"
//             tag="p"
//           >
//             As an F&B consultant, Chef Koushik has worked with global kitchens,
//             appeared in movies and top TV shows like{" "}
//             <span className="highlight">MasterChef Tamil</span>,{" "}
//             <span className="highlight">Top Cooku Dupe Cooku</span>, and{" "}
//             <span className="highlight">Cook With Comali</span>, and guided
//             numerous brands toward scalable success.
//           </MixedWords>
//           <MixedWords
//             className="leading-7 md:leading-10 text-sm md:text-base lg:text-lg"
//             tag="p"
//           >
//             Eatitude was founded to simplify the journey from food idea to
//             profitable brand. Today, we’re a leading food and beverage
//             consulting company helping local and global food and beverage
//             businesses streamline operations, cut costs, and scale sustainably.
//           </MixedWords>
//         </div>
//     </Section>
//   );
// };
