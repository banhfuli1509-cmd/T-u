import type { MetadataRoute } from "next";
import { CONFIRMED_SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    ...(CONFIRMED_SITE_URL
      ? { sitemap: `${CONFIRMED_SITE_URL}/sitemap.xml` }
      : {}),
  };
}
