import { SITE_URL } from "@/utils/site";

// Sitemap index at the conventional /sitemap_index.xml path (some SEO tools,
// e.g. Rank Math's analyzer, only look here). Points to the real sitemap.
export const revalidate = 300;

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
</sitemapindex>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
