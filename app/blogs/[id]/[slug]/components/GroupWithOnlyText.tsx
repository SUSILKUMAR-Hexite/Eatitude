import { AttrsType, ClassMapKey, GroupedEditorBlock } from "@/utils/types";
import { JSX } from "react";
import { classMap } from "../pageUtils";
import { MixedWords } from "@/components";

const GroupHeading = ({ attrs }: { attrs: AttrsType }) => {
  const { level } = attrs;

  const content = attrs?.content ?? "";

  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  const classNames = "text-2xl md:text-3xl secondary font-medium";

  return (
    <Tag className={classNames} dangerouslySetInnerHTML={{ __html: content }} />
  );
};

const GroupText = ({ attrs }: { attrs: AttrsType }) => {
  const classNames = "font-light blog-text";

  const data = {
    attributes: attrs,
    className: classNames,
    anim: false,
    tag: "p" as keyof JSX.IntrinsicElements,
  };

  return <MixedWords {...data} />;
};

export const GroupWithOnlyText = ({ block }: { block: GroupedEditorBlock }) => {
  const blocks = block.innerBlocks ?? [];

  return (
    <div className="flex flex-col gap-1 md:gap-2 my-2">
      {blocks.map((block: GroupedEditorBlock) => {
        const { clientId, type } = block;

        const attributes = block?.attributes ?? {};

        switch (type) {
          case "CoreHeading":
            return <GroupHeading attrs={attributes} key={clientId} />;
          case "CoreParagraph":
            return <GroupText attrs={attributes} key={clientId} />;
        }
      })}
    </div>
  );
};
