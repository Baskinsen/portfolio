'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { ProjectTab } from '@/types/project';

interface ProjectTabsProps {
  readonly tabs: readonly ProjectTab[];
}

const KEY_STEPS: Readonly<Record<string, number>> = { ArrowRight: 1, ArrowLeft: -1 };

/** Tabbed switcher for the selected-work groups. Every panel is in the HTML; inactive ones are hidden. */
export function ProjectTabs({ tabs }: ProjectTabsProps) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    setActive(index);
    buttons.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    const step = KEY_STEPS[event.key];
    let next: number | undefined;
    if (step !== undefined) next = (active + step + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  };

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Kind of work"
        onKeyDown={onKeyDown}
        className="reveal flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-raised p-1 font-mono text-[13px]"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttons.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 transition-[color,background-color] duration-200 ${
                selected ? 'bg-fg/[0.06] text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {tab.label}
              <span className={`text-[11px] ${selected ? 'text-accent' : 'text-faint'}`}>{String(tab.count).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={index !== active}
          className="mt-6 animate-settle motion-reduce:animate-none"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
