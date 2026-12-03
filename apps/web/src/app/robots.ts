import type { MetadataRoute } from "next";
import { publicUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const publicRules = { allow: "/", disallow: "/api/" };
  return {
    rules: [
      { userAgent: "*", ...publicRules },
      {
        userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
        ...publicRules,
      },
    ],
    sitemap: publicUrl("/sitemap.xml"),
  };
}
