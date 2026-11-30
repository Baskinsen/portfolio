import Link from 'next/link';
import { FloatingHeader } from '@/components/floating-header';
import { Mark } from '@/components/mark';
import { ThemeControls } from '@/components/theme-controls';
import { SITE } from '@/constants/site';

const NAV_LINK = 'link-draw hidden py-0.5 text-muted hover:text-fg md:inline';

export function SiteNav() {
  return (
    <FloatingHeader>
      <Link href="/" className="group flex items-center gap-2 font-mono text-sm text-fg">
        <Mark className="size-4 text-accent transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
        <span>
          <span className="text-faint">~/</span>
          {SITE.handle}
        </span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-3 font-mono text-[13px] md:gap-6">
        <Link href="/#work" className={NAV_LINK}>
          Work
        </Link>
        <Link href="/#experience" className={NAV_LINK}>
          Experience
        </Link>
        <Link href="/#about" className={NAV_LINK}>
          About
        </Link>
        <a href={SITE.cvPath} className={NAV_LINK}>
          CV
        </a>
        <ThemeControls />
        <a
          href={SITE.bookingUrl}
          className="hidden rounded-lg bg-accent px-3.5 py-2 font-medium text-accent-ink transition-[opacity,transform] hover:opacity-90 active:scale-[0.97] sm:inline-block"
        >
          Book a call
        </a>
      </nav>
    </FloatingHeader>
  );
}
