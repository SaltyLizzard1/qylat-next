'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hero film: the camera glides through a plaster arch into the photograph.
 * Rendered from blender/arch-doorway. It plays once when it comes into view and rests on its last
 * frame; the disc plays it again. Visitors who prefer reduced motion go
 * straight to the last frame and can still press play.
 */
export default function HeroArch({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const toEnd = () => {
        video.currentTime = Math.max(0, video.duration - 0.05);
      };
      if (video.readyState >= 1) toEnd();
      else video.addEventListener('loadedmetadata', toEnd, { once: true });
      return () => video.removeEventListener('loadedmetadata', toEnd);
    }
    // On phones the film sits below the text, so it waits until it is on
    // screen. Autoplay can be refused (low power mode): the poster and disc
    // remain.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        video.play().catch(() => {});
      },
      { threshold: 0.45 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const replay = () => {
    const video = ref.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src="/video/hero-arch.mp4"
        poster="/video/hero-arch-poster.jpg"
        width={720}
        height={1280}
        muted
        playsInline
        preload="auto"
        role="img"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={replay}
        aria-label="Play the opening film"
        className={`absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-sm transition-opacity duration-500 focus-visible:opacity-100 ${playing ? 'opacity-0' : 'opacity-100'}`}
        style={{ background: 'rgba(246,241,235,0.78)' }}
      >
        <svg width="12" height="14" viewBox="0 0 12 14" fill="#302B29" aria-hidden>
          <path d="M0 0l12 7-12 7z" />
        </svg>
      </button>
    </>
  );
}
