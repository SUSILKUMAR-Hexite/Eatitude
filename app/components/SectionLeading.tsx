import { GroupedEditorBlock, AttrsType, ClassMapKey } from "@/utils/types";
import { JSX } from "react";
import { MixedWords } from "./MixedWords";
import { classMap } from "@/pageUtils";

const LeadingTitle = ({ attrs }: { attrs: AttrsType }) => {
  const { level } = attrs;

  const anchor = attrs.anchor as ClassMapKey | undefined;

  const content = attrs?.content ?? "";

  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  const classNames = anchor ? classMap[anchor] ?? "" : "";

  if (anchor === "title") {
    return (
      <Tag
        className={classNames}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  if(anchor === "titleCnt"){
    const data = {
      attributes: attrs,
      className: classNames,
      tag: Tag,
    }

    return (
      <MixedWords {...data}/>
    )
  }

  return <Tag className={classNames} dangerouslySetInnerHTML={{__html: content}}/>;
};

const LeadingSubtitle = ({ attrs }: { attrs: AttrsType }) => {
  const anchor = attrs.anchor as ClassMapKey | undefined;

  const content = attrs?.content ?? "";

  const classNames = anchor ? classMap[anchor] ?? "" : "";

  if (anchor === "subtitleCnt") {
    return (
      <p
        className={`${classNames} mixed-words`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return <p className={classNames} dangerouslySetInnerHTML={{__html: content}}/>;
};


export const SectionLeading = ({
  block,
}: {
  block: GroupedEditorBlock;
}) => {
  const blocks = block.innerBlocks ?? [];

  return (
    <div className="flex flex-col gap-3 md:gap-5">
      {blocks.map((block: GroupedEditorBlock) => {
        const { clientId, type } = block;

        const attributes = block?.attributes ?? {};

        switch (type) {
          case "CoreHeading":
            return <LeadingTitle attrs={attributes} key={clientId} />;
          case "CoreParagraph":
            return <LeadingSubtitle attrs={attributes} key={clientId} />;
        }
      })}
    </div>
  );
};
