export interface VerifiedPartner {
  id: string;
  name: string;
  logoPath: string;
  websiteUrl?: string;
  category: 'Corporate' | 'University' | 'NGO' | 'Community';
}

/**
 * CMS-Ready Verified Partner Logos.
 * Keep empty until official partner logos and usage permissions are provided by Beyond Community.
 * Never fabricate partner names or sponsor logos.
 */
export const VERIFIED_PARTNERS: VerifiedPartner[] = [];

export interface PartnershipValue {
  number: string;
  title: string;
  description: string;
}

export const PARTNERSHIP_VALUES: PartnershipValue[] = [
  {
    number: '01',
    title: 'Direct Youth Reach',
    description:
      'Access to an engaged network of 1,000+ Jordanian young people aged 18–27, with clear pathways for continued national reach.',
  },
  {
    number: '02',
    title: 'CSR & Brand Credibility',
    description:
      'Authentic social impact association rooted in visible, real-world community participation rather than passive digital sponsorships.',
  },
  {
    number: '03',
    title: 'Talent Pipeline',
    description:
      'Direct engagement with skilled, proactive recent graduates—70% of Beyond participants are university graduates actively preparing for career growth.',
  },
  {
    number: '04',
    title: 'Co-Branded Events',
    description:
      'Collaborative sports days, community drives, and skill workshops that create genuine on-ground engagement and memorable brand presence.',
  },
  {
    number: '05',
    title: 'Social Media Exposure',
    description:
      'Organic storytelling and brand visibility through Beyond Community’s active youth channels and event documentation.',
  },
];

export interface PartnershipOpportunity {
  id: string;
  title: string;
  summary: string;
  examples: string;
}

export const PARTNERSHIP_OPPORTUNITIES: PartnershipOpportunity[] = [
  {
    id: 'event-sponsorship',
    title: 'Event Sponsorship',
    summary: 'Co-host tournaments, outdoor sports days, Beyond Talks, or flagship community gatherings.',
    examples: 'Corporate sports days · Tournament sponsorships · Speaker series',
  },
  {
    id: 'csr',
    title: 'Corporate Social Responsibility',
    summary: 'Turn CSR budgets into measurable youth-led volunteering and community wellbeing outcomes.',
    examples: 'Beyond Iftar · Clothing banks · Neighborhood clean-ups · Orphan support',
  },
  {
    id: 'educational',
    title: 'Educational Partnerships',
    summary: 'Co-deliver practical workshops in AI, project management, entrepreneurship, and communication.',
    examples: 'Skills bootcamps · Industry mentorship · Applied project challenges',
  },
  {
    id: 'university',
    title: 'University Collaborations',
    summary: 'Bridge campus life and post-graduation readiness through joint extracurricular programming.',
    examples: 'Graduate transition labs · Student clubs · Campus sports & volunteering',
  },
  {
    id: 'community-initiatives',
    title: 'Community Initiatives',
    summary: 'Partner with NGOs and local civic groups to amplify grassroots social impact in Jordan.',
    examples: 'Joint drives · Local venue access · Shared volunteer mobilization',
  },
  {
    id: 'strategic',
    title: 'Strategic Partnerships',
    summary: 'Multi-quarter institutional alliances supporting Beyond’s goal to engage 100,000+ youth by 2028.',
    examples: 'Annual program backing · Talent pipelines · Co-created youth tracks',
  },
];

export const REVENUE_MODEL = [
  { label: 'Corporate Sponsorships', percentage: 40, note: 'Co-branded sports days, community events, and CSR activations.' },
  { label: 'Paid Workshops & Training', percentage: 25, note: 'Accessible skill-building programs and graduate training tracks.' },
  { label: 'Partnership Services', percentage: 20, note: 'Youth engagement activations and collaborative institutional programs.' },
  { label: 'Selective Grants', percentage: 15, note: 'Mission-aligned grants supporting community impact expansion.' },
] as const;

export const PARTNERSHIP_TYPES = [
  'Event Sponsorship',
  'Corporate Social Responsibility (CSR)',
  'Educational Partnership',
  'University Collaboration',
  'Community Initiative',
  'Strategic Partnership',
] as const;
