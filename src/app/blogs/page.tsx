import type { Metadata } from 'next';
import { BlogCard } from '@/components/Cards';
import { Container, PageHero } from '@/components/ui';
import { BLOGS } from '@/data/blogs';
import { JsonLd, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';
import { SOCIAL } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Blog',
  'Articles by Dhruv Chheda on building a camera simulator, self-hosting, open source and software development setups, published on Medium.',
  '/blogs/',
);

export default function Blogs() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Blog', path: '/blogs/' }])} />
      <PageHero
        eyebrow="Blog"
        title="Writing on code, servers and cameras"
        lead="Articles on building a camera simulator, self-hosting, open source and developer setups. Each one is published on Medium."
      />
      <Container className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BLOGS.map((b) => (
          <BlogCard key={b.slug} blog={b} />
        ))}
      </Container>
      <Container className="pt-10">
        <a href={SOCIAL.medium} rel="noopener noreferrer" className="font-bold text-primary-text underline">
          Follow me on Medium
        </a>
      </Container>
    </>
  );
}
