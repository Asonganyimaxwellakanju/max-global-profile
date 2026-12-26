import { Reveal } from "@/components/effects/reveal";
import { expertise } from "@/data/expertise";
import { ExpertiseStack } from "./expertise-stack";

export function Expertise() {
  return (
    <section id="expertise" className="section-space bg-coal">
      <div className="shell">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 className="title-xl lg:col-span-7">From the screen down to the circuit.</h2>
          <p className="max-w-md text-lg leading-relaxed text-bone/75 lg:col-span-4 lg:col-start-9 lg:self-end">
            Eight disciplines, arranged the way a computer is: what you touch at
            the top, what makes it run at the bottom. Pick a layer.
          </p>
        </Reveal>
        <ExpertiseStack layers={expertise} />
      </div>
    </section>
  );
}
