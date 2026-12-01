import 'server-only';
import type { Metadata } from 'next';
import { SITE } from '@/constants/site';
import { shareImageFor } from '@/lib/demo-card';
import type { PageMetaInput, ShareImage } from '@/types/site';

const OG_SIZE = { width: 1200, height: 630 } as const;

function shareImageUrl(image: ShareImage): string {
  return 'src' in image ? image.src : shareImageFor(image.cardTitle);
}

/**
 * Full Open Graph and Twitter metadata for one page. Next.js merges metadata shallowly, so each
 * page must set the whole `openGraph` object, or it loses the layout's fields or inherits the home page's.
 */
export function pageMetadata({ title, description, path, image, type = 'website' }: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} · ${SITE.name}` : `${SITE.name} — ${SITE.title}`;
  const ogImage = { url: shareImageUrl(image), ...OG_SIZE, alt: fullTitle };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: 'en_US',
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [ogImage] },
  };
}
