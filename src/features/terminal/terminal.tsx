"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { completeInput, runCommand, type TerminalLine } from "./commands";

const PROMPT = "max@global-tech:~$";
const STEP = 170;

/** `pause` counts extra steps before the line appears. */
const bootLines: Array<{ text: string; className?: string; pause?: number }> = [
  {
    text: "MAX GLOBAL TECH",
    className: "text-2xl font-bold tracking-tight text-gold sm:text-4xl",
  },
  { text: "ENGINEERING TERMINAL v1.0", className: "text-bone" },
  { text: "" },
  { text: "Initializing system...", className: "text-ash", pause: 1 },
  { text: "Loading developer profile...", className: "text-ash", pause: 1 },
  { text: "Loading engineering modules...", className: "text-ash", pause: 1 },
  { text: "Establishing secure session...", className: "text-ash", pause: 1 },
  { text: "" },
  { text: "SYSTEM READY.", className: "text-gold-light", pause: 2 },
  { text: "" },
  { text: "Welcome, visitor." },
  { text: "" },
  { text: "Type 'help' to explore the system." },
  { text: "" },
];

const bootDelays = bootLines.map((_, index) =>
  bootLines.slice(0, index + 1).reduce((total, line) => total + 1 + (line.pause ?? 0), 0) * STEP,
);
const readyDelay = bootDelays[bootDelays.length - 1] + STEP;

const delayStyle = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const shortcuts = ["help", "about", "skills", "projects", "experiences", "contact", "clear"];

interface Entry {
  id: number;
  input: string;
  lines: TerminalLine[];
}

export function Terminal() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [showBoot, setShowBoot] = useState(true);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  /** Position in history while browsing with the arrow keys */
  const [cursor, setCursor] = useState<number | null>(null);

  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastEntryRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  // Focus straight away with a mouse; on touch it would throw up the keyboard
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  // Show new output from its first line. Short output settles at the bottom.
  useEffect(() => {
    if (screenRef.current && lastEntryRef.current) {
      screenRef.current.scrollTop = lastEntryRef.current.offsetTop - 16;
    }
  }, [entries]);

  const submit = (raw: string) => {
    const input = raw.trim();
    setValue("");
    setCursor(null);

    const nextHistory = input ? [...history, input] : history;
    setHistory(nextHistory);
    const result = input ? runCommand(input, nextHistory) : { lines: [] };

    if (result.action?.type === "clear") {
      setEntries([]);
      setShowBoot(false);
      return;
    }
    const id = nextId.current++;
    setEntries((current) => [...current, { id, input, lines: result.lines }]);

    if (result.action?.type === "open") {
      const { href } = result.action;
      if (href.startsWith("/")) router.push(href);
      else if (href.startsWith("mailto:")) window.location.href = href;
      else window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  const recall = (position: number | null) => {
    setCursor(position);
    setValue(position === null ? "" : history[position]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab" && !event.shiftKey) {
      // Only hold on to Tab when it completes something, so focus is never trapped
      const completed = completeInput(value);
      if (completed) {
        event.preventDefault();
        setValue(completed);
      }
    } else if (event.key === "ArrowUp" && history.length) {
      event.preventDefault();
      recall(Math.max(0, (cursor ?? history.length) - 1));
    } else if (event.key === "ArrowDown" && cursor !== null) {
      event.preventDefault();
      recall(cursor + 1 < history.length ? cursor + 1 : null);
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      submit("clear");
    }
  };

  return (
    <div className="flex h-dvh flex-col pt-18 font-mono text-sm leading-relaxed sm:text-base">
      <div
        ref={screenRef}
        // Clicking anywhere focuses the prompt, unless text is being selected
        onClick={(event) => {
          const onLink = (event.target as HTMLElement).closest("a");
          if (!onLink && !window.getSelection()?.toString()) {
            inputRef.current?.focus({ preventScroll: true });
          }
        }}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
      >
        <div className="shell py-8 lg:py-12">
          {showBoot && (
            <div>
              {bootLines.map((line, index) => (
                <p
                  key={index}
                  className={cn("boot-line min-h-[1lh]", line.className)}
                  style={delayStyle(bootDelays[index])}
                >
                  {line.text}
                </p>
              ))}
            </div>
          )}

          <div role="log" aria-label="Terminal output">
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                ref={index === entries.length - 1 ? lastEntryRef : undefined}
                className="mb-5"
              >
                <p className="break-words">
                  <Prompt /> {entry.input}
                </p>
                {entry.lines.map((line, lineIndex) => (
                  <OutputLine key={lineIndex} line={line} />
                ))}
              </div>
            ))}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit(value);
            }}
            className={cn("flex gap-[1ch]", showBoot && "boot-line")}
            style={delayStyle(readyDelay)}
          >
            <label htmlFor="terminal-input" className="shrink-0">
              <span className="sr-only">Terminal command, </span>
              <Prompt />
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setCursor(null);
              }}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              // 16px on phones, or iOS zooms the page on focus
              className="min-w-0 flex-1 bg-transparent text-base caret-gold-light outline-none"
            />
          </form>
          <noscript>
            <p className="mt-6">This terminal needs JavaScript to answer commands.</p>
          </noscript>
        </div>
      </div>

      <div
        className={cn("border-t border-line bg-coal", showBoot && "boot-line")}
        style={delayStyle(readyDelay)}
      >
        <ul
          aria-label="Command shortcuts"
          className="shell flex overflow-x-auto [scrollbar-width:none]"
        >
          {shortcuts.map((name) => (
            <li key={name} className="first:-ml-4">
              <button
                type="button"
                onClick={() => submit(name)}
                className="min-h-12 px-4 text-sm text-ash transition-colors hover:text-gold-light focus-visible:-outline-offset-4"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Prompt() {
  return <span className="text-gold">{PROMPT}</span>;
}

function OutputLine({ line }: { line: TerminalLine }) {
  return (
    <p
      className={cn(
        "min-h-[1lh] max-w-[80ch] break-words whitespace-pre-wrap",
        line.tone === "title" && "font-bold text-gold-light",
        line.tone === "muted" && "text-ash",
        line.tone === "error" && "text-[#e8a08a]",
        !line.tone && "text-bone/90",
        line.label && "flex",
        // Wrapped list items line up after the dash
        line.text.startsWith("- ") && "pl-[2ch] -indent-[2ch]",
      )}
    >
      {line.label && <span className="w-[17ch] shrink-0 text-gold">{line.label} </span>}
      {line.href ? (
        <OutputLink href={line.href}>{line.text}</OutputLink>
      ) : (
        <span>{line.text}</span>
      )}
    </p>
  );
}

function OutputLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-light";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
