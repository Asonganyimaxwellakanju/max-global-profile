const RINGS = 9;
const POINTS = 11;

/** Uneven concentric facets, like growth rings cut into stone. */
const rings = Array.from({ length: RINGS }, (_, ring) => {
  const radius = 24 + ring * 18;
  const points = Array.from({ length: POINTS }, (_, point) => {
    const angle = (point / POINTS) * Math.PI * 2 + ring * 0.05;
    const uneven = 1 + 0.09 * Math.sin(point * 2.4 + ring * 0.35);
    const x = 200 + Math.cos(angle) * radius * uneven;
    const y = 200 + Math.sin(angle) * radius * uneven * 1.06;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return points.join(" ");
});

export function IdentityVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      {rings.map((points, index) => (
        <polygon
          key={points}
          points={points}
          stroke="var(--color-gold)"
          strokeWidth={index === 3 ? 2.5 : 1}
          strokeOpacity={index === 3 ? 1 : 0.65 - index * 0.055}
          strokeDasharray={index % 3 === 1 ? "60 9" : undefined}
        />
      ))}
      <circle cx="200" cy="200" r="6" fill="var(--color-gold-light)" />
    </svg>
  );
}
