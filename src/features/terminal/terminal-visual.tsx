export function TerminalVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      <path
        d="M48 86 L136 158 L48 230"
        stroke="var(--color-gold)"
        strokeWidth="14"
        strokeLinejoin="bevel"
      />
      <rect
        className="blink"
        x="168"
        y="212"
        width="92"
        height="18"
        fill="var(--color-gold-light)"
      />
      <g
        fontFamily="var(--font-jetbrains-mono), monospace"
        fontSize="15"
        fill="var(--color-ash)"
      >
        <text x="48" y="290" fill="var(--color-bone)">
          $ whoami
        </text>
        <text x="48" y="316">
          Engr. Maxwell Akanju
        </text>
        <text x="48" y="342" fill="var(--color-bone)">
          $ explore --world
        </text>
      </g>
    </svg>
  );
}
