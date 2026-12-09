import type { MetadataRoute } from "next";
import { CONFIRMED_SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!CONFIRMED_SITE_URL) {
    return [];
  }

  return [
    {
      url: `${CONFIRMED_SITE_URL}/`,
      lastModified: new Date("2025-09-06"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
