import Image from "next/image";

type Category = { node: { id: string; name: string } };
type FeaturedImageProps = { sourceUrl?: string; altText?: string; blogTitle?: string; categories?: Category[] };

/** Post header: title + tags above a wide featured image (title first visually, DOM order unchanged). */
export const FeaturedImage = (props: FeaturedImageProps) => {
  const sourceUrl = props?.sourceUrl;
  const altText = props?.altText ?? "";
  const blogTitle = props?.blogTitle ?? "";
  const categories = props?.categories ?? [];

  return (
    <header className="flex w-full flex-col gap-10">
      <div data-reveal="clip" className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-surface md:aspect-[2/1]">
        <Image
          alt={altText}
          src={sourceUrl ?? ""}
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          width="1280"
          height="640"
          className="h-full w-full object-cover"
          style={{backgroundPosition: 'top'}}
        />
      </div>
      <div className="page-hero order-first flex flex-col items-start gap-6">
        <h1 className="page-title max-w-5xl font-bold">
          {blogTitle}
        </h1>
        {categories.length > 1 && (
          <ul className="flex flex-wrap gap-2">
            {categories.map(({ node }) => {
              const { id, name } = node;

              return (
                <li key={id}>
                  <div className="flex items-center justify-center rounded-full border border-line-strong px-4 py-1.5">
                    <span className="inline-block whitespace-nowrap text-xs lg:text-sm">
                      {name}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </header>
  );
};
