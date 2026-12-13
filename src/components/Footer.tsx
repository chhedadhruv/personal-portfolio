import Link from 'next/link';
import { NAV_LINKS, SITE, SOCIAL } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-heading text-lg font-semibold italic">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm text-text-secondary">{SITE.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { href: `mailto:${SITE.email}`, label: 'Email' },
              { href: SOCIAL.github, label: 'GitHub' },
              { href: SOCIAL.linkedin, label: 'LinkedIn' },
              { href: SOCIAL.medium, label: 'Medium' },
            ].map(({ href, label }) => (
              <a
                key={label}
                href={href}
                rel="me noopener"
                className="rounded-full border border-border px-3.5 py-1.5 text-sm font-bold text-text-secondary hover:text-text"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 font-sans text-sm font-bold not-italic tracking-normal text-text">Pages</h2>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-text-secondary hover:text-text">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-text-secondary">
        &copy; {new Date().getFullYear()} {SITE.name}
      </div>
    </footer>
  );
}
