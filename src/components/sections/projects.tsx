import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";
import { ProjectCoverArt } from "./project-cover-art";

/** Offset two-column rhythm: wide, narrow, narrow, wide. */
const spans = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-40",
  "lg:col-span-5",
  "lg:col-span-7 lg:mt-24",
];

export function Projects() {
  return (
    <section id="projects" className="section-space">
      <div className="shell">
        <Reveal>
          <h2 className="title-xl max-w-4xl">Ideas that made it onto the workbench.</h2>
        </Reveal>
        <ul className="mt-14 grid gap-x-8 gap-y-16 lg:mt-20 lg:grid-cols-12 lg:gap-y-20">
          {projects.map((project, index) => (
            <li key={project.id} className={spans[index % spans.length]}>
              <Reveal>
                <ProjectShowcase project={project} wide={index % 4 === 0 || index % 4 === 3} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectShowcase({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article className="group">
      <div
        className={cn(
          "relative aspect-4/3 overflow-hidden bg-coal",
          wide ? "lg:aspect-16/10" : "lg:aspect-square",
        )}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            sizes="(min-width: 64rem) 58vw, 100vw"
            className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectCoverArt
            cover={project.cover}
            className="absolute inset-0 size-full transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]"
          />
        )}
      </div>
      <h3
        className={cn(
          "mt-6 font-medium tracking-tight",
          project.name.length > 24 ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl",
        )}
      >
        {project.name}
        {project.subtitle && (
          <span className="mt-1.5 block text-lg tracking-normal text-bone/75 md:text-xl">
            {project.subtitle}
          </span>
        )}
      </h3>
      {project.status && (
        <p className="mt-3 text-sm text-gold">{project.status}</p>
      )}
      <p className="mt-3 max-w-lg leading-relaxed text-bone/75">{project.description}</p>
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 py-2 font-medium text-gold hover:text-gold-light"
        >
          Visit {project.name}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
    </article>
  );
}
