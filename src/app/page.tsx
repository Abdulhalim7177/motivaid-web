import {
  ClipboardCheck,
  FileText,
  GraduationCap,
  Mic,
  ShieldCheck,
  Timer,
  WifiOff,
} from 'lucide-react';
import { ContactSection } from '@/components/ContactSection';
import { EmotivePhoneDemo } from '@/components/EmotivePhoneDemo';
import { Navbar } from '@/components/Navbar';
import { Reveal } from '@/components/Reveal';
import { StatsSection } from '@/components/StatsSection';
import {
  CLINICAL_FEATURES,
  EVIDENCE_CARDS,
  SCALE_STAGES,
  SITE_CONFIG,
  TEAM_MEMBERS,
  WORKFLOW_STEPS,
} from '@/data/content';

const FEATURE_ICONS = {
  'wifi-off': WifiOff,
  mic: Mic,
  timer: Timer,
  'clipboard-check': ClipboardCheck,
  'file-text': FileText,
  'graduation-cap': GraduationCap,
} as const;

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* HERO */}
        <section
          aria-label="Introduction"
          className="relative pt-36 pb-24 sm:pt-44 sm:pb-28 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -left-28 w-[520px] h-[520px] rounded-full bg-[#FF4D94] blur-[95px] opacity-45 animate-drift-1"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -right-20 w-[500px] h-[500px] rounded-full bg-[#B3125A] blur-[95px] opacity-50 animate-drift-2"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28%] left-[44%] w-[360px] h-[360px] rounded-full bg-[#FF9CC4] blur-[95px] opacity-25 animate-drift-3"
          />

          <div className="relative max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 min-w-0">
              <Reveal>
                <p className="text-sm tracking-[0.16em] uppercase font-semibold text-grad mb-5">
                  Postpartum haemorrhage response · Built in Nigeria
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="font-display font-bold text-[clamp(44px,6.8vw,76px)] leading-[1.02] tracking-[-0.025em] text-white mb-7">
                  Guide every step when{' '}
                  <span className="shimmer-text">seconds count.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-lg sm:text-[21px] text-[#E3BFD0] leading-relaxed max-w-[570px] mb-10">
                  MotivAid is a voice-first phone app that walks birth attendants through the WHO E-MOTIVE response to postpartum haemorrhage, and records what was done — even without internet.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-base text-[#2A0A1B] bg-grad-pink shadow-[0_12px_32px_-10px_rgba(255,77,148,0.75)] hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-10px_rgba(255,77,148,0.95)] transition-all"
                  >
                    Request a pilot
                  </a>
                  <a
                    href="#how"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-base text-[#FCEFF5] border border-[#7A3B5C] hover:bg-[#FF4D94]/12 hover:border-[#FF4D94] transition-all"
                  >
                    See how it works
                  </a>
                </div>
              </Reveal>
              <Reveal delay={320}>
                <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[#C79DB2]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-[#4A2339]">
                    <ShieldCheck className="w-4 h-4 text-[#FF8FB8]" />
                    WHO E-MOTIVE aligned
                  </span>
                  <span>Pilot-stage product, developed in Kano, Nigeria.</span>
                </div>
              </Reveal>
            </div>

            <div className="flex-none w-full lg:w-auto flex justify-center">
              <Reveal delay={200}>
                <EmotivePhoneDemo />
              </Reveal>
            </div>
          </div>
        </section>

        {/* STATS */}
        <StatsSection />

        {/* HOW IT WORKS */}
        <section
          id="how"
          className="py-24 sm:py-28 bg-gradient-to-b from-[#FFF1F6] to-[#FFE0EC] text-[#3A1028]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-sm tracking-[0.16em] uppercase font-semibold text-grad-deep mb-4">
                How it works
              </p>
              <h2 className="font-display font-bold text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.015em] max-w-[860px] text-[#3A1028]">
                The protocol works. MotivAid helps teams use it every time.
              </h2>
              <p className="mt-5 text-lg sm:text-xl text-[#6A3A55] max-w-[720px] leading-relaxed">
                Under pressure, steps get skipped and nothing is written down. MotivAid keeps the team on the bundle and builds the clinical record automatically.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKFLOW_STEPS.map((step, i) => (
                <Reveal key={step.num} delay={i * 80}>
                  <div className="h-full bg-white rounded-[26px] p-8 border border-[#FFC7DC] shadow-[0_18px_40px_-26px_rgba(179,18,90,0.45)] hover:-translate-y-2 hover:shadow-[0_30px_50px_-24px_rgba(179,18,90,0.55)] transition-all duration-300 flex flex-col gap-3">
                    <span className="font-display font-bold text-xl text-grad-deep">
                      {step.num}
                    </span>
                    <h3 className="font-display font-bold text-[26px] text-[#3A1028]">
                      {step.title}
                    </h3>
                    <p className="text-[16.5px] text-[#6A3A55] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section
          id="features"
          aria-label="Features"
          className="py-24 sm:py-28 bg-gradient-to-b from-[#1A0A14] to-[#22101B]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-sm tracking-[0.16em] uppercase font-semibold text-grad mb-4">
                Built for the bedside
              </p>
              <h2 className="font-display font-bold text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.015em] max-w-[820px] text-white">
                Designed for busy wards and weak networks.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CLINICAL_FEATURES.map((feat, i) => {
                const Icon = FEATURE_ICONS[feat.icon];
                return (
                  <Reveal key={feat.title} delay={(i % 3) * 80}>
                    <div className="h-full border border-[#4A2339] hover:border-[#FF4D94] rounded-[26px] p-8 bg-gradient-to-br from-[#FF4D94]/[0.08] to-transparent hover:-translate-y-1.5 transition-all duration-300">
                      <div className="w-11 h-11 rounded-2xl bg-[#FF4D94]/15 border border-[#FF4D94]/30 flex items-center justify-center text-[#FF8FB8] mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-white mb-2.5">
                        {feat.title}
                      </h3>
                      <p className="text-[16.5px] text-[#E3BFD0] leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* EVIDENCE */}
        <section
          id="evidence"
          className="py-24 sm:py-28 bg-gradient-to-b from-[#FFF1F6] to-[#FFE0EC] text-[#3A1028]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-sm tracking-[0.16em] uppercase font-semibold text-grad-deep mb-4">
                Where we are
              </p>
              <h2 className="font-display font-bold text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.015em] text-[#3A1028] mb-14">
                Early evidence, stated plainly.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <Reveal>
                  <blockquote className="relative pt-12 font-display font-medium text-[clamp(25px,3vw,34px)] leading-[1.26] text-[#3A1028]">
                    <span
                      aria-hidden="true"
                      className="absolute -top-4 -left-1 text-[112px] leading-none text-grad-deep select-none"
                    >
                      &ldquo;
                    </span>
                    We don&rsquo;t waste time figuring out what to do next. The reminders and alert helped us stay on track.
                    <cite className="block mt-5 font-sans not-italic text-base text-[#6A3A55]">
                      Frontline maternity worker, Kano pilot
                    </cite>
                  </blockquote>
                </Reveal>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                {EVIDENCE_CARDS.map((item, i) => (
                  <Reveal key={item.title} delay={i * 100}>
                    <div className="bg-white border border-[#FFC7DC] rounded-[22px] p-7 shadow-sm">
                      <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFE0EC] text-[#B3125A] mb-3">
                        {item.badge}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#3A1028] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[15.5px] text-[#6A3A55] leading-relaxed">
                        {item.description}
                      </p>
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
          className="py-24 sm:py-28 bg-gradient-to-br from-[#2A1022] to-[#4A1236]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-sm tracking-[0.16em] uppercase font-semibold text-grad mb-4">
                Path to scale
              </p>
              <h2 className="font-display font-bold text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.015em] max-w-[860px] text-white">
                From Nigeria to the world, one proven step at a time.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {SCALE_STAGES.map((stage, i) => (
                <Reveal key={stage.region} delay={i * 120}>
                  <div className="pt-6 border-t-[3px] border-[#FF4D94]">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8FB8]">
                      Phase 0{i + 1}
                    </span>
                    <h3 className="font-display font-bold text-[28px] text-white mt-1 mb-2">
                      {stage.region}
                    </h3>
                    <p className="text-[16.5px] text-[#E3BFD0] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <p className="mt-10 text-base text-[#C79DB2]">
                Each country brings its own approvals, languages, and partners. We move on only after evidence from the last step.
              </p>
            </Reveal>
          </div>
        </section>

        {/* TEAM */}
        <section
          id="team"
          className="py-24 sm:py-28 bg-gradient-to-b from-[#FFF1F6] to-[#FFE0EC] text-[#3A1028]"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
            <Reveal>
              <p className="text-sm tracking-[0.16em] uppercase font-semibold text-grad-deep mb-4">
                Team
              </p>
              <h2 className="font-display font-bold text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.015em] text-[#3A1028]">
                Built in Kano by Team MotivAid.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TEAM_MEMBERS.map((member, i) => (
                <Reveal key={member.name} delay={i * 80}>
                  <div className="h-full bg-white border border-[#FFC7DC] rounded-[22px] p-7 flex flex-col gap-4 hover:-translate-y-1.5 transition-transform duration-300 shadow-sm">
                    <div className="w-[54px] h-[54px] rounded-full bg-grad-deep text-white flex items-center justify-center font-display font-bold text-xl">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[19px] text-[#3A1028]">
                        {member.name}
                      </h3>
                      <p className="text-[15px] text-[#6A3A55] mt-0.5">{member.role}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <ContactSection />
      </main>

      <footer className="border-t border-[#4A2339] bg-[#1A0A14] py-10 text-sm text-[#C79DB2]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-3 max-w-[620px]">
            <img
              src="/images/icon.png"
              alt="MotivAid"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg mt-0.5 flex-none"
            />
            <p>
              MotivAid supports clinical decision-making and does not replace clinical judgement. Pilot-stage product.
            </p>
          </div>
          <div className="text-[#C79DB2]">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.domain} · Registered in Nigeria · Supports SDG 3 &amp; SDG 9
          </div>
        </div>
      </footer>
    </>
  );
}
