import Image from 'next/image';
import Link from 'next/link';
import { formatDuration, type Video } from '../lib/videos';

type Props = {
  video: Video;
  priority?: boolean;
};

const ESPRESSO = '#302B29';
const TAUPE = '#796B63';
const OAT = '#E5D9CB';

// Card for the /videos library and related videos, in the homepage's visual
// language: the frame is the card, with no box or shadow around it. Real
// anchors, like PostCard, so the list pages carry crawlable links to every
// watch page. The thumbnail keeps the video's own shape: 16:9 or 9:16, never
// cropped to the other.
export default function VideoCard({ video, priority = false }: Props) {
  const href = `/videos/${video.slug}`;
  const vertical = video.aspectRatio === 'vertical';

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <Link
        href={href}
        className={`relative block overflow-hidden rounded-[1.25rem] ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}
        style={{ background: OAT }}
      >
        <Image
          src={video.thumbnailUrl}
          alt={video.thumbnailAlt}
          fill
          sizes={vertical ? '(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 67vw, 50vw'}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
        />
        <span
          className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm"
          style={{ background: 'rgba(246,241,235,0.78)' }}
          aria-hidden
        >
          <svg width="11" height="13" viewBox="0 0 12 14" fill={ESPRESSO}>
            <path d="M0 0l12 7-12 7z" />
          </svg>
        </span>
        {video.durationSeconds && (
          <span
            className="absolute bottom-3 right-3 rounded-full px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm"
            style={{ background: 'rgba(246,241,235,0.78)', color: ESPRESSO }}
          >
            {formatDuration(video.durationSeconds)}
          </span>
        )}
      </Link>
      <h3 className={`mt-3.5 font-fraunces leading-snug ${vertical ? 'text-lg' : 'text-xl'}`} style={{ color: ESPRESSO }}>
        <Link href={href} className="underline-offset-4 group-hover:underline" style={{ textDecorationColor: 'rgba(48,43,41,0.3)' }}>
          {video.title}
        </Link>
      </h3>
      {video.summary && (
        <p className={`mt-1.5 leading-relaxed ${vertical ? 'line-clamp-2 text-sm' : 'line-clamp-3 text-[0.95rem]'}`} style={{ color: TAUPE }}>
          {video.summary}
        </p>
      )}
    </article>
  );
}
