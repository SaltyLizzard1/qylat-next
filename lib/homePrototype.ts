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
  /** Travel topics, for the journal tabs. */
  topics: ProtoTopic[];
  /** The creative capability the piece demonstrates, for clients. */
  capability: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the 9:16 crop of a stand-in still. */
  focus?: string;
};

export const TOPICS: ProtoTopic[] = ['Destinations', 'Life Abroad', 'Adventures', 'Travel Tips'];

// Hero still, shown in a 9:16 frame. The source is square, so the crop is
// tuned to keep Liz in frame. Provisional until a vertical reel still exists.
export const HERO_IMAGE = {
  src: '/Blog/edge-post-hero.jpg',
  alt: 'Liz sitting on a rock above the sea in a sun hat and white skirt',
  focus: '62% 50%',
};

export const ABOUT_IMAGE = {
  src: '/My%20Story/onplane.jpg',
  alt: 'Liz in a straw hat in her seat on a plane',
  width: 2296,
  height: 3056,
};

// One showcase that is both the travel journal and the creative portfolio:
// every video carries travel topics for travellers and a capability label for
// clients, so nothing is shown twice. The capability line is each video's own
// portfolio capability, which can be more specific than the four service
// categories (lib/creativeOffer.ts). Never force a video into a category that
// does not describe it.
export const SHOWCASE: ProtoVideo[] = [
  {
    title: 'Phú Quốc: Wait a Year',
    topics: ['Destinations'],
    capability: 'Travel & Destination Content',
    image: '/My%20Story/happy.jpg',
    imageAlt: 'Liz smiling on a sea cliff in a pink cap',
    focus: '30% 50%',
  },
  {
    title: 'Face cream in Thailand',
    topics: ['Travel Tips'],
    capability: 'Product Storytelling & UGC',
    image: '/FB_Pic.jpg',
    imageAlt: 'Liz smiling at a table',
  },
  {
    title: 'Adventure Saturday: Ziplining',
    topics: ['Adventures'],
    capability: 'Lifestyle & Experience Content',
    image: '/My%20Story/Taiwan_Gorge.jpg',
    imageAlt: 'A forested river gorge seen from above',
  },
  {
    title: 'Phú Quốc cable car',
    topics: ['Destinations'],
    capability: 'Travel & Destination Content',
    image: '/My%20Story/Smoky_mountains.jpg',
    imageAlt: 'A pagoda on a forested mountainside above the clouds',
  },
  {
    title: 'Motorbike licence',
    topics: ['Life Abroad', 'Travel Tips'],
    capability: 'Educational and Instructional Content',
    image: '/My%20Story/mountains.jpg',
    imageAlt: 'Mountains and green valley behind a temple terrace with guardian statues',
  },
  {
    title: '4SEAS coworking',
    topics: ['Life Abroad'],
    capability: 'Business and Experience Storytelling',
    image: '/My%20Story/workingfromhoe.jpg',
    imageAlt: 'Two laptops on a beach table under colourful flags',
  },
];

// Capability mosaic for the Work With Me section: the same stills as the
// showcase, cropped differently, until distinct video stills replace them.
// Labels are the four service categories; the fourth is a card.
export const CAPABILITIES = [
  { label: 'Product Storytelling & UGC', image: '/FB_Pic.jpg', alt: 'Liz smiling at a table', focus: '50% 35%' },
  { label: 'Travel & Destination Content', image: '/My%20Story/Smoky_mountains.jpg', alt: 'A pagoda on a forested mountainside above the clouds', focus: '50% 40%' },
  { label: 'Lifestyle & Experience Content', image: '/My%20Story/workingfromhoe.jpg', alt: 'Two laptops on a beach table under colourful flags', focus: '50% 30%' },
];

export const BRIDGE_IMAGE = {
  src: '/My%20Story/bagspacked.jpg',
  alt: 'Packed suitcases and bags waiting by the door',
};

export const CREATIVE_EMAIL = 'liz@quityourlifeandtravel.com';
export const CREATIVE_INQUIRY_HREF =
  `mailto:${CREATIVE_EMAIL}?subject=${encodeURIComponent('Creative services inquiry')}` +
  `&body=${encodeURIComponent(
    ['Hi Liz,', '', 'What I would like made:', 'Who it is for:', 'Where it will be published:', 'Timeline:', 'Budget range (optional):', ''].join('\n'),
  )}`;
