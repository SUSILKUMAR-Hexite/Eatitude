import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

// Builds a page's metadata with a canonical URL and matching Open Graph / Twitter tags.
// `title` is the keyword-first page title; the root layout's template appends " | Eatitude".
export const pageMetadata = ({
  title,
  description,
  path,
  noindex = false,
  absoluteTitle = false,
  image,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
  image?: { url: string; width?: number; height?: number; alt?: string };
}): Metadata => {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  const images = [
    image ?? { url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name}: ${SITE.tagline}` },
  ];

  return {
    // Always absolute: nested layouts would otherwise drop the root title template.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_IN",
      url,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitterHandle,
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
};
