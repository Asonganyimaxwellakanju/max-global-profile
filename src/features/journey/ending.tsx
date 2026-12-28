import { Reveal } from "@/components/effects/reveal";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";

export function Ending() {
  return (
    <section aria-label="Where the journey leads" className="border-t border-line bg-coal">
      <div className="shell py-28 lg:py-44">
        <Reveal>
          <p className="max-w-5xl font-display text-[clamp(1.9rem,5vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance uppercase">
            What started with gaming became a passion for technology.
          </p>
        </Reveal>
        <Reveal className="mt-14 lg:mt-24 lg:ml-auto lg:max-w-5xl">
          <p className="font-display text-[clamp(1.9rem,5vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance text-gold uppercase">
            What started with repairing computers became a journey into engineering.
          </p>
        </Reveal>
        <Reveal className="mt-24 flex flex-col gap-10 border-t border-bone/15 pt-12 lg:mt-36 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <BrandMark className="size-12 text-gold" />
            <p className="mt-5 font-display text-3xl font-bold tracking-[-0.04em] uppercase md:text-5xl">
              {siteConfig.name}
            </p>
            <p className="mt-2 font-display text-lg text-gold-light uppercase">{siteConfig.tagline}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#contact">Get in touch</ButtonLink>
            <ButtonLink href="/#projects" variant="outline">
              View the projects
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
