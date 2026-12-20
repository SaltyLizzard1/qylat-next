'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

type Props = {
  youtubeId: string;
  title: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  /** Load the thumbnail eagerly: true on a watch page, where the player is above the fold. */
  priority?: boolean;
};

/**
 * Click-to-load YouTube player. The page ships a thumbnail and a button, not
 * an iframe, so YouTube's scripts and cookies load only when someone chooses
 * to watch. The privacy-enhanced youtube-nocookie.com host is used for the
 * same reason. A plain link to YouTube sits under the player so the video is
 * reachable without JavaScript or if the embed is blocked.
 */
export default function VideoEmbed({ youtubeId, title, thumbnailUrl, thumbnailAlt, priority = false }: Props) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;

  return (
    <div>
      <div className="relative w-full aspect-video overflow-hidden rounded-xl shadow-lg" style={{ background: '#2C3340' }}>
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
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
              priority={priority}
            />
            <span className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
            <span
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full md:h-20 md:w-20"
              style={{
                background: 'linear-gradient(135deg, #8B6914 0%, #E8C84A 35%, #F5E070 55%, #C9A030 75%, #8B6914 100%)',
                border: '1.5px solid #2D1A00',
                boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
              }}
            >
              <Play className="ml-1 h-7 w-7 md:h-9 md:w-9" style={{ color: '#2D1A00', fill: '#2D1A00' }} aria-hidden />
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 text-right text-sm text-gray-500">
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#8B6914]">
          Watch on YouTube
        </a>
      </p>
    </div>
  );
}
