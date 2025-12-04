import { GroupedEditorBlock } from "@/utils/types";
import Image from "next/image";

export const BlockWithImage =({block}: {block: GroupedEditorBlock}) => {
  const blocks = block.innerBlocks ?? [];
  const attributes = blocks[0]?.attributes ?? {};

  const alt = attributes?.alt ?? "Sample Image";
  const url = attributes?.url ?? "/blog-featured-image.svg";

  return (
    <div className="flex flex-col my-2 md:my-4 block-with-image">
      <div className="w-full max-w-5xl h-full overflow-hidden rounded-2xl blog-section-image max-h-[450px]">
        <Image
          alt={alt}
          src={url}
          width="1024"
          height="420"
          className="w-full h-full object-cover"
        />
      </div>
      {/* <p className="text-right secondary mt-2 text-xs md:text-base">
        - Sri Krishna Sweets
      </p> */}
    </div>
  );
};
