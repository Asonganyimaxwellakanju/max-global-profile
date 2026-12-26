/** A workbench drawn as an elevation: screen, tower, lamp and desk. */
export function WorkspaceVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden className={className}>
      <g stroke="var(--color-gold)" strokeWidth="2.5">
        <path d="M24 292H376M48 292V376M352 292V376" />
        <path d="M104 118H262V222H104zM183 222V280M146 291L160 280H206L220 291" />
        <path d="M290 154H344V292H290z" />
        <circle cx="317" cy="196" r="17" />
        <circle cx="317" cy="246" r="17" />
        <path d="M66 291V170L110 78" />
      </g>
      <path d="M92 66L132 86L118 108L82 88z" fill="var(--color-gold-light)" />
      <path d="M100 100L60 291H190z" fill="var(--color-gold)" fillOpacity="0.07" />
      <g stroke="var(--color-bone)" strokeWidth="3" strokeOpacity="0.8">
        <path d="M122 142H168M134 158H204M134 174H186M122 190H152" />
        <path d="M304 168H318" />
      </g>
      <g stroke="var(--color-ash)" strokeOpacity="0.55">
        <path d="M104 44H262M104 38V50M262 38V50" />
        <path d="M368 154V292M362 154H374M362 292H374" />
        <path d="M48 340H352" strokeDasharray="3 7" />
      </g>
    </svg>
  );
}
