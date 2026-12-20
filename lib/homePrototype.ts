/**
 * PROTOTYPE CONTENT for the homepage redesign preview. Not Sanity records.
 *
 * Titles are Liz's real videos, named in the redesign brief. The images are
 * stand-in stills from the site's own photo library: the videos' own
 * thumbnails are not yet in the repository, so each still is provisional and
 * is listed for replacement. Work types are unconfirmed and default to
 * independent editorial, which can understate but never overstate a
 * relationship with a business.
 *
 * Once the real video records exist in Sanity, these sections read from
 * lib/videos.ts instead and this file is deleted.
 */

export type ProtoTopic = 'Destinations' | 'Life Abroad' | 'Adventures' | 'Travel Tips';

export type ProtoVideo = {
  title: string;
  topics: ProtoTopic[];
  image: string;
  imageAlt: string;
  shape: 'landscape' | 'vertical';
  /** Creative portfolio only: the capability the piece demonstrates. */
  capability?: string;
};

export const TOPICS: ProtoTopic[] = ['Destinations', 'Life Abroad', 'Adventures', 'Travel Tips'];

export const HERO_IMAGE = {
  src: '/Blog/edge-post-hero.jpg',
  alt: 'Liz sitting on a rock above the sea in a sun hat and white skirt',
  width: 992,
  height: 1002,
};

export const ABOUT_IMAGE = {
  src: '/My%20Story/onplane.jpg',
  alt: 'Liz in a straw hat in her seat on a plane',
  width: 2296,
  height: 3056,
};

export const JOURNAL: ProtoVideo[] = [
  {
    title: 'Phú Quốc: Wait a Year',
    topics: ['Destinations'],
    image: '/My%20Story/happy.jpg',
    imageAlt: 'Liz smiling on a sea cliff in a pink cap',
    shape: 'landscape',
  },
  {
    title: 'Adventure Saturday: Ziplining',
    topics: ['Adventures'],
    image: '/My%20Story/Taiwan_Gorge.jpg',
    imageAlt: 'A forested river gorge seen from above',
    shape: 'vertical',
  },
  {
    title: 'Motorbike licence',
    topics: ['Life Abroad', 'Travel Tips'],
    image: '/My%20Story/mountains.jpg',
    imageAlt: 'Mountains and green valley behind a temple terrace with guardian statues',
    shape: 'vertical',
  },
];

export const PORTFOLIO: ProtoVideo[] = [
  {
    title: 'Face cream in Thailand',
    topics: ['Travel Tips'],
    image: '/FB_Pic.jpg',
    imageAlt: 'Liz smiling at a table',
    shape: 'vertical',
    capability: 'UGC and product storytelling',
  },
  {
    title: 'Phú Quốc cable car',
    topics: ['Destinations'],
    image: '/My%20Story/Smoky_mountains.jpg',
    imageAlt: 'A pagoda on a forested mountainside above the clouds',
    shape: 'vertical',
    capability: 'Destination and cinematic storytelling',
  },
  {
    title: '4SEAS coworking',
    topics: ['Life Abroad'],
    image: '/My%20Story/workingfromhoe.jpg',
    imageAlt: 'Two laptops on a beach table under colourful flags',
    shape: 'vertical',
    capability: 'Experience and business storytelling',
  },
];

export const SERVICES = [
  { name: 'Original video content', line: 'Concept, filming and edit, made for where it will be watched.' },
  { name: 'UGC and product storytelling', line: 'Real use, real places, from a customer’s point of view.' },
  { name: 'Destination and experience content', line: 'What a place or a stay actually feels like.' },
  { name: 'Educational content', line: 'Clear explainers that help people decide and act.' },
  { name: 'Creative editing and compilation', line: 'A finished story built from footage you already have.' },
];

export const PROCESS = ['Brief', 'Plan', 'Film', 'Edit', 'Deliver'];

export const CREATIVE_EMAIL = 'liz@quityourlifeandtravel.com';
export const CREATIVE_INQUIRY_HREF =
  `mailto:${CREATIVE_EMAIL}?subject=${encodeURIComponent('Creative services inquiry')}` +
  `&body=${encodeURIComponent(
    ['Hi Liz,', '', 'What I would like made:', 'Who it is for:', 'Where it will be published:', 'Timeline:', 'Budget range (optional):', ''].join('\n'),
  )}`;
