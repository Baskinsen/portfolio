'use client';

import { useEffect, useState } from 'react';
import { parseDemoResponse } from '@/lib/demo-response';
import type { DemoCardResponse } from '@/types/site';

export type DemoCardState =
  | { readonly phase: 'idle' }
  | { readonly phase: 'loading' }
  | { readonly phase: 'done'; readonly result: DemoCardResponse };

/** Asks the portfolio's route for a signed Cardboard URL whenever the fields settle. */
export function useDemoCard(title: string, author: string): DemoCardState {
  const [state, setState] = useState<DemoCardState>({ phase: 'idle' });

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ title, author });

    const load = async (): Promise<void> => {
      setState({ phase: 'loading' });
      try {
        const res = await fetch(`/api/demo-card?${params.toString()}`, { signal: controller.signal });
        const body: unknown = await res.json();
        setState({ phase: 'done', result: parseDemoResponse(body) });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ phase: 'done', result: { ok: false, error: 'not-configured' } });
      }
    };

    void load();
    return () => controller.abort();
  }, [title, author]);

  return state;
}
