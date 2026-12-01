import type { Metadata } from 'next';
import { BugBash } from '@/components/bug-bash';
import { Container } from '@/components/container';
import { Kicker, SectionTitle } from '@/components/kicker';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Bug Bash',
  description: 'A tiny arcade game: squash the bugs before they ship to production.',
  path: '/play',
  image: { cardTitle: 'Bug Bash' },
});

// Next.js requires pages to be default exports.
export default function PlayPage() {
  return (
    <Container as="section" className="pt-10 md:pt-28">
      <Kicker>./bug-bash</Kicker>
      <SectionTitle lead="Squash the bugs before they" accent="ship." />
      <p className="mt-3 max-w-[620px] text-[15px] leading-relaxed text-muted">
        A small arcade game I built for this site. The bosses are errors I&apos;ve actually met, and your ship is my
        logo. Best score stays on this device.
      </p>
      <div className="mt-8">
        <BugBash />
      </div>
    </Container>
  );
}
