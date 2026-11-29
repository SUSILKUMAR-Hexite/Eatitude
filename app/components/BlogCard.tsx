import { MixedWords } from "@/components";
import { decodeID } from "@/utils/decodeID";
import { formattedDate } from "@/utils/formatGmtTime";
import Image from "next/image";
import clsx from "clsx";
import { JSX } from "react";

const placeHolderImageProps = {
  title: "Blog Thumbnail placeholder",
  sourceUrl: "/blog-small-thumbnail.svg",
  altText: "Blog Thumbnail placeholder",
};

type BlogInfo = {
  seo: { title: string; metaDesc: string; readingTime: number };
  dateGmt: string;
  categories?: { edges: { node: { id: string; name: string } }[] };
  slug: string;
  id: string;
  featuredImage?: { node: { sourceUrl: string } };
};

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5">
    <path d="M5 19 19 5m0 0H9m10 0v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Magazine card. `featured` renders the large lead story layout. */
export const BlogCard = ({ blogInfo, featured = false }: { blogInfo: BlogInfo; featured?: boolean }) => {
  const { seo, dateGmt, categories, slug, id, featuredImage } = blogInfo;

  const { title, metaDesc: description, readingTime } = seo;

  const imageProps = featuredImage?.node ?? placeHolderImageProps;

  const decodedId = decodeID(id);

  const link = `/blog/${decodedId}/${slug}`;

  const { month, year, day } = formattedDate(dateGmt);

  const blogTitleProps = {
    attributes: {
      content: `<em>${title}</em>`,
    },
    className: featured ? "text-display-md font-bold" : "text-xl font-semibold leading-snug",
    tag: "h3" as keyof JSX.IntrinsicElements,
  };

  return (
    <li className={clsx("group relative w-full", featured && "lg:col-span-full")}>
      <article className={clsx("flex h-full flex-col border-t border-line pt-6", featured && "lg:grid lg:grid-cols-12 lg:gap-10")}>
        <figure className={clsx("zoom-media relative w-full overflow-hidden border border-line bg-surface", featured ? "aspect-[16/10] lg:col-span-7" : "aspect-[16/10]")}>
          <Image
            src={imageProps.sourceUrl}
            alt={`${title} blog's cover image`}
            className="h-full w-full object-cover"
            width={featured ? 900 : 600}
            height={featured ? 560 : 375}
            sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          />
          <div className="absolute bottom-0 flex w-full items-center justify-between bg-gradient-to-t from-bg/95 to-transparent px-4 pb-3 pt-10 text-xs font-medium tabular-nums">
            <span className="flex items-center gap-1">{`${month} ${day}, ${year}`}</span>
            <span className="flex items-center gap-1">{`${readingTime} Min Read`}</span>
          </div>
        </figure>
        <figcaption className={clsx("flex w-full flex-col gap-4 pt-6", featured && "lg:col-span-5 lg:justify-end lg:pt-0")}>
          <a href={link} className="w-fit">
            <MixedWords {...blogTitleProps} />
          </a>
          <p className="text-sm font-light leading-6 text-muted md:text-base md:leading-7">
            {description}
          </p>
          {(categories?.edges?.length ?? 0) > 0 && (
            <div>
              <ul className="flex flex-wrap gap-2">
                {categories?.edges.map(({ node }) => (
                  <li key={node?.id}>
                    <div className="flex items-center justify-center rounded-full border border-line-strong px-3.5 py-1">
                      <span className="inline-block whitespace-nowrap text-xs">
                        {node?.name}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </figcaption>
      </article>
      <a
        href={link}
        className="absolute right-0 top-6 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg text-brand transition-[transform,border-color] duration-300 group-hover:border-brand group-hover:-translate-y-[calc(50%+4px)]"
        aria-label={`Navigate to ${title} blog`}
      >
        <Arrow />
      </a>
    </li>
  );
};
