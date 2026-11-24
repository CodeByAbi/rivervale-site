import type { NextConfig } from "next";

// Static CSP (no nonce) keeps every route statically prerendered.
// ponytail: script-src 'unsafe-inline' needed for Next inline bootstrap; move to nonce/hash CSP if pages go dynamic.
const dev = process.env.NODE_ENV !== "production"; // React dev mode needs eval for callstack reconstruction; never in prod
const csp = [
  "default-src 'self'",
  // Hostex widgets: script from hostex.io, API on w.hostexbooking.site, photos on bs-image.myhostex.com; the results widget's map uses Google Maps.
  `script-src 'self' 'unsafe-inline' https://hostex.io https://maps.googleapis.com${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://hostex.io https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://bs-image.myhostex.com https://*.hostex.io https://*.hostexbooking.site https://maps.googleapis.com https://maps.gstatic.com https://*.ggpht.com",
  "font-src 'self' https://hostex.io https://fonts.gstatic.com",
  "connect-src 'self' https://hostex.io https://w.hostexbooking.site https://maps.googleapis.com",
  "worker-src blob:",
  "frame-src https://www.openstreetmap.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true }, // images pre-processed by scripts/process-images.mjs
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
