/**
 * Shown on any page rendering lib/videoFixtures.ts sample records, which only
 * happens locally or on a Vercel preview with no real videos in Sanity.
 */
export default function SampleDataBanner() {
  return (
    <div role="note" className="px-4 py-3 text-center text-sm font-medium" style={{ background: '#E6C3B1', color: '#302B29' }}>
      Sample records for development and review. These are not real videos or portfolio pieces, and this page is
      hidden from search engines.
    </div>
  );
}
