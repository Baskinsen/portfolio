'use client';

import type { ReactNode } from 'react';
import { useScrollState } from '@/hooks/use-scroll-state';

interface FloatingHeaderProps {
  readonly children: ReactNode;
}

/**
 * A pill-shaped header floating above the page. It narrows and gains a shadow once you
 * scroll, slides away while you scroll down, and comes back as soon as you scroll up.
 */
export function FloatingHeader({ children }: FloatingHeaderProps) {
  const { scrolled, hidden } = useScrollState();
  return (
    <header
      className={`fixed inset-x-0 top-3 z-40 hidden px-3 md:block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-4 ${
        hidden ? '-translate-y-[140%]' : 'translate-y-0'
      }`}
    >
      <div
        className={`mx-auto flex h-14 items-center justify-between gap-4 rounded-2xl border px-4 backdrop-blur-xl transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 ${
          scrolled
            ? 'max-w-[920px] border-line bg-raised/80 shadow-float'
            : 'max-w-[1120px] border-transparent bg-bg/40 shadow-none'
        }`}
      >
        {children}
      </div>
    </header>
  );
}
