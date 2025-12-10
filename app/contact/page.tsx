import { ContactForm } from "@/components/ContactForm";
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

export default async function Contact() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <div className="flex flex-col gap-12 w-full max-w-5xl items-center justify-center my-4">
        <div className="flex flex-col gap-3 md:gap-5 w-full">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Contact Us
          </h2>
          {/* <p className="text-sm md:text-base lg:text-lg text-center font-extralight contact-form-message">
            You’ve got the passion. We’ve got the plan. Let’s create a business
            that tastes like success.
          </p> */}
        </div>
        <div className="flex gap-4 items-center justify-center w-full px-2">
          {/* <div className="w-[300px] h-[300px] min-w-[300px] border"></div> */}
          <ContactForm/>
        </div>
      </div>
    </main>
  );
}
