import type { Metadata } from 'next';
import HomeRedesign from '../components/home/HomeRedesign';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { pageMetadata } from '@/lib/siteMetadata';

// Homepage redesign prototype. The previous homepage (components/HomePage.tsx
// and its sections, including the Leap Log feed) is untouched in the repo and
// can be restored by pointing this page back at it. Leap Log posts keep their
// URLs under /leap/[slug] and stay in the sitemap.
//
// Title and description speak to brands first (Liz, 28 Dec 2026). The
// site-wide defaults in lib/siteMetadata.ts stay as they are for the pages
// that inherit them.
export const metadata: Metadata = pageMetadata({
  title: 'Short-form video creator in Chiang Mai | QYLAT',
  description:
    'Liz films UGC, destination and how-to videos for brands, products and places, from Chiang Mai and across Southeast Asia. Watch the work or start a project.',
  path: '/',
});

export default function Page() {
  return (
    <>
      <Header />
      <HomeRedesign />
      <Footer />
    </>
  );
}
