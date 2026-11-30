'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { TransitionMenu } from '@/components/transition-menu';
import { useDismiss } from '@/hooks/use-dismiss';
import { useTheme } from '@/hooks/use-theme';
import { toggleTheme } from '@/lib/theme';

/** The last tab: switches theme, and opens the transition list above the bar. */
export function MobileThemeTab() {
  const theme = useTheme();
  const dark = theme !== 'light';
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const Icon = dark ? Moon : Sun;

  return (
    <div ref={rootRef} className="relative flex flex-1 justify-center">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors ${open ? 'text-fg' : 'text-muted'}`}
      >
        <Icon className={`size-5 transition-transform duration-500 ${dark ? 'rotate-0' : 'rotate-90'}`} aria-hidden />
        <span className="text-[10px] font-medium">Theme</span>
      </button>
      {open ? (
        <TransitionMenu
          id={menuId}
          placement="up"
          onDone={close}
          header={
            <button
              type="button"
              onClick={(e) => {
                close();
                const box = e.currentTarget.getBoundingClientRect();
                toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
              }}
              className="mb-1 flex w-full items-center justify-between rounded-lg bg-raised-2 px-2.5 py-2 text-[13px] font-medium text-fg"
            >
              Switch to {dark ? 'light' : 'dark'} mode
              {dark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
            </button>
          }
        />
      ) : null}
    </div>
  );
}
