import { AiTwin } from "@/features/ai-twin";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("ai-twin");

export default function AiTwinPage() {
  return <AiTwin />;
}
