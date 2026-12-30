import { useCallback, useEffect, useState } from "react";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { Backdrop } from "./components/ui";
import { QUESTION_BANK } from "./data/questions";
import { dailySeed, pickQuestions, type GameConfig } from "./lib/engine";
import { setSoundEnabled, sfx } from "./lib/sound";
import { DEFAULT_STATS, loadStats, saveStats, todayKey, yesterdayKey, type PlayerStats } from "./lib/storage";
import { rankFor } from "./data/meta";
import type { GameSummary } from "./lib/types";

type Screen = "home" | "play" | "result";

export default function App() {
  const [stats, setStats] = useState<PlayerStats>(() => loadStats());
  const [screen, setScreen] = useState<Screen>("home");
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [questions, setQuestions] = useState(() => QUESTION_BANK);
  const [summary, setSummary] = useState<GameSummary | null>(null);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [newRankUp, setNewRankUp] = useState(false);
  const [isBest, setIsBest] = useState(false);

  useEffect(() => {
    saveStats(stats);
    setSoundEnabled(stats.soundOn);
  }, [stats]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [screen]);

  const startGame = useCallback((cfg: GameConfig) => {
    sfx.select();
    const seed = cfg.daily ? dailySeed() : undefined;
    setConfig(cfg);
    setQuestions(pickQuestions(QUESTION_BANK, cfg, seed));
    setSummary(null);
    setNewBadges([]);
    setNewRankUp(false);
    setIsBest(false);
    setScreen("play");
  }, []);

  const finishGame = useCallback((s: GameSummary) => {
    setSummary(s);
    const prev = stats;

    const cats = new Set([...prev.categoriesPlayed, ...(config?.categories ?? [])]);
    const xp = prev.xp + s.xp;
    const dailyStreak = s.daily
      ? prev.lastDaily === yesterdayKey()
        ? prev.dailyStreak + 1
        : prev.lastDaily === todayKey()
          ? prev.dailyStreak
          : 1
      : prev.dailyStreak;

    const next: PlayerStats = {
      ...prev,
      xp,
      games: prev.games + 1,
      answered: prev.answered + s.answered,
      correct: prev.correct + s.correct,
      bestScore: Math.max(prev.bestScore, s.score),
      bestDailyScore: Math.max(prev.bestDailyScore, s.daily ? s.score : 0),
      bestStreak: Math.max(prev.bestStreak, s.bestStreak),
      dailyStreak,
      lastDaily: s.daily ? todayKey() : prev.lastDaily,
      categoriesPlayed: [...cats],
    };

    const earned: string[] = [];
    const has = (id: string) => prev.badges.includes(id) || earned.includes(id);
    const award = (id: string, cond: boolean) => {
      if (cond && !has(id)) earned.push(id);
    };
    award("first", next.games >= 1);
    award("perfect", s.perfect);
    award("streak5", s.bestStreak >= 5);
    award("score1000", s.score >= 1000);
    award("daily", s.daily);
    award("explorer", next.categoriesPlayed.length >= 5);
    award("speed", s.fastest !== null && s.fastest <= 3);
    award("scholar", xp >= 2500);
    next.badges = [...prev.badges, ...earned];

    setNewBadges(earned);
    setNewRankUp(rankFor(prev.xp).idx < rankFor(xp).idx);
    setIsBest(s.score > prev.bestScore && s.score > 0);
    setStats(next);
    setScreen("result");
  }, [config, stats]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Backdrop />
      <div className="relative">
        {screen === "home" && (
          <Home
            stats={stats}
            onStart={startGame}
            onToggleSound={() => setStats((s) => ({ ...s, soundOn: !s.soundOn }))}
            onReset={() => setStats({ ...DEFAULT_STATS, soundOn: stats.soundOn })}
          />
        )}

        {screen === "play" && config && questions.length > 0 && (
          <Quiz
            key={`${config.title}-${config.daily}-${stats.games}`}
            questions={questions}
            title={config.title}
            daily={config.daily}
            lives={config.lives}
            onFinish={finishGame}
            onQuit={() => setScreen("home")}
          />
        )}

        {screen === "result" && summary && (
          <Result
            summary={summary}
            stats={stats}
            newBadges={newBadges}
            newRankUp={newRankUp}
            isBest={isBest}
            onReplay={() => config && startGame(config)}
            onHome={() => setScreen("home")}
          />
        )}
      </div>
    </div>
  );
}
