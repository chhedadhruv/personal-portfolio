import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fmtDate } from '@/components/Cards';
import { Container, Eyebrow } from '@/components/ui';
import { BLOGS, blogBySlug } from '@/data/blogs';
import { JsonLd, PERSON_ID, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';
import { SITE, abs } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = blogBySlug(slug);
  if (!b) return {};
  // The full article lives on Medium, so it is the canonical version.
  return pageMeta(b.title, b.description, `/blogs/${b.slug}/`, {
    canonical: b.link,
    type: 'article',
    publishedTime: b.date,
  });
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const b = blogBySlug(slug);
  if (!b) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: 'Blog', path: '/blogs/' },
          { name: b.title, path: `/blogs/${b.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: b.title,
          description: b.description,
          datePublished: b.date,
          dateModified: b.date,
          mainEntityOfPage: b.link,
          url: b.link,
          image: abs('/og.png'),
          author: { '@id': PERSON_ID },
          publisher: { '@id': PERSON_ID },
          isPartOf: { '@type': 'Blog', name: `${SITE.name} on Medium`, url: abs('/blogs/') },
        }}
      />
      <Container className="pb-10 pt-16 sm:pt-24">
        <Link href="/blogs/" className="text-sm font-bold text-primary-text">
          &larr; All articles
        </Link>
        <div className="mt-6">
          <Eyebrow>
            <time dateTime={b.date}>{fmtDate(b.date)}</time>
          </Eyebrow>
          <h1 className="max-w-3xl text-4xl sm:text-5xl">{b.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-text-secondary">{b.description}</p>
        </div>
        <a
          href={b.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-1 rounded-full bg-primary px-6 py-3 font-bold text-on-primary hover:opacity-90"
        >
          Read the full article on Medium <ArrowUpRight size={16} aria-hidden />
        </a>
      </Container>
    </>
  );
}
