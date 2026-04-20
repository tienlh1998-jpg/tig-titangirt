import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ─── Image optimization ──────────────────────────────────────
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      // Add your CDN / storage bucket here when ready:
      // { protocol: "https", hostname: "cdn.tigtitangirt.com", pathname: "/**" },
    ],
    // Modern formats — Next.js serves WebP/AVIF automatically
    formats: ["image/avif", "image/webp"],
    // Reasonable device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Cache optimized images for 30 days
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  // ─── Performance ─────────────────────────────────────────────
  // Compress responses with gzip
  compress: true,

  // Strict mode catches subtle React bugs early
  reactStrictMode: true,

  // Experimental: faster builds, better tree-shaking
  experimental: {
    // Optimize package imports — avoids importing entire libraries
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@react-three/drei",
      "three",
    ],
  },

  // ─── Headers ─────────────────────────────────────────────────
  async headers() {
    return [
      {
        // Cache static assets aggressively
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache 3D model — it's large and rarely changes
        source: "/models/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Security headers for all routes
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
