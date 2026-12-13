import type { Metadata } from 'next';
import { Container, PageHero } from '@/components/ui';
import { ACTIVITIES, EDUCATION } from '@/data/education';
import { JsonLd, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';

export const metadata: Metadata = pageMeta(
  'Education',
  "Dhruv Chheda completed a B.Tech in Computer Engineering at K.J. Somaiya Institute of Technology (2021 to 2025), with activities in the REDX-AI Club, GDSC and the Students' Council.",
  '/education/',
);

export default function Education() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Education', path: '/education/' }])} />
      <PageHero
        eyebrow="Education"
        title="Academic background"
        lead="I completed a B.Tech in Computer Engineering at K.J. Somaiya Institute of Technology (2021 to 2025), alongside activities in the REDX-AI Club, GDSC and the Students' Council."
      />
      <Container>
        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((e) => (
            <div key={e.id} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <h2 className="text-lg not-italic">{e.institution}</h2>
              <p className="mt-1 font-bold text-text-secondary">{e.degree}</p>
              <p className="mt-2 text-sm text-primary-text">
                {e.startYear} &ndash; {e.endYear}
              </p>
            </div>
          ))}
        </div>
        <h2 className="mb-6 mt-16 text-3xl">Co-curricular activities</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {ACTIVITIES.map((a) => (
            <div key={a.id} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <h3 className="text-lg not-italic">{a.title}</h3>
              <p className="mt-2 text-text-secondary">{a.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
