import { fetchQueryData } from "@/utils/fetchQueryData";
import groupByParent from "@/utils/groupByParent";

const QUERY: string = `query getPostData($id: ID!) {
  post(id: $id, idType: DATABASE_ID) {
    id
    dateGmt
    slug
    content
    featuredImage {
        node {
          title
          sourceUrl
          id
          altText
        }
      }
    seo {
      readingTime
      title
      metaDesc
    }
    categories {
      edges {
        node {
          id
          name
        }
      }
    }
    editorBlocks {
      clientId
      type
      parentClientId
      ... on CoreParagraph {
        anchor
        attributes {
          content
          anchor
        }
      }
      ... on CoreGroup {
        anchor
      }
      ... on CoreHeading {
        anchor
        attributes {
          content
          level
          anchor
        }
      }
      ... on CoreImage {
        anchor
        attributes {
          alt
          url
          title
        }
      }
    }
  }
}`;

export default async function Blog({ params }: any) {
  const searchParams = await params;

  const id = await searchParams?.id;
  const slug = await searchParams?.slug;

  if (!id || !slug) return null;

  const data = await fetchQueryData(QUERY, { id });

  if (!data) return null;

  const post = data?.post;

  if (!post) return null;

  const blocks = groupByParent(post?.editorBlocks ?? []);

  const {innerBlocks} = blocks[0] || {};

  const {title, metaDesc} = post.seo;

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1">
      <div className="w-full max-w-7xl px-6 md:px-10 py-5 flex flex-col gap-4 mt-4 items-center">
        <div className="light-ray"></div>
        <div className="flex flex-col gap-3 md:gap-5 items-center w-full">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10">
            {title}
          </h1>
          <h2 className="text-sm md:text-base lg:text-lg font-extralight text-center">
            {metaDesc}
          </h2>
          <div dangerouslySetInnerHTML={{__html: post.content}}/>
        </div>
      </div>
    </main>
  );
}
