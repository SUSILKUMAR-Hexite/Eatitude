import type { NextConfig } from "next";

const imagePathEnv = process.env.WP_IMAGES_URL || "";

const isLocal = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  images: {
    unoptimized: isLocal,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wp-headless-cms.eatitude.com',
        pathname: '/**',
      },
    ],
  }
};

export default nextConfig;
