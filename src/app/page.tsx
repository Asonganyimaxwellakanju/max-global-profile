import type { Metadata } from "next";
import { SeamDivider } from "@/components/effects/seam-divider";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experiences } from "@/components/sections/experiences";
import { Expertise } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <SeamDivider />
      <Experiences />
      <Contact />
    </>
  );
}
