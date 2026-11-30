import { SITE } from '@/constants/site';

/**
 * The public origin of this deployment, used for absolute share-image URLs.
 * NEXT_PUBLIC_SITE_URL wins (set it once a custom domain is live); on Vercel the project's
 * production domain is used; locally it falls back to the planned domain.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL(SITE.url);
}
