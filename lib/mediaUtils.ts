/**
 * Client-safe YouTube embed URL extractor supporting watch?v=, youtu.be/, shorts/, and embed/
 */
export function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'youtu.be' || host === 'm.youtube.com') {
      let id: string | null = null;
      if (host === 'youtu.be') {
        id = u.pathname.slice(1).split('/')[0] || null;
      } else if (u.pathname.startsWith('/watch')) {
        id = u.searchParams.get('v');
      } else if (u.pathname.startsWith('/shorts/')) {
        id = u.pathname.split('/shorts/')[1]?.split('/')[0] || null;
      } else if (u.pathname.startsWith('/embed/')) {
        id = u.pathname.split('/embed/')[1]?.split('/')[0] || null;
      }
      if (id && id.length >= 6) {
        return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;
      }
    }
  } catch {
    // Invalid URL
  }
  return null;
}
