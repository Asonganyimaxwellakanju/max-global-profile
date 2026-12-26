import { ExperiencePreview } from "@/components/sections/experience-preview";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("workspace");

export default function WorkspacePage() {
  return <ExperiencePreview id="workspace" />;
}
