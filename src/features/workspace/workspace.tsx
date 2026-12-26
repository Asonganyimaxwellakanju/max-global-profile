"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { experiences } from "@/data/experiences";
import { expertise } from "@/data/expertise";
import { projects } from "@/data/projects";
import { useVisit } from "@/hooks/use-visit";
import { cn } from "@/lib/cn";
import { Desk } from "./desk";
import { computerParts, deskObjects, faultFinding, type ObjectId, type PartId } from "./objects";

const skill = (id: string) => expertise.find((layer) => layer.id === id);

export function Workspace() {
  const { selectedId, visit, headingRef } = useVisit<ObjectId>();
  const [hoveredId, setHoveredId] = useState<ObjectId | null>(null);
  const [lampOn, setLampOn] = useState(true);
  const [projectId, setProjectId] = useState(projects[0].id);
  const [part, setPart] = useState<PartId | null>(null);

  const project = projects.find(({ id }) => id === projectId) ?? projects[0];
  const selected = deskObjects.find(({ id }) => id === selectedId);

  const open = (id: ObjectId | null) => {
    setHoveredId(null);
    setPart(null);
    visit(id);
  };

  const contents: Record<ObjectId, ReactNode> = {
    monitor: (
      <>
        <Lead>Pick a project to put it on the screen.</Lead>
        <ChoiceList
          label="Projects"
          choices={projects.map(({ id, name, status, description }) => ({
            id,
            name,
            note: status,
            detail: description,
          }))}
          value={project.id}
          onChoose={setProjectId}
        />
      </>
    ),
    tower: (
      <>
        <Lead>{skill("pc-building")?.summary} Pick a part to see what it does.</Lead>
        <ChoiceList
          label="Computer parts"
          choices={computerParts.map(({ id, name, job }) => ({ id, name, detail: job }))}
          value={part}
          onChoose={(id) => setPart(id)}
        />
      </>
    ),
    phone: (
      <>
        <Lead>{skill("flutter")?.summary}</Lead>
        <p className="mt-4 font-mono text-sm text-ash">{skill("flutter")?.topics.join(" / ")}</p>
        <ButtonLink href="/universe" className="mt-8">
          See how it connects
        </ButtonLink>
      </>
    ),
    notebook: (
      <>
        <Lead>What is still open on the workbench.</Lead>
        <ul className="mt-6 border-t border-bone/15">
          {projects
            .filter(({ status }) => status !== "Completed")
            .map(({ id, name, status }) => (
              <NoteRow key={id} name={name} note={status} />
            ))}
          {experiences
            .filter(({ status }) => status === "in-development")
            .map(({ id, name }) => (
              <NoteRow key={id} name={`${name}, on this site`} note="In Development" />
            ))}
        </ul>
      </>
    ),
    tools: (
      <>
        <Lead>{skill("maintenance")?.summary}</Lead>
        <ol className="mt-6 border-t border-bone/15">
          {faultFinding.map((step, index) => (
            <li key={step} className="flex gap-4 border-b border-bone/15 py-3.5">
              <span aria-hidden className="font-mono text-gold">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <ButtonLink href="/#contact" className="mt-8">
          Bring a machine in trouble
        </ButtonLink>
      </>
    ),
    keyboard: (
      <>
        <Lead>
          Prefer typing to clicking? The terminal answers questions about
          projects, skills and contact details.
        </Lead>
        <ButtonLink href="/terminal" className="mt-8">
          Open the terminal
        </ButtonLink>
      </>
    ),
  };

  return (
    <section className="isolate overflow-clip pt-18 lg:grid lg:min-h-svh lg:grid-cols-[1fr_27rem]">
      <div className="relative z-10 aspect-[3/2] max-h-[45svh] w-full overflow-hidden bg-ink [@media(min-height:40rem)]:sticky [@media(min-height:40rem)]:top-18 lg:sticky lg:top-18 lg:max-h-none lg:aspect-auto lg:h-[calc(100svh-4.5rem)]">
        <Desk
          selectedId={selectedId}
          hoveredId={hoveredId}
          lampOn={lampOn}
          cover={project.cover}
          part={part}
          onSelect={open}
          onHover={setHoveredId}
          onToggleLamp={() => setLampOn(!lampOn)}
        />
      </div>

      <div className="relative flex flex-col justify-center border-line bg-ink px-[clamp(1.25rem,4vw,4rem)] py-10 max-lg:border-t lg:border-l lg:px-9">
        <div key={selectedId ?? "overview"} className="page-in">
          {selected ? (
            <>
              <button
                type="button"
                onClick={() => open(null)}
                className="-ml-1 inline-flex min-h-11 items-center gap-2.5 px-1 text-sm text-ash transition-colors hover:text-gold-light"
              >
                <ArrowLeft aria-hidden className="size-4" />
                Whole desk
              </button>
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="mt-2 text-4xl leading-none font-medium tracking-[-0.03em] outline-none lg:text-5xl"
              >
                {selected.name}
              </h1>
              {contents[selected.id]}
            </>
          ) : (
            <>
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="text-4xl leading-none font-medium tracking-[-0.035em] outline-none lg:text-5xl"
              >
                Pull up a chair at the workbench.
              </h1>
              <Lead>Everything on this desk opens something. Pick an object, or try the lamp.</Lead>
              <ul className="mt-6 border-t border-bone/15">
                {deskObjects.map(({ id, name, hint }) => (
                  <li key={id} className="border-b border-bone/15">
                    <button
                      type="button"
                      onClick={() => open(id)}
                      onPointerEnter={(event) => event.pointerType === "mouse" && setHoveredId(id)}
                      onPointerLeave={() => setHoveredId(null)}
                      className={cn(
                        "group flex min-h-13 w-full items-center gap-4 py-2.5 text-left transition-colors hover:text-gold-light",
                        hoveredId === id && "text-gold-light",
                      )}
                    >
                      <span className="font-medium">{name}</span>
                      <span className="flex-1 text-right text-sm text-ash">{hint}</span>
                      <ArrowRight aria-hidden className="size-4 shrink-0 text-gold" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={lampOn}
          onClick={() => setLampOn(!lampOn)}
          className="group mt-8 inline-flex min-h-11 items-center gap-3.5 self-start text-sm text-ash transition-colors hover:text-bone"
        >
          <span
            aria-hidden
            className={cn(
              "relative h-6 w-11 border transition-colors duration-300",
              lampOn ? "border-gold bg-gold/25" : "border-bone/30",
            )}
          >
            <span
              className={cn(
                "absolute top-[3px] left-[3px] size-4 transition-[translate,background-color] duration-300 ease-out-expo",
                lampOn ? "translate-x-5 bg-gold-light" : "bg-ash",
              )}
            />
          </span>
          Desk lamp
        </button>
      </div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-5 leading-relaxed text-bone/80">{children}</p>;
}

function NoteRow({ name, note }: { name: string; note?: string }) {
  return (
    <li className="border-b border-bone/15 py-3.5">
      <span className="block font-medium">{name}</span>
      {note && <span className="mt-0.5 block text-sm text-gold">{note}</span>}
    </li>
  );
}

interface ChoiceListProps<Id extends string> {
  label: string;
  /** `detail` is shown under the chosen item */
  choices: Array<{ id: Id; name: string; note?: string; detail: string }>;
  value: Id | null;
  onChoose: (id: Id) => void;
}

function ChoiceList<Id extends string>({ label, choices, value, onChoose }: ChoiceListProps<Id>) {
  return (
    <ul aria-label={label} className="mt-6 border-t border-bone/15">
      {choices.map(({ id, name, note, detail }) => {
        const chosen = id === value;
        return (
          <li key={id} className="border-b border-bone/15">
            <button
              type="button"
              aria-expanded={chosen}
              onClick={() => onChoose(id)}
              className={cn(
                "flex min-h-12 w-full items-center gap-3 py-2 text-left font-medium transition-colors hover:text-gold-light",
                chosen && "text-gold",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "h-px bg-gold transition-[width] duration-500 ease-out-expo",
                  chosen ? "w-5" : "-mr-3 w-0",
                )}
              />
              <span className="flex-1">{name}</span>
              {note && <span className="shrink-0 text-sm font-normal text-ash">{note}</span>}
            </button>
            {chosen && <p className="page-in pb-4 leading-relaxed text-bone/80">{detail}</p>}
          </li>
        );
      })}
    </ul>
  );
}
