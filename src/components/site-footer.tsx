import { Container } from '@/components/container';
import { FooterPrompt } from '@/components/footer-prompt';
import { LocalTime } from '@/components/local-time';
import { SITE, SOCIALS } from '@/constants/site';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <Container className="flex flex-col gap-6 pb-32 pt-10 sm:flex-row sm:items-end sm:justify-between md:pb-10">
        <div className="space-y-3">
          <FooterPrompt handle={SITE.handle} />
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px]">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <LocalTime timeZone={SITE.timeZone} label="Lagos" />
          <span className="font-mono text-xs text-faint">© {SITE.copyrightYear} {SITE.name}</span>
        </div>
      </Container>
    </footer>
  );
}
