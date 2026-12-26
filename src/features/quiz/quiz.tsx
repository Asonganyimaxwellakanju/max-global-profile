"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, Share2, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { quizTopics } from "@/data/quiz";
import { cn } from "@/lib/cn";
import { QuizVisual } from "./quiz-visual";
import { ROUND_LENGTH, createRound, verdict, type RoundQuestion, type RoundTopic } from "./round";
import { ScoreRing } from "./score-ring";

const topics: Array<{ id: RoundTopic; name: string }> = [
  ...quizTopics,
  { id: "mixed", name: "A bit of everything" },
];

const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm font-semibold tracking-wide transition-colors active:translate-y-px";
const primaryClass = `${buttonClass} bg-gold text-ink hover:bg-gold-light`;
const outlineClass = `${buttonClass} border border-bone/25 hover:border-gold hover:text-gold-light`;

interface Round {
  topic: RoundTopic;
  questions: RoundQuestion[];
  /** The chosen option for each answered question */
  picks: string[];
  position: number;
}

export function Quiz() {
  const [round, setRound] = useState<Round | null>(null);

  const start = (topic: RoundTopic) => {
    setRound({ topic, questions: createRound(topic), picks: [], position: 0 });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <section className="shell flex min-h-svh flex-col justify-center pt-26 pb-16">
      {!round && <StartScreen onStart={start} />}
      {round && round.position < round.questions.length && (
        <QuestionScreen
          key={round.position}
          round={round}
          onPick={(option) => setRound({ ...round, picks: [...round.picks, option] })}
          onNext={() => {
            setRound({ ...round, position: round.position + 1 });
            window.scrollTo({ top: 0, behavior: "instant" });
          }}
        />
      )}
      {round && round.position >= round.questions.length && (
        <ResultScreen round={round} onRetry={() => start(round.topic)} onLeave={() => setRound(null)} />
      )}
    </section>
  );
}

function StartScreen({ onStart }: { onStart: (topic: RoundTopic) => void }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h1 className="rise title-xl">Think you know your machine?</h1>
        <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-bone/75">
          {ROUND_LENGTH} questions, and a short explanation after every answer. Pick a subject to begin.
        </p>
        <ul className="rise mt-10 border-t border-bone/15">
          {topics.map(({ id, name }) => (
            <li key={id} className="border-b border-bone/15">
              <button
                type="button"
                onClick={() => onStart(id)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-2xl font-medium tracking-tight transition-colors hover:text-gold md:text-3xl"
              >
                {name}
                <ArrowRight
                  aria-hidden
                  className="size-6 shrink-0 text-gold transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <QuizVisual className="mx-auto hidden w-full max-w-md lg:block" />
    </div>
  );
}

interface QuestionScreenProps {
  round: Round;
  onPick: (option: string) => void;
  onNext: () => void;
}

function QuestionScreen({ round, onPick, onNext }: QuestionScreenProps) {
  const { questions, picks, position } = round;
  const current = questions[position];
  const picked = picks[position];
  const answered = picked !== undefined;
  const correct = picked === current.answer;
  const last = position === questions.length - 1;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Move focus with the quiz so keyboards and screen readers keep their place
  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true });
    else headingRef.current?.focus({ preventScroll: true });
  }, [answered]);

  // On small screens the explanation can land below the fold
  useEffect(() => {
    if (answered) nextRef.current?.scrollIntoView({ block: "nearest" });
  }, [answered]);

  useEffect(() => {
    if (answered) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      if (document.querySelector("dialog[open]")) return;
      const option = /^[1-4]$/.test(event.key) && current.options[Number(event.key) - 1];
      if (option) onPick(option);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [answered, current, onPick]);

  return (
    <div className="page-in grid gap-8 lg:grid-cols-[1fr_16rem] lg:gap-20">
      <ScoreRing
        results={picks.map((pick, index) => pick === questions[index].answer)}
        total={questions.length}
        label={`${position + 1}/${questions.length}`}
        className="size-24 lg:order-last lg:size-64"
      />
      <div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="max-w-4xl text-2xl leading-tight font-medium tracking-tight outline-none md:text-4xl"
        >
          <span className="sr-only">
            Question {position + 1} of {questions.length}.{" "}
          </span>
          {current.question}
        </h1>
        {current.code && (
          <pre className="mt-6 overflow-x-auto border-l-2 border-gold bg-coal p-5 font-mono text-sm leading-relaxed text-bone/90">
            <code>{current.code}</code>
          </pre>
        )}

        <ol className="mt-8 grid gap-3">
          {current.options.map((option, index) => {
            const isAnswer = option === current.answer;
            const isPicked = option === picked;
            return (
              <li key={option}>
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => onPick(option)}
                  className={cn(
                    "flex min-h-14 w-full items-center gap-4 border px-5 py-3 text-left text-lg transition-colors disabled:cursor-default",
                    !answered && "border-bone/20 hover:border-gold hover:bg-coal",
                    answered && isAnswer && "border-gold bg-gold font-medium text-ink",
                    answered && isPicked && !isAnswer && "border-bone/50 text-bone",
                    answered && !isPicked && !isAnswer && "border-line text-ash",
                  )}
                >
                  <kbd
                    aria-hidden
                    className={cn("font-mono text-sm", answered && isAnswer ? "text-ink" : "text-gold")}
                  >
                    {index + 1}
                  </kbd>
                  <span className="flex-1">{option}</span>
                  {answered && isAnswer && (
                    <>
                      <Check aria-hidden className="size-5 shrink-0" />
                      <span className="sr-only">, right answer</span>
                    </>
                  )}
                  {answered && isPicked && !isAnswer && (
                    <>
                      <X aria-hidden className="size-5 shrink-0" />
                      <span className="sr-only">, your answer</span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div aria-live="polite" className="mt-7">
          {answered && (
            <div className="page-in max-w-2xl">
              <p className="font-display text-xl font-medium text-gold-light">
                {correct ? "That's right." : "Not quite."}
              </p>
              <p className="mt-2 leading-relaxed text-bone/80">{current.explanation}</p>
            </div>
          )}
        </div>
        {answered && (
          <button ref={nextRef} type="button" onClick={onNext} className={`${primaryClass} mt-6 scroll-mb-6`}>
            {last ? "See your result" : "Next question"}
            <ArrowRight aria-hidden className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}

interface ResultScreenProps {
  round: Round;
  onRetry: () => void;
  onLeave: () => void;
}

function ResultScreen({ round, onRetry, onLeave }: ResultScreenProps) {
  const { questions, picks, topic } = round;
  const results = questions.map((question, index) => picks[index] === question.answer);
  const score = results.filter(Boolean).length;
  const missed = questions.filter((_, index) => !results[index]);
  const topicName = quizTopics.find(({ id }) => id === topic)?.name;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const [shareStatus, setShareStatus] = useState("");

  useEffect(() => headingRef.current?.focus({ preventScroll: true }), []);

  const share = async () => {
    const text = `I scored ${score}/${questions.length} on the ${siteConfig.name}${topicName ? ` ${topicName}` : ""} quiz.`;
    const url = `${window.location.origin}/quiz`;
    try {
      if (navigator.share) {
        await navigator.share({ text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShareStatus("Copied. Paste it anywhere.");
      }
    } catch (error) {
      // Closing the share sheet is not a failure
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareStatus("Sharing is not available in this browser.");
    }
  };

  return (
    <div className="page-in grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-20">
      <ScoreRing
        results={results}
        total={questions.length}
        label={`${score}/${questions.length}`}
        className="size-40 lg:order-last lg:size-64"
      />
      <div>
        <h1 ref={headingRef} tabIndex={-1} className="title-xl outline-none">
          <span className="sr-only">
            You scored {score} out of {questions.length}.{" "}
          </span>
          {verdict(score, questions.length)}
        </h1>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={onRetry} className={primaryClass}>
            <RotateCcw aria-hidden className="size-4" />
            Play again
          </button>
          <button type="button" onClick={share} className={outlineClass}>
            <Share2 aria-hidden className="size-4" />
            Share result
          </button>
          <button type="button" onClick={onLeave} className={outlineClass}>
            Change subject
          </button>
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm text-ash">
          {shareStatus}
        </p>

        {missed.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-medium tracking-tight">Worth another look</h2>
            <ul className="mt-5 border-t border-bone/15">
              {missed.map((question) => (
                <li key={question.question} className="border-b border-bone/15 py-5">
                  <p className="text-bone/75">{question.question}</p>
                  {question.code && (
                    <pre className="mt-3 overflow-x-auto bg-coal p-4 font-mono text-sm text-bone/80">
                      <code>{question.code}</code>
                    </pre>
                  )}
                  <p className="mt-2 font-medium text-gold-light">{question.answer}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-10">
          <ButtonLink href="/#experiences" variant="outline">
            All experiences
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
