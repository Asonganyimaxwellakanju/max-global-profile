import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getExperience } from "@/data/experiences";
import type { ExperienceId } from "@/types";

export function experienceMetadata(id: ExperienceId): Metadata {
  const { name, description, href } = getExperience(id);
  return {
    title: name,
    description,
    alternates: { canonical: href },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: `${name} | ${siteConfig.name}`,
      description,
      url: href,
      images: "/og.jpg",
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} | ${siteConfig.name}`,
      description,
      images: "/og.jpg",
    },
  };
}
