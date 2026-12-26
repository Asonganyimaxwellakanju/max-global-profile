"use client";

import * as m from "framer-motion/m";

/**
 * Traced from the cracks in the stone wall behind Maxwell, in the photo's own
 * 960 x 1280 coordinates. Must be laid exactly over the photo.
 */
const seams = [
  "M250 0 L258 28 L242 88 L240 180",
  "M240 180 L206 216 L150 254 L112 318 L66 360",
  "M240 180 L330 178 L430 172 L498 171 L530 186",
  "M530 186 L600 150 L668 112 L700 42 L742 10 L960 4",
  "M530 186 L546 240 L570 312 L572 372 L580 402",
  "M580 402 L650 402 L712 390 L780 413 L870 425 L960 430",
  "M580 402 L556 448 L562 496",
  "M66 360 L58 420 L92 482 L126 522 L131 600 L130 664",
  "M130 664 L92 712 L60 770 L25 797",
  "M130 664 L182 662 L230 650",
  "M25 797 L10 850 L25 922 L42 982 L86 1022 L105 1066",
  "M700 620 L750 655 L800 710 L850 760",
  "M732 938 L780 955 L830 973 L880 948 L960 940",
];

/** The same fractures leaving the photo as circuit traces. */
const traces = [
  "M66 360 L0 336 L-90 336 L-290 136 L-1200 136",
  "M25 797 L0 790 L-60 790",
  "M105 1066 L60 1110 L0 1130 L-120 1130",
];

const terminals = [
  [-90, 336],
  [-60, 790],
  [-120, 1130],
];

const draw = (delay: number, duration: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { delay, duration, ease: [0.4, 0, 0.2, 1] as const },
    opacity: { delay, duration: 0.2 },
  },
});

export function WallSeams({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      data-draw
      viewBox="0 0 960 1280"
      fill="none"
      className={className}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g stroke="var(--color-gold)" strokeWidth={2.2} strokeOpacity={0.8}>
        {seams.map((d, index) => (
          <m.path key={d} d={d} {...draw(0.5 + index * 0.12, 1.1)} />
        ))}
      </g>
      <g className="hidden lg:block">
        <g stroke="var(--color-gold)" strokeWidth={1.4} strokeOpacity={0.3}>
          {traces.map((d, index) => (
            <m.path key={d} d={d} {...draw(1.4 + index * 0.25, 1.8)} />
          ))}
        </g>
        {terminals.map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={4}
            fill="var(--color-ink)"
            stroke="var(--color-gold)"
            strokeWidth={1.6}
          />
        ))}
        <g stroke="var(--color-gold-light)" strokeWidth={2.4}>
          {traces.map((d, index) => (
            <path
              key={d}
              d={d}
              pathLength={1}
              className="pulse-travel"
              style={
                {
                  "--duration": `${8 + index * 2}s`,
                  "--delay": `${3.5 + index * 2.4}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
