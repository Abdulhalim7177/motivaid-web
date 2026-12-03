'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import {
  Activity,
  BrainCircuit,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Pause,
  Play,
  Watch,
} from 'lucide-react';
import { INTELLIGENCE_PILLARS } from '@/data/content';

type PillarId = (typeof INTELLIGENCE_PILLARS)[number]['id'];

const PILLAR_TABS: { id: PillarId; num: string; label: string; icon: typeof Camera }[] = [
  { id: 'ai-blood-loss', num: '01', label: 'AI Blood-Loss', icon: Camera },
  { id: 'wearables', num: '02', label: 'Wearables Vitals', icon: Watch },
  { id: 'decision-assist', num: '03', label: 'Decision Support', icon: BrainCircuit },
];

const AUTO_CYCLE_MS = 6000;

export function IntelligenceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [surface, setSurface] = useState<'drape' | 'pad'>('drape');
  const [shockElevated, setShockElevated] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeId = PILLAR_TABS[activeIndex].id;
  const activePillar =
    INTELLIGENCE_PILLARS.find((p) => p.id === activeId) ?? INTELLIGENCE_PILLARS[0];

  useEffect(() => {
    if (isPaused || isHovering) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLAR_TABS.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [isPaused, isHovering, activeIndex]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 9, ry: x * 9 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + PILLAR_TABS.length) % PILLAR_TABS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % PILLAR_TABS.length);

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        resetTilt();
      }}
    >
      {/* Top Controls: Animated Pill Tabs + Prev/Next/Pause */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-slate-100 border border-slate-200">
          {PILLAR_TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#B3125A] text-white shadow-md shadow-[#B3125A]/30'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
                {isActive && !isPaused && !isHovering && (
                  <span
                    key={`prog-${activeIndex}`}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/45 animate-progress-fill"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#B3125A] hover:text-[#B3125A] transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous feature"
            className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#B3125A] hover:text-[#B3125A] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next feature"
            className="p-2.5 rounded-full bg-[#B3125A] text-white hover:bg-[#960E4B] transition-colors cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Animated Split Stage */}
      <div className="stage-3d">
        <div
          key={activeId}
          className="animate-stage-3d grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-[30px] bg-[#F8FAFC] border border-slate-200 p-6 sm:p-10 shadow-sm"
        >
          {/* 3D Interactive Visual Stage */}
          <div
            className="lg:col-span-6 stage-3d"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
          >
            <div
              className="transition-transform duration-200 ease-out will-change-transform"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {activeId === 'ai-blood-loss' && (
                <div className="relative rounded-[24px] overflow-hidden border border-slate-800 bg-[#0F172A] shadow-2xl shadow-slate-900/25">
                  <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-slate-900 via-[#1A0A14] to-slate-950 flex items-center justify-center overflow-hidden p-6">
                    <div className="absolute inset-0 dark-grid-pattern opacity-80" />
                    <div className="relative w-full max-w-[340px] h-[190px] rounded-2xl border border-white/15 bg-slate-950/75 flex flex-col items-center justify-center overflow-hidden">
                      <div className="absolute top-2.5 left-2.5 w-5 h-5 border-t-2 border-l-2 border-[#FF4D94] rounded-tl-md" />
                      <div className="absolute top-2.5 right-2.5 w-5 h-5 border-t-2 border-r-2 border-[#FF4D94] rounded-tr-md" />
                      <div className="absolute bottom-2.5 left-2.5 w-5 h-5 border-b-2 border-l-2 border-[#FF4D94] rounded-bl-md" />
                      <div className="absolute bottom-2.5 right-2.5 w-5 h-5 border-b-2 border-r-2 border-[#FF4D94] rounded-br-md" />

                      <div
                        className={`rounded-[44%_56%_50%_50%/48%_42%_58%_52%] bg-gradient-to-br from-[#FF4D94]/50 via-[#D6246E]/65 to-[#B3125A]/80 border-2 border-[#FFC2DB]/80 shadow-[0_0_40px_rgba(255,77,148,0.5)] transition-all duration-500 flex items-center justify-center ${
                          surface === 'drape' ? 'w-36 h-24' : 'w-24 h-16'
                        }`}
                      >
                        <span className="font-display font-bold text-sm text-white drop-shadow">
                          {surface === 'drape' ? '540 mL' : '310 mL'}
                        </span>
                      </div>

                      <div className="pointer-events-none absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-[#FF8FB8] to-transparent top-1/2 animate-pulse" />

                      <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-[10.5px] font-medium text-slate-300">
                        <span>On-device camera scan</span>
                        <span>Prototype</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#FF8FB8] font-semibold">
                        Estimated Blood Loss
                      </span>
                      <div className="font-display font-bold text-2xl text-white tabular-nums">
                        {surface === 'drape' ? '540 mL · PPH Alert' : '310 mL · Monitor'}
                      </div>
                    </div>
                    <div className="inline-flex rounded-full bg-slate-900 p-1 border border-slate-700">
                      <button
                        type="button"
                        onClick={() => setSurface('drape')}
                        className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          surface === 'drape'
                            ? 'bg-[#B3125A] text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Drape
                      </button>
                      <button
                        type="button"
                        onClick={() => setSurface('pad')}
                        className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          surface === 'pad'
                            ? 'bg-[#B3125A] text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Pad
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeId === 'wearables' && (
                <div className="relative rounded-[24px] overflow-hidden border border-slate-800 bg-[#0F172A] shadow-2xl shadow-slate-900/25">
                  <img
                    src="/images/wearable-vitals.jpg"
                    alt="MotivAid maternal wearable streaming heart rate, SpO2, and Shock Index"
                    className="w-full aspect-[16/10] object-cover block"
                  />
                  <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-5">
                      <div>
                        <span className="text-[10.5px] uppercase tracking-wider text-slate-400">HR</span>
                        <div className="font-display font-bold text-xl text-white tabular-nums">
                          {shockElevated ? '112' : '82'}{' '}
                          <span className="text-xs font-normal text-[#FF8FB8]">bpm</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[10.5px] uppercase tracking-wider text-slate-400">BP</span>
                        <div className="font-display font-bold text-xl text-white tabular-nums">
                          {shockElevated ? '96/62' : '118/76'}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10.5px] uppercase tracking-wider text-slate-400">
                          Shock Index
                        </span>
                        <div className="font-display font-bold text-xl text-[#FF4D94] tabular-nums">
                          {shockElevated ? '1.16' : '0.69'}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShockElevated((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold btn-rose-solid cursor-pointer"
                    >
                      <HeartPulse className="w-3.5 h-3.5" />
                      {shockElevated ? 'Simulate Normal' : 'Simulate Alert'}
                    </button>
                  </div>
                </div>
              )}

              {activeId === 'decision-assist' && (
                <div className="rounded-[24px] border border-slate-800 bg-[#0F172A] p-6 sm:p-7 flex flex-col gap-4 text-white shadow-2xl shadow-slate-900/25">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF8FB8]">
                      <Activity className="w-4 h-4 text-[#FF4D94]" />
                      Bedside Decision Support
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#B3125A] text-white">
                      WHO E-MOTIVE
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'Risk Tier', value: 'High' },
                      { label: 'Blood Loss', value: '540 mL' },
                      { label: 'Shock Index', value: '1.16' },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl bg-slate-900 border border-slate-800 p-3.5 text-center"
                      >
                        <p className="text-[11px] text-slate-400">{metric.label}</p>
                        <p className="font-display font-bold text-lg text-white mt-0.5">{metric.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#B3125A]/20 border border-[#FF4D94]/40 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8FB8] mb-1">
                      Recommended Next Action (Spoken Aloud)
                    </p>
                    <p className="text-sm text-white font-medium leading-relaxed">
                      &ldquo;Haemorrhage confirmed. Start 15-minute E-MOTIVE bundle: uterine massage, 10 IU oxytocin, 1g tranexamic acid, IV fluids, and check the 4 Ts.&rdquo;
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {['Tone', 'Trauma', 'Tissue', 'Thrombin'].map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-200"
                      >
                        4 Ts · {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Copy Stage */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#B3125A] text-white">
                {PILLAR_TABS[activeIndex].num} · {activePillar.tag}
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 leading-tight">
              {activePillar.title}
            </h3>
            <p className="text-[15.5px] text-slate-600 leading-relaxed">{activePillar.summary}</p>
            <ul className="mt-2 flex flex-col gap-3">
              {activePillar.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#B3125A] flex-none mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Slide Dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {PILLAR_TABS.map((tab, idx) => (
          <button
            key={tab.id}
            type="button"
            aria-label={`Show ${tab.label}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex ? 'w-8 bg-[#B3125A]' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
