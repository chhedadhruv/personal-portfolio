export const SITE = {
  name: 'Dhruv Chheda',
  title: 'Dhruv Chheda: Mobile Engineer',
  url: 'https://www.dhruvchheda.com',
  email: 'me@dhruvchheda.com',
  jobTitle: 'Mobile Engineer',
  tagline: 'Mobile engineer | React Native and Expo',
  description:
    'Dhruv Chheda is a mobile engineer with 1+ year shipping production React Native (Expo) apps on iOS and Android, focused on performance, release automation and AI-assisted development.',
} as const;

export const SOCIAL = {
  github: 'https://github.com/chhedadhruv',
  linkedin: 'https://www.linkedin.com/in/dhruv-chheda/',
  medium: 'https://medium.com/@dhruvchheda',
  x: 'https://x.com/dhruvchheda_me',
  instagram: 'https://www.instagram.com/chheda.dhruv3/',
} as const;

export const NAV_LINKS = [
  { href: '/experience/', label: 'Experience' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blogs/', label: 'Blog' },
  { href: '/education/', label: 'Education' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const RESUME = '/Dhruv_Chheda_Resume.pdf';

/** Absolute URL for a site path such as "/projects/". */
export const abs = (path: string) => `${SITE.url}${path}`;
