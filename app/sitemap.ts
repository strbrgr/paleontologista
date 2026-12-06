import type { MetadataRoute } from "next";
import { researchHighlights } from "@/lib/research-highlights";
import { pages } from "@/lib/routes";

const siteUrl = "https://paleontologista.com";

const staticRoutes = [
  { path: "/", priority: 1 },
  ...pages.map(({ href, priority }) => ({ path: href, priority })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...researchHighlights.map((highlight) => ({
      url: `${siteUrl}/research-highlights/${highlight.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
