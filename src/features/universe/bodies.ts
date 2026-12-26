import { siteConfig } from "@/config/site";
import { expertise } from "@/data/expertise";
import { projects } from "@/data/projects";

export interface Body {
  id: string;
  kind: "star" | "planet" | "moon";
  name: string;
  /** Short name for the label in the scene */
  label: string;
  subtitle?: string;
  summary: string;
  topics: string[];
  href?: string;
  /** Ids of connected bodies */
  links: string[];
  /** The body this one travels around */
  parent?: string;
  orbit: number;
  radius: number;
  /** Starting angle, in radians */
  angle: number;
  /** Radians per second */
  speed: number;
  color: string;
  ring?: boolean;
}

/** From the centre outwards, so related disciplines travel side by side. */
const orbitOrder = [
  "software",
  "flutter",
  "python",
  "machine-learning",
  "ai",
  "maintenance",
  "pc-building",
  "hardware",
];

const palette = ["#d4af37", "#f1e3b4", "#a8842a", "#c9c3b6", "#f5d77a", "#8c8578", "#c08a3e", "#e6dcc3"];
const sizes = [13, 9, 11, 9, 12, 8, 9, 13];
/** Successive planets sit a golden angle apart, so they never line up at the start. */
const GOLDEN_ANGLE = 2.4;

const rank = (id: string) => {
  const index = orbitOrder.indexOf(id);
  return index === -1 ? orbitOrder.length : index;
};

const star: Body = {
  id: "maxwell",
  kind: "star",
  name: siteConfig.owner,
  label: "Maxwell",
  subtitle: siteConfig.headline,
  summary: siteConfig.about,
  topics: [],
  links: [],
  orbit: 0,
  radius: 30,
  angle: 0,
  speed: 0,
  color: "#d4af37",
};

const planets: Body[] = [...expertise]
  .sort((a, b) => rank(a.id) - rank(b.id))
  .map((layer, index) => ({
    id: layer.id,
    kind: "planet",
    name: layer.name,
    label: layer.name.replace(/^Computer (?=Hardware)/, "").replace(/ (Development|& Diagnostics)$/, ""),
    summary: layer.summary,
    topics: layer.topics,
    links: layer.related,
    orbit: 92 + index * 40,
    radius: sizes[index % sizes.length],
    angle: 0.7 + index * GOLDEN_ANGLE,
    speed: 0.075 / (1 + index * 0.35),
    color: palette[index % palette.length],
    ring: layer.id === "hardware",
  }));

const moons: Body[] = projects.map((project) => {
  const [parent] = project.skills;
  const siblings = projects.filter(({ skills }) => skills[0] === parent);
  const place = siblings.indexOf(project);
  return {
    id: project.id,
    kind: "moon",
    name: project.name,
    label: project.shortName ?? project.name,
    subtitle: [project.subtitle, project.status].filter(Boolean).join(" / "),
    summary: project.description,
    topics: [],
    href: project.href,
    links: project.skills,
    parent,
    orbit: 24 + place * 5,
    radius: 3.4,
    angle: 0.5 + (place / siblings.length) * Math.PI * 2,
    speed: 0.28 - place * 0.04,
    color: "#f5f1e8",
  };
});

export const bodies: Body[] = [star, ...planets, ...moons];
export const planetBodies = planets;

export const getBody = (id: string) => bodies.find((body) => body.id === id);
export const moonsOf = (id: string) => moons.filter((moon) => moon.links.includes(id));
