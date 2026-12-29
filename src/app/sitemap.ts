import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { families } from "@/content/stones";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/materials",
    ...families.map((f) => `/materials/${f.slug}`),
    "/craft",
    "/projects",
    ...projects.map((p) => `/projects/${p.slug}`),
    "/about",
    "/contact",
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
