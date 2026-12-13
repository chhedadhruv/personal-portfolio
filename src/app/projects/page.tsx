import type { Metadata } from 'next';
import { ProjectCard } from '@/components/Cards';
import { Container, PageHero } from '@/components/ui';
import { PROJECTS } from '@/data/projects';
import { JsonLd, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';
import { abs } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Projects',
  'Projects by Dhruv Chheda: TrackaExpense (Expo and Firebase finance app on Google Play), Learn Photography (Next.js site with a camera simulator) and create-projex (project scaffolding CLI).',
  '/projects/',
);

export default function Projects() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Projects', path: '/projects/' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: PROJECTS.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: abs(`/projects/${p.slug}/`),
            name: p.title,
          })),
        }}
      />
      <PageHero
        eyebrow="Projects"
        title="Apps, sites and developer tools"
        lead="Production mobile apps, a photography learning site with an interactive camera simulator, and developer tools. The first three are my current featured work; the older projects show my earlier full-stack range."
      />
      <Container className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </Container>
    </>
  );
}
