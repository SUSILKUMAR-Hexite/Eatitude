import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const SITE_URL = process.env.SITE_URL || "https://eatitude.com";

  const routes = [{ url: "/" }];

  return routes.map((route) => ({
    url: SITE_URL + route.url,
  }));
}
