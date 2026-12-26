"use client";

import * as m from "framer-motion/m";

/** A hairline fracture between sections, echoing the seams in the hero wall. */
export function SeamDivider({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden
      data-draw
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className="block h-10 w-full md:h-20"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <m.path
        d="M0 46 L120 46 L190 40 L262 52 L330 34 L418 38 L470 58 L560 50 L640 26 L700 30 L772 48 L850 44 L930 60 L1010 40 L1090 42 L1150 30 L1440 30"
        fill="none"
        stroke="var(--color-gold)"
        strokeOpacity={0.45}
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
