import Image from 'next/image';
import Link from 'next/link';
import LifeInMotion from './LifeInMotion';
import {
  ABOUT_IMAGE,
  BRIDGE_IMAGE,
  CAPABILITIES,
  CREATIVE_EMAIL,
  CREATIVE_INQUIRY_HREF,
  HERO_IMAGE,
} from '@/lib/homePrototype';
import { PROCESS } from '@/lib/creativeOffer';

// Homepage redesign prototype: four sections between the header and footer.
// Palette: linen, oat, mushroom, taupe, espresso, with a soft peach to
// lavender wash. Type: Fraunces for headlines, Inter for text, Caveat once.

const LINEN = '#F6F1EB';
const OAT = '#E5D9CB';
const TAUPE = '#796B63';
const ESPRESSO = '#302B29';
// Arch frames: a true semicircle on top, soft corners below. The vertical
// radius is a share of the height (half the width over the height), so the
// browser never scales the bottom corners away.
const ARCH_9_16 = '50% 50% 2rem 2rem / 28.125% 28.125% 2rem 2rem';
const ARCH_3_4 = '50% 50% 2rem 2rem / 37.5% 37.5% 2rem 2rem';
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
    <section className="relative overflow-hidden px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-16 lg:px-12" style={{ background: SUNSET }}>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: `linear-gradient(to bottom, rgba(246,241,235,0) 0%, ${LINEN} 100%)` }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 lg:col-span-6">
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
          <p className="mt-10 max-w-md border-t pt-5 text-sm leading-relaxed" style={{ color: TAUPE, borderColor: 'rgba(121,107,99,0.22)' }}>
            Travel creator and video storyteller, based in Chiang Mai. Nearly two decades in enterprise technology
            before that.
          </p>
        </div>

        {/* Vertical 9:16 still in a soft arch: the shape of the work itself. */}
        <div className="relative md:col-span-5 lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] md:ml-auto md:mr-4 lg:mr-16 lg:max-w-[360px]">
            <div className="absolute -right-4 top-10 h-full w-full" style={{ background: 'rgba(217,206,223,0.55)', borderRadius: ARCH_9_16 }} aria-hidden />
            <div
              className="relative aspect-[9/16] w-full overflow-hidden"
              style={{ background: OAT, boxShadow: '0 0 0 1px rgba(48,43,41,0.12)', borderRadius: ARCH_9_16 }}
            >
              <Image
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fill
                priority
                sizes="(max-width: 768px) 300px, 360px"
                className="object-cover"
                style={{ objectPosition: HERO_IMAGE.focus }}
              />
              <span
                className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-sm"
                style={{ background: 'rgba(246,241,235,0.78)' }}
                aria-hidden
              >
                <svg width="12" height="14" viewBox="0 0 12 14" fill={ESPRESSO}>
                  <path d="M0 0l12 7-12 7z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 3: about. The bridge between the journal and the work: a short
   then-and-now, told mostly by two photographs. */
function AboutLiz() {
  return (
    <section className="overflow-hidden px-5 py-20 sm:px-8 md:py-28 lg:px-12" style={{ background: `linear-gradient(180deg, ${LINEN} 0%, #EFE7EE 100%)` }}>
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="relative mx-auto w-full max-w-[340px] pb-14 pr-14 md:col-span-5 md:max-w-none md:pb-20 md:pr-20">
          <div className="relative aspect-[3/4] overflow-hidden" style={{ background: OAT, borderRadius: ARCH_3_4 }}>
            <Image src={ABOUT_IMAGE.src} alt={ABOUT_IMAGE.alt} fill sizes="(max-width: 768px) 280px, 30vw" className="object-cover" />
          </div>
          <figure className="absolute bottom-0 right-0 w-[46%] rotate-[3deg]">
            <div className="relative aspect-square overflow-hidden rounded-2xl" style={{ background: OAT, boxShadow: `0 0 0 6px ${LINEN}, 0 18px 40px -18px rgba(48,43,41,0.35)` }}>
              <Image src={BRIDGE_IMAGE.src} alt={BRIDGE_IMAGE.alt} fill sizes="160px" className="object-cover" />
            </div>
            <figcaption className="mt-2 -rotate-[3deg] text-center font-caveat text-xl" style={{ color: TAUPE }}>
              bags packed
            </figcaption>
          </figure>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Eyebrow>About</Eyebrow>
          <h2 className="mt-4 font-fraunces text-4xl font-light leading-tight md:text-5xl" style={{ color: ESPRESSO }}>
            Hi, I&apos;m Liz.
          </h2>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed" style={{ color: '#5E524C' }}>
            Nearly two decades in corporate tech, then a one-way ticket to Thailand. Now I tell stories with a camera,
            and the technologist never left: I plan before I film and I sweat the edit.
          </p>

          <div className="mt-9 flex max-w-md items-center gap-4">
            <div className="min-w-0">
              <p className="text-[0.68rem] uppercase tracking-[0.22em]" style={{ color: TAUPE }}>Then</p>
              <p className="mt-1 font-fraunces text-lg leading-snug" style={{ color: ESPRESSO }}>Enterprise technology</p>
            </div>
            <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #E6C3B1, #D9CEDF)' }} aria-hidden />
            <div className="min-w-0 text-right">
              <p className="text-[0.68rem] uppercase tracking-[0.22em]" style={{ color: TAUPE }}>Now</p>
              <p className="mt-1 font-fraunces text-lg leading-snug" style={{ color: ESPRESSO }}>Video, from Chiang Mai</p>
            </div>
          </div>

          <p className="mt-9 font-caveat text-3xl" style={{ color: TAUPE }}>
            Liz
          </p>

          <div className="mt-6 flex flex-col gap-3 text-[0.95rem] sm:flex-row sm:gap-8">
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

/* Section 4: creative work. Shown, not explained: a capability mosaic, a
   five-step sequence and one clear way to start. Services in full, packages
   and usage terms live on the Work With Me page. */
function CreativeWork() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12" style={{ background: `linear-gradient(180deg, #EFE7EE 0%, ${LINEN} 30%, #F3E6DD 100%)` }}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Work with me</Eyebrow>
            <h2 className="mt-4 font-fraunces text-4xl font-light leading-[1.05] md:text-6xl" style={{ color: ESPRESSO }}>
              Video that feels <em className="italic">real.</em>
            </h2>
          </div>
          <p className="max-w-xs text-[1rem] leading-relaxed" style={{ color: '#5E524C' }}>
            Original short-form video for brands, destinations and businesses.
          </p>
        </div>

        {/* Mobile: a swipeable strip. Desktop: a staggered row. */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:scroll-px-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {CAPABILITIES.map((c, i) => (
            <Link key={c.label} href="/creative" className={`group block w-[68%] flex-none snap-start md:w-auto ${i % 2 === 1 ? 'md:mt-12' : ''}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]" style={{ background: OAT }}>
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(max-width: 768px) 68vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ objectPosition: c.focus }}
                />
              </div>
              <p className="mt-4 font-fraunces text-xl" style={{ color: ESPRESSO }}>
                {c.label}
              </p>
            </Link>
          ))}
          <Link
            href="/creative"
            className="group flex w-[68%] flex-none snap-start flex-col justify-between rounded-[1.5rem] p-7 md:mt-12 md:aspect-[4/5] md:w-auto"
            style={{ background: 'linear-gradient(160deg, #E6C3B1 0%, #EFE2DA 45%, #D9CEDF 100%)' }}
          >
            <p className="font-fraunces text-[1.7rem] font-light leading-tight" style={{ color: ESPRESSO }}>
              Editing and compilation, from footage <em className="italic">you</em> already have.
            </p>
            <span className="mt-10 text-sm font-medium underline underline-offset-4" style={{ color: ESPRESSO }}>
              See all the work
            </span>
          </Link>
        </div>

        <div className="mt-16 md:mt-20">
          <p className="text-center text-[0.68rem] uppercase tracking-[0.24em]" style={{ color: TAUPE }}>
            How a project runs
          </p>
          <ol className="relative mx-auto mt-6 grid max-w-3xl grid-cols-5">
            <span className="absolute left-[10%] right-[10%] top-[0.95rem] h-px" style={{ background: 'linear-gradient(90deg, #E6C3B1, #B7A79A, #D9CEDF)' }} aria-hidden />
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

        <div className="mt-16 flex flex-col gap-6 rounded-[2rem] px-7 py-9 sm:flex-row sm:items-center sm:justify-between md:mt-20 md:px-12 md:py-10" style={{ background: 'rgba(246,241,235,0.75)' }}>
          <div>
            <p className="font-fraunces text-2xl md:text-3xl" style={{ color: ESPRESSO }}>
              Have a project in mind?
            </p>
            <p className="mt-2 text-[0.95rem]" style={{ color: '#5E524C' }}>
              I reply personally, by email.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a href={CREATIVE_INQUIRY_HREF} className="rounded-full px-7 py-3.5 text-[0.95rem] font-medium transition-opacity hover:opacity-90" style={primaryBtn}>
              Start a project
            </a>
            <Link href="/creative" className="text-sm underline underline-offset-4" style={{ color: TAUPE }}>
              Services, packages and portfolio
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
