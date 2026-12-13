import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';
import { abs } from '@/lib/site';

export const dynamic = 'force-static';

const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/experience/', priority: 0.9 },
  { path: '/projects/', priority: 0.9 },
  { path: '/blogs/', priority: 0.8 },
  { path: '/education/', priority: 0.7 },
  { path: '/contact/', priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...PAGES.map((p) => ({ url: abs(p.path), lastModified: now, priority: p.priority })),
    ...PROJECTS.map((p) => ({ url: abs(`/projects/${p.slug}/`), lastModified: now, priority: 0.7 })),
    // Blog pages are intentionally left out: they canonicalise to the Medium original.
  ];
}
