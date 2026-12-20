import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { formatDuration, type Video } from '../lib/videos';
import WorkTypeLabel from './WorkTypeLabel';

type Props = {
  video: Video;
  /** Creative portfolio cards state the work type and the featured brand. */
  showWorkType?: boolean;
  priority?: boolean;
};

// Real anchors, like PostCard: the list pages carry crawlable links to every
// watch page. No hover motion beyond the shadow; the video is the focus.
export default function VideoCard({ video, showWorkType = false, priority = false }: Props) {
  const href = `/videos/${video.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
      <Link href={href} className="relative block aspect-video overflow-hidden" style={{ background: '#EBF0E6' }}>
        <Image
          src={video.thumbnailUrl}
          alt={video.thumbnailAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
        />
        <span
          className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full"
          style={{ background: 'rgba(45,26,0,0.75)' }}
          aria-hidden
        >
          <Play className="ml-0.5 h-5 w-5" style={{ color: '#F5E070', fill: '#F5E070' }} />
        </span>
        {video.durationSeconds && (
          <span className="absolute bottom-3 right-3 rounded px-1.5 py-0.5 text-xs font-semibold text-white" style={{ background: 'rgba(0,0,0,0.7)' }}>
            {formatDuration(video.durationSeconds)}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {showWorkType && (
          <div className="mb-2">
            <WorkTypeLabel workType={video.workType} />
          </div>
        )}
        <h3 className="text-lg font-semibold leading-snug text-gray-900 transition-colors group-hover:text-[#8B6914]">
          <Link href={href}>{video.title}</Link>
        </h3>
        {video.summary && <p className="mt-2 line-clamp-3 text-gray-600">{video.summary}</p>}
        {showWorkType && video.brandName && (
          <p className="mt-3 text-sm text-gray-500">
            {video.workType === 'client'
              ? `Made for ${video.brandName}`
              : `Features ${video.brandName}. Not commissioned.`}
          </p>
        )}
      </div>
    </article>
  );
}
