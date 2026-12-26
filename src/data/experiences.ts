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
    planned: [],
  },
  {
    id: "terminal",
    name: "Terminal",
    href: "/terminal",
    description:
      "Explore Max Global Tech from a command line. Type a command and the portfolio answers.",
    status: "live",
    headline: "A portfolio that answers to commands.",
    planned: [],
  },
  {
    id: "ai-twin",
    name: "AI Twin",
    href: "/ai-twin",
    description:
      "A digital counterpart you can question about Maxwell's work, interests and way of thinking.",
    status: "in-development",
    headline: "Ask the engineer, even when the desk is empty.",
    planned: [
      "Conversation about projects and expertise",
      "Answers based on information Maxwell provides",
      "A clear signal when it does not know",
    ],
  },
  {
    id: "universe",
    name: "Universe",
    href: "/universe",
    description:
      "Skills and projects mapped as a navigable star system, where distance shows how ideas relate.",
    status: "in-development",
    headline: "Every skill has its own orbit.",
    planned: [
      "Disciplines and projects as bodies in orbit",
      "Travel between related ideas",
      "A list view for keyboards and screen readers",
    ],
  },
  {
    id: "quiz",
    name: "Quiz",
    href: "/quiz",
    description:
      "Test what you know about software, AI and hardware, one question at a time.",
    status: "in-development",
    headline: "Think you know your machine?",
    planned: [
      "Questions on software, AI and hardware",
      "An explanation after every answer",
      "A result you can share",
    ],
  },
  {
    id: "journey",
    name: "Journey",
    href: "/journey",
    description:
      "The path so far, told as a route you travel instead of a list of dates.",
    status: "in-development",
    headline: "Where the road has led so far.",
    planned: [
      "Milestones written by Maxwell",
      "A scroll-driven route from first machine to now",
      "The lessons between the milestones",
    ],
  },
  {
    id: "workspace",
    name: "Workspace",
    href: "/workspace",
    description:
      "Step up to the bench and look around the tools, machines and half-finished ideas.",
    status: "in-development",
    headline: "Pull up a chair at the workbench.",
    planned: [
      "An interactive desk to explore",
      "Tools and machines you can inspect",
      "Notes on work in progress",
    ],
  },
];

export function getExperience(id: ExperienceId): Experience {
  const experience = experiences.find((item) => item.id === id);
  if (!experience) throw new Error(`Unknown experience: ${id}`);
  return experience;
}

/** The experiences before and after `id`, wrapping at both ends. */
export function getNeighbours(id: ExperienceId) {
  const index = experiences.findIndex((item) => item.id === id);
  const count = experiences.length;
  return {
    previous: experiences[(index - 1 + count) % count],
    next: experiences[(index + 1) % count],
  };
}
