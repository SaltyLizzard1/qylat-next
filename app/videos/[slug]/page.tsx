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

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const found = await getVideoBySlug(slug);
  if (!found) notFound();
  const { video, library } = found;

  const related = relatedVideos(video, library.videos);
  const jsonLd = library.isSample ? null : videoJsonLd(video);
  const firstTopic = video.topics[0];

  return (
    <div className="min-h-screen">
      <Header />
      {library.isSample && <SampleDataBanner />}
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      )}
      <main className="bg-white">
        <article className="mx-auto max-w-4xl px-4 pt-6 pb-10 sm:px-6 md:pt-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
            <Link href="/videos" className="hover:text-[#8B6914] underline-offset-2 hover:underline">
              Videos
            </Link>
            {firstTopic && (
              <>
                <span className="mx-2" aria-hidden>/</span>
                <Link href={`/videos#${firstTopic.slug}`} className="hover:text-[#8B6914] underline-offset-2 hover:underline">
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

          <h1 className="mt-6 font-cormorant text-3xl font-bold leading-tight text-gray-900 md:text-4xl">{video.title}</h1>

          {(video.publishedAt || video.durationSeconds) && (
            <p className="mt-2 text-sm text-gray-500">
              {video.publishedAt && <time dateTime={video.publishedAt}>{formatPostDate(video.publishedAt)}</time>}
              {video.publishedAt && video.durationSeconds && <span className="mx-2" aria-hidden>·</span>}
              {video.durationSeconds && <span>{formatDuration(video.durationSeconds)}</span>}
            </p>
          )}

          {video.topics.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
              {video.topics.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/videos#${t.slug}`}
                    className="inline-block rounded-full px-3 py-1 text-sm text-[#2C3340] hover:bg-[#92A882]/30"
                    style={{ background: '#EBF0E6', border: '1px solid #92A882' }}
                  >
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {video.summary && <p className="mt-5 text-lg leading-relaxed text-gray-700">{video.summary}</p>}

          {video.brandName && (
            <p className="mt-4 text-sm text-gray-500">
              {video.workType === 'client'
                ? `Client work, made for ${video.brandName}.`
                : `Independent editorial. ${video.brandName} did not commission this video.`}
            </p>
          )}

          {video.transcript && (
            <details className="mt-8 rounded-xl p-5" style={{ background: '#FBF6E3', border: '1px solid rgba(139,105,20,0.25)' }}>
              <summary className="cursor-pointer font-semibold text-gray-900">Read the transcript</summary>
              <div className="mt-4 whitespace-pre-line leading-relaxed text-gray-700">{video.transcript}</div>
            </details>
          )}
        </article>

        {related.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
            <h2 className="font-cormorant text-2xl font-bold text-gray-900 md:text-3xl">More videos</h2>
            <div className="mt-5">
              <VideoGrid videos={related} render={(v) => <VideoCard video={v} />} />
            </div>
          </section>
        )}

        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="border-t border-gray-100 pt-6 text-gray-600">
            <Link href="/videos" className="font-semibold text-[#8B6914] underline underline-offset-4">
              All videos
            </Link>
            <span className="mx-3 text-gray-300" aria-hidden>|</span>
            Brands and businesses:{' '}
            <Link href="/creative" className="font-semibold text-[#8B6914] underline underline-offset-4">
              see my creative work
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
