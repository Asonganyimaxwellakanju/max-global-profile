import type { ReactNode } from "react";
import Image from "next/image";
import portrait from "@/assets/maxwell-akanju.jpg";
import type { ChapterArt as ArtId, JourneyChapter } from "@/data/journey";

const GOLD = "var(--color-gold)";
const LIGHT = "var(--color-gold-light)";
const BONE = "var(--color-bone)";
const INK = "var(--color-ink)";

/** A chapter's picture: its photo if there is one, otherwise a drawing. */
export function ChapterPicture({ chapter }: { chapter: JourneyChapter }) {
  const sizes = "(min-width: 64rem) 42vw, 90vw";
  if (chapter.photo) {
    return (
      <Image
        src={chapter.photo.src}
        alt={chapter.photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    );
  }
  if (chapter.art === "portrait") {
    return (
      <Image
        src={portrait}
        alt="Maxwell Akanju, standing in front of a stone wall"
        fill
        placeholder="blur"
        sizes={sizes}
        className="object-cover object-[50%_20%] brightness-90 saturate-[0.85]"
      />
    );
  }
  return (
    <svg
      viewBox="0 0 600 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
      className="absolute inset-0 size-full"
    >
      {drawings[chapter.art]}
    </svg>
  );
}

const drawings: Record<Exclude<ArtId, "portrait">, ReactNode> = {
  // A pixel ship climbing out of a field of blocks
  gaming: (
    <>
      <rect width="600" height="700" fill="#17150f" />
      <g fill={GOLD}>
        {[
          "0000100000",
          "0001110000",
          "0001010000",
          "0011111000",
          "0110101100",
          "1111111110",
          "1011111010",
          "1001010010",
        ].flatMap((row, y) =>
          [...row].map((cell, x) =>
            cell === "1" ? (
              <rect key={`${x}-${y}`} x={138 + x * 36} y={190 + y * 36} width="33" height="33" />
            ) : null,
          ),
        )}
      </g>
      <g fill={LIGHT}>
        <rect x="246" y="496" width="33" height="33" />
        <rect x="318" y="496" width="33" height="33" />
        <rect x="282" y="120" width="33" height="33" opacity="0.9" />
        <rect x="282" y="56" width="33" height="33" opacity="0.5" />
      </g>
      <g fill={BONE} opacity="0.28">
        {[
          [66, 90], [498, 120], [102, 300], [534, 330], [66, 480], [462, 520], [174, 600], [390, 640], [534, 600], [30, 640],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="15" height="15" />
        ))}
      </g>
    </>
  ),
  // A laptop taken apart, layer by layer
  repair: (
    <>
      <rect width="600" height="700" fill={GOLD} />
      <g stroke={INK} strokeWidth="6" strokeLinejoin="round">
        <path d="M300 70L510 170L300 270L90 170Z" fill="#e2c358" />
        <path d="M300 104L438 170L300 236L162 170Z" />
        <path d="M300 220L510 320L300 420L90 320Z" fill={GOLD} />
        <path d="M200 320L280 282M224 332L304 294M248 344L328 306M272 356L352 318M296 368L376 330" />
        <path d="M300 370L510 470L300 570L90 470Z" fill="#c39d2a" />
        <path d="M220 470L272 445L324 470L272 495Z" fill={INK} />
        <path d="M356 446L420 476M340 454L404 484M292 520L332 501L372 520L332 539Z" />
        <path d="M150 470L196 448M170 480L206 463" />
        <path d="M300 520L510 620L300 720L90 620Z" fill={GOLD} />
        <path d="M300 556L434 620L300 684L166 620Z" />
      </g>
      <g stroke={INK} strokeWidth="3" strokeDasharray="4 10">
        <path d="M90 170V620M510 170V620" />
      </g>
    </>
  ),
  // Memory and machines, stacked higher with every round
  reinvest: (
    <>
      <rect width="600" height="700" fill={BONE} />
      <g stroke={INK} strokeWidth="6" strokeLinejoin="round" transform="translate(42 49) scale(0.86)">
        {[0, 1, 2, 3, 4].map((step) => {
          const x = 60 + step * 98;
          const count = step + 1;
          return Array.from({ length: count }, (_, level) => {
            const y = 566 - level * 98;
            const newest = level === count - 1;
            return (
              <g key={`${step}-${level}`}>
                <rect x={x} y={y} width="88" height="64" fill={newest ? GOLD : BONE} />
                <path
                  d={`M${x + 16} ${y + 16}v22M${x + 35} ${y + 16}v22M${x + 54} ${y + 16}v22M${x + 73} ${y + 16}v22`}
                  strokeWidth="9"
                />
                <path d={`M${x + 8} ${y + 64}v14M${x + 26} ${y + 64}v14M${x + 62} ${y + 64}v14M${x + 80} ${y + 64}v14`} strokeWidth="5" />
              </g>
            );
          });
        })}
      </g>
    </>
  ),
  // Windows over windows: sound, code and a storefront
  build: (
    <>
      <rect width="600" height="700" fill="#17150f" />
      <g stroke={GOLD} strokeWidth="3" transform="translate(42 49) scale(0.86)">
        <rect x="60" y="80" width="360" height="230" fill="#0f0d08" />
        <path d="M60 116H420" />
        <path
          d="M92 215V211M112 232V194M132 250V176M152 226V200M172 262V164M192 280V146M212 240V186M232 222V204M252 256V170M272 272V154M292 236V190M312 220V206M332 246V180M352 230V196M372 217V209M392 215V211"
          strokeWidth="8"
          stroke={LIGHT}
        />
        <rect x="190" y="250" width="350" height="240" fill="#0f0d08" />
        <path d="M190 286H540" />
        <g strokeWidth="9" strokeLinecap="round">
          <path d="M222 322H300M250 352H400M278 382H352M278 412H440M250 442H330" />
          <path d="M320 322H372M420 352H468M372 382H420" stroke={BONE} strokeOpacity="0.7" />
        </g>
        <rect x="90" y="430" width="300" height="200" fill={GOLD} />
        <path d="M90 466H390" stroke={INK} />
        <g fill={INK} stroke="none">
          <rect x="112" y="488" width="74" height="74" />
          <rect x="203" y="488" width="74" height="74" />
          <rect x="294" y="488" width="74" height="74" />
          <rect x="112" y="576" width="52" height="8" />
          <rect x="203" y="576" width="62" height="8" />
          <rect x="294" y="576" width="44" height="8" />
          <rect x="112" y="594" width="30" height="8" opacity="0.5" />
          <rect x="203" y="594" width="36" height="8" opacity="0.5" />
          <rect x="294" y="594" width="28" height="8" opacity="0.5" />
        </g>
      </g>
    </>
  ),
};
