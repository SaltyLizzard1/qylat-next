import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import VideoCard from '../../components/VideoCard';
import VideoGrid from '../../components/VideoGrid';
import SampleDataBanner from '../../components/SampleDataBanner';
import { pageMetadata } from '@/lib/siteMetadata';
import { getVideoLibrary, groupByTerm } from '@/lib/videos';

export const revalidate = 3600;

const TITLE = 'Videos | Quit Your Life and Travel';
const DESCRIPTION =
  'Short videos about travel, living abroad and building a life on your own terms: places, food, money, paperwork and the practical details nobody tells you.';

export async function generateMetadata(): Promise<Metadata> {
  const library = await getVideoLibrary();
  // Indexed only once real videos exist. Samples and an empty page stay out.
  const indexable = !library.isSample && library.videos.length > 0;
  return pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/videos',
    robots: indexable ? undefined : { index: false, follow: true },
  });
}

export default async function VideosPage() {
  const library = await getVideoLibrary();
  const { videos, topics, isSample } = library;
  const groups = groupByTerm(videos, topics, (v) => v.topics);
  const untagged = videos.filter((v) => v.topics.length === 0);

  return (
    <div className="min-h-screen">
      <Header />
      {isSample && <SampleDataBanner />}
      <main className="bg-white">
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 md:pt-14 lg:px-8">
          <h1 className="font-cormorant text-4xl font-bold leading-tight text-gray-900 md:text-5xl">Videos</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
            Short videos about travel, living abroad and building a life on your own terms. Places worth seeing,
            food worth finding, and the practical details nobody tells you. Pick a topic below, or scroll for
            everything.
          </p>

          {groups.length > 1 && (
            <nav aria-label="Video topics" className="mt-6 flex flex-wrap gap-2">
              {groups.map(({ term }) => (
                <a
                  key={term.slug}
                  href={`#${term.slug}`}
                  className="rounded-full px-4 py-1.5 text-sm font-medium text-[#2C3340] transition-colors hover:bg-[#92A882]/30"
                  style={{ background: '#EBF0E6', border: '1px solid #92A882' }}
                >
                  {term.title}
                </a>
              ))}
            </nav>
          )}
        </section>

        {videos.length === 0 ? (
          <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
            <div className="rounded-2xl p-8 text-center md:p-12" style={{ background: '#EBF0E6', border: '1px solid rgba(45,80,22,0.15)' }}>
              <h2 className="font-cormorant text-2xl font-bold text-gray-900 md:text-3xl">Videos are on their way</h2>
              <p className="mx-auto mt-3 max-w-xl text-gray-600">
                I&apos;m bringing my videos over to this page. In the meantime, the Leap Log has the full stories.
              </p>
              <Link href="/#the-leap-log" className="mt-5 inline-block font-semibold text-[#8B6914] underline underline-offset-4">
                Read the Leap Log
              </Link>
            </div>
          </section>
        ) : (
          <>
            {groups.map(({ term, videos: inTopic }, i) => (
              <section key={term.slug} id={term.slug} className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
                <h2 className="font-cormorant text-3xl font-bold text-gray-900 md:text-4xl">{term.title}</h2>
                {term.description && <p className="mt-2 max-w-3xl text-gray-600">{term.description}</p>}
                <div className="mt-6">
                  <VideoGrid videos={inTopic} render={(video, j) => <VideoCard video={video} priority={i === 0 && j < 3} />} />
                </div>
              </section>
            ))}

            {untagged.length > 0 && (
              <section id="more-videos" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
                <h2 className="font-cormorant text-3xl font-bold text-gray-900 md:text-4xl">
                  {groups.length > 0 ? 'More videos' : 'All videos'}
                </h2>
                <div className="mt-6">
                  <VideoGrid
                    videos={untagged}
                    render={(video, j) => <VideoCard video={video} priority={groups.length === 0 && j < 3} />}
                  />
                </div>
              </section>
            )}
          </>
        )}

        <section className="mx-auto max-w-6xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
          <p className="border-t border-gray-100 pt-6 text-gray-600">
            Brands and businesses: I also make videos to order.{' '}
            <Link href="/creative" className="font-semibold text-[#8B6914] underline underline-offset-4">
              See my creative work
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
