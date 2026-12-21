import type { MetadataRoute } from 'next';
import { getLeapLogPosts } from '@/lib/posts';
import { getPublishedVideoLibrary } from '@/lib/videos';
import { SITE_URL } from '@/lib/siteMetadata';

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

type StaticPage = {
  path: string;
  /**
   * Date of the last change to the page's visible copy, kept by hand. Vercel
   * builds from a shallow clone without the .git directory, so git dates
   * cannot be read at build time. When the copy on one of these pages
   * changes, update its date here in the same commit. Metadata and styling
   * changes do not count.
   */
  copyDate: string;
  changeFrequency: ChangeFrequency;
  priority: number;
};

// noindex routes (welcome, thank-you, the per-user result pages) stay out.
const STATIC_PAGES: StaticPage[] = [
  { path: '/', copyDate: '2026-12-21', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/story', copyDate: '2026-09-01', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', copyDate: '2026-08-12', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/faq', copyDate: '2026-08-12', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/assessment', copyDate: '2026-10-07', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/whats-stopping-you', copyDate: '2026-08-21', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/calculator', copyDate: '2026-10-07', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy', copyDate: '2026-10-10', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', copyDate: '2026-10-10', changeFrequency: 'yearly', priority: 0.3 },
];

// Copy date for the /videos and /creative page text. Bump with any copy change.
const VIDEO_PAGES_COPY_DATE = '2026-12-21';

function pageUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Same source as the homepage Leap Log, so the two never disagree.
  const posts = (await getLeapLogPosts()).filter((post) => post.hasContent);

  const latestPostEdit = posts.reduce((latest, post) => {
    const t = new Date(post.updatedAt).getTime();
    return t > latest ? t : latest;
  }, 0);

  const pageEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => {
    const copyTime = new Date(page.copyDate).getTime();
    // The Leap Log is part of the homepage, so a post edit changes it too.
    const lastModified =
      page.path === '/' ? new Date(Math.max(copyTime, latestPostEdit)) : new Date(copyTime);

    return {
      url: pageUrl(page.path),
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    };
  });

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/leap/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Video pages enter the sitemap only once real, published records exist.
  // getPublishedVideoLibrary never returns sample records, so samples can
  // never be listed here. /creative is listed only when it shows real work.
  const library = await getPublishedVideoLibrary();
  const videoEntries: MetadataRoute.Sitemap = [];
  if (library.videos.length > 0) {
    const latestVideoEdit = library.videos.reduce((latest, v) => {
      const t = new Date(v.updatedAt || v.publishedAt || VIDEO_PAGES_COPY_DATE).getTime();
      return t > latest ? t : latest;
    }, new Date(VIDEO_PAGES_COPY_DATE).getTime());
    videoEntries.push({
      url: pageUrl('/videos'),
      lastModified: new Date(latestVideoEdit),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
    if (library.videos.some((v) => v.showOnCreative)) {
      videoEntries.push({
        url: pageUrl('/creative'),
        lastModified: new Date(latestVideoEdit),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
    for (const v of library.videos) {
      videoEntries.push({
        url: pageUrl(`/videos/${v.slug}`),
        lastModified: new Date(v.updatedAt || v.publishedAt || VIDEO_PAGES_COPY_DATE),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return [...pageEntries, ...postEntries, ...videoEntries];
}
