import {
  Activity,
  BrainCircuit,
  Camera,
  CheckCircle2,
  GraduationCap,
  Mic,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Watch,
  WifiOff,
} from 'lucide-react';
import { AppShowcasePhone } from '@/components/AppShowcasePhone';
import { AppStoreButtons } from '@/components/AppStoreButtons';
import { ContactSection } from '@/components/ContactSection';
import { Navbar } from '@/components/Navbar';
import { Reveal } from '@/components/Reveal';
import { StatsSection } from '@/components/StatsSection';
import {
  APP_MODES,
  BENTO_FEATURES,
  EVIDENCE_CARDS,
  INTELLIGENCE_PILLARS,
  NAV_LINKS,
  SCALE_STAGES,
  SITE_CONFIG,
  TRUST_PILLARS,
  WORKFLOW_STEPS,
} from '@/data/content';

const BENTO_STYLES = {
  fuchsia: {
    icon: Mic,
    badge: 'bg-fuchsia-100 text-[#A21CAF]',
    iconWrap: 'bg-fuchsia-50 text-[#C026D3] border-fuchsia-200',
    dot: 'bg-[#D946EF]',
  },
  purple: {
    icon: WifiOff,
    badge: 'bg-purple-100 text-[#6B21A8]',
    iconWrap: 'bg-purple-50 text-[#9333EA] border-purple-200',
    dot: 'bg-[#A855F7]',
  },
  rose: {
    icon: Activity,
    badge: 'bg-rose-100 text-[#BE123C]',
    iconWrap: 'bg-rose-50 text-[#E11D48] border-rose-200',
    dot: 'bg-[#F43F5E]',
  },
  cyan: {
    icon: Camera,
    badge: 'bg-cyan-100 text-[#0E7490]',
    iconWrap: 'bg-cyan-50 text-[#0891B2] border-cyan-200',
    dot: 'bg-[#06B6D4]',
  },
} as const;

const INTELLIGENCE_STYLES = {
  cyan: {
    icon: Camera,
    pill: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    iconBg: 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-cyan-500/25',
    check: 'text-cyan-600',
  },
  purple: {
    icon: Watch,
    pill: 'bg-purple-50 text-purple-800 border-purple-200',
    iconBg: 'bg-gradient-to-br from-[#A855F7] to-[#7E22CE] text-white shadow-purple-500/25',
    check: 'text-[#9333EA]',
  },
  fuchsia: {
    icon: BrainCircuit,
    pill: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    iconBg: 'bg-gradient-to-br from-[#D946EF] to-[#F43F5E] text-white shadow-fuchsia-500/25',
    check: 'text-[#C026D3]',
  },
} as const;

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* HERO */}
        <section
          aria-label="Introduction"
          className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-[#F8FAFC] hero-grid-pattern overflow-hidden"
        >
          {/* Soft ambient brand blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#D946EF]/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[-10%] w-[480px] h-[480px] rounded-full bg-[#A855F7]/15 blur-[110px]"
          />

          <div className="relative max-w-[1200px] mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <Reveal>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-fuchsia-200 shadow-xs text-xs font-bold text-[#9333EA] mb-6">
                    <Sparkles className="w-3.5 h-3.5 text-[#D946EF]" />
                    <span>Maternal Health-Tech Startup · {SITE_CONFIG.appVersion}</span>
                  </div>
                </Reveal>

                <Reveal delay={70}>
                  <h1 className="font-display font-extrabold text-[clamp(40px,5.8vw,66px)] leading-[1.04] tracking-[-0.03em] text-slate-900">
                    The voice-first clinical co-pilot when{' '}
                    <span className="text-brand-gradient">seconds save mothers.</span>
                  </h1>
                </Reveal>

                <Reveal delay={140}>
                  <p className="mt-6 text-lg sm:text-[19.5px] text-slate-600 leading-relaxed max-w-[590px]">
                    MotivAid equips midwives, nurses, and birth attendants with an offline-first mobile app that guides every step of the{' '}
                    <strong className="font-semibold text-slate-900">WHO E-MOTIVE</strong> postpartum haemorrhage response — hands-free, timestamped, and built for frontline wards.
                  </p>
                </Reveal>

                <Reveal delay={210}>
                  <div className="mt-8">
                    <AppStoreButtons variant="dark" size="lg" />
                  </div>
                </Reveal>

                <Reveal delay={270}>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                      <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                      Works 100% offline
                    </span>
                    <a
                      href="#product"
                      className="font-semibold text-[#9333EA] hover:text-[#C026D3] transition-colors"
                    >
                      Explore the mobile platform &rarr;
                    </a>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <Reveal delay={160}>
                  <AppShowcasePhone />
                </Reveal>
              </div>
            </div>

            {/* Trust Pillar Strip */}
            <Reveal delay={260}>
              <div className="mt-16 pt-8 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3">
                {TRUST_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gradient" />
                    {pillar}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* STATS */}
        <StatsSection />

        {/* PRODUCT BENTO GRID */}
        <section id="product" className="py-24 sm:py-28 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-fuchsia-100 text-[#A21CAF] mb-4">
                  The MotivAid Platform
                </span>
                <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900">
                  Engineered for high-pressure delivery rooms, not ideal lab conditions.
                </h2>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  Paper checklists get ignored in an emergency and cloud-only apps fail when hospital Wi-Fi drops. MotivAid combines voice automation, offline storage, and edge AI in one pocket-ready clinical tool.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
              {BENTO_FEATURES.map((feat, idx) => {
                const style = BENTO_STYLES[feat.accent];
                const Icon = style.icon;
                return (
                  <Reveal key={feat.id} delay={idx * 70}>
                    <div className="h-full rounded-[28px] bg-[#F8FAFC] border border-slate-200/90 p-8 hover:bg-white hover:border-fuchsia-200 hover:shadow-xl hover:shadow-purple-900/5 transition-all duration-300 flex flex-col">
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div
                          className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${style.iconWrap}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${style.badge}`}
                        >
                          {feat.badge}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                        {feat.title}
                      </h3>
                      <p className="text-[15.5px] text-slate-600 leading-relaxed flex-1">
                        {feat.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap gap-2">
                        {feat.highlights.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-full"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* AI, WEARABLES & DECISION-ASSIST DEEP DIVE */}
        <section id="intelligence" className="py-24 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-100 text-cyan-800 mb-4">
                  Clinical Intelligence &amp; Connected Care
                </span>
                <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900">
                  Edge AI, wearable vitals, and real-time decision assist — working as one system.
                </h2>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  MotivAid combines computer vision for blood loss, continuous wearable vitals telemetry, and protocol-driven decision support so frontline teams detect danger earlier and act faster.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {INTELLIGENCE_PILLARS.map((pillar, i) => {
                const style = INTELLIGENCE_STYLES[pillar.accent];
                const Icon = style.icon;
                return (
                  <Reveal key={pillar.id} delay={i * 90}>
                    <div className="h-full rounded-[28px] bg-white border border-slate-200 p-7 sm:p-8 shadow-xs hover:shadow-xl hover:shadow-purple-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${style.iconBg}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${style.pill}`}
                        >
                          {pillar.tag}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                        {pillar.summary}
                      </p>

                      <ul className="mt-auto flex flex-col gap-3 pt-5 border-t border-slate-100">
                        {pillar.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                            <CheckCircle2 className={`w-4 h-4 flex-none mt-0.5 ${style.check}`} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section id="workflow" className="py-24 sm:py-28 bg-white border-y border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-[#6B21A8] mb-4">
                  How It Works
                </span>
                <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900">
                  From admission to audit trail in four structured steps.
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKFLOW_STEPS.map((step, i) => (
                <Reveal key={step.num} delay={i * 80}>
                  <div className="h-full rounded-[26px] bg-white border border-slate-200 p-7 shadow-xs hover:-translate-y-1.5 hover:shadow-lg hover:shadow-purple-900/5 transition-all duration-300 flex flex-col">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-gradient text-white font-display font-extrabold text-sm shadow-md shadow-fuchsia-500/20 mb-5">
                      {step.num}
                    </span>
                    <h3 className="font-display font-bold text-xl text-slate-900 mb-2.5">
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

        {/* DUAL-MODE DEEP DIVE */}
        <section id="modes" className="py-24 sm:py-28 bg-[#0F172A] dark-grid-pattern text-white">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#D946EF]/20 text-[#F0ABFC] border border-[#D946EF]/30 mb-4">
                    Two Modes · One Mobile App
                  </span>
                  <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-white">
                    Ready for the emergency — and for the drills before it happens.
                  </h2>
                </div>
                <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                  After signing in, birth attendants switch seamlessly between live Clinical Mode and tiered Training Mode without leaving MotivAid.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {/* Clinical Mode Card */}
              <Reveal>
                <div className="h-full rounded-[28px] bg-[#1E293B]/90 border border-white/10 p-8 sm:p-9 flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-accent-gradient flex items-center justify-center text-white shadow-lg shadow-rose-500/25">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FDA4AF]">
                      {APP_MODES.clinical.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-[26px] text-white mb-2">
                    {APP_MODES.clinical.title}
                  </h3>
                  <p className="text-slate-300 text-[15.5px] leading-relaxed mb-6">
                    {APP_MODES.clinical.subtitle}
                  </p>
                  <ul className="flex flex-col gap-3 mt-auto">
                    {APP_MODES.clinical.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#F43F5E] flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Training Mode Card */}
              <Reveal delay={100}>
                <div className="h-full rounded-[28px] bg-[#1E293B]/90 border border-white/10 p-8 sm:p-9 flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-brand-gradient flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/25">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E879F9]">
                      {APP_MODES.training.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-[26px] text-white mb-2">
                    {APP_MODES.training.title}
                  </h3>
                  <p className="text-slate-300 text-[15.5px] leading-relaxed mb-6">
                    {APP_MODES.training.subtitle}
                  </p>
                  <ul className="flex flex-col gap-3 mt-auto">
                    {APP_MODES.training.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#D946EF] flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* DOWNLOAD APP BANNER (APP STORE & GOOGLE PLAY) */}
        <section id="download" className="py-20 sm:py-24 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="relative rounded-[34px] bg-brand-gradient p-8 sm:p-14 text-white overflow-hidden shadow-2xl shadow-purple-900/20">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/15 blur-3xl"
                />
                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider mb-5">
                      <img
                        src="/images/icon.png"
                        alt="MotivAid icon"
                        width={20}
                        height={20}
                        className="w-5 h-5 rounded-md"
                      />
                      Available for iOS &amp; Android Pilots
                    </div>
                    <h2 className="font-display font-extrabold text-[clamp(30px,4.2vw,46px)] leading-[1.08] tracking-tight">
                      Put MotivAid in every birth attendant&rsquo;s pocket.
                    </h2>
                    <p className="mt-4 text-base sm:text-lg text-white/90 max-w-xl leading-relaxed">
                      Install MotivAid on Android or iOS for your maternity ward, midwifery school, or health facility pilot. Runs offline out of the box.
                    </p>
                    <div className="mt-8">
                      <AppStoreButtons variant="light" size="lg" />
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div className="rounded-3xl bg-white/95 text-slate-900 p-6 sm:p-7 max-w-[300px] shadow-xl flex flex-col items-center text-center">
                      <img
                        src="/images/motivaid-light.png"
                        alt="MotivAid official brand mark"
                        width={160}
                        height={160}
                        className="w-36 h-auto mb-3"
                      />
                      <p className="font-display font-bold text-sm text-slate-900">
                        Voice-First Maternal Care
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Cross-platform React Native · Offline SQLite · WHO E-MOTIVE
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EVIDENCE */}
        <section id="evidence" className="py-24 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 text-[#BE123C] mb-4">
                Traction &amp; Clinical Honesty
              </span>
              <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900 mb-14">
                Early evidence, stated plainly.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <Reveal>
                  <blockquote className="relative rounded-[28px] bg-white border border-slate-200 p-8 sm:p-10 shadow-sm">
                    <span
                      aria-hidden="true"
                      className="block font-display text-6xl leading-none text-brand-gradient mb-2 select-none"
                    >
                      &ldquo;
                    </span>
                    <p className="font-display font-semibold text-2xl sm:text-[28px] leading-[1.3] text-slate-900">
                      We don&rsquo;t waste time figuring out what to do next. The reminders and alert helped us stay on track.
                    </p>
                    <cite className="block mt-6 not-italic text-sm font-semibold text-slate-500">
                      — Frontline maternity worker, Kano formative pilot
                    </cite>
                  </blockquote>
                </Reveal>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                {EVIDENCE_CARDS.map((card, i) => (
                  <Reveal key={card.title} delay={i * 100}>
                    <div className="rounded-[24px] bg-white border border-slate-200 p-7 shadow-xs">
                      <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-fuchsia-50 text-[#A21CAF] border border-fuchsia-200/70 mb-3">
                        {card.badge}
                      </span>
                      <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                        {card.title}
                      </h3>
                      <p className="text-[15px] text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SCALE ROADMAP */}
        <section id="scale" className="py-24 sm:py-28 bg-white border-t border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-[#6B21A8] mb-4">
                  Path to Scale
                </span>
                <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900">
                  From Kano to the world, one evidence-backed milestone at a time.
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SCALE_STAGES.map((stage, i) => (
                <Reveal key={stage.region} delay={i * 90}>
                  <div className="h-full rounded-[24px] bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#9333EA]">
                        {stage.phase}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          i === 0
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {stage.status}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">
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

      {/* FOOTER */}
      <footer className="bg-[#0F172A] text-slate-400 border-t border-slate-800 py-14">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <img
                src="/images/icon.png"
                alt="MotivAid"
                width={36}
                height={36}
                className="w-9 h-9 rounded-xl"
              />
              <div>
                <span className="font-display font-extrabold text-lg text-white block leading-none">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-xs text-slate-400">
                  Voice-First Clinical AI for Maternal Health
                </span>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-sm" aria-label="Footer">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="#download" className="hover:text-white transition-colors">
                Download
              </a>
            </nav>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
            <p className="max-w-xl">
              MotivAid supports clinical decision-making and does not replace clinical judgement. Pilot-stage product registered in Nigeria.
            </p>
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.domain} · Supports UN SDG 3 &amp; SDG 9
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
