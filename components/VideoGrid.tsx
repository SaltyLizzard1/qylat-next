import type { ReactNode } from 'react';
import type { Video } from '../lib/videos';

/**
 * Lays out a mix of landscape and vertical videos without cropping either.
 * The grid has four columns on large screens, three on tablets and two on
 * phones; a landscape item spans two, a vertical item spans one. Dense
 * packing lets vertical items fill the gaps beside landscape ones. Four is
 * the maximum so a vertical tile never drops below about a quarter width.
 */
export default function VideoGrid({ videos, render }: { videos: Video[]; render: (video: Video, index: number) => ReactNode }) {
  return (
    <div className="grid grid-flow-row-dense grid-cols-2 items-start gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {videos.map((video, i) => (
        <div key={video.slug} className={video.aspectRatio === 'vertical' ? 'col-span-1' : 'col-span-2'}>
          {render(video, i)}
        </div>
      ))}
    </div>
  );
}
