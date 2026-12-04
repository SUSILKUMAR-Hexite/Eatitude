import type { MetadataRoute } from "next";
import { cachedAllPosts, cachedCategories } from "@/lib/blog/store";
import { SERVICES, SITE_URL } from "@/utils/site";

// Date the static pages' content last changed. Update it whenever page copy is edited.
const PAGES_UPDATED = new Date("2026-11-16");

type Route = { url: string; priority: number; lastModified?: Date };


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Generated on request (and cached with the content), so new posts appear without a redeploy.
  const [posts, categories] = await Promise.all([cachedAllPosts(), cachedCategories()]);

  const postRoutes: Route[] = posts.map((post) => ({
    url: post.path ?? "/blogs",
    priority: 0.7,
    lastModified: new Date(post.updatedAt || post.publishedAt),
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
    { url: "/blogs", priority: 0.7, lastModified: latestPost ? new Date(latestPost) : undefined },
    ...categories.map((c) => ({ url: `/blogs/${c.slug}`, priority: 0.6, lastModified: latestPost ? new Date(latestPost) : undefined })),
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
