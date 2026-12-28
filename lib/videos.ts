import { sanityClient, urlFor } from './sanity';
import { SAMPLE_VIDEO_DATA } from './videoFixtures';
import { VIDEO_CAPABILITIES, VIDEO_RECORDS, VIDEO_TOPICS } from '../data/videos';
import { youtubeThumbnail } from './youtube';

/**
 * Video library data for /videos, /videos/[slug] and /creative.
 *
 * One Sanity `video` record serves both pages: /videos groups by `topics`
 * (videoTopic) and /creative shows records with `showOnCreative` grouped by
 * `capabilities` (creativeCapability). Field names match the Studio schema in
 * the QYLAT repo, studio/schemas/video.ts.
 *
 * Real records also live in code (data/videos.ts) until they move into
 * Sanity. They are merged in on every deployment; a Sanity record with the
 * same slug wins, and Sanity's terms win over code terms with the same slug.
 *
 * Sample records (lib/videoFixtures.ts) exist for development only. They are
 * used in exactly two cases, and never on the production deployment:
 *   1. Local work with QYLAT_VIDEO_FIXTURES=1 (or =empty to test empty
 *      states). Requires that this is not a Vercel production build.
 *   2. A Vercel preview deployment whose Sanity dataset has no video yet.
 * Any page showing samples is noindex, and the sitemap never lists them.
 */

export type VideoTerm = {
  title: string;
  slug: string;
  description: string | null;
};

export type WorkType = 'editorial' | 'client';

/** How the video was filmed. Frames are never cropped to the other shape. */
export type AspectRatio = 'landscape' | 'vertical';

export type Video = {
  id: string;
  title: string;
  slug: string;
  youtubeId: string;
  aspectRatio: AspectRatio;
  workType: WorkType;
  brandName: string | null;
  summary: string | null;
  transcript: string | null;
  durationSeconds: number | null;
  /** Sanity thumbnail URL when set, otherwise YouTube's own 480x360 thumbnail. */
  thumbnailUrl: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  thumbnailAlt: string;
  showOnCreative: boolean;
  publishedAt: string | null;
  updatedAt: string | null;
  topics: VideoTerm[];
  capabilities: VideoTerm[];
};

export type VideoLibrary = {
  videos: Video[];
  topics: VideoTerm[];
  capabilities: VideoTerm[];
  /** True when the data is sample records, not real Sanity content. */
  isSample: boolean;
};

const TERM_FIELDS = `title, "slug": slug.current, description`;

const VIDEO_FIELDS = `
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  youtubeId,
  aspectRatio,
  workType,
  brandName,
  summary,
  transcript,
  durationSeconds,
  thumbnail,
  thumbnailAlt,
  showOnCreative,
  publishedAt,
  "topics": topics[]->{ ${TERM_FIELDS} },
  "capabilities": capabilities[]->{ ${TERM_FIELDS} }
`;

// Only complete, published records: a draft is not visible to this
// unauthenticated client, and a record without a slug or YouTube ID cannot
// render a watch page.
const LIBRARY_QUERY = `{
  "videos": *[_type == "video" && defined(slug.current) && defined(youtubeId)]
    | order(coalesce(publishedAt, _createdAt) desc) { ${VIDEO_FIELDS} },
  "topics": *[_type == "videoTopic" && defined(slug.current)]
    | order(coalesce(displayOrder, 999999) asc, title asc) { ${TERM_FIELDS} },
  "capabilities": *[_type == "creativeCapability" && defined(slug.current)]
    | order(coalesce(displayOrder, 999999) asc, title asc) { ${TERM_FIELDS} }
}`;

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

/* eslint-disable @typescript-eslint/no-explicit-any */
type RawTerm = { title?: string; slug?: string; description?: string | null } | null;
type RawVideo = Record<string, any>;
type RawLibrary = { videos?: RawVideo[]; topics?: RawTerm[]; capabilities?: RawTerm[] };
/* eslint-enable @typescript-eslint/no-explicit-any */

function toTerm(raw: RawTerm): VideoTerm | null {
  if (!raw || !raw.title || !raw.slug) return null;
  return { title: raw.title, slug: raw.slug, description: raw.description || null };
}

function toTerms(raw: RawTerm[] | null | undefined): VideoTerm[] {
  return (raw || []).map(toTerm).filter((t): t is VideoTerm => t !== null);
}

function toVideo(raw: RawVideo): Video | null {
  if (!raw?.slug || typeof raw.youtubeId !== 'string' || !YOUTUBE_ID.test(raw.youtubeId)) return null;
  const hasThumb = Boolean(raw.thumbnail?.asset);
  // Anything other than an explicit "vertical" is landscape, the schema default.
  const aspectRatio: AspectRatio = raw.aspectRatio === 'vertical' ? 'vertical' : 'landscape';
  const vertical = aspectRatio === 'vertical';
  const duration = Number.isInteger(raw.durationSeconds) && raw.durationSeconds > 0 ? raw.durationSeconds : null;
  return {
    id: raw._id,
    title: raw.title || 'Untitled video',
    slug: raw.slug,
    youtubeId: raw.youtubeId,
    aspectRatio,
    // Anything other than an explicit "client" is treated as editorial, so a
    // missing value can never present work as commissioned.
    workType: raw.workType === 'client' ? 'client' : 'editorial',
    brandName: raw.brandName?.trim() || null,
    summary: raw.summary?.trim() || null,
    transcript: raw.transcript?.trim() || null,
    durationSeconds: duration,
    // A Sanity thumbnail is cropped to the video's own shape, honouring its
    // hotspot. YouTube's fallback is 4:3; a vertical Short sits pillarboxed in
    // its centre, so the card's 9:16 centre crop shows the frame itself.
    thumbnailUrl: hasThumb
      ? urlFor(raw.thumbnail).width(vertical ? 540 : 960).height(vertical ? 960 : 540).fit('crop').url()
      : youtubeThumbnail(raw.youtubeId),
    thumbnailWidth: hasThumb ? (vertical ? 540 : 960) : 480,
    thumbnailHeight: hasThumb ? (vertical ? 960 : 540) : 360,
    thumbnailAlt: raw.thumbnailAlt?.trim() || raw.title || 'Video thumbnail',
    showOnCreative: raw.showOnCreative === true,
    publishedAt: raw.publishedAt || null,
    updatedAt: raw._updatedAt || null,
    topics: toTerms(raw.topics),
    capabilities: toTerms(raw.capabilities),
  };
}

function normalise(raw: RawLibrary, isSample: boolean): VideoLibrary {
  return {
    videos: (raw.videos || []).map(toVideo).filter((v): v is Video => v !== null),
    topics: toTerms(raw.topics),
    capabilities: toTerms(raw.capabilities),
    isSample,
  };
}

const EMPTY: RawLibrary = { videos: [], topics: [], capabilities: [] };

const CODE_RECORDS: RawLibrary = { videos: VIDEO_RECORDS, topics: VIDEO_TOPICS, capabilities: VIDEO_CAPABILITIES };

function bySlug<T extends { slug?: string } | null>(first: T[], second: T[]): T[] {
  const seen = new Set(first.map((x) => x?.slug).filter(Boolean));
  return [...first, ...second.filter((x) => x?.slug && !seen.has(x.slug))];
}

/** Sanity content first, then code records whose slug Sanity does not have. */
function withCodeRecords(raw: RawLibrary): RawLibrary {
  return {
    videos: bySlug(raw.videos || [], CODE_RECORDS.videos || []),
    topics: bySlug(raw.topics || [], CODE_RECORDS.topics || []),
    capabilities: bySlug(raw.capabilities || [], CODE_RECORDS.capabilities || []),
  };
}

/** True only on a Vercel production deployment. Samples never appear there. */
function isVercelProduction(): boolean {
  return process.env.VERCEL_ENV === 'production';
}

function localFixtureMode(): 'samples' | 'empty' | null {
  if (isVercelProduction() || process.env.VERCEL) return null;
  const flag = process.env.QYLAT_VIDEO_FIXTURES;
  if (flag === '1') return 'samples';
  if (flag === 'empty') return 'empty';
  return null;
}

/** Real Sanity content only. Used by the sitemap, which must never list samples. */
export async function getPublishedVideoLibrary(): Promise<VideoLibrary> {
  if (localFixtureMode()) return normalise(EMPTY, false);
  // Same failure policy as lib/posts.ts: a Sanity error throws, so a build
  // fails loudly and an ISR revalidation keeps serving the last good page.
  const raw: RawLibrary = await sanityClient.fetch(LIBRARY_QUERY, {}, { next: { revalidate: 3600 } });
  return normalise(withCodeRecords(raw || EMPTY), false);
}

/** What the pages render: real content, or samples on a preview with none yet. */
export async function getVideoLibrary(): Promise<VideoLibrary> {
  const local = localFixtureMode();
  if (local === 'samples') return normalise(SAMPLE_VIDEO_DATA, true);
  if (local === 'empty') return normalise(EMPTY, false);

  const library = await getPublishedVideoLibrary();
  if (library.videos.length === 0 && process.env.VERCEL_ENV === 'preview') {
    return normalise(SAMPLE_VIDEO_DATA, true);
  }
  return library;
}

export async function getVideoBySlug(slug: string): Promise<{ video: Video; library: VideoLibrary } | null> {
  const library = await getVideoLibrary();
  const video = library.videos.find((v) => v.slug === slug);
  return video ? { video, library } : null;
}

/** Up to `limit` other videos, those sharing a topic first, then the newest. */
export function relatedVideos(video: Video, all: Video[], limit = 3): Video[] {
  const topicSlugs = new Set(video.topics.map((t) => t.slug));
  const others = all.filter((v) => v.slug !== video.slug);
  const sharing = others.filter((v) => v.topics.some((t) => topicSlugs.has(t.slug)));
  const rest = others.filter((v) => !sharing.includes(v));
  return [...sharing, ...rest].slice(0, limit);
}

/** Groups videos under each term they carry. A video can sit in several groups. */
export function groupByTerm(
  videos: Video[],
  terms: VideoTerm[],
  pick: (v: Video) => VideoTerm[],
): { term: VideoTerm; videos: Video[] }[] {
  return terms
    .map((term) => ({ term, videos: videos.filter((v) => pick(v).some((t) => t.slug === term.slug)) }))
    .filter((group) => group.videos.length > 0);
}

/** "4:05" or "1:02:09". */
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** ISO 8601 duration for VideoObject, e.g. "PT4M5S". */
export function isoDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || (!h && !m) ? `${s}S` : ''}`;
}

export function workTypeLabel(video: Pick<Video, 'workType'>): string {
  return video.workType === 'client' ? 'Client work' : 'Independent editorial';
}
