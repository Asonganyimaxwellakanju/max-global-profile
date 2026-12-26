"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Minus, Pause, Play, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { bodies, getBody, moonsOf, planetBodies, type Body } from "./bodies";
import { createScene, type Scene } from "./scene";

export function Universe() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef(new Map<string, HTMLElement>());
  const sceneRef = useRef<Scene | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const drag = useRef<{ x: number; y: number; distance: number } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const scene = createScene({ canvas: canvasRef.current, bodies, labels: labelsRef.current });
    sceneRef.current = scene;
    return () => {
      scene.destroy();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.select(selectedId);
  }, [selectedId]);

  useEffect(() => {
    sceneRef.current?.setPaused(paused);
  }, [paused]);

  const travel = (id: string | null) => {
    setSelectedId(id);
    // On stacked layouts the list sits below the scene: bring the scene back
    if (window.scrollY > 0) window.scrollTo({ top: 0 });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  const onPointerDown = (event: PointerEvent) => {
    drag.current = { x: event.clientX, y: event.clientY, distance: 0 };
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!drag.current || event.buttons === 0) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      distance: drag.current.distance + Math.abs(dx) + Math.abs(dy),
    };
    // Touch keeps vertical drags for scrolling the page
    sceneRef.current?.rotateBy(dx, event.pointerType === "touch" ? 0 : dy);
  };
  /** A drag that happens to end on a planet should not open it. */
  const wasDragged = () => (drag.current?.distance ?? 0) > 8;

  const selected = selectedId ? getBody(selectedId) : undefined;

  return (
    <section className="relative isolate overflow-hidden lg:min-h-svh">
      <div
        className="relative h-[62svh] cursor-grab touch-pan-y select-none active:cursor-grabbing lg:absolute lg:inset-0 lg:h-auto"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
      >
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
        {/* Pointer shortcuts. The panel offers the same choices to everyone. */}
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          {bodies.map((body) => (
            <button
              key={body.id}
              ref={(element) => {
                const labels = labelsRef.current;
                if (element) labels.set(body.id, element);
                return () => void labels.delete(body.id);
              }}
              type="button"
              tabIndex={-1}
              onClick={() => !wasDragged() && travel(body.id)}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && sceneRef.current?.hover(body.id)
              }
              onPointerLeave={() => sceneRef.current?.hover(null)}
              className="group invisible absolute top-0 left-0 size-0"
            >
              <span className="absolute top-[calc(var(--reach)*-1)] left-[calc(var(--reach)*-1)] size-[calc(var(--reach)*2)] rounded-full" />
              <span
                className={cn(
                  "pointer-events-none absolute top-0 left-[calc(var(--edge)+0.55rem)] -translate-y-1/2 text-sm whitespace-nowrap transition-opacity duration-300 group-data-[quiet=true]:opacity-0",
                  body.id === selectedId ? "text-gold-light" : "text-bone/85 group-hover:text-gold-light",
                )}
              >
                {body.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="shell pointer-events-none relative flex flex-col justify-center pt-8 pb-14 lg:min-h-svh lg:pt-28 lg:pb-24">
        <div className="pointer-events-auto lg:w-[25rem]">
          <div key={selectedId ?? "overview"} className="page-in">
            {selected ? (
              <Details body={selected} headingRef={headingRef} onTravel={travel} />
            ) : (
              <Overview headingRef={headingRef} onTravel={travel} />
            )}
          </div>
        </div>
      </div>

      <div className="absolute top-[calc(62svh-3.5rem)] right-[clamp(0.5rem,3vw,3.5rem)] flex lg:top-auto lg:bottom-8">
        <Control label="Zoom out" onClick={() => sceneRef.current?.zoomBy(1 / 1.3)}>
          <Minus aria-hidden className="size-5" />
        </Control>
        <Control label="Zoom in" onClick={() => sceneRef.current?.zoomBy(1.3)}>
          <Plus aria-hidden className="size-5" />
        </Control>
        <Control
          label={paused ? "Resume movement" : "Pause movement"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play aria-hidden className="size-5" /> : <Pause aria-hidden className="size-5" />}
        </Control>
      </div>
    </section>
  );
}

function Control({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-12 place-items-center text-bone/75 transition-colors hover:text-gold-light focus-visible:-outline-offset-4"
    >
      {children}
    </button>
  );
}

interface PanelProps {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onTravel: (id: string | null) => void;
}

function Overview({ headingRef, onTravel }: PanelProps) {
  return (
    <>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-4xl leading-none font-medium tracking-[-0.035em] outline-none lg:text-6xl"
      >
        Every skill has its own orbit.
      </h1>
      <p className="mt-5 leading-relaxed text-bone/75">
        Planets are skills, and the moons around them are projects. Drag to turn
        the system, or pick a planet to visit.
      </p>
      <ul className="mt-6 border-t border-bone/15">
        {planetBodies.map((planet) => (
          <li key={planet.id} className="border-b border-bone/15">
            <TravelButton body={planet} onTravel={onTravel} />
          </li>
        ))}
      </ul>
    </>
  );
}

function TravelButton({ body, onTravel }: { body: Body; onTravel: PanelProps["onTravel"] }) {
  return (
    <button
      type="button"
      onClick={() => onTravel(body.id)}
      className="flex min-h-11 w-full items-center gap-3.5 py-2 text-left font-medium transition-colors hover:text-gold-light"
    >
      <span
        aria-hidden
        className={cn("shrink-0 rounded-full", body.kind === "moon" ? "mx-0.5 size-2" : "size-3")}
        style={{ backgroundColor: body.color }}
      />
      {body.name}
    </button>
  );
}

function Details({ body, headingRef, onTravel }: PanelProps & { body: Body }) {
  const moons = body.kind === "planet" ? moonsOf(body.id) : [];
  const linked = body.links.flatMap((id) => getBody(id) ?? []);

  return (
    <>
      <button
        type="button"
        onClick={() => onTravel(null)}
        className="-ml-1 inline-flex min-h-11 items-center gap-2.5 px-1 text-sm text-ash transition-colors hover:text-gold-light"
      >
        <ArrowLeft aria-hidden className="size-4" />
        Whole system
      </button>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className={cn(
          "mt-3 leading-[1.05] font-medium tracking-[-0.03em] outline-none",
          body.name.length > 26 ? "text-3xl" : "text-4xl lg:text-5xl",
        )}
      >
        {body.name}
      </h1>
      {body.subtitle && <p className="mt-3 text-gold">{body.subtitle}</p>}
      <p className="mt-4 leading-relaxed text-bone/80">{body.summary}</p>
      {body.topics.length > 0 && (
        <p className="mt-4 font-mono text-sm text-ash">{body.topics.join(" / ")}</p>
      )}
      {body.href && (
        <a
          href={body.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 py-2 font-medium text-gold hover:text-gold-light"
        >
          Visit {body.name}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
      {moons.length > 0 && <TravelList title="Projects" items={moons} onTravel={onTravel} />}
      {linked.length > 0 && (
        <TravelList
          title={body.kind === "moon" ? "Built with" : "Connected skills"}
          items={linked}
          onTravel={onTravel}
        />
      )}
    </>
  );
}

function TravelList({
  title,
  items,
  onTravel,
}: {
  title: string;
  items: Body[];
  onTravel: PanelProps["onTravel"];
}) {
  return (
    <div className="mt-7">
      <h2 className="text-sm text-ash">{title}</h2>
      <ul className="mt-2 border-t border-bone/15">
        {items.map((item) => (
          <li key={item.id} className="border-b border-bone/15">
            <TravelButton body={item} onTravel={onTravel} />
          </li>
        ))}
      </ul>
    </div>
  );
}
