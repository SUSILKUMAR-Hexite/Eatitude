import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import pg from "pg";

const imagePathEnv = process.env.WP_IMAGES_URL || "";

const isLocal = process.env.NODE_ENV === "development";

// Host that serves CMS images (S3 bucket or its CDN), so next/image may optimise them.
const mediaHost = (() => {
  try {
    if (process.env.S3_PUBLIC_URL) return new URL(process.env.S3_PUBLIC_URL).hostname;
    if (process.env.S3_BUCKET) return `${process.env.S3_BUCKET}.s3.${process.env.S3_REGION || "ap-south-1"}.amazonaws.com`;
  } catch {}
  return null;
})();

// Sent as Last-Modified on pages (content-freshness signal): build/deploy time.
const DEPLOYED_AT = new Date().toUTCString();

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
    // Inline CSS into the HTML so it does not block the first paint. This keeps
    // Core Web Vitals (a ranking signal) better than a smaller HTML file would:
    // an external stylesheet measured ~450 ms of render-blocking on mobile.
    inlineCss: true,
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.eatitude.com" }],
        destination: "https://eatitude.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: isLocal,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wp-headless-cms.eatitude.com",
        pathname: "/**",
      },
      ...(mediaHost ? [{ protocol: "https" as const, hostname: mediaHost, pathname: "/**" }] : []),
    ],
  },

  async headers() {
    return [
      {
        // Private areas must never be indexed, even if linked from elsewhere.
        source: "/(admin|api|thank-you)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/(admin|thank-you)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "Last-Modified",
            value: DEPLOYED_AT,
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; " +
              "img-src 'self' https: data:; " +
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; " +
              "style-src 'self' 'unsafe-inline'; " +
              "font-src 'self' https: data:; " +
              "connect-src 'self' https:; " +
              "frame-src https:;",
          },
        ],
      },
    ];
  },
  outputFileTracingIncludes: {
    "/api/generate-pdf": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
  serverExternalPackages: ["puppeteer-core", "@sparticuz/chromium"],
};


/**
 * Before a production build, make sure the content database is reachable.
 * Pages are pre-rendered from it, so building without it would publish empty
 * pages; failing here keeps the previous deploy live instead.
 */
async function checkDatabase() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. The site reads its content from PostgreSQL; set it before building.");
  const local = /\/\/([^@/]*@)?(localhost|127\.0\.0\.1)(:|\/|$)/.test(url) || /sslmode=disable/.test(url);
  const client = new pg.Client({
    connectionString: url.replace(/([?&])sslmode=[^&]*&?/, "$1").replace(/[?&]$/, ""),
    ssl: local ? undefined : { rejectUnauthorized: false },
    connectionTimeoutMillis: 15000,
  });
  try {
    await client.connect();
    await client.query("select 1");
  } catch (e) {
    throw new Error(
      `Cannot connect to the database in DATABASE_URL (${e instanceof Error ? e.message : e}). ` +
        "On Render use the External Database URL unless the web service is in the same region as the database.",
    );
  } finally {
    await client.end().catch(() => {});
  }
}

export default async function config(phase: string): Promise<NextConfig> {
  if (phase === PHASE_PRODUCTION_BUILD) await checkDatabase();
  return nextConfig;
}
