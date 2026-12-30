let ctx: AudioContext | null = null;
let enabled = true;

export function setSoundEnabled(v: boolean) {
  enabled = v;
}

function ac(): AudioContext | null {
  if (!enabled) return null;
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

type ToneOpts = {
  freq: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
  slideTo?: number;
};

function tone({ freq, dur, type = "sine", gain = 0.14, delay = 0, slideTo }: ToneOpts) {
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  tap() {
    tone({ freq: 520, dur: 0.08, type: "triangle", gain: 0.08 });
  },
  select() {
    tone({ freq: 660, dur: 0.1, type: "triangle", gain: 0.09 });
  },
  correct() {
    // uplifting major arpeggio (C-E-G-C)
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone({ freq: f, dur: 0.16, type: "sine", gain: 0.13, delay: i * 0.07 }),
    );
  },
  wrong() {
    tone({ freq: 200, dur: 0.28, type: "sawtooth", gain: 0.1, slideTo: 90 });
    tone({ freq: 140, dur: 0.3, type: "square", gain: 0.06, delay: 0.05 });
  },
  tick() {
    tone({ freq: 1000, dur: 0.05, type: "square", gain: 0.05 });
  },
  lifeline() {
    [440, 587.33, 880].forEach((f, i) => tone({ freq: f, dur: 0.12, type: "triangle", gain: 0.09, delay: i * 0.06 }));
  },
  streak(level: number) {
    const base = 700 + Math.min(level, 6) * 90;
    [base, base * 1.25, base * 1.5].forEach((f, i) =>
      tone({ freq: f, dur: 0.13, type: "sine", gain: 0.11, delay: i * 0.06 }),
    );
  },
  finish() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      tone({ freq: f, dur: 0.3, type: "sine", gain: 0.12, delay: i * 0.11 }),
    );
  },
  gameOver() {
    [440, 392, 349.23, 261.63].forEach((f, i) =>
      tone({ freq: f, dur: 0.32, type: "triangle", gain: 0.11, delay: i * 0.16 }),
    );
  },
};
