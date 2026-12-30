import { BADGES, RANKS } from "../data/meta";

export interface PlayerStats {
  xp: number;
  games: number;
  bestScore: number;
  bestDailyScore: number;
  answered: number;
  correct: number;
  bestStreak: number;
  badges: string[];
  categoriesPlayed: string[];
  dailyStreak: number;
  lastDaily: string | null; // YYYY-MM-DD
  soundOn: boolean;
}

const KEY = "islami365:v1";

export const DEFAULT_STATS: PlayerStats = {
  xp: 0,
  games: 0,
  bestScore: 0,
  bestDailyScore: 0,
  answered: 0,
  correct: 0,
  bestStreak: 0,
  badges: [],
  categoriesPlayed: [],
  dailyStreak: 0,
  lastDaily: null,
  soundOn: true,
};

export function loadStats(): PlayerStats {
  if (typeof localStorage === "undefined") return { ...DEFAULT_STATS };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATS };
    return { ...DEFAULT_STATS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATS };
  }
}

export function saveStats(s: PlayerStats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function yesterdayKey(d = new Date()) {
  const y = new Date(d.getTime() - 86400000);
  return todayKey(y);
}

export function maxRank() {
  return RANKS[RANKS.length - 1].xp;
}

export function allBadges() {
  return BADGES;
}
