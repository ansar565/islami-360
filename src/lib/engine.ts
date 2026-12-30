import type { CategoryId, Difficulty, Question } from "../data/questions";

/** Mulberry32 — deterministic PRNG so the "Daily 365" round is the same for everyone on a given day. */
export function seededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function dayOfYear(d = new Date()) {
  const start = Date.UTC(d.getFullYear(), 0, 1);
  const today = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.floor((today - start) / 86400000) + 1;
}

export function daysIntoYear(d = new Date()) {
  return dayOfYear(d);
}

/** today's seed — stable per calendar day */
export function dailySeed(d = new Date()) {
  return d.getFullYear() * 1000 + dayOfYear(d);
}

export function hijriToday() {
  try {
    const fmt = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    return fmt.format(new Date());
  } catch {
    return "";
  }
}

export interface GameConfig {
  categories: CategoryId[];
  difficulty: Difficulty | "mixed";
  length: number;
  lives: number;
  daily: boolean;
  title: string;
}

export function pickQuestions(bank: Question[], config: GameConfig, seed?: number): Question[] {
  const rng = seed === undefined ? Math.random : seededRandom(seed);
  let pool = bank.filter((q) => config.categories.includes(q.cat));
  if (config.difficulty !== "mixed") {
    const exact = pool.filter((q) => q.diff === config.difficulty);
    // Prefer the chosen difficulty, top up with others if the pool is small.
    if (exact.length >= config.length) pool = exact;
    else pool = shuffle([...exact, ...pool.filter((q) => q.diff !== config.difficulty)], rng);
  }
  return shuffle(pool, rng).slice(0, Math.min(config.length, pool.length));
}
