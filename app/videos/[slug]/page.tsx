import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import VideoEmbed from '../../../components/VideoEmbed';
import VideoCard from '../../../components/VideoCard';
import VideoGrid from '../../../components/VideoGrid';
import SampleDataBanner from '../../../components/SampleDataBanner';
import { pageMetadata, SITE_URL } from '@/lib/siteMetadata';
import { formatPostDate } from '@/lib/posts';
import { formatDuration, getVideoBySlug, isoDuration, relatedVideos, type Video } from '@/lib/videos';

export const revalidate = 3600;

const FALLBACK_DESCRIPTION = 'A video from Quit Your Life and Travel, on moving abroad and everyday life in Chiang Mai.';

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';
const BODY = '#5E524C';
const LINEN = '#F6F1EB';
const SUNSET = 'linear-gradient(180deg, rgba(230,195,177,0.35) 0%, rgba(246,241,235,1) 55%)';

type Props = { params: Promise<{ slug: string }> };

function description(video: Video): string {
  return video.summary || FALLBACK_DESCRIPTION;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = await getVideoBySlug(slug);
  if (!found) return { title: 'Video not found | QYLAT', robots: { index: false, follow: true } };
  const { video, library } = found;

  return pageMetadata({
    title: `${video.title} | QYLAT Videos`,
    description: description(video),
    path: `/videos/${video.slug}`,
    image: {
      url: video.thumbnailUrl,
      width: video.thumbnailWidth,
      height: video.thumbnailHeight,
      alt: video.thumbnailAlt,
    },
    // A sample record is never indexed, wherever it renders.
    robots: library.isSample ? { index: false, follow: false } : undefined,
  });
}

/** VideoObject structured data. Google requires uploadDate, so it is emitted only for dated, real records. */
function videoJsonLd(video: Video) {
  if (!video.publishedAt) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: description(video),
    thumbnailUrl: [video.thumbnailUrl],
    uploadDate: video.publishedAt,
    ...(video.durationSeconds ? { duration: isoDuration(video.durationSeconds) } : {}),
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    url: `${SITE_URL}/videos/${video.slug}`,
    ...(video.transcript ? { transcript: video.transcript } : {}),
  };
}

const linkStyle = { color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' } as const;

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const found = await getVideoBySlug(slug);
  if (!found) notFound();
  const { video, library } = found;

  const related = relatedVideos(video, library.videos);
  const jsonLd = library.isSample ? null : videoJsonLd(video);
  const firstTopic = video.topics[0];

  return (
    <div className="min-h-screen" style={{ background: LINEN }}>
      <Header />
      {library.isSample && <SampleDataBanner />}
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      )}
      <main className="font-inter" style={{ background: SUNSET }}>
        <article className="mx-auto max-w-4xl px-5 pb-14 pt-8 sm:px-8 md:pt-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-[0.22em]" style={{ color: TAUPE }}>
            <Link href="/videos" className="underline-offset-4 hover:underline">
              Videos
            </Link>
            {firstTopic && (
              <>
                <span className="mx-2.5" aria-hidden>
                  /
                </span>
                <Link href={`/videos#${firstTopic.slug}`} className="underline-offset-4 hover:underline">
                  {firstTopic.title}
                </Link>
              </>
            )}
          </nav>

          <VideoEmbed
            youtubeId={video.youtubeId}
            title={video.title}
            thumbnailUrl={video.thumbnailUrl}
            thumbnailAlt={video.thumbnailAlt}
            aspectRatio={video.aspectRatio}
            priority
          />

          <div className="mx-auto mt-8 max-w-2xl">
            <h1 className="font-fraunces text-4xl font-light leading-[1.08] md:text-5xl" style={{ color: ESPRESSO }}>
              {video.title}
            </h1>

            {(video.publishedAt || video.durationSeconds) && (
              <p className="mt-3 text-sm" style={{ color: TAUPE }}>
                {video.publishedAt && <time dateTime={video.publishedAt}>{formatPostDate(video.publishedAt)}</time>}
                {video.publishedAt && video.durationSeconds && (
                  <span className="mx-2" aria-hidden>
                    ·
                  </span>
                )}
                {video.durationSeconds && <span>{formatDuration(video.durationSeconds)}</span>}
              </p>
            )}

            {video.topics.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Topics">
                {video.topics.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/videos#${t.slug}`} className="text-sm underline underline-offset-4" style={linkStyle}>
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {video.summary && (
              <p className="mt-6 text-[1.08rem] leading-relaxed" style={{ color: BODY }}>
                {video.summary}
              </p>
            )}

            {video.brandName && (
              <p className="mt-4 text-sm" style={{ color: TAUPE }}>
                {video.workType === 'client'
                  ? `Client work, made for ${video.brandName}.`
                  : `Independent editorial. ${video.brandName} did not commission this video.`}
              </p>
            )}

            {video.transcript && (
              <details className="mt-8 rounded-[1.5rem] px-6 py-5" style={{ background: 'rgba(229,217,203,0.55)' }}>
                <summary className="cursor-pointer font-fraunces text-lg" style={{ color: ESPRESSO }}>
                  Read the transcript
                </summary>
                <div className="mt-4 whitespace-pre-line leading-relaxed" style={{ color: BODY }}>
                  {video.transcript}
                </div>
              </details>
            )}
          </div>
        </article>

        {related.length > 0 && (
          <section className="px-5 pb-14 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">
              <h2 className="font-fraunces text-3xl font-light md:text-4xl" style={{ color: ESPRESSO }}>
                More <em className="italic">videos</em>
              </h2>
              <div className="mt-7">
                <VideoGrid videos={related} render={(v) => <VideoCard video={v} />} />
              </div>
            </div>
          </section>
        )}

        <section className="px-5 pb-20 sm:px-8 lg:px-12">
          <p
            className="mx-auto flex max-w-7xl flex-wrap items-baseline gap-x-8 gap-y-3 border-t pt-8 text-[0.95rem]"
            style={{ color: TAUPE, borderColor: 'rgba(121,107,99,0.2)' }}
          >
            <Link href="/videos" className="font-medium underline underline-offset-[6px]" style={linkStyle}>
              All videos
            </Link>
            <span>
              Brands and businesses:{' '}
              <Link href="/creative" className="font-medium underline underline-offset-[6px]" style={linkStyle}>
                see my creative work
              </Link>
            </span>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
