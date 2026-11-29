import type { MetadataRoute } from "next";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { SERVICES, SITE_URL } from "@/utils/site";

const getAllBlogsQuery = `query sitemapPosts {
  posts(first: 100, where: { status: PUBLISH }) {
    nodes {
      databaseId
      slug
      dateGmt
      modifiedGmt
    }
  }
}`;

// Date the static pages' content last changed. Update it whenever page copy is edited.
const PAGES_UPDATED = new Date("2026-11-16");

type Route = { url: string; priority: number; lastModified?: Date };

const gmtToDate = (gmt?: string) => (gmt ? new Date(gmt + "Z") : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await fetchQueryData(getAllBlogsQuery);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress/GraphQL data (data layer kept unchanged)
  const posts: any[] = data?.posts?.nodes ?? [];

  const postRoutes: Route[] = posts.map((post) => ({
    url: `/blog/${post.databaseId}/${post.slug}`,
    priority: 0.7,
    lastModified: gmtToDate(post.modifiedGmt ?? post.dateGmt),
  }));

  const latestPost = postRoutes
    .map((r) => r.lastModified?.getTime() ?? 0)
    .reduce((a, b) => Math.max(a, b), 0);

  const routes: Route[] = [
    { url: "/", priority: 1 },
    { url: "/services", priority: 0.9 },
    ...SERVICES.map((s) => ({ url: s.path, priority: 0.9 })),
    { url: "/about-us", priority: 0.8 },
    { url: "/contact", priority: 0.8 },
    { url: "/blog", priority: 0.7, lastModified: latestPost ? new Date(latestPost) : undefined },
    ...postRoutes,
    { url: "/career", priority: 0.5 },
    { url: "/privacy-policy", priority: 0.2 },
    { url: "/terms-conditions", priority: 0.2 },
  ];

  return routes.map((route) => ({
    url: route.url === "/" ? SITE_URL : SITE_URL + route.url,
    priority: route.priority,
    lastModified: route.lastModified ?? PAGES_UPDATED,
  }));
}
