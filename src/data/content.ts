export const SITE_CONFIG = {
  name: 'MotivAid',
  domain: 'usemotivaid.com',
  url: 'https://usemotivaid.com',
  tagline: 'Voice-First Clinical AI for Safer Childbirth',
  description:
    'MotivAid is a maternal health-tech startup building a voice-first, offline-capable mobile clinical co-pilot that guides birth attendants through the WHO E-MOTIVE response to postpartum haemorrhage.',
  location: 'Kano, Nigeria',
  email: 'usemotivaid@gmail.com',
  appVersion: 'v1.0 Pilot Release · iOS & Android',
} as const;

export const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'How It Works', href: '#workflow' },
  { label: 'Clinical & AI', href: '#modes' },
  { label: 'Evidence', href: '#evidence' },
  { label: 'Roadmap', href: '#scale' },
  { label: 'Team', href: '#team' },
] as const;

export const TRUST_PILLARS = [
  'WHO E-MOTIVE Aligned',
  '100% Offline-First SQLite',
  'Hands-Free Voice Co-Pilot',
  'On-Device Edge AI (TFLite)',
  'Built in Kano, Nigeria',
] as const;

export const EMOTIVE_STEPS = [
  { id: 'massage', title: 'Uterine massage', subtitle: 'Start immediately · q15m check', defaultDone: true },
  { id: 'oxytocic', title: 'Oxytocic drug', subtitle: 'Oxytocin 10 IU IV/IM per protocol', defaultDone: true },
  { id: 'txa', title: 'Tranexamic acid', subtitle: '1g IV within 3 hrs of birth', defaultDone: false },
  { id: 'iv', title: 'IV fluids', subtitle: 'Start isotonic crystalloid infusion', defaultDone: false },
  { id: 'exam', title: 'Examination (4 Ts)', subtitle: 'Tone · Trauma · Tissue · Thrombin', defaultDone: false },
  { id: 'escalate', title: 'Escalate care', subtitle: 'If bleeding persists past 15 mins', defaultDone: false },
] as const;

export const IMPACT_STATS = [
  {
    value: 70000,
    suffix: '',
    label: 'mothers lost every year to postpartum haemorrhage',
  },
  {
    value: 14,
    suffix: 'M',
    label: 'women affected by PPH globally each year',
  },
  {
    value: 60,
    suffix: '%',
    label: 'reduction in severe PPH using WHO E-MOTIVE (210,132-birth NEJM trial)',
  },
  {
    value: 70,
    suffix: '%',
    label: 'of global maternal deaths in 2023 occurred in sub-Saharan Africa',
  },
] as const;

export const BENTO_FEATURES = [
  {
    id: 'voice',
    badge: 'Hands-Free UX',
    title: 'Voice-First Clinical Guidance',
    description:
      'In an obstetric emergency, midwives cannot stop to type. MotivAid speaks step-by-step WHO E-MOTIVE prompts aloud and listens to natural voice responses (“yes”, “done”, “next”) so hands stay on the mother.',
    highlights: ['Speech recognition + TTS', 'Auto-skips filled fields', 'Adjustable speed & pitch'],
    accent: 'fuchsia',
  },
  {
    id: 'offline',
    badge: 'Zero-Signal Resilience',
    title: 'Offline-First Ward Architecture',
    description:
      'Every clinical workflow, timer, and case record runs locally on SQLite with zero internet dependency. When connectivity returns, encrypted records sync automatically to the facility backend.',
    highlights: ['Local SQLite persistence', 'Automatic background sync', 'Built for rural & busy wards'],
    accent: 'purple',
  },
  {
    id: 'emotive',
    badge: 'WHO Protocol Engine',
    title: '15-Minute E-MOTIVE & 4 Ts Engine',
    description:
      'Flags the 500 mL haemorrhage threshold, fires audible escalation alarms, runs a live 15-minute treatment countdown, and walks clinicians through Tone, Trauma, Tissue, and Thrombin diagnostics.',
    highlights: ['500 mL threshold trigger', 'Live 15-min window timer', 'Timestamped PDF case export'],
    accent: 'rose',
  },
  {
    id: 'ai',
    badge: 'Edge AI Prototype',
    title: 'On-Device AI Blood-Loss Estimation',
    description:
      'Dual TensorFlow Lite segmentation and regression models run directly on the phone camera to estimate blood volume on drapes and pads without cloud latency. Currently a research prototype awaiting clinical validation.',
    highlights: ['Runs 100% on-device (TFLite)', 'No cloud upload required', 'Pending ethics validation'],
    accent: 'cyan',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Stratify Risk',
    description:
      'Capture patient biodata and obstetric history in seconds to classify PPH risk as Low, Medium, or High before delivery.',
  },
  {
    num: '02',
    title: 'Detect Early',
    description:
      'Monitor vital signs and calibrated drape blood loss in real time. Crossing 500 mL immediately triggers spoken alerts.',
  },
  {
    num: '03',
    title: 'Execute E-MOTIVE',
    description:
      'A 15-minute countdown and hands-free voice checklist guide massage, oxytocics, TXA, IV fluids, 4 Ts exam, and escalation.',
  },
  {
    num: '04',
    title: 'Auto-Document',
    description:
      'Every intervention and vital sign is timestamped into an audit-ready case timeline and exportable PDF clinical summary.',
  },
] as const;

export const APP_MODES = {
  clinical: {
    eyebrow: 'Mode 01 · Active Bedside Care',
    title: 'Clinical Decision Support Mode',
    subtitle:
      'Designed for high-pressure delivery rooms where seconds determine maternal survival.',
    items: [
      'PPH Risk Assessment with instant Low / Medium / High stratification',
      'Continuous Vitals & Blood-Loss Monitoring Dashboard with interval alerts',
      'Interactive 15-Minute WHO E-MOTIVE Bundle Checklist with spoken guidance',
      '4 Ts Root-Cause Diagnostic Module (Tone, Trauma, Tissue, Thrombin)',
      'One-tap Timestamped Case Timeline & Shareable PDF Clinical Summary',
    ],
  },
  training: {
    eyebrow: 'Mode 02 · Workforce Readiness',
    title: 'Tiered Training & Simulation Academy',
    subtitle:
      'Train midwives, nurses, and students in the exact same app they rely on during live emergencies.',
    items: [
      'Structured Beginner, Intermediate, and Advanced maternal care tracks',
      'Interactive PPH emergency simulation drills with real-time scoring',
      'Built-in video modules, clinical guidelines, and 4 Ts refresher quizzes',
      'Completion tracking and verifiable digital training certificates',
      'Offline access so students and rural clinics can practice anywhere',
    ],
  },
} as const;

export const EVIDENCE_CARDS = [
  {
    badge: 'Formative Pilot · Apr–Jul 2026',
    title: '17 frontline workers across 3 Kano facilities',
    description:
      'Tested with nurse-midwives, doctors, and community health workers in Kano, Nigeria. Measured perceived usability and bedside workflow fit — establishing strong demand ahead of formal clinical trials.',
  },
  {
    badge: 'Transparent AI Disclosure',
    title: 'AI Blood-Loss Estimation is a research prototype',
    description:
      'Our on-device TFLite segmentation and regression models were trained on ~500 laboratory images and have not yet been tested on real births. It remains gated as a research prototype until ethics-approved clinical validation.',
  },
] as const;

export const SCALE_STAGES = [
  {
    phase: 'Phase 01',
    region: 'Nigeria',
    status: 'In Progress',
    description:
      'Complete ethics-approved clinical validation in Kano partner hospitals, then expand across Nigerian states with ministry endorsement.',
  },
  {
    phase: 'Phase 02',
    region: 'West Africa',
    status: 'Next',
    description:
      'Localize voice prompts and deploy to neighbouring health systems facing similar maternal mortality challenges.',
  },
  {
    phase: 'Phase 03',
    region: 'Sub-Saharan Africa',
    status: 'Planned',
    description:
      'Scale with ministries of health and NGO partners adopting the WHO E-MOTIVE care bundle.',
  },
  {
    phase: 'Phase 04',
    region: 'Global Low-Resource',
    status: 'Vision',
    description:
      'Bring voice-first, offline-capable obstetric decision support to every frontline ward where childbirth is not yet safe.',
  },
] as const;

export const TEAM_MEMBERS = [
  {
    initials: 'AB',
    name: 'Aisha Baffa Abubakar',
    role: 'Lead Founder',
    focus: 'Clinical vision, maternal health partnerships & pilot strategy',
  },
  {
    initials: 'AY',
    name: 'Abdulhalim M. Yaro',
    role: 'Technical Lead',
    focus: 'Mobile architecture, voice engine, edge AI & cloud systems',
  },
  {
    initials: 'MA',
    name: 'Munir K. Ammani',
    role: 'Core Team',
    focus: 'Product operations, field deployment & facility coordination',
  },
  {
    initials: 'HB',
    name: 'Halima H. Bello',
    role: 'Core Team',
    focus: 'Clinical research, user feedback & community engagement',
  },
] as const;

export const PARTNERSHIP_ASKS = [
  {
    title: 'Hospital Pilot Sites',
    description: 'Maternity wards and state health ministries ready to run structured E-MOTIVE pilots.',
  },
  {
    title: 'Clinical Validation & Ethics',
    description: 'Academic and obstetric research partners to validate accuracy and clinical impact.',
  },
  {
    title: 'Real Delivery Datasets',
    description: 'Facilities able to contribute ethics-approved, de-identified data for our AI models.',
  },
  {
    title: 'Startup Funding & Compute',
    description: 'Impact investors, grants, and GPU/cloud credits to accelerate validation and scale.',
  },
] as const;
