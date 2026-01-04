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

const pointsClass = "font-bold text-lg md:text-xl lg:text-2xl policy-heading bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative";

const primaryTextClass = "leading-7 md:leading-8 text-sm md:text-base lg:text-lg policy-primary-text";

export default async function PrivacyPolicy() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Privacy Policy
          </h2>
        </div>
        <div className="flex flex-col gap-4 md:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* 1 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="1. Introduction" className={`${pointsClass}`}>1. Introduction</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Welcome to Eatitude.com. At Eatitude, we are committed to
              protecting your privacy. This Privacy Policy explains how we
              collect, use, disclose, and safeguard your information when you
              visit our website. Please read this privacy policy carefully. If
              you do not agree with the terms of this privacy policy, please do
              not access the site.
            </p>
          </div>
          {/* 2 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="2. Information We Collect" className={`${pointsClass}`}>2. Information We Collect</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We may collect information about you in a variety of ways. The
              information we may collect on the Site includes:
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong className="highlight no-anim">&nbsp;Personal Data:&nbsp;</strong>&nbsp;
              Personally identifiable information, such as your name, shipping
              address, email address, and telephone number, and demographic
              information, such as your age, gender, hometown, and interests,
              that you voluntarily give to us when you register with the Site or
              when you choose to participate in various activities related to
              the Site, such as online chat and message boards.
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong className="highlight no-anim">&nbsp;Derivative Data:&nbsp;</strong>&nbsp;
              Information our servers automatically collect when you access the
              Site, such as your IP address, your browser type, your operating
              system, your access times, and the pages you have viewed directly
              before and after accessing the Site.
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong className="highlight no-anim">&nbsp;Financial Data:&nbsp;</strong>&nbsp;
              Financial information, such as data related to your payment method
              (e.g., valid credit card number, card brand, expiration date) that
              we may collect when you purchase, order, return, exchange, or
              request information about our services from the Site.
            </p>
          </div>
          {/* 3 */}
          <div className="flex flex-col gap-2">
            <p className={`${primaryTextClass}`}>
              <strong data-text="3. Use of Your Information" className={`${pointsClass}`}>3. Use of Your Information</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Having accurate information about you permits us to provide you
              with a smooth, efficient, and customized experience. Specifically,
              we may use information collected about you via the Site to:
            </p>
            <ul className={`${primaryTextClass} policy-lists`}>
              <li>Create and manage your account.</li>
              <li>
                Process your transactions and send you related information.
              </li>
              <li>Email you regarding your account or order.</li>
              <li>
                Fulfill and manage purchases, orders, payments, and other
                transactions related to the Site.
              </li>
              <li>
                Send you updates about promotions, upcoming events, and other
                news about products and services offered by us and our partners.
              </li>
              <li>
                Improve the functionality of our website and your user
                experience
              </li>
            </ul>
          </div>
          {/* 4 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="4. Disclosure of Your Information" className={`${pointsClass}`}>4. Disclosure of Your Information</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We may share information we have collected about you in certain
              situations. Your information may be disclosed as follows:
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong className="highlight no-anim">&nbsp;By Law or to Protect Rights:&nbsp;</strong>&nbsp;
              If we believe the release of information about you is necessary to
              respond to legal process, to investigate or remedy potential
              violations of our policies, or to protect the rights, property,
              and safety of others, we may share your information as permitted
              or required by any applicable law, rule, or regulation.
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong className="highlight no-anim">&nbsp;Business Transfers:&nbsp;</strong>&nbsp;
              We may share or transfer your information in connection with, or
              during negotiations of, any merger, sale of company assets,
              financing, or acquisition of all or a portion of our business to
              another company.
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong className="highlight no-anim">&nbsp;Third-Party Service Providers:&nbsp;</strong>&nbsp;
              We may share your information with third parties that perform
              services for us or on our behalf, including payment processing,
              data analysis, email delivery, hosting services, customer service,
              and marketing assistance.
            </p>
            <p className={`${primaryTextClass} mixed-words`}>
              <strong  className="highlight no-anim">&nbsp;Marketing Communications:&nbsp;</strong>&nbsp;
              With your consent, or with an opportunity for you to withdraw
              consent, we may share your information with third parties for
              marketing purposes, as permitted by law.
            </p>
          </div>
          {/* 5 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="5. Security of Your Information" className={`${pointsClass}`}>5. Security of Your Information</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We use administrative, technical, and physical security measures
              to help protect your personal information. While we have taken
              reasonable steps to secure the personal information you provide to
              us, please be aware that despite our efforts, no security measures
              are perfect or impenetrable, and no method of data transmission
              can be guaranteed against any interception or other type of
              misuse.
            </p>
          </div>
          {/* 6 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="6. Policy for Children" className={`${pointsClass}`}>6. Policy for Children</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We do not knowingly solicit information from or market to children
              under the age of 13. If we learn that we have collected personal
              information from a child under age 13 without verification of
              parental consent, we will delete that information as quickly as
              possible. If you believe we might have any information from or
              about a child under 13, please contact us.
            </p>
          </div>
          {/* 7 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="7. Changes to This Privacy Policy" className={`${pointsClass}`}>7. Changes to This Privacy Policy</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              We may update this Privacy Policy from time to time in order to
              reflect, for example, changes to our practices or for other
              operational, legal, or regulatory reasons. We will notify you of
              any changes by posting the new Privacy Policy on our Site. You are
              advised to review this Privacy Policy periodically for any
              changes.
            </p>
          </div>
          {/* 8 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="8. Contact Us" className={`${pointsClass}`}>8. Contact Us</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              If you have questions or comments about this Privacy Policy,
              please contact us{" "}
              <a href="mailto:koushik@eatitude.com" target="_blank" rel="noopener noreferrer" className="mixed-words">
                <span className="bold">koushik@eatitude.com</span>
              </a>
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
