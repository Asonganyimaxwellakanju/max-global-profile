"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { ExpertiseLayer } from "@/types";

const GAP = 42;
const DEPTH = 11;

export function ExpertiseStack({ layers }: { layers: ExpertiseLayer[] }) {
  const [activeId, setActiveId] = useState(layers[0].id);

  return (
    <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <LayerDiagram layers={layers} activeId={activeId} onSelect={setActiveId} />
      </div>

      <ul className="border-t border-bone/15 lg:col-span-7">
        {layers.map((layer) => {
          const open = layer.id === activeId;
          const panelId = `layer-${layer.id}`;
          return (
            <li key={layer.id} className="border-b border-bone/15">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setActiveId(layer.id)}
                  className={cn(
                    "flex w-full items-center gap-4 py-4 text-left text-2xl font-medium tracking-tight transition-colors duration-300 md:text-3xl",
                    open ? "text-gold" : "text-bone/70 hover:text-bone",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-px bg-gold transition-[width] duration-500 ease-out-expo",
                      open ? "w-8" : "-mr-4 w-0",
                    )}
                  />
                  {layer.name}
                </button>
              </h3>
              <div
                id={panelId}
                className={cn(
                  "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out-expo",
                  open ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-7 md:pl-12">
                    <p className="max-w-xl text-lg leading-relaxed text-bone/80">
                      {layer.summary}
                    </p>
                    <p className="mt-4 font-mono text-sm text-ash">
                      {layer.topics.join(" / ")}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface LayerDiagramProps {
  layers: ExpertiseLayer[];
  activeId: string;
  onSelect: (id: string) => void;
}

/** Pointer shortcut for the list beside it, so it is hidden from assistive tech. */
function LayerDiagram({ layers, activeId, onSelect }: LayerDiagramProps) {
  return (
    <svg
      viewBox="0 0 480 520"
      aria-hidden
      className="mx-auto w-full max-w-72 sm:max-w-sm lg:sticky lg:top-28 lg:max-w-lg"
    >
      {/* Painted bottom layer first so upper plates overlap lower ones */}
      {layers
        .map((layer, index) => ({ layer, y: 16 + index * GAP }))
        .reverse()
        .map(({ layer, y }) => {
          const active = layer.id === activeId;
          return (
            <g
              key={layer.id}
              onClick={() => onSelect(layer.id)}
              className="group/plate cursor-pointer transition-transform duration-700 ease-out-expo"
              style={{ transform: active ? "translateX(56px)" : "none" }}
            >
              <path
                d={`M20 ${y + 90} L200 ${y + 180} V${y + 180 + DEPTH} L20 ${y + 90 + DEPTH}z`}
                className={cn(
                  "transition-colors duration-500",
                  active ? "fill-[#8f7424]" : "fill-[#101010]",
                )}
                stroke="var(--color-gold)"
                strokeOpacity={active ? 1 : 0.35}
              />
              <path
                d={`M380 ${y + 90} L200 ${y + 180} V${y + 180 + DEPTH} L380 ${y + 90 + DEPTH}z`}
                className={cn(
                  "transition-colors duration-500",
                  active ? "fill-[#6d581b]" : "fill-[#0b0b0b]",
                )}
                stroke="var(--color-gold)"
                strokeOpacity={active ? 1 : 0.35}
              />
              <path
                d={`M200 ${y} L380 ${y + 90} L200 ${y + 180} L20 ${y + 90}z`}
                className={cn(
                  "transition-colors duration-500",
                  active ? "fill-gold" : "fill-[#191919] group-hover/plate:fill-[#2a2517]",
                )}
                stroke="var(--color-gold)"
                strokeOpacity={active ? 1 : 0.35}
              />
              {/* Etched traces along the visible front edges */}
              <path
                d={`M44 ${y + 90} L140 ${y + 138} L164 ${y + 126} M200 ${y + 168} L296 ${y + 120} L272 ${y + 108} M356 ${y + 90} L320 ${y + 108}`}
                fill="none"
                stroke={active ? "var(--color-ink)" : "var(--color-gold)"}
                strokeOpacity={active ? 0.75 : 0.3}
                strokeWidth={1.5}
              />
            </g>
          );
        })}
    </svg>
  );
}
