import { quizQuestions, type QuizQuestion, type QuizTopicId } from "@/data/quiz";

export const ROUND_LENGTH = 8;

export type RoundTopic = QuizTopicId | "mixed";

export interface RoundQuestion extends QuizQuestion {
  options: string[];
}

function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Picks a fresh round. Random, so only call it from an event handler. */
export function createRound(topic: RoundTopic): RoundQuestion[] {
  const pool = quizQuestions.filter((item) => topic === "mixed" || item.topic === topic);
  return shuffle(pool)
    .slice(0, ROUND_LENGTH)
    .map((item) => ({ ...item, options: shuffle([item.answer, ...item.wrong]) }));
}

export function verdict(score: number, total: number) {
  const share = score / total;
  if (share === 1) return "Flawless. Nothing left to debug.";
  if (share >= 0.75) return "Solid engineering.";
  if (share >= 0.5) return "Good foundations. A few loose screws.";
  return "Every engineer starts somewhere.";
}
