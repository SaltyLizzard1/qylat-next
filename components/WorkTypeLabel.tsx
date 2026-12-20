import { workTypeLabel, type WorkType } from '../lib/videos';

/**
 * States whether a piece is independent editorial work or commissioned
 * client work. Editorial is the default everywhere, so a missing value can
 * never present work as commissioned.
 */
export default function WorkTypeLabel({ workType }: { workType: WorkType }) {
  const client = workType === 'client';
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
      style={
        client
          ? { background: 'rgba(232,200,74,0.25)', color: '#8B6914', border: '1px solid rgba(139,105,20,0.35)' }
          : { background: '#EBF0E6', color: '#2C3340', border: '1px solid #92A882' }
      }
    >
      {workTypeLabel({ workType })}
    </span>
  );
}
