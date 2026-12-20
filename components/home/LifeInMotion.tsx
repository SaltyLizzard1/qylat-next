'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { JOURNAL, TOPICS, type ProtoTopic } from '@/lib/homePrototype';

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';

// Section 2. The video journal, with topic discovery built in as a quiet
// row of text tabs rather than a separate section. Prototype tiles link to
// the shared video library until real records exist.
export default function LifeInMotion() {
  const [topic, setTopic] = useState<ProtoTopic | 'All'>('All');
  const shown = topic === 'All' ? JOURNAL : JOURNAL.filter((v) => v.topics.includes(topic));

  return (
    <section id="life-in-motion" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:px-12" style={{ background: '#F6F1EB' }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: TAUPE }}>
              The journal
            </p>
            <h2 className="mt-4 font-fraunces text-4xl font-light leading-[1.05] md:text-6xl" style={{ color: ESPRESSO }}>
              Life in <em className="italic">motion</em>
            </h2>
          </div>
          <p className="max-w-md text-[1.05rem] leading-relaxed md:col-span-5 md:col-start-8" style={{ color: TAUPE }}>
            My videos are my travel journal: the places, the adventures and the everyday details of living abroad, filmed
            as they happen.
          </p>
        </div>

        <div role="tablist" aria-label="Topics" className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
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

        <div className="mt-10 grid grid-flow-row-dense grid-cols-2 items-start gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-7">
          {shown.map((v, i) => (
            <Link
              key={v.title}
              href="/videos"
              className={`group block ${v.shape === 'landscape' ? 'col-span-2' : 'col-span-1'}`}
            >
              <div
                className={`relative overflow-hidden rounded-2xl ${v.shape === 'landscape' ? 'aspect-[4/3] md:aspect-[16/11]' : 'aspect-[9/16]'}`}
                style={{ background: '#E5D9CB' }}
              >
                <Image
                  src={v.image}
                  alt={v.imageAlt}
                  fill
                  sizes={v.shape === 'landscape' ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  priority={i === 0}
                />
                <span
                  className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm"
                  style={{ background: 'rgba(246,241,235,0.75)' }}
                  aria-hidden
                >
                  <svg width="12" height="14" viewBox="0 0 12 14" fill={ESPRESSO}>
                    <path d="M0 0l12 7-12 7z" />
                  </svg>
                </span>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.2em]" style={{ color: TAUPE }}>
                {v.topics.join(' · ')}
              </p>
              <h3 className="mt-1.5 font-fraunces text-xl leading-snug md:text-2xl" style={{ color: ESPRESSO }}>
                {v.title}
              </h3>
            </Link>
          ))}
          {shown.length === 0 && (
            <p className="col-span-2 text-[1.05rem] md:col-span-4" style={{ color: TAUPE }}>
              New stories in this topic are on their way.
            </p>
          )}
        </div>

        <div className="mt-14">
          <Link href="/videos" className="text-[1rem] font-medium underline underline-offset-[6px]" style={{ color: ESPRESSO, textDecorationColor: 'rgba(48,43,41,0.35)' }}>
            Watch the full journal
          </Link>
        </div>
      </div>
    </section>
  );
}
