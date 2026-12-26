import { Quiz } from "@/features/quiz";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("quiz");

export default function QuizPage() {
  return <Quiz />;
}
