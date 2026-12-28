/**
 * PROTOTYPE CONTENT for the homepage redesign preview. Not Sanity records.
 *
 * The six videos Liz chose on 28 December 2026. Titles are drafts for Liz to
 * approve. Each tile shows a frame from its own video and plays the posted
 * Short. Work types are unconfirmed and default to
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
  /** The posted Short, on Liz's YouTube channel. */
  youtubeId: string;
  /** A 9:16 frame from the same video. */
  image: string;
  imageAlt: string;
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
    topics: ['Destinations'],
    capability: 'Travel & Destination Content',
    youtubeId: 'LV2hVlTqBbw',
    image: '/images/stills/phu-quoc-wait.jpg',
    imageAlt: 'Liz in a pink cap under palm trees, holding up one finger',
  },
  {
    title: 'Buying face cream in Thailand',
    topics: ['Life Abroad', 'Travel Tips'],
    capability: 'Product Storytelling & UGC',
    youtubeId: 'CMg0hWSIBqg',
    image: '/images/stills/face-cream-look.jpg',
    imageAlt: 'Liz with a towel around her hair, eyes closed and smiling',
  },
  {
    title: 'Scared of heights, on a zipline',
    topics: ['Adventures'],
    capability: 'Lifestyle & Experience Content',
    youtubeId: 'JntkxkjoG_U',
    image: '/images/stills/zipline.jpg',
    imageAlt: 'Liz on a zipline with her arms spread above a green forest',
  },
  {
    title: 'Shopping Thailand like it’s Costco',
    topics: ['Life Abroad'],
    capability: 'Product Storytelling & UGC',
    youtubeId: 'uekVNSSlQRc',
    image: '/images/stills/makro.jpg',
    imageAlt: 'The red front of a Makro store under a blue sky',
  },
  {
    title: 'Renting a scooter in Phú Quốc? Skip it',
    topics: ['Destinations', 'Travel Tips'],
    capability: 'Product Storytelling & UGC',
    youtubeId: 'mYod8Cu2llc',
    image: '/images/stills/phu-quoc-scooter.jpg',
    imageAlt: 'A deeply rutted mud road seen from a scooter',
  },
  {
    title: 'A Thai motorbike licence from scratch',
    topics: ['Life Abroad', 'Travel Tips'],
    capability: 'Educational and Instructional Content',
    youtubeId: '-NLo8scJHd0',
    image: '/images/stills/motorbike-licence.jpg',
    imageAlt: 'Liz wearing a motorbike helmet with the visor down',
  },
];

// Capability mosaic for the Work With Me section: frames the
// showcase does not use, so nothing appears twice.
// Labels are the four service categories; the fourth is a card.
export const CAPABILITIES = [
  { label: 'Product Storytelling & UGC', image: '/images/stills/face-cream-jars.jpg', alt: 'Liz holding up two jars of face cream', focus: '50% 62%' },
  { label: 'Travel & Destination Content', image: '/images/stills/phu-quoc-starfish.jpg', alt: 'A red starfish held up in front of the sea', focus: '50% 60%' },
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
