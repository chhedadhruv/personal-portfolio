import type { Metadata } from 'next';
import { Container, PageHero } from '@/components/ui';
import { ROLES } from '@/data/experience';
import { JsonLd, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';

export const metadata: Metadata = pageMeta(
  'Experience',
  "Dhruv Chheda's experience: Software Development Engineer I (Mobile) at FOXO, plus React Native internships at Rapturous Technology and REDX-AI Club (Surakshak women's safety platform).",
  '/experience/',
);

export default function Experience() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Experience', path: '/experience/' }])} />
      <PageHero
        eyebrow="Experience"
        title="Work and internships"
        lead="I worked as a mobile engineer on a production React Native (Expo) app, focused on data-layer migrations, release automation and observability. Before that I interned on React Native apps and a women's safety platform, and ran a React Native session for the Software Development Cell and REDX-AI Club."
      />
      <Container>
        <ol className="space-y-5">
          {ROLES.map((r) => (
            <li key={r.id} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <p className="text-xs font-bold uppercase tracking-wider text-primary-text">
                {r.startDate} &ndash; {r.endDate}
              </p>
              <h2 className="mt-2 text-xl not-italic">{r.title}</h2>
              <p className="font-bold text-text-secondary">{r.company}</p>
              <p className="mt-3 text-text-secondary">{r.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
