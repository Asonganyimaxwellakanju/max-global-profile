import Image from "next/image";
import portrait from "@/assets/maxwell-akanju.jpg";
import { Reveal } from "@/components/effects/reveal";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" className="section-space">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <h2 className="title-xl">
            I work on both sides of the machine.
          </h2>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-bone/75 lg:mt-14 lg:ml-[14.3%]">
            <p className="text-xl text-bone md:text-2xl md:leading-snug">
              {siteConfig.about}
            </p>
            <p>
              Some days that means writing software in Python or Flutter, or
              working out how machine learning can make a system more useful.
              Other days it means opening a computer to find out why it stopped,
              or building one from parts.
            </p>
            <p>
              I like the point where those worlds meet. Knowing how the hardware
              behaves makes the software better, and knowing what the software
              needs makes the hardware easier to get right.
            </p>
          </div>
        </Reveal>

        {/* Swap src/assets/maxwell-akanju.jpg to change the portrait everywhere */}
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.12}>
          <figure>
            <div className="relative aspect-4/5 overflow-hidden bg-coal">
              <Image
                src={portrait}
                alt="Portrait of Maxwell Akanju, smiling"
                placeholder="blur"
                sizes="(min-width: 64rem) 58vw, 170vw"
                className="absolute top-[-34%] left-[-37%] w-[172%] max-w-none"
              />
            </div>
            <figcaption className="mt-4 flex justify-between gap-4 text-sm text-ash">
              <span className="text-bone">{siteConfig.owner}</span>
              <span>{siteConfig.name}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
