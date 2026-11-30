import type { DemoCardResponse } from '@/types/site';

/** Narrows the demo route's JSON without trusting its shape. */
export function parseDemoResponse(body: unknown): DemoCardResponse {
  if (typeof body === 'object' && body !== null && 'ok' in body) {
    if (body.ok === true && 'url' in body && typeof body.url === 'string') {
      return { ok: true, url: body.url };
    }
    if (body.ok === false && 'error' in body) {
      const { error } = body;
      if (error === 'not-configured' || error === 'rate-limited' || error === 'invalid') {
        return { ok: false, error };
      }
    }
  }
  return { ok: false, error: 'invalid' };
}

export function demoErrorMessage(error: 'not-configured' | 'rate-limited' | 'invalid'): string {
  switch (error) {
    case 'not-configured':
      return 'Live demo offline · showing a saved preview';
    case 'rate-limited':
      return 'That’s a lot of cards. Give it a minute and try again.';
    case 'invalid':
      return 'Add a title and a name to render a card.';
  }
}
