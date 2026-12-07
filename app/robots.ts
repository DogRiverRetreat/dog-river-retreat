import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Blocks all crawling until the site is launched on the live domain. */
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
