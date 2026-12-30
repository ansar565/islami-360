import type { CategoryId, Difficulty, Question } from "../data/questions";

export interface RoundResult {
  id: number;
  cat: CategoryId;
  diff: Difficulty;
  q: string;
  options: string[];
  answer: number;
  chosen: number; // -1 = timed out, -2 = skipped
  correct: boolean;
  points: number;
  secondsUsed: number;
  why?: string;
}

export interface GameSummary {
  title: string;
  daily: boolean;
  score: number;
  correct: number;
  answered: number;
  totalQuestions: number;
  bestStreak: number;
  livesLeft: number;
  xp: number;
  lifelineBonus: number;
  perfect: boolean;
  results: RoundResult[];
  fastest: number | null;
}

export type PreparedQuestion = Pick<Question, "id" | "cat" | "diff" | "q" | "why"> & {
  options: string[];
  a: number;
};
