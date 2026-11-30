import { GroupedEditorBlock } from "@/utils/types";
import Image from "next/image";

export const BlockWithImage =({block}: {block: GroupedEditorBlock}) => {
  const blocks = block.innerBlocks ?? [];
  const attributes = blocks[0]?.attributes ?? {};

  const alt = attributes?.alt ?? "Sample Image";
  const url = attributes?.url ?? "/blog-featured-image.svg";

  return (
    <div className="block-with-image my-6 flex flex-col lg:-mx-16">
      <div data-reveal="clip" className="blog-section-image aspect-[2/1] w-full overflow-hidden border border-line">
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
