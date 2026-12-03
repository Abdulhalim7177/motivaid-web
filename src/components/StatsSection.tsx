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
          const duration = 1600;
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
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      className="font-display font-bold text-[clamp(42px,5.5vw,58px)] leading-[1.05] text-grad tabular-nums"
    >
      {display.toLocaleString('en-US')}
      {suffix}
    </div>
  );
}

export function StatsSection() {
  return (
    <section
      aria-label="Key figures"
      className="bg-gradient-to-b from-[#2A1022] to-[#1F0C18] border-y border-[#4A2339] py-16 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label}>
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="mt-2.5 text-[16.5px] text-[#E3BFD0] leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-9 text-sm text-[#C79DB2]">
          Sources: WHO (2023, 2025); UNICEF; New England Journal of Medicine (2023).
        </p>
      </div>
    </section>
  );
}
