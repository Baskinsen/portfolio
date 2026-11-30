import 'server-only';
import { buildCardUrl } from 'cardboard-url';
import { DEMO_LIMITS } from '@/constants/demo';

export interface DemoCardFields {
  readonly title: string;
  readonly author: string;
}

interface CardboardEnv {
  readonly baseUrl: string;
  readonly templateId: string;
  readonly secret: string;
}

function readEnv(): CardboardEnv | undefined {
  const baseUrl = process.env.CARDBOARD_API_URL;
  const templateId = process.env.CARDBOARD_TEMPLATE_ID;
  const secret = process.env.CARDBOARD_SIGNING_KEY;
  if (!baseUrl || !templateId || !secret) return undefined;
  return { baseUrl, templateId, secret };
}

export function isDemoConfigured(): boolean {
  return readEnv() !== undefined;
}

/** Trims, collapses whitespace and caps a field; returns undefined when nothing is left. */
export function cleanField(raw: string | null, max: number): string | undefined {
  if (raw === null) return undefined;
  const value = raw.replace(/\s+/g, ' ').trim().slice(0, max);
  return value.length > 0 ? value : undefined;
}

export function parseDemoFields(params: URLSearchParams): DemoCardFields | undefined {
  const title = cleanField(params.get('title'), DEMO_LIMITS.titleMax);
  const author = cleanField(params.get('author'), DEMO_LIMITS.authorMax);
  if (!title || !author) return undefined;
  return { title, author };
}

/** A signed Cardboard URL for the demo card, or undefined when the env isn't set. */
export function signDemoCard(fields: DemoCardFields): string | undefined {
  const env = readEnv();
  if (!env) return undefined;
  return buildCardUrl({ ...env, fields: { title: fields.title, author: fields.author } });
}

/** A signed URL for a page's own share image, falling back to the static image. */
export function shareImageFor(title: string): string {
  return signDemoCard({ title: title.slice(0, DEMO_LIMITS.titleMax), author: DEMO_LIMITS.siteAuthor }) ?? '/og-fallback.png';
}
