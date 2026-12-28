"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { Reveal } from "@/components/effects/reveal";
import type { JourneyChapter, JourneyStep } from "@/data/journey";
import { cn } from "@/lib/cn";
import { ChapterPicture } from "./chapter-art";

/** Neighbouring steps of the same kind share one heading. */
function groupSteps(steps: JourneyStep[]) {
  const groups: Array<{ kind: JourneyStep["kind"]; steps: JourneyStep[] }> = [];
  for (const step of steps) {
    const last = groups.at(-1);
    if (last?.kind === step.kind) last.steps.push(step);
    else groups.push({ kind: step.kind, steps: [step] });
  }
  return groups;
}

export function Chapter({
  chapter,
  number,
  mirrored,
}: {
  chapter: JourneyChapter;
  number: number;
  /** Puts the picture on the right */
  mirrored: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  const passing = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(passing.scrollYProgress, [0, 1], ["-7%", "7%"]);
  const reading = useScroll({ target: ref, offset: ["start 55%", "end 55%"] });
  const clip = useTransform(
    reading.scrollYProgress,
    (progress) => `inset(0 -1rem ${((1 - progress) * 100).toFixed(2)}% -1rem)`,
  );

  return (
    <article
      ref={ref}
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative scroll-mt-12"
    >
      {/* The timeline: a faint route, with gold filling it as you read */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-[clamp(1.25rem,4vw,4rem)] w-6 -translate-x-1/2 lg:left-1/2"
      >
        <Route className="text-bone/15" />
        <m.div style={{ clipPath: clip }} className="absolute inset-0 motion-reduce:[clip-path:none]!">
          <Route className="text-gold" />
        </m.div>
      </div>

      <div className="shell py-24 max-lg:pl-[calc(clamp(1.25rem,4vw,4rem)+1.75rem)] lg:py-40">
        <header className={cn("relative lg:w-1/2", mirrored ? "lg:pr-16" : "lg:ml-auto lg:pl-16")}>
          <Marker mirrored={mirrored} />
          <Reveal>
            <p className="font-display text-xl text-gold-light md:text-2xl">{chapter.label}</p>
          </Reveal>
          <m.h2
            id={`${chapter.id}-title`}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            className="mt-2 text-[10.5vw] lg:text-[clamp(3rem,5.4vw,5.25rem)] leading-[0.92] font-medium tracking-[-0.05em]"
          >
            <span className="sr-only">Chapter {number}: </span>
            {chapter.title.split(" ").map((word, index) => (
              <span key={word} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
                <m.span
                  data-reveal
                  className="block"
                  variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                  transition={{ duration: 1.1, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}{" "}
                </m.span>
              </span>
            ))}
          </m.h2>
        </header>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-32">
          <Reveal className={cn(mirrored && "lg:order-last")}>
            <div className="relative aspect-4/5 overflow-hidden bg-coal max-lg:max-h-[70svh] max-lg:w-full">
              {/* Taller than its frame, so it can drift without showing an edge */}
              <m.div
                style={{ y: drift }}
                className="absolute inset-x-0 -inset-y-[9%] motion-reduce:transform-none!"
              >
                <ChapterPicture chapter={chapter} />
              </m.div>
            </div>
          </Reveal>

          <div className="lg:self-center">
            <Reveal>
              <p className="font-display text-2xl leading-snug tracking-tight md:text-3xl">
                {chapter.intro}
              </p>
            </Reveal>
            {groupSteps(chapter.steps).map((group) => (
              <Reveal key={group.kind} className="mt-9">
                <h3 className="text-sm text-gold">{group.kind}</h3>
                <ul className="mt-2 border-t border-bone/15">
                  {group.steps.map((step) => (
                    <li key={step.title} className="border-b border-bone/15 py-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5">
                        <p className="text-lg font-medium">{step.title}</p>
                        {step.date && <p className="font-mono text-sm text-gold-light">{step.date}</p>}
                      </div>
                      {step.detail && (
                        <p className="mt-1 leading-relaxed text-bone/75">{step.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

/** A long fracture that starts and ends on its centre, so chapters join up. */
function Route({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 1000"
      preserveAspectRatio="none"
      fill="none"
      className={cn("absolute inset-0 size-full", className)}
    >
      <path
        d="M12 0V70L19 110L7 170L14 240L9 320L17 390L10 470L15 560L6 640L16 720L9 800L18 870L12 930V1000"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Marker({ mirrored }: { mirrored: boolean }) {
  return (
    <m.span
      aria-hidden
      data-reveal
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -25% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "absolute top-1.5 -left-[2.4rem] size-5 lg:top-2",
        mirrored ? "lg:-right-2.5 lg:left-auto" : "lg:-left-2.5",
      )}
    >
      <span className="block size-full rotate-45 border-2 border-gold bg-ink p-1">
        <span className="block size-full bg-gold-light" />
      </span>
    </m.span>
  );
}
