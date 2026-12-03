export const SITE_CONFIG = {
  name: 'MotivAid',
  domain: 'usemotivaid.com',
  url: 'https://usemotivaid.com',
  tagline: 'Guide every step when seconds count.',
  description:
    'MotivAid is a voice-first, offline-capable mobile app that guides birth attendants through the WHO E-MOTIVE response to postpartum haemorrhage and records every action automatically.',
  location: 'Kano, Nigeria',
  email: 'hello@usemotivaid.com',
  phone: '+234 (0) 000 000 0000',
  hasPlaceholderContact: true,
} as const;

export const NAV_LINKS = [
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'Evidence', href: '#evidence' },
  { label: 'Path to scale', href: '#scale' },
  { label: 'Team', href: '#team' },
] as const;

export const EMOTIVE_STEPS = [
  { id: 'massage', title: 'Uterine massage', subtitle: 'Start immediately', defaultDone: true },
  { id: 'oxytocic', title: 'Oxytocic drug', subtitle: 'Give as per protocol', defaultDone: true },
  { id: 'txa', title: 'Tranexamic acid', subtitle: 'Within the 15-min window', defaultDone: false },
  { id: 'iv', title: 'IV fluids', subtitle: 'Start crystalloid infusion', defaultDone: false },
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
    label: 'women affected by postpartum haemorrhage each year',
  },
  {
    value: 60,
    suffix: '%',
    label: 'fewer severe bleeds with the E-MOTIVE bundle in a trial of 210,132 births',
  },
  {
    value: 70,
    suffix: '%',
    label: 'of maternal deaths in 2023 occurred in sub-Saharan Africa',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Detect',
    description:
      'Log blood loss from the calibrated drape and vital signs. The app flags the 500 mL haemorrhage threshold immediately.',
  },
  {
    num: '02',
    title: 'Alert',
    description:
      'A spoken emergency alert and a 15-minute E-MOTIVE countdown start the moment haemorrhage is confirmed.',
  },
  {
    num: '03',
    title: 'Guide',
    description:
      'Hands-free voice prompts walk the team through uterine massage, oxytocic, tranexamic acid, IV fluids, examination, and escalation.',
  },
  {
    num: '04',
    title: 'Document',
    description:
      'Every intervention is timestamped into an offline case record and exportable summary, ready for clinical review and learning.',
  },
] as const;

export const CLINICAL_FEATURES = [
  {
    icon: 'wifi-off',
    title: 'Works offline',
    description:
      'Offline-first SQLite architecture so emergency care is never blocked by weak or missing facility networks. Records sync automatically later.',
  },
  {
    icon: 'mic',
    title: 'Voice-guided hands-free UX',
    description:
      'Spoken prompts and natural voice recognition keep birth attendants’ hands on the patient and eyes off the screen.',
  },
  {
    icon: 'timer',
    title: '15-minute E-MOTIVE timer',
    description:
      'A clear, persistent countdown and escalation reminder anchored to the WHO E-MOTIVE treatment window.',
  },
  {
    icon: 'clipboard-check',
    title: '4 Ts cause checklist',
    description:
      'Built-in Tone, Trauma, Tissue, and Thrombin diagnostic module to help teams pinpoint and treat the root cause of bleeding.',
  },
  {
    icon: 'file-text',
    title: 'Automatic audit record',
    description:
      'No scrambling for paperwork during an emergency. Every tap and vital sign is timestamped into a structured PDF case summary.',
  },
  {
    icon: 'graduation-cap',
    title: 'Tiered training & drills',
    description:
      'Run Beginner, Intermediate, and Advanced simulations, quizzes, and refreshers in the same app teams use on the ward.',
  },
] as const;

export const EVIDENCE_CARDS = [
  {
    badge: 'Formative Pilot',
    title: '17 workers, 3 Kano facilities',
    description:
      'A formative pilot from April to July 2026 with nurse-midwives, doctors, and community health workers. It measured perceived usability and workflow fit, not clinical outcomes.',
  },
  {
    badge: 'Research Prototype',
    title: 'AI blood-loss estimation',
    description:
      'On-device TFLite segmentation and regression models trained on ~500 laboratory images and not yet tested on real births. It is not a clinical feature until validated with an ethics-approved clinical partner.',
  },
] as const;

export const SCALE_STAGES = [
  {
    region: 'Nigeria',
    description: 'Validate in partner facilities in Kano, then scale across states with ministry support.',
  },
  {
    region: 'West Africa',
    description: 'Expand to neighbouring countries with similar facility realities and maternal health priorities.',
  },
  {
    region: 'Africa',
    description: 'Support health systems across the continent adopting the WHO E-MOTIVE bundle.',
  },
  {
    region: 'World',
    description: 'Reach other low-resource settings worldwide where safe childbirth still depends on timely response.',
  },
] as const;

export const TEAM_MEMBERS = [
  {
    initials: 'AB',
    name: 'Aisha Baffa Abubakar',
    role: 'Lead Founder',
  },
  {
    initials: 'AY',
    name: 'Abdulhalim M. Yaro',
    role: 'Technical Lead',
  },
  {
    initials: 'MA',
    name: 'Munir K. Ammani',
    role: 'Team Member',
  },
  {
    initials: 'HB',
    name: 'Halima H. Bello',
    role: 'Team Member',
  },
] as const;

export const PARTNERSHIP_ASKS = [
  {
    title: 'Real delivery data',
    description: 'Partner facilities able to share de-identified images and records under formal ethics approval.',
  },
  {
    title: 'Ethics & clinical validation',
    description: 'Academic or clinical research partners to rigorously test accuracy and clinical impact.',
  },
  {
    title: 'Compute & cloud credits',
    description: 'Infrastructure resources to train, evaluate, and improve our on-device ML models.',
  },
  {
    title: 'Government endorsement & pilot sites',
    description: 'Ministries of health and maternal health agencies able to back structured facility pilots.',
  },
] as const;
