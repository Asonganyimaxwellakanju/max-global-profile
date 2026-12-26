export type ExperienceId =
  | "identity"
  | "terminal"
  | "ai-twin"
  | "universe"
  | "quiz"
  | "journey"
  | "workspace";

export interface NavItem {
  label: string;
  href: string;
  /** id of the homepage section this item points at */
  section: string;
}

export interface Experience {
  id: ExperienceId;
  name: string;
  href: string;
  /** One or two sentences, used on the homepage and in page metadata */
  description: string;
  status: "live" | "in-development";
  /** Headline on the experience's own page */
  headline: string;
  /** What is planned. Shown under "What is planned" until the experience ships */
  planned: string[];
}

export interface ExpertiseLayer {
  id: string;
  name: string;
  summary: string;
  topics: string[];
  /** Ids of closely related layers, drawn as links in the universe */
  related: string[];
}

export type ProjectCover = "beqora" | "evaluation" | "gtv" | "stockwise";

export interface Project {
  id: string;
  name: string;
  /** For tight spaces, when the name is long */
  shortName?: string;
  /** Shown under the name */
  subtitle?: string;
  /** Use "Completed" only when the project really is */
  status?: "Project Concept" | "Experimental" | "In Development" | "Completed";
  description: string;
  /** Expertise ids. The project orbits the first one in the universe */
  skills: [string, ...string[]];
  /** Original artwork shown until `image` is set */
  cover: ProjectCover;
  /** Path inside /public, for example "/projects/beqora.jpg" */
  image?: string;
  /** Only set this to a real, working URL */
  href?: string;
}

export type ContactId = "whatsapp" | "email" | "github" | "linkedin" | "tiktok";

export interface ContactChannel {
  id: ContactId;
  label: string;
  /** Text shown to visitors, for example a handle */
  value: string;
  href: string;
}
