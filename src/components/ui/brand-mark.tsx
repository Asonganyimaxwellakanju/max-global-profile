/** The Max Global Tech mark: an M formed by three fractured facets. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M3 27V5l5.6 7.4V27z" />
      <path d="M5.2 4h5.4L16 11.1 21.4 4h5.4L16 18.3z" />
      <path d="M29 27V5l-5.6 7.4V27z" />
    </svg>
  );
}
