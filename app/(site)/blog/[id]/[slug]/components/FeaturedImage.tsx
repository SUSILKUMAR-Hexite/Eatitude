import { Card } from "@/components";
import Image from "next/image";

export const FeaturedImage = (props: any) => {
  const sourceUrl = props?.sourceUrl;
  const altText = props?.altText ?? "";
  const blogTitle = props?.blogTitle ?? "";
  const categories = props?.categories ?? [];

  return (
    <Card className="w-full overflow-hidden rounded-2xl shadow-2xl p-0.5">
      <div className="w-full max-w-5xl h-full overflow-hidden rounded-2xl blog-featured-image max-h-[470px]">
        <Image
          alt={altText}
          src={sourceUrl}
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          width="1024"
          height="420"
          className="w-full h-full object-cover"
          style={{backgroundPosition: 'top'}}
        />
      </div>
      <div className="blog-info-strip absolute bottom-0 py-2 px-4 lg:py-4 lg:px-8 w-full flex flex-col gap-2 lg:gap-4">
        <h1 className="secondary font-bold text-xl md:text-3xl lg:text-4xl leading-7 md:leading-12 text-pretty">
          {blogTitle}
        </h1>
        {categories.length > 1 && (
          <ul className="flex gap-2 tags">
            {categories.map(({ node }: { node: any }) => {
              const { id, name } = node;

              return (
                <li key={id}>
                  <div className="bg-[#181a1b] gradient-border px-4 rounded-4xl py-1.25 flex items-center justify-center">
                    <span className="text-xs lg:text-sm inline-block whitespace-nowrap">
                      {name}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Card>
  );
};
