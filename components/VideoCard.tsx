import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { formatDuration, type Video } from '../lib/videos';

type Props = {
  video: Video;
  priority?: boolean;
};

// Card for the /videos library and related videos. Real anchors, like
// PostCard, so the list pages carry crawlable links to every watch page.
// The thumbnail keeps the video's own shape: 16:9 or 9:16, never cropped
// to the other. No hover motion beyond the shadow.
export default function VideoCard({ video, priority = false }: Props) {
  const href = `/videos/${video.slug}`;
  const vertical = video.aspectRatio === 'vertical';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
      <Link
        href={href}
        className={`relative block overflow-hidden ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}
        style={{ background: '#EBF0E6' }}
      >
        <Image
          src={video.thumbnailUrl}
          alt={video.thumbnailAlt}
          fill
          sizes={vertical ? '(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 17vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'}
          className="object-cover"
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
        />
        <span
          className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full"
          style={{ background: 'rgba(45,26,0,0.75)' }}
          aria-hidden
        >
          <Play className="ml-0.5 h-4 w-4" style={{ color: '#F5E070', fill: '#F5E070' }} />
        </span>
        {video.durationSeconds && (
          <span className="absolute bottom-3 right-3 rounded px-1.5 py-0.5 text-xs font-semibold text-white" style={{ background: 'rgba(0,0,0,0.7)' }}>
            {formatDuration(video.durationSeconds)}
          </span>
        )}
      </Link>
      <div className={`flex flex-1 flex-col ${vertical ? 'p-3' : 'p-5'}`}>
        <h3
          className={`font-semibold leading-snug text-gray-900 transition-colors group-hover:text-[#8B6914] ${vertical ? 'text-base' : 'text-lg'}`}
        >
          <Link href={href}>{video.title}</Link>
        </h3>
        {video.summary && (
          <p className={`mt-2 text-gray-600 ${vertical ? 'line-clamp-2 text-sm' : 'line-clamp-3'}`}>{video.summary}</p>
        )}
      </div>
    </article>
  );
}
