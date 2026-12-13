export type Blog = {
  slug: string;
  title: string;
  description: string;
  link: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
};

export const BLOGS: Blog[] = [
  {
    slug: "you-can-read-about-shutter-speed-all-day",
    title: "You can read about shutter speed all day",
    description: "Building a camera simulator that renders your photograph, then tells you what you got wrong.",
    link: "https://javascript.plainenglish.io/you-can-read-about-shutter-speed-all-day-656d1a4231d3",
    date: "2026-10-17",
  },
  {
    slug: "the-day-my-server-died-of-dust",
    title: "The Day My Server Died of Dust",
    description: "My server stopped starting, and I wasn’t home. For days it just sat there, dead, while I was away from my hometown. That’s the worst kind…",
    link: "https://javascript.plainenglish.io/the-day-my-server-died-of-dust-170dfbcca33a",
    date: "2026-10-15",
  },
  {
    slug: "your-photographs-dont-belong-in-your-repo",
    title: "Your photographs don’t belong in your repo",
    description: "Building a photography portfolio where the build has no credentials, no image service, and no way to ship a photo without alt text",
    link: "https://javascript.plainenglish.io/your-photographs-dont-belong-in-your-repo-ccf72fdaf689",
    date: "2026-08-09",
  },
  {
    slug: "from-zero-to-deployed-build-your-next-web-project-in-5",
    title: "From Zero to Deployed: Build Your Next Web Project in 5 Minutes with create-projex",
    description: "What if you could scaffold a modern, feature-rich portfolio, a sleek landing page, or a performance-optimized blog in the time it takes to…",
    link: "https://javascript.plainenglish.io/from-zero-to-deployed-build-your-next-web-project-in-5-minutes-with-create-projex-85b04ad04810",
    date: "2025-09-04",
  },
  {
    slug: "contribute-without-fear-a-beginners-guide-to-your-first-open-source-pr",
    title: "Contribute Without Fear: A Beginner’s Guide to Your First Open Source PR",
    description: "“It felt impossible… until I submitted my first pull request.”",
    link: "https://javascript.plainenglish.io/contribute-without-fear-a-beginners-guide-to-your-first-open-source-pr-2545a85c9791",
    date: "2025-07-27",
  },
  {
    slug: "stop-paying-for-dev-tools-the-ultimate-guide-to-student-freebies",
    title: "Stop Paying for Dev Tools: The Ultimate Guide to Student Freebies",
    description: "Your student ID is the key to unlocking a treasure trove of professional software, cloud credits, and AI tools. Here’s how to claim them…",
    link: "https://javascript.plainenglish.io/stop-paying-for-dev-tools-the-ultimate-guide-to-student-freebies-9e28685a8d4a",
    date: "2025-07-24",
  },
  {
    slug: "from-simple-todo-to-full-stack-devops-masterclass-my-journey",
    title: "From Simple Todo to Full-Stack DevOps Masterclass: My Journey with myTodo",
    description: "The beginning: why another todo app?",
    link: "https://javascript.plainenglish.io/from-simple-todo-to-full-stack-devops-masterclass-my-journey-with-mytodo-24594dcd7c6c",
    date: "2025-07-16",
  },
  {
    slug: "from-old-pc-to-public-api-deploying-a-secure-quote-api-from",
    title: "From Old PC to Public API: Deploying a Secure Quote API from My Home Server",
    description: "Have you ever looked at an old, dusty PC and wondered if it could still serve a purpose beyond collecting dust? As developers, we’re always…",
    link: "https://javascript.plainenglish.io/from-old-pc-to-public-api-deploying-a-secure-quote-api-from-my-home-server-9a39b8871efd",
    date: "2025-07-05",
  },
  {
    slug: "revive-your-old-pc-transform-it-into-a-powerful-home-server",
    title: "Revive Your Old PC: Transform It into a Powerful Home Server for Storage and Apps",
    description: "We all have that dusty old PC or laptop tucked away, seemingly past its prime with outdated specs. I certainly did — an i3 processor, a…",
    link: "https://dhruvchheda.medium.com/revive-your-old-pc-transform-it-into-a-powerful-home-server-for-storage-and-apps-ec1f2b9e51c4",
    date: "2025-06-27",
  },
  {
    slug: "revive-your-old-laptop-5-lean-operating-systems-that-bring",
    title: "Revive Your Old Laptop: 5 Lean Operating Systems That Bring New Life to Your Machine",
    description: "Breathe new life into aging hardware with efficient, fast, and user-friendly OS choices.",
    link: "https://medium.com/@dhruvchheda/revive-your-old-laptop-5-lean-operating-systems-that-bring-new-life-to-your-machine-4b8a1a03b184",
    date: "2025-02-22",
  },
  {
    slug: "create-react-app-is-dead-what-this-means-for-developers-and",
    title: "Create React App Is Dead: What This Means for Developers and What to Use Instead",
    description: "Create React App (CRA) has been officially deprecated, urging developers to transition to more advanced frameworks like Next.js, Vite, and…",
    link: "https://medium.com/@dhruvchheda/create-react-app-is-dead-what-this-means-for-developers-and-what-to-use-instead-6b7fa163a9e6",
    date: "2025-02-15",
  },
  {
    slug: "getting-started-with-firebase-the-ultimate-beginners-guide",
    title: "Getting Started with Firebase: The Ultimate Beginner’s Guide",
    description: "Firebase simplifies backend development, allowing developers to focus on building great applications. With just a few lines of code, you…",
    link: "https://medium.com/@dhruvchheda/getting-started-with-firebase-the-ultimate-beginners-guide-121421081558",
    date: "2025-02-14",
  },
  {
    slug: "building-cross-platform-apps-with-react-native-the-ultimate-guide",
    title: "Building Cross-Platform Apps with React Native: The Ultimate Guide",
    description: "Learn how to build fast, efficient, and beautiful cross-platform mobile apps with React Native. This guide covers everything from…",
    link: "https://medium.com/@dhruvchheda/building-cross-platform-apps-with-react-native-the-ultimate-guide-8aaac6f12c58",
    date: "2025-02-10",
  },
  {
    slug: "ultimate-guide-to-setting-up-your-ubuntu-system-for-software",
    title: "Ultimate Guide to Setting Up Your Ubuntu System for Software Development",
    description: "Are you ready to turn your Ubuntu system into a developer’s powerhouse? This guide will walk you through all the essential tools…",
    link: "https://medium.com/@dhruvchheda/ultimate-guide-to-setting-up-your-ubuntu-system-for-software-development-4eada57117dc",
    date: "2025-02-08",
  },
  {
    slug: "ultimate-guide-to-setting-up-your-macbook-for-software-development",
    title: "Ultimate Guide to Setting Up Your MacBook for Software Development",
    description: "Are you ready to transform your MacBook into a developer’s paradise? This guide will walk you through all the essential tools, tips, and…",
    link: "https://medium.com/@dhruvchheda/ultimate-guide-to-setting-up-your-macbook-for-software-development-4afcec1ac521",
    date: "2025-01-18",
  },
  {
    slug: "ultimate-guide-to-setting-up-your-windows-machine-for",
    title: "Ultimate Guide to Setting Up Your Windows Machine for Software Development",
    description: "Are you ready to transform your Windows machine into a powerful development workstation? This comprehensive guide will walk you through…",
    link: "https://medium.com/@dhruvchheda/ultimate-guide-to-setting-up-your-windows-machine-for-software-development-4036f4fc17c3",
    date: "2025-01-16",
  },
  {
    slug: "kickstart-your-developer-journey-a-beginners-guide-to",
    title: "Kickstart Your Developer Journey: A Beginner’s Guide to Software Development Success",
    description: "Are you studying computer engineering or aspiring to make a career in software development? It’s natural to feel overwhelmed by the…",
    link: "https://medium.com/@dhruvchheda/kickstart-your-developer-journey-a-beginners-guide-to-software-development-success-1d45882d58dd",
    date: "2025-01-14",
  },
  {
    slug: "from-open-source-to-building-apps-my-journey-as-a-developer",
    title: "From Open Source to Building Apps: My Journey as a Developer",
    description: "Hello, and welcome to my corner of the internet!",
    link: "https://medium.com/@dhruvchheda/from-open-source-to-building-apps-my-journey-as-a-developer-4e3b93a1a7bf",
    date: "2024-12-20",
  },
];

export const blogBySlug = (slug: string) => BLOGS.find((b) => b.slug === slug);
