import { ContactForm } from "@/components/ContactForm";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { ClassMapType } from "@/utils/types";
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
      </div>
    </main>
  );
}
