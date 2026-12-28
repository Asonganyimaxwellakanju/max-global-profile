import { projects } from "./projects";

/** What sort of step an entry is, so study, training, work and projects never blur. */
export type StepKind =
  | "Interest"
  | "Education"
  | "Practical training"
  | "Self-study"
  | "Learning"
  | "Independent work"
  | "Project"
  | "Academic project"
  | "Internship";

export interface JourneyStep {
  kind: StepKind;
  title: string;
  date?: string;
  detail?: string;
}

export type ChapterArt = "gaming" | "repair" | "reinvest" | "build" | "portrait";

export interface JourneyChapter {
  id: string;
  title: string;
  /** Short name for the chapter navigation */
  shortTitle: string;
  /** Period or subject, shown large above the title */
  label: string;
  intro: string;
  steps: JourneyStep[];
  art: ChapterArt;
  /** Path inside /public. Replaces the drawing once there is a real photo. */
  photo?: { src: string; alt: string };
}

export const journeyChapters: JourneyChapter[] = [
  {
    id: "the-spark",
    title: "The Spark",
    shortTitle: "Spark",
    label: "Gaming",
    intro: "Before the code and the circuit boards, there were games.",
    art: "gaming",
    steps: [
      {
        kind: "Interest",
        title: "A way into technology",
        detail: "Gaming introduced the interest in technology.",
      },
      {
        kind: "Interest",
        title: "Curiosity beyond the screen",
        detail: "Curiosity about computers grew beyond entertainment.",
      },
    ],
  },
  {
    id: "the-foundation",
    title: "The Foundation",
    shortTitle: "Foundation",
    label: "2022",
    intro: "Hands first. Practical learning came before university.",
    art: "repair",
    steps: [
      {
        kind: "Practical training",
        title: "Computer maintenance",
        date: "27 July 2022 to 15 October 2023",
        detail: "Trained under Mr Joseph Musanga and Cho Ernest.",
      },
      {
        kind: "Self-study",
        title: "Python",
        date: "From 2022",
        detail: "First steps in programming, learned through Alison.",
      },
    ],
  },
  {
    id: "the-transformation",
    title: "The Transformation",
    shortTitle: "Transformation",
    label: "2023 to 2026",
    intro: "A skill became a service, and what it earned went back into the craft.",
    art: "reinvest",
    steps: [
      {
        kind: "Learning",
        title: "Software engineering",
        date: "From 2023",
        detail: "The software engineering journey begins.",
      },
      {
        kind: "Independent work",
        title: "Computer repair",
        detail: "Repair services for students, lecturers and other customers.",
      },
      {
        kind: "Independent work",
        title: "Reinvestment",
        detail: "Earnings went back into computer components, RAM, laptops and tools.",
      },
      {
        kind: "Independent work",
        title: "Buying and selling",
        detail: "Buying and selling activities developed alongside the repairs.",
      },
    ],
  },
  {
    id: "the-builder",
    title: "The Builder",
    shortTitle: "Builder",
    label: "Software and innovation",
    intro: "From fixing machines to making the things that run on them.",
    art: "build",
    steps: [
      { kind: "Learning", title: "Flutter and JavaScript" },
      { kind: "Learning", title: "Python development" },
      { kind: "Project", title: "Personal music application" },
      { kind: "Project", title: "Audio compressor" },
      { kind: "Project", title: "AI student evaluation system" },
      { kind: "Project", title: "E-commerce platform and API" },
      {
        kind: "Project",
        title: "Beqora",
        detail: `Food discovery and ordering application. ${projects.find(({ id }) => id === "beqora")?.status ?? ""}`.trim(),
      },
      {
        kind: "Academic project",
        title: "AI eczema skin detection",
        detail: "Maxwell served as team lead.",
      },
    ],
  },
  {
    id: "the-professional-journey",
    title: "The Professional Journey",
    shortTitle: "Professional",
    label: "2025 to 2027",
    intro: "Qualifications earned, and experience still being gained.",
    art: "portrait",
    steps: [
      { kind: "Education", title: "HND", date: "2025", detail: "Obtained." },
      { kind: "Education", title: "Degree", date: "2026", detail: "Completed." },
      {
        // Update this step when the internship ends (expected end of February 2027)
        kind: "Internship",
        title: "CDC internship, ongoing",
        date: "Since 9 September 2026",
        detail:
          "Hardware supervised by Mr Aubanako, software by Mr George Etongo. Expected to finish at the end of February 2027.",
      },
    ],
  },
];
