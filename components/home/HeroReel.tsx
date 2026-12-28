'use client';

import { useState } from 'react';
import Image from 'next/image';
import { HERO_IMAGE, INTRO_REEL_YOUTUBE_ID } from '@/lib/homePrototype';

const ESPRESSO = '#302B29';
const LINEN = '#F6F1EB';
// The signature arch: a true semicircle on top, soft corners below. The
// vertical radius is half the width over the height (9:16), so the browser
// never scales the bottom corners away.
const ARCH_9_16 = '50% 50% 1.5rem 1.5rem / 28.125% 28.125% 1.5rem 1.5rem';
const FRAME_SHADOW = '0 0 0 1px rgba(48,43,41,0.12), 0 30px 60px -35px rgba(48,43,41,0.5)';

const TITLE = 'Meet Liz in 30 seconds';

/**
 * Hero: the intro reel in the arch frame, playing in place inside the arch.
 * Until the reel has a YouTube ID the frame shows a still and offers no play
 * button, so nothing promises a video that does not exist yet.
 */
export default function HeroReel() {
  const [playing, setPlaying] = useState(false);
  const reel = INTRO_REEL_YOUTUBE_ID;

  const still = (
    <Image
      src={HERO_IMAGE.src}
      alt={reel ? '' : HERO_IMAGE.alt}
      fill
      priority
      sizes="(max-width: 768px) 240px, 320px"
      className="object-cover"
      style={{ objectPosition: HERO_IMAGE.focus }}
    />
  );

  return (
    <div className="relative mx-auto w-full max-w-[236px] md:max-w-[clamp(220px,calc((100svh-10rem)*0.5625),320px)]">
      <div className="absolute left-[18px] top-7 h-full w-full" style={{ background: 'rgba(217,206,223,0.65)', borderRadius: ARCH_9_16 }} aria-hidden />
      <div className="relative aspect-[9/16] w-full overflow-hidden" style={{ background: '#E5D9CB', borderRadius: ARCH_9_16, boxShadow: FRAME_SHADOW }}>
        {!reel && still}
        {reel && playing && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${reel}?autoplay=1&rel=0&playsinline=1`}
            title={TITLE}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        {reel && !playing && (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${TITLE}`} className="absolute inset-0 h-full w-full cursor-pointer">
            {still}
            <span
              className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left md:inset-x-4 md:bottom-4"
              style={{ background: 'rgba(246,241,235,0.92)', color: ESPRESSO }}
            >
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full" style={{ background: ESPRESSO }} aria-hidden>
                <svg width="11" height="13" viewBox="0 0 12 14" fill={LINEN}>
                  <path d="M0 0l12 7-12 7z" />
                </svg>
              </span>
              <span className="text-[0.8rem] leading-tight">
                <strong className="block text-[0.92rem] font-semibold">{TITLE}</strong>
                Who I am, what I make
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
