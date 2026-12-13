export type Project = {
  slug: string;
  title: string;
  /** One line used for cards and meta descriptions. */
  summary: string;
  description: string;
  technologies: string[];
  link: string;
  linkLabel: string;
  extraLinks?: { label: string; href: string }[];
  kind: 'MobileApplication' | 'WebApplication' | 'Code';
  /** Phone screenshots (9:16). */
  screens?: { src: string; alt: string }[];
  /** Desktop website screenshot (16:10-ish). */
  shot?: { src: string; alt: string };
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: 'trackaexpense',
    title: 'TrackaExpense',
    summary: 'Ad-free personal finance app on Google Play with group splits, budgets and receipt OCR.',
    description:
      'A solo-built, ad-free personal finance app with 126 registered users, published on Google Play. Group splits and settle-up, budgets, recurring transactions, credit-card tracking, receipt OCR with Google Cloud Vision and bank-SMS import, on an offline-first data layer (TanStack Query, MMKV, live Firestore listeners). Backed by 20 Cloud Functions and quality gates with Jest, Firestore rules tests and Maestro end-to-end flows.',
    technologies: ['Expo SDK 58', 'React Native', 'TypeScript', 'Firebase', 'TanStack Query', 'NativeWind'],
    link: 'https://github.com/chhedadhruv/TrackaExpense',
    linkLabel: 'View on GitHub',
    extraLinks: [
      { label: 'Product site', href: 'https://trackaexpense.dhruvchheda.com' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.trackaexpense' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/trackaexpense-expense-tracker/id6752925670' },
    ],
    kind: 'MobileApplication',
    featured: true,
    shot: { src: '/screens/web/tracka.webp', alt: 'The TrackaExpense website home page' },
    screens: [
      { src: '/screens/phone-1.jpg', alt: 'TrackaExpense home screen with balance and recent transactions' },
      { src: '/screens/phone-2.jpg', alt: 'TrackaExpense group bill splitting screen' },
      { src: '/screens/phone-3.jpg', alt: 'TrackaExpense statistics screen' },
    ],
  },
  {
    slug: 'learn-photography',
    title: 'Learn Photography',
    summary: 'Static Next.js site with 93 MDX lessons and an interactive camera simulator.',
    description:
      'A static, SEO-friendly site for beginner photographers with 93 Zod-validated MDX lessons, client-side search, JSON-LD and dynamic Open Graph images. Includes an interactive camera simulator built with React Three Fiber on a pure-TypeScript exposure and scoring engine, covered by about 277 Vitest tests.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'MDX', 'React Three Fiber'],
    link: 'https://learn.dhruvchheda.com',
    linkLabel: 'Visit the site',
    kind: 'WebApplication',
    featured: true,
    shot: { src: '/screens/web/learn-photography.webp', alt: 'The Learn Photography website home page' },
  },
  {
    slug: 'create-projex',
    title: 'create-projex',
    summary: 'Project scaffolding CLI with 7 templates, dry-run mode and deploy presets.',
    description:
      'A CLI that scaffolds web projects from 7 templates with guided prompts, dry-run mode and deploy presets (Vercel, Netlify, Cloudflare Pages). Every template is build-checked in CI, and post-create hooks run as argv subprocesses rather than through a shell.',
    technologies: ['Node.js', 'TypeScript', 'Vite', 'Astro', 'Next.js'],
    link: 'https://github.com/chhedadhruv/create-projex',
    linkLabel: 'View on GitHub',
    extraLinks: [{ label: 'Website', href: 'https://www.create-projex.com' }],
    kind: 'Code',
    featured: true,
    shot: { src: '/screens/web/create-projex.webp', alt: 'The create-projex website home page with a terminal demo' },
  },
  {
    slug: 'quotify',
    title: 'Quotify',
    summary: 'Offline-first React Native quotes app with 2,127+ quotes and home screen widgets.',
    description:
      'A React Native app with 2,127+ quotes, category filtering, home screen widgets and offline support. Works completely offline with instant quote loading on iOS and Android.',
    technologies: ['React Native', 'TypeScript', 'WidgetKit', 'AsyncStorage'],
    link: 'https://github.com/chhedadhruv/quotify',
    linkLabel: 'View on GitHub',
    extraLinks: [
      { label: 'Website', href: 'https://quotify.dhruvchheda.com' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.dhruvchheda.quotify' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/quotify-daily-inspiration/id6752856211' },
    ],
    kind: 'MobileApplication',
    screens: [
      { src: '/screens/quotify/phone-1.webp', alt: 'Quotify home screen showing the quote of the day' },
      { src: '/screens/quotify/phone-2.webp', alt: 'Quotify quote browsing screen' },
      { src: '/screens/quotify/phone-3.webp', alt: 'Quotify screen for saving and sharing quotes' },
    ],
  },
  {
    slug: 'trueyouteller',
    title: 'TrueYouTeller',
    summary: 'Personality test site with 16 types, spirit animals and themed quizzes.',
    description:
      'A personality test website that reveals 16 distinct personality types with spirit animals, career insights, and relationship guidance, plus themed mini quizzes.',
    technologies: ['React', 'React Router', 'Vite', 'Firebase'],
    link: 'https://trueyouteller.com',
    linkLabel: 'Visit the site',
    extraLinks: [{ label: 'GitHub', href: 'https://github.com/chhedadhruv/trueyouteller' }],
    kind: 'WebApplication',
    shot: { src: '/screens/web/trueyouteller.webp', alt: 'The TrueYouTeller page listing the 16 personality types' },
  },
  {
    slug: 'robofriends',
    title: 'RoboFriends',
    summary: 'React gallery of robot friends with live search, backed by Google Sheets.',
    description:
      'A React web app showcasing robot friends with smart search, real-time suggestions, and animated UI. Uses Google Sheets as a data source and Robohash avatars.',
    technologies: ['React', 'React Bootstrap', 'Google Sheets API', 'Robohash'],
    link: 'https://robofriends.dhruvchheda.com',
    linkLabel: 'Visit the site',
    extraLinks: [{ label: 'GitHub', href: 'https://github.com/chhedadhruv/Robofriends' }],
    kind: 'WebApplication',
    shot: { src: '/screens/web/robofriends.webp', alt: 'The RoboFriends gallery of robot cards with a search box' },
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
