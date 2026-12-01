import type { Metadata } from 'next';
import { Caveat, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { MobileTabBar } from '@/components/mobile-tab-bar';
import { SecretShortcut } from '@/components/secret-shortcut';
import { SiteFooter } from '@/components/site-footer';
import { SiteNav } from '@/components/site-nav';
import { HEADLINE, SITE } from '@/constants/site';
import { DEFAULT_THEME, THEME_INIT_SCRIPT } from '@/constants/theme';
import { pageMetadata } from '@/lib/metadata';
import { siteUrl } from '@/lib/site-url';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});
const caveat = Caveat({ variable: '--font-caveat', subsets: ['latin'], weight: ['500'] });

export function generateMetadata(): Metadata {
  return {
    metadataBase: siteUrl(),
    title: { default: `${SITE.name} · ${SITE.title}`, template: `%s · ${SITE.name}` },
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    ...pageMetadata({ description: HEADLINE, path: '/', image: { src: '/og.png' } }),
  };
}

// Next.js requires the root layout to be a default export.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${caveat.variable} antialiased`}
    >
      <head>
        {/* Sets the saved or system theme before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-raised focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileTabBar />
        <SecretShortcut />
      </body>
    </html>
  );
}
