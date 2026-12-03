export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedinUrl?: string;
}

/**
 * Editable CMS-Ready Team Directory.
 * Intentionally empty until Beyond Community supplies verified team names, roles, bios, and portraits.
 * Never populate with fabricated individuals.
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export interface OrganizingUnit {
  number: string;
  title: string;
  focus: string;
}

export const ORGANIZING_UNITS: OrganizingUnit[] = [
  {
    number: '01',
    title: 'Beyond Sport Coordination',
    focus: 'Designing inclusive leagues, outdoor hikes, and corporate-sponsored sports days across Jordan.',
  },
  {
    number: '02',
    title: 'Volunteering & Civic Action',
    focus: 'Leading Ramadan initiatives, Beyond Iftar, neighborhood clean-ups, clothing banks, and orphan support drives.',
  },
  {
    number: '03',
    title: 'Beyond the Box Learning',
    focus: 'Curating practical workshops, Beyond Talks, mentorship circles, and career-readiness sessions for graduates.',
  },
  {
    number: '04',
    title: 'Partnerships & Community Growth',
    focus: 'Connecting youth energy with private-sector sponsors, universities, and civil society institutions.',
  },
];
