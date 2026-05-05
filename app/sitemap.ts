import type { MetadataRoute } from "next";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { decodeID } from "@/utils/decodeID";

const getAllBlogsQuery = `query indexPageData {
  posts {
    edges {
      node {
        id
        slug
        dateGmt
      }
    }
  }
}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const SITE_URL = process.env.SITE_URL || "https://eatitude.com";

  const data = await fetchQueryData(getAllBlogsQuery);

  const blogs = data?.posts?.edges || [];

  const routes = [
    { url: "/", priority: 1 },
    { url: "/blog", priority: 0.8 },
    ...blogs.map(({ node }: { node: any }) => ({
      url: `/blog/${decodeID(node.id)}/${node.slug}`,
      priority: 0.8,
      modifiedOn: node.dateGmt ? new Date(node.dateGmt + "Z") : undefined,
    })),
    { url: "/services", priority: 0.8 },
    { url: "/services/restaurant-consulting", priority: 0.8 },
    { url: "/services/cafe-consulting", priority: 0.8 },
    { url: "/services/cloud-kitchen-consulting", priority: 0.8 },
    { url: "/services/qsr-consulting", priority: 0.8 },
    { url: "/services/food-beverage-business-consulting", priority: 0.8 },
    { url: "/services/hospitality-consulting", priority: 0.8 },
    { url: "/menu-innovation-and-strategy", priority: 0.8 },
    { url: "/manpower-consulting", priority: 0.8 },
    { url: "/material-sourcing", priority: 0.8 },
    { url: "/machinery-and-equipment", priority: 0.8 },
    { url: "/management-consulting", priority: 0.8 },
    { url: "/food-and-beverage-marketing-strategy", priority: 0.8 },
    { url: "/privacy-policy", priority: 0.8 },
    { url: "/terms-conditions", priority: 0.8 },
    { url: "/career", priority: 0.8 },
    { url: "/about-us", priority: 0.8 },
    { url: "/contact", priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: SITE_URL + route.url,
    priority: route.priority,
    lastModified: route.modifiedOn,
  }));
}
