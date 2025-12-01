import { Card, MixedWords } from "@/components";
import { decodeID } from "@/utils/decodeID";
import { formattedDate } from "@/utils/formatGmtTime";
import Image from "next/image";
import { JSX } from "react";

const placeHolderImageProps = {
  title: "Blog Thumbnail placeholder",
  sourceUrl: "/blog-small-thumbnail.svg",
  altText: "Blog Thumbnail placeholder",
};

export const BlogCard = ({ blogInfo }: { blogInfo: any }) => {
  const { seo, dateGmt, categories, slug, id, featuredImage } = blogInfo;

  const { title, metaDesc: description, readingTime } = seo;

  const imageProps = featuredImage?.node ?? placeHolderImageProps;

  const decodedId = decodeID(id);

  const link = `/blogs/${decodedId}/${slug}`;

  const { month, year, day } = formattedDate(dateGmt);

  const blogTitleProps = {
    attributes: {
      content: `<em>${title}</em>`,
    },
    className: "font-semibold text-sm md:text-base leading-6",
    tag: "h4" as keyof JSX.IntrinsicElements,
  };

  return (
    <li className="max-w-72 blog-card relative min-w-[290]">
      <Card className="p-0.5 rounded-xl flex flex-col items-center relative">
        <figure className="w-full h-40 lg:h-44 rounded-tl-xl rounded-tr-xl relative overflow-hidden">
          <Image
            src={imageProps.sourceUrl}
            alt={`${title} blog's cover image`}
            className="w-full h-full object-cover"
            width={300}
            height={300}
          />
          <div className="absolute flex justify-between items-center bottom-0 w-full text-xs px-4 py-2 font-medium info-strip">
            <span className="flex items-center gap-1">{`${month} ${day}, ${year}`}</span>
            <span className="flex items-center gap-1">{`${readingTime} Min Read`}</span>
          </div>
        </figure>
        <figcaption className="p-4 w-full">
          <a href={link}>
            <MixedWords {...blogTitleProps} />
          </a>
          <p className="leading-6 text-xs md:text-sm font-light mt-2">
            {description}
          </p>
          {categories?.edges?.length > 0 && (
            <div>
              <ul className="flex mt-4 gap-2 tags overflow-x-auto no-scrollbar">
                {categories?.edges.map(
                  ({ node }: { node: any }) => (
                    <li key={node?.id}>
                      <div className="gradient-border px-4 rounded-4xl py-1.25 flex items-center justify-center">
                        <span className="text-xs inline-block whitespace-nowrap">
                          {node?.name}
                        </span>
                      </div>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </figcaption>
      </Card>
      <a
        href={link}
        className="bg-linear-to-br from-[#e5a178] to-[#a7653d] block absolute badge overflow-hidden"
        aria-label={`Navigate to ${title} blog`}
      >
        <span className="w-full h-full block" />
      </a>
    </li>
  );
};
