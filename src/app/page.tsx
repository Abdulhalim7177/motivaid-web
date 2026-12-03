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
        {/* HERO */}
        <section
          aria-label="Introduction"
          className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-[#1A0A14] plum-grid overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 -left-24 w-[520px] h-[520px] rounded-full bg-[#FF4D94]/35 blur-[110px] animate-drift-1"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-44 -right-20 w-[480px] h-[480px] rounded-full bg-[#B3125A]/45 blur-[110px] animate-drift-2"
          />

          <div className="relative max-w-[1160px] mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-xs tracking-[0.18em] uppercase font-bold text-rose-gradient mb-5">
                    Maternal Health AI · Built in Nigeria
                  </p>
                </Reveal>

                <Reveal delay={70}>
                  <h1 className="font-display font-bold text-[clamp(42px,6.2vw,72px)] leading-[1.02] tracking-[-0.028em] text-white">
                    Guide every step when{' '}
                    <span className="shimmer-rose">seconds count.</span>
                  </h1>
                </Reveal>

                <Reveal delay={140}>
                  <p className="mt-6 text-lg sm:text-xl text-[#E3BFD0] leading-relaxed max-w-[540px]">
                    MotivAid walks birth attendants through the WHO E-MOTIVE response to postpartum haemorrhage, tracks vitals, and keeps the case record, even without internet.
                  </p>
                </Reveal>

                <Reveal delay={210}>
                  <div className="mt-9">
                    <AppStoreButtons variant="rose" />
                  </div>
                </Reveal>

                <Reveal delay={270}>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#C79DB2]">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F1426]/80 border border-[#4A2339] text-[#FCEFF5]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#FF8FB8]" />
                      WHO E-MOTIVE Aligned
                    </span>
                    <span>iOS &amp; Android · Offline-first pilot</span>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <Reveal delay={150}>
                  <HeroVisual />
                </Reveal>
              </div>
            </div>

            {/* Minimal trust strip */}
            <Reveal delay={260}>
              <div className="mt-16 pt-7 border-t border-[#4A2339]/80 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3">
                {TRUST_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#E3BFD0]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D94]" />
                    {pillar}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* STATS */}
        <StatsSection />

        {/* INTERACTIVE AI, WEARABLES & DECISION-ASSIST */}
        <section id="intelligence" className="py-24 sm:py-28 bg-[#1A0A14]">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-rose-gradient mb-3">
                Built for the delivery room
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-white max-w-3xl">
                AI blood-loss estimates, wearable vitals, and bedside decision support.
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <IntelligenceShowcase />
            </Reveal>
          </div>
        </section>

        {/* HOW IT WORKS (MINIMAL BLUSH BAND) */}
        <section
          id="workflow"
          className="py-24 sm:py-28 bg-gradient-to-b from-[#FFF1F6] to-[#FFE0EC] text-[#3A1028]"
        >
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-rose-deep mb-3">
                How It Works
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-[#3A1028] max-w-2xl">
                The protocol works. MotivAid helps teams use it every time.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORKFLOW_STEPS.map((step, i) => (
                <Reveal key={step.num} delay={i * 75}>
                  <div className="h-full rounded-[26px] bg-white p-7 border border-[#FFC7DC] shadow-[0_18px_40px_-28px_rgba(179,18,90,0.45)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-3">
                    <span className="font-display font-bold text-lg text-rose-deep">
                      {step.num}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-[#3A1028]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-[#6A3A55] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TWO MODES */}
        <section id="modes" className="py-24 sm:py-28 bg-[#1A0A14]">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-rose-gradient mb-3">
                Clinical &amp; Training
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-white max-w-2xl">
                Built for live emergencies and the drills before them.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal>
                <div className="h-full rounded-[28px] glass-plum p-8 flex flex-col hover:border-[#FF4D94]/50 transition-colors">
                  <div className="w-11 h-11 rounded-2xl bg-rose-deep flex items-center justify-center text-white mb-5 shadow-lg shadow-[#FF4D94]/25">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    {APP_MODES.clinical.title}
                  </h3>
                  <p className="text-sm text-[#E3BFD0] mb-6">{APP_MODES.clinical.subtitle}</p>
                  <ul className="mt-auto flex flex-col gap-2.5">
                    {APP_MODES.clinical.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#FCEFF5]/90">
                        <CheckCircle2 className="w-4 h-4 text-[#FF4D94] flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div className="h-full rounded-[28px] glass-plum p-8 flex flex-col hover:border-[#FF4D94]/50 transition-colors">
                  <div className="w-11 h-11 rounded-2xl bg-rose-gradient flex items-center justify-center text-[#2A0A1B] mb-5 shadow-lg shadow-[#FF4D94]/25">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    {APP_MODES.training.title}
                  </h3>
                  <p className="text-sm text-[#E3BFD0] mb-6">{APP_MODES.training.subtitle}</p>
                  <ul className="mt-auto flex flex-col gap-2.5">
                    {APP_MODES.training.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#FCEFF5]/90">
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
        <section id="download" className="py-16 sm:py-20 bg-[#1A0A14]">
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="relative rounded-[32px] bg-gradient-to-br from-[#3A122B] via-[#2F1426] to-[#1F0B17] border border-[#6B3350] p-8 sm:p-12 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#FF4D94]/25 blur-[90px]"
                />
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
                    <p className="mt-3 text-base text-[#E3BFD0]">
                      Offline-first mobile app ready for maternity wards, clinics, and training schools.
                    </p>
                  </div>
                  <AppStoreButtons variant="rose" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EVIDENCE (MINIMAL BLUSH BAND) */}
        <section
          id="evidence"
          className="py-24 sm:py-28 bg-gradient-to-b from-[#FFF1F6] to-[#FFE0EC] text-[#3A1028]"
        >
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-rose-deep mb-3">
                Early Evidence
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-[#3A1028] mb-12">
                Early evidence, stated plainly.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <Reveal>
                  <blockquote className="rounded-[26px] bg-white border border-[#FFC7DC] p-8 sm:p-9 shadow-sm">
                    <span className="block font-display text-6xl leading-none text-rose-deep mb-2 select-none">
                      &ldquo;
                    </span>
                    <p className="font-display font-medium text-2xl sm:text-[28px] leading-[1.28] text-[#3A1028]">
                      We don&rsquo;t waste time figuring out what to do next. The reminders and alert helped us stay on track.
                    </p>
                    <cite className="block mt-5 not-italic text-sm font-medium text-[#6A3A55]">
                      Frontline maternity worker, Nigeria pilot
                    </cite>
                  </blockquote>
                </Reveal>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                {EVIDENCE_CARDS.map((card, i) => (
                  <Reveal key={card.title} delay={i * 90}>
                    <div className="rounded-[22px] bg-white border border-[#FFC7DC] p-6 sm:p-7">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFE0EC] text-[#B3125A] mb-2.5">
                        {card.badge}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#3A1028] mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#6A3A55] leading-relaxed">{card.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PATH TO SCALE */}
        <section
          id="scale"
          className="py-24 sm:py-28 bg-gradient-to-br from-[#26101E] to-[#3B102C]"
        >
          <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-rose-gradient mb-3">
                Path to Scale
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-white max-w-2xl">
                From Nigeria to the world, one proven step at a time.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SCALE_STAGES.map((stage, i) => (
                <Reveal key={stage.region} delay={i * 90}>
                  <div className="pt-5 border-t-2 border-[#FF4D94]">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF8FB8]">
                      {stage.phase} · {stage.status}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white mt-1.5 mb-2">
                      {stage.region}
                    </h3>
                    <p className="text-sm text-[#E3BFD0] leading-relaxed">{stage.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <ContactSection />
      </main>

      <footer className="border-t border-[#4A2339] bg-[#1A0A14] py-12 text-xs text-[#C79DB2]">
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
        <div className="max-w-[1160px] mx-auto px-6 sm:px-8 mt-6 pt-6 border-t border-[#4A2339]/60 flex flex-wrap justify-between gap-4 text-[#9A6A82]">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.domain}
          </span>
          <span>Registered in Nigeria · Supports SDG 3 &amp; SDG 9</span>
        </div>
      </footer>
    </>
  );
}
