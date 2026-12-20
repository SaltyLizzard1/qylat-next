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
// Explore and Watch both use the shared video library for now: Explore
// opens the topic picker on the homepage, Watch opens the full library.
const NAV = [
  { label: 'Explore', href: '/#life-in-motion' },
  { label: 'Watch', href: '/videos' },
  { label: 'About', href: '/about' },
  { label: 'Work With Me', href: '/creative' },
];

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
        <Link href="/" aria-label="QYLAT home" className="group flex flex-col leading-none">
          <span className="font-fraunces text-[1.65rem] font-medium tracking-[0.22em]" style={{ color: ESPRESSO }}>
            QYLAT
          </span>
          <span className="mt-1 text-[0.58rem] uppercase tracking-[0.32em]" style={{ color: TAUPE }}>
            Quit Your Life and Travel
          </span>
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
            {NAV.map((item) => (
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
