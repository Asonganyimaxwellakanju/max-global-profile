import { Workspace } from "@/features/workspace";
import { experienceMetadata } from "@/lib/metadata";

export const metadata = experienceMetadata("workspace");

export default function WorkspacePage() {
  return <Workspace />;
}
