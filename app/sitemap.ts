import type { MetadataRoute } from "next";
import { overviewProjects, projects } from "./lib/content";
import { absoluteUrl } from "./lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestUpdate = projects.map((project) => project.updatedAt).sort().at(-1);

  return [
    {
      url: absoluteUrl("/"),
      lastModified: latestUpdate,
      changeFrequency: "monthly",
      priority: 1,
      images: overviewProjects.map((project) => absoluteUrl(project.cover.src)),
    },
    {
      url: absoluteUrl("/archive"),
      lastModified: latestUpdate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(`/${project.slug}`),
      lastModified: project.updatedAt,
      changeFrequency: "yearly" as const,
      priority: 0.7,
      images: project.photos.map((photo) => absoluteUrl(photo.src)),
    })),
  ];
}
