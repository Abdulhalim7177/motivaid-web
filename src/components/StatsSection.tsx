'use client';

import { useEffect, useRef, useState } from 'react';
import { IMPACT_STATS } from '@/data/content';

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          let start: number | null = null;
          const duration = 1500;
          const tick = (now: number) => {
            if (start === null) start = now;
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      className="font-display font-extrabold text-[clamp(40px,5vw,56px)] leading-none text-brand-gradient-light tabular-nums"
    >
      {display.toLocaleString('en-US')}
      {suffix}
    </div>
  );
}

export function StatsSection() {
  return (
    <section
      aria-label="Global maternal health urgency"
      className="relative bg-[#0F172A] dark-grid-pattern text-white py-20 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-px bg-gradient-to-r from-transparent via-[#D946EF] to-transparent"
      />
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E879F9] mb-3">
            Why We Exist
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
            Postpartum haemorrhage is the leading cause of maternal death — and the most preventable.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-[#1E293B]/80 border border-white/10 p-6 sm:p-7 backdrop-blur-sm"
            >
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="mt-3 text-[15px] text-slate-300 leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Clinical sources: World Health Organization (2023, 2025); UNICEF Maternal Mortality Estimates; New England Journal of Medicine E-MOTIVE Trial (2023).
        </p>
      </div>
    </section>
  );
}
