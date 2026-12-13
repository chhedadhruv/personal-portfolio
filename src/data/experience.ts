export type Role = {
  id: number;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

export const ROLES: Role[] = [
  {
    id: 1,
    title: 'Software Development Engineer I (Mobile)',
    company: 'FOXO',
    startDate: 'November 2025',
    endDate: 'December 2026',
    description:
      'Made flows config-driven through a backend table so new content ships without an app release. Migrated API calls from RTK Query to TanStack Query as the single data layer. Automated releases with EAS Build and EAS Submit to TestFlight and the Play internal track, and built background EAS Update (OTA) handling. Reworked Mixpanel events and Sentry error reporting, and added EAS Insights/Observe for launch time and time-to-interactive.',
  },
  {
    id: 2,
    title: 'React Native Developer Intern',
    company: 'Rapturous Technology Pvt. Ltd.',
    startDate: 'February 2024',
    endDate: 'May 2024',
    description:
      'Built and deployed Android and iOS apps with React Native, Redux and REST APIs, with secure authentication and unit tests.',
  },
  {
    id: 3,
    title: "Mobile App Developer Intern, Surakshak Women's Safety Platform",
    company: 'REDX-AI Club, K.J. Somaiya Institute of Technology',
    startDate: 'July 2023',
    endDate: 'August 2023',
    description:
      'Co-built a safety platform across four repositories with a team of 7+: an Expo mobile app, a Next.js admin dashboard, a Firebase Cloud Functions backend and a landing site, localized in English, Hindi and Marathi with i18next. Built the release pipeline with GitHub Actions and EAS, where each push picks an OTA update or a native build from the diff across dev, staging and prod variants. Built the Cloud Functions backend (Node 22, TypeScript): a rate-limited public live-tracking API, 1-minute lost-contact detection, daily cleanup jobs, community moderation and push notifications via OneSignal.',
  },
  {
    id: 4,
    title: 'Winter Internship Program',
    company: 'Software Development Cell & REDX-AI Club',
    startDate: 'December 2023',
    endDate: 'January 2024',
    description:
      "During the winter internship program, I led an insightful session on 'Mobile App Development with React Native.' This session provided practical insights and real-world applications, emphasizing hands-on learning and collaboration with the Computer Engineering department, Software Development Cell, and REDX-AI Club.",
  },
  {
    id: 5,
    title: 'Geofencing Internship',
    company: 'CASCADE, K.J Somaiya Institute of Technology',
    startDate: 'April 10-14, 2023',
    endDate: 'May 30 - June 3, 2023',
    description:
      'Internship at CASCADE focusing on Geofencing technology, with hands-on experience in plotting agricultural plots. Demonstrated exceptional performance and practical skills in implementation.',
  },
  {
    id: 6,
    title: 'Project Examination Management System',
    company: 'Software Development Cell, KJSIT',
    startDate: 'March 1 2022',
    endDate: 'May 31 2022',
    description:
      'Completed an internship at the Software Development Cell, KJSIT, working on the Project Examination Management System from March 1, 2022, to May 31, 2022, under the guidance of Dr. Shyamal Virnodkar, Prof. Kavita Bathe, and Prof. Mrunali Desai. Achieved Intermediate Proficiency Level in HTML, CSS, JavaScript, .NET Framework, and MS SQL Server.',
  },
];
