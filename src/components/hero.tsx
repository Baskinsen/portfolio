import type { ReactNode } from 'react';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { BrandIcon } from '@/components/brand-icon';
import { Container } from '@/components/container';
import { GITHUB_URL, LINKEDIN_URL, SITE } from '@/constants/site';

/** Staggered entrance: each block rises in a beat after the one before. */
const rise = (step: number) => ({ style: { animationDelay: `${60 + step * 90}ms` } });

function Pill({ href, icon, children }: { readonly href: string; readonly icon: ReactNode; readonly children: string }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted transition-[color,border-color,transform] duration-200 hover:border-line-strong hover:text-fg active:scale-[0.97]"
    >
      {icon}
      {children}
    </a>
  );
}

/** Minimal intro in the style of victor.sanusi.dev: who you are, where you work, where to find you. */
export function Hero() {
  const [first, ...rest] = SITE.name.split(' ');
  const initials = `${first?.[0] ?? ''}${rest.at(-1)?.[0] ?? ''}`;

  return (
    <Container as="section" className="pb-6 pt-14 md:pt-36">
      <div className="max-w-[680px] space-y-7">
        <div {...rise(0)} className="flex animate-rise items-center gap-3.5">
          <span className="flex size-12 items-center justify-center rounded-full border border-line bg-raised font-mono text-sm font-medium text-accent">
            {initials}
          </span>
          <div>
            <h1 className="text-[17px] font-medium text-fg">{SITE.name}</h1>
            <p className="text-[15px] text-muted">{SITE.title}</p>
          </div>
        </div>

        <p {...rise(1)} className="animate-rise text-[17px] leading-[1.75] text-muted">
          I&apos;m a {SITE.title.toLowerCase()} in Lagos. Right now I&apos;m a frontend developer at{' '}
          <span className="font-medium text-fg">Remita</span>, building the future of payments.
        </p>

        <div {...rise(2)} className="flex animate-rise flex-wrap gap-2">
          <Pill href={GITHUB_URL} icon={<BrandIcon brand="github" className="size-3.5" />}>
            GitHub
          </Pill>
          <Pill href={LINKEDIN_URL} icon={<BrandIcon brand="linkedin" className="size-3.5" />}>
            LinkedIn
          </Pill>
          <Pill href={`mailto:${SITE.email}`} icon={<Mail className="size-3.5" aria-hidden />}>
            Email
          </Pill>
          <Pill href={SITE.cvPath} icon={<FileText className="size-3.5" aria-hidden />}>
            Résumé
          </Pill>
          <a
            href={SITE.bookingUrl}
            className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-[13px] font-medium text-accent-ink transition-[opacity,transform] hover:opacity-90 active:scale-[0.97]"
          >
            Book a call
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </Container>
  );
}
