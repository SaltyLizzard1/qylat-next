'use client';

import { useState } from 'react';
import Link from 'next/link';
import { subscribe } from '../lib/emailSources';

// Homepage redesign prototype footer. The newsletter signup keeps its
// existing behaviour exactly: the 'footer' source in lib/emailSources.ts,
// which is the site's one newsletter signup. Only the presentation changed.

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';

function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const ok = await subscribe({ source: 'footer', email });
      if (ok) {
        setStatus('success');
        setEmail('');
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p className="py-3 text-sm font-medium" style={{ color: ESPRESSO }}>
        You&apos;re in. Check your inbox for the welcome email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label htmlFor="footer-email" className="text-sm" style={{ color: TAUPE }}>
        Letters from the road, now and then.
      </label>
      <div className="flex min-w-0 items-center gap-3 border-b pb-1.5" style={{ borderColor: 'rgba(48,43,41,0.25)' }}>
        <input
          id="footer-email"
          type="email"
          required
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 bg-transparent py-1.5 text-[0.95rem] focus:outline-none"
          style={{ color: ESPRESSO }}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex-shrink-0 text-sm font-medium underline-offset-4 hover:underline disabled:opacity-60"
          style={{ color: ESPRESSO }}
        >
          {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      <p className="text-xs" style={{ color: TAUPE }}>
        Unsubscribe any time.
      </p>
      {status === 'error' && (
        <p className="text-xs" style={{ color: '#8A3B2E' }}>
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'QYLAT',
    links: [
      { label: 'Explore', href: '/#life-in-motion' },
      { label: 'Watch', href: '/videos' },
      { label: 'About', href: '/about' },
      { label: 'Work With Me', href: '/creative' },
    ],
  },
  {
    title: 'Make the Leap',
    links: [
      { label: 'My Story', href: '/story' },
      { label: 'Leap Calculator', href: '/calculator' },
      { label: "What's Stopping You", href: '/whats-stopping-you' },
      { label: 'Find Your Path', href: '/assessment' },
      { label: 'IdeaToPlan', href: 'https://ideatoplan.to', external: true },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Email', href: 'mailto:liz@quityourlifeandtravel.com', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/liz_alfond/', external: true },
      { label: 'Facebook', href: 'https://www.facebook.com/liz.alfond', external: true },
      { label: 'TikTok', href: 'https://www.tiktok.com/@quityourlifeandtravel', external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: '#E5D9CB', color: ESPRESSO }}>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-12 md:py-20 lg:px-12">
        <div className="md:col-span-4">
          <p className="font-fraunces text-2xl font-medium tracking-[0.22em]">QYLAT</p>
          <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed" style={{ color: TAUPE }}>
            Travel, life abroad and visual storytelling, from Chiang Mai and wherever the road goes next.
          </p>
          <div className="mt-8 max-w-xs">
            <FooterNewsletter />
          </div>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title} className="md:col-span-2 md:col-start-auto">
            <p className="text-xs uppercase tracking-[0.22em]" style={{ color: TAUPE }}>
              {col.title}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-[0.95rem] underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="text-[0.95rem] underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 pb-10 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12" style={{ color: TAUPE }}>
        <p>© 2026 Quit Your Life and Travel. All rights reserved.</p>
        <p className="flex gap-5">
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
          <Link href="/faq" className="hover:underline">FAQ</Link>
        </p>
      </div>
    </footer>
  );
}
