import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import VideoCard from '../../components/VideoCard';
import SampleDataBanner from '../../components/SampleDataBanner';
import { pageMetadata } from '@/lib/siteMetadata';
import { getVideoLibrary, groupByTerm } from '@/lib/videos';

export const revalidate = 3600;

const TITLE = 'Creative Video Work | Quit Your Life and Travel';
const DESCRIPTION =
  'Short-form video for brands and businesses: product storytelling, educational content, destination and lifestyle pieces, and editing from your footage.';

const CONTACT_EMAIL = 'liz@quityourlifeandtravel.com';
const INQUIRY_SUBJECT = 'Creative services inquiry';
const INQUIRY_BODY = [
  'Hi Liz,',
  '',
  'What I would like made:',
  'Who it is for:',
  'Where it will be published:',
  'Timeline:',
  'Budget range (optional):',
  '',
].join('\n');
const INQUIRY_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(INQUIRY_BODY)}`;

const goldBtn = {
  background: 'linear-gradient(135deg, #8B6914 0%, #E8C84A 35%, #F5E070 55%, #C9A030 75%, #8B6914 100%)',
  color: '#2D1A00',
  border: '1.5px solid #2D1A00',
  boxShadow: '0 4px 24px rgba(0,0,0,0.20)',
} as const;

async function portfolio() {
  const library = await getVideoLibrary();
  // Selection is the showOnCreative flag Liz sets in Studio, on quality,
  // relevance and capability. No performance figure is read here.
  const selected = library.videos.filter((v) => v.showOnCreative);
  return { library, selected, groups: groupByTerm(selected, library.capabilities, (v) => v.capabilities) };
}

export async function generateMetadata(): Promise<Metadata> {
  const { library, selected } = await portfolio();
  const indexable = !library.isSample && selected.length > 0;
  return pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/creative',
    robots: indexable ? undefined : { index: false, follow: true },
  });
}

export default async function CreativePage() {
  const { library, selected, groups } = await portfolio();
  const ungrouped = selected.filter((v) => !groups.some((g) => g.videos.includes(v)));

  return (
    <div className="min-h-screen">
      <Header />
      {library.isSample && <SampleDataBanner />}
      <main className="bg-white">
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 md:pt-14 lg:px-8">
          <h1 className="font-cormorant text-4xl font-bold leading-tight text-gray-900 md:text-5xl">Creative work</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
            I make short-form video about travel, living abroad and the everyday details people actually want to
            know. These are the pieces that show what I can make for a brand or business, grouped by the kind of
            work involved.
          </p>
          <p className="mt-4 max-w-3xl rounded-lg px-4 py-3 text-sm leading-relaxed text-[#2C3340]" style={{ background: '#EBF0E6', border: '1px solid #92A882' }}>
            Each piece is labelled. Independent editorial means I chose to make it myself: a business that appears
            in it did not commission it. Client work means it was made for that client.
          </p>

          {groups.length > 1 && (
            <nav aria-label="Creative capabilities" className="mt-6 flex flex-wrap gap-2">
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

        {selected.length === 0 ? (
          <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
            <div className="rounded-2xl p-8 text-center md:p-12" style={{ background: '#FBF6E3', border: '1px solid rgba(139,105,20,0.25)' }}>
              <h2 className="font-cormorant text-2xl font-bold text-gray-900 md:text-3xl">The portfolio is being put together</h2>
              <p className="mx-auto mt-3 max-w-xl text-gray-600">
                Ask me for samples by email and I&apos;ll send the pieces closest to what you have in mind.
              </p>
            </div>
          </section>
        ) : (
          <>
            {groups.map(({ term, videos }, i) => (
              <section key={term.slug} id={term.slug} className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
                <h2 className="font-cormorant text-3xl font-bold text-gray-900 md:text-4xl">{term.title}</h2>
                {term.description && <p className="mt-2 max-w-3xl text-gray-600">{term.description}</p>}
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {videos.map((video, j) => (
                    <VideoCard key={video.slug} video={video} showWorkType priority={i === 0 && j < 3} />
                  ))}
                </div>
              </section>
            ))}
            {ungrouped.length > 0 && (
              <section id="more-work" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10 lg:px-8">
                <h2 className="font-cormorant text-3xl font-bold text-gray-900 md:text-4xl">
                  {groups.length > 0 ? 'More work' : 'Selected work'}
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {ungrouped.map((video) => (
                    <VideoCard key={video.slug} video={video} showWorkType />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        <section id="inquiry" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <div className="rounded-2xl p-6 text-center shadow-xl md:p-10" style={{ background: '#EBF0E6', border: '1px solid rgba(45,80,22,0.15)' }}>
            <h2 className="font-cormorant text-3xl font-bold text-gray-900 md:text-4xl">Have a project in mind?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-600">
              Tell me what you want made, who it is for, where it will run and when you need it. I&apos;ll reply by
              email.
            </p>
            <a
              href={INQUIRY_HREF}
              className="mt-6 inline-block rounded-full px-8 py-3 font-semibold transition-transform duration-200 hover:scale-[1.02]"
              style={goldBtn}
            >
              Email me about a project
            </a>
            <p className="mt-3 text-sm text-gray-500">
              Or write to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="border-t border-gray-100 pt-6 text-gray-600">
            Here for travel and moving abroad?{' '}
            <Link href="/videos" className="font-semibold text-[#8B6914] underline underline-offset-4">
              Browse all videos by topic
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
