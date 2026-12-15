import type { NextConfig } from "next";

// Static export for Cloudflare Workers assets. Security headers (CSP etc.) live in public/_headers: next.config headers() is ignored in export mode.

const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true }, // images pre-processed by scripts/process-images.mjs
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
