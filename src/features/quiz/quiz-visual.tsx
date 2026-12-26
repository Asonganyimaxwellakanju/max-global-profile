export function QuizVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      <circle cx="200" cy="116" r="66" stroke="var(--color-line)" strokeWidth="10" />
      <circle
        cx="200"
        cy="116"
        r="66"
        pathLength="100"
        stroke="var(--color-gold)"
        strokeWidth="10"
        strokeDasharray="68 100"
        transform="rotate(-90 200 116)"
      />
      <path
        d="M180 102a20 20 0 1 1 30 17c-7 4-10 8-10 15M200 148v.5"
        stroke="var(--color-bone)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {[0, 1, 2].map((row) => {
        const y = 226 + row * 50;
        const chosen = row === 1;
        return (
          <g key={row}>
            <rect
              x="60"
              y={y}
              width="280"
              height="36"
              fill={chosen ? "var(--color-gold)" : "none"}
              stroke={chosen ? "var(--color-gold)" : "var(--color-ash)"}
              strokeOpacity={chosen ? 1 : 0.5}
            />
            <path
              d={`M78 ${y + 18}H${[214, 246, 190][row]}`}
              stroke={chosen ? "var(--color-ink)" : "var(--color-ash)"}
              strokeWidth="4"
            />
            {chosen && (
              <path
                d={`M302 ${y + 18} l7 7 l13 -14`}
                stroke="var(--color-ink)"
                strokeWidth="4"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
