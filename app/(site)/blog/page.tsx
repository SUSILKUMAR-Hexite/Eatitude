import { JsonLd } from "@/components/JsonLd";
import { webPageSchema } from "@/utils/schema";
import { DESCRIPTION, PATH, TITLE } from "./layout";
import { BlogCard } from "@/components/BlogCard";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { Stagger } from "@/components/motion/Stagger";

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
    <main className="flex min-w-[300px] flex-1 flex-col">
      <JsonLd data={webPageSchema("CollectionPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />
      <section className="relative w-full border-b border-line">
        <div className="page-hero container-x flex flex-col items-start gap-6 pb-14 pt-10 md:pb-20 md:pt-14">
          <h1 className="page-title font-bold">
            Blogs
          </h1>
          <h2 className="max-w-2xl text-lead font-light text-muted">
            Fresh Insights, Tasty Trends - Explore Our Blog!
          </h2>
        </div>
      </section>
      <section className="relative w-full py-16 md:py-24">
        <div className="container-x">
          <Stagger as="ul" className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {blogInfos.map(({ node: blogInfo }: { node: Parameters<typeof BlogCard>[0]["blogInfo"] }, index: number) => {
              return <BlogCard key={blogInfo.id} blogInfo={blogInfo} featured={index === 0} />;
            })}
          </Stagger>
        </div>
      </section>
    </main>
  );
}
