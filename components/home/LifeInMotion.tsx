'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { youtubeThumbnail } from '@/lib/youtube';
import { CATEGORIES, SHOWCASE, type ProtoCategory, type ProtoVideo } from '@/lib/homePrototype';
import VideoLightbox from './VideoLightbox';

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';
const LINEN = '#F6F1EB';

// Section 2, directly below the hero: Selected work. One set of vertical
// videos that serves travellers and brands alike, filtered by the kind of
// work a brand is looking for. Only categories that have videos get a filter,
// so the row grows as work is added. A video with a YouTube ID plays over
// the page; the rest link to the video library until they are uploaded.
export default function LifeInMotion() {
  const [category, setCategory] = useState<ProtoCategory | 'all'>('all');
  const [playing, setPlaying] = useState<ProtoVideo | null>(null);
  const shown = category === 'all' ? SHOWCASE : SHOWCASE.filter((v) => v.category === category);
  const filters = [
    { id: 'all' as const, label: 'All', short: 'All', count: SHOWCASE.length },
    ...CATEGORIES.map((c) => ({ ...c, count: SHOWCASE.filter((v) => v.category === c.id).length })).filter((c) => c.count > 0),
  ];

  return (
    <section id="work" className="scroll-mt-24 px-5 pb-16 pt-8 sm:px-8 md:pb-20 md:pt-12 lg:px-12" style={{ background: LINEN }}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="font-fraunces text-[2rem] font-normal leading-tight tracking-[-0.02em] md:text-[2.6rem]" style={{ color: ESPRESSO }}>
            Selected <em className="italic">work</em>
          </h2>
          <div
            role="group"
            aria-label="Filter the work"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
          >
            {filters.map((f) => {
              const on = f.id === category;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCategory(f.id)}
                  className="flex-none whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors"
                  style={on ? { background: ESPRESSO, color: LINEN } : { background: 'rgba(229,217,203,0.75)', color: ESPRESSO }}
                >
                  <span className="md:hidden">{f.short}</span>
                  <span className="hidden md:inline">
                    {f.label} <span style={{ opacity: 0.6 }}>{f.count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 items-start gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-[18px]">
          {shown.map((v, i) => (
            <Tile key={v.title} video={v} onPlay={setPlaying}>
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl md:rounded-[18px]" style={{ background: '#E5D9CB' }}>
                <Image
                  src={v.youtubeId ? youtubeThumbnail(v.youtubeId) : v.image!}
                  alt={v.youtubeId ? '' : v.imageAlt!}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  style={v.focus ? { objectPosition: v.focus } : undefined}
                  priority={i < 2}
                />
                <span
                  className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                  style={{ background: 'rgba(246,241,235,0.92)', color: ESPRESSO }}
                >
                  {v.format}
                </span>
                {v.youtubeId && (
                  <span
                    className="absolute bottom-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm"
                    style={{ background: 'rgba(246,241,235,0.8)' }}
                    aria-hidden
                  >
                    <svg width="11" height="13" viewBox="0 0 12 14" fill={ESPRESSO}>
                      <path d="M0 0l12 7-12 7z" />
                    </svg>
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-[0.95rem] font-semibold leading-snug" style={{ color: ESPRESSO }}>
                {v.title}
              </h3>
              <p className="mt-1 hidden text-[0.8rem] leading-snug sm:block" style={{ color: TAUPE }}>
                {v.capability}
              </p>
            </Tile>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem]">
            <Link href="/videos" className="font-medium underline underline-offset-[6px]" style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}>
              See all videos
            </Link>
            <Link href="/creative" className="underline underline-offset-[6px]" style={{ color: TAUPE, textDecorationColor: 'rgba(121,107,99,0.35)' }}>
              Portfolio for brands
            </Link>
          </div>
          <p className="max-w-md text-xs leading-relaxed" style={{ color: TAUPE }}>
            All work shown is independent editorial. A business that appears in it did not commission it.
          </p>
        </div>
      </div>
      {playing?.youtubeId && (
        <VideoLightbox youtubeId={playing.youtubeId} title={playing.title} onClose={() => setPlaying(null)} />
      )}
    </section>
  );
}

function Tile({ video, onPlay, children }: { video: ProtoVideo; onPlay: (v: ProtoVideo) => void; children: React.ReactNode }) {
  const className = 'group block min-w-0 text-left';
  if (!video.youtubeId) {
    return (
      <Link href="/videos" className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => onPlay(video)} className={`${className} cursor-pointer`}>
      <span className="sr-only">Play video: </span>
      {children}
    </button>
  );
}
