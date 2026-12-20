/**
 * SAMPLE RECORDS FOR DEVELOPMENT ONLY. Not real portfolio items.
 *
 * lib/videos.ts uses these only locally (QYLAT_VIDEO_FIXTURES=1) or on a
 * Vercel preview whose Sanity dataset has no video yet. They never reach a
 * production deployment, a sitemap or a search index: every page that shows
 * them is noindex and carries a visible sample banner.
 *
 * The capability titles are the five initial categories Liz proposed; the
 * topics reflect subjects of her existing videos. Both lists are edited in
 * Sanity for real content. Every video points at YouTube's first public
 * upload (jNQXAC9IVRw) so the embed can be tested, and every title says it
 * is a sample. Records deliberately leave out different optional fields to
 * exercise the missing-field paths. Three are marked vertical to exercise the
 * 9:16 layout; because the shared test clip is itself 4:3, those show it
 * letterboxed in the player, which a real vertical Short does not.
 */

const term = (title: string, slug: string, description: string | null = null) => ({ title, slug, description });

const capabilities = [
  term('UGC and product storytelling', 'ugc-product-storytelling', 'Showing a product or service in use, from a real customer point of view.'),
  term('Educational and instructional content', 'educational-instructional', 'Explaining a process or a decision clearly enough that people can act on it.'),
  term('Destination and lifestyle storytelling', 'destination-lifestyle', 'Places, food and daily life, filmed the way they actually feel.'),
  term('Narrative video editing', 'narrative-editing', null),
  term('Video editing and compilation', 'editing-compilation', 'Building a finished piece from existing or client-supplied footage.'),
];

const topics = [
  term('Visas and paperwork', 'visas-paperwork'),
  term('Money and banking', 'money-banking'),
  term('Daily life in Chiang Mai', 'daily-life-chiang-mai'),
  term('Festivals and events', 'festivals-events'),
  term('Tech for living abroad', 'tech-living-abroad'),
];

const T = Object.fromEntries(topics.map((t) => [t.slug, t]));
const C = Object.fromEntries(capabilities.map((c) => [c.slug, c]));

const SAMPLE_YOUTUBE_ID = 'jNQXAC9IVRw';

const SAMPLE_TRANSCRIPT =
  'Sample transcript for development.\n\nThis paragraph stands in for a real transcript so the layout, the expand control and long text wrapping can be checked.\n\nReal transcripts come from the video record in Sanity.';

export const SAMPLE_VIDEO_DATA = {
  topics,
  capabilities,
  videos: [
    {
      _id: 'sample-1',
      aspectRatio: 'landscape',
      _updatedAt: '2026-12-01T00:00:00Z',
      title: 'Sample video: a visa agency walkthrough',
      slug: 'sample-visa-agency-walkthrough',
      youtubeId: SAMPLE_YOUTUBE_ID,
      workType: 'editorial',
      brandName: 'Sample Visa Agency',
      summary: 'Sample summary. Every field is filled in on this record: brand, duration, transcript, topics and capabilities.',
      transcript: SAMPLE_TRANSCRIPT,
      durationSeconds: 245,
      thumbnailAlt: 'Sample thumbnail',
      showOnCreative: true,
      publishedAt: '2026-11-20T00:00:00Z',
      topics: [T['visas-paperwork']],
      capabilities: [C['ugc-product-storytelling'], C['educational-instructional']],
    },
    {
      _id: 'sample-2',
      aspectRatio: 'vertical',
      _updatedAt: '2026-12-01T00:00:00Z',
      title: 'Sample video: opening a bank account abroad',
      slug: 'sample-bank-account-abroad',
      youtubeId: SAMPLE_YOUTUBE_ID,
      workType: 'editorial',
      summary: 'Sample summary with no brand name and no duration.',
      transcript: SAMPLE_TRANSCRIPT,
      showOnCreative: true,
      publishedAt: '2026-11-10T00:00:00Z',
      topics: [T['money-banking']],
      capabilities: [C['educational-instructional']],
    },
    {
      _id: 'sample-3',
      aspectRatio: 'vertical',
      _updatedAt: '2026-12-01T00:00:00Z',
      title: 'Sample video: an afternoon at a neighborhood cafe',
      slug: 'sample-neighborhood-cafe',
      youtubeId: SAMPLE_YOUTUBE_ID,
      workType: 'editorial',
      brandName: 'Sample Cafe',
      durationSeconds: 58,
      showOnCreative: true,
      publishedAt: '2026-10-30T00:00:00Z',
      topics: [T['daily-life-chiang-mai']],
      capabilities: [C['destination-lifestyle'], C['ugc-product-storytelling']],
    },
    {
      _id: 'sample-4',
      aspectRatio: 'landscape',
      _updatedAt: '2026-12-01T00:00:00Z',
      title: 'Sample video: flower festival highlights',
      slug: 'sample-flower-festival',
      youtubeId: SAMPLE_YOUTUBE_ID,
      workType: 'client',
      brandName: 'Sample Client',
      summary: 'Sample record marked as client work, to show how a commissioned piece is labelled.',
      durationSeconds: 3725,
      showOnCreative: true,
      publishedAt: '2026-10-01T00:00:00Z',
      topics: [T['festivals-events'], T['daily-life-chiang-mai']],
      capabilities: [C['narrative-editing'], C['editing-compilation']],
    },
    {
      _id: 'sample-5',
      aspectRatio: 'vertical',
      _updatedAt: '2026-12-01T00:00:00Z',
      title: 'Sample video: setting up a phone number for life abroad',
      slug: 'sample-phone-number-abroad',
      youtubeId: SAMPLE_YOUTUBE_ID,
      showOnCreative: false,
      topics: [T['tech-living-abroad']],
      capabilities: [],
    },
    {
      _id: 'sample-6',
      _updatedAt: '2026-12-01T00:00:00Z',
      title: 'Sample video: no topic assigned',
      slug: 'sample-no-topic',
      youtubeId: SAMPLE_YOUTUBE_ID,
      workType: 'editorial',
      showOnCreative: false,
    },
  ],
};
