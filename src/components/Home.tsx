import { useMemo, useState } from "react";
import { CATEGORIES, rankFor, REFLECTIONS, BADGES, DIFFICULTY_INFO } from "../data/meta";
import type { CategoryId, Difficulty } from "../data/questions";
import { QUESTION_BANK } from "../data/questions";
import { dailySeed, dayOfYear, hijriToday, type GameConfig } from "../lib/engine";
import type { PlayerStats } from "../lib/storage";
import { todayKey } from "../lib/storage";
import { sfx } from "../lib/sound";
import { Button, Card, Logo, StatPill } from "./ui";
import { cn } from "../utils/cn";
import banner from "../assets/banner.jpg";

const LENGTHS = [5, 10, 15, 20];

export default function Home({
  stats,
  onStart,
  onToggleSound,
  onReset,
}: {
  stats: PlayerStats;
  onStart: (config: GameConfig) => void;
  onToggleSound: () => void;
  onReset: () => void;
}) {
  const [mode, setMode] = useState<"all" | "one">("all");
  const [cats, setCats] = useState<CategoryId[]>([]);
  const [diff, setDiff] = useState<Difficulty | "mixed">("mixed");
  const [length, setLength] = useState(10);

  const doy = dayOfYear();
  const reflection = REFLECTIONS[doy % REFLECTIONS.length];
  const rank = rankFor(stats.xp);
  const dailyDone = stats.lastDaily === todayKey();
  const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;

  const counts = useMemo(() => {
    const m = {} as Record<CategoryId, number>;
    CATEGORIES.forEach((c) => {
      m[c.id] = QUESTION_BANK.filter((q) => q.cat === c.id).length;
    });
    return m;
  }, []);

  const toggleCat = (id: CategoryId) => {
    sfx.select();
    setMode("one");
    setCats((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };

  const start = () => {
    const chosen: CategoryId[] =
      mode === "all" || cats.length === 0 ? CATEGORIES.map((c) => c.id) : cats;
    onStart({
      categories: chosen,
      difficulty: diff,
      length,
      lives: 3,
      daily: false,
      title:
        mode === "all" || cats.length === 0
          ? "Grand Tour"
          : cats.length === 1
            ? CATEGORIES.find((c) => c.id === cats[0])!.name
            : `${cats.length} Categories`,
    });
  };

  const startDaily = () => {
    onStart({
      categories: CATEGORIES.map((c) => c.id),
      difficulty: "mixed",
      length: 10,
      lives: 3,
      daily: true,
      title: "Daily 365 Challenge",
    });
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      {/* ---------------- header ---------------- */}
      <header className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-3">
          <Logo size={54} />
          <div>
            <h1 className="font-display gold-text text-3xl leading-none font-bold tracking-wide sm:text-4xl">
              Islami 365
            </h1>
            <p className="text-[11px] tracking-[0.28em] text-emerald-200/70 uppercase">
              Knowledge of the deen · every day
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sfx.tap();
              onToggleSound();
            }}
            title="Toggle sound"
            className="rounded-xl border border-gold-400/25 bg-white/5 px-3 py-2 text-lg transition hover:bg-white/10"
          >
            {stats.soundOn ? "🔊" : "🔇"}
          </button>
          <button
            onClick={() => {
              if (confirm("Reset all progress, XP and badges?")) onReset();
            }}
            title="Reset progress"
            className="rounded-xl border border-gold-400/25 bg-white/5 px-3 py-2 text-sm text-emerald-100/80 transition hover:bg-white/10"
          >
            ↺
          </button>
        </div>
      </header>

      {/* ---------------- rank strip ---------------- */}
      <Card className="mb-6 animate-rise p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="animate-pulse-ring flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-gold-200 to-gold-600 text-2xl">
              {rank.current.icon}
            </div>
            <div>
              <div className="font-display text-xl text-gold-200">{rank.current.title}</div>
              <div className="text-xs text-emerald-200/70">
                {stats.xp} XP{rank.next ? ` · ${rank.next.xp - stats.xp} XP to ${rank.next.title}` : " · max rank reached"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatPill icon="🎯" label="Accuracy" value={`${accuracy}%`} />
            <StatPill icon="🏆" label="Best score" value={stats.bestScore} />
            <StatPill icon="🔥" label="Top streak" value={stats.bestStreak} />
            <StatPill icon="📅" label="Daily streak" value={`${stats.dailyStreak}d`} />
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/40">
          <div
            className="shimmer h-full rounded-full bg-gradient-to-r from-emerald-400 to-gold-400 transition-all duration-700"
            style={{ width: `${Math.round(rank.progress * 100)}%` }}
          />
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        {/* ---------------- daily 365 + setup ---------------- */}
        <div className="space-y-6">
          {/* daily challenge */}
          <Card className="animate-rise overflow-hidden p-0">
            <div className="relative border-b border-gold-400/15 p-5">
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: `url(${banner})` }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night-900/95 via-night-900/80 to-night-900/40" />
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-gold-200/80 uppercase">
                    🌙 Daily 365 · Day {doy} of 365
                  </div>
                  <div className="mt-1 text-xs text-emerald-100/70">
                    {new Date().toLocaleDateString(undefined, {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                    {hijriToday() ? ` · ${hijriToday()}` : ""}
                  </div>
                </div>
                <div className="rounded-full border border-gold-400/30 bg-black/30 px-3 py-1 text-xs text-gold-200">
                  seed #{dailySeed()}
                </div>
              </div>

              <p
                className="font-display relative z-10 mt-4 text-right text-2xl text-gold-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-3xl"
                dir="rtl"
              >
                {reflection.ar}
              </p>
              <p className="mt-2 text-sm text-emerald-50/90 italic">“{reflection.en}”</p>
              <p className="mt-1 text-xs text-emerald-200/60">— {reflection.source}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="text-sm text-emerald-100/80">
                {dailyDone ? (
                  <>
                    ✅ Today's challenge complete — best daily score{" "}
                    <span className="font-semibold text-gold-200">{stats.bestDailyScore}</span>. Come back tomorrow!
                  </>
                ) : (
                  <>10 mixed questions, one shot a day, same round for everyone. Seed locked to today's date.</>
                )}
              </div>
              <Button
                variant={dailyDone ? "ghost" : "emerald"}
                size="md"
                onClick={startDaily}
                disabled={dailyDone}
              >
                {dailyDone ? "Completed today" : "Play Daily 365"}
              </Button>
            </div>
          </Card>

          {/* setup */}
          <Card className="animate-rise p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-gold-200">Choose your journey</h2>
              <div className="flex gap-1 rounded-xl bg-black/30 p-1 text-xs">
                <button
                  onClick={() => {
                    sfx.select();
                    setMode("all");
                    setCats([]);
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 transition",
                    mode === "all" ? "bg-gold-400 text-night-900 font-semibold" : "text-emerald-100/70",
                  )}
                >
                  All
                </button>
                <button
                  onClick={() => {
                    sfx.select();
                    setMode("one");
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1.5 transition",
                    mode === "one" ? "bg-gold-400 text-night-900 font-semibold" : "text-emerald-100/70",
                  )}
                >
                  Pick ({cats.length})
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CATEGORIES.map((c) => {
                const on = cats.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => toggleCat(c.id)}
                    className={cn(
                      "group relative overflow-hidden rounded-xl border p-3 text-left transition-all duration-200 active:scale-[0.97]",
                      on
                        ? `border-gold-400/70 bg-gradient-to-b ${c.from} ${c.to} text-white shadow-lg ${c.ring}`
                        : "border-white/10 bg-white/5 text-emerald-50 hover:border-gold-400/40 hover:bg-white/10",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{c.icon}</span>
                      <span className="text-sm font-semibold">{c.short}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug opacity-75">{c.blurb}</p>
                    <p className="mt-2 text-[10px] tracking-widest text-white/50 uppercase">
                      {counts[c.id]} questions
                    </p>
                  </button>
                );
              })}
            </div>

            {/* difficulty */}
            <div className="mt-6">
              <div className="text-[11px] tracking-[0.25em] text-emerald-200/60 uppercase">Difficulty</div>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(["easy", "medium", "hard", "mixed"] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => {
                      sfx.select();
                      setDiff(d);
                    }}
                    className={cn(
                      "rounded-xl border px-3 py-2.5 text-sm transition-all active:scale-[0.97]",
                      diff === d
                        ? "border-gold-400/70 bg-gold-400/20 text-gold-200 font-semibold"
                        : "border-white/10 bg-black/20 text-emerald-100/70 hover:bg-white/10",
                    )}
                  >
                    {d === "mixed" ? "🎲 Mixed" : DIFFICULTY_INFO[d].label}
                    <span className="mt-0.5 block text-[10px] text-emerald-200/50">
                      {d === "mixed" ? "a bit of everything" : `${DIFFICULTY_INFO[d].points} pts · ${DIFFICULTY_INFO[d].seconds}s`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* length */}
            <div className="mt-6">
              <div className="text-[11px] tracking-[0.25em] text-emerald-200/60 uppercase">Questions</div>
              <div className="mt-2 flex gap-2">
                {LENGTHS.map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      sfx.select();
                      setLength(n);
                    }}
                    className={cn(
                      "flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all active:scale-[0.97]",
                      length === n
                        ? "border-emerald-300/60 bg-emerald-400/20 text-emerald-100"
                        : "border-white/10 bg-black/20 text-emerald-100/70 hover:bg-white/10",
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-emerald-200/60">
                3 lives · lifelines: 50/50, skip, +8s · streaks multiply your points
              </p>
              <Button size="lg" onClick={start}>
                ▶ Start Game
              </Button>
            </div>
          </Card>
        </div>

        {/* ---------------- side: stats + badges ---------------- */}
        <div className="space-y-6">
          <Card className="animate-rise p-5">
            <h2 className="font-display text-xl text-gold-200">Your record</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Games played", stats.games, "🎮"],
                ["Questions faced", stats.answered, "❓"],
                ["Correct answers", stats.correct, "✅"],
                ["Overall accuracy", `${accuracy}%`, "📈"],
                ["Best single score", stats.bestScore, "🏅"],
                ["Best daily score", stats.bestDailyScore, "🗓️"],
              ].map(([label, value, icon]) => (
                <div key={String(label)} className="rounded-xl bg-black/25 p-3">
                  <div className="text-[10px] tracking-widest text-emerald-200/60 uppercase">
                    {icon} {label}
                  </div>
                  <div className="mt-0.5 text-lg font-semibold text-gold-200 tabular-nums">{value}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="animate-rise p-5">
            <h2 className="font-display text-xl text-gold-200">Achievements</h2>
            <p className="mt-1 text-xs text-emerald-200/60">
              {stats.badges.length} of {BADGES.length} unlocked
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
              {BADGES.map((b) => {
                const got = stats.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    title={b.desc}
                    className={cn(
                      "rounded-xl p-2.5 text-center transition",
                      got ? "bg-gradient-to-b from-gold-400/25 to-gold-600/10 border border-gold-400/40" : "border border-white/5 bg-black/25 opacity-45",
                    )}
                  >
                    <div className={cn("text-2xl", !got && "grayscale")}>{b.icon}</div>
                    <div className="mt-1 text-[11px] font-semibold text-emerald-50">{b.title}</div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="animate-rise p-5">
            <h2 className="font-display text-xl text-gold-200">How to play</h2>
            <ul className="mt-2 space-y-2 text-sm text-emerald-100/80">
              <li>🟢 Answer quickly — leftover seconds become bonus points.</li>
              <li>🔥 Each correct answer in a row raises your multiplier (up to ×1.5).</li>
              <li>💚 A wrong answer or timeout costs one of your 3 lives.</li>
              <li>🆘 Use 50/50, Skip or +8 seconds — each usable once per game, and unused ones pay 75 points.</li>
              <li>⌨️ Keyboard: keys 1–4 to answer, Enter to continue.</li>
            </ul>
          </Card>
        </div>
      </div>

      <p className="mt-10 text-center text-xs leading-relaxed text-emerald-200/40">
        Islami 365 · {QUESTION_BANK.length} questions across {CATEGORIES.length} categories · learn something every
        day
        <br />
        Made for learning and reflection — for detailed rulings, always consult qualified scholars.
      </p>
    </div>
  );
}
