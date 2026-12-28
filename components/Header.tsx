'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Homepage redesign prototype: four primary destinations, real links, no
// scroll-to-section handlers. The responsive rule carries over from the
// header overflow fix: the inline row shows only where it fits (here from
// 768px, since four short links need far less room than the old eight
// pills) and the menu button covers everything narrower.
//
// Work jumps to the homepage's selected work, Watch opens the full video
// library, and Work with me (the hiring path) is the one dark button.
const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Watch', href: '/videos' },
  { label: 'About', href: '/about' },
];
const CTA = { label: 'Work with me', href: '/creative' };

/** The signature arch, as a small mark beside the wordmark. */
function ArchMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 28) / 22} viewBox="0 0 22 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M1.5 27V11a9.5 9.5 0 0 1 19 0v16" />
      <path d="M6.5 27V12a4.5 4.5 0 0 1 9 0v15" />
    </svg>
  );
}

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{ background: 'rgba(246,241,235,0.88)', boxShadow: '0 1px 0 rgba(121,107,99,0.12)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-20 lg:px-12">
        <Link href="/" aria-label="QYLAT, Quit Your Life and Travel: home" className="flex items-center gap-3 leading-none" style={{ color: ESPRESSO }}>
          <ArchMark />
          <span className="font-fraunces text-[1.45rem] font-medium tracking-[0.2em]">QYLAT</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => {
            const active = item.href === pathname;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="font-inter text-[0.95rem] underline-offset-[6px] transition-colors hover:underline"
                style={{ color: active ? ESPRESSO : TAUPE, textDecorationColor: 'rgba(121,107,99,0.4)' }}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={CTA.href}
            className="rounded-full px-5 py-3 font-inter text-[0.92rem] font-medium transition-opacity hover:opacity-90"
            style={{ background: ESPRESSO, color: '#F6F1EB' }}
            aria-current={CTA.href === pathname ? 'page' : undefined}
          >
            {CTA.label}
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden>
            <span
              className="absolute left-0 h-[1.5px] w-6 transition-transform duration-200"
              style={{ background: ESPRESSO, top: open ? '6px' : '0', transform: open ? 'rotate(45deg)' : 'none' }}
            />
            <span
              className="absolute left-0 h-[1.5px] w-6 transition-transform duration-200"
              style={{ background: ESPRESSO, top: open ? '6px' : '12px', transform: open ? 'rotate(-45deg)' : 'none' }}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav aria-label="Primary" className="px-5 pb-8 pt-2 sm:px-8 md:hidden" style={{ background: '#F6F1EB' }}>
          <ul className="flex flex-col">
            {[...NAV, CTA].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block py-3 font-fraunces text-2xl"
                  style={{ color: ESPRESSO }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
