import type { NextConfig } from "next";

const imagePathEnv = process.env.WP_IMAGES_URL || "";

const isLocal = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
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
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wp-headless-cms.eatitude.com",
        pathname: "/**",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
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

export default nextConfig;
