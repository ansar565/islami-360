import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { sfx } from "../lib/sound";

/* ------------------------------ Backdrop ------------------------------ */
export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-mosque">
      <div className="pattern-stars animate-drift absolute -left-10 -top-10 h-[60vh] w-[60vh] opacity-70" />
      <div className="pattern-dots absolute right-0 bottom-0 h-[50vh] w-[50vw] opacity-40" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-900/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute top-24 right-10 hidden animate-floaty text-5xl opacity-20 select-none md:block">🌙</div>
      <div className="absolute top-1/2 left-6 hidden animate-floaty text-4xl opacity-15 select-none md:block" style={{ animationDelay: "1.4s" }}>
        ✦
      </div>
    </div>
  );
}

/* -------------------------------- Logo -------------------------------- */
export function Logo({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0">
      <defs>
        <linearGradient id="lg-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf3d0" />
          <stop offset="55%" stopColor="#e8c368" />
          <stop offset="100%" stopColor="#b98b2f" />
        </linearGradient>
        <linearGradient id="lg-em" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <path
        d="M50 4 L88 50 L50 96 L12 50 Z"
        fill="url(#lg-em)"
        stroke="url(#lg-gold)"
        strokeWidth="3"
      />
      <path d="M50 16 L76 50 L50 84 L24 50 Z" fill="none" stroke="url(#lg-gold)" strokeWidth="1.6" opacity="0.85" />
      {/* crescent + dome */}
      <path
        d="M55 36 a12 12 0 1 0 0 24 a15 15 0 1 1 0-24Z"
        fill="url(#lg-gold)"
        transform="rotate(-14 55 48)"
      />
      <path d="M50 62 h12 M50 66 h12" stroke="url(#lg-gold)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------- Button ------------------------------- */
type BtnProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "gold" | "ghost" | "emerald" | "danger" | "soft";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  title?: string;
};

export function Button({
  children,
  onClick,
  variant = "gold",
  size = "md",
  className,
  disabled,
  title,
}: BtnProps) {
  const variants: Record<string, string> = {
    gold: "bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 text-night-900 shadow-lg shadow-amber-900/30 hover:brightness-110",
    emerald:
      "bg-gradient-to-b from-emerald-400 to-teal-700 text-white shadow-lg shadow-emerald-900/40 hover:brightness-110",
    danger: "bg-rose-600/90 text-white hover:bg-rose-500",
    ghost: "bg-white/5 text-gold-200 border border-gold-400/25 hover:bg-white/10",
    soft: "bg-white/10 text-emerald-100 hover:bg-white/20",
  };
  const sizes: Record<string, string> = {
    sm: "px-3.5 py-2 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        sfx.tap();
        onClick?.();
      }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-all duration-200 active:scale-[0.97]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </button>
  );
}

/* -------------------------------- Card -------------------------------- */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("glass rounded-2xl", className)}>{children}</div>;
}

/* -------------------------------- Hearts ------------------------------- */
export function Hearts({ lives, max }: { lives: number; max: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "text-lg leading-none transition-all duration-300",
            i < lives ? "scale-100 opacity-100" : "scale-75 opacity-25 grayscale",
          )}
        >
          {i < lives ? "💚" : "🖤"}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------ TimerRing ------------------------------ */
export function TimerRing({ value, total }: { value: number; total: number }) {
  const pct = Math.max(0, Math.min(1, value / total));
  const r = 26;
  const c = 2 * Math.PI * r;
  const danger = pct <= 0.25;
  return (
    <div className="relative h-16 w-16">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={danger ? "#fb7185" : "#e8c368"}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: "stroke-dashoffset 0.3s linear, stroke 0.3s linear" }}
        />
      </svg>
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center font-bold tabular-nums",
          danger ? "text-rose-300" : "text-gold-200",
        )}
      >
        {Math.ceil(value)}
      </div>
    </div>
  );
}

/* ------------------------------- Confetti ------------------------------ */
export function Confetti({ count = 60 }: { count?: number }) {
  const colors = ["#e8c368", "#34d399", "#fdf3d0", "#22d3ee", "#f472b6"];
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[i % colors.length],
            animationDelay: `${Math.random() * 1.2}s`,
            animationDuration: `${2 + Math.random() * 1.6}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------ StatPill ------------------------------ */
export function StatPill({
  icon,
  label,
  value,
  className,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2 rounded-xl bg-black/25 px-3 py-2", className)}>
      <span className="text-lg">{icon}</span>
      <div className="leading-tight">
        <div className="text-[10px] tracking-widest text-emerald-200/60 uppercase">{label}</div>
        <div className="font-semibold text-gold-200 tabular-nums">{value}</div>
      </div>
    </div>
  );
}
