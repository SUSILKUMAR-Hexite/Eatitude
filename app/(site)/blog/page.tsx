import { JsonLd } from "@/components/JsonLd";
import { webPageSchema } from "@/utils/schema";
import { DESCRIPTION, PATH, TITLE } from "./layout";
import { BlogCard } from "@/components/BlogCard";
import { fetchQueryData } from "@/utils/fetchQueryData";

const QUERY: string = `query indexPageData {
  posts {
    edges {
      node {
        id
        slug
        featuredImage {
          node {
            title
            sourceUrl
            id
            altText
          }
        }
        seo {
          metaDesc
          metaKeywords
          title
          readingTime
        }
        dateGmt
        categories {
          edges {
            node {
              id
              name
            }
          }
        }
      }
    }
  }
}`;

export default async function Blogs() {
  const data = await fetchQueryData(QUERY);

  const blogInfos = data?.posts?.edges;

  if (!blogInfos) return null;

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1">
      <JsonLd data={webPageSchema("CollectionPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />
      <div className="w-full max-w-7xl px-6 md:px-10 py-5 flex flex-col gap-4 mt-4 items-center">
        <div className="light-ray"></div>
        <div className="flex flex-col gap-3 md:gap-5 items-center w-full">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10">
            Blogs
          </h1>
          <h2 className="text-sm md:text-base lg:text-lg font-extralight text-center">
            Fresh Insights, Tasty Trends - Explore Our Blog!
          </h2>
        </div>
        <div className="my-6">
          {
            <ul className="lg:my-10 flex flex-wrap gap-10 pr-5 md:pr-0 justify-center w-fit">
              {blogInfos.map(({ node: blogInfo }: { node: any }) => {
                return <BlogCard key={blogInfo.id} blogInfo={blogInfo} />;
              })}
            </ul>
          }
        </div>
      </div>
    </main>
  );
}
