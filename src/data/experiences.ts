import type { Experience, ExperienceId } from "@/types";

export const experiences: Experience[] = [
  {
    id: "identity",
    name: "Identity",
    href: "/",
    description:
      "The front door. Who Maxwell is, what Max Global Tech stands for and the work behind the name.",
    status: "live",
    headline: "The person behind the machine.",
  },
  {
    id: "terminal",
    name: "Terminal",
    href: "/terminal",
    description:
      "Explore Max Global Tech from a command line. Type a command and the portfolio answers.",
    status: "live",
    headline: "A portfolio that answers to commands.",
  },
  {
    id: "ai-twin",
    name: "AI Twin",
    href: "/ai-twin",
    description:
      "Ask about Maxwell's skills, projects and path. It answers only from facts on this site, and says when it does not know.",
    status: "live",
    headline: "Ask the engineer, even when the desk is empty.",
  },
  {
    id: "universe",
    name: "Universe",
    href: "/universe",
    description:
      "Skills as planets, projects as moons. Travel between them and see how they connect.",
    status: "live",
    headline: "Every skill has its own orbit.",
  },
  {
    id: "quiz",
    name: "Quiz",
    href: "/quiz",
    description:
      "Test what you know about software, AI and hardware, one question at a time.",
    status: "live",
    headline: "Think you know your machine?",
  },
  {
    id: "journey",
    name: "Journey",
    href: "/journey",
    description:
      "From gaming to engineering: five chapters on how Maxwell got here, and what comes next.",
    status: "live",
    headline: "From gaming to engineering.",
  },
  {
    id: "workspace",
    name: "Workspace",
    href: "/workspace",
    description:
      "Step up to the bench and look around the tools, machines and half-finished ideas.",
    status: "live",
    headline: "Pull up a chair at the workbench.",
  },
];

export function getExperience(id: ExperienceId): Experience {
  const experience = experiences.find((item) => item.id === id);
  if (!experience) throw new Error(`Unknown experience: ${id}`);
  return experience;
}
