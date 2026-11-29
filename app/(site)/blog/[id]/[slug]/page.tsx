import { MixedWords } from "@/components";
import { fetchQueryData } from "@/utils/fetchQueryData";
import groupByParent from "@/utils/groupByParent";
import { JSX } from "react";
import { FeaturedImage } from "./components/FeaturedImage";
import { BlogInfoStrip } from "./components/BlogInfoStrip";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap, tagMap } from "./pageUtils";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { pageMetadata } from "@/utils/pageMetadata";
import { blogPostingSchema } from "@/utils/schema";
import { SITE } from "@/utils/site";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const getPost = async (id: string) => {
  if (!/^\d+$/.test(id)) return null;
  try {
    const data = await fetchQueryData(QUERY, { id: Number(id) });
    return data?.post ?? null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const postPath = (id: string, slug: string) => `/blog/${id}/${slug}`;

const toIso = (gmt?: string) => (gmt ? new Date(gmt + "Z").toISOString() : undefined);

export async function generateMetadata(props: {
  params: Promise<{ id: string; slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const postData = await getPost(params.id);

  if (!postData) return { title: "Blog post not found", robots: { index: false } };

  const seoTitle = postData?.seo?.title || postData?.title || "Blog";
  const seoMetaDesc =
    postData?.seo?.metaDesc ||
    "Practical advice for restaurant, café and cloud kitchen owners from Eatitude's food and beverage consultants.";
  const image = postData?.featuredImage?.node;

  const base = pageMetadata({
    title: seoTitle,
    description: seoMetaDesc,
    // Canonical always uses the post's real slug, never the requested one.
    path: postPath(params.id, postData.slug),
    image: image?.sourceUrl
      ? { url: image.sourceUrl, alt: image.altText || seoTitle }
      : undefined,
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: toIso(postData.dateGmt),
      modifiedTime: toIso(postData.modifiedGmt ?? postData.dateGmt),
      authors: [SITE.founder.name],
    },
  };
}

const QUERY: string = `query getPostData($id: ID!) {
  post(id: $id, idType: DATABASE_ID) {
    id
    title
    dateGmt
    modifiedGmt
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

export default async function Blog({
  params,
}: {
  params: Promise<{ id: string; slug: string }>;
}) {
  const { id, slug } = await params;

  const post = await getPost(id);

  if (!post) notFound();

  // A wrong or outdated slug redirects to the one true URL instead of
  // serving a duplicate copy of the post.
  if (post.slug && slug !== post.slug) permanentRedirect(postPath(id, post.slug));

  const blocks = groupByParent(post?.editorBlocks ?? []);

  const postedOn = post.dateGmt;

  const { title: blogTitle, metaDesc, readingTime } = post.seo ?? {};

  const metaDescProps = {
    attributes: {
      content: metaDesc,
    },
    className: "text-lead font-light italic text-muted text-pretty",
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

  const path = postPath(id, post.slug);
  const title = blogTitle || post.title;

  return (
    <>
    <Breadcrumbs
      items={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: title, path },
      ]}
    />
    <JsonLd
      data={blogPostingSchema({
        title,
        description: metaDesc,
        path,
        image: post?.featuredImage?.node?.sourceUrl,
        datePublished: toIso(post.dateGmt),
        dateModified: toIso(post.modifiedGmt ?? post.dateGmt),
      })}
    />
    <main className="flex min-w-[300px] flex-1 flex-col">
      <div className="container-x flex flex-col gap-4 pb-24">
        <div className="blog-body flex w-full flex-col gap-8 pt-10 md:pt-14">
          <FeaturedImage {...featuredImageData} />
          <div className="mx-auto flex w-full max-w-[68ch] flex-col gap-8">
          <BlogInfoStrip {...blogInfoStripData} />
          <MixedWords {...metaDescProps} />
          <div className="prose-body flex flex-col gap-4">
            <BlockRenderer
              classMap={classMap}
              componentMap={componentMap}
              blocks={blocks}
              tagMap={tagMap}
            />
          </div>
          </div>
        </div>
        <div></div>
      </div>
    </main>
    </>
  );
}
