import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Tags } from '@/components/Cards';
import { PhoneFrame } from '@/components/PhoneFrame';
import { Container, Eyebrow } from '@/components/ui';
import { PROJECTS, projectBySlug } from '@/data/projects';
import { JsonLd, PERSON_ID, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';
import { abs } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return pageMeta(`${p.title}: ${p.summary.replace(/\.$/, '')}`, p.description.slice(0, 200), `/projects/${p.slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const schemaType = p.kind === 'Code' ? 'SoftwareSourceCode' : 'SoftwareApplication';
  const links = [{ label: p.linkLabel, href: p.link }, ...(p.extraLinks ?? [])];

  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: 'Projects', path: '/projects/' },
          { name: p.title, path: `/projects/${p.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': schemaType,
          name: p.title,
          description: p.description,
          url: abs(`/projects/${p.slug}/`),
          author: { '@id': PERSON_ID },
          keywords: p.technologies.join(', '),
          ...(schemaType === 'SoftwareApplication'
            ? {
                applicationCategory: p.kind === 'MobileApplication' ? 'MobileApplication' : 'WebApplication',
                operatingSystem: p.kind === 'MobileApplication' ? 'Android, iOS' : 'Any',
              }
            : { codeRepositoryType: 'git', codeRepository: p.link }),
        }}
      />
      <Container className="pb-10 pt-16 sm:pt-24">
        <Link href="/projects/" className="text-sm font-bold text-primary-text">
          &larr; All projects
        </Link>
        <div className="mt-6">
          <Eyebrow>Project</Eyebrow>
          <h1 className="max-w-3xl text-4xl sm:text-5xl">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-text-secondary">{p.description}</p>
        </div>
        <div className="mt-6">
          <Tags items={p.technologies} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                i === 0
                  ? 'inline-flex items-center gap-1 rounded-full bg-primary px-6 py-3 font-bold text-on-primary hover:opacity-90'
                  : 'inline-flex items-center gap-1 rounded-full border border-border bg-surface px-6 py-3 font-bold hover:text-primary-text'
              }
            >
              {l.label} <ArrowUpRight size={16} aria-hidden />
            </a>
          ))}
        </div>
      </Container>
      {p.shot && (
        <Container className="pt-6">
          <div className="overflow-hidden rounded-card border border-border bg-surface shadow-phone">
            <div className="flex items-center gap-1.5 border-b border-border bg-surface-muted px-4 py-3" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
            </div>
            <Image
              src={p.shot.src}
              alt={p.shot.alt}
              width={1200}
              height={750}
              priority={!p.screens}
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </Container>
      )}
      {p.screens && (
        <Container className="grid gap-6 pt-10 sm:grid-cols-3">
          {p.screens.map((s, i) => (
            <PhoneFrame key={s.src} src={s.src} alt={s.alt} priority={i === 0 && !p.shot} />
          ))}
        </Container>
      )}
    </>
  );
}
