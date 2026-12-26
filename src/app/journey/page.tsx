import { ExperiencePreview } from "@/components/sections/experience-preview";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("journey");

export default function JourneyPage() {
  return <ExperiencePreview id="journey" />;
}
