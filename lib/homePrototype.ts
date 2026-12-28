/**
 * PROTOTYPE CONTENT for the homepage redesign preview. Not Sanity records.
 *
 * The homepage's selected work points at the real video records in
 * data/videos.ts by slug; this file only says how the homepage files them. Work types are unconfirmed and default to
 * independent editorial, which can understate but never overstate a
 * relationship with a business.
 *
 * Once the real video records exist in Sanity, these sections read from
 * lib/videos.ts instead and this file is deleted.
 */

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

/**
 * A homepage tile: which video record it shows (data/videos.ts, by slug) and
 * how the homepage files it. The title, YouTube ID, summary and capability
 * come from the record, so they are written once.
 */
export type ProtoVideo = {
  slug: string;
  /** Filter category on the homepage. */
  category: ProtoCategory;
  /** Short format label on the tile, such as Product or How-to. */
  format: string;
};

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

// Selected work on the homepage: the six videos Liz chose, in this order.
export const SHOWCASE: ProtoVideo[] = [
  { slug: 'phu-quoc-watch-before-you-book', category: 'travel', format: 'Destination' },
  { slug: 'thailand-face-cream-read-the-box', category: 'ugc', format: 'Product' },
  { slug: 'chiang-mai-zipline-scared-of-heights', category: 'life', format: 'Experience' },
  { slug: 'thailand-shopping-like-costco', category: 'ugc', format: 'Product' },
  { slug: 'phu-quoc-scooter-or-grab', category: 'ugc', format: 'App' },
  { slug: 'thai-motorbike-licence-from-scratch', category: 'edu', format: 'How-to' },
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
