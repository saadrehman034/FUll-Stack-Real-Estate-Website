import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/**",
      },
    ],
    // Serve modern formats (WebP/AVIF) automatically — ~40% smaller than JPEG
    formats: ["image/avif", "image/webp"],
    // Aggressive browser caching — images don't change
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    // Reasonable device sizes to avoid over-fetching
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256, 384],
  },
  experimental: {
    // Tree-shake framer-motion and lucide-react — removes unused icons/features
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
