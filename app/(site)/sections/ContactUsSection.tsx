import { Section } from "@/components";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap, tagMap } from "@/pageUtils";
import { GroupedEditorBlock } from "@/utils/types";
import { FramedPanel } from "@/components/FramedPanel";

const extendedClassMap = {
  ...classMap,
  leading: "section-head section-head--center reveal",
  descriptionContainer: "mt-6",
  description: "reveal mx-auto max-w-2xl text-center text-lead font-light text-muted",
  fancyCTA: "mt-10",
};

export const ContactUsSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section id="contact-us-section" className="py-24 md:py-32 lg:py-40">
      <div className="container-x">
        <FramedPanel className="flex flex-col items-center text-center">
          <BlockRenderer
            blocks={blocks}
            classMap={extendedClassMap}
            tagMap={tagMap}
            componentMap={componentMap}
          />
        </FramedPanel>
      </div>
    </Section>
  );
};
