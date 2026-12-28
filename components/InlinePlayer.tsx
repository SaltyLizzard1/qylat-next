'use client';

import { useEffect, useId, useState } from 'react';
import Image from 'next/image';

const PLAY_EVENT = 'qylat:inline-play';

type Props = {
  youtubeId: string;
  title: string;
  thumbnailUrl: string;
  /** Empty when a visible title beside the frame already names the video. */
  thumbnailAlt?: string;
  vertical?: boolean;
  sizes: string;
  priority?: boolean;
  /** Rounded corners and other frame styling. */
  className?: string;
  /** Shown over the thumbnail until the video plays: badges, labels, a play disc. */
  overlay?: React.ReactNode;
};

/**
 * Plays a YouTube video in place, inside its own tile: no new page, no
 * pop-up. The page ships only a thumbnail and a button; YouTube's player
 * (youtube-nocookie.com) loads when someone presses play. Starting one
 * player stops any other on the page, so only one plays at a time.
 */
export default function InlinePlayer({
  youtubeId,
  title,
  thumbnailUrl,
  thumbnailAlt = '',
  vertical = true,
  sizes,
  priority = false,
  className = '',
  overlay,
}: Props) {
  const id = useId();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const stopIfOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) setPlaying(false);
    };
    window.addEventListener(PLAY_EVENT, stopIfOther);
    return () => window.removeEventListener(PLAY_EVENT, stopIfOther);
  }, [id]);

  const play = () => {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id }));
    setPlaying(true);
  };

  return (
    <div
      className={`relative w-full overflow-hidden ${vertical ? 'aspect-[9/16]' : 'aspect-video'} ${className}`}
      style={{ background: '#E5D9CB' }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={play} aria-label={`Play video: ${title}`} className="group/play absolute inset-0 h-full w-full cursor-pointer">
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover/play:scale-[1.03] motion-reduce:transition-none"
          />
          {overlay}
        </button>
      )}
    </div>
  );
}
