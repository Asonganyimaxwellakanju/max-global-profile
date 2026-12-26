import type { ExpertiseLayer } from "@/types";

/** Ordered from what a person touches down to the physical machine. */
export const expertise: ExpertiseLayer[] = [
  {
    id: "flutter",
    name: "Flutter Development",
    summary:
      "Mobile interfaces from a single codebase, built to feel at home on every screen they reach.",
    topics: ["Dart", "Cross-platform apps", "Interface design"],
    related: ["software"],
  },
  {
    id: "software",
    name: "Software Engineering",
    summary:
      "Turning a problem into a working system: understand it, structure it, build it, keep it maintainable.",
    topics: ["Application architecture", "Web and mobile", "Problem solving"],
    related: ["flutter", "python"],
  },
  {
    id: "python",
    name: "Python Development",
    summary:
      "The working language for automation, data handling and the logic behind intelligent systems.",
    topics: ["Automation", "Scripting", "Data processing"],
    related: ["software", "machine-learning", "ai"],
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    summary:
      "Building intelligent features where they help someone decide, evaluate or act with better information.",
    topics: ["Applied AI", "Natural language processing", "Intelligent assistance"],
    related: ["machine-learning", "python"],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    summary:
      "Teaching systems to find patterns in data, then using what they learn to evaluate and recommend.",
    topics: ["Models", "Evaluation", "Recommendation"],
    related: ["ai", "python"],
  },
  {
    id: "maintenance",
    name: "Computer Maintenance & Diagnostics",
    summary:
      "Diagnosing what is actually wrong before replacing anything, then bringing the machine back to health.",
    topics: ["Diagnostics", "Repair", "Preventive care"],
    related: ["pc-building", "hardware"],
  },
  {
    id: "pc-building",
    name: "PC Building",
    summary:
      "Choosing parts that belong together and assembling them around the work the machine has to do.",
    topics: ["Component selection", "Assembly", "Testing"],
    related: ["maintenance", "hardware"],
  },
  {
    id: "hardware",
    name: "Computer Hardware Engineering",
    summary:
      "The physical layer everything above depends on: boards, components, power and how they behave together.",
    topics: ["Components", "Systems", "Electronics"],
    related: ["pc-building", "maintenance"],
  },
];
