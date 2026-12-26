import { cn } from "@/lib/cn";

const SIZE = 200;
const RADIUS = 86;
const GAP = 1.6;

/** One segment per question: gold when right, grey when missed. */
export function ScoreRing({
  results,
  total,
  label,
  className,
}: {
  /** One entry per answered question */
  results: boolean[];
  total: number;
  label: string;
  className?: string;
}) {
  const slice = 100 / total;
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} fill="none" aria-hidden className={className}>
      <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
        {Array.from({ length: total }, (_, index) => {
          const result = results[index];
          return (
            <circle
              key={index}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              pathLength={100}
              strokeWidth={result === undefined ? 4 : 14}
              strokeDasharray={`${slice - GAP} ${100 - slice + GAP}`}
              strokeDashoffset={-(index * slice + GAP / 2)}
              className={cn(
                "transition-[stroke,stroke-width] duration-500 ease-out-expo",
                result === undefined && "stroke-bone/25",
                result === true && "stroke-gold",
                result === false && "stroke-[#5c5c5c]",
              )}
            />
          );
        })}
      </g>
      <text
        x="50%"
        y="50%"
        dy="0.35em"
        textAnchor="middle"
        fontSize="44"
        fontWeight="500"
        className="fill-bone font-display"
      >
        {label}
      </text>
    </svg>
  );
}
