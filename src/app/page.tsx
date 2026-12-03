import { CheckCircle2, GraduationCap, ShieldCheck, Stethoscope } from 'lucide-react';
import { AppStoreButtons } from '@/components/AppStoreButtons';
import { ContactSection } from '@/components/ContactSection';
import { HeroVisual } from '@/components/HeroVisual';
import { IntelligenceShowcase } from '@/components/IntelligenceShowcase';
import { Navbar } from '@/components/Navbar';
import { Reveal } from '@/components/Reveal';
import { StatsSection } from '@/components/StatsSection';
import {
  APP_MODES,
  EVIDENCE_CARDS,
  NAV_LINKS,
  SCALE_STAGES,
  SITE_CONFIG,
  TRUST_PILLARS,
  WORKFLOW_STEPS,
} from '@/data/content';

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* HERO (CLEAN LIGHT CANVAS + ROSE BUTTONS) */}
        <section
          aria-label="Introduction"
          className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-[#F8FAFC] hero-grid-pattern overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-[-8%] w-[460px] h-[460px] rounded-full bg-[#FF4D94]/10 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[-8%] w-[420px] h-[420px] rounded-full bg-slate-300/35 blur-[110px]"
          />

          <div className="relative max-w-[1160px] mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#D6246E] mb-5">
                    Postpartum Haemorrhage Response · Nigeria
                  </p>
                </Reveal>

                <Reveal delay={70}>
                  <h1 className="font-display font-bold text-[clamp(42px,6vw,70px)] leading-[1.03] tracking-[-0.028em] text-slate-900">
                    Guide every step when{' '}
                    <span className="shimmer-rose">seconds count.</span>
                  </h1>
                </Reveal>

                <Reveal delay={140}>
                  <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-[540px]">
                    MotivAid walks birth attendants through the WHO E-MOTIVE response to postpartum haemorrhage, tracks vitals, and keeps the case record, even without internet.
                  </p>
                </Reveal>

                <Reveal delay={210}>
                  <div className="mt-9">
                    <AppStoreButtons variant="rose" />
                  </div>
                </Reveal>

                <Reveal delay={270}>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D6246E]" />
                      WHO E-MOTIVE Aligned
                    </span>
                    <span>iOS &amp; Android · Works offline</span>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <Reveal delay={150}>
                  <HeroVisual />
                </Reveal>
              </div>
            </div>

            <Reveal delay={260}>
              <div className="mt-16 pt-7 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3">
                {TRUST_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D94]" />
                    {pillar}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* STATS (DARK SLATE BAND) */}
        <StatsSection />

        {/* INTERACTIVE AI, WEARABLES & DECISION SUPPORT (WHITE BAND) */}
        <section id="intelligence" className="py-24 sm:py-28 bg-white">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#D6246E] mb-3">
                Built for the delivery room
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900 max-w-3xl">
                AI blood-loss estimates, wearable vitals, and bedside decision support.
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <IntelligenceShowcase />
            </Reveal>
          </div>
        </section>

        {/* HOW IT WORKS (SLATE-50 BAND) */}
        <section id="workflow" className="py-24 sm:py-28 bg-[#F8FAFC] border-y border-slate-200/80">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#D6246E] mb-3">
                How It Works
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900 max-w-2xl">
                The protocol works. MotivAid helps teams use it every time.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORKFLOW_STEPS.map((step, i) => (
                <Reveal key={step.num} delay={i * 75}>
                  <div className="h-full rounded-[24px] bg-white p-7 border border-slate-200 shadow-xs hover:-translate-y-1.5 hover:border-[#FF8FB8] transition-all duration-300 flex flex-col gap-3">
                    <span className="font-display font-bold text-lg text-[#D6246E]">
                      {step.num}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-slate-900">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TWO MODES (DARK SLATE BAND) */}
        <section id="modes" className="py-24 sm:py-28 bg-[#0F172A] dark-grid-pattern text-white">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#FF8FB8] mb-3">
                Clinical &amp; Training
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-white max-w-2xl">
                Built for live emergencies and the drills before them.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal>
                <div className="h-full rounded-[26px] bg-slate-900/90 border border-slate-800 p-8 flex flex-col hover:border-[#FF4D94]/50 transition-colors">
                  <div className="w-11 h-11 rounded-2xl bg-rose-gradient flex items-center justify-center text-[#2A0A1B] mb-5">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    {APP_MODES.clinical.title}
                  </h3>
                  <p className="text-sm text-slate-300 mb-6">{APP_MODES.clinical.subtitle}</p>
                  <ul className="mt-auto flex flex-col gap-2.5">
                    {APP_MODES.clinical.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#FF4D94] flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div className="h-full rounded-[26px] bg-slate-900/90 border border-slate-800 p-8 flex flex-col hover:border-[#FF4D94]/50 transition-colors">
                  <div className="w-11 h-11 rounded-2xl bg-rose-gradient flex items-center justify-center text-[#2A0A1B] mb-5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    {APP_MODES.training.title}
                  </h3>
                  <p className="text-sm text-slate-300 mb-6">{APP_MODES.training.subtitle}</p>
                  <ul className="mt-auto flex flex-col gap-2.5">
                    {APP_MODES.training.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#FF8FB8] flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* DOWNLOAD BANNER */}
        <section id="download" className="py-16 sm:py-20 bg-white">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="relative rounded-[30px] bg-slate-900 border border-slate-800 p-8 sm:p-12 overflow-hidden shadow-xl">
                <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                  <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 mb-4">
                      <img
                        src="/images/icon.png"
                        alt="MotivAid"
                        width={28}
                        height={28}
                        className="w-7 h-7 rounded-lg"
                      />
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF8FB8]">
                        iOS &amp; Android Pilot Access
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
                      Put MotivAid in every birth attendant&rsquo;s pocket.
                    </h2>
                    <p className="mt-3 text-base text-slate-300">
                      Offline-first mobile app ready for maternity wards, clinics, and training schools.
                    </p>
                  </div>
                  <AppStoreButtons variant="rose" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EVIDENCE */}
        <section id="evidence" className="py-24 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#D6246E] mb-3">
                Where We Are
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900 mb-12">
                Early evidence, stated plainly.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <Reveal>
                  <blockquote className="rounded-[26px] bg-white border border-slate-200 p-8 sm:p-9 shadow-xs">
                    <span className="block font-display text-6xl leading-none text-[#D6246E] mb-2 select-none">
                      &ldquo;
                    </span>
                    <p className="font-display font-medium text-2xl sm:text-[28px] leading-[1.28] text-slate-900">
                      We don&rsquo;t waste time figuring out what to do next. The reminders and alert helped us stay on track.
                    </p>
                    <cite className="block mt-5 not-italic text-sm font-medium text-slate-500">
                      Frontline maternity worker, Nigeria pilot
                    </cite>
                  </blockquote>
                </Reveal>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                {EVIDENCE_CARDS.map((card, i) => (
                  <Reveal key={card.title} delay={i * 90}>
                    <div className="rounded-[22px] bg-white border border-slate-200 p-6 sm:p-7">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-rose-50 text-[#D6246E] border border-rose-200 mb-2.5">
                        {card.badge}
                      </span>
                      <h3 className="font-display font-bold text-xl text-slate-900 mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PATH TO SCALE */}
        <section id="scale" className="py-24 sm:py-28 bg-white border-t border-slate-200/80">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#D6246E] mb-3">
                Path to Scale
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900 max-w-2xl">
                From Nigeria to the world, one proven step at a time.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SCALE_STAGES.map((stage, i) => (
                <Reveal key={stage.region} delay={i * 90}>
                  <div className="pt-5 border-t-2 border-[#FF4D94]">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D6246E]">
                      {stage.phase} · {stage.status}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-slate-900 mt-1.5 mb-2">
                      {stage.region}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <ContactSection />
      </main>

      <footer className="border-t border-slate-800 bg-[#0F172A] py-12 text-xs text-slate-400">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3 max-w-lg">
            <img
              src="/images/icon.png"
              alt="MotivAid"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg flex-none"
            />
            <p>
              MotivAid supports clinical decision-making and does not replace clinical judgement. Pilot-stage product.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="max-w-[1160px] mx-auto px-6 sm:px-8 mt-6 pt-6 border-t border-slate-800 flex flex-wrap justify-between gap-4 text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.domain}
          </span>
          <span>Registered in Nigeria · Supports SDG 3 &amp; SDG 9</span>
        </div>
      </footer>
    </>
  );
}
