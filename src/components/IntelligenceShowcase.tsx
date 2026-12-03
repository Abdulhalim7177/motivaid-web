'use client';

import { useState } from 'react';
import { Activity, BrainCircuit, Camera, CheckCircle2, HeartPulse, Watch } from 'lucide-react';
import { INTELLIGENCE_PILLARS } from '@/data/content';

type PillarId = (typeof INTELLIGENCE_PILLARS)[number]['id'];

const PILLAR_TABS: { id: PillarId; label: string; icon: typeof Camera }[] = [
  { id: 'ai-blood-loss', label: 'AI Blood-Loss', icon: Camera },
  { id: 'wearables', label: 'Wearables Vitals', icon: Watch },
  { id: 'decision-assist', label: 'Decision Assist', icon: BrainCircuit },
];

export function IntelligenceShowcase() {
  const [activeId, setActiveId] = useState<PillarId>('ai-blood-loss');
  const [surface, setSurface] = useState<'drape' | 'pad'>('drape');
  const [shockElevated, setShockElevated] = useState(true);

  const activePillar =
    INTELLIGENCE_PILLARS.find((p) => p.id === activeId) ?? INTELLIGENCE_PILLARS[0];

  return (
    <div className="mt-12">
      {/* Minimal pill tab switcher */}
      <div className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#26101E] border border-[#4A2339] mb-10">
        {PILLAR_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-rose-gradient text-[#2A0A1B] shadow-[0_8px_24px_-6px_rgba(255,77,148,0.8)]'
                  : 'text-[#E3BFD0] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-[32px] glass-plum p-6 sm:p-10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)]">
        {/* Visual Stage */}
        <div className="lg:col-span-6">
          {activeId === 'ai-blood-loss' && (
            <div className="relative rounded-[24px] overflow-hidden border border-[#6B3350] bg-[#140710]">
              {/* Animated on-device AI segmentation scanner */}
              <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#2B1022] via-[#1A0A14] to-[#12060E] flex items-center justify-center overflow-hidden p-6">
                <div className="absolute inset-0 plum-grid opacity-70" />
                {/* Corner viewfinder brackets */}
                <div className="relative w-full max-w-[340px] h-[190px] rounded-2xl border border-[#FF8FB8]/30 bg-[#1A0A14]/60 flex flex-col items-center justify-center overflow-hidden">
                  <div className="absolute top-2.5 left-2.5 w-5 h-5 border-t-2 border-l-2 border-[#FF4D94] rounded-tl-md" />
                  <div className="absolute top-2.5 right-2.5 w-5 h-5 border-t-2 border-r-2 border-[#FF4D94] rounded-tr-md" />
                  <div className="absolute bottom-2.5 left-2.5 w-5 h-5 border-b-2 border-l-2 border-[#FF4D94] rounded-bl-md" />
                  <div className="absolute bottom-2.5 right-2.5 w-5 h-5 border-b-2 border-r-2 border-[#FF4D94] rounded-br-md" />

                  {/* Glowing neural segmentation contour */}
                  <div
                    className={`rounded-[44%_56%_50%_50%/48%_42%_58%_52%] bg-gradient-to-br from-[#FF4D94]/50 via-[#D6246E]/60 to-[#B3125A]/70 border-2 border-[#FFC2DB]/80 shadow-[0_0_45px_rgba(255,77,148,0.55)] transition-all duration-500 flex items-center justify-center ${
                      surface === 'drape' ? 'w-36 h-24' : 'w-24 h-16'
                    }`}
                  >
                    <span className="font-display font-bold text-sm text-white drop-shadow">
                      {surface === 'drape' ? '540 mL' : '310 mL'}
                    </span>
                  </div>

                  {/* Animated scan line */}
                  <div className="pointer-events-none absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-[#FF8FB8] to-transparent top-1/2 animate-pulse" />

                  <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-[10.5px] font-medium text-[#FFC2DB]">
                    <span>TFLite Seg + Reg · On-Device</span>
                    <span>94% mask conf.</span>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-[#1A0A14]/92 border-t border-[#4A2339] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#FF8FB8] font-semibold">
                    Simulated TFLite Readout
                  </span>
                  <div className="font-display font-bold text-2xl text-white tabular-nums">
                    {surface === 'drape' ? '540 mL · PPH Alert' : '310 mL · Monitor'}
                  </div>
                </div>
                <div className="inline-flex rounded-full bg-[#26101E] p-1 border border-[#4A2339]">
                  <button
                    type="button"
                    onClick={() => setSurface('drape')}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      surface === 'drape'
                        ? 'bg-rose-gradient text-[#2A0A1B]'
                        : 'text-[#C79DB2] hover:text-white'
                    }`}
                  >
                    Drape
                  </button>
                  <button
                    type="button"
                    onClick={() => setSurface('pad')}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      surface === 'pad'
                        ? 'bg-rose-gradient text-[#2A0A1B]'
                        : 'text-[#C79DB2] hover:text-white'
                    }`}
                  >
                    Pad
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeId === 'wearables' && (
            <div className="relative rounded-[24px] overflow-hidden border border-[#6B3350] bg-[#140710]">
              <img
                src="/images/wearable-vitals.jpg"
                alt="MotivAid BLE maternal wearable streaming heart rate, SpO2, and Shock Index"
                className="w-full aspect-[16/10] object-cover block"
              />
              <div className="p-4 sm:p-5 bg-[#1A0A14]/92 border-t border-[#4A2339] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-5">
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider text-[#C79DB2]">HR</span>
                    <div className="font-display font-bold text-xl text-white tabular-nums">
                      {shockElevated ? '112' : '82'}{' '}
                      <span className="text-xs font-normal text-[#FF8FB8]">bpm</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider text-[#C79DB2]">BP</span>
                    <div className="font-display font-bold text-xl text-white tabular-nums">
                      {shockElevated ? '96/62' : '118/76'}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10.5px] uppercase tracking-wider text-[#C79DB2]">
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#2F1426] border border-[#6B3350] hover:border-[#FF4D94] text-[#FFC2DB] cursor-pointer transition-colors"
                >
                  <HeartPulse className="w-3.5 h-3.5 text-[#FF4D94]" />
                  {shockElevated ? 'Simulate Normal' : 'Simulate Alert'}
                </button>
              </div>
            </div>
          )}

          {activeId === 'decision-assist' && (
            <div className="rounded-[24px] border border-[#6B3350] bg-gradient-to-br from-[#2F1426] to-[#1A0A14] p-6 sm:p-7 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF8FB8]">
                  <Activity className="w-4 h-4 text-[#FF4D94]" />
                  Real-Time Decision Synthesis
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FF4D94]/20 text-[#FFC2DB] border border-[#FF4D94]/40">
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
                    className="rounded-2xl bg-[#1A0A14]/80 border border-[#4A2339] p-3.5 text-center"
                  >
                    <p className="text-[11px] text-[#C79DB2]">{metric.label}</p>
                    <p className="font-display font-bold text-lg text-white mt-0.5">{metric.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#FF4D94]/12 border border-[#FF4D94]/40 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8FB8] mb-1">
                  Recommended Next Action (Spoken Aloud)
                </p>
                <p className="text-sm text-white font-medium leading-relaxed">
                  &ldquo;Haemorrhage confirmed. Start 15-minute E-MOTIVE bundle: uterine massage, 10 IU oxytocin, 1g tranexamic acid, IV crystalloid, and examine 4 Ts.&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Tone', 'Trauma', 'Tissue', 'Thrombin'].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#26101E] border border-[#5A2B45] text-[#E3BFD0]"
                  >
                    4 Ts · {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Copy Stage */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="inline-flex w-fit items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FF4D94]/15 text-[#FFC2DB] border border-[#FF4D94]/30">
            {activePillar.tag}
          </span>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
            {activePillar.title}
          </h3>
          <p className="text-[15.5px] text-[#E3BFD0] leading-relaxed">{activePillar.summary}</p>
          <ul className="mt-2 flex flex-col gap-3">
            {activePillar.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#FCEFF5]/90 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#FF4D94] flex-none mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
