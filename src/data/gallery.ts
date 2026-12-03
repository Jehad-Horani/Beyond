import { MEDIA } from './site';

export type GalleryCategory =
  | 'All'
  | 'Beyond Sport'
  | 'Beyond Volunteering'
  | 'Beyond the Box'
  | 'Community Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  editorialNote: string;
  image: string;
  alt: string;
  aspect: 'tall' | 'landscape' | 'wide' | 'square';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Beyond Sport',
  'Beyond Volunteering',
  'Beyond the Box',
  'Community Events',
];

/**
 * Editable CMS-Ready Gallery Collection.
 * Uses representative editorial photography illustrating Beyond's program tracks until
 * official archival event photography is uploaded by Beyond Community.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-gathering',
    title: 'Conversations Over Amman’s Skyline',
    category: 'Community Events',
    caption: 'Face-to-face connection and peer community — stepping away from endless feeds into real conversations.',
    editorialNote: 'Representative activity photography · Community Events',
    image: MEDIA.heroGathering,
    alt: 'Young Jordanian men and women laughing and talking together on a sunlit limestone terrace in Amman',
    aspect: 'landscape',
  },
  {
    id: 'gal-circle',
    title: 'Youth Organizers Planning Circle',
    category: 'Community Events',
    caption: 'Youth-led planning sessions where ideas for new sports days, workshops, and volunteering drives take shape.',
    editorialNote: 'Representative activity photography · Community Events',
    image: MEDIA.aboutCircle,
    alt: 'Young community organizers sitting in a sunlit courtyard circle in Amman with notebooks and coffee',
    aspect: 'tall',
  },
  {
    id: 'gal-sport',
    title: 'Team Play & Movement in the Open Air',
    category: 'Beyond Sport',
    caption: 'High-energy court sessions designed around teamwork, physical wellbeing, and genuine friendship.',
    editorialNote: 'Representative activity photography · Beyond Sport',
    image: MEDIA.beyondSport,
    alt: 'Young adults playing an outdoor team frisbee match on a sunlit sports court in Amman',
    aspect: 'landscape',
  },
  {
    id: 'gal-volunteering',
    title: 'Hands-On Neighborhood Action',
    category: 'Beyond Volunteering',
    caption: 'Organizing care supplies and local greening efforts where empathy turns into measurable civic action.',
    editorialNote: 'Representative activity photography · Beyond Volunteering',
    image: MEDIA.beyondVolunteering,
    alt: 'Young volunteers outdoors organizing care boxes and saplings together in a neighborhood park',
    aspect: 'square',
  },
  {
    id: 'gal-box',
    title: 'Collaborative Skill-Building Studio',
    category: 'Beyond the Box',
    caption: 'Interactive workshops equipping graduates with practical AI, project management, and entrepreneurial tools.',
    editorialNote: 'Representative activity photography · Beyond the Box',
    image: MEDIA.beyondTheBox,
    alt: 'Young Jordanian graduates collaborating around a wooden table with laptops and sketches in a sunlit studio',
    aspect: 'landscape',
  },
  {
    id: 'gal-hike',
    title: 'Beyond the Screen on Jordan’s Trails',
    category: 'Beyond Sport',
    caption: 'Outdoor hiking adventures across Jordan’s ridges that build endurance, perspective, and lasting friendships.',
    editorialNote: 'Representative activity photography · Beyond Sport',
    image: MEDIA.outdoorHike,
    alt: 'Group of young Jordanian friends hiking together along a sunlit limestone ridge trail at golden hour',
    aspect: 'wide',
  },
];
