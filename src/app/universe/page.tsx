import { ExperiencePreview } from "@/components/sections/experience-preview";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("universe");

export default function UniversePage() {
  return <ExperiencePreview id="universe" />;
}
