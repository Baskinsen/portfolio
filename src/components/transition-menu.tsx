'use client';

import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { TransitionIcon } from '@/components/transition-icon';
import { TRANSITION_OPTIONS } from '@/constants/theme';
import { useThemeTransition } from '@/hooks/use-theme';
import { setThemeTransition, toggleTheme } from '@/lib/theme';

interface TransitionMenuProps {
  readonly id: string;
  /** 'down' opens below the trigger (top header), 'up' opens above it (bottom tab bar). */
  readonly placement: 'down' | 'up';
  readonly onDone: () => void;
  /** Extra rows shown above the list, such as a light/dark toggle. */
  readonly header?: ReactNode;
}

/** Menu of transition styles. Picking one saves it and plays it straight away. */
export function TransitionMenu({ id, placement, onDone, header }: TransitionMenuProps) {
  const current = useThemeTransition();
  const position =
    placement === 'down'
      ? 'right-0 top-[calc(100%+10px)] origin-top-right'
      : 'right-0 bottom-[calc(100%+12px)] origin-bottom-right';

  return (
    <div
      id={id}
      role="menu"
      aria-label="Theme transition"
      className={`absolute z-50 w-56 animate-pop rounded-xl border border-line bg-raised p-1.5 shadow-float ${position}`}
    >
      {header}
      <p className="px-2.5 pb-1.5 pt-1 font-mono text-[11px] text-faint">Theme transition</p>
      {TRANSITION_OPTIONS.map((option) => {
        const selected = option.id === current;
        return (
          <button
            key={option.id}
            type="button"
            role="menuitemradio"
            aria-checked={selected}
            onClick={(e) => {
              setThemeTransition(option.id);
              onDone();
              const box = e.currentTarget.getBoundingClientRect();
              toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
            }}
            className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[13px] transition-colors hover:bg-raised-2 ${
              selected ? 'text-fg' : 'text-muted'
            }`}
          >
            <TransitionIcon kind={option.id} />
            <span className="flex-1">{option.label}</span>
            {selected ? <Check className="size-3.5 text-accent" aria-hidden /> : null}
          </button>
        );
      })}
    </div>
  );
}
