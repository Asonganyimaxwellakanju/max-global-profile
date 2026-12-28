import { siteConfig } from "@/config/site";
import { contact, contactChannels } from "@/data/contact";
import { experiences } from "@/data/experiences";
import { expertise } from "@/data/expertise";
import { journeyChapters, type JourneyStep, type StepKind } from "@/data/journey";
import { projects } from "@/data/projects";
import type { ExpertiseLayer, Project } from "@/types";

/**
 * The twin does not generate text. It matches a question to one of the entries
 * below, which read from the site's data files, or says that it does not know.
 */

/** Each topic is one point in the figure. Keep the order in step with `nodes`. */
export const topics = {
  identity: "Who Maxwell is",
  contact: "Contact details",
  skills: "Skills",
  projects: "Projects",
  journey: "The journey",
  training: "Training and repair work",
  education: "Education",
  internship: "The internship",
  site: "This site",
} as const;

export type Topic = keyof typeof topics;

export interface Reply {
  /** null when the twin has no answer */
  topic: Topic | null;
  text: string;
  items?: Array<{ label: string; text?: string }>;
  /** What part of the question the answer does not cover */
  caveat?: string;
  links?: Array<{ label: string; href: string }>;
  next: string[];
}

interface Entry {
  /** Words that point at this entry, by how strongly they do */
  words: Record<string, number>;
  patterns?: RegExp[];
  reply: () => Reply;
}

const STRONG = 3;
const FAIR = 2;
const WEAK = 1;
const THRESHOLD = 2;

export const starters = [
  "Who is Maxwell?",
  "What is Beqora?",
  "How did Maxwell get into technology?",
  "Which projects use AI?",
  "What is Maxwell doing now?",
];

/* ---------- Reading the question ---------- */

const ignored = new Set(
  `a an the and or of in on at to for from with by about into as is are was were be been am do does did
  doing done has have had can could would will should may might it its this that these those there here i me my
  we us you your yours he him his she her hers they them their who whom what which when where why how
  maxwell akanju asonganyi engr mr max please tell show give explain describe say know known knows like
  just also so than then any some all more most much many lot long year yet now today currently really
  exactly actually ever still get got go let want need see if but not no yes ok good well make made
  use used using thing something anything kind type sort one first last next new time during before after
  start started begin began since until old else learn learned play played finish finished complete
  completed`.split(/\s+/),
);

/** "Projects" and "project" should meet in the middle. */
const singular = (word: string) =>
  word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word;

const clean = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]s\b/g, "")
    .replace(/e-commerce/g, "ecommerce")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const contentWords = (text: string) => [
  ...new Set(
    clean(text)
      .split(" ")
      .filter((word) => word && !ignored.has(word))
      .map(singular)
      .filter((word) => !ignored.has(word)),
  ),
];

/** True when one slip (missing, extra, wrong or swapped letter) separates two words. */
function oneSlipApart(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start++;
  const restA = a.slice(start);
  const restB = b.slice(start);
  return (
    restA.slice(1) === restB.slice(1) ||
    restA === restB.slice(1) ||
    restA.slice(1) === restB ||
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2))
  );
}

const weigh = (weight: number, text: string) =>
  Object.fromEntries(contentWords(text).map((word) => [word, weight]));

/* ---------- Facts ---------- */

const steps = journeyChapters.flatMap((chapter) => chapter.steps);
const stepsOf = (...kinds: StepKind[]) => steps.filter(({ kind }) => kinds.includes(kind));

const asItem = ({ title, date, detail }: JourneyStep) => ({
  label: title,
  text: [date && `${date}.`, detail].filter(Boolean).join(" ") || undefined,
});

const journeyLink = (chapter: string, label = "Read it in the Journey") => ({
  label,
  href: `/journey#${chapter}`,
});
const projectsLink = { label: "See the projects", href: "/#projects" };
const reachLinks = [
  { label: "Ask on WhatsApp", href: contact.whatsapp.href },
  { label: "Send an email", href: contact.email.href },
];

const projectName = (project: Project) => project.shortName ?? project.name;
const projectItem = (project: Project) => ({
  label: project.name,
  text: [project.subtitle, project.status].filter(Boolean).join(". "),
});

/** Too common to identify a project: understood, but worth nothing */
const vague = new Set(["ai", "based", "global", "manager", "system", "platform", "tracker", "app", "tech"]);
const distinctive = (weight: number, text: string) =>
  Object.fromEntries(contentWords(text).map((word) => [word, vague.has(word) ? 0 : weight]));

function projectEntry(project: Project): Entry {
  const skills = expertise.filter(({ id }) => project.skills.includes(id));
  return {
    words: {
      ...distinctive(FAIR, project.subtitle ?? ""),
      ...distinctive(STRONG, project.name),
    },
    reply: () => ({
      topic: "projects",
      text: project.description,
      items: [
        ...(project.status ? [{ label: "Status", text: project.status }] : []),
        { label: "Skills behind it", text: skills.map(({ name }) => name).join(", ") },
      ],
      links: [project.href ? { label: "Visit the project", href: project.href } : projectsLink],
      next: [
        ...projects.filter(({ id }) => id !== project.id).slice(0, 2).map((other) => `What is ${projectName(other)}?`),
        "What else has Maxwell built?",
      ],
    }),
  };
}

const extraSkillWords: Record<string, string> = {
  flutter: "flutter dart mobile",
  software: "software engineer engineering web",
  python: "python automation scripting",
  ai: "ai artificial intelligence nlp",
  "machine-learning": "machine learning ml",
  maintenance: "maintenance diagnostics diagnose",
  "pc-building": "pc assemble assembly",
  hardware: "hardware electronics component",
};

function skillEntry(skill: ExpertiseLayer): Entry {
  const related = projects.filter(({ skills }) => skills.includes(skill.id));
  const history = steps.filter(
    ({ title, date }) => date && skill.name.toLowerCase().includes(title.toLowerCase()),
  );
  return {
    words: weigh(STRONG, extraSkillWords[skill.id] ?? skill.name),
    reply: () => ({
      topic: "skills",
      text: `${skill.name} is one of Maxwell's skill areas. ${skill.summary}`,
      items: [
        { label: "Covers", text: skill.topics.join(", ") },
        ...history.map(asItem),
        ...(related.length
          ? [{ label: "Used in", text: related.map(projectName).join(", ") }]
          : []),
      ],
      links: [{ label: "See it in the Universe", href: "/universe" }],
      next: [
        ...(related.length ? [`What is ${projectName(related[0])}?`] : []),
        "What are Maxwell's skills?",
        "How did Maxwell get into technology?",
      ].slice(0, 3),
    }),
  };
}

const allProjects = (): Reply => ({
  topic: "projects",
  text: "These are the main projects, with where each one stands.",
  items: [
    ...projects.map(projectItem),
    {
      label: "Also built along the way",
      text: stepsOf("Project", "Academic project")
        .map(({ title }) => title)
        .filter((title) => !projects.some(({ name }) => name === title))
        .join(", "),
    },
  ],
  links: [projectsLink],
  next: projects.slice(0, 3).map((project) => `What is ${projectName(project)}?`),
});

const aboutTwin = (): Reply => ({
  topic: "site",
  text: "I am a guide, not Maxwell and not a language model. I match your question to facts published on this site and show you what I find. I do not make up answers, so when I have nothing, I say so. Your questions stay in your browser.",
  next: starters.slice(0, 3),
});

const entries: Entry[] = [
  {
    words: { ...weigh(STRONG, "introduce introduction bio biography profile"), ...weigh(FAIR, "person owner founder"), tech: 0 },
    patterns: [
      /^(so )?who is (engr )?(maxwell|max|akanju|asonganyi)( maxwell)?( akanju)?$/,
      /^(tell me |more )?about (engr )?(maxwell|max|you|yourself)( akanju)?$/,
      /^tell me about (engr )?(maxwell|max|yourself)( akanju)?$/,
      /^what (does|do) (maxwell|max|he|she|they|you) do$/,
      /\bmax global tech\b/,
    ],
    reply: () => ({
      topic: "identity",
      text: `${siteConfig.owner} is the person behind ${siteConfig.name}. ${siteConfig.about}`,
      items: [{ label: "The motto", text: siteConfig.tagline }],
      links: [{ label: "Read the About section", href: "/#about" }],
      next: [
        "How did Maxwell get into technology?",
        "What are Maxwell's skills?",
        "What has Maxwell built?",
      ],
    }),
  },
  {
    words: {
      ...weigh(STRONG, "contact email whatsapp phone reach call message github linkedin tiktok social hire hiring"),
      ...weigh(FAIR, "number collaborate available freelance handle touch talk"),
    },
    reply: () => ({
      topic: "contact",
      text: "These reach Maxwell directly. WhatsApp or email is the place to ask about work or availability.",
      links: contactChannels.map(({ label, value, href }) => ({ label: `${label}: ${value}`, href })),
      next: ["What are Maxwell's skills?", "What has Maxwell built?"],
    }),
  },
  {
    words: weigh(STRONG, "skill expertise ability technology stack language programming code coding specialise specialize strength"),
    patterns: [/\bgood at\b/, /^what can (maxwell|max|he|she|they) do$/],
    reply: () => ({
      topic: "skills",
      text: "The skills run from what people touch on a screen down to the machine itself.",
      items: expertise.map(({ name, topics: covered }) => ({ label: name, text: covered.join(", ") })),
      links: [{ label: "Explore them in the Universe", href: "/universe" }],
      next: ["Which projects use AI?", "When did Maxwell learn Python?", "What about PC building?"],
    }),
  },
  ...expertise.map(skillEntry),
  {
    words: { ...weigh(STRONG, "project portfolio"), ...weigh(FAIR, "built build building create created develop developed app application"), ...weigh(WEAK, "work working") },
    reply: allProjects,
  },
  ...projects.map(projectEntry),
  {
    words: {
      ...weigh(STRONG, "music audio compressor ecommerce api javascript js eczema"),
      ...weigh(FAIR, "skin detection academic lead leader leadership"),
    },
    reply: () => ({
      topic: "projects",
      text: "That comes from the Builder chapter of the journey, where Maxwell worked with Flutter, JavaScript and Python.",
      items: stepsOf("Project", "Academic project").map(asItem),
      links: [journeyLink("the-builder")],
      next: ["What has Maxwell built?", "What is Maxwell doing now?"],
    }),
  },
  {
    words: {
      ...weigh(STRONG, "journey story gaming game interest inspired inspire passion background history"),
      ...weigh(FAIR, "begin curiosity path career"),
    },
    patterns: [/\bget into (tech|technology|engineering|computers|software)\b/, /\b(start|started|begin|began)$/],
    reply: () => ({
      topic: "journey",
      text: "It started with gaming. That grew into curiosity about computers, then training, repair work and software engineering.",
      items: journeyChapters.map(({ title, label, intro }) => ({ label: `${title} (${label})`, text: intro })),
      links: [{ label: "Travel the Journey", href: "/journey" }],
      next: ["Where did Maxwell train?", "What did repairing computers lead to?", "What did Maxwell study?"],
    }),
  },
  {
    words: {
      ...weigh(STRONG, "train training trained trainer repair repairing fix fixing alison musanga ernest customer reinvest reinvestment"),
      ...weigh(FAIR, "computer laptop ram tool buying selling business service lecturer"),
    },
    reply: () => ({
      topic: "training",
      text: "Practical learning came before university. It became repair work for students, lecturers and other customers.",
      items: stepsOf("Practical training", "Self-study", "Independent work").map(asItem),
      links: [journeyLink("the-foundation")],
      next: ["What did Maxwell study?", "What about computer diagnostics?", "What is Maxwell doing now?"],
    }),
  },
  {
    words: { ...weigh(STRONG, "education study studied hnd degree qualification qualified graduate graduated diploma"), ...weigh(FAIR, "academic certificate") },
    reply: () => ({
      topic: "education",
      text: "Maxwell holds an HND and has completed a degree.",
      items: stepsOf("Education").map(asItem),
      links: [journeyLink("the-professional-journey")],
      next: ["What is Maxwell doing now?", "Where did Maxwell train?", "What are Maxwell's skills?"],
    }),
  },
  {
    words: { ...weigh(STRONG, "internship intern cdc supervisor supervised supervise aubanako etongo job employed employer"), ...weigh(FAIR, "experience company professional"), ...weigh(WEAK, "work working") },
    patterns: [/^what is (maxwell|max|he|she) (doing|working on)( now| today| currently| at the moment)?$/, /\bwork(ing)? now\b/, /^where (does|is) (maxwell|max|he|she) work(ing)?$/],
    reply: () => ({
      topic: "internship",
      text: "An internship is the professional experience I have on record.",
      items: stepsOf("Internship").map(asItem),
      links: [journeyLink("the-professional-journey")],
      next: ["What did Maxwell study?", "What has Maxwell built?", "How can I contact Maxwell?"],
    }),
  },
  {
    words: weigh(STRONG, "site website page terminal quiz universe workspace explore"),
    patterns: [/\bthis (site|website)\b/, /\bexperiences\b/],
    reply: () => ({
      topic: "site",
      text: `${siteConfig.name} is a set of connected experiences. Each one shows the work from a different side.`,
      items: experiences.map(({ name, description }) => ({ label: name, text: description })),
      links: experiences
        .filter(({ id }) => id !== "identity" && id !== "ai-twin")
        .map(({ name, href }) => ({ label: name, href })),
      next: ["How do you work?", "Who is Maxwell?"],
    }),
  },
];

/* ---------- Things people ask that are not on the site ---------- */

const notProvided: Array<{ pattern: RegExp; what: string }> = [
  { pattern: /\b(how old|age|birthday|born)\b/, what: "Maxwell's age or date of birth" },
  {
    pattern: /\b(married|wife|husband|girlfriend|boyfriend|single|children|kids|family|parents|religion|religious)\b/,
    what: "Maxwell's private life",
  },
  { pattern: /\b(price|prices|pricing|cost|costs|charge|charges|fee|fees|rate|rates|salary|budget)\b/, what: "prices or pay" },
  {
    pattern: /\b(which|what|name of the|where) .*\b(school|university|college|institution)\b|\bwhere did .*\b(study|graduate)\b/,
    what: "the name of the school",
  },
  { pattern: /\bwhere (does|do|is) .*\b(live|living|based|located|from)\b|\b(address|location)\b/, what: "where Maxwell lives" },
];

const unknown = (text: string): Reply => ({
  topic: null,
  text,
  links: reachLinks,
  next: starters.slice(0, 3),
});

const vocabulary = new Set(entries.flatMap(({ words }) => Object.keys(words)));

/** The word itself, or the word it was probably meant to be. */
function recognise(word: string) {
  if (vocabulary.has(word)) return word;
  if (word.length < 5) return null;
  return [...vocabulary].find((known) => known.length >= 5 && oneSlipApart(word, known)) ?? null;
}

/** "Which projects use Python?" */
function projectsUsing(words: Set<string>): Reply | null {
  if (!words.has("project")) return null;
  const skills = expertise.filter(({ id, name }) =>
    Object.keys(weigh(STRONG, extraSkillWords[id] ?? name)).some((word) => words.has(word)),
  );
  if (!skills.length) return null;
  const found = projects.filter((project) => skills.some(({ id }) => project.skills.includes(id)));
  const names = skills.map(({ name }) => name).join(" and ");
  if (!found.length) {
    return {
      ...unknown(`None of the projects listed here is filed under ${names}.`),
      links: [projectsLink],
      next: ["What has Maxwell built?", ...starters.slice(0, 2)],
    };
  }
  return {
    topic: "projects",
    text: `Filed under ${names}:`,
    items: found.map(projectItem),
    links: [projectsLink],
    next: [...found.slice(0, 2).map((project) => `What is ${projectName(project)}?`), "What has Maxwell built?"],
  };
}

export function answer(question: string): Reply {
  const text = clean(question);

  if (/^(hi|hello|hey|good (morning|afternoon|evening)|greetings|bonjour)( there| max| maxwell)?$/.test(text)) {
    return { topic: "site", text: "Hello. Ask me about Maxwell's skills, projects or path.", next: starters.slice(0, 3) };
  }
  if (/^(thanks|thank you|thx|merci)\b/.test(text)) {
    return {
      topic: "contact",
      text: "You are welcome. For anything I could not answer, Maxwell is a message away.",
      links: reachLinks,
      next: starters.slice(1, 4),
    };
  }
  if (
    /\bare you (an? )?(ai|real|human|robot|bot|maxwell|chatgpt|person)\b|^(who|what) are you$|\bhow do you work\b|\bwhat can (you do|i ask)\b|^help$|\b(chatgpt|language model|ai twin)\b/.test(text)
  ) {
    return aboutTwin();
  }

  const missing = notProvided.find(({ pattern }) => pattern.test(text));
  if (missing) {
    return unknown(`I have not been given ${missing.what}, so I will not guess. Maxwell can tell you directly.`);
  }

  const asked = contentWords(question);
  const recognised = new Set<string>();
  const unrecognised: string[] = [];
  for (const word of asked) {
    const known = recognise(word);
    if (known) recognised.add(known);
    else unrecognised.push(word);
  }
  const caveat = unrecognised.length
    ? `I have nothing on ${unrecognised.map((word) => `“${word}”`).join(" or ")}.`
    : undefined;

  const filtered = projectsUsing(recognised);
  if (filtered) return { ...filtered, caveat };

  let best: Entry | null = null;
  let bestScore = 0;
  for (const entry of entries) {
    const fromWords = [...recognised].reduce((total, word) => total + (entry.words[word] ?? 0), 0);
    const score = fromWords + (entry.patterns?.some((pattern) => pattern.test(text)) ? 4 : 0);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }

  // Every word it does not recognise makes a confident answer less likely
  if (!best || bestScore - unrecognised.length < THRESHOLD) {
    return unknown(
      "I do not have an answer to that. I only know what is published on this site, and I would rather say so than guess.",
    );
  }
  return { ...best.reply(), caveat };
}
