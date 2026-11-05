import type { MetadataRoute } from "next";

// Site is noindex until launch.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
