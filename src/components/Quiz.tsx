import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORY_MAP, DIFFICULTY_INFO } from "../data/meta";
import type { Question } from "../data/questions";
import { shuffle } from "../lib/engine";
import { sfx } from "../lib/sound";
import type { GameSummary, PreparedQuestion, RoundResult } from "../lib/types";
import { Button, Hearts, TimerRing } from "./ui";
import { cn } from "../utils/cn";

const LETTERS = ["A", "B", "C", "D"];

function prepare(questions: Question[]): PreparedQuestion[] {
  return questions.map((q) => {
    const pairs = q.options.map((text, i) => ({ text, i }));
    const shuffled = shuffle(pairs);
    return {
      id: q.id,
      cat: q.cat,
      diff: q.diff,
      q: q.q,
      why: q.why,
      options: shuffled.map((p) => p.text),
      a: shuffled.findIndex((p) => p.i === q.a),
    };
  });
}

interface Props {
  questions: Question[];
  title: string;
  daily: boolean;
  lives: number;
  onFinish: (summary: GameSummary) => void;
  onQuit: () => void;
}

export default function Quiz({ questions, title, daily, lives: maxLives, onFinish, onQuit }: Props) {
  const prepared = useMemo(() => prepare(questions), [questions]);
  const total = prepared.length;

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"asking" | "reveal">("asking");
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lives, setLives] = useState(maxLives);
  const [removed, setRemoved] = useState<number[]>([]);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [gain, setGain] = useState<{ amount: number; key: number } | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const [fifty, setFifty] = useState(true);
  const [skip, setSkip] = useState(true);
  const [freeze, setFreeze] = useState(true);

  const timeLimit = DIFFICULTY_INFO[currentDifficulty(prepared, index)].seconds;
  const [timeLeft, setTimeLeft] = useState(timeLimit);

  const answeredRef = useRef(false);
  const startRef = useRef(Date.now());
  const stateRef = useRef({ score: 0, streak: 0, lives: maxLives, results: [] as RoundResult[] });
  stateRef.current = { score, streak, lives, results };

  const q = prepared[index];
  const meta = CATEGORY_MAP[q.cat];
  const multiplier = 1 + Math.min(streak, 5) * 0.1;

  /* ------------------------------- timer ------------------------------- */
  useEffect(() => {
    if (phase !== "asking") return;
    const id = setInterval(() => {
      setTimeLeft((v) => (v <= 0.1 ? 0 : +(v - 0.1).toFixed(2)));
    }, 100);
    return () => clearInterval(id);
  }, [phase, index]);

  const answer = useCallback(
    (choice: number) => {
      if (answeredRef.current || phase !== "asking") return;
      answeredRef.current = true;
      setSelected(choice);
      const correct = choice === q.a;
      const secondsUsed = +((Date.now() - startRef.current) / 1000).toFixed(1);

      let points = 0;
      if (correct) {
        const base = DIFFICULTY_INFO[q.diff].points;
        const timeBonus = Math.round(timeLeft * 6);
        const mult = 1 + Math.min(stateRef.current.streak, 5) * 0.1;
        points = Math.round((base + timeBonus) * mult);
        setScore((s) => s + points);
        setStreak((s) => {
          const ns = s + 1;
          setBestStreak((b) => Math.max(b, ns));
          if (ns >= 3) sfx.streak(ns);
          return ns;
        });
        setGain({ amount: points, key: Date.now() });
        sfx.correct();
      } else {
        setStreak(0);
        setLives((l) => Math.max(0, l - 1));
        setShakeKey((k) => k + 1);
        sfx.wrong();
      }

      setResults((r) => [
        ...r,
        {
          id: q.id,
          cat: q.cat,
          diff: q.diff,
          q: q.q,
          options: q.options,
          answer: q.a,
          chosen: choice,
          correct,
          points,
          secondsUsed,
          why: q.why,
        },
      ]);
      setPhase("reveal");
    },
    [phase, q, timeLeft],
  );

  // timeout trigger
  useEffect(() => {
    if (phase === "asking" && timeLeft <= 0) answer(-1);
  }, [timeLeft, phase, answer]);

  // urgent ticking
  useEffect(() => {
    const s = Math.ceil(timeLeft);
    if (phase === "asking" && s > 0 && s <= 5) sfx.tick();
  }, [Math.ceil(timeLeft), phase]);

  const finish = useCallback(
    (rs: RoundResult[], finalScore: number, livesLeft: number) => {
      const answered = rs.filter((r) => r.chosen >= 0).length;
      const correct = rs.filter((r) => r.correct).length;
      const lifelineBonus = (fifty ? 1 : 0) + (skip ? 1 : 0) + (freeze ? 1 : 0);
      const bonus = lifelineBonus * 75;
      const perfect = correct === total && answered === total && total > 0;
      const fastest = rs.filter((r) => r.correct).reduce<number | null>(
        (acc, r) => (acc === null || r.secondsUsed < acc ? r.secondsUsed : acc),
        null,
      );
      const xp = Math.round(finalScore / 8) + correct * 6 + (perfect ? 120 : 0) + (daily ? 40 : 0);
      sfx.finish();
      onFinish({
        title,
        daily,
        score: finalScore + bonus,
        correct,
        answered,
        totalQuestions: total,
        bestStreak: Math.max(bestStreak, 0),
        livesLeft,
        xp,
        lifelineBonus: bonus,
        perfect,
        results: rs,
        fastest,
      });
    },
    [bestStreak, daily, fifty, freeze, onFinish, skip, title, total],
  );

  const next = useCallback(() => {
    const rs = stateRef.current.results;
    const livesNow = stateRef.current.lives;
    const scoreNow = stateRef.current.score;
    if (livesNow <= 0 || index + 1 >= total) {
      finish(rs, scoreNow, livesNow);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRemoved([]);
    setPhase("asking");
    answeredRef.current = false;
    startRef.current = Date.now();
    setTimeLeft(DIFFICULTY_INFO[currentDifficulty(prepared, index + 1)].seconds);
  }, [finish, index, prepared, total]);

  /* ------------------------------ lifelines ------------------------------ */
  const useFifty = () => {
    if (!fifty || phase !== "asking") return;
    sfx.lifeline();
    const wrong = q.options.map((_, i) => i).filter((i) => i !== q.a && !removed.includes(i));
    const drop = shuffle(wrong).slice(0, Math.max(0, wrong.length - 1));
    setRemoved(drop);
    setFifty(false);
  };

  const useFreeze = () => {
    if (!freeze || phase !== "asking") return;
    sfx.lifeline();
    setTimeLeft((v) => v + 8);
    setFreeze(false);
  };

  const useSkip = () => {
    if (!skip || phase !== "asking") return;
    sfx.lifeline();
    answeredRef.current = true;
    const rs = [
      ...stateRef.current.results,
      {
        id: q.id,
        cat: q.cat,
        diff: q.diff,
        q: q.q,
        options: q.options,
        answer: q.a,
        chosen: -2,
        correct: false,
        points: 0,
        secondsUsed: +((Date.now() - startRef.current) / 1000).toFixed(1),
        why: q.why,
      } as RoundResult,
    ];
    setResults(rs);
    if (index + 1 >= total) {
      finish(rs, stateRef.current.score, stateRef.current.lives);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRemoved([]);
    setPhase("asking");
    answeredRef.current = false;
    startRef.current = Date.now();
    setTimeLeft(DIFFICULTY_INFO[currentDifficulty(prepared, index + 1)].seconds);
    setSkip(false);
  };

  /* ------------------------------ keyboard ------------------------------ */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === "asking") {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= q.options.length && !removed.includes(n - 1)) answer(n - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, q, removed, answer, next]);

  const progress = total ? (index / total) * 100 : 0;
  const revealed = phase === "reveal";

  return (
    <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6">
      {/* ---------------- top bar ---------------- */}
      <div className="flex items-center justify-between gap-3 py-5">
        <button
          onClick={() => {
            if (confirm("Leave this game? Progress will be lost.")) onQuit();
          }}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-emerald-100/80 transition hover:bg-white/10"
        >
          ← Exit
        </button>
        <div className="min-w-0 text-center">
          <div className="hidden truncate text-[10px] tracking-[0.25em] text-emerald-200/60 uppercase sm:block">
            {daily ? "Daily 365" : title}
          </div>
          <div className="text-xs whitespace-nowrap text-gold-200/80">
            Q{index + 1} / {total} · <span className="text-gold-200">{score}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Hearts lives={lives} max={maxLives} />
          <TimerRing value={timeLeft} total={timeLimit} />
        </div>
      </div>

      {/* progress */}
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-black/40">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-gold-400 to-gold-600 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ---------------- question card ---------------- */}
      <div key={shakeKey} className="glass rounded-2xl p-5 shadow-2xl shadow-black/40 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 rounded-full border border-gold-400/25 bg-black/30 px-3 py-1 text-xs text-gold-200">
            <span>{meta.icon}</span> {meta.name}
          </span>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 text-[10px] tracking-widest uppercase",
                q.diff === "easy" && "border-emerald-300/40 text-emerald-300",
                q.diff === "medium" && "border-amber-300/40 text-amber-300",
                q.diff === "hard" && "border-rose-300/40 text-rose-300",
              )}
            >
              {DIFFICULTY_INFO[q.diff].label}
            </span>
            {streak >= 2 && (
              <span className="animate-pop rounded-full bg-orange-500/20 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-orange-300 uppercase">
                🔥 {streak} streak · ×{multiplier.toFixed(1)}
              </span>
            )}
          </div>
        </div>

        <h2 className="font-display mt-4 text-2xl leading-snug text-emerald-50 sm:text-[28px]">{q.q}</h2>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {q.options.map((opt, i) => {
            const isAnswer = i === q.a;
            const isPicked = selected === i;
            const hidden = removed.includes(i);
            const showCorrect = revealed && isAnswer;
            const showWrong = revealed && isPicked && !isAnswer;
            return (
              <button
                key={i}
                disabled={revealed || hidden}
                onClick={() => answer(i)}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-200",
                  "border-white/10 bg-white/5 hover:border-gold-400/50 hover:bg-white/10",
                  !revealed && !hidden && "active:scale-[0.98] cursor-pointer",
                  hidden && "pointer-events-none opacity-20",
                  revealed && !isAnswer && !isPicked && "opacity-35",
                  showCorrect && "border-emerald-300 bg-emerald-500/25 shadow-lg shadow-emerald-900/40",
                  showWrong && "animate-shake border-rose-400 bg-rose-500/25",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/30 text-sm font-bold",
                    showCorrect && "border-emerald-300/60 bg-emerald-400/30 text-white",
                    showWrong && "border-rose-300/60 bg-rose-400/30 text-white",
                  )}
                >
                  {showCorrect ? "✓" : showWrong ? "✕" : LETTERS[i]}
                </span>
                <span className="text-[15px] leading-snug text-emerald-50">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* lifelines */}
        {phase === "asking" && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <LifelineBtn label="50 / 50" icon="✂️" on={fifty} onClick={useFifty} hint="Remove two wrong answers" />
              <LifelineBtn label="Skip" icon="⏭️" on={skip} onClick={useSkip} hint="Skip without losing a life" />
              <LifelineBtn label="+8s" icon="⏱️" on={freeze} onClick={useFreeze} hint="Add 8 seconds to the clock" />
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-[10px] tracking-widest text-emerald-200/60 uppercase">Score</div>
                <div className="text-xl font-bold text-gold-200 tabular-nums">{score}</div>
              </div>
            </div>
          </div>
        )}

        {/* reveal panel */}
        {revealed && (
          <div className="animate-rise mt-5 rounded-xl border border-gold-400/20 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {selected === q.a ? (
                <span className="text-emerald-300">✅ Correct — well done!</span>
              ) : selected === -2 ? (
                <span className="text-amber-300">↪ Skipped — here's the answer</span>
              ) : selected === -1 ? (
                <span className="text-rose-300">⌛ Time's up!</span>
              ) : (
                <span className="text-rose-300">❌ Not quite…</span>
              )}
              {selected === q.a && (
                <span className="ml-auto rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs text-emerald-200 tabular-nums">
                  +{results[results.length - 1]?.points ?? 0} pts
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-emerald-100/85">
              <span className="text-gold-200">Answer:</span> {q.options[q.a]}
            </p>
            {q.why && <p className="mt-1.5 text-[13px] leading-relaxed text-emerald-100/70">💡 {q.why}</p>}
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-xs text-emerald-200/50">
                {lives > 0 && index + 1 < total ? "Enter / Space to continue" : "Finishing up…"}
              </span>
              <Button
                variant={lives > 0 && index + 1 < total ? "gold" : "emerald"}
                onClick={next}
              >
                {lives <= 0 || index + 1 >= total ? "See results →" : "Continue →"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* floating score gain */}
      {gain && (
        <div
          key={gain.key}
          className="animate-pop pointer-events-none fixed inset-x-0 top-28 z-40 mx-auto w-fit rounded-full bg-emerald-400/20 px-4 py-1.5 text-sm font-bold text-emerald-200"
          onAnimationEnd={() => setGain(null)}
        >
          +{gain.amount} points
        </div>
      )}

      <p className="mt-6 text-center text-xs text-emerald-200/40">
        Take your time to read the explanation — knowledge is the real reward. 🤲
      </p>
    </div>
  );
}

function LifelineBtn({
  label,
  icon,
  on,
  onClick,
  hint,
}: {
  label: string;
  icon: string;
  on: boolean;
  onClick: () => void;
  hint: string;
}) {
  return (
    <button
      onClick={on ? onClick : undefined}
      disabled={!on}
      title={hint}
      className={cn(
        "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition",
        on
          ? "border-gold-400/40 bg-gold-400/15 text-gold-200 hover:bg-gold-400/25 active:scale-95"
          : "cursor-not-allowed border-white/5 bg-black/20 text-emerald-200/25 line-through",
      )}
    >
      <span>{icon}</span>
      {label}
    </button>
  );
}

function currentDifficulty(prepared: PreparedQuestion[], index: number) {
  return prepared[Math.min(index, prepared.length - 1)]?.diff ?? "easy";
}
