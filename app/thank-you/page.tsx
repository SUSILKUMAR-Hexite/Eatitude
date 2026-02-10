"use client";
import { useSearchParams } from "next/navigation";
// import { ContactForm } from "@/components/OldContactForm";
// import { fetchQueryData } from "@/utils/fetchQueryData";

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

const contentMap: Record<string, {title: string; message: string}> = {
  contact: {
    title: "Thank you for contacting us!",
    message: "We'll get back to you shortly."
  },
  career: {
    title: "Thank you for contacting us!",
    message: "Our HR executive will get back to you shortly"
  }
}

export default async function ThankYou() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  const params = useSearchParams();
  const type = params.get("type");

  const content = contentMap[type || ""] ?? {
    title: "Thank you for contacting us!",
    message: "We'll get back to you shortly."
  }

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <div className="flex flex-col gap-12 w-full max-w-5xl items-center justify-center">
        <div className="flex flex-col gap-3 md:gap-5 w-full">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            {content.title}
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-center font-extralight contact-form-message">
            {content.message}
          </p>
        </div>
      </div>
    </main>
  );
}
