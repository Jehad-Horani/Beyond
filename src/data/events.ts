import { MEDIA } from './site';

export type EventCategory =
  | 'Sport'
  | 'Volunteering'
  | 'Beyond the Box'
  | 'Workshops'
  | 'Community Activities';

export type RegistrationStatus = 'Open' | 'Waitlist' | 'Closed' | 'Completed';

export interface BeyondEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time?: string;
  location?: string;
  shortDescription: string;
  fullDescription: string;
  whatToExpect: string[];
  registrationStatus: RegistrationStatus;
  image: string;
  imageAlt: string;
  isHistoricalArchive?: boolean;
}

export const EVENT_CATEGORIES: Array<'All Events' | EventCategory> = [
  'All Events',
  'Sport',
  'Volunteering',
  'Beyond the Box',
  'Workshops',
  'Community Activities',
];

/**
 * CMS-Ready Upcoming Events Array.
 * Kept empty until Beyond Community publishes confirmed dates and venues.
 * Never populate with fabricated dates or locations.
 *
 * Example item shape when publishing a real event:
 * {
 *   id: 'spring-hike-2026',
 *   title: 'Beyond Sport Trail Hike',
 *   category: 'Sport',
 *   date: 'Confirmed Date',
 *   time: 'Confirmed Time',
 *   location: 'Confirmed Venue, Jordan',
 *   shortDescription: '...',
 *   fullDescription: '...',
 *   whatToExpect: ['...'],
 *   registrationStatus: 'Open',
 *   image: MEDIA.outdoorHike,
 *   imageAlt: '...',
 * }
 */
export const UPCOMING_EVENTS: BeyondEvent[] = [];

/**
 * Verified Past Event Records (sourced from existing Beyond Community site).
 */
export const PAST_EVENTS: BeyondEvent[] = [
  {
    id: 'beyond-sport-dodgeball-finals-oct-2025',
    title: 'Beyond Sport Dodgeball Finals',
    category: 'Sport',
    date: 'October 2025',
    location: 'Amman, Jordan',
    shortDescription:
      'High-energy team challenge and finals showdown bringing young competitors and community supporters together on the court.',
    fullDescription:
      'Part of Beyond Community’s 60+ sports events across Jordan, the Beyond Sport Dodgeball Finals brought teams together for an energetic tournament built around teamwork, fair play, and genuine face-to-face camaraderie.',
    whatToExpect: [
      'Structured tournament brackets and team challenges',
      'Welcoming atmosphere for both returning players and newcomers',
      'Post-match community mingling off the screen',
    ],
    registrationStatus: 'Completed',
    image: MEDIA.beyondSport,
    imageAlt: 'Representative sports photography illustrating team play in Amman',
    isHistoricalArchive: true,
  },
];

/**
 * Verified Program Tracks available for upcoming session interest registration.
 */
export const INTEREST_TRACK_OPTIONS: string[] = [
  'Next Beyond Sport Session (Dodgeball, Badminton, Hiking, Frisbee)',
  'Next Beyond Volunteering Initiative (Clean-ups, Community Support, Seasonal Drives)',
  'Next Beyond the Box Workshop (AI, Leadership, PMP, Entrepreneurship, Creative)',
  'Beyond Talks & Community Gatherings',
  'All Upcoming Beyond Community Announcements',
];
