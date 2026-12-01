import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/container';
import { Kicker } from '@/components/kicker';

// Next.js requires not-found to be a default export.
export default function NotFound() {
  return (
    <Container as="section" className="pt-16 md:pt-36">
      <div className="max-w-[560px] space-y-6">
        <Kicker>404</Kicker>
        <h1 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          This page doesn&apos;t exist.
          <span className="block font-serif text-[1.15em] font-normal italic text-muted">The bugs do, though.</span>
        </h1>
        <p className="text-[15px] leading-relaxed text-muted">
          Whatever you were looking for has moved or never shipped. While you&apos;re here, there&apos;s a game.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/play"
            className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-[13px] font-medium text-accent-ink transition-[opacity,transform] hover:opacity-90 active:scale-[0.97]"
          >
            Play Bug Bash
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-line px-4 py-2 font-mono text-[13px] text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            Back home
          </Link>
        </div>
      </div>
    </Container>
  );
}
