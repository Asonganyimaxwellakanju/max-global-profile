import type { ComponentType } from "react";
import type { ExperienceId } from "@/types";
import { AiTwinVisual } from "./ai-twin";
import { IdentityVisual } from "./identity";
import { JourneyVisual } from "./journey";
import { QuizVisual } from "./quiz";
import { TerminalVisual } from "./terminal";
import { UniverseVisual } from "./universe";
import { WorkspaceVisual } from "./workspace";

const visuals: Record<ExperienceId, ComponentType<{ className?: string }>> = {
  identity: IdentityVisual,
  terminal: TerminalVisual,
  "ai-twin": AiTwinVisual,
  universe: UniverseVisual,
  quiz: QuizVisual,
  journey: JourneyVisual,
  workspace: WorkspaceVisual,
};

export function ExperienceVisual({
  id,
  className,
}: {
  id: ExperienceId;
  className?: string;
}) {
  const Visual = visuals[id];
  return <Visual className={className} />;
}
