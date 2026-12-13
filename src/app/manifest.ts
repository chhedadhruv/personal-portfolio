import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.title,
    short_name: SITE.name,
    description: SITE.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#F4F6FA',
    theme_color: '#677CD2',
    icons: [{ src: '/logo512.png', sizes: '512x512', type: 'image/png' }],
  };
}
