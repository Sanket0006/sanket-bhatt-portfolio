import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const siteUrl = "https://www.sanketbhatt.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/archive", ...(site.features.music ? ["/music"] : [])].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...routes, ...projectRoutes];
}
