import { siteConfig } from "@/config/site";
import { contact, contactChannels } from "@/data/contact";
import { experiences } from "@/data/experiences";
import { expertise } from "@/data/expertise";
import { projects } from "@/data/projects";

export interface TerminalLine {
  text: string;
  /** Printed in a fixed column before the text */
  label?: string;
  tone?: "title" | "muted" | "error";
  /** Makes the text a link */
  href?: string;
}

export interface CommandResult {
  lines: TerminalLine[];
  /** Something for the terminal itself to do after printing */
  action?: { type: "clear" } | { type: "open"; href: string };
}

interface Command {
  name: string;
  usage?: string;
  summary: string;
  hidden?: boolean;
  /** Values offered by tab completion */
  options?: string[];
  run: (argument: string, history: readonly string[]) => CommandResult;
}

const blank: TerminalLine = { text: "" };
const print = (...lines: TerminalLine[]): CommandResult => ({ lines });
const fail = (text: string, hint: string) =>
  print({ text, tone: "error" }, { text: hint, tone: "muted" });

const matches = (query: string, ...names: string[]) =>
  names.some((name) => name.toLowerCase().includes(query.toLowerCase()));

/** Everything `open` can reach: experiences first, then contact channels. */
const destinations = [
  { id: "home", name: "Home", href: "/" },
  ...experiences.filter(({ href }) => href !== "/"),
  ...contactChannels.map(({ id, label, href }) => ({ id, name: label, href })),
];

const commands: Command[] = [
  {
    name: "help",
    summary: "List the available commands",
    run: () => {
      const visible = commands.filter((command) => !command.hidden);
      return print(
        { text: "Available commands", tone: "title" },
        ...visible.map(({ name, usage, summary }) => ({
          label: [name, usage].filter(Boolean).join(" "),
          text: summary,
        })),
        blank,
        { text: "Tab completes a command. Up and down recall earlier ones.", tone: "muted" },
      );
    },
  },
  {
    name: "about",
    summary: "Who is behind Max Global Tech",
    run: () =>
      print(
        { text: siteConfig.owner, tone: "title" },
        { text: siteConfig.headline, tone: "muted" },
        blank,
        { text: siteConfig.about },
      ),
  },
  {
    name: "skills",
    usage: "[name]",
    summary: "Areas of expertise",
    options: expertise.map(({ id }) => id),
    run: (query) => {
      if (!query) {
        return print(
          { text: "Expertise", tone: "title" },
          ...expertise.map(({ name }) => ({ text: `- ${name}` })),
          blank,
          { text: "Type 'skills python' to read about one.", tone: "muted" },
        );
      }
      const found = expertise.filter(({ id, name }) => id === query || matches(query, name));
      if (!found.length) return fail(`No skill matches '${query}'.`, "Type 'skills' to see them all.");
      return print(
        ...found.flatMap(({ name, summary, topics }, index) => [
          ...(index ? [blank] : []),
          { text: name, tone: "title" as const },
          { text: summary },
          { text: topics.join(" / "), tone: "muted" as const },
        ]),
      );
    },
  },
  {
    name: "projects",
    usage: "[name]",
    summary: "What is on the workbench",
    options: projects.map(({ id }) => id),
    run: (query) => {
      if (!query) {
        return print(
          { text: "Projects", tone: "title" },
          ...projects.flatMap(({ name, status }) => [
            { text: `- ${name}${status ? ` [${status}]` : ""}` },
          ]),
          blank,
          { text: "Type 'projects beqora' to read about one.", tone: "muted" },
        );
      }
      const found = projects.filter(({ id, name }) => id === query || matches(query, name));
      if (!found.length) return fail(`No project matches '${query}'.`, "Type 'projects' to see them all.");
      return print(
        ...found.flatMap(({ name, subtitle, status, description, href }, index) => [
          ...(index ? [blank] : []),
          { text: name, tone: "title" as const },
          { text: [subtitle, status].filter(Boolean).join(" / "), tone: "muted" as const },
          { text: description },
          ...(href ? [{ text: href, href }] : []),
        ]),
      );
    },
  },
  {
    name: "experiences",
    summary: "The other places you can visit",
    run: () =>
      print(
        { text: "Experiences", tone: "title" },
        ...experiences.map(({ name, href, status }) => ({
          text: `${name}${status === "live" ? "" : " [in development]"}`,
          href,
        })),
        blank,
        { text: "Type 'open universe' to go there.", tone: "muted" },
      ),
  },
  {
    name: "contact",
    summary: "Ways to reach Maxwell",
    run: () =>
      print(
        { text: "Contact", tone: "title" },
        ...contactChannels.map(({ label, value, href }) => ({
          text: `${label}: ${value}`,
          href,
        })),
      ),
  },
  {
    name: "open",
    usage: "<name>",
    summary: "Go to an experience or profile",
    options: destinations.map(({ id }) => id),
    run: (query) => {
      const names = destinations.map(({ id }) => id).join(", ");
      if (!query) return fail("Open what?", `Try one of: ${names}`);
      const target =
        destinations.find(({ id }) => id === query.toLowerCase()) ??
        destinations.find(({ id, name }) => matches(query, id, name));
      if (!target) return fail(`Nothing called '${query}' to open.`, `Try one of: ${names}`);
      return {
        lines: [{ text: `Opening ${target.name}...`, href: target.href }],
        action: { type: "open", href: target.href },
      };
    },
  },
  {
    name: "history",
    summary: "Commands you have typed",
    run: (_, history) =>
      print(...history.map((entry, index) => ({ text: `${String(index + 1).padStart(3)}  ${entry}` }))),
  },
  {
    name: "clear",
    summary: "Clear the screen",
    run: () => ({ lines: [], action: { type: "clear" } }),
  },
  {
    name: "whoami",
    summary: "",
    hidden: true,
    run: () => print({ text: "visitor" }, { text: "For the engineer, type 'about'.", tone: "muted" }),
  },
  {
    name: "sudo",
    summary: "",
    hidden: true,
    run: () =>
      print(
        { text: "visitor is not in the sudoers file.", tone: "error" },
        { text: "Permissions can be negotiated:", tone: "muted" },
        { text: `${contact.whatsapp.label}: ${contact.whatsapp.value}`, href: contact.whatsapp.href },
      ),
  },
  {
    name: "coffee",
    summary: "",
    hidden: true,
    run: () => print({ text: "418: this terminal is a teapot." }),
  },
  {
    name: "build",
    summary: "",
    hidden: true,
    run: () =>
      print(
        { text: "Compiling ideas... done." },
        { text: "Linking possibilities... done." },
        { text: siteConfig.tagline, tone: "title" },
      ),
  },
];

const aliases: Record<string, string> = {
  "?": "help",
  man: "help",
  ls: "experiences",
  cd: "open",
  cls: "clear",
  exit: "open home",
};

const findCommand = (name: string) => commands.find((command) => command.name === name);

/** Runs one line of input. `history` already includes it. */
export function runCommand(input: string, history: readonly string[]): CommandResult {
  const [typed = "", ...rest] = input.trim().split(/\s+/);
  const word = typed.toLowerCase();
  const alias = Object.hasOwn(aliases, word) ? aliases[word] : word;
  const [name, ...preset] = alias.split(" ");
  const command = findCommand(name);
  if (!command) {
    return fail(`Command not found: ${typed}`, "Type 'help' to see what is available.");
  }
  return command.run([...preset, ...rest].join(" "), history);
}

/** Returns the completed input, or null when there is nothing to complete. */
export function completeInput(input: string): string | null {
  const value = input.trimStart().toLowerCase();
  if (!value) return null;
  const space = value.indexOf(" ");
  const prefix = space === -1 ? "" : value.slice(0, space + 1);
  const partial = value.slice(prefix.length);
  const pool = prefix
    ? (findCommand(prefix.trim())?.options ?? [])
    : commands.filter((command) => !command.hidden).map((command) => command.name);

  const found = pool.filter((option) => option.startsWith(partial));
  if (!partial || !found.length) return null;

  // With several candidates, fill in as far as they agree
  let shared = found[0];
  for (const option of found) {
    while (!option.startsWith(shared)) shared = shared.slice(0, -1);
  }
  const completed = prefix + shared;
  return completed === value ? null : completed;
}
