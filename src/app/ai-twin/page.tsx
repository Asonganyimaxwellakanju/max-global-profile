import { ExperiencePreview } from "@/components/sections/experience-preview";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("ai-twin");

export default function AiTwinPage() {
  return <ExperiencePreview id="ai-twin" />;
}
