const nodes: Array<[number, number]> = [
  [186, 62],
  [120, 84],
  [70, 142],
  [138, 150],
  [96, 214],
  [168, 218],
  [58, 268],
  [128, 292],
  [184, 338],
];

const links: Array<[number, number]> = [
  [0, 1], [1, 2], [0, 3], [1, 3], [2, 4], [3, 4], [3, 5],
  [4, 5], [4, 6], [5, 7], [4, 7], [6, 7], [7, 8], [5, 8],
];

/** One web of nodes and its reflection: the person in solid, the twin in outline. */
export function AiTwinVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      <g stroke="var(--color-gold)" strokeWidth="1.6">
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
          />
        ))}
      </g>
      {nodes.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="var(--color-gold)" />
      ))}

      <g transform="matrix(-1 0 0 1 400 0)" stroke="var(--color-bone)" strokeOpacity="0.6">
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            strokeDasharray="2 6"
          />
        ))}
        {nodes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="var(--color-ink)" />
        ))}
      </g>
      <path d="M200 24V376" stroke="var(--color-gold-light)" strokeWidth="1" />
    </svg>
  );
}
