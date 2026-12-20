import Image from 'next/image';
import Link from 'next/link';
import LifeInMotion from './LifeInMotion';
import {
  ABOUT_IMAGE,
  CREATIVE_EMAIL,
  CREATIVE_INQUIRY_HREF,
  HERO_IMAGE,
  PORTFOLIO,
  PROCESS,
  SERVICES,
} from '@/lib/homePrototype';

// Homepage redesign prototype: four sections between the header and footer.
// Palette: linen, oat, mushroom, taupe, espresso, with a soft peach to
// lavender wash. Type: Fraunces for headlines, Inter for text, Caveat once.

const LINEN = '#F6F1EB';
const OAT = '#E5D9CB';
const TAUPE = '#796B63';
const ESPRESSO = '#302B29';
const SUNSET = 'linear-gradient(135deg, #E6C3B1 0%, #F6F1EB 52%, #D9CEDF 100%)';

const primaryBtn = {
  background: ESPRESSO,
  color: LINEN,
} as const;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs uppercase tracking-[0.28em]" style={{ color: TAUPE }}>
      {children}
    </p>
  );
}

/* Section 1: hero. The sunset wash sits behind the whole opening, not as a
   separate banner, and fades into linen where the journal begins. */
function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-12 sm:px-8 md:pb-28 md:pt-20 lg:px-12" style={{ background: SUNSET }}>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: `linear-gradient(to bottom, rgba(246,241,235,0) 0%, ${LINEN} 100%)` }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6 lg:col-span-5">
          <Eyebrow>Travel · Life abroad · Visual stories</Eyebrow>
          <h1
            className="mt-6 font-fraunces text-[3.1rem] font-light leading-[0.98] tracking-[-0.01em] sm:text-6xl lg:text-[5.4rem]"
            style={{ color: ESPRESSO }}
          >
            Life beyond the <em className="italic">familiar.</em>
          </h1>
          <p className="mt-6 font-fraunces text-2xl italic font-light" style={{ color: TAUPE }}>
            Real experiences. Endless curiosity.
          </p>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed" style={{ color: '#5E524C' }}>
            I&apos;m Liz. I film the places I go and the life I&apos;m building abroad, from Chiang Mai and wherever the
            road goes next. I also make video for brands and businesses that want their story told the same way.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/videos" className="rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-opacity hover:opacity-90" style={primaryBtn}>
              Watch the journal
            </Link>
            <Link
              href="/creative"
              className="text-[0.95rem] font-medium underline underline-offset-[6px]"
              style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}
            >
              Work with me
            </Link>
          </div>
        </div>

        <div className="relative md:col-span-6 lg:col-span-7">
          <div className="relative ml-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden rounded-[2rem] md:aspect-[5/6]" style={{ background: OAT }}>
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 3: about. Personal, short, and the place where the technology
   background reads as an asset rather than a résumé. */
function AboutLiz() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12" style={{ background: `linear-gradient(180deg, ${LINEN} 0%, #EFE7EE 100%)` }}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="relative md:col-span-5">
          <div className="absolute -left-4 -top-4 hidden h-full w-full rounded-[2rem] md:block" style={{ background: OAT }} aria-hidden />
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]" style={{ background: OAT }}>
            <Image src={ABOUT_IMAGE.src} alt={ABOUT_IMAGE.alt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Eyebrow>About</Eyebrow>
          <h2 className="mt-4 font-fraunces text-4xl font-light leading-tight md:text-5xl" style={{ color: ESPRESSO }}>
            Hi, I&apos;m Liz.
          </h2>
          <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed" style={{ color: '#5E524C' }}>
            <p>
              I spent nearly two decades in corporate tech, solving problems under pressure and untangling systems. Then I
              quit and bought a one-way ticket to Thailand. Six years later I went back again anyway.
            </p>
            <p>
              Now I tell stories with a camera: the places, the people and the small, unexpected moments of life abroad.
              The technologist never left. I plan before I film, I sweat the details in the edit, and I build the tools
              behind my own work, this site included.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              ['Based in', 'Chiang Mai, Thailand'],
              ['Background', 'Nearly two decades in enterprise technology'],
              ['Filming', 'Across Southeast Asia'],
            ].map(([k, v]) => (
              <div key={k} className="border-t pt-3" style={{ borderColor: 'rgba(121,107,99,0.25)' }}>
                <dt className="text-xs uppercase tracking-[0.2em]" style={{ color: TAUPE }}>
                  {k}
                </dt>
                <dd className="mt-1.5 text-[0.95rem]" style={{ color: ESPRESSO }}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 font-caveat text-3xl" style={{ color: TAUPE }}>
            Liz
          </p>

          <div className="mt-8 flex flex-col gap-3 text-[0.95rem] sm:flex-row sm:gap-8">
            <Link href="/about" className="font-medium underline underline-offset-[6px]" style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}>
              More about me
            </Link>
            <Link href="/whats-stopping-you" className="underline underline-offset-[6px]" style={{ color: TAUPE, textDecorationColor: 'rgba(121,107,99,0.35)' }}>
              Dreaming of making your own leap?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 4: creative work. The professional case, made by the work and by
   a plain account of what is offered and how a project runs. Every piece is
   labelled; nothing implies a commission that did not happen. */
function CreativeWork() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12" style={{ background: `linear-gradient(180deg, #EFE7EE 0%, ${LINEN} 30%, #F3E6DD 100%)` }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Work with me</Eyebrow>
            <h2 className="mt-4 font-fraunces text-4xl font-light leading-[1.08] md:text-[3.4rem]" style={{ color: ESPRESSO }}>
              Video that makes a place, a product or an idea <em className="italic">feel real.</em>
            </h2>
          </div>
          <p className="max-w-md self-end text-[1.05rem] leading-relaxed md:col-span-5" style={{ color: '#5E524C' }}>
            I make original short-form video for brands, destinations and businesses. You get a creator who films from
            real experience and who spent nearly two decades in enterprise technology before that: a clear brief, a
            considered plan and a careful edit.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-7">
          {PORTFOLIO.map((v) => (
            <Link key={v.title} href="/creative" className={`group block ${v === PORTFOLIO[2] ? 'col-span-2 md:col-span-1' : ''}`}>
              <div className={`relative overflow-hidden rounded-2xl ${v === PORTFOLIO[2] ? 'aspect-[4/3] md:aspect-[9/14]' : 'aspect-[9/14]'}`} style={{ background: OAT }}>
                <Image
                  src={v.image}
                  alt={v.imageAlt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.2em]" style={{ color: TAUPE }}>
                {v.capability}
              </p>
              <h3 className="mt-1.5 font-fraunces text-xl leading-snug md:text-2xl" style={{ color: ESPRESSO }}>
                {v.title}
              </h3>
              <p className="mt-1 text-sm" style={{ color: TAUPE }}>
                Independent editorial
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-20 grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em]" style={{ color: TAUPE }}>
              What I make
            </p>
            <ul className="mt-5">
              {SERVICES.map((s) => (
                <li key={s.name} className="grid gap-1 border-t py-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6" style={{ borderColor: 'rgba(121,107,99,0.2)' }}>
                  <span className="font-fraunces text-xl" style={{ color: ESPRESSO }}>
                    {s.name}
                  </span>
                  <span className="text-[0.98rem] leading-relaxed" style={{ color: '#5E524C' }}>
                    {s.line}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="text-xs uppercase tracking-[0.22em]" style={{ color: TAUPE }}>
              How a project runs
            </p>
            <ol className="mt-5 space-y-3">
              {PROCESS.map((step, i) => (
                <li key={step} className="flex items-baseline gap-4">
                  <span className="font-fraunces text-sm italic" style={{ color: TAUPE }}>
                    0{i + 1}
                  </span>
                  <span className="font-fraunces text-xl" style={{ color: ESPRESSO }}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed" style={{ color: TAUPE }}>
              Work shown here is independent editorial unless it says otherwise. A business that appears in it did not
              commission it.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 rounded-[2rem] px-7 py-10 sm:flex-row sm:items-center sm:justify-between md:px-12" style={{ background: 'rgba(246,241,235,0.7)' }}>
          <div>
            <p className="font-fraunces text-2xl md:text-3xl" style={{ color: ESPRESSO }}>
              Have a project in mind?
            </p>
            <p className="mt-2 text-[0.98rem]" style={{ color: '#5E524C' }}>
              Tell me what you want to make and who it is for. I reply personally, by email.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a href={CREATIVE_INQUIRY_HREF} className="rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-opacity hover:opacity-90" style={primaryBtn}>
              Start a project
            </a>
            <Link href="/creative" className="text-sm underline underline-offset-4" style={{ color: TAUPE }}>
              See the full portfolio
            </Link>
          </div>
        </div>
        <p className="mt-4 text-center text-xs" style={{ color: TAUPE }}>
          Or write to <a href={`mailto:${CREATIVE_EMAIL}`} className="underline underline-offset-2">{CREATIVE_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}

export default function HomeRedesign() {
  return (
    <main className="font-inter" style={{ background: LINEN }}>
      <Hero />
      <LifeInMotion />
      <AboutLiz />
      <CreativeWork />
    </main>
  );
}
