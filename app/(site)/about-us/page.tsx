// import { ContactForm } from "@/components/OldContactForm";
// import { fetchQueryData } from "@/utils/fetchQueryData";

import { MixedWords, OutroSection, Section } from "@/components";
import { JSX } from "react";
import { AchievementsBody, WhatWeDoBody } from "@/(site)/sections";
import { FancyCard } from "@/components/FancyCard";

// const QUERY: string = `query indexPageData {
//   nodeByUri(uri: "/") {
//     ... on Page {
//       id
//       editorBlocks {
//         clientId
//         type
//         parentClientId
//         ... on CoreParagraph {
//           anchor
//           attributes {
//             content
//             anchor
//           }
//         }
//         ... on CoreGroup {
//           anchor
//         }
//         ... on CoreHeading {
//           anchor
//           attributes {
//             content
//             level
//             anchor
//           }
//         }
//         ... on CoreImage {
//           anchor
//           attributes {
//             alt
//             url
//             title
//           }
//         }
//       }
//     }
//   }
// }`;

const data = [
  {title: 'Innovation', description: 'We push the boundaries of creativity to deliver cutting-edge culinary and operational solutions.', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="currentColor"><path d="M16 7a8.36 8.36 0 0 0-8 8 8.4 8.4 0 0 0 2.29 5.7A4.56 4.56 0 0 1 12 24a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1 4.46 4.46 0 0 1 1.69-3.28A7.87 7.87 0 0 0 24 15a8.17 8.17 0 0 0-2.44-5.83A7.67 7.67 0 0 0 16 7Zm4.34 12.28A6.87 6.87 0 0 0 18.09 23h-4.18a7 7 0 0 0-2.2-3.71A6.41 6.41 0 0 1 10 15a6.29 6.29 0 0 1 6-6 5.63 5.63 0 0 1 4.13 1.6A6.16 6.16 0 0 1 22 15a5.93 5.93 0 0 1-1.69 4.28ZM19 26h-6a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2ZM18 29h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2ZM16 5a1 1 0 0 0 1-1V2a1 1 0 0 0-2 0v2a1 1 0 0 0 1 1ZM5 14H3a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2ZM29 14h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2ZM25.9 5.1a1 1 0 0 0-1.41 0l-1.42 1.41a1 1 0 0 0 0 1.42 1 1 0 0 0 .71.29 1 1 0 0 0 .71-.29l1.41-1.42a1 1 0 0 0 0-1.41ZM8.93 7.93a1 1 0 0 0 0-1.42L7.51 5.1A1 1 0 0 0 6.1 6.51l1.41 1.42a1 1 0 0 0 .71.29 1 1 0 0 0 .71-.29Z"/></svg>'},
  {title: 'Integrity', description: 'We believe in honest and transparent relationships with our clients.', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="currentColor"><path d="m30.68 19.05-1.9.64-1.65-9.06 4.24-1.7a1 1 0 1 0-.74-1.86l-5 2a1 1 0 0 0-.63 1.11v.18l-2.39 1.19a1 1 0 0 1-1.05-.09L19.13 9.6a3 3 0 0 0-1.8-.6h-2.71a2 2 0 0 0-1.78 1.09L11.05 10a1 1 0 0 0-.5.11l-1.67.83L6 10.22v-.13a1 1 0 0 0-.55-1l-4-2a1 1 0 0 0-.9 1.78l3.39 1.7-.82 9.06-1.8-.6A1 1 0 1 0 .68 21l3 1A1.19 1.19 0 0 0 4 22a1.1 1.1 0 0 0 .55-.16 1 1 0 0 0 .45-.75l.08-.93 1.29.64a3.07 3.07 0 0 0 1.09 1.89l5.77 4.14a2 2 0 0 0 2.84-.3 2.91 2.91 0 0 0 2.36-.13l5.41-2.7a2.31 2.31 0 0 0 1.24-1.7 1.71 1.71 0 0 0 0-.32l1.9-.63v.12a1 1 0 0 0 .47.68A1 1 0 0 0 28 22a1.19 1.19 0 0 0 .32-.05l3-1a1 1 0 1 0-.64-1.9Zm-22 2.06a1 1 0 0 1-.3-1.11.2.2 0 0 1 .15-.14c.06 0 .14 0 .26.08l6.05 4.37-.33 1Zm14.26.8-5.41 2.7a1 1 0 0 1-.76.06 2 2 0 0 0-.72-1.92l-6-4.37A2.22 2.22 0 0 0 8 18a2.19 2.19 0 0 0-1.18.84l-1.36-.68a.61.61 0 0 0-.18-.05l.53-5.83 3 .74L9 13a1 1 0 0 0 .45-.11l1.76-.89h.65l-.75 1.51a1 1 0 0 0 .44 1.34l.21.11a3 3 0 0 0 3.83-1h1l6.38 7.29a1.19 1.19 0 0 0 .09.15.26.26 0 0 1 .08.25.27.27 0 0 1-.14.26Zm1.36-2.07-6.56-7.5A1 1 0 0 0 17 12h-2a1 1 0 0 0-.89.55l-.11.21a1 1 0 0 1-.5.47L14.62 11h2.71a1 1 0 0 1 .6.2l2.48 1.86a3 3 0 0 0 3.14.28l1.87-.93 1.21 6.66Z"/></svg>'},
  {title: 'Excellence', description: 'Our commitment to excellence ensures that we maintain the highest standards in every aspect of our service, delivering outstanding results for our clients.', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="currentColor"  viewBox="0 0 32 32"><path d="M29.81 4.42a1 1 0 0 0-1.26-.31l-1.31.65.65-1.31a1 1 0 0 0-1.6-1.16l-4 4A1 1 0 0 0 22 7v1.59l-6.71 6.7a1 1 0 0 0 0 1.42 1 1 0 0 0 1.42 0l6.7-6.71H25a1 1 0 0 0 .71-.29l4-4a1 1 0 0 0 .1-1.29Z"/><path d="M13.09 15.29a2.38 2.38 0 0 1 .15-.45.08.08 0 0 1 0-.05 2.83 2.83 0 0 1 .62-.91l2.81-2.81A5.2 5.2 0 0 0 16 11a5 5 0 1 0 5 5 5.2 5.2 0 0 0-.07-.69l-2.81 2.81a2.9 2.9 0 0 1-.9.62h-.06a2.38 2.38 0 0 1-.45.15h-.11a3 3 0 0 1-1.2 0h-.11a2.38 2.38 0 0 1-.45-.15h-.05a3 3 0 0 1-1.53-1.53.08.08 0 0 1 0-.05 2.38 2.38 0 0 1-.15-.45v-.11a3 3 0 0 1 0-1.2Z"/><path d="M19.87 7.89A8.8 8.8 0 0 0 16 7a9 9 0 1 0 9 9 8.8 8.8 0 0 0-.89-3.87l-1.52 1.53a7 7 0 1 1-4.25-4.25Z"/><path d="M27.12 11.12a3 3 0 0 1-1 .65A10.83 10.83 0 0 1 27 16 11 11 0 1 1 16 5a10.83 10.83 0 0 1 4.23.85 3 3 0 0 1 .65-1l.63-.64A12.86 12.86 0 0 0 16 3a13 13 0 1 0 13 13 12.86 12.86 0 0 0-1.24-5.51Z"/></svg>'}
]

export default async function AboutUs() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  const titleProps = {
    attributes: {
      content: `<em>Turning Culinary</em> Visions Into Reality`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `About <em>Eatitude</em>`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section animate={false} className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <MixedWords {...titleProps} />
          <p className="text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base text-balance">
            Eatitude began as a Food & Beverage Business Consulting. Serving the
            F&B Industry for over 2 decades, founded on a passion for
            transforming traditional dining experiences. Today, we stand as
            global leaders in restaurant consulting, helping clients around the
            world innovate and thrive in the competitive food and beverage
            industry.
          </p>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...anotherTitleProps} />
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base text-balance">
            Today, we stand as global leaders in restaurant consulting, helping
            clients around the world innovate and thrive in the competitive food
            and beverage industry.
          </p>
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base text-balance">
            Our mission is to empower food and beverage establishments to
            maximize their potential. We provide comprehensive solutions that
            save time, reduce costs, and increase profitability, helping our
            clients succeed in an ever-evolving marketplace.
          </p>
        </div>
      </Section>
      <Section className="max-w-5xl relative my-6">
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Achievements
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-center font-extralight">
            At Eatitude, we specialize in every aspect of restaurant creation
            and management
          </p>
        </div>
        <AchievementsBody/>
      </Section>
      <Section className="max-w-5xl relative my-6">
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Discover Eatitude
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-center font-extralight">
            At Eatitude, we specialize in every aspect of restaurant creation and management
          </p>
        </div>
        <WhatWeDoBody/>
      </Section>
      <Section className="max-w-5xl relative my-6">
        <div className="flex flex-col items-center gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Values
          </h2>
        </div>
        <FancyCard infos={data}/>
      </Section>
      <OutroSection/>
    </main>
  );
}
