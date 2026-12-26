import type { NavItem } from "@/types";

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Max Global Tech",
  owner: "Engr. Maxwell Akanju",
  tagline: "Engineering Ideas. Building Possibilities.",
  headline: "Software Engineer | AI Enthusiast | Hardware Engineering",
  about:
    "Software Engineer passionate about software development, artificial intelligence, computer hardware engineering and technology innovation.",
  seo: {
    title:
      "Max Global Tech | Engr. Maxwell Akanju — Software Engineer & Technology Innovator",
    description:
      "Explore the digital world of Engr. Maxwell Akanju at Max Global Tech. Discover software engineering, artificial intelligence, hardware innovation and interactive technology projects.",
  },
  url: resolveSiteUrl(),
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Expertise", href: "/#expertise", section: "expertise" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Experiences", href: "/#experiences", section: "experiences" },
  { label: "Contact", href: "/#contact", section: "contact" },
];
