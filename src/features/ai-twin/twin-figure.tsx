import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { links, nodes } from "./figure-data";
import { topics, type Topic } from "./answers";

const topicIds = Object.keys(topics) as Topic[];

/**
 * Maxwell on the left, the twin on the right. Each point is a topic: when one
 * answers a question it lights up, crosses the mirror and lights its reflection.
 */
export function TwinFigure({
  topic,
  answered,
  className,
}: {
  topic: Topic | null;
  /** Changes with every question, which replays the crossing */
  answered: number;
  className?: string;
}) {
  const active = topic ? topicIds.indexOf(topic) : -1;
  const lit = nodes[active];

  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      <Half active={active} />
      <g transform="matrix(-1 0 0 1 400 0)">
        <Half active={active} twin />
      </g>
      <path d="M200 24V376" stroke="var(--color-gold-light)" strokeOpacity="0.7" />
      {lit && (
        <path
          key={answered}
          d={`M${lit[0]} ${lit[1]}H${400 - lit[0]}`}
          pathLength="1"
          stroke="var(--color-gold-light)"
          strokeWidth="2.5"
          className="twin-crossing"
        />
      )}
    </svg>
  );
}

function Half({ active, twin = false }: { active: number; twin?: boolean }) {
  return (
    <>
      {links.map(([a, b]) => {
        const lit = a === active || b === active;
        return (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke={twin ? "var(--color-bone)" : "var(--color-gold)"}
            strokeWidth="1.4"
            strokeDasharray={twin ? "2 6" : undefined}
            className="transition-[stroke-opacity] duration-700"
            strokeOpacity={lit ? 1 : 0.4}
          />
        );
      })}
      {nodes.map(([x, y], index) => {
        const lit = index === active;
        return (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="6"
            fill={lit ? "var(--color-gold-light)" : twin ? "var(--color-ink)" : "var(--color-gold)"}
            stroke={lit ? "var(--color-gold-light)" : twin ? "var(--color-bone)" : "none"}
            strokeOpacity={lit ? 1 : 0.6}
            style={{ transitionDelay: twin && lit ? "450ms" : "0ms" } as CSSProperties}
            className={cn(
              "origin-center transition-[fill,scale] duration-500 [transform-box:fill-box]",
              lit && "scale-[1.9]",
            )}
          />
        );
      })}
    </>
  );
}
