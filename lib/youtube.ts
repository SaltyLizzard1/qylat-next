/** YouTube's own 480x360 thumbnail. Safe to import from client components. */
export function youtubeThumbnail(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}
