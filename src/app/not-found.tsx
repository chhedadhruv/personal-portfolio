import Link from 'next/link';
import { Container, Eyebrow } from '@/components/ui';

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <Eyebrow>404</Eyebrow>
      <h1 className="text-4xl sm:text-5xl">Page not found</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-text-secondary">
        That page doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-primary px-7 py-3 font-bold text-on-primary hover:opacity-90"
      >
        Back home
      </Link>
    </Container>
  );
}
