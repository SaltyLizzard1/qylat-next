'use client';

import { useState } from 'react';
import Link from 'next/link';
import { youtubeThumbnail } from '@/lib/youtube';
import { CATEGORIES, SHOWCASE, type ProtoCategory } from '@/lib/homePrototype';
import { VIDEO_RECORDS } from '../../data/videos';
import InlinePlayer from '../InlinePlayer';

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';
const LINEN = '#F6F1EB';

// Section 2, directly below the hero: Selected work. One set of vertical
// videos that serves travellers and brands alike, filtered by the kind of
// work a brand is looking for. The filter row appears only once at least two
// categories have MIN_PER_FILTER videos each, so it never offers a filter that
// returns a single clip; until then all videos show. A video plays in its own tile; its
// title is a real link to the watch page, so every video has an address to
// send a brand.
const MIN_PER_FILTER = 2;

const ITEMS = SHOWCASE.flatMap((tile) => {
  const record = VIDEO_RECORDS.find((r) => r.slug === tile.slug);
  return record
    ? [{ ...tile, title: record.title, youtubeId: record.youtubeId }]
    : [];
});

export default function LifeInMotion() {
  const [category, setCategory] = useState<ProtoCategory | 'all'>('all');
  const shown = category === 'all' ? ITEMS : ITEMS.filter((v) => v.category === category);
  const used = CATEGORIES.map((c) => ({ ...c, count: ITEMS.filter((v) => v.category === c.id).length })).filter((c) => c.count > 0);
  const showFilters = used.length >= 2 && used.every((c) => c.count >= MIN_PER_FILTER);
  const filters = [{ id: 'all' as const, label: 'All', short: 'All', count: ITEMS.length }, ...used];

  return (
    <section id="work" className="scroll-mt-24 px-5 pb-10 pt-4 sm:px-8 md:pb-12 md:pt-6 lg:px-12" style={{ background: LINEN }}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="font-fraunces text-[2rem] font-normal leading-tight tracking-[-0.02em] md:text-[2.6rem]" style={{ color: ESPRESSO }}>
            Selected <em className="italic">work</em>
          </h2>
          {showFilters && (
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
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 items-start gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-[18px]">
          {shown.map((v, i) => (
            <div key={v.slug} className="min-w-0">
              <InlinePlayer
                youtubeId={v.youtubeId}
                title={v.title}
                thumbnailUrl={youtubeThumbnail(v.youtubeId)}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                priority={i < 2}
                className="rounded-2xl md:rounded-[18px]"
                overlay={
                  <>
                    <span
                      className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                      style={{ background: 'rgba(246,241,235,0.92)', color: ESPRESSO }}
                    >
                      {v.format}
                    </span>
                    <span
                      className="absolute bottom-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm"
                      style={{ background: 'rgba(246,241,235,0.8)' }}
                      aria-hidden
                    >
                      <svg width="11" height="13" viewBox="0 0 12 14" fill={ESPRESSO}>
                        <path d="M0 0l12 7-12 7z" />
                      </svg>
                    </span>
                  </>
                }
              />
              <h3 className="mt-3 text-[0.95rem] font-semibold leading-snug">
                <Link href={`/videos/${v.slug}`} className="underline-offset-4 hover:underline" style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}>
                  {v.title}
                </Link>
              </h3>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between">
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
    </section>
  );
}
