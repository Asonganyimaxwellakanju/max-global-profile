"use client";

import { useState } from "react";
import {
  Bot,
  CircleQuestionMark,
  Fingerprint,
  Monitor,
  Orbit,
  Route,
  SquareTerminal,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { ExperienceVisual } from "@/features/experience-visual";
import { cn } from "@/lib/cn";
import type { Experience, ExperienceId } from "@/types";

const icons: Record<ExperienceId, LucideIcon> = {
  identity: Fingerprint,
  terminal: SquareTerminal,
  "ai-twin": Bot,
  universe: Orbit,
  quiz: CircleQuestionMark,
  journey: Route,
  workspace: Monitor,
};

/**
 * Desktop: seven doors side by side, the active one opens wide.
 * Below desktop: a plain stack with everything visible.
 */
export function ExperienceGallery({ experiences }: { experiences: Experience[] }) {
  const [activeId, setActiveId] = useState<ExperienceId>("terminal");

  return (
    <ul className="mt-14 border-y border-line lg:mt-20 lg:flex lg:h-[min(40rem,82svh)]">
      {experiences.map((experience) => {
        const active = experience.id === activeId;
        const Icon = icons[experience.id];
        const open = () => setActiveId(experience.id);

        return (
          <li
            key={experience.id}
            onPointerEnter={(event) => event.pointerType === "mouse" && open()}
            onClick={open}
            onFocus={open}
            className={cn(
              "relative overflow-hidden border-line not-last:border-b lg:min-w-0 lg:basis-0 lg:not-last:border-r lg:not-last:border-b-0",
              "lg:transition-[flex-grow,background-color] lg:duration-700 lg:ease-out-expo",
              active ? "lg:grow-[7] lg:bg-coal" : "lg:grow lg:cursor-pointer",
            )}
          >
            {/* Closed door */}
            <div
              aria-hidden
              className={cn(
                "absolute inset-0 hidden flex-col items-center justify-between py-8 transition-opacity duration-300 lg:flex",
                active && "opacity-0",
              )}
            >
              <Icon className="size-6 text-gold" strokeWidth={1.5} />
              <span className="rotate-180 font-display text-2xl font-medium tracking-tight whitespace-nowrap [writing-mode:vertical-rl]">
                {experience.name}
              </span>
            </div>

            {/* Open door */}
            <article
              className={cn(
                "relative flex h-full flex-col justify-end gap-6 px-[clamp(1.25rem,4vw,4rem)] py-9 lg:w-[34rem] lg:p-9 lg:transition-opacity lg:duration-500",
                active ? "lg:opacity-100 lg:delay-150" : "lg:pointer-events-none lg:opacity-0",
              )}
            >
              <ExperienceVisual
                id={experience.id}
                className="absolute top-6 right-5 size-24 sm:size-32 lg:static lg:mx-auto lg:min-h-0 lg:w-full lg:flex-1"
              />
              <div className="flex flex-col items-start">
                <h3 className="flex items-center gap-3 text-3xl font-medium tracking-tight">
                  <Icon aria-hidden className="size-6 text-gold lg:hidden" strokeWidth={1.5} />
                  {experience.name}
                </h3>
                <p className="mt-1 text-sm text-gold">
                  {experience.href === "/"
                    ? "You are here"
                    : experience.status === "live"
                      ? "Open now"
                      : "In development"}
                </p>
                <p className="mt-5 max-w-md leading-relaxed text-bone/75 lg:mt-3">
                  {experience.description}
                </p>
                <ButtonLink
                  href={experience.href}
                  variant={active ? "primary" : "outline"}
                  className="mt-5"
                >
                  Explore {experience.name}
                </ButtonLink>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
