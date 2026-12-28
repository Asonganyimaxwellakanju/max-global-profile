import { Journey } from "@/features/journey";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("journey");

export default function JourneyPage() {
  return <Journey />;
}
