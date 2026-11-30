import { SITE } from "@/utils/site";
import { ContactForm } from "@/components/ContactForm";
import { fetchQueryData } from "@/utils/fetchQueryData";
import groupByParent from "@/utils/groupByParent";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { BlockRenderer } from "@/utils/BlockRenderer";

const QUERY: string = `query indexPageData {
  nodeByUri(uri: "/contact") {
    ... on Page {
      id
      editorBlocks {
        clientId
        type
        parentClientId
        ... on CoreParagraph {
          anchor
          attributes {
            content
            anchor
          }
        }
        ... on CoreGroup {
          anchor
        }
        ... on CoreHeading {
          anchor
          attributes {
            content
            level
            anchor
          }
        }
        ... on CoreImage {
          anchor
          attributes {
            alt
            url
            title
          }
        }
        ... on ContactForm7ContactFormSelector {
          apiVersion
          attributes {
            id
            hash
          }
          clientId
        }
      }
    }
  }
}`;

const extendedTagMap = {
  ...tagMap,
  title: "h1",
  titleCnt: "h1",
  contactFormSection: "section",
};

const extendedClassMap = {
  ...classMap,
  leading: "page-hero flex flex-col gap-6 lg:sticky lg:top-32 lg:col-span-5",
  title: "page-title font-bold",
  titleCnt: "page-title font-bold",
  subtitle: "max-w-md text-lead font-light text-muted",
  contactFormSection:
    "flex w-full min-w-0 flex-col gap-6 lg:col-span-7 lg:col-start-6",
};

const extendedComponentMap = {
  ...componentMap,
  contactFormSection: ContactForm,
};

export default async function Contact() {
  const data = await fetchQueryData(QUERY);

  const blocks = groupByParent(data?.nodeByUri?.editorBlocks ?? []);

  const { innerBlocks } = blocks[0] || {};

  if (!innerBlocks) return null;

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <section className="relative w-full pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="container-x grid grid-cols-1 items-start gap-x-10 gap-y-12 lg:grid-cols-12">
          <BlockRenderer
            classMap={extendedClassMap}
            componentMap={extendedComponentMap}
            tagMap={extendedTagMap}
            blocks={innerBlocks}
          />
        </div>
      </section>
      <section aria-labelledby="visit-us" className="relative w-full border-t border-line py-20 md:py-28">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="reveal flex flex-col gap-6 lg:col-span-4">
            <h2 id="visit-us" className="text-display-md font-bold">
              Visit Our Chennai Office
            </h2>
            <address className="not-italic text-base font-light leading-8 text-muted">
              {SITE.name} Head Quarters, {SITE.address.streetAddress}, {SITE.address.addressLocality} {SITE.address.postalCode}
              <br />
              <a href={`mailto:${SITE.email}`} className="u-link text-text">{SITE.email}</a>
              {" · "}
              <a href={`tel:${SITE.phone.replace(/-/g, "")}`} className="u-link text-text">{SITE.phone.replace(/-/g, " ")}</a>
            </address>
          </div>
          <div data-reveal="clip" className="relative w-full overflow-hidden border border-line aspect-[4/3] md:aspect-[16/9] lg:col-span-8 lg:aspect-[16/10]">
            <iframe
              title="Map showing Eatitude's office in Uthandi, Chennai"
              src={`https://www.google.com/maps?q=${SITE.geo.latitude},${SITE.geo.longitude}&z=16&output=embed`}
              className="h-full w-full border-0 grayscale-[0.6] invert-[0.92] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
