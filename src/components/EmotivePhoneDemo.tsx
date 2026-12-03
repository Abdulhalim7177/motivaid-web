'use client';

import { useEffect, useState } from 'react';
import { Check, Mic, RotateCcw } from 'lucide-react';
import { EMOTIVE_STEPS } from '@/data/content';

function formatCountdown(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export function EmotivePhoneDemo() {
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EMOTIVE_STEPS.map((step) => [step.id, step.defaultDone]))
  );
  const [secondsLeft, setSecondsLeft] = useState(12 * 60 + 48);
  const [lastLogged, setLastLogged] = useState<string>('Oxytocic drug logged · 02:12 elapsed');

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const doneCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((doneCount / EMOTIVE_STEPS.length) * 100);

  const toggleStep = (id: string, title: string) => {
    setCompleted((prev) => {
      const nextVal = !prev[id];
      const elapsed = 15 * 60 - secondsLeft;
      setLastLogged(
        nextVal
          ? `${title} logged · ${formatCountdown(elapsed)} elapsed`
          : `${title} unchecked`
      );
      return { ...prev, [id]: nextVal };
    });
  };

  const resetDemo = () => {
    setCompleted(Object.fromEntries(EMOTIVE_STEPS.map((step) => [step.id, step.defaultDone])));
    setSecondsLeft(12 * 60 + 48);
    setLastLogged('Demo reset · Ready for bedside response');
  };

  return (
    <div className="relative flex flex-col items-center gap-4 w-full max-w-[380px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[390px] sm:w-[460px] h-[390px] sm:h-[460px] rounded-full border border-[#FF8FB8]/25 animate-ring-1"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-1/2 left-1/2 w-[560px] h-[560px] rounded-full border border-[#FF8FB8]/12 animate-ring-2"
      />

      <div className="relative w-[316px] rounded-[46px] bg-[#0E050B] p-3 border border-[#6B3350] shadow-[0_40px_80px_-30px_rgba(255,77,148,0.55)] animate-float-phone">
        <div className="rounded-[36px] bg-gradient-to-b from-[#3A1530] to-[#2A1022] px-5 pt-6 pb-5 flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase font-semibold text-[#FF8FB8]">
              <span className="w-2 h-2 rounded-full bg-[#FF4D94] animate-pulse" />
              Active response
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FF4D94]/15 text-[#FFC2DB] border border-[#FF4D94]/30">
              <Mic className="w-3 h-3 text-[#FF8FB8]" />
              Voice on
            </div>
          </div>

          <div className="flex items-baseline justify-between">
            <div
              className="font-display font-bold text-[58px] leading-none text-white tabular-nums"
              aria-live="off"
            >
              {formatCountdown(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={resetDemo}
              title="Reset interactive demo"
              className="p-2 rounded-full text-[#C79DB2] hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Reset interactive demo"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[13.5px] text-[#E3BFD0] -mt-2">left in the 15-minute E-MOTIVE window</p>

          <div className="h-[7px] rounded-full bg-[#4A2339] overflow-hidden" aria-hidden="true">
            <div
              className="h-full rounded-full bg-grad-pink transition-all duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[13px] text-[#E3BFD0]" aria-live="polite">
            <span>
              {doneCount} of {EMOTIVE_STEPS.length} steps done
            </span>
            <span className="text-[#FF8FB8] font-medium">{pct}%</span>
          </div>

          <div className="flex flex-col gap-2">
            {EMOTIVE_STEPS.map((step) => {
              const isDone = !!completed[step.id];
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggleStep(step.id, step.title)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-[14px] border text-left transition-all duration-200 cursor-pointer hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC2DB] ${
                    isDone
                      ? 'bg-[#FF4D94]/18 border-[#FF4D94]'
                      : 'bg-transparent border-[#5A2B45] hover:border-[#FF8FB8]'
                  }`}
                >
                  <span
                    className={`flex-none w-[22px] h-[22px] rounded-[7px] border-2 flex items-center justify-center transition-all ${
                      isDone
                        ? 'bg-grad-pink border-transparent text-[#1A0A14]'
                        : 'border-[#8A4A6B] text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-semibold text-[#FCEFF5] leading-tight">
                      {step.title}
                    </span>
                    <span className="block text-[11.5px] text-[#C79DB2] leading-tight mt-0.5">
                      {step.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-[11.5px] text-[#C79DB2] border-t border-[#4A2339] pt-2.5 truncate">
            {lastLogged}
          </div>
        </div>
      </div>

      <p className="relative text-sm text-[#C79DB2] text-center">
        Interactive preview · Tap any step to test the timestamped log.
      </p>
    </div>
  );
}
