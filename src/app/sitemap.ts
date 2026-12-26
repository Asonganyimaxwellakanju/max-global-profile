import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { experiences } from "@/data/experiences";

export default function sitemap(): MetadataRoute.Sitemap {
  return experiences.map(({ href }) => ({
    url: new URL(href, siteConfig.url).toString(),
  }));
}
