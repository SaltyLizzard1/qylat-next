/**
 * REAL VIDEO RECORDS kept in code until they move into Sanity.
 *
 * The six videos Liz chose on 28 December 2026, all public Shorts on her
 * channel (LIT - Liz in Thailand, @lizinthailand). Titles, summaries, topics
 * and capabilities come from her doc "Living Portfolio: first six video
 * records" and are drafts until she approves them.
 *
 * Same shape as a Sanity query result (see lib/videos.ts), so moving a record
 * into Sanity is a copy: create it in Studio with the same slug and delete it
 * here. A Sanity record with the same slug always wins.
 *
 * Server-safe and client-safe: plain data, no imports.
 *
 * Every record is Independent editorial. No brand is named in brandName,
 * because no business commissioned or paid for any of them.
 * showOnCreative is on for review on the preview. Before a production merge,
 * each video's clearance items in Liz's doc must be passed, or its
 * showOnCreative set to false.
 */

const term = (title: string, slug: string, description: string | null = null) => ({ title, slug, description });

export const VIDEO_TOPICS = [
  term('Phu Quoc', 'phu-quoc', "Vietnam's island, before you book and once you are there."),
  term('Chiang Mai adventures', 'chiang-mai-adventures', 'Things to do around Chiang Mai, tried and rated.'),
  term('Living in Thailand', 'living-in-thailand', 'The everyday details of building a life here.'),
  term('Shopping in Thailand', 'shopping-in-thailand', null),
];

export const VIDEO_CAPABILITIES = [
  term('UGC and product storytelling', 'ugc-product-storytelling', 'Showing a product or service in use, from a real customer point of view.'),
  term('Educational and instructional content', 'educational-instructional', 'Explaining a process or a decision clearly enough that people can act on it.'),
  term('Destination and lifestyle storytelling', 'destination-lifestyle', 'Places, food and daily life, filmed the way they actually feel.'),
  term('Narrative video editing', 'narrative-editing', 'A real story, cut so people stay to the end.'),
];

const T = Object.fromEntries(VIDEO_TOPICS.map((t) => [t.slug, t]));
const C = Object.fromEntries(VIDEO_CAPABILITIES.map((c) => [c.slug, c]));

const record = (r: {
  slug: string;
  title: string;
  youtubeId: string;
  summary: string;
  topic: string;
  capability: string;
  publishedAt?: string;
}) => ({
  _id: `static-${r.slug}`,
  _updatedAt: '2026-12-28T00:00:00Z',
  title: r.title,
  slug: r.slug,
  youtubeId: r.youtubeId,
  aspectRatio: 'vertical',
  workType: 'editorial',
  brandName: null,
  summary: r.summary,
  transcript: null,
  durationSeconds: null,
  showOnCreative: true,
  publishedAt: r.publishedAt ?? null,
  topics: [T[r.topic]],
  capabilities: [C[r.capability]],
});

export const VIDEO_RECORDS = [
  record({
    slug: 'phu-quoc-watch-before-you-book',
    title: 'Thinking about booking Phu Quoc? Watch this first',
    youtubeId: 'LV2hVlTqBbw',
    summary: 'A quick, honest verdict for anyone deciding whether to book Phu Quoc now, so you know what to expect before you go.',
    topic: 'phu-quoc',
    capability: 'destination-lifestyle',
  }),
  record({
    slug: 'thailand-face-cream-read-the-box',
    title: 'Buying face cream in Thailand? Read the box',
    youtubeId: 'CMg0hWSIBqg',
    summary: 'Many familiar skincare brands in Thailand sell brightening versions, so look for radiant, glow or bright on the label before you buy.',
    topic: 'living-in-thailand',
    capability: 'ugc-product-storytelling',
    publishedAt: '2026-12-16',
  }),
  record({
    slug: 'chiang-mai-zipline-scared-of-heights',
    title: "Scared of heights? Here's what a zipline in Chiang Mai is really like",
    youtubeId: 'JntkxkjoG_U',
    summary: 'For anyone who wants to try a zipline but freezes at heights: a short, funny story from the line-up to the ride.',
    topic: 'chiang-mai-adventures',
    capability: 'narrative-editing',
  }),
  record({
    slug: 'thailand-shopping-like-costco',
    title: "Shopping in Thailand like it's Costco",
    youtubeId: 'uekVNSSlQRc',
    summary: 'Where to stock up in Thailand when you miss bulk shopping back home, and what you get for your money.',
    topic: 'shopping-in-thailand',
    capability: 'ugc-product-storytelling',
    publishedAt: '2026-12-02',
  }),
  record({
    slug: 'phu-quoc-scooter-or-grab',
    title: 'Renting a scooter in Phu Quoc? Read the roads first',
    youtubeId: 'mYod8Cu2llc',
    summary: "A first-person ride on Phu Quoc's rough roads, and why booking a Grab can be the easier way to get around.",
    topic: 'phu-quoc',
    capability: 'ugc-product-storytelling',
  }),
  record({
    slug: 'thai-motorbike-licence-from-scratch',
    title: 'Getting a Thai motorbike licence from scratch',
    youtubeId: '-NLo8scJHd0',
    summary: 'What getting a Thai motorbike licence from scratch actually involves, so you can walk in knowing what to expect.',
    topic: 'living-in-thailand',
    capability: 'educational-instructional',
  }),
];
