"use client";

import type { CSSProperties } from "react";
import * as m from "framer-motion/m";
import { GoldDust } from "@/components/effects/gold-dust";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const draw = (start: number, duration: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { delay: start, duration, ease: [0.4, 0, 0.2, 1] as const },
    opacity: { delay: start, duration: 0.2 },
  },
});

/** A game controller whose cable runs down the page and becomes the timeline. */
export function Opening() {
  return (
    <section id="opening" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <GoldDust className="absolute inset-0 -z-10 size-full" />
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden
        data-draw
        className="absolute inset-0 -z-10 size-full"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g stroke="var(--color-gold)">
          <m.path
            {...draw(0.2, 1.8)}
            strokeWidth="4"
            d="M610 160C640 145 670 150 690 165H750C770 150 800 145 830 160C880 175 905 260 918 332C926 380 880 400 850 365L812 316H628L590 365C560 400 514 380 522 332C535 260 560 175 610 160Z"
          />
          <m.path
            {...draw(1, 0.9)}
            strokeWidth="3"
            d="M610 200H626V216H642V232H626V248H610V232H594V216H610Z"
          />
          {[
            [822, 202],
            [844, 224],
            [822, 246],
            [800, 224],
          ].map(([x, y], index) => (
            <m.path
              key={`${x}-${y}`}
              {...draw(1.2 + index * 0.1, 0.5)}
              strokeWidth="3"
              d={`M${x - 9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0`}
            />
          ))}
          <m.path {...draw(1.3, 0.6)} strokeWidth="3" d="M646 278a24 24 0 1 0 48 0a24 24 0 1 0 -48 0" />
          <m.path {...draw(1.4, 0.6)} strokeWidth="3" d="M746 278a24 24 0 1 0 48 0a24 24 0 1 0 -48 0" />
          <m.path
            {...draw(1.7, 2)}
            strokeWidth="3"
            strokeOpacity="0.75"
            d="M720 316V384L744 424L708 500L730 584L702 668L720 740V900"
          />
        </g>
      </svg>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink/90 to-transparent"
      />

      <div className="shell pb-14 lg:pb-16">
        <h1
          tabIndex={-1}
          className="text-[clamp(2.1rem,9.3vw,8.75rem)] leading-[0.88] font-bold tracking-[-0.055em] uppercase outline-none"
        >
          <span className="rise block" style={delay(500)}>
            From gaming
          </span>
          <span className="rise block text-gold" style={delay(700)}>
            to engineering
          </span>
        </h1>
        <p className="rise mt-6 text-lg text-bone/80 md:text-xl" style={delay(1000)}>
          The journey of Engr. Maxwell Akanju.
        </p>
      </div>
    </section>
  );
}
