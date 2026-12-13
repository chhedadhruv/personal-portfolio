import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { Blog } from '@/data/blogs';
import type { Project } from '@/data/projects';

export const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full bg-surface-muted px-3 py-1 text-xs font-bold text-text-secondary">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-card border border-border bg-surface p-6 shadow-card">
      {(project.shot ?? project.screens?.[0]) && (
        <Link href={`/projects/${project.slug}/`} tabIndex={-1} aria-hidden className="-mx-6 -mt-6 mb-5 block overflow-hidden rounded-t-card border-b border-border">
          <Image
            src={(project.shot ?? project.screens![0]).src}
            alt=""
            width={600}
            height={375}
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </Link>
      )}
      <h3 className="text-xl">
        <Link href={`/projects/${project.slug}/`} className="hover:text-primary-text">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-text-secondary">{project.summary}</p>
      <div className="mt-4">
        <Tags items={project.technologies.slice(0, 4)} />
      </div>
      <Link
        href={`/projects/${project.slug}/`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary-text"
      >
        Read more <ArrowUpRight size={16} aria-hidden />
      </Link>
    </article>
  );
}

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article className="flex flex-col rounded-card border border-border bg-surface p-6 shadow-card">
      <time dateTime={blog.date} className="text-xs font-bold uppercase tracking-wider text-primary-text">
        {fmtDate(blog.date)}
      </time>
      <h3 className="mt-2 text-lg leading-snug">
        <Link href={`/blogs/${blog.slug}/`} className="hover:text-primary-text">
          {blog.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-text-secondary">{blog.description}</p>
    </article>
  );
}
