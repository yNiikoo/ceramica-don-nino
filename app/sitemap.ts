import type { MetadataRoute } from "next";
import { categories } from "../lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ceramicadonnino.com";
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: base + "/catalogo",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: .9
    },
    ...categories.map((category) => ({
      url: base + "/catalogo/" + category.slug,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: .75
    }))
  ];
}
