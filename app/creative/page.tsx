import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PortfolioTile from '../../components/PortfolioTile';
import VideoGrid from '../../components/VideoGrid';
import SampleDataBanner from '../../components/SampleDataBanner';
import { pageMetadata } from '@/lib/siteMetadata';
import { getVideoLibrary, groupByTerm } from '@/lib/videos';
import { EXPERIENCE_STATEMENT, PROCESS, SERVICES } from '@/lib/creativeOffer';

export const revalidate = 3600;

const TITLE = 'Creative Video Services | Quit Your Life and Travel';
const DESCRIPTION =
  'Original short-form videos for brands and businesses: product storytelling and UGC, travel and destination content, lifestyle and experience content, and video editing and compilation from your footage.';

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

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';
const BODY = '#5E524C';
const LINEN = '#F6F1EB';
const SUNSET = 'linear-gradient(135deg, #E6C3B1 0%, #F6F1EB 52%, #D9CEDF 100%)';
const HAIRLINE = 'rgba(121,107,99,0.2)';

const primaryBtn = { background: ESPRESSO, color: LINEN } as const;
const linkStyle = { color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' } as const;

async function portfolio() {
  const library = await getVideoLibrary();
  // Selection is the showOnCreative flag Liz sets in Studio, on quality,
  // relevance and capability. No performance figure is read here.
  const selected = library.videos.filter((v) => v.showOnCreative);
  // Capabilities arrive in their Studio display order.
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
  let tileIndex = 0;

  return (
    <div className="min-h-screen" style={{ background: LINEN }}>
      <Header />
      {library.isSample && <SampleDataBanner />}
      <main className="font-inter">
        <section className="relative overflow-hidden px-5 pb-14 pt-14 sm:px-8 md:pb-20 md:pt-20 lg:px-12" style={{ background: SUNSET }}>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{ background: `linear-gradient(to bottom, rgba(246,241,235,0) 0%, ${LINEN} 100%)` }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl">
            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: TAUPE }}>
              Work with me
            </p>
            <h1 className="mt-4 max-w-4xl font-fraunces text-5xl font-light leading-[1.02] md:text-7xl" style={{ color: ESPRESSO }}>
              Creative video <em className="italic">services</em>
            </h1>
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed md:text-lg" style={{ color: BODY }}>
              I make original short-form videos for brands, destinations and businesses. Browse the work by type, then
              tell me what you want to make.
            </p>
            <p className="mt-6 max-w-2xl border-t pt-5 text-sm" style={{ color: TAUPE, borderColor: HAIRLINE }}>
              Liz Alfond, based in Chiang Mai. {EXPERIENCE_STATEMENT}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={INQUIRY_HREF} className="rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-opacity hover:opacity-90" style={primaryBtn}>
                Start a project
              </a>
              {selected.length > 0 && (
                <a href="#work" className="text-[0.95rem] font-medium underline underline-offset-[6px]" style={linkStyle}>
                  See the work
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="px-5 pb-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-[0.68rem] uppercase tracking-[0.24em]" style={{ color: TAUPE }}>
              Services
            </p>
            <ul className="mt-5 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <li key={s.name} className="border-t pt-4" style={{ borderColor: HAIRLINE }}>
                  <p className="font-fraunces text-xl leading-snug" style={{ color: ESPRESSO }}>
                    {s.name}
                  </p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed" style={{ color: BODY }}>
                    {s.line}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div id="work" className="scroll-mt-24 px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-fraunces text-4xl font-light leading-tight md:text-6xl" style={{ color: ESPRESSO }}>
              The <em className="italic">work</em>
            </h2>
            {groups.length > 1 && (
              <nav aria-label="Creative capabilities" className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
                {groups.map(({ term }) => (
                  <a
                    key={term.slug}
                    href={`#${term.slug}`}
                    className="pb-1 text-[0.95rem] underline-offset-[6px] hover:underline"
                    style={linkStyle}
                  >
                    {term.title}
                  </a>
                ))}
              </nav>
            )}
            <p className="mt-5 max-w-2xl text-xs leading-relaxed" style={{ color: TAUPE }}>
              Each piece is labelled independent editorial or client work. A business that appears in an independent
              editorial piece did not commission it.
            </p>

            {selected.length === 0 ? (
              <div className="mt-10 rounded-[2rem] px-7 py-12 text-center md:px-12" style={{ background: 'rgba(229,217,203,0.55)' }}>
                <h3 className="font-fraunces text-3xl font-light md:text-4xl" style={{ color: ESPRESSO }}>
                  The portfolio is being put together
                </h3>
                <p className="mx-auto mt-3 max-w-xl" style={{ color: BODY }}>
                  Ask me for samples by email and I&apos;ll send the pieces closest to what you have in mind.
                </p>
              </div>
            ) : (
              <>
                {groups.map(({ term, videos }) => (
                  <section key={term.slug} id={term.slug} className="scroll-mt-24 pt-12 md:pt-16">
                    <h3 className="font-fraunces text-3xl font-light leading-tight md:text-4xl" style={{ color: ESPRESSO }}>
                      {term.title}
                    </h3>
                    {term.description && (
                      <p className="mt-2 max-w-2xl leading-relaxed" style={{ color: TAUPE }}>
                        {term.description}
                      </p>
                    )}
                    <div className="mt-6">
                      <VideoGrid videos={videos} render={(video) => <PortfolioTile video={video} priority={tileIndex++ < 4} />} />
                    </div>
                  </section>
                ))}
                {ungrouped.length > 0 && (
                  <section id="more-work" className="scroll-mt-24 pt-12 md:pt-16">
                    <h3 className="font-fraunces text-3xl font-light leading-tight md:text-4xl" style={{ color: ESPRESSO }}>
                      {groups.length > 0 ? 'More work' : 'Selected work'}
                    </h3>
                    <div className="mt-6">
                      <VideoGrid videos={ungrouped} render={(video) => <PortfolioTile video={video} />} />
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        </div>

        <section className="px-5 pb-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-center text-[0.68rem] uppercase tracking-[0.24em]" style={{ color: TAUPE }}>
              How a project runs
            </p>
            <ol className="relative mx-auto mt-6 grid max-w-3xl grid-cols-5">
              <span
                className="absolute left-[10%] right-[10%] top-[0.95rem] h-px"
                style={{ background: 'linear-gradient(90deg, #E6C3B1, #B7A79A, #D9CEDF)' }}
                aria-hidden
              />
              {PROCESS.map((step, i) => (
                <li key={step} className="relative flex flex-col items-center text-center">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full font-fraunces text-sm italic"
                    style={{ background: LINEN, color: TAUPE, boxShadow: '0 0 0 1px rgba(121,107,99,0.25)' }}
                  >
                    {i + 1}
                  </span>
                  <span className="mt-3 font-fraunces text-base md:text-xl" style={{ color: ESPRESSO }}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="inquiry" className="scroll-mt-24 px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <div
            className="mx-auto max-w-5xl rounded-[2rem] px-7 py-12 text-center md:px-14 md:py-16"
            style={{ background: 'linear-gradient(135deg, rgba(230,195,177,0.55) 0%, rgba(246,241,235,0.9) 50%, rgba(217,206,223,0.6) 100%)' }}
          >
            <h2 className="font-fraunces text-4xl font-light md:text-5xl" style={{ color: ESPRESSO }}>
              Have a project in <em className="italic">mind?</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[1.05rem] leading-relaxed" style={{ color: BODY }}>
              Tell me what you want made, who it is for, where it will run and when you need it. I&apos;ll reply by
              email.
            </p>
            <a
              href={INQUIRY_HREF}
              className="mt-8 inline-block rounded-full px-8 py-3.5 text-[0.95rem] font-medium transition-opacity hover:opacity-90"
              style={primaryBtn}
            >
              Email me about a project
            </a>
            <p className="mt-4 text-sm" style={{ color: TAUPE }}>
              Or write to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 lg:px-12">
          <p className="mx-auto max-w-7xl border-t pt-8 text-[0.95rem]" style={{ color: TAUPE, borderColor: HAIRLINE }}>
            Here for travel and living abroad?{' '}
            <Link href="/videos" className="font-medium underline underline-offset-[6px]" style={linkStyle}>
              Browse all videos by topic
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
