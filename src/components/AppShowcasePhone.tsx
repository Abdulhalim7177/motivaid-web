'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  Camera,
  Check,
  GraduationCap,
  Mic,
  Plus,
  RotateCcw,
  ScanLine,
  Users,
  WifiOff,
} from 'lucide-react';
import { EMOTIVE_STEPS } from '@/data/content';

type ScreenTab = 'dashboard' | 'emotive' | 'vision';

function formatCountdown(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export function AppShowcasePhone() {
  const [activeTab, setActiveTab] = useState<ScreenTab>('emotive');
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EMOTIVE_STEPS.map((step) => [step.id, step.defaultDone]))
  );
  const [secondsLeft, setSecondsLeft] = useState(12 * 60 + 48);
  const [lastLogged, setLastLogged] = useState('Oxytocic drug logged · 02:12 elapsed');
  const [surface, setSurface] = useState<'drape' | 'pad'>('drape');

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
        nextVal ? `${title} logged · ${formatCountdown(elapsed)}` : `${title} unchecked`
      );
      return { ...prev, [id]: nextVal };
    });
  };

  const resetDemo = () => {
    setCompleted(Object.fromEntries(EMOTIVE_STEPS.map((step) => [step.id, step.defaultDone])));
    setSecondsLeft(12 * 60 + 48);
    setLastLogged('Timer reset · Ready for bedside response');
  };

  return (
    <div className="relative flex flex-col items-center w-full max-w-[380px]">
      {/* Ambient mobile brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#D946EF]/25 via-[#A855F7]/20 to-[#F43F5E]/20 blur-3xl animate-pulse-soft"
      />

      {/* Interactive Mode Switcher */}
      <div className="relative z-10 inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-md shadow-slate-900/5 mb-5">
        {[
          { id: 'dashboard', label: 'Ward Home' },
          { id: 'emotive', label: 'E-MOTIVE' },
          { id: 'vision', label: 'AI Vision' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as ScreenTab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-brand-gradient text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Phone Frame */}
      <div className="relative z-10 w-[324px] rounded-[46px] bg-[#0F172A] p-3 border-[3px] border-slate-800 shadow-[0_36px_70px_-20px_rgba(126,34,206,0.38)] animate-float-slow">
        {/* Top notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#0F172A] rounded-b-2xl z-20" />

        {/* Screen surface */}
        <div className="rounded-[35px] bg-[#F8FAFC] overflow-hidden min-h-[552px] flex flex-col">
          {/* Status bar */}
          <div className="px-6 pt-3.5 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>9:41</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              <WifiOff className="w-2.5 h-2.5" />
              Offline Ready
            </span>
          </div>

          {/* TAB 1: WARD DASHBOARD (Mirrors actual MotivAid Mobile App) */}
          {activeTab === 'dashboard' && (
            <div className="px-4 pb-5 pt-1 flex-1 flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-base text-slate-900 leading-tight">
                    Hello, Amina
                  </p>
                  <p className="text-[11.5px] text-slate-500">Midwife · Kano Specialist Ward</p>
                </div>
                <img
                  src="/images/icon.png"
                  alt="MotivAid"
                  width={34}
                  height={34}
                  className="w-8 h-8 rounded-xl shadow-sm"
                />
              </div>

              {/* Signature Purple-Fuchsia Active Cases Card */}
              <div className="rounded-2xl bg-brand-gradient p-4 text-white shadow-lg shadow-fuchsia-500/25">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-white/85">Active Cases</p>
                    <p className="font-display font-extrabold text-3xl leading-tight mt-0.5">3</p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-white/15 backdrop-blur-sm py-2 px-3 text-center">
                    <p className="font-display font-bold text-lg leading-none">2</p>
                    <p className="text-[10.5px] text-white/90 mt-1">High Risk</p>
                  </div>
                  <div className="rounded-xl bg-white/15 backdrop-blur-sm py-2 px-3 text-center">
                    <p className="font-display font-bold text-lg leading-none">1</p>
                    <p className="text-[10.5px] text-white/90 mt-1">Low Risk</p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('emotive')}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#F43F5E] text-white font-semibold text-xs shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Case
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('vision')}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white border border-purple-200 text-[#7E22CE] font-semibold text-xs hover:bg-purple-50 transition-colors cursor-pointer"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  AI / Training
                </button>
              </div>

              {/* Recent Cases */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-xs text-slate-900">Recent Cases</span>
                  <span className="text-[11px] font-semibold text-[#C026D3]">View All</span>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-3 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-xs text-slate-900">Hauwa Ibrahim</p>
                      <p className="text-[10.5px] text-slate-500">29 yrs · G3P2 · Started 12m ago</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                      High Risk
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('emotive')}
                      className="py-1.5 rounded-lg bg-rose-50 text-rose-600 font-semibold text-[11px] hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      Open E-MOTIVE
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('vision')}
                      className="py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-[11px] hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      Estimate Blood
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-3 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-xs text-slate-900">Zainab Musa</p>
                      <p className="text-[10.5px] text-slate-500">24 yrs · G2P1 · Vitals stable</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Low Risk
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LIVE E-MOTIVE RESPONSE */}
          {activeTab === 'emotive' && (
            <div className="px-4 pb-4 pt-1 flex-1 flex flex-col gap-2.5 bg-[#0F172A] text-white">
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-[#F43F5E]">
                  <span className="w-2 h-2 rounded-full bg-[#F43F5E] animate-ping" />
                  PPH Active Response
                </div>
                <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#D946EF]/20 text-[#F0ABFC] border border-[#D946EF]/40">
                  <Mic className="w-3 h-3" />
                  Voice Guided
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display font-extrabold text-[44px] leading-none tabular-nums tracking-tight">
                    {formatCountdown(secondsLeft)}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    left in 15-minute WHO E-MOTIVE window
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetDemo}
                  aria-label="Reset timer"
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-gradient transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                  <span>
                    {doneCount}/{EMOTIVE_STEPS.length} bundle steps
                  </span>
                  <span className="text-[#E879F9] font-semibold">{pct}% complete</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                {EMOTIVE_STEPS.map((step) => {
                  const isDone = !!completed[step.id];
                  return (
                    <button
                      key={step.id}
                      type="button"
                      aria-pressed={isDone}
                      onClick={() => toggleStep(step.id, step.title)}
                      className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                        isDone
                          ? 'bg-[#D946EF]/15 border-[#D946EF]/70'
                          : 'bg-slate-800/70 border-slate-700/80 hover:border-slate-500'
                      }`}
                    >
                      <span
                        className={`flex-none w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                          isDone
                            ? 'bg-brand-gradient border-transparent text-white'
                            : 'border-slate-500 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12.5px] font-semibold text-white leading-tight">
                          {step.title}
                        </span>
                        <span className="block text-[10.5px] text-slate-400 leading-tight mt-0.5 truncate">
                          {step.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-auto pt-2 border-t border-slate-800 text-[10.5px] text-slate-400 truncate">
                {lastLogged}
              </div>
            </div>
          )}

          {/* TAB 3: AI BLOOD-LOSS ESTIMATION PROTOTYPE */}
          {activeTab === 'vision' && (
            <div className="px-4 pb-5 pt-1 flex-1 flex flex-col gap-3 bg-[#0F172A] text-white">
              <div className="flex items-center justify-between pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400">
                  <Camera className="w-3.5 h-3.5" />
                  AI Blood-Loss Vision
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Research Prototype
                </span>
              </div>

              {/* Simulated camera viewfinder */}
              <div className="relative rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-4 h-44 flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute inset-3 border-2 border-dashed border-cyan-400/50 rounded-xl pointer-events-none" />
                <div className="w-24 h-20 rounded-full bg-gradient-to-br from-[#F43F5E]/80 to-[#BE123C]/90 blur-[2px] flex items-center justify-center shadow-lg shadow-rose-500/30">
                  <ScanLine className="w-7 h-7 text-white/90 animate-pulse" />
                </div>
                <span className="mt-2.5 text-[11px] font-medium text-cyan-300">
                  On-device TFLite segmentation active
                </span>
              </div>

              {/* Surface toggle */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSurface('drape')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    surface === 'drape'
                      ? 'bg-brand-gradient border-transparent text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  Calibrated Drape
                </button>
                <button
                  type="button"
                  onClick={() => setSurface('pad')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    surface === 'pad'
                      ? 'bg-brand-gradient border-transparent text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  Surgical Pad
                </button>
              </div>

              {/* Estimated output card */}
              <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                      Estimated Loss
                    </p>
                    <p className="font-display font-extrabold text-3xl text-white mt-0.5 tabular-nums">
                      {surface === 'drape' ? '540 mL' : '310 mL'}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      surface === 'drape'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    <Activity className="w-3 h-3" />
                    {surface === 'drape' ? 'PPH Threshold' : 'Monitor Closely'}
                  </span>
                </div>
                <p className="mt-2 text-[10.5px] text-slate-400 leading-relaxed">
                  Trained on ~500 lab images. Gated as prototype pending ethics-approved clinical validation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="relative z-10 mt-4 text-xs font-medium text-slate-500 text-center">
        Interactive MotivAid Preview · Switch modes or tap E-MOTIVE steps above
      </p>
    </div>
  );
}
