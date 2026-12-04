import { cachedAllPosts } from "@/lib/blog/store";
import { SERVICES, SITE, absoluteUrl } from "@/utils/site";

// Plain-text summary for AI engines (https://llmstxt.org), built from the same
// facts as the structured data so the two never disagree.

export const revalidate = 3600;

export async function GET() {
  let posts: Awaited<ReturnType<typeof cachedAllPosts>> = [];
  try {
    posts = (await cachedAllPosts()).slice(0, 50);
  } catch {
    posts = [];
  }

  const a = SITE.address;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.name} is a food and beverage (F&B) consultancy based in ${a.addressLocality}, ${a.addressRegion}, India, founded by Chef ${SITE.founder.name} ("${SITE.founder.alternateName}"). It works with restaurants, cafés, quick service restaurants (QSRs), cloud kitchens, bars and hotel F&B teams across ${SITE.areaServed}.`,
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${s.name}](${absoluteUrl(s.path)}): ${s.description}`),
    "",
    "## Company",
    "",
    `- [About Eatitude](${absoluteUrl("/about-us")}): Company background and founder`,
    `- [All services and FAQs](${absoluteUrl("/services")}): Overview of every consulting service with frequently asked questions`,
    `- [Contact](${absoluteUrl("/contact")}): Enquiry form, address and map`,
    `- [Careers](${absoluteUrl("/career")}): Open roles`,
    "",
    ...(posts.length
      ? [
          "## Blog",
          "",
          ...posts.map(
            (p) =>
              `- [${p.title}](${absoluteUrl(p.path ?? "/blogs")})${p.metaDescription || p.excerpt ? `: ${p.metaDescription || p.excerpt}` : ""}`
          ),
          "",
        ]
      : []),
    "## Contact",
    "",
    `- Address: ${a.streetAddress}, ${a.addressLocality} ${a.postalCode}, India`,
    `- Email: ${SITE.email}`,
    `- Phone / WhatsApp: ${SITE.phone}`,
    `- Website: ${absoluteUrl("/")}`,
    ...SITE.sameAs.map((u) => `- ${u}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
