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

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';
const BODY = '#5E524C';
const LINEN = '#F6F1EB';
const SUNSET = 'linear-gradient(135deg, #E6C3B1 0%, #F6F1EB 52%, #D9CEDF 100%)';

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
    <div className="min-h-screen" style={{ background: LINEN }}>
      <Header />
      {isSample && <SampleDataBanner />}
      <main className="font-inter">
        <section className="relative overflow-hidden px-5 pb-12 pt-14 sm:px-8 md:pb-16 md:pt-20 lg:px-12" style={{ background: SUNSET }}>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{ background: `linear-gradient(to bottom, rgba(246,241,235,0) 0%, ${LINEN} 100%)` }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl">
            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: TAUPE }}>
              The journal
            </p>
            <h1 className="mt-4 font-fraunces text-5xl font-light leading-[1.02] md:text-7xl" style={{ color: ESPRESSO }}>
              Videos
            </h1>
            <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed md:text-lg" style={{ color: BODY }}>
              Short videos about travel, living abroad and building a life on your own terms. Places worth seeing,
              food worth finding, and the practical details nobody tells you. Pick a topic below, or scroll for
              everything.
            </p>

            {groups.length > 1 && (
              <nav aria-label="Video topics" className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
                {groups.map(({ term }) => (
                  <a
                    key={term.slug}
                    href={`#${term.slug}`}
                    className="pb-1 text-[0.95rem] underline-offset-[6px] transition-colors hover:underline"
                    style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}
                  >
                    {term.title}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </section>

        {videos.length === 0 ? (
          <section className="px-5 pb-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl rounded-[2rem] px-7 py-12 text-center md:px-12" style={{ background: 'rgba(229,217,203,0.55)' }}>
              <h2 className="font-fraunces text-3xl font-light md:text-4xl" style={{ color: ESPRESSO }}>
                Videos are on their way
              </h2>
              <p className="mx-auto mt-3 max-w-xl" style={{ color: BODY }}>
                I&apos;m bringing my videos over to this page. In the meantime, my story is here.
              </p>
              <Link
                href="/story"
                className="mt-6 inline-block font-medium underline underline-offset-[6px]"
                style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}
              >
                Read my story
              </Link>
            </div>
          </section>
        ) : (
          <div className="pb-6">
            {groups.map(({ term, videos: inTopic }, i) => (
              <section key={term.slug} id={term.slug} className="scroll-mt-24 px-5 py-10 sm:px-8 md:py-14 lg:px-12">
                <div className="mx-auto max-w-7xl">
                  <h2 className="font-fraunces text-3xl font-light leading-tight md:text-5xl" style={{ color: ESPRESSO }}>
                    {term.title}
                  </h2>
                  {term.description && (
                    <p className="mt-3 max-w-2xl leading-relaxed" style={{ color: TAUPE }}>
                      {term.description}
                    </p>
                  )}
                  <div className="mt-8">
                    <VideoGrid videos={inTopic} render={(video, j) => <VideoCard video={video} priority={i === 0 && j < 3} />} />
                  </div>
                </div>
              </section>
            ))}

            {untagged.length > 0 && (
              <section id="more-videos" className="scroll-mt-24 px-5 py-10 sm:px-8 md:py-14 lg:px-12">
                <div className="mx-auto max-w-7xl">
                  <h2 className="font-fraunces text-3xl font-light leading-tight md:text-5xl" style={{ color: ESPRESSO }}>
                    {groups.length > 0 ? 'More videos' : 'All videos'}
                  </h2>
                  <div className="mt-8">
                    <VideoGrid
                      videos={untagged}
                      render={(video, j) => <VideoCard video={video} priority={groups.length === 0 && j < 3} />}
                    />
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        <section className="px-5 pb-20 sm:px-8 lg:px-12">
          <div
            className="mx-auto flex max-w-7xl flex-col gap-4 rounded-[2rem] px-7 py-9 sm:flex-row sm:items-center sm:justify-between md:px-12"
            style={{ background: 'linear-gradient(135deg, rgba(230,195,177,0.45) 0%, rgba(246,241,235,0.8) 50%, rgba(217,206,223,0.5) 100%)' }}
          >
            <p className="font-fraunces text-2xl md:text-3xl" style={{ color: ESPRESSO }}>
              Brands and businesses: I also make videos to order.
            </p>
            <Link
              href="/creative"
              className="self-start rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-opacity hover:opacity-90 sm:self-auto"
              style={{ background: ESPRESSO, color: LINEN }}
            >
              See my creative work
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
