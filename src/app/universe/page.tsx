import { Universe } from "@/features/universe";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("universe");

export default function UniversePage() {
  return <Universe />;
}
