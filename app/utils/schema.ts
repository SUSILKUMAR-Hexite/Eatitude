import { SITE, SITE_URL, absoluteUrl } from "./site";

// Builders for schema.org JSON-LD. Render the result with <JsonLd data={...} />.

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

export const founderSchema = () => ({
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: SITE.founder.name,
  alternateName: SITE.founder.alternateName,
  jobTitle: SITE.founder.jobTitle,
  worksFor: { "@id": ORG_ID },
});

// Organization + LocalBusiness (ProfessionalService) in one entity.
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  description: SITE.description,
  url: SITE_URL,
  logo: absoluteUrl(SITE.logo),
  image: absoluteUrl(SITE.logo),
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", ...SITE.address },
  geo: { "@type": "GeoCoordinates", ...SITE.geo },
  hasMap: `https://www.google.com/maps?q=${SITE.geo.latitude},${SITE.geo.longitude}`,
  areaServed: { "@type": "Country", name: SITE.areaServed },
  founder: founderSchema(),
  sameAs: SITE.sameAs,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: SITE.email,
    telephone: SITE.phone,
    areaServed: "IN",
    availableLanguage: ["en"],
  },
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const serviceSchema = ({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: absoluteUrl(path),
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: SITE.areaServed },
});

const stripHtml = (html: string) =>
  html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

type AccordionItem = { label: string; desc?: string; lists?: { label: string }[] };

// Builds FAQPage from the same data that renders the visible accordion.
export const faqSchema = (items: AccordionItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => {
    const parts = [item.desc ?? "", ...(item.lists ?? []).map((l) => l.label)]
      .map(stripHtml)
      .filter(Boolean);
    return {
      "@type": "Question",
      name: stripHtml(item.label),
      acceptedAnswer: { "@type": "Answer", text: parts.join(" ") },
    };
  }),
});

export const webPageSchema = (
  type: "AboutPage" | "ContactPage" | "CollectionPage",
  { name, description, path }: { name: string; description: string; path: string }
) => ({
  "@context": "https://schema.org",
  "@type": type,
  name,
  description,
  url: absoluteUrl(path),
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
  ...(type === "AboutPage" ? { mainEntity: founderSchema() } : {}),
});

export const blogPostingSchema = ({
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
}: {
  title: string;
  description?: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  url: absoluteUrl(path),
  mainEntityOfPage: absoluteUrl(path),
  image: image ? [/^https?:/.test(image) ? image : absoluteUrl(image)] : [absoluteUrl("/og-image.png")],
  datePublished,
  dateModified: dateModified ?? datePublished,
  author: founderSchema(),
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
});
