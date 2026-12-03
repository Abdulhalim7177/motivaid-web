'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  Activity,
  BrainCircuit,
  Camera,
  CheckCircle2,
  HeartPulse,
  Watch,
} from 'lucide-react';
import { INTELLIGENCE_PILLARS } from '@/data/content';

type PillarId = (typeof INTELLIGENCE_PILLARS)[number]['id'];

const PILLAR_TABS: { id: PillarId; num: string; label: string; icon: typeof Camera }[] = [
  { id: 'ai-blood-loss', num: '01', label: 'AI Blood-Loss', icon: Camera },
  { id: 'wearables', num: '02', label: 'Wearables Vitals', icon: Watch },
  { id: 'decision-assist', num: '03', label: 'Decision Support', icon: BrainCircuit },
];

export function IntelligenceShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [surface, setSurface] = useState<'drape' | 'pad'>('drape');
  const [shockElevated, setShockElevated] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeId = PILLAR_TABS[activeIndex].id;
  const activePillar =
    INTELLIGENCE_PILLARS.find((p) => p.id === activeId) ?? INTELLIGENCE_PILLARS[0];

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;

      const rect = el.getBoundingClientRect();
      const scrollableDistance = el.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
      setScrollProgress(progress);

      const nextIndex =
        progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateFromScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const selectSlide = (idx: number) => {
    setActiveIndex(idx);
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;

    const scrollableDistance = el.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targets = [0.05, 0.5, 0.92];
    const targetY = sectionTop + scrollableDistance * targets[idx];
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      className="relative bg-white py-20 lg:py-0 lg:h-[290vh]"
    >
      <div className="lg:sticky lg:top-[76px] lg:h-[calc(100vh-76px)] lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-[1160px] w-full mx-auto px-6 sm:px-8">
          {/* Header + Scroll Step Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#B3125A] mb-2.5">
                Built for the delivery room
              </p>
              <h2 className="font-display font-bold text-[clamp(28px,3.8vw,44px)] leading-[1.08] tracking-tight text-slate-900">
                AI blood-loss estimates, wearable vitals, and bedside decision support.
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2.5">
              <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-slate-100 border border-slate-200">
                {PILLAR_TABS.map((tab, idx) => {
                  const Icon = tab.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => selectSlide(idx)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#B3125A] text-white shadow-md shadow-[#B3125A]/30'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Scroll progress indicator (desktop) */}
              <div className="hidden lg:flex items-center gap-3 w-full max-w-[260px]">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                  Scroll · {PILLAR_TABS[activeIndex].num}/03
                </span>
                <div className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#B3125A] transition-[width] duration-150 ease-out"
                    style={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3D Animated Split Stage (fitted cleanly to section viewport) */}
          <div className="stage-3d">
            <div
              key={activeId}
              className="animate-stage-3d grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center rounded-[28px] bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 lg:p-9 shadow-sm"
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
                    <div className="relative rounded-[22px] overflow-hidden border border-slate-800 bg-[#0F172A] shadow-2xl shadow-slate-900/20">
                      <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-slate-900 via-[#1A0A14] to-slate-950 flex items-center justify-center overflow-hidden p-5">
                        <div className="absolute inset-0 dark-grid-pattern opacity-80" />
                        <div className="relative w-full max-w-[330px] h-[175px] rounded-2xl border border-white/15 bg-slate-950/75 flex flex-col items-center justify-center overflow-hidden">
                          <div className="absolute top-2.5 left-2.5 w-5 h-5 border-t-2 border-l-2 border-[#FF4D94] rounded-tl-md" />
                          <div className="absolute top-2.5 right-2.5 w-5 h-5 border-t-2 border-r-2 border-[#FF4D94] rounded-tr-md" />
                          <div className="absolute bottom-2.5 left-2.5 w-5 h-5 border-b-2 border-l-2 border-[#FF4D94] rounded-bl-md" />
                          <div className="absolute bottom-2.5 right-2.5 w-5 h-5 border-b-2 border-r-2 border-[#FF4D94] rounded-br-md" />

                          <div
                            className={`rounded-[44%_56%_50%_50%/48%_42%_58%_52%] bg-gradient-to-br from-[#FF4D94]/50 via-[#D6246E]/65 to-[#B3125A]/80 border-2 border-[#FFC2DB]/80 shadow-[0_0_40px_rgba(255,77,148,0.5)] transition-all duration-500 flex items-center justify-center ${
                              surface === 'drape' ? 'w-34 h-22' : 'w-24 h-16'
                            }`}
                          >
                            <span className="font-display font-bold text-sm text-white drop-shadow">
                              {surface === 'drape' ? '540 mL' : '310 mL'}
                            </span>
                          </div>

                          <div className="pointer-events-none absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-[#FF8FB8] to-transparent top-1/2 animate-pulse" />

                          <div className="absolute bottom-2.5 inset-x-4 flex items-center justify-between text-[10.5px] font-medium text-slate-300">
                            <span>On-device camera scan</span>
                            <span>Prototype</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-[10.5px] uppercase tracking-wider text-[#FF8FB8] font-semibold">
                            Estimated Blood Loss
                          </span>
                          <div className="font-display font-bold text-xl text-white tabular-nums">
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
                    <div className="relative rounded-[22px] overflow-hidden border border-slate-800 bg-[#0F172A] shadow-2xl shadow-slate-900/20">
                      <img
                        src="/images/wearable-vitals.jpg"
                        alt="MotivAid maternal wearable streaming heart rate, SpO2, and Shock Index"
                        className="w-full aspect-[16/10] object-cover block"
                      />
                      <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-5">
                          <div>
                            <span className="text-[10.5px] uppercase tracking-wider text-slate-400">HR</span>
                            <div className="font-display font-bold text-lg text-white tabular-nums">
                              {shockElevated ? '112' : '82'}{' '}
                              <span className="text-xs font-normal text-[#FF8FB8]">bpm</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-[10.5px] uppercase tracking-wider text-slate-400">BP</span>
                            <div className="font-display font-bold text-lg text-white tabular-nums">
                              {shockElevated ? '96/62' : '118/76'}
                            </div>
                          </div>
                          <div>
                            <span className="text-[10.5px] uppercase tracking-wider text-slate-400">
                              Shock Index
                            </span>
                            <div className="font-display font-bold text-lg text-[#FF4D94] tabular-nums">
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
                    <div className="rounded-[22px] border border-slate-800 bg-[#0F172A] p-6 flex flex-col gap-4 text-white shadow-2xl shadow-slate-900/20">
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
                            className="rounded-2xl bg-slate-900 border border-slate-800 p-3 text-center"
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
              <div className="lg:col-span-6 flex flex-col gap-3.5">
                <span className="inline-flex w-fit items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#B3125A] text-white">
                  {PILLAR_TABS[activeIndex].num} · {activePillar.tag}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 leading-tight">
                  {activePillar.title}
                </h3>
                <p className="text-[15px] text-slate-600 leading-relaxed">{activePillar.summary}</p>
                <ul className="mt-1 flex flex-col gap-2.5">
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
        </div>
      </div>
    </section>
  );
}
