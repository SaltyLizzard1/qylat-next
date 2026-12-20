import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { formatDuration, workTypeLabel, type Video } from '../lib/videos';

type Props = {
  video: Video;
  priority?: boolean;
};

/**
 * Creative portfolio tile: the video frame is the tile. Title, work label and
 * any featured brand sit on a dark gradient over the bottom of the frame, so
 * the sample reads like the short-form piece it is. The label is always on
 * the tile: Independent editorial unless the record says client work.
 */
export default function PortfolioTile({ video, priority = false }: Props) {
  const href = `/videos/${video.slug}`;
  const vertical = video.aspectRatio === 'vertical';
  const client = video.workType === 'client';

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-2xl shadow-md transition-shadow duration-300 hover:shadow-xl ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}
      style={{ background: '#2C3340' }}
    >
      <Image
        src={video.thumbnailUrl}
        alt={video.thumbnailAlt}
        fill
        sizes={vertical ? '(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 67vw, 50vw'}
        className="object-cover"
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
      />
      <span
        className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
        style={
          client
            ? { background: 'rgba(245,224,112,0.95)', color: '#2D1A00' }
            : { background: 'rgba(235,240,230,0.95)', color: '#2C3340' }
        }
      >
        {workTypeLabel(video)}
      </span>
      {/* Duration only on landscape tiles: on a narrow vertical tile it would crowd the label. */}
      {video.durationSeconds && !vertical && (
        <span className="absolute right-3 top-3 rounded px-1.5 py-0.5 text-[11px] font-semibold text-white" style={{ background: 'rgba(0,0,0,0.6)' }}>
          {formatDuration(video.durationSeconds)}
        </span>
      )}
      <div
        className="absolute inset-x-0 bottom-0 p-3 pt-12 md:p-4 md:pt-14"
        style={{ background: 'linear-gradient(to top, rgba(20,14,6,0.88) 0%, rgba(20,14,6,0.55) 55%, rgba(20,14,6,0) 100%)' }}
      >
        <div className="flex items-end gap-2">
          <span
            className="flex h-8 w-8 flex-none items-center justify-center rounded-full"
            style={{
              background: 'linear-gradient(135deg, #8B6914 0%, #E8C84A 35%, #F5E070 55%, #C9A030 75%, #8B6914 100%)',
              border: '1.5px solid #2D1A00',
            }}
            aria-hidden
          >
            <Play className="ml-0.5 h-3.5 w-3.5" style={{ color: '#2D1A00', fill: '#2D1A00' }} />
          </span>
          <div className="min-w-0">
            <h3 className={`font-semibold leading-snug text-white ${vertical ? 'line-clamp-3 text-sm' : 'line-clamp-2 text-base'}`}>{video.title}</h3>
            {video.brandName && (
              <p className="mt-0.5 truncate text-xs text-white/75">
                {client ? `For ${video.brandName}` : `Features ${video.brandName}, not commissioned`}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
