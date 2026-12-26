import type { CSSProperties } from "react";

const orbits = [
  { radius: 52, size: 5, angle: 20, duration: 26 },
  { radius: 88, size: 8, angle: 210, duration: 44 },
  { radius: 126, size: 5, angle: 120, duration: 62 },
  { radius: 126, size: 3.5, angle: 300, duration: 62 },
  { radius: 168, size: 11, angle: 318, duration: 90 },
  { radius: 168, size: 4, angle: 80, duration: 90 },
];

export function UniverseVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      {[52, 88, 126, 168].map((radius) => (
        <circle
          key={radius}
          cx="200"
          cy="200"
          r={radius}
          stroke="var(--color-gold)"
          strokeOpacity="0.4"
        />
      ))}
      <circle cx="200" cy="200" r="20" fill="var(--color-gold)" />
      {orbits.map(({ radius, size, angle, duration }) => (
        <g key={`${radius}-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <g className="orbit" style={{ "--duration": `${duration}s` } as CSSProperties}>
            <circle
              cx={200 + radius}
              cy="200"
              r={size}
              fill={size > 7 ? "var(--color-gold-light)" : "var(--color-bone)"}
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
