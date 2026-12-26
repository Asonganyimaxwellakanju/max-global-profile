import { Reveal } from "@/components/effects/reveal";
import { experiences } from "@/data/experiences";
import { ExperienceGallery } from "./experience-gallery";

export function Experiences() {
  return (
    <section id="experiences" className="section-space">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 className="title-xl lg:col-span-7">Seven ways into the same world.</h2>
          <p className="max-w-md text-lg leading-relaxed text-bone/75 lg:col-span-4 lg:col-start-9 lg:self-end">
            You are standing in the first. The terminal, the universe and the
            quiz are open. The other three are being built behind doors you can
            look through.
          </p>
        </Reveal>
      </div>
      <ExperienceGallery experiences={experiences} />
    </section>
  );
}
