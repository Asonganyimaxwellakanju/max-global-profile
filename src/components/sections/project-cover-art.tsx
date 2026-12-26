import type { ComponentProps } from "react";
import type { ProjectCover } from "@/types";

/** Original artwork that stands in until a project has a real image. */
export function ProjectCoverArt({
  cover,
  ...props
}: ComponentProps<"svg"> & { cover: ProjectCover }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
      {...props}
    >
      {covers[cover]()}
    </svg>
  );
}

const covers: Record<ProjectCover, () => React.ReactNode> = {
  beqora: Beqora,
  evaluation: Evaluation,
  gtv: Gtv,
  stockwise: StockWise,
};

/** A letter B built from nested contours. */
function Beqora() {
  return (
    <>
      <rect width="800" height="600" fill="var(--color-gold)" />
      <g stroke="var(--color-ink)" strokeWidth="9">
        {Array.from({ length: 6 }, (_, index) => {
          const inset = index * 17;
          const top = 70 + inset;
          const middle = 300;
          const bottom = 530 - inset;
          const left = 250 + inset;
          const upper = (middle - top - inset / 6) / 2;
          const lower = (bottom - middle) / 2;
          return (
            <path
              key={index}
              d={`M${left} ${top} H${430} A${upper} ${(middle - top) / 2} 0 0 1 430 ${middle} H${left} V${top} M${left} ${middle} H${450} A${lower * 1.12} ${lower} 0 0 1 450 ${bottom} H${left} V${middle}`}
            />
          );
        })}
      </g>
    </>
  );
}

/** A field of marks with one recommended path picked out. */
function Evaluation() {
  const path = [5, 4, 4, 3, 4, 2, 2, 1, 2, 1, 0];
  const x = (column: number) => 175 + column * 45;
  const y = (row: number) => 120 + row * 60;
  return (
    <>
      <rect width="800" height="600" fill="#17150f" />
      {path.map((picked, column) =>
        Array.from({ length: 7 }, (_, row) => (
          <circle
            key={`${column}-${row}`}
            cx={x(column)}
            cy={y(row)}
            r={row === picked ? 13 : 3 + ((column * 5 + row * 3) % 5)}
            fill={row === picked ? "var(--color-gold)" : "var(--color-bone)"}
            fillOpacity={row === picked ? 1 : 0.28}
          />
        )),
      )}
      <polyline
        points={path.map((row, column) => `${x(column)},${y(row)}`).join(" ")}
        stroke="var(--color-gold)"
        strokeWidth="3"
      />
      <circle cx={x(10)} cy={y(0)} r="27" stroke="var(--color-gold-light)" strokeWidth="3" />
    </>
  );
}

/** The letters G, T and V cut from one heavy line. */
function Gtv() {
  return (
    <>
      <rect width="800" height="600" fill="var(--color-bone)" />
      <g strokeWidth="44" stroke="var(--color-ink)" transform="translate(41 38) scale(0.88)">
        <path d="M312 232A82 82 0 1 0 322 312H246" />
        <path d="M350 212H482M416 212V404" stroke="#b8932a" />
        <path d="M504 196L578 386L652 196" strokeLinejoin="bevel" />
      </g>
      <path d="M166 440H634M166 160H634" stroke="var(--color-ink)" strokeWidth="6" />
    </>
  );
}

/** Blocks stacked into rising columns, the top of each picked out. */
function StockWise() {
  const columns = [2, 3, 3, 5, 4, 6, 7];
  return (
    <>
      <rect width="800" height="600" fill="#17150f" />
      {columns.map((count, column) =>
        Array.from({ length: count }, (_, row) => {
          const top = row === count - 1;
          return (
            <rect
              key={`${column}-${row}`}
              x={159 + column * 70}
              y={448 - row * 56}
              width="62"
              height="48"
              fill={top ? "var(--color-gold)" : "none"}
              stroke="var(--color-gold)"
              strokeWidth="2"
              strokeOpacity={top ? 1 : 0.45}
            />
          );
        }),
      )}
      <path d="M120 512H680" stroke="var(--color-bone)" strokeWidth="3" />
    </>
  );
}
