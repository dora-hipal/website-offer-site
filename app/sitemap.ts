import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Single-page site: one sitemap entry (Pixel §9). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }];
}
