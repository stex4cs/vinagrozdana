import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://vinagrozdana.rs/sitemap.xml",
    host: "https://vinagrozdana.rs",
  };
}
