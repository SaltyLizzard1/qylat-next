/**
 * PROTOTYPE CONTENT for the homepage redesign preview. Not Sanity records.
 *
 * The six videos Liz chose on 28 December 2026, all posted as Shorts on her
 * channel (LIT - Liz in Thailand, @lizinthailand); Liz chose to use the
 * versions on YouTube now. Titles are drafts for Liz to approve. A video with a
 * YouTube ID shows its own thumbnail and plays; image is only a fallback. Work types are unconfirmed and default to
 * independent editorial, which can understate but never overstate a
 * relationship with a business.
 *
 * Once the real video records exist in Sanity, these sections read from
 * lib/videos.ts instead and this file is deleted.
 */

export type ProtoTopic = 'Destinations' | 'Life Abroad' | 'Adventures' | 'Travel Tips';

/** Service categories, for the homepage filters (the four on /creative, with How-to for educational work). */
export type ProtoCategory = 'ugc' | 'travel' | 'life' | 'edu';

export const CATEGORIES: { id: ProtoCategory; label: string; short: string }[] = [
  { id: 'ugc', label: 'Product & UGC', short: 'Product & UGC' },
  { id: 'travel', label: 'Travel & Destination', short: 'Travel' },
  { id: 'life', label: 'Lifestyle & Experience', short: 'Lifestyle' },
  { id: 'edu', label: 'How-to', short: 'How-to' },
];

/**
 * The 30-second intro reel for the hero ("Meet Liz in 30 seconds"). Not filmed
 * yet. Until it has a YouTube ID the hero shows a still and no play button.
 */
export const INTRO_REEL_YOUTUBE_ID: string | undefined = undefined;

export type ProtoVideo = {
  title: string;
  /** Filter category on the homepage. */
  category: ProtoCategory;
  /** Short format label on the tile, such as Product or How-to. */
  format: string;
  /** Travel topics, for the journal tabs. */
  topics: ProtoTopic[];
  /** The creative capability the piece demonstrates, for clients. */
  capability: string;
  /** A posted Short: the tile shows its own thumbnail and plays it. */
  youtubeId?: string;
  /** Stand-in still until the video has a YouTube ID. */
  image?: string;
  imageAlt?: string;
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
    title: 'Phú Quốc: wait a year?',
    youtubeId: 'LV2hVlTqBbw',
    category: 'travel',
    format: 'Destination',
    topics: ['Destinations'],
    capability: 'Travel & Destination Content',
    image: '/My%20Story/happy.jpg',
    imageAlt: 'Liz smiling on a sea cliff in a pink cap',
    focus: '30% 50%',
  },
  {
    title: 'Buying face cream? Read the box',
    category: 'ugc',
    format: 'Product',
    topics: ['Life Abroad', 'Travel Tips'],
    capability: 'Product Storytelling & UGC',
    youtubeId: 'CMg0hWSIBqg',
  },
  {
    title: 'Scared of heights, on a zipline',
    youtubeId: 'JntkxkjoG_U',
    category: 'life',
    format: 'Experience',
    topics: ['Adventures'],
    capability: 'Lifestyle & Experience Content',
    image: '/My%20Story/Taiwan_Gorge.jpg',
    imageAlt: 'A forested river gorge seen from above',
  },
  {
    title: 'Shopping Thailand like it’s Costco',
    category: 'ugc',
    format: 'Product',
    topics: ['Life Abroad'],
    capability: 'Product Storytelling & UGC',
    youtubeId: 'uekVNSSlQRc',
  },
  {
    title: 'Scooter in Phú Quốc? Take a Grab',
    youtubeId: 'mYod8Cu2llc',
    category: 'ugc',
    format: 'App',
    topics: ['Destinations', 'Travel Tips'],
    capability: 'Product Storytelling & UGC',
    image: '/My%20Story/Smoky_mountains.jpg',
    imageAlt: 'A pagoda on a forested mountainside above the clouds',
  },
  {
    title: 'A Thai motorbike licence from scratch',
    youtubeId: '-NLo8scJHd0',
    category: 'edu',
    format: 'How-to',
    topics: ['Life Abroad', 'Travel Tips'],
    capability: 'Educational and Instructional Content',
    image: '/My%20Story/mountains.jpg',
    imageAlt: 'Mountains and green valley behind a temple terrace with guardian statues',
  },
];

// Capability mosaic for the Work With Me section: stand-in stills until
// distinct video stills replace them.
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
