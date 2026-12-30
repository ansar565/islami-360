import { useMemo, useState } from "react";
import { BADGES, CATEGORY_MAP, DIFFICULTY_INFO, rankFor } from "../data/meta";
import type { GameSummary } from "../lib/types";
import type { PlayerStats } from "../lib/storage";
import { Button, Card, Confetti, Logo, StatPill } from "./ui";
import { cn } from "../utils/cn";
import { sfx } from "../lib/sound";

const LETTERS = ["A", "B", "C", "D"];

export default function Result({
  summary,
  stats,
  newBadges,
  newRankUp,
  isBest,
  onReplay,
  onHome,
}: {
  summary: GameSummary;
  stats: PlayerStats;
  newBadges: string[];
  newRankUp: boolean;
  isBest: boolean;
  onReplay: () => void;
  onHome: () => void;
}) {
  const [showReview, setShowReview] = useState(true);
  const [copied, setCopied] = useState(false);

  const accuracy = summary.answered ? Math.round((summary.correct / summary.answered) * 100) : 0;
  const grade = useMemo(() => {
    if (summary.perfect) return { label: "Flawless", icon: "🏆", text: "text-gold-200", note: "Perfect round!" };
    if (accuracy >= 80) return { label: "Excellent", icon: "🌟", text: "text-emerald-300", note: "MashaAllah, keep it up!" };
    if (accuracy >= 60) return { label: "Good", icon: "👍", text: "text-sky-300", note: "Solid effort — a little more review and you're there." };
    if (accuracy >= 40) return { label: "Keep going", icon: "🌱", text: "text-amber-300", note: "Every mistake is a lesson learned." };
    return { label: "Keep learning", icon: "📚", text: "text-rose-300", note: "Read the explanations below — that's where the reward is." };
  }, [summary.perfect, accuracy]);

  const rank = rankFor(stats.xp);
  const celebrate = summary.perfect || accuracy >= 70;

  const breakdown = useMemo(() => {
    const map = new Map<string, { total: number; correct: number }>();
    summary.results.forEach((r) => {
      const cur = map.get(r.cat) ?? { total: 0, correct: 0 };
      cur.total += 1;
      if (r.correct) cur.correct += 1;
      map.set(r.cat, cur);
    });
    return [...map.entries()];
  }, [summary.results]);

  const share = async () => {
    const text = `Islami 365 — ${summary.title}\nScore: ${summary.score} · ${summary.correct}/${summary.answered} correct (${accuracy}%)\nStreak: ${summary.bestStreak} · +${summary.xp} XP\nCan you beat me?`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const wrong = summary.results.filter((r) => !r.correct);

  return (
    <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6">
      {celebrate && <Confetti />}

      {/* ---------------- hero ---------------- */}
      <div className="flex flex-col items-center pt-8 pb-4 text-center">
        <Logo size={56} />
        <p className="mt-3 text-[11px] tracking-[0.3em] text-emerald-200/60 uppercase">{summary.title} · complete</p>
        <div className={cn("font-display mt-2 text-4xl font-bold sm:text-5xl", grade.text)}>
          {grade.icon} {grade.label}
        </div>
        <p className="mt-1 text-sm text-emerald-100/70">{grade.note}</p>

        <div className="animate-pop mt-6 rounded-3xl border border-gold-400/30 bg-gradient-to-b from-gold-400/20 to-black/30 px-10 py-6">
          <div className="text-[11px] tracking-[0.3em] text-emerald-200/60 uppercase">Final score</div>
          <div className="font-display gold-text text-6xl font-bold tabular-nums">{summary.score}</div>
          {summary.lifelineBonus > 0 && (
            <div className="mt-1 text-xs text-emerald-200/70">
              includes +{summary.lifelineBonus} for unused lifelines
            </div>
          )}
        </div>
      </div>

      {isBest && (
        <div className="animate-pop mx-auto mb-4 w-fit rounded-full bg-gold-400/20 px-4 py-1.5 text-sm font-semibold text-gold-200">
          🎉 New personal best!
        </div>
      )}

      {/* ---------------- stats ---------------- */}
      <Card className="animate-rise p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatPill icon="✅" label="Correct" value={`${summary.correct}/${summary.answered}`} />
          <StatPill icon="📈" label="Accuracy" value={`${accuracy}%`} />
          <StatPill icon="🔥" label="Best streak" value={summary.bestStreak} />
          <StatPill icon="💚" label="Lives left" value={`${summary.livesLeft}/3`} />
          {summary.fastest !== null && (
            <StatPill icon="⚡" label="Fastest correct" value={`${summary.fastest.toFixed(1)}s`} />
          )}
          <StatPill icon="🎮" label="Questions" value={summary.totalQuestions} />
          <StatPill icon="🏅" label="XP earned" value={`+${summary.xp}`} />
          <StatPill icon="⭐" label="Total XP" value={stats.xp} />
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-display text-lg text-gold-200">
              {rank.current.icon} {rank.current.title}
            </span>
            <span className="text-xs text-emerald-200/60">
              {rank.next ? `next: ${rank.next.title} at ${rank.next.xp} XP` : "highest rank"}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/40">
            <div
              className="shimmer h-full rounded-full bg-gradient-to-r from-emerald-400 to-gold-400"
              style={{ width: `${Math.round(rank.progress * 100)}%` }}
            />
          </div>
        </div>

        {(newBadges.length > 0 || newRankUp) && (
          <div className="mt-5 rounded-xl border border-gold-400/25 bg-gold-400/10 p-4">
            <div className="text-[11px] tracking-[0.25em] text-gold-200/80 uppercase">Unlocked</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {newRankUp && (
                <BadgeChip
                  icon="🎖️"
                  title={`Rank up — ${rank.current.title}`}
                  desc="You reached a new level of knowledge"
                />
              )}
              {newBadges.map((id) => {
                const b = BADGES.find((x) => x.id === id);
                return b ? <BadgeChip key={id} icon={b.icon} title={b.title} desc={b.desc} /> : null;
              })}
            </div>
          </div>
        )}
      </Card>

      {/* ---------------- actions ---------------- */}
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={onReplay}>
          🔄 Play again
        </Button>
        <Button size="lg" variant="ghost" onClick={onHome}>
          🏠 Choose another journey
        </Button>
        <Button size="lg" variant="soft" onClick={share}>
          {copied ? "✅ Copied!" : "📤 Share score"}
        </Button>
      </div>

      {/* ---------------- category breakdown ---------------- */}
      {breakdown.length > 1 && (
        <Card className="animate-rise mt-6 p-5">
          <h2 className="font-display text-xl text-gold-200">Topic breakdown</h2>
          <div className="mt-3 space-y-3">
            {breakdown
              .sort((a, b) => b[1].correct / b[1].total - a[1].correct / a[1].total)
              .map(([id, v]) => {
                const c = CATEGORY_MAP[id as keyof typeof CATEGORY_MAP];
                const pct = Math.round((v.correct / v.total) * 100);
                return (
                  <div key={id} className="flex items-center gap-3">
                    <span className="w-24 shrink-0 text-sm text-emerald-100/80">
                      {c.icon} {c.short}
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-black/40">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          pct >= 80
                            ? "bg-gradient-to-r from-emerald-400 to-teal-500"
                            : pct >= 50
                              ? "bg-gradient-to-r from-amber-300 to-orange-500"
                              : "bg-gradient-to-r from-rose-400 to-rose-600",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-14 shrink-0 text-right text-xs text-emerald-100/70 tabular-nums">
                      {v.correct}/{v.total}
                    </span>
                  </div>
                );
              })}
          </div>
        </Card>
      )}

      {/* ---------------- review ---------------- */}
      <Card className="animate-rise mt-6 p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-gold-200">Review & learn</h2>
          <button
            onClick={() => {
              sfx.tap();
              setShowReview((v) => !v);
            }}
            className="rounded-lg border border-white/10 bg-black/25 px-3 py-1.5 text-xs text-emerald-100/80 hover:bg-white/10"
          >
            {showReview ? "Hide" : "Show"}
          </button>
        </div>
        <p className="mt-1 text-xs text-emerald-200/60">
          {wrong.length === 0
            ? "You answered everything correctly — remarkable."
            : `${wrong.length} question${wrong.length > 1 ? "s" : ""} to revisit. The explanation is the lesson.`}
        </p>

        {showReview && (
          <div className="mt-4 space-y-3">
            {summary.results.map((r, i) => {
              const cat = CATEGORY_MAP[r.cat];
              return (
                <div
                  key={r.id}
                  className={cn(
                    "rounded-xl border p-4",
                    r.correct ? "border-emerald-400/25 bg-emerald-500/10" : "border-rose-400/25 bg-rose-500/10",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded-full bg-black/40 px-2 py-0.5 text-emerald-200/70">
                      {i + 1}. {cat.icon} {cat.short}
                    </span>
                    <span
                      className={cn(
                        "rounded-full bg-black/40 px-2 py-0.5 tracking-widest uppercase",
                        DIFFICULTY_INFO[r.diff].label === "Easy"
                          ? "text-emerald-300"
                          : DIFFICULTY_INFO[r.diff].label === "Medium"
                            ? "text-amber-300"
                            : "text-rose-300",
                      )}
                    >
                      {DIFFICULTY_INFO[r.diff].label}
                    </span>
                    <span className="text-emerald-200/50">{r.secondsUsed.toFixed(1)}s</span>
                    <span className="ml-auto font-semibold text-gold-200 tabular-nums">
                      {r.points > 0 ? `+${r.points}` : "0"} pts
                    </span>
                  </div>

                  <p className="mt-2 text-[15px] leading-snug text-emerald-50">{r.q}</p>

                  <div className="mt-2 grid gap-1.5">
                    {r.options.map((opt, oi) => {
                      const isAnswer = oi === r.answer;
                      const isChosen = oi === r.chosen;
                      return (
                        <div
                          key={oi}
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm",
                            isAnswer && "bg-emerald-500/25 text-emerald-100",
                            isChosen && !isAnswer && "bg-rose-500/25 text-rose-100",
                            !isAnswer && !isChosen && "text-emerald-100/50",
                          )}
                        >
                          <span className="w-5 text-xs text-emerald-200/60">{LETTERS[oi]}</span>
                          <span>{opt}</span>
                          {isAnswer && <span className="ml-auto text-xs">✓ correct</span>}
                          {isChosen && !isAnswer && <span className="ml-auto text-xs">your pick</span>}
                        </div>
                      );
                    })}
                  </div>

                  {r.chosen === -1 && <p className="mt-2 text-xs text-rose-300">⌛ You ran out of time.</p>}
                  {r.chosen === -2 && <p className="mt-2 text-xs text-amber-300">⏭️ You skipped this one.</p>}
                  {r.why && (
                    <p className="mt-2 rounded-lg bg-black/25 p-2.5 text-[13px] leading-relaxed text-emerald-100/75">
                      💡 {r.why}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

function BadgeChip({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="animate-pop flex items-center gap-2 rounded-full border border-gold-400/40 bg-black/30 px-3 py-1.5">
      <span className="text-lg">{icon}</span>
      <div className="leading-tight">
        <div className="text-sm font-semibold text-gold-200">{title}</div>
        <div className="text-[10px] text-emerald-100/60">{desc}</div>
      </div>
    </div>
  );
}


