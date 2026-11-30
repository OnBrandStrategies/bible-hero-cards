import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/card/", "/preview/", "/upsell/", "/api/", "/dev/", "/privacy/delete"],
    },
  };
}
