import { SITE, SOCIAL, abs } from './site';

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Safe: data is static, authored in this repo. "<" is escaped so it can't close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE.name,
      url: SITE.url,
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      email: SITE.email,
      alumniOf: { '@type': 'EducationalOrganization', name: 'K.J. Somaiya Institute of Technology' },
      knowsAbout: [
        'React Native',
        'Expo',
        'TypeScript',
        'Firebase',
        'TanStack Query',
        'Mobile app development',
        'Release automation',
      ],
      sameAs: Object.values(SOCIAL),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
  ],
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
