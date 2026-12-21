'use client';

import { useState } from 'react';
import Image from 'next/image';

type Props = {
  youtubeId: string;
  title: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  /** The shape the video was filmed in. The frame matches it, so nothing is cropped. */
  aspectRatio?: 'landscape' | 'vertical';
  /** Load the thumbnail eagerly: true on a watch page, where the player is above the fold. */
  priority?: boolean;
};

/**
 * Click-to-load YouTube player. The page ships a thumbnail and a button, not
 * an iframe, so YouTube's scripts and cookies load only when someone chooses
 * to watch. The privacy-enhanced youtube-nocookie.com host is used for the
 * same reason. A plain link to YouTube sits under the player so the video is
 * reachable without JavaScript or if the embed is blocked.
 *
 * A vertical video gets a 9:16 frame, centred and capped so the whole frame
 * fits on screen on a laptop as well as on a phone.
 */
export default function VideoEmbed({
  youtubeId,
  title,
  thumbnailUrl,
  thumbnailAlt,
  aspectRatio = 'landscape',
  priority = false,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const vertical = aspectRatio === 'vertical';
  const watchUrl = vertical ? `https://www.youtube.com/shorts/${youtubeId}` : `https://www.youtube.com/watch?v=${youtubeId}`;

  return (
    <div className={vertical ? 'mx-auto w-full' : undefined} style={vertical ? { maxWidth: 'min(380px, calc(78vh * 9 / 16))' } : undefined}>
      <div
        className={`relative w-full overflow-hidden rounded-[1.5rem] ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}
        style={{ background: '#E5D9CB', boxShadow: '0 24px 60px -30px rgba(48,43,41,0.45)' }}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`Play video: ${title}`}
          >
            <Image
              src={thumbnailUrl}
              alt={thumbnailAlt}
              fill
              sizes={vertical ? '380px' : '(max-width: 1024px) 100vw, 896px'}
              className="object-cover"
              priority={priority}
            />
            <span className="absolute inset-0 bg-[#302B29]/10 transition-colors group-hover:bg-transparent" />
            <span
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 md:h-20 md:w-20"
              style={{ background: 'rgba(246,241,235,0.85)', boxShadow: '0 8px 30px rgba(48,43,41,0.25)' }}
            >
              <svg className="ml-1 h-6 w-6 md:h-7 md:w-7" viewBox="0 0 12 14" fill="#302B29" aria-hidden>
                <path d="M0 0l12 7-12 7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-right text-sm" style={{ color: '#796B63' }}>
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#302B29]">
          Watch on YouTube
        </a>
      </p>
    </div>
  );
}
