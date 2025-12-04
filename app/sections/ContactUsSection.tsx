import { Section } from "@/components";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { GroupedEditorBlock } from "@/utils/types";
import { ContactForm } from "@/components/ContactForm";

const extendedClassMap = {
  ...classMap,
  fancyCTA: "leading-6 text-center inline-block text-pretty",
  description: 'text-sm md:text-base lg:text-lg text-center font-extralight my-4 md:my-6'
};

export const ContactUsSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section id="contact-us-section" className="relative max-w-5xl my-6">
      <div className="bubble orange top-right opacity-50" />
      <div className="bubble gray bottom-left opacity-50" />
      <div className="flex">
        <div className="flex-col">
          <BlockRenderer
            blocks={blocks}
            classMap={extendedClassMap}
            tagMap={tagMap}
            componentMap={componentMap}
          />
        </div>
        {/* <ContactForm/> */}
      </div>
    </Section>
  );
};
