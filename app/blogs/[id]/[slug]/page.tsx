import { MixedWords } from "@/components";
import { fetchQueryData } from "@/utils/fetchQueryData";
import groupByParent from "@/utils/groupByParent";
import { JSX } from "react";
import { FeaturedImage } from "./components/FeaturedImage";
import { BlogInfoStrip } from "./components/BlogInfoStrip";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap, tagMap } from "./pageUtils";
import { Metadata } from "next";

export async function generateMetadata(props: {
  params: Promise<{ id: string; slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const id = Number(params.id);

  let postData: any = null;

  try {
    const data = await fetchQueryData(QUERY, { id });
    postData = data?.post ?? null;
  } catch (error) {
    console.log(error);
  }

  const seoTitle = postData?.seo?.title ?? postData?.title ?? undefined;
  const seoMetaDesc =
    postData?.seo?.metaDesc ?? postData?.seo?.metaDescription ?? undefined;

  const canonical = `${process.env.SITE_URL}/blogs/${params.id}/${params.slug}`;

  return {
    title: seoTitle ? `Eatitude | ${seoTitle}` : "Eatitude | Blog",
    description:
      seoMetaDesc ?? "Fresh Insights, Tasty Trends - Explore Our Blog!",
    alternates: {
      canonical,
    },
  };
}

const QUERY: string = `query getPostData($id: ID!) {
  post(id: $id, idType: DATABASE_ID) {
    id
    dateGmt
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
      ... on CoreQuote {
        anchor
        attributes {
          anchor
        }
      }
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

  const postedOn = post.dateGmt;

  const { title: blogTitle, metaDesc, readingTime } = post.seo;

  const metaDescProps = {
    attributes: {
      content: metaDesc,
    },
    className: "blog-text font-light text-left italic text-pretty",
    tag: "p" as keyof JSX.IntrinsicElements,
  };

  const blogInfoStripData = {
    postedOn,
    readingTime,
  };

  const featuredImageData = {
    ...post?.featuredImage?.node,
    blogTitle,
    categories: post?.categories?.edges,
  };

  return (
    <main className="flex justify-center overflow-hidden min-w-[300px] flex-1">
      <div className="w-full max-w-5xl px-6 md:px-10 flex flex-col gap-4 items-center">
        <div className="flex flex-col gap-3 md:gap-5 items-center w-full mt-10 mb-5 blog-body">
          <FeaturedImage {...featuredImageData} />
          <BlogInfoStrip {...blogInfoStripData} />
          <MixedWords {...metaDescProps} />
          <div className="flex flex-col gap-2 md:gap-4 mt-2">
            <BlockRenderer
              classMap={classMap}
              componentMap={componentMap}
              blocks={blocks}
              tagMap={tagMap}
            />
          </div>
        </div>
        <div></div>
      </div>
    </main>
  );
}
