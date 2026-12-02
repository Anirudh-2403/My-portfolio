import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// One-page site. No lastModified: new Date() is non-deterministic at prerender.
export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }] : [];
}
