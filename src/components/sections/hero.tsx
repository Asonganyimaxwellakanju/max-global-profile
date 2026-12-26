import type { CSSProperties } from "react";
import Image from "next/image";
import portrait from "@/assets/maxwell-akanju.jpg";
import { GoldDust } from "@/components/effects/gold-dust";
import { WallSeams } from "@/components/effects/wall-seams";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden"
    >
      {/* Photo and traced seams share one 3:4 box so the lines stay on the cracks */}
      <div className="absolute top-0 left-1/2 -z-20 aspect-3/4 w-[max(112%,24rem)] -translate-x-1/2 sm:w-[min(86%,75svh)] lg:right-0 lg:left-auto lg:w-[max(54vw,78svh)] lg:translate-x-0">
        <div className="hero-photo-mask absolute inset-0">
          <Image
            src={portrait}
            alt="Maxwell Akanju in a tan jacket, white shirt and dark tie, standing in front of a stone wall"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 64rem) 60vw, 112vw"
            className="object-cover brightness-[0.8] contrast-[1.06] saturate-[0.85]"
          />
          {/* Light falls on the person, the wall recedes */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_52%_at_49%_42%,transparent_35%,rgb(11_11_11/0.72)_100%)]" />
        </div>
        <WallSeams className="absolute inset-0 size-full overflow-visible" />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-linear-to-t from-ink from-35% to-transparent lg:hidden"
      />
      <GoldDust className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-20" />

      <div className="shell pt-[max(15.5rem,31svh)] sm:pt-[44svh] pb-10 lg:pt-28 lg:pb-14">
        <h1
          className="rise font-bold tracking-[-0.055em] uppercase [font-size:clamp(3.4rem,17vw,8rem)] leading-[0.84] lg:[font-size:min(10.4vw,18.5svh)]"
          style={delay(100)}
        >
          <span className="block">Max</span>
          <span className="block">Global</span>
          <span className="block text-gold">Tech</span>
        </h1>

        <div className="mt-6 max-w-xl lg:mt-9">
          <p
            className="rise font-display text-lg font-medium tracking-tight uppercase md:text-xl"
            style={delay(240)}
          >
            {siteConfig.owner}
          </p>
          <p className="rise mt-1 text-sm text-bone/85 sm:text-base lg:text-sm xl:text-base" style={delay(280)}>
            {siteConfig.headline}
          </p>
          <p
            className="rise mt-4 font-display text-lg text-gold-light md:text-xl"
            style={delay(320)}
          >
            {siteConfig.tagline}
          </p>
          <p
            className="rise mt-4 leading-relaxed text-bone/75 lg:max-w-[38vw] xl:max-w-none"
            style={delay(400)}
          >
            {siteConfig.about}
          </p>
          <div className="rise mt-7 flex flex-col gap-3 sm:flex-row" style={delay(500)}>
            <ButtonLink href="#experiences" className="uppercase">
              Explore my world
            </ButtonLink>
            <ButtonLink href="#projects" variant="outline" className="uppercase">
              View my projects
            </ButtonLink>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="rise absolute right-[clamp(1.25rem,4vw,4rem)] bottom-14 hidden items-end gap-4 text-sm text-bone/75 transition-colors hover:text-bone lg:flex"
        style={delay(900)}
      >
        Scroll
        <span aria-hidden className="block h-16 w-px bg-bone/20">
          <span className="scroll-cue block size-full bg-gold" />
        </span>
      </a>
    </section>
  );
}
