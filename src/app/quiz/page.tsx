import { ExperiencePreview } from "@/components/sections/experience-preview";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("quiz");

export default function QuizPage() {
  return <ExperiencePreview id="quiz" />;
}
