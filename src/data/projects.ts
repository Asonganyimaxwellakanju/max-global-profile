import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "beqora",
    name: "Beqora",
    subtitle: "Social Food Discovery & Ordering Platform",
    status: "In Development",
    description:
      "A food discovery and ordering platform connecting customers, restaurants, delivery agencies and riders through a social, mobile-first experience. The platform combines food discovery, group ordering and delivery management.",
    skills: ["software"],
    cover: "beqora",
  },
  {
    id: "student-evaluation",
    name: "AI-Based Student Evaluation & Recommendation System",
    shortName: "Student Evaluation",
    status: "In Development",
    description:
      "An AI-powered student evaluation system designed to analyze student responses, evaluate performance and generate personalized recommendations using machine learning and natural language processing.",
    skills: ["ai", "machine-learning"],
    cover: "evaluation",
  },
  {
    id: "gtv-global-manager",
    name: "GTV Global Manager",
    subtitle: "Subscription Tracker",
    status: "Completed",
    description:
      "A subscription tracker that helps a company see its total number of subscribers and know when each subscription expires.",
    skills: ["software"],
    cover: "gtv",
  },
  {
    id: "stockwise",
    name: "StockWise",
    subtitle: "Shop Inventory Management",
    status: "In Development",
    description:
      "An inventory management project for shops, designed to help owners keep track of the stock they have.",
    skills: ["software"],
    cover: "stockwise",
  },
];
