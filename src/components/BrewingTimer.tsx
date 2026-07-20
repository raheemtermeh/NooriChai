"use client";

import { useEffect, useMemo, useState } from "react";

const PRESETS = [
  { label: "۷ دقیقه", seconds: 7 * 60 },
  { label: "۸ دقیقه", seconds: 8 * 60 },
  { label: "۱۰ دقیقه", seconds: 10 * 60 },
] as const;

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  const mm = m.toString().padStart(2, "0");
  const ss = s.toString().padStart(2, "0");
  return `${mm}:${ss}`.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]!);
}

export function BrewingTimer() {
  const [selected, setSelected] = useState(PRESETS[1].seconds);
  const [remaining, setRemaining] = useState(PRESETS[1].seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setRemaining((v) => v - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, remaining]);

  const progress = useMemo(() => {
    return Math.max(0, Math.min(100, ((selected - remaining) / selected) * 100));
  }, [remaining, selected]);

  function choose(seconds: number) {
    setSelected(seconds);
    setRemaining(seconds);
    setRunning(false);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-tea-gold/35 bg-tea-cream-soft p-6 md:p-8">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.seconds}
            type="button"
            onClick={() => choose(preset.seconds)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              selected === preset.seconds
                ? "bg-tea-red text-tea-cream"
                : "border border-tea-gold/40 text-tea-muted hover:border-tea-red hover:text-tea-red"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mt-8 flex h-44 w-44 items-center justify-center">
        <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            className="text-tea-cream-dark"
            strokeWidth="6"
          />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            className="text-tea-gold"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 52}`}
            strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress / 100)}`}
            style={{ transition: "stroke-dashoffset 0.4s linear" }}
          />
        </svg>
        <div className="relative text-center">
          <p className="font-display text-4xl tracking-wide text-tea-red">
            {formatTime(remaining)}
          </p>
          <p className="mt-1 text-xs text-tea-muted">
            {remaining === 0 ? "زمان دم تمام شد" : "زمان باقی‌مانده"}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
          disabled={remaining === 0}
          className="rounded-full bg-tea-red px-6 py-2.5 text-sm text-tea-cream transition hover:bg-tea-red-deep disabled:opacity-50"
        >
          {running ? "توقف" : "شروع تایمر"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRemaining(selected);
            setRunning(false);
          }}
          className="rounded-full border border-tea-gold/50 px-6 py-2.5 text-sm text-tea-red transition hover:bg-tea-cream-dark/50"
        >
          ریست
        </button>
      </div>
    </div>
  );
}
