import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Container, PageHero } from '@/components/ui';
import { JsonLd, breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  'Contact',
  'Contact Dhruv Chheda about mobile engineering work, React Native and Expo projects or collaboration by email, LinkedIn or GitHub.',
  '/contact/',
);

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Contact', path: '/contact/' }])} />
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        lead="Send me a message about mobile engineering work, React Native and Expo projects, or collaboration."
      />
      <Container className="max-w-2xl">
        <ContactForm />
        <p className="mt-8 text-sm text-text-secondary">
          Prefer email? Write to{' '}
          <a href={`mailto:${SITE.email}`} className="font-bold text-primary-text underline">
            {SITE.email}
          </a>
          .
        </p>
      </Container>
    </>
  );
}
