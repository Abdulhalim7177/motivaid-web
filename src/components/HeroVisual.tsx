'use client';

import { useEffect, useState } from 'react';
import { Check, Mic, Play, RotateCcw, Sparkles, WifiOff } from 'lucide-react';
import { EMOTIVE_STEPS } from '@/data/content';

function formatCountdown(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export function HeroVisual() {
  const [interactive, setInteractive] = useState(false);
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EMOTIVE_STEPS.map((s) => [s.id, s.defaultDone]))
  );
  const [secondsLeft, setSecondsLeft] = useState(12 * 60 + 48);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const doneCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((doneCount / EMOTIVE_STEPS.length) * 100);

  return (
    <div className="relative flex flex-col items-center w-full max-w-[420px]">
      {!interactive ? (
        <div className="relative w-full flex flex-col items-center">
          <div className="relative w-full max-w-[356px] rounded-[36px] overflow-hidden border border-slate-200 shadow-[0_32px_70px_-24px_rgba(15,23,42,0.28)] animate-float-gentle bg-[#1A0A14]">
            <img
              src="/images/hero-app.jpg"
              alt="MotivAid mobile app showing 15-minute WHO E-MOTIVE countdown and voice-guided clinical checklist"
              className="w-full h-auto block object-cover"
            />
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg absolute -right-4 top-10 text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-[#FF4D94] animate-pulse" />
            <Mic className="w-3.5 h-3.5 text-[#D6246E]" />
            Voice guidance
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg absolute -left-5 bottom-16 text-xs font-semibold text-slate-800">
            <WifiOff className="w-3.5 h-3.5 text-[#D6246E]" />
            Works offline
          </div>
        </div>
      ) : (
        <div className="relative w-[320px] rounded-[42px] bg-[#0F172A] p-3 border border-slate-800 shadow-2xl">
          <div className="rounded-[32px] bg-slate-900 p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FF8FB8]">
                <span className="w-2 h-2 rounded-full bg-[#FF4D94] animate-pulse" />
                Live E-MOTIVE
              </span>
              <button
                type="button"
                onClick={() => {
                  setCompleted(Object.fromEntries(EMOTIVE_STEPS.map((s) => [s.id, s.defaultDone])));
                  setSecondsLeft(12 * 60 + 48);
                }}
                aria-label="Reset timer"
                className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="font-display font-bold text-5xl text-white leading-none tabular-nums">
              {formatCountdown(secondsLeft)}
            </div>

            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-rose-gradient transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="flex justify-between text-xs text-slate-300">
              <span>
                {doneCount} of {EMOTIVE_STEPS.length} done
              </span>
              <span className="text-[#FF8FB8] font-semibold">{pct}%</span>
            </div>

            <div className="flex flex-col gap-1.5">
              {EMOTIVE_STEPS.map((step) => {
                const isDone = !!completed[step.id];
                return (
                  <button
                    key={step.id}
                    type="button"
                    aria-pressed={isDone}
                    onClick={() => setCompleted((prev) => ({ ...prev, [step.id]: !prev[step.id] }))}
                    className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isDone
                        ? 'bg-[#FF4D94]/18 border-[#FF4D94]'
                        : 'bg-slate-800/70 border-slate-700 hover:border-[#FF8FB8]'
                    }`}
                  >
                    <span
                      className={`flex-none w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                        isDone
                          ? 'bg-rose-gradient border-transparent text-[#2A0A1B]'
                          : 'border-slate-500 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-white leading-tight">
                        {step.title}
                      </span>
                      <span className="block text-[11px] text-slate-400 truncate">
                        {step.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setInteractive((prev) => !prev)}
        className="relative z-10 mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#2A0A1B] bg-rose-gradient shadow-[0_10px_24px_-8px_rgba(255,77,148,0.8)] hover:opacity-95 transition-all cursor-pointer"
      >
        {interactive ? (
          <>
            <Sparkles className="w-3.5 h-3.5" />
            Back to Studio View
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current" />
            Try Interactive E-MOTIVE Demo
          </>
        )}
      </button>
    </div>
  );
}
