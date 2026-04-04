import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Aggressive caching for static assets (images, fonts, etc.)
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
