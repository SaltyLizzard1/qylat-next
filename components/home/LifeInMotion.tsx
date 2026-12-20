'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SHOWCASE, TOPICS, type ProtoTopic } from '@/lib/homePrototype';

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';

// Section 2, directly below the hero. One vertical showcase that is both the
// travel journal and the creative portfolio: travel topics for travellers, a
// capability line for clients. Prototype tiles link to the shared video
// library until real records exist.
export default function LifeInMotion() {
  const [topic, setTopic] = useState<ProtoTopic | 'All'>('All');
  const shown = topic === 'All' ? SHOWCASE : SHOWCASE.filter((v) => v.topics.includes(topic));

  return (
    <section id="life-in-motion" className="scroll-mt-24 px-5 pb-20 pt-6 sm:px-8 md:pb-28 md:pt-10 lg:px-12" style={{ background: '#F6F1EB' }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: TAUPE }}>
              Journal and portfolio
            </p>
            <h2 className="mt-4 font-fraunces text-4xl font-light leading-[1.05] md:text-6xl" style={{ color: ESPRESSO }}>
              Life in <em className="italic">motion</em>
            </h2>
          </div>
          <p className="max-w-md text-[1.05rem] leading-relaxed md:col-span-5 md:col-start-8" style={{ color: TAUPE }}>
            My videos are my travel journal and my portfolio: the places, the adventures and the everyday details of
            living abroad, filmed and edited by me.
          </p>
        </div>

        <div role="tablist" aria-label="Topics" className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
          {(['All', ...TOPICS] as const).map((t) => {
            const active = t === topic;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTopic(t)}
                className="pb-1 text-[0.95rem] transition-colors"
                style={{
                  color: active ? ESPRESSO : TAUPE,
                  borderBottom: `1.5px solid ${active ? ESPRESSO : 'transparent'}`,
                }}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6 lg:gap-x-5">
          {shown.map((v, i) => (
            <Link key={v.title} href="/videos" className="group block min-w-0">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem]" style={{ background: '#E5D9CB' }}>
                <Image
                  src={v.image}
                  alt={v.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={v.focus ? { objectPosition: v.focus } : undefined}
                  priority={i < 2}
                />
                <span
                  className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm"
                  style={{ background: 'rgba(246,241,235,0.75)' }}
                  aria-hidden
                >
                  <svg width="11" height="13" viewBox="0 0 12 14" fill={ESPRESSO}>
                    <path d="M0 0l12 7-12 7z" />
                  </svg>
                </span>
              </div>
              <p className="mt-3.5 text-[0.68rem] uppercase tracking-[0.18em]" style={{ color: TAUPE }}>
                {v.topics.join(' · ')}
              </p>
              <h3 className="mt-1 font-fraunces text-lg leading-snug" style={{ color: ESPRESSO }}>
                {v.title}
              </h3>
              <p className="mt-1 text-[0.82rem] leading-snug" style={{ color: TAUPE }}>
                {v.capability}
              </p>
            </Link>
          ))}
          {shown.length === 0 && (
            <p className="col-span-2 text-[1.05rem] sm:col-span-3 lg:col-span-6" style={{ color: TAUPE }}>
              New stories in this topic are on their way.
            </p>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-baseline md:justify-between">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[1rem]">
            <Link href="/videos" className="font-medium underline underline-offset-[6px]" style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}>
              Watch the full journal
            </Link>
            <Link href="/creative" className="underline underline-offset-[6px]" style={{ color: TAUPE, textDecorationColor: 'rgba(121,107,99,0.35)' }}>
              See the creative portfolio
            </Link>
          </div>
          <p className="max-w-sm text-xs leading-relaxed" style={{ color: TAUPE }}>
            All work shown is independent editorial unless it says otherwise. A business that appears in it did not
            commission it.
          </p>
        </div>
      </div>
    </section>
  );
}
