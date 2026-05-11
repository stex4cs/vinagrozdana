import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { wines } from "@/lib/content/wines";
import { posts } from "@/lib/content/posts";

const BASE = "https://vinagrozdana.rs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  for (const locale of locales) {
    entries.push({
      url: `${BASE}/${locale}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l === "sr" ? "sr-Latn" : "en", `${BASE}/${l}`]),
        ),
      },
    });
    entries.push({
      url: `${BASE}/${locale}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
    for (const wine of wines) {
      entries.push({
        url: `${BASE}/${locale}/asortiman/${wine.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [
              l === "sr" ? "sr-Latn" : "en",
              `${BASE}/${l}/asortiman/${wine.slug}`,
            ]),
          ),
        },
      });
    }
    for (const post of posts) {
      entries.push({
        url: `${BASE}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
