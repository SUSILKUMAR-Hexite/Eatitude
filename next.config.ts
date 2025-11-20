import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/((?!_next|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js)$|$).*)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
