import type { MetadataRoute } from "next";
import { minerals } from "@/content/minerals";
import { absoluteUrl, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.toString(), changeFrequency: "monthly", priority: 1 },
    ...minerals.map((mineral) => ({
      url: absoluteUrl(`/minerali/${mineral.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
      images: [absoluteUrl(`/images/minerals/${mineral.slug}.jpg`)],
    })),
  ];
}
