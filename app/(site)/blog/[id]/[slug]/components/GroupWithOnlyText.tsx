import { AttrsType, ClassMapKey, GroupedEditorBlock } from "@/utils/types";
import { JSX } from "react";
import { classMap } from "../pageUtils";
import { MixedWords } from "@/components";

const GroupHeading = ({ attrs }: { attrs: AttrsType }) => {
  const { level } = attrs;

  const content = attrs?.content ?? "";

  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  const classNames = "secondary mt-6 text-display-sm font-semibold text-text";

  return (
    <Tag className={classNames} dangerouslySetInnerHTML={{ __html: content }} />
  );
};

const GroupText = ({ attrs }: { attrs: AttrsType }) => {
  const classNames = "blog-text";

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
    <div className="my-2 flex flex-col gap-4">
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
