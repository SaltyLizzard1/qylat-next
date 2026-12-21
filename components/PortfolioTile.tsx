import Image from 'next/image';
import Link from 'next/link';
import { formatDuration, workTypeLabel, type Video } from '../lib/videos';

type Props = {
  video: Video;
  priority?: boolean;
};

const ESPRESSO = '#302B29';

/**
 * Creative portfolio tile: the video frame is the tile. Title, work label and
 * any featured brand sit on a soft espresso gradient over the bottom of the
 * frame, so the sample reads like the short-form piece it is. The label is
 * always on the tile: Independent editorial unless the record says client work.
 */
export default function PortfolioTile({ video, priority = false }: Props) {
  const href = `/videos/${video.slug}`;
  const vertical = video.aspectRatio === 'vertical';
  const client = video.workType === 'client';

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-[1.25rem] ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}
      style={{ background: '#E5D9CB' }}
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
        className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm"
        style={client ? { background: 'rgba(230,195,177,0.95)', color: ESPRESSO } : { background: 'rgba(246,241,235,0.88)', color: ESPRESSO }}
      >
        {workTypeLabel(video)}
      </span>
      {/* Duration only on landscape tiles: on a narrow vertical tile it would crowd the label. */}
      {video.durationSeconds && !vertical && (
        <span
          className="absolute right-3 top-3 rounded-full px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm"
          style={{ background: 'rgba(246,241,235,0.88)', color: ESPRESSO }}
        >
          {formatDuration(video.durationSeconds)}
        </span>
      )}
      <div
        className="absolute inset-x-0 bottom-0 p-3 pt-14 md:p-4 md:pt-16"
        style={{ background: 'linear-gradient(to top, rgba(48,43,41,0.85) 0%, rgba(48,43,41,0.45) 55%, rgba(48,43,41,0) 100%)' }}
      >
        <div className="flex items-end gap-2.5">
          <span
            className="flex h-8 w-8 flex-none items-center justify-center rounded-full backdrop-blur-sm"
            style={{ background: 'rgba(246,241,235,0.85)' }}
            aria-hidden
          >
            <svg width="10" height="12" viewBox="0 0 12 14" fill={ESPRESSO}>
              <path d="M0 0l12 7-12 7z" />
            </svg>
          </span>
          <div className="min-w-0">
            <h3 className={`font-fraunces leading-snug text-[#F6F1EB] ${vertical ? 'line-clamp-3 text-base' : 'line-clamp-2 text-lg'}`}>{video.title}</h3>
            {video.brandName && (
              <p className="mt-0.5 truncate text-xs text-[#F6F1EB]/80">
                {client ? `For ${video.brandName}` : `Features ${video.brandName}, not commissioned`}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
