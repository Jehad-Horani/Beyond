export const SITE = {
  name: 'Beyond Community',
  shortName: 'BEYOND',
  tagline: 'Empowering Youth. Building Futures.',
  campaignLine: 'Life Happens Beyond the Screen.',
  location: 'Amman, Jordan',
  websiteDisplay: 'beyond.cmty',
  email: 'beyondcommunity24@gmail.com',
  instagramHandle: '@beyond.cmty',
  instagramUrl: 'https://www.instagram.com/beyond.cmty/',
  // Populate once official LinkedIn company URL is confirmed
  linkedinUrl: '' as string,
  logoPath: '/assets/aistudio/IMG_4972_aa4afcbd.jpeg',
} as const;

export const MEDIA = {
  heroGathering: '/src/assets/images/hero_community_gathering_1796336870206.jpg',
  beyondSport: '/src/assets/images/pillar_beyond_sport_1796336869763.jpg',
  beyondVolunteering: '/src/assets/images/pillar_beyond_volunteering_1796336871658.jpg',
  beyondTheBox: '/src/assets/images/pillar_beyond_the_box_1796336871518.jpg',
  outdoorHike: '/src/assets/images/experience_outdoor_hike_1796336872889.jpg',
  aboutCircle: '/src/assets/images/about_youth_circle_1796336875664.jpg',
} as const;

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'youth-engaged',
    value: 1000,
    suffix: '+',
    label: 'Young People Engaged',
    context: 'Ages 18–27 across Jordan',
  },
  {
    id: 'partnerships',
    value: 40,
    suffix: '+',
    label: 'Company & Community Partnerships',
    context: 'Private sector, universities & civil society',
  },
  {
    id: 'sport-events',
    value: 60,
    suffix: '+',
    label: 'Sport Events',
    context: 'Tournaments, hikes & team sessions',
  },
  {
    id: 'volunteering-events',
    value: 30,
    suffix: '+',
    label: 'Volunteering & Extracurricular Events',
    context: 'Civic initiatives & workshops',
  },
];

export const PORTFOLIO_FACTS = {
  coreAgeRange: '18–27',
  graduatesShare: '70%',
  graduatesNote: 'of participants are university graduates navigating early career transitions (2025 Portfolio).',
  targetYouth2028: '100,000+',
  targetYear: '2028',
  targetNote: '2028 Strategic Goal: Engage over 100,000 young people across Jordan through scalable youth-led programs.',
} as const;

export interface AudienceProfile {
  id: string;
  title: string;
  ageRange: string;
  status: string;
  summary: string;
  needs: string[];
}

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'new-graduate',
    title: 'The New Graduate',
    ageRange: 'Age 21–24',
    status: 'Job-seeking & transitioning',
    summary:
      'Stepping out of university and searching for momentum, practical direction, and a supportive peer community.',
    needs: ['Direction & clarity', 'Personal confidence', 'Real-world projects', 'Certifications', 'Peer networks'],
  },
  {
    id: 'aspiring-builder',
    title: 'The Aspiring Builder',
    ageRange: 'Age 22–27',
    status: 'Idea-driven & ambitious',
    summary:
      'Full of energy and creative ideas, looking for structure, hands-on workshops, mentorship, and collaborators who build.',
    needs: ['Structured learning', 'Practical workshops', 'Mentors', 'Cross-discipline collaboration', 'Active community'],
  },
  {
    id: 'change-maker',
    title: 'The Change-Maker',
    ageRange: 'Age 20–26',
    status: 'Civic-minded & community-oriented',
    summary:
      'Motivated to turn empathy into real action through organized volunteering, leadership roles, and measurable local impact.',
    needs: ['Meaningful civic action', 'Volunteering leadership', 'Community organizing', 'Measurable impact'],
  },
];

export const MISSION_POINTS: string[] = [
  'Reduce the harmful impact of excessive social media use among Jordanian youth aged 18–27.',
  'Provide meaningful real-world alternatives through sport, volunteering, and skill-building.',
  'Empower recent graduates with life skills, digital literacy, and professional networks.',
  'Build bridges between youth, the private sector, universities, and civil society.',
  'Generate sustained social impact through a self-financing social enterprise model.',
];

export const VISION_STATEMENT =
  'Our vision is to build a generation of socially aware, empowered, and creative young leaders — who choose real experiences over screens, and use their energy to create positive change beyond limits.';

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Partners', to: '/partners' },
] as const;
