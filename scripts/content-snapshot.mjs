// Captures the content of every public route so a redesign can be checked
// for content changes.
//
//   node scripts/content-snapshot.mjs snapshots/before.json [baseUrl]
//
// For each route it records: visible text (document.body.innerText, whitespace
// normalised), every <img> src + alt, every <a> href, <title>, meta
// description, canonical link and every JSON-LD block.
// Compare two snapshots with: node scripts/content-diff.mjs before.json after.json
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";

const OUT = process.argv[2] || "snapshots/snapshot.json";
const BASE = (process.argv[3] || "http://localhost:3000").replace(/\/$/, "");

const ROUTES = [
  "/",
  "/about-us",
  "/contact",
  "/career",
  "/thank-you",
  "/blog",
  // "/blog/[id]/[slug]" routes are discovered from the /blog page.
  "/services",
  "/services/restaurant-consulting",
  "/services/cafe-consulting",
  "/services/cloud-kitchen-consulting",
  "/services/qsr-consulting",
  "/services/food-beverage-business-consulting",
  "/services/hospitality-consulting",
  "/menu-innovation-and-strategy",
  "/manpower-consulting",
  "/material-sourcing",
  "/machinery-and-equipment",
  "/management-consulting",
  "/food-and-beverage-marketing-strategy",
  "/privacy-policy",
  "/terms-conditions",
  "/this-page-does-not-exist", // 404 page
];

// next/image rewrites src to /_next/image?url=<file>&w=..&q=..; keep only the
// underlying file so a changed `sizes`/width does not count as a new image.
const normaliseSrc = (src) => {
  if (!src) return src;
  try {
    const u = new URL(src, BASE);
    if (u.pathname === "/_next/image" && u.searchParams.get("url")) {
      return decodeURIComponent(u.searchParams.get("url"));
    }
    return u.origin === new URL(BASE).origin ? u.pathname + u.search : u.href;
  } catch {
    return src;
  }
};

const capture = async (page, route) => {
  const res = await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 90000 });
  // Let client components (Notice, Breadcrumbs, etc.) settle.
  await new Promise((r) => setTimeout(r, 1200));

  const data = await page.evaluate(() => {
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try {
        return JSON.parse(s.textContent || "");
      } catch {
        return { __unparsable: s.textContent };
      }
    });
    return {
      title: document.title,
      metaDescription: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? null,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      lang: document.documentElement.getAttribute("lang"),
      rawText: document.body.innerText,
      images: [...document.querySelectorAll("img")].map((i) => ({
        src: i.getAttribute("src"),
        alt: i.getAttribute("alt"),
      })),
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
      jsonLd: ld,
    };
  });

  return {
    route,
    status: res?.status() ?? null,
    title: data.title,
    metaDescription: data.metaDescription,
    canonical: data.canonical,
    lang: data.lang,
    text: data.rawText.replace(/\s+/g, " ").trim(),
    images: data.images.map((i) => ({ src: normaliseSrc(i.src), alt: i.alt })),
    links: data.links,
    jsonLd: data.jsonLd,
  };
};

const main = async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  // Desktop viewport: menus that are hidden at this width (closed dropdowns,
  // the mobile menu) are excluded from innerText, as a visitor would see it.
  await page.setViewport({ width: 1440, height: 900 });

  const results = {};
  // ONLY=/,/about-us limits the run to some routes.
  const routes = process.env.ONLY ? process.env.ONLY.split(",") : [...ROUTES];

  for (let i = 0; i < routes.length; i++) {
    const route = routes[i];
    process.stdout.write(`→ ${route} ... `);
    try {
      const snap = await capture(page, route);
      results[route] = snap;
      console.log(`${snap.status}, ${snap.text.length} chars, ${snap.images.length} imgs, ${snap.links.length} links`);

      if (route === "/blog") {
        const posts = [...new Set(snap.links.filter((h) => /^\/blog\/\d+\/[^/]+$/.test(h)))];
        routes.splice(i + 1, 0, ...posts.filter((p) => !routes.includes(p)));
      }
    } catch (e) {
      console.log(`FAILED: ${e.message}`);
      results[route] = { route, error: e.message };
    }
  }

  await browser.close();
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ base: BASE, takenAt: new Date().toISOString(), routes: results }, null, 2));
  console.log(`\nSaved ${Object.keys(results).length} routes to ${OUT}`);
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
