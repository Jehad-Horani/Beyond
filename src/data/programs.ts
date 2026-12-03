import { MEDIA } from './site';

export interface ProgramPillar {
  id: 'beyond-sport' | 'beyond-volunteering' | 'beyond-the-box';
  number: string;
  name: string;
  headline: string;
  shortDescription: string;
  introduction: string;
  purpose: string;
  activities: string[];
  participantGains: string[];
  image: string;
  imageAlt: string;
  imageNote: string;
  relatedEventCategory: string;
  verifiedHighlight: string;
}

export const PROGRAMS: ProgramPillar[] = [
  {
    id: 'beyond-sport',
    number: '01',
    name: 'Beyond Sport',
    headline: 'Move Together. Grow Together.',
    shortDescription:
      'From team sports to outdoor adventures, we create experiences that promote physical wellbeing, confidence, teamwork, and genuine social connections.',
    introduction:
      'Beyond Sport replaces passive hours behind a phone with high-energy movement, outdoor trails, and inclusive team play. Whether you are joining your first casual match or competing in a full league, every session is built around camaraderie rather than exclusion.',
    purpose:
      'Build consistent physical wellbeing, break social isolation, and create an accessible environment where young people form real friendships through shared teamwork.',
    activities: [
      'Dodgeball',
      'Badminton',
      'Hiking',
      'Frisbee',
      'Team tournaments',
      'Corporate-sponsored sports days',
    ],
    participantGains: [
      'Stronger physical energy and healthier weekly routines',
      'Confidence from stepping into welcoming team environments',
      'Authentic friendships forged face-to-face off the screen',
      'Teamwork, communication, and fair-play leadership under pressure',
    ],
    image: MEDIA.beyondSport,
    imageAlt: 'Young adults playing an energetic outdoor frisbee team session in sunlit Amman',
    imageNote: 'Representative activity photography illustrating Beyond Sport.',
    relatedEventCategory: 'Sport',
    verifiedHighlight: '60+ sport events organized across Jordan',
  },
  {
    id: 'beyond-volunteering',
    number: '02',
    name: 'Beyond Volunteering',
    headline: 'Turn Your Energy Into Impact.',
    shortDescription:
      'We transform the desire to make a difference into meaningful action through volunteering initiatives, community service, and youth-led social projects.',
    introduction:
      'Beyond Volunteering turns good intentions into organized, measurable neighborhood action. Young people step up not just as participants, but as coordinators and team leads driving seasonal and year-round social initiatives across Jordan.',
    purpose:
      'Channel youth energy into tangible civic responsibility, deepen empathy, and give young Jordanians direct ownership over community-led social impact.',
    activities: [
      'Community clean-ups',
      'Orphan support initiatives',
      'Clothing banks',
      'Beyond Iftar',
      'Ramadan volunteering',
      'Youth leadership opportunities',
    ],
    participantGains: [
      'Direct experience planning and executing community initiatives',
      'Leadership responsibility coordinating volunteer teams on the ground',
      'A deeper sense of civic purpose and belonging in Jordan',
      'Tangible community outcomes you can see and feel firsthand',
    ],
    image: MEDIA.beyondVolunteering,
    imageAlt: 'Young volunteers collaborating outdoors organizing community care boxes and neighborhood greening',
    imageNote: 'Representative activity photography illustrating Beyond Volunteering.',
    relatedEventCategory: 'Volunteering',
    verifiedHighlight: '30+ volunteering and extracurricular events delivered',
  },
  {
    id: 'beyond-the-box',
    number: '03',
    name: 'Beyond the Box',
    headline: 'Learn Beyond the Ordinary.',
    shortDescription:
      'Practical learning experiences that help young people develop professional, creative, and personal skills through workshops, talks, and hands-on activities.',
    introduction:
      'Designed especially for university students and recent graduates navigating the leap into the workforce, Beyond the Box blends practical professional training with creative exploration. Sessions are interactive, peer-driven, and anchored in skills employers and founders actually value.',
    purpose:
      'Bridge the gap between university theory and real-world readiness through hands-on workshops, digital fluency, employability training, and creative expression.',
    activities: [
      'AI and digital productivity',
      'Leadership & emotional intelligence',
      'Communication & English language',
      'PMP fundamentals & project management',
      'Entrepreneurship',
      'Photography & creative workshops',
      'Beyond Talks',
    ],
    participantGains: [
      'Job-ready digital productivity, AI, and project management fundamentals',
      'Stronger public speaking, communication, and workplace confidence',
      'Creative outlets in photography, design thinking, and storytelling',
      'Direct connections with mentors, peers, and private-sector speakers',
    ],
    image: MEDIA.beyondTheBox,
    imageAlt: 'Young graduates collaborating around a sunlit studio table with notebooks and laptops during a workshop',
    imageNote: 'Representative activity photography illustrating Beyond the Box.',
    relatedEventCategory: 'Beyond the Box',
    verifiedHighlight: '70% of Beyond participants are university graduates building career momentum',
  },
];
