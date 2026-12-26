const route =
  "M56 360 L120 330 L210 338 L286 306 L268 252 L176 236 L112 198 L150 146 L240 138 L300 104 L330 44";

const stops: Array<[number, number]> = [
  [56, 360],
  [286, 306],
  [112, 198],
  [240, 138],
];

export function JourneyVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      {/* Contour lines the route climbs through */}
      <g stroke="var(--color-ash)" strokeOpacity="0.28">
        <path d="M0 380 C90 300 210 390 400 310" />
        <path d="M0 330 C100 250 220 340 400 250" />
        <path d="M0 270 C110 190 230 290 400 190" />
        <path d="M0 210 C110 130 240 230 400 130" />
        <path d="M0 150 C120 80 250 160 400 70" />
        <path d="M0 90 C120 30 250 90 400 10" />
      </g>
      <path d={route} stroke="var(--color-gold)" strokeWidth="3" strokeLinejoin="bevel" />
      <path
        d={route}
        pathLength={1}
        className="pulse-travel"
        stroke="var(--color-bone)"
        strokeWidth="5"
      />
      {stops.map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="8"
          fill="var(--color-ink)"
          stroke="var(--color-gold)"
          strokeWidth="3"
        />
      ))}
      <path d="M330 44V6l30 12-30 12" fill="var(--color-gold-light)" stroke="var(--color-gold-light)" strokeWidth="3" />
    </svg>
  );
}
