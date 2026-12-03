export const SITE_CONFIG = {
  name: 'MotivAid',
  domain: 'usemotivaid.com',
  url: 'https://usemotivaid.com',
  tagline: 'Guide every step when seconds count',
  description:
    'MotivAid is a mobile app that guides birth attendants through the WHO E-MOTIVE response to postpartum haemorrhage, tracks vitals, and records every action even without internet.',
  location: 'Nigeria',
  email: 'usemotivaid@gmail.com',
} as const;

export const NAV_LINKS = [
  { label: 'Features', href: '#intelligence' },
  { label: 'How it works', href: '#workflow' },
  { label: 'Clinical & Training', href: '#modes' },
  { label: 'Evidence', href: '#evidence' },
  { label: 'Scale', href: '#scale' },
] as const;

export const TRUST_PILLARS = [
  'WHO E-MOTIVE aligned',
  'Works without internet',
  'Hands-free voice guidance',
  'Camera blood-loss AI (prototype)',
  'Wearable vitals ready',
] as const;

export const EMOTIVE_STEPS = [
  { id: 'massage', title: 'Uterine massage', subtitle: 'Start immediately', defaultDone: true },
  { id: 'oxytocic', title: 'Oxytocic drug', subtitle: 'Give as per protocol', defaultDone: true },
  { id: 'txa', title: 'Tranexamic acid', subtitle: 'Within the 15-min window', defaultDone: false },
  { id: 'iv', title: 'IV fluids', subtitle: 'Start infusion', defaultDone: false },
  { id: 'exam', title: 'Examination', subtitle: 'Check cause using 4 Ts', defaultDone: false },
  { id: 'escalate', title: 'Escalate', subtitle: 'If bleeding continues', defaultDone: false },
] as const;

export const IMPACT_STATS = [
  {
    value: 70000,
    suffix: '',
    label: 'deaths a year from postpartum haemorrhage',
  },
  {
    value: 14,
    suffix: 'M',
    label: 'women affected by it each year',
  },
  {
    value: 60,
    suffix: '%',
    label: 'fewer severe bleeds with the E-MOTIVE bundle in a trial of 210,132 births',
  },
  {
    value: 70,
    suffix: '%',
    label: 'of maternal deaths in 2023 were in sub-Saharan Africa',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Assess risk',
    description:
      'Record patient details and obstetric history in seconds to flag low, medium, or high risk before delivery.',
  },
  {
    num: '02',
    title: 'Detect early',
    description:
      'Track blood loss and vital signs in real time. Passing the 500 mL mark immediately triggers a spoken alert.',
  },
  {
    num: '03',
    title: 'Guide response',
    description:
      'A 15-minute timer and spoken prompts walk the team through massage, oxytocic, TXA, IV fluids, exam, and escalation.',
  },
  {
    num: '04',
    title: 'Keep the record',
    description:
      'Every step and vital sign is timestamped automatically into a clean case summary ready for review or referral.',
  },
] as const;

export const APP_MODES = {
  clinical: {
    title: 'Clinical Mode',
    subtitle: 'Built for busy delivery rooms when every minute matters.',
    items: [
      'Quick PPH risk check (Low, Medium, High)',
      'Live blood-loss and vital signs tracking with reminders',
      'Spoken 15-minute WHO E-MOTIVE response checklist',
      'Built-in 4 Ts cause check (Tone, Trauma, Tissue, Thrombin)',
      'Automatic timestamped case record and shareable PDF summary',
    ],
  },
  training: {
    title: 'Training Mode',
    subtitle: 'Practice drills and refreshers in the same app used on the ward.',
    items: [
      'Beginner, Intermediate, and Advanced maternal care tracks',
      'Timed emergency drills based on real ward scenarios',
      'Short lessons, videos, and 4 Ts review quizzes',
      'Progress tracking and completion certificates for staff',
      'Available offline for rural clinics and midwifery schools',
    ],
  },
} as const;

export const EVIDENCE_CARDS = [
  {
    badge: 'Field Pilot · Apr–Jul 2026',
    title: '17 workers, 3 facilities',
    description:
      'A formative pilot with nurse-midwives, doctors, and community health workers. It measured usability and ward fit, not clinical outcomes.',
  },
  {
    badge: 'Research Prototype',
    title: 'AI blood-loss estimate: still a prototype',
    description:
      'Trained on about 500 lab images and not yet tested on real births. It will not be used clinically until validated with an ethics-approved hospital partner.',
  },
] as const;

export const INTELLIGENCE_PILLARS = [
  {
    id: 'ai-blood-loss',
    tag: 'Prototype · On-device AI',
    title: 'Camera blood-loss estimation',
    summary:
      'Guessing blood loss by eye is hard under pressure and often misses severe bleeding. MotivAid uses the phone camera to estimate volume directly on the device, with no internet needed.',
    bullets: [
      'Reads blood stains on calibrated drapes, surgical pads, and collection bowls.',
      'Estimates volume in millilitres locally on the phone in seconds.',
      'Currently a lab-trained prototype (~500 images) awaiting ethics-approved testing on real deliveries.',
    ],
  },
  {
    id: 'wearables',
    tag: 'Connected vitals',
    title: 'Wearables for continuous vitals monitoring',
    summary:
      'Internal bleeding can worsen quietly before anyone notices. MotivAid pairs with affordable maternal wearables to watch vital signs continuously after birth.',
    bullets: [
      'Tracks heart rate, blood pressure, oxygen levels, and temperature automatically.',
      'Calculates Shock Index in real time and alerts staff early if a mother becomes unstable.',
      'Works alongside voice and manual entry for wards that do not have wearables yet.',
    ],
  },
  {
    id: 'decision-assist',
    tag: 'Bedside guidance',
    title: 'Clear decision support when it counts',
    summary:
      'Instead of leaving staff to search charts or recall doses in a panic, MotivAid brings risk level, blood loss, and vitals together into clear spoken next steps.',
    bullets: [
      'Starts the 15-minute WHO E-MOTIVE timer the moment bleeding crosses 500 mL or vitals drop.',
      'Prompts the right order of actions and guides the team through the 4 Ts to find the cause.',
      'Alerts staff when to escalate and prepares a timestamped summary for receiving doctors.',
    ],
  },
] as const;

export const SCALE_STAGES = [
  {
    phase: 'Step 01',
    region: 'Nigeria',
    status: 'Now',
    description: 'Validate in partner facilities, then expand across states.',
  },
  {
    phase: 'Step 02',
    region: 'West Africa',
    status: 'Next',
    description: 'Neighbouring countries with similar ward realities and maternal health needs.',
  },
  {
    phase: 'Step 03',
    region: 'Africa',
    status: 'Planned',
    description: 'Health systems adopting the WHO E-MOTIVE care bundle.',
  },
  {
    phase: 'Step 04',
    region: 'World',
    status: 'Long-term',
    description: 'Other low-resource settings where childbirth is not yet safe.',
  },
] as const;

export const PARTNERSHIP_ASKS = [
  {
    title: 'Pilot hospitals',
    description: 'Maternity wards and state agencies ready to run a structured pilot.',
  },
  {
    title: 'Clinical validation',
    description: 'Research partners to test accuracy and clinical impact under ethics approval.',
  },
  {
    title: 'Real delivery data',
    description: 'Facilities able to share approved images and records to improve our AI.',
  },
  {
    title: 'Funding & compute',
    description: 'Grants, impact investors, and cloud credits to train models and scale.',
  },
] as const;
