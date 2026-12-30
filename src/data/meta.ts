import type { CategoryId, Difficulty } from "./questions";

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  short: string;
  icon: string;
  blurb: string;
  from: string;
  to: string;
  ring: string;
  text: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "quran",
    name: "Quran & Revelation",
    short: "Quran",
    icon: "📖",
    blurb: "Surahs, verses and the story of revelation",
    from: "from-emerald-400",
    to: "to-teal-500",
    ring: "shadow-emerald-500/30",
    text: "text-emerald-300",
  },
  {
    id: "seerah",
    name: "Prophets & Seerah",
    short: "Seerah",
    icon: "🕋",
    blurb: "The life of the Prophet ﷺ and earlier prophets",
    from: "from-amber-300",
    to: "to-orange-500",
    ring: "shadow-amber-500/30",
    text: "text-amber-300",
  },
  {
    id: "pillars",
    name: "Five Pillars",
    short: "Pillars",
    icon: "🕌",
    blurb: "Shahadah, salah, zakat, sawm and hajj",
    from: "from-sky-400",
    to: "to-indigo-500",
    ring: "shadow-sky-500/30",
    text: "text-sky-300",
  },
  {
    id: "sahaba",
    name: "Sahaba",
    short: "Sahaba",
    icon: "⭐",
    blurb: "The noble companions of the Prophet ﷺ",
    from: "from-rose-400",
    to: "to-pink-600",
    ring: "shadow-rose-500/30",
    text: "text-rose-300",
  },
  {
    id: "history",
    name: "Islamic History",
    short: "History",
    icon: "🏛️",
    blurb: "Battles, caliphs and the golden age",
    from: "from-lime-300",
    to: "to-emerald-600",
    ring: "shadow-lime-500/30",
    text: "text-lime-300",
  },
  {
    id: "duas",
    name: "Duas & Hadith",
    short: "Duas",
    icon: "🤲",
    blurb: "Meanings of dhikr and sayings of the Prophet ﷺ",
    from: "from-violet-400",
    to: "to-purple-600",
    ring: "shadow-violet-500/30",
    text: "text-violet-300",
  },
  {
    id: "ramadan",
    name: "Ramadan & Eid",
    short: "Ramadan",
    icon: "🌙",
    blurb: "Fasting, Laylat al-Qadr and the festivals",
    from: "from-cyan-300",
    to: "to-blue-600",
    ring: "shadow-cyan-500/30",
    text: "text-cyan-300",
  },
  {
    id: "manners",
    name: "Beliefs & Manners",
    short: "Adab",
    icon: "💎",
    blurb: "Aqeedah, character and daily etiquette",
    from: "from-fuchsia-400",
    to: "to-rose-600",
    ring: "shadow-fuchsia-500/30",
    text: "text-fuchsia-300",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.id]: c }),
  {} as Record<CategoryId, CategoryMeta>,
);

export const DIFFICULTY_INFO: Record<Difficulty, { label: string; seconds: number; points: number; color: string }> = {
  easy: { label: "Easy", seconds: 25, points: 100, color: "text-emerald-300" },
  medium: { label: "Medium", seconds: 20, points: 150, color: "text-amber-300" },
  hard: { label: "Hard", seconds: 15, points: 220, color: "text-rose-300" },
};

export interface Rank {
  xp: number;
  title: string;
  icon: string;
}

export const RANKS: Rank[] = [
  { xp: 0, title: "New Seeker", icon: "🌱" },
  { xp: 300, title: "Curious Learner", icon: "🔍" },
  { xp: 800, title: "Student of Knowledge", icon: "📗" },
  { xp: 1600, title: "Devoted Learner", icon: "🕯️" },
  { xp: 2800, title: "Scholar's Apprentice", icon: "✒️" },
  { xp: 4500, title: "Keeper of Knowledge", icon: "📜" },
  { xp: 7000, title: "Scholar of the Deen", icon: "🕌" },
  { xp: 10000, title: "Luminary of Light", icon: "✨" },
];

export function rankFor(xp: number) {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].xp) idx = i;
  const current = RANKS[idx];
  const next = RANKS[idx + 1] ?? null;
  const span = next ? next.xp - current.xp : 1;
  const progress = next ? Math.min(1, (xp - current.xp) / span) : 1;
  return { idx, current, next, progress };
}

export interface Reflection {
  ar: string;
  en: string;
  source: string;
}

/** Rotated by the day of the year — the "365" in Islami 365. */
export const REFLECTIONS: Reflection[] = [
  { ar: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", en: "Indeed, with hardship comes ease.", source: "Quran 94:6" },
  { ar: "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ", en: "Be merciful to those on earth, and the One above the heavens will be merciful to you.", source: "Tirmidhi" },
  { ar: "وَقُل رَّبِّ زِدْنِي عِلْمًا", en: "And say: My Lord, increase me in knowledge.", source: "Quran 20:114" },
  { ar: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ", en: "Actions are judged only by intentions.", source: "Bukhari" },
  { ar: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", en: "The best of you are those who learn the Quran and teach it.", source: "Bukhari" },
  { ar: "الطُّهُورُ شَطْرُ الإِيمَانِ", en: "Purity/cleanliness is half of faith.", source: "Muslim" },
  { ar: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", en: "None of you truly believes until he loves for his brother what he loves for himself.", source: "Bukhari" },
  { ar: "مَنْ سَلَكَ طَرِيقًا يَطْلُبُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ", en: "Whoever travels a path seeking knowledge, Allah makes easy for him a path to Paradise.", source: "Muslim" },
  { ar: "إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ", en: "Allah is Beautiful and loves beauty.", source: "Muslim" },
  { ar: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا", en: "Hold firmly to the rope of Allah, all together.", source: "Quran 3:103" },
  { ar: "أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا", en: "The most beloved deeds to Allah are the most consistent, even if small.", source: "Bukhari" },
  { ar: "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", en: "A good word is charity.", source: "Bukhari" },
];

export interface Badge {
  id: string;
  title: string;
  desc: string;
  icon: string;
}

export const BADGES: Badge[] = [
  { id: "first", title: "First Steps", desc: "Complete your first game", icon: "👣" },
  { id: "perfect", title: "Flawless", desc: "Finish a game with no mistakes", icon: "🏆" },
  { id: "streak5", title: "On Fire", desc: "Answer 5 in a row correctly", icon: "🔥" },
  { id: "score1000", title: "Century Club", desc: "Score 1000+ in one game", icon: "💯" },
  { id: "daily", title: "Daily Devotion", desc: "Complete a Daily 365 challenge", icon: "📅" },
  { id: "explorer", title: "Explorer", desc: "Play 5 different categories", icon: "🧭" },
  { id: "speed", title: "Lightning", desc: "Answer correctly in under 3 seconds", icon: "⚡" },
  { id: "scholar", title: "Deep Scholar", desc: "Earn 2500 XP", icon: "🎓" },
];
