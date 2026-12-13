import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BlogCard, ProjectCard } from '@/components/Cards';
import { Container, Eyebrow } from '@/components/ui';
import { BLOGS } from '@/data/blogs';
import { PROJECTS } from '@/data/projects';
import { SKILL_GROUPS } from '@/data/skills';
import { pageMeta } from '@/lib/metadata';
import { RESUME, SITE, SOCIAL } from '@/lib/site';

export const metadata: Metadata = {
  ...pageMeta(SITE.title, SITE.description, '/'),
  title: { absolute: SITE.title },
};

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured);
  const latest = BLOGS.slice(0, 3);

  return (
    <>
      <Container className="pb-10 pt-16 sm:pt-24">
        <div className="text-center">
          <Eyebrow>{SITE.tagline}</Eyebrow>
          <h1 className="text-4xl sm:text-6xl">Dhruv Chheda</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-text-secondary">
            I build production React Native (Expo) apps for iOS and Android, with 1+ year of shipping experience. I
            focus on performance, release automation and AI-assisted development, and I&apos;m currently learning
            agentic AI.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={RESUME}
              download
              className="rounded-full bg-primary px-6 py-3 font-bold text-on-primary hover:opacity-90"
            >
              Download resume
            </a>
            <Link
              href="/contact/"
              className="rounded-full border border-border bg-surface px-6 py-3 font-bold hover:text-primary-text"
            >
              Get in touch
            </Link>
            <div className="flex gap-2">
              {[
                { href: SOCIAL.github, label: 'GitHub', Icon: Github },
                { href: SOCIAL.linkedin, label: 'LinkedIn', Icon: Linkedin },
                { href: `mailto:${SITE.email}`, label: 'Email', Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  rel="me noopener"
                  className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-text-secondary hover:text-text"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Container className="pt-20">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="text-3xl">Featured projects</h2>
          </div>
          <Link href="/projects/" className="inline-flex items-center gap-1 text-sm font-bold text-primary-text">
            All projects <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Container>

      <Container className="pt-20">
        <div className="mb-8 text-center">
          <Eyebrow>Toolbox</Eyebrow>
          <h2 className="text-3xl">Technical skills</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g) => (
            <section key={g.title} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <h3 className="mb-3 text-lg">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s} className="rounded-full bg-surface-muted px-3 py-1 text-sm font-bold text-text-secondary">
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>

      <Container className="pt-20">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div>
            <Eyebrow>Writing</Eyebrow>
            <h2 className="text-3xl">Latest articles</h2>
          </div>
          <Link href="/blogs/" className="inline-flex items-center gap-1 text-sm font-bold text-primary-text">
            All articles <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {latest.map((b) => (
            <BlogCard key={b.slug} blog={b} />
          ))}
        </div>
      </Container>
    </>
  );
}
