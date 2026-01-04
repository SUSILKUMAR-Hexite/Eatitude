// import { ContactForm } from "@/components/OldContactForm";
// import { fetchQueryData } from "@/utils/fetchQueryData";

import { Section } from "@/components";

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

const pointsClass =
  "font-bold text-lg md:text-xl lg:text-2xl policy-heading bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative";

const primaryTextClass =
  "leading-7 md:leading-8 text-sm md:text-base lg:text-lg policy-primary-text";

export default async function TermsConditions() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Terms & Conditions
          </h1>
        </div>
        <div className="flex flex-col gap-4 md:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* 1 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="Introduction" className={`${pointsClass}`}>
                Introduction
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Welcome to Eatitude.com. These terms and conditions outline the
              rules and regulations for the use of Eatitude’s Website, located
              at{" "}
              <a href="/" target="_blank" rel="noopener noreferrer" className="mixed-words">
                <span className="bold">www.eatitude.com.</span>
              </a>
            </p>
            <p className={`${primaryTextClass}`}>
              By accessing this website, we assume you accept these terms and
              conditions. Do not continue to use Eatitude if you do not agree to
              all of the terms and conditions stated on this page.
            </p>
          </div>
          {/* 2 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="Cookies" className={`${pointsClass}`}>
                Cookies
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We employ the use of cookies. By accessing Eatitude, you agreed to
              use cookies in agreement with Eatitude’s Privacy Policy.
            </p>
            <p className={`${primaryTextClass}`}>
              Most interactive websites use cookies to let us retrieve the
              user’s details for each visit. Cookies are used by our website to
              enable the functionality of certain areas to make it easier for
              people visiting our website. Some of our affiliate/advertising
              partners may also use cookies.
            </p>
          </div>
          {/* 3 */}
          <div className="flex flex-col gap-2">
            <p className={`${primaryTextClass}`}>
              <strong data-text="License" className={`${pointsClass}`}>
                License
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Unless otherwise stated, Eatitude and/or its licensors own the
              intellectual property rights for all material on Eatitude. All
              intellectual property rights are reserved. You may access this
              from Eatitude for your own personal use subjected to restrictions
              set in these terms and conditions.
            </p>
            <p className={`${primaryTextClass}`}>You must not:</p>
            <ul className={`${primaryTextClass} policy-lists`}>
              <li>Republish material from Eatitude</li>
              <li>Sell, rent, or sub-license material from Eatitude</li>
              <li>Reproduce, duplicate, or copy material from Eatitude</li>
              <li>Redistribute content from Eatitude</li>
            </ul>
            <p className={`${primaryTextClass}`}>
              This Agreement shall begin on the date hereof.
            </p>
          </div>
          {/* 4 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="User Comments" className={`${pointsClass}`}>
                User Comments
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Parts of this website offer an opportunity for users to post and
              exchange opinions and information in certain areas of the website.
              Eatitude does not filter, edit, publish, or review Comments prior
              to their presence on the website. Comments do not reflect the
              views and opinions of Eatitude, its agents, and/or affiliates.
              Comments reflect the views and opinions of the person who post
              their views and opinions. To the extent permitted by applicable
              laws, Eatitude shall not be liable for the Comments or for any
              liability, damages, or expenses caused and/or suffered as a result
              of any use of and/or posting of and/or appearance of the Comments
              on this website.
            </p>
            <p className={`${primaryTextClass}`}>
              Eatitude reserves the right to monitor all Comments and to remove
              any Comments which can be considered inappropriate, offensive, or
              causes breach of these Terms and Conditions.
            </p>
            <p className={`${primaryTextClass}`}>
              You warrant and represent that:
            </p>
            <ul className={`${primaryTextClass} policy-lists`}>
              <li>
                You are entitled to post the Comments on our website and have
                all necessary licenses and consents to do so;
              </li>
              <li>
                The Comments do not invade any intellectual property right,
                including without limitation copyright, patent, or trademark of
                any third party;
              </li>
              <li>
                The Comments do not contain any defamatory, libelous, offensive,
                indecent, or otherwise unlawful material which is an invasion of
                privacy;
              </li>
              <li>
                The Comments will not be used to solicit or promote business or
                custom or present commercial activities or unlawful activity.
              </li>
            </ul>
            <p className={`${primaryTextClass}`}>
              You hereby grant Eatitude a non-exclusive license to use,
              reproduce, edit, and authorize others to use, reproduce, and edit
              any of your Comments in any and all forms, formats, or media.
            </p>
          </div>
          {/* 5 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong
                data-text="Hyperlinking to our Content"
                className={`${pointsClass}`}
              >
                Hyperlinking to our Content
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Organizations may link to our website without prior written approval.
            </p>
          </div>
          {/* 6 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong
                data-text="iFrames"
                className={`${pointsClass}`}
              >
                iFrames
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
             Without prior approval and written permission, you may not create frames around our Webpages that alter in any way the visual presentation or appearance of our Website.
            </p>
          </div>
          {/* 7 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong
                data-text="Content Liability"
                className={`${pointsClass}`}
              >
                Content Liability
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We shall not be held responsible for any content that appears on your Website. You agree to protect and defend us against all claims that are rising on your Website. No link(s) should appear on any Website that may be interpreted as libelous, obscene, or criminal, or which infringes, otherwise violates, or advocates the infringement or other violation of, any third party rights.
            </p>
          </div>
          {/* 8 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="Reservation of Rights" className={`${pointsClass}`}>
                Reservation of Rights
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request. We also reserve the right to amend these terms and conditions and its linking policy at any time. By continuously linking to our Website, you agree to be bound to and follow these linking terms and conditions.
            </p>
          </div>
          {/* 9 */}
           <div className="flex flex-col gap-2">
            <p>
              <strong data-text="Removal of links from our website" className={`${pointsClass}`}>
                Removal of links from our website
              </strong>
            </p>
            <p className={`${primaryTextClass}`}>
              If you find any link on our Website that is offensive for any reason, you are free to contact and inform us at any moment. We will consider requests to remove links but we are not obligated to or so or to respond to you directly.
            </p>
            <p className={`${primaryTextClass}`}>
              We do not ensure that the information on this website is correct. We do not warrant its completeness or accuracy; nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
