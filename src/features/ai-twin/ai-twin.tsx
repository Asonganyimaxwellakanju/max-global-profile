"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { getExperience } from "@/data/experiences";
import { cn } from "@/lib/cn";
import { answer, starters, topics, type Reply } from "./answers";
import { TwinFigure } from "./twin-figure";

interface Exchange {
  id: number;
  question: string;
  reply: Reply;
}

export function AiTwin() {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [value, setValue] = useState("");
  const screenRef = useRef<HTMLDivElement>(null);
  const latestRef = useRef<HTMLHeadingElement>(null);
  const focusLatest = useRef(false);
  const latest = exchanges.at(-1);

  // Bring each new question to the top, so its answer is read from the start
  useEffect(() => {
    const heading = latestRef.current;
    const section = heading?.parentElement;
    if (!section || !screenRef.current) return;
    // Measured from the section: it moves as it enters, but its offset does not
    screenRef.current.scrollTo({ top: section.offsetTop - 32 });
    // A pressed suggestion disappears, so move focus to what replaced it
    if (focusLatest.current) heading.focus({ preventScroll: true });
    focusLatest.current = false;
  }, [exchanges]);

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question) return;
    setExchanges((current) => [
      ...current,
      { id: current.length, question, reply: answer(question) },
    ]);
    setValue("");
  };

  const pick = (question: string) => {
    focusLatest.current = true;
    ask(question);
  };

  return (
    <div className="flex h-dvh flex-col pt-18 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center border-line max-lg:border-b lg:flex-col lg:border-r",
          "max-lg:h-28 max-lg:justify-start max-lg:gap-4 max-lg:px-[clamp(1.25rem,4vw,4rem)] [@media(max-height:32rem)]:max-lg:hidden",
        )}
      >
        <TwinFigure
          topic={latest?.reply.topic ?? null}
          answered={exchanges.length}
          className="h-24 lg:h-auto lg:max-h-[68svh] lg:w-[min(86%,34rem)]"
        />
        <p className="text-sm text-ash lg:absolute lg:bottom-8">
          {!latest ? (
            "Maxwell, and the twin"
          ) : latest.reply.topic ? (
            <>
              Answered from <span className="text-gold-light">{topics[latest.reply.topic]}</span>
            </>
          ) : (
            "Nothing on record"
          )}
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        <div ref={screenRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain [container-type:size] motion-safe:scroll-smooth">
          <div className="px-[clamp(1.25rem,4vw,4rem)] py-8 lg:py-14">
            <h1
              className={cn(
                latest
                  ? "sr-only"
                  : "max-w-2xl text-[clamp(2.1rem,4.4vw,4.25rem)] leading-[0.98] font-medium tracking-[-0.04em]",
              )}
            >
              {getExperience("ai-twin").headline}
            </h1>
            {!latest && (
              <>
                <p className="mt-5 max-w-xl leading-relaxed text-bone/75 lg:text-lg">
                  This is a guide, not a language model. It answers only from facts
                  published on this site, and tells you when it does not know.
                </p>
                <Suggestions className="mt-8 lg:mt-12" questions={starters} onPick={pick} />
                <noscript>
                  <p className="mt-6 text-gold-light">The twin needs JavaScript to answer.</p>
                </noscript>
              </>
            )}

            <div role="log" aria-label="Conversation">
              {exchanges.map(({ id, question, reply }) => {
                const isLatest = id === latest?.id;
                return (
                  <section
                    key={id}
                    // Room to bring a short final answer up to the top
                    className={cn("rise", !isLatest && "pb-14", isLatest && id > 0 && "min-h-[100cqh]")}
                  >
                    <h2
                      ref={isLatest ? latestRef : undefined}
                      tabIndex={-1}
                      className="max-w-2xl text-2xl leading-tight font-medium tracking-tight break-words text-gold-light outline-none md:text-4xl"
                    >
                      {question}
                    </h2>
                    <Answer reply={reply} />
                    {isLatest && (
                      <Suggestions
                        className="mt-10"
                        label="Ask next"
                        questions={reply.next}
                        onPick={pick}
                      />
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            ask(value);
          }}
          className="flex shrink-0 items-stretch border-t border-line bg-coal focus-within:border-gold"
        >
          <label htmlFor="twin-question" className="sr-only">
            Your question
          </label>
          <input
            id="twin-question"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Ask about Maxwell's work"
            className="min-w-0 flex-1 bg-transparent py-5 pl-[clamp(1.25rem,4vw,4rem)] text-base outline-none placeholder:text-ash lg:py-6 lg:text-lg"
          />
          <button
            type="submit"
            aria-label="Ask"
            className="grid w-16 shrink-0 place-items-center bg-gold text-ink transition-colors hover:bg-gold-light focus-visible:-outline-offset-4 focus-visible:outline-ink lg:w-20"
          >
            <ArrowUp aria-hidden className="size-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Answer({ reply }: { reply: Reply }) {
  return (
    <div className="mt-4 max-w-2xl">
      <p className="text-lg leading-relaxed">{reply.text}</p>
      {reply.items && (
        <dl className="mt-6 border-t border-bone/15">
          {reply.items.map(({ label, text }) => (
            <div key={label} className="border-b border-bone/15 py-3 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
              <dt className="font-medium">{label}</dt>
              {text && <dd className="leading-relaxed text-bone/75 max-sm:mt-0.5">{text}</dd>}
            </div>
          ))}
        </dl>
      )}
      {reply.caveat && <p className="mt-5 text-bone/75">{reply.caveat}</p>}
      {reply.links && (
        <ul className="mt-5 flex flex-wrap gap-x-7">
          {reply.links.map(({ label, href }) => (
            <li key={href} className="min-w-0">
              <AnswerLink href={href}>{label}</AnswerLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AnswerLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "inline-flex min-h-11 max-w-full items-center gap-1.5 text-gold underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-light";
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
      <span className="min-w-0 break-words">{children}</span>
      <ArrowUpRight aria-hidden className="size-4 shrink-0" />
    </a>
  );
}

function Suggestions({
  questions,
  onPick,
  label = "Questions to start with",
  className,
}: {
  questions: string[];
  onPick: (question: string) => void;
  label?: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("max-w-2xl border-t border-bone/15", className)}>
      {questions.map((question) => (
        <li key={question} className="border-b border-bone/15">
          <button
            type="button"
            onClick={() => onPick(question)}
            className="min-h-12 w-full py-3 text-left font-display text-lg tracking-tight transition-[color,padding] duration-300 hover:pl-3 hover:text-gold-light focus-visible:-outline-offset-2 md:text-xl"
          >
            {question}
          </button>
        </li>
      ))}
    </ul>
  );
}
