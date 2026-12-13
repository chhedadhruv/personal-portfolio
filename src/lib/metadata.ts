import type { Metadata } from 'next';
import { SITE, abs } from './site';

type Options = {
  /** Override the canonical URL (e.g. a Medium post). Defaults to the page URL. */
  canonical?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
};

export function pageMeta(title: string, description: string, path: string, opts: Options = {}): Metadata {
  const url = abs(path);
  const canonical = opts.canonical ?? url;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: opts.type ?? 'website',
      images: ['/og.png'],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  };
}
