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
  contactFormSection:
    "flex gap-4 items-center justify-center w-full px-2 flex-col",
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
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1 min-h-svh flex-col items-center">
      <div className="flex flex-col gap-12 w-full max-w-6xl items-center justify-center my-4">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          tagMap={extendedTagMap}
          blocks={innerBlocks}
        />
        <section aria-labelledby="visit-us" className="w-full px-6 flex flex-col gap-4">
          <h2 id="visit-us" className="font-bold text-xl md:text-2xl text-center">
            Visit Our Chennai Office
          </h2>
          <address className="not-italic text-center text-xs md:text-sm lg:text-base font-light leading-6">
            {SITE.name} Head Quarters, {SITE.address.streetAddress}, {SITE.address.addressLocality} {SITE.address.postalCode}
            <br />
            <a href={`mailto:${SITE.email}`} className="hover:text-[#e27735]">{SITE.email}</a>
            {" · "}
            <a href={`tel:${SITE.phone.replace(/-/g, "")}`} className="hover:text-[#e27735]">{SITE.phone.replace(/-/g, " ")}</a>
          </address>
          <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden">
            <iframe
              title="Map showing Eatitude's office in Uthandi, Chennai"
              src={`https://www.google.com/maps?q=${SITE.geo.latitude},${SITE.geo.longitude}&z=16&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </main>
  );
}
