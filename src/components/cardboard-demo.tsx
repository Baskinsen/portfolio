'use client';

import { useState } from 'react';
import { DEMO_DEFAULTS, DEMO_LIMITS } from '@/constants/demo';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useDemoCard } from '@/hooks/use-demo-card';
import { demoErrorMessage } from '@/lib/demo-response';

const FALLBACK_IMAGE = '/og-fallback.png';

export function CardboardDemo() {
  const [title, setTitle] = useState<string>(DEMO_DEFAULTS.title);
  const [author, setAuthor] = useState<string>(DEMO_DEFAULTS.author);
  const debouncedTitle = useDebouncedValue(title, DEMO_LIMITS.debounceMs);
  const debouncedAuthor = useDebouncedValue(author, DEMO_LIMITS.debounceMs);
  const state = useDemoCard(debouncedTitle, debouncedAuthor);
  const [loadedUrl, setLoadedUrl] = useState<string | undefined>(undefined);

  const result = state.phase === 'done' ? state.result : undefined;
  const imageUrl = result?.ok ? result.url : FALLBACK_IMAGE;
  const busy = state.phase === 'loading' || (result?.ok === true && loadedUrl !== result.url);
  const message = result && !result.ok ? demoErrorMessage(result.error) : undefined;

  return (
    <div className="relative">
      <div aria-hidden className="dot-grid absolute -inset-10 -z-10" />
      <div className="overflow-hidden rounded-xl border border-line bg-raised shadow-float">
        <div className="flex items-center gap-3 border-b border-line px-3 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="truncate font-mono text-[11px] text-faint">
            api.cardboard.ayooluwa.me/api/card/…?title=
            <span className="text-accent">{encodeURIComponent(debouncedTitle).slice(0, 24)}</span>…
          </span>
        </div>

        <div className="grid gap-3 border-b border-line p-3 sm:grid-cols-[3fr_2fr]">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] text-faint">title</span>
            <input
              value={title}
              maxLength={DEMO_LIMITS.titleMax}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-md border border-line bg-bg px-2.5 py-1.5 text-sm text-fg outline-none transition-colors focus:border-accent"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[11px] text-faint">author</span>
            <input
              value={author}
              maxLength={DEMO_LIMITS.authorMax}
              onChange={(e) => setAuthor(e.target.value)}
              className="rounded-md border border-line bg-bg px-2.5 py-1.5 text-sm text-fg outline-none transition-colors focus:border-accent"
            />
          </label>
        </div>

        <div className="relative aspect-[1200/630] bg-bg">
          {/* eslint-disable-next-line @next/next/no-img-element -- signed external PNG from the Cardboard API; it is already optimised and cached there. */}
          <img
            src={imageUrl}
            alt={`Social card reading “${debouncedTitle}” by ${debouncedAuthor}`}
            width={1200}
            height={630}
            onLoad={() => setLoadedUrl(imageUrl)}
            className={`size-full object-cover transition-opacity duration-300 ${busy ? 'opacity-60' : 'opacity-100'}`}
          />
        </div>

        <div className="flex items-center justify-between gap-3 px-3 py-2 font-mono text-[11px]" aria-live="polite">
          <span className={message ? 'text-muted' : 'text-faint'}>
            {message ?? (busy ? 'rendering…' : 'rendered live by Cardboard · 1200×630 PNG')}
          </span>
          <span className="text-faint">{result?.ok ? 'GET 200' : ''}</span>
        </div>
      </div>

      <p className="pointer-events-none absolute -top-16 right-2 hidden items-end gap-1 font-hand text-xl leading-none text-muted lg:flex">
        <span className="-rotate-3">try it: type your name</span>
        <svg viewBox="0 0 60 60" className="h-12 w-10 text-muted" aria-hidden>
          <path d="M8 6c18 4 30 14 30 30 0 6-2 11-5 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 46l7 8 8-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </p>
    </div>
  );
}
