// Single source of truth for business facts used in metadata, JSON-LD,
// llms.txt and breadcrumbs. Update a fact here and it changes everywhere.

export const SITE_URL = (process.env.SITE_URL || "https://eatitude.com").replace(/\/$/, "");

export const SITE = {
  name: "Eatitude",
  legalName: "Eatitude", // TODO: replace with the registered company name
  tagline: "Food and beverage consultants in Chennai, India",
  description:
    "Eatitude is a food and beverage consultancy in Chennai, India, helping restaurants, cafés, QSRs, cloud kitchens and hospitality brands plan, launch and grow profitably.",
  logo: "/eatitude_logo_orange_black.png",
  email: "tandav@eatitude.com",
  phone: "+91-96000-46043",
  address: {
    streetAddress: "II Floor, No 18, VGP 2nd Main Road, East Coast Road, Uthandi",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600119",
    addressCountry: "IN",
  },
  geo: { latitude: 12.870640737543928, longitude: 80.2469331244857 },
  areaServed: "India",
  founder: {
    name: "Koushik S",
    alternateName: "The Mad Chef",
    jobTitle: "Founder & Chef",
  },
  sameAs: [
    "https://www.instagram.com/eatitude_consultants/",
    "https://www.linkedin.com/company/eatitude-consultants/",
    "https://www.facebook.com/eatitudeconsultants/",
    "https://x.com/Eatitude_",
  ],
  twitterHandle: "@Eatitude_",
} as const;

export type ServiceInfo = { name: string; path: string; description: string };

// Every service page on the site. Used by the header/footer menus,
// Service schema, breadcrumbs and llms.txt.
export const SERVICES: ServiceInfo[] = [
  {
    name: "Restaurant Consulting",
    path: "/services/restaurant-consulting",
    description:
      "End-to-end restaurant consulting: concept, menu, kitchen workflow, cost control, staffing and launch for new and existing restaurants.",
  },
  {
    name: "Café Consulting",
    path: "/services/cafe-consulting",
    description:
      "Café consulting for new and existing cafés: concept, menu and beverage programme, kitchen setup, staff training and daily operations.",
  },
  {
    name: "Cloud Kitchen Consulting",
    path: "/services/cloud-kitchen-consulting",
    description:
      "Cloud kitchen consulting for delivery-first brands: menu engineering, kitchen workflow, aggregator optimisation and cost strategy.",
  },
  {
    name: "QSR Consulting",
    path: "/services/qsr-consulting",
    description:
      "Quick service restaurant consulting: fast menus, efficient workflows, cost optimisation and systems built to scale across outlets.",
  },
  {
    name: "Food & Beverage Business Consulting",
    path: "/services/food-beverage-business-consulting",
    description:
      "F&B business consulting to plan, launch and scale food ventures with strategy, operations and cost optimisation.",
  },
  {
    name: "Hospitality Consulting",
    path: "/services/hospitality-consulting",
    description:
      "F&B-focused hospitality consulting: service standards, staff training and guest experience systems for hotels and restaurants.",
  },
  {
    name: "Menu Innovation and Strategy",
    path: "/menu-innovation-and-strategy",
    description:
      "Menu design, menu engineering and pricing strategy that balance guest demand, kitchen practicality and food cost.",
  },
  {
    name: "Manpower Consulting",
    path: "/manpower-consulting",
    description:
      "Restaurant manpower and staffing support: hiring skilled kitchen and service staff for food businesses.",
  },
  {
    name: "Material Sourcing",
    path: "/material-sourcing",
    description:
      "Guidance on sourcing food ingredients and materials for quality, consistency, cost and sustainability.",
  },
  {
    name: "Machinery and Equipment",
    path: "/machinery-and-equipment",
    description:
      "Commercial kitchen equipment consulting: selecting, specifying and laying out machinery for your menu and volume.",
  },
  {
    name: "Management Consulting",
    path: "/management-consulting",
    description:
      "Management consulting for F&B businesses: operations, SOPs, financial controls and growth planning.",
  },
  {
    name: "F&B Marketing Strategy",
    path: "/food-and-beverage-marketing-strategy",
    description:
      "Food and beverage marketing strategy: brand positioning, digital marketing and launch campaigns for restaurants and food brands.",
  },
];

// Labels for breadcrumb segments that are not services.
export const PAGE_LABELS: Record<string, string> = {
  "/about-us": "About Us",
  "/services": "Services",
  "/contact": "Contact",
  "/career": "Careers",
  "/blogs": "Blog",
  "/privacy-policy": "Privacy Policy",
  "/terms-conditions": "Terms & Conditions",
  ...Object.fromEntries(SERVICES.map((s) => [s.path, s.name])),
};

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`;
