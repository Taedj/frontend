import fs from 'fs';
import path from 'path';
import type { EcosystemCardSummary, ProjectManifest } from '@/types/ecosystem';

const ECOSYSTEM_DATA_DIR = path.join(process.cwd(), 'data', 'ecosystem');

const LOCAL_PROJECT_ROOTS: Record<string, string[]> = {
  dentaltid: [path.join('D:\\work\\Dev', 'dentaltid')],
  maydi3ch: [path.join('D:\\work\\Dev', 'MaYdi3ch')],
  smartrad: [path.join('D:\\work\\Dev', 'SMARTRAD')],
  zta_mechanical: [path.join('D:\\work\\Dev', 'ZTA_Mechanical')],
  ztap: [path.join('D:\\work\\Dev', 'ZTAP')],
  stepcrolio: [path.join('D:\\work\\Dev', 'Stepcrolio')],
  dzcahiera: [path.join('D:\\work\\Dev', 'DZCAHIERA')],
  zitora_ai: [path.join('D:\\work\\Dev', 'Zitora AI')],
};

export function getManifestBySlug(slug: string): ProjectManifest | null {
  const normalized = slug.toLowerCase();

  // 1. Check synced Frontend/data/ecosystem/<slug>.json
  if (fs.existsSync(ECOSYSTEM_DATA_DIR)) {
    const files = fs.readdirSync(ECOSYSTEM_DATA_DIR).filter((f) => f.endsWith('.json'));
    for (const file of files) {
      const fullPath = path.join(ECOSYSTEM_DATA_DIR, file);
      try {
        const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as ProjectManifest;
        if (parsed.slug.toLowerCase() === normalized) {
          return parsed;
        }
      } catch {
        // Ignore malformed file
      }
    }
  }

  // 2. Check local CONTROL_WEBSITE/product.manifest.json in Dev workspace
  const candidates = [
    ...(LOCAL_PROJECT_ROOTS[normalized] || []),
    path.join('D:\\work\\Dev', slug),
  ];
  for (const root of candidates) {
    const manifestPath = path.join(root, 'CONTROL_WEBSITE', 'product.manifest.json');
    if (fs.existsSync(manifestPath)) {
      try {
        return JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as ProjectManifest;
      } catch {
        // Ignore
      }
    }
  }

  return null;
}

export function getAllManifests(): ProjectManifest[] {
  const results: ProjectManifest[] = [];
  const seen = new Set<string>();

  if (fs.existsSync(ECOSYSTEM_DATA_DIR)) {
    const files = fs.readdirSync(ECOSYSTEM_DATA_DIR).filter((f) => f.endsWith('.json')).sort();
    for (const file of files) {
      try {
        const parsed = JSON.parse(
          fs.readFileSync(path.join(ECOSYSTEM_DATA_DIR, file), 'utf8')
        ) as ProjectManifest;
        const key = parsed.slug.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          results.push(parsed);
        }
      } catch {
        // Ignore malformed
      }
    }
  }

  return results;
}

export function toCardSummary(m: ProjectManifest): EcosystemCardSummary {
  return {
    name: m.name,
    slug: m.slug,
    category: m.category.en,
    categoryLocalized: m.category,
    brand: m.brand,
    status: m.status,
    badge: m.badge,
    archetype: m.archetype,
    platforms: m.platforms,
    techStack: m.techStack,
    description: m.card.description.en,
    descriptionLocalized: m.card.description,
    image: m.card.image,
    videoPreview: m.card.videoPreview,
    thumbnail: m.card.image,
    imageUrl: m.card.image,
    logo: m.card.logo,
    demoUrl: m.capabilities.demoUrl,
  };
}

export function getAllManifestCards(): EcosystemCardSummary[] {
  return getAllManifests().map(toCardSummary);
}

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://sticky-grata-tidjanizitouni-028d59c3.koyeb.app';

function isCustomBackendMedia(url: string | undefined, slug: string): boolean {
  if (!url) return false;
  if (url.startsWith('http://') || url.startsWith('https://')) return true;
  // Local override is only treated as custom if it isn't the legacy 0033 PNG default
  const s = slug.toLowerCase();
  const legacyDefaults = new Set([
    `/assets/projects/${s}/card.png`,
    `/assets/projects/${s}/cover.png`,
    `/assets/projects/${s}/cover.webm`,
    `/assets/projects/${s}/logo.png`,
    `/assets/projects/${s}/feature1.png`,
    `/assets/projects/${s}/feature2.png`,
    `/assets/projects/${s}/feature3.png`,
    `/assets/projects/${s}/feature4.png`,
  ]);
  return !legacyDefaults.has(url);
}

export async function getMergedManifestCards(): Promise<EcosystemCardSummary[]> {
  const cards = getAllManifestCards();
  try {
    const res = await fetch(`${BACKEND_URL.replace(/\/$/, '')}/home/ecosystem-projects/`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return cards;
    const raw = await res.json();
    const list = (Array.isArray(raw) ? raw : raw?.results) as Array<Record<string, unknown>> | undefined;
    if (!Array.isArray(list)) return cards;

    const bySlug = new Map(list.map((item) => [String(item.slug || '').toLowerCase(), item]));
    return cards.map((card) => {
      const remote = bySlug.get(card.slug.toLowerCase());
      if (!remote) return card;
      const remoteImg = typeof remote.image === 'string' ? remote.image : '';
      const remoteVid = typeof remote.videoPreview === 'string' ? remote.videoPreview : '';
      return {
        ...card,
        image: isCustomBackendMedia(remoteImg, card.slug) ? remoteImg : card.image,
        thumbnail: isCustomBackendMedia(remoteImg, card.slug) ? remoteImg : card.thumbnail,
        imageUrl: isCustomBackendMedia(remoteImg, card.slug) ? remoteImg : card.imageUrl,
        videoPreview: remoteVid || card.videoPreview,
      };
    });
  } catch {
    return cards;
  }
}

export async function getMergedManifestBySlug(slug: string): Promise<ProjectManifest | null> {
  const manifest = getManifestBySlug(slug);
  if (!manifest) return null;

  try {
    const res = await fetch(
      `${BACKEND_URL.replace(/\/$/, '')}/home/ecosystem-projects/${slug}/`,
      {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(2500),
      }
    );
    if (!res.ok) return manifest;
    const remote = (await res.json()) as {
      image?: string;
      hero?: { image?: string; videoUrl?: string };
      chapters?: Array<{ image?: string; video_url?: string }>;
    };

    const nextHero = { ...manifest.hero };
    if (remote.hero?.image && isCustomBackendMedia(remote.hero.image, slug)) {
      nextHero.media = remote.hero.image;
    }
    if (remote.hero?.videoUrl !== undefined && remote.hero.videoUrl !== '') {
      nextHero.videoLink = remote.hero.videoUrl;
    }

    const nextChapters = manifest.chapters.map((ch, idx) => {
      const rc = remote.chapters?.[idx];
      if (!rc) return ch;
      return {
        ...ch,
        media: rc.image && isCustomBackendMedia(rc.image, slug) ? rc.image : ch.media,
        videoLink: rc.video_url ? rc.video_url : ch.videoLink,
      };
    });

    return {
      ...manifest,
      card: {
        ...manifest.card,
        image:
          remote.image && isCustomBackendMedia(remote.image, slug)
            ? remote.image
            : manifest.card.image,
      },
      hero: nextHero,
      chapters: nextChapters,
    };
  } catch {
    return manifest;
  }
}

/**
 * Robust YouTube embed URL extractor supporting watch?v=, youtu.be/, shorts/, and embed/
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
