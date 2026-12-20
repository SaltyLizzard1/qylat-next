import type { Metadata } from 'next';
import HomeRedesign from '../components/home/HomeRedesign';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { pageMetadata, SITE_TITLE, SITE_DESCRIPTION } from '@/lib/siteMetadata';

// Homepage redesign prototype. The previous homepage (components/HomePage.tsx
// and its sections, including the Leap Log feed) is untouched in the repo and
// can be restored by pointing this page back at it. Leap Log posts keep their
// URLs under /leap/[slug] and stay in the sitemap.
export const metadata: Metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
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
