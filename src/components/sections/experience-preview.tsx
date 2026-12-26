import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GoldDust } from "@/components/effects/gold-dust";
import { Reveal } from "@/components/effects/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { getExperience, getNeighbours } from "@/data/experiences";
import { ExperienceVisual } from "@/features/experience-visual";
import type { ExperienceId } from "@/types";

/** The page an experience shows until its own phase ships. */
export function ExperiencePreview({ id }: { id: ExperienceId }) {
  const experience = getExperience(id);
  const { previous, next } = getNeighbours(id);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <GoldDust className="absolute inset-0 -z-10 size-full" />
        <div className="shell grid items-center gap-10 pt-28 pb-20 lg:min-h-svh lg:grid-cols-[1.1fr_1fr] lg:pt-32">
          <div>
            <p className="rise text-gold">{experience.name}, in development</p>
            <h1
              className="rise mt-5 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.045em]"
              style={{ "--delay": "80ms" } as React.CSSProperties}
            >
              {experience.headline}
            </h1>
            <p
              className="rise mt-7 max-w-xl text-lg leading-relaxed text-bone/75"
              style={{ "--delay": "180ms" } as React.CSSProperties}
            >
              {experience.description}
            </p>
            <div
              className="rise mt-9 flex flex-wrap gap-3"
              style={{ "--delay": "280ms" } as React.CSSProperties}
            >
              <ButtonLink href="/#experiences">All experiences</ButtonLink>
              <ButtonLink href="/#projects" variant="outline">
                View projects
              </ButtonLink>
            </div>
          </div>
          <ExperienceVisual
            id={id}
            className="page-in mx-auto w-full max-w-sm lg:max-w-xl"
          />
        </div>
      </section>

      <section className="border-t border-line bg-coal">
        <div className="shell grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
          <h2 className="text-3xl font-medium tracking-tight">What is planned</h2>
          <Reveal>
            <ul className="border-t border-bone/15">
              {experience.planned.map((item) => (
                <li
                  key={item}
                  className="border-b border-bone/15 py-5 font-display text-xl tracking-tight md:text-2xl"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <nav aria-label="More experiences" className="grid border-t border-line sm:grid-cols-2">
        <Link
          href={previous.href}
          className="group flex items-center gap-5 px-[clamp(1.25rem,4vw,4rem)] py-10 transition-colors hover:bg-coal focus-visible:-outline-offset-4 sm:border-r sm:border-line"
        >
          <ArrowLeft
            aria-hidden
            className="size-6 text-gold transition-transform duration-500 ease-out-expo group-hover:-translate-x-1.5"
          />
          <span>
            <span className="block text-sm text-ash">Previous</span>
            <span className="font-display text-2xl font-medium">{previous.name}</span>
          </span>
        </Link>
        <Link
          href={next.href}
          className="group flex items-center justify-end gap-5 border-t border-line px-[clamp(1.25rem,4vw,4rem)] py-10 text-right transition-colors hover:bg-coal focus-visible:-outline-offset-4 sm:border-t-0"
        >
          <span>
            <span className="block text-sm text-ash">Next</span>
            <span className="font-display text-2xl font-medium">{next.name}</span>
          </span>
          <ArrowRight
            aria-hidden
            className="size-6 text-gold transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5"
          />
        </Link>
      </nav>
    </>
  );
}
