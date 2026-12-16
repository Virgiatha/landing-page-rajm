import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // TODO: ganti site.seo.url dengan domain produksi agar peta situs valid
  return [
    {
      url: site.seo.url,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
