'use client';

import { useEffect, useRef } from 'react';

/**
 * Plays a vertical YouTube Short over the page, so a visitor watches without
 * leaving. The player loads only when opened, from youtube-nocookie.com.
 * A native dialog gives Escape, focus handling and the backdrop for free.
 */
export default function VideoLightbox({ youtubeId, title, onClose }: { youtubeId: string; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    // Start on Close, not inside the player, which would swallow Escape.
    closeRef.current?.focus();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className="m-auto w-[min(92vw,calc(78svh*9/16))] max-w-none bg-transparent p-0 backdrop:bg-[#302B29]/80"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem]" style={{ background: '#302B29' }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="flex items-center justify-between pt-3 text-sm" style={{ color: '#F6F1EB' }}>
        <a href={`https://www.youtube.com/shorts/${youtubeId}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          Watch on YouTube
        </a>
        <button ref={closeRef} type="button" onClick={() => ref.current?.close()} className="underline underline-offset-4">
          Close
        </button>
      </div>
    </dialog>
  );
}
