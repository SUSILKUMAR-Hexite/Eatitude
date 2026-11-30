import { PolicyToc } from "@/components/PolicyToc";

const pointsClass = "block scroll-mt-32 text-display-sm font-semibold text-text";

const primaryTextClass = "prose-body";

export default async function PrivacyPolicy() {

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <section className="relative w-full border-b border-line">
        <div className="page-hero container-x flex flex-col gap-6 pb-14 pt-10 md:pb-20 md:pt-14">
          <h1 className="page-title font-bold">
            Privacy Policy
          </h1>
        </div>
      </section>
      <section className="relative w-full py-16 md:py-24">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          <aside className="lg:col-span-3">
            <PolicyToc />
          </aside>
          <article id="policy-article" className="flex max-w-[68ch] flex-col gap-12 lg:col-span-8 lg:col-start-5 [&>div]:gap-4 [&>div]:border-t [&>div]:border-line [&>div]:pt-10 [&_strong.highlight]:font-semibold [&_strong.highlight]:text-brand-soft">
          {/* 1 */}
          <div className="flex flex-col gap-2">
            <p>
              <strong data-text="1. Introduction" data-toc className={`${pointsClass}`}>1. Introduction</strong>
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
              <strong data-text="2. Information We Collect" data-toc className={`${pointsClass}`}>2. Information We Collect</strong>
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
              <strong data-text="3. Use of Your Information" data-toc className={`${pointsClass}`}>3. Use of Your Information</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              Having accurate information about you permits us to provide you
              with a smooth, efficient, and customized experience. Specifically,
              we may use information collected about you via the Site to:
            </p>
            <ul className={`${primaryTextClass} dash-list flex flex-col gap-2`}>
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
              <strong data-text="4. Disclosure of Your Information" data-toc className={`${pointsClass}`}>4. Disclosure of Your Information</strong>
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
              <strong data-text="5. Security of Your Information" data-toc className={`${pointsClass}`}>5. Security of Your Information</strong>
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
              <strong data-text="6. Policy for Children" data-toc className={`${pointsClass}`}>6. Policy for Children</strong>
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
              <strong data-text="7. Changes to This Privacy Policy" data-toc className={`${pointsClass}`}>7. Changes to This Privacy Policy</strong>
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
              <strong data-text="8. Contact Us" data-toc className={`${pointsClass}`}>8. Contact Us</strong>
            </p>
            <p className={`${primaryTextClass}`}>
              If you have questions or comments about this Privacy Policy,
              please contact us{" "}
              <a href="mailto:tandav@eatitude.com" target="_blank" rel="noopener noreferrer" className="mixed-words">
                <span className="bold">tandav@eatitude.com</span>
              </a>
            </p>
          </div>
        </article>
        </div>
      </section>
    </main>
  );
}
