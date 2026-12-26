import type { ReactNode } from "react";
import { ProjectCoverArt } from "@/components/sections/project-cover-art";
import { cn } from "@/lib/cn";
import type { ProjectCover } from "@/types";
import { deskObjects, type ObjectId, type PartId } from "./objects";

const GOLD = "var(--color-gold)";
const LIGHT = "var(--color-gold-light)";
const BONE = "var(--color-bone)";

interface DeskProps {
  selectedId: ObjectId | null;
  hoveredId: ObjectId | null;
  lampOn: boolean;
  cover: ProjectCover;
  /** The computer part to pick out while the tower is open */
  part: PartId | null;
  onSelect: (id: ObjectId) => void;
  onHover: (id: ObjectId | null) => void;
  onToggleLamp: () => void;
}

/** The drawn desk. Pointer shortcuts only: the panel offers the same choices. */
export function Desk({
  selectedId,
  hoveredId,
  lampOn,
  cover,
  part,
  onSelect,
  onHover,
  onToggleLamp,
}: DeskProps) {
  const view = deskObjects.find(({ id }) => id === selectedId)?.view ?? { x: 600, y: 330, zoom: 1 };
  // Everything that does not glow by itself fades when the lamp is off
  const lit = cn("transition-opacity duration-700", !lampOn && "opacity-30");

  const thing = (id: ObjectId, children: ReactNode) => (
    <g
      onClick={() => onSelect(id)}
      onPointerEnter={(event) => event.pointerType === "mouse" && onHover(id)}
      onPointerLeave={() => onHover(null)}
      className="cursor-pointer"
      stroke={hoveredId === id || selectedId === id ? LIGHT : GOLD}
      strokeWidth={hoveredId === id && selectedId !== id ? 3 : 2}
    >
      {children}
    </g>
  );

  return (
    <svg viewBox="0 0 1200 660" fill="none" aria-hidden className="size-full overflow-visible select-none">
      <defs>
        <linearGradient id="lamp-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5d77a" stopOpacity="0.34" />
          <stop offset="1" stopColor="#f5d77a" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="lamp-pool">
          <stop offset="0" stopColor="#f5d77a" stopOpacity="0.36" />
          <stop offset="1" stopColor="#f5d77a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="room-glow">
          <stop offset="0" stopColor="#d4af37" stopOpacity="0.13" />
          <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g
        className="transition-transform duration-1000 ease-out-expo"
        style={{
          transform: `translate(600px, 330px) scale(${view.zoom}) translate(${-view.x}px, ${-view.y}px)`,
        }}
      >
        {/* Wall, with the same fractures as the homepage */}
        <g className={lit}>
          <ellipse cx="420" cy="300" rx="620" ry="380" fill="url(#room-glow)" />
          <path
            d="M-200 96L20 96L90 70L170 92L262 60L330 84M330 84L420 62L520 92L640 70L760 102L880 66L990 88L1100 60L1400 60M640 70L655 20L640 -60M262 60L240 0L262 -70M990 88L1004 150L1120 196L1400 190M90 70L70 170L110 250L60 330L70 420"
            stroke={GOLD}
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
        </g>

        {/* Desk */}
        <g className={lit} stroke={GOLD} strokeWidth="2">
          <path d="M66 545V760M112 545V760M1088 545V760M1134 545V760" strokeOpacity="0.6" />
          <path d="M96 440H1104L1184 525H16Z" fill="#1a160d" />
          <path d="M16 525H1184V546H16Z" fill="#110f0a" />
        </g>
        <ellipse
          cx="272"
          cy="484"
          rx="190"
          ry="38"
          fill="url(#lamp-pool)"
          className={cn("transition-opacity duration-700", !lampOn && "opacity-0")}
        />

        {/* Monitor */}
        {thing(
          "monitor",
          <>
            <g className={lit}>
              <path d="M538 410H582L590 458H530Z" fill="#14120c" />
              <path d="M478 458H642L654 470H466Z" fill="#14120c" />
              <rect x="350" y="146" width="420" height="264" fill="#14120c" />
            </g>
            <ProjectCoverArt cover={cover} x={361} y={157} width={398} height={230} />
            <rect x="361" y="157" width="398" height="230" fill="none" strokeOpacity="0.5" />
            <circle cx="560" cy="398" r="2.5" fill={LIGHT} stroke="none" />
          </>,
        )}

        {/* PC tower */}
        {thing(
          "tower",
          <>
            <g className={lit}>
              <path d="M912 474H936V482H912zM1048 474H1072V482H1048z" fill="#14120c" />
              <rect x="896" y="190" width="188" height="286" fill="#100e09" />
            </g>
            <TowerParts part={part} open={selectedId === "tower"} />
            <Glass open={selectedId === "tower"} />
          </>,
        )}

        {/* Lamp */}
        <g
          onClick={onToggleLamp}
          className="group/lamp cursor-pointer"
          stroke={GOLD}
          strokeWidth="2.5"
        >
          <rect x="96" y="170" width="190" height="290" fill="transparent" stroke="none" />
          <path
            d="M226 236L112 474Q272 512 432 474L292 226Z"
            fill="url(#lamp-beam)"
            stroke="none"
            className={cn("transition-opacity duration-700", !lampOn && "opacity-0")}
          />
          <g className={cn("transition-opacity duration-700", !lampOn && "opacity-55")}>
            <path d="M118 454H188L196 464H110Z" fill="#14120c" />
            <path d="M153 454L128 318L232 208" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="128" cy="318" r="7" fill="#14120c" />
            <path
              d="M222 196L252 186L300 228L220 242Z"
              fill="#2a2210"
              className="transition-colors group-hover/lamp:fill-[#5a4818]"
            />
          </g>
          <path
            d="M228 239L294 228"
            stroke={LIGHT}
            strokeWidth="6"
            className={cn("transition-opacity duration-300", !lampOn && "opacity-0")}
          />
        </g>

        {/* Notebook */}
        {thing(
          "notebook",
          <g className={lit}>
            <path d="M196 466H272L262 510H170Z" fill="#e8e1cf" />
            <path d="M272 466H350L360 510H262Z" fill={BONE} />
            <g stroke="#8a7a45" strokeWidth="1.6">
              <path d="M202 474H262M199 481H250M196 488H257M193 495H240" />
              <path d="M290 474H342M290 481H330M290 488H346M290 495H336" />
              <path d="M280 473h4v3h-4zM279 480h4v3h-4zM278 487h4v3h-4zM277 494h4v3h-4z" strokeWidth="1" />
            </g>
            <path d="M330 512L392 480" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
            <path d="M330 512L322 516" stroke="#14120c" strokeWidth="3" />
          </g>,
        )}

        {/* Keyboard */}
        {thing(
          "keyboard",
          <g className={lit}>
            <path d="M452 482H668L682 512H438Z" fill="#14120c" />
            <g strokeWidth="5.5" strokeDasharray="11 3.5" stroke="#6f5e2a">
              <path d="M460 488H661" />
              <path d="M457 495H665" />
              <path d="M454 502H668" />
            </g>
            <path d="M510 508.500H612" stroke="#6f5e2a" strokeWidth="4" />
          </g>,
        )}

        {/* Phone on its stand */}
        {thing(
          "phone",
          <>
            <g className={lit}>
              <path d="M812 462H852L862 474H802Z" fill="#14120c" />
              <rect x="802" y="350" width="60" height="116" rx="8" fill="#14120c" />
            </g>
            <rect x="807" y="358" width="50" height="100" rx="3" fill={BONE} stroke="none" />
            <g stroke="none">
              <path d="M807 361a3 3 0 0 1 3-3h44a3 3 0 0 1 3 3v13h-50z" fill={GOLD} />
              <path d="M812 364h18v3h-18z" fill="#0b0b0b" />
              <path d="M812 380h40v24h-40z" fill="#2a2210" />
              <path d="M812 410h7v7h-7zM812 422h7v7h-7zM812 434h7v7h-7z" fill={GOLD} />
              <path d="M823 411h26v2h-26zM823 415h17v2h-17zM823 423h22v2h-22zM823 427h26v2h-26zM823 435h24v2h-24zM823 439h13v2h-13z" fill="#8a8371" />
              <circle cx="847" cy="448" r="6" fill={GOLD} />
              <path d="M844 447.300h6v1.400h-6zM846.3 445h1.400v6h-1.400z" fill="#0b0b0b" />
            </g>
          </>,
        )}

        {/* Tools */}
        {thing(
          "tools",
          <g className={lit}>
            <path d="M902 488H1070L1082 516H890Z" fill="#241d0e" />
            <path d="M914 495H962" strokeWidth="7" stroke={GOLD} strokeLinecap="round" />
            <path d="M966 495H1008" strokeWidth="2.5" stroke={BONE} />
            <path d="M910 508H950" strokeWidth="5" stroke="#8c6f24" strokeLinecap="round" />
            <path d="M953 508H984L994 505M984 508L994 511" strokeWidth="2" stroke={BONE} />
            <path d="M1022 494L1056 508M1022 508L1056 494" strokeWidth="3" stroke={BONE} />
            <circle cx="1062" cy="511" r="4.5" strokeWidth="2.5" />
            <circle cx="1062" cy="491" r="4.5" strokeWidth="2.5" />
          </g>,
        )}
      </g>
    </svg>
  );
}

function Glass({ open }: { open: boolean }) {
  return (
    <g
      className={cn(
        "transition-[opacity,transform] duration-1000 ease-out-expo",
        open && "opacity-0",
      )}
      style={{ transform: open ? "translateX(-60px)" : "none" }}
      stroke="none"
    >
      <rect x="900" y="194" width="180" height="278" fill="#0b0b0b" fillOpacity="0.72" />
      <path d="M900 330L1010 194H1050L900 380Z" fill={BONE} fillOpacity="0.05" />
    </g>
  );
}

function TowerParts({ part, open }: { part: PartId | null; open: boolean }) {
  const style = (id: PartId) => {
    const chosen = open && part === id;
    return {
      className: cn("transition-opacity duration-500", open && part && !chosen && "opacity-35"),
      stroke: chosen ? LIGHT : GOLD,
      fill: chosen ? "#8f7424" : "#241d0e",
      strokeWidth: chosen ? 2.5 : 1.5,
    };
  };
  return (
    <g>
      <g {...style("motherboard")}>
        <rect x="908" y="204" width="126" height="176" />
        <path d="M916 214V300M922 214V290M916 372H1000M1026 306V366" fill="none" strokeOpacity="0.5" />
      </g>
      <g {...style("cooler")}>
        <circle cx="962" cy="254" r="29" />
        <circle cx="962" cy="254" r="8" />
        <path
          d="M962 246V227M969 250L986 241M969 259L985 270M962 262V281M955 258L938 268M955 250L939 240"
          fill="none"
        />
      </g>
      <g {...style("memory")}>
        <rect x="1002" y="218" width="7" height="72" />
        <rect x="1015" y="218" width="7" height="72" />
      </g>
      <g {...style("graphics")}>
        <rect x="904" y="310" width="142" height="30" />
        <circle cx="936" cy="325" r="10" />
        <circle cx="970" cy="325" r="10" />
        <circle cx="1004" cy="325" r="10" />
      </g>
      <g {...style("storage")}>
        <rect x="930" y="352" width="58" height="14" />
        <path d="M940 352V366M958 352V366" fill="none" />
      </g>
      <g {...style("power")}>
        <rect x="908" y="398" width="104" height="66" />
        <path d="M920 412H966M920 422H966M920 432H966M920 442H966" fill="none" strokeOpacity="0.6" />
        <circle cx="990" cy="430" r="12" />
      </g>
      {/* Front fans */}
      <g stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.5">
        <circle cx="1060" cy="236" r="15" />
        <circle cx="1060" cy="286" r="15" />
        <circle cx="1060" cy="336" r="15" />
      </g>
      <circle cx="1060" cy="456" r="4" fill={LIGHT} stroke="none" />
    </g>
  );
}
