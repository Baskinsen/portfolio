'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ThemeSwitch } from '@/components/theme-switch';
import { TransitionIcon } from '@/components/transition-icon';
import { TransitionMenu } from '@/components/transition-menu';
import { useDismiss } from '@/hooks/use-dismiss';
import { useThemeTransition } from '@/hooks/use-theme';

/** The theme switch plus a menu for choosing how the new theme arrives. */
export function ThemeControls() {
  const [open, setOpen] = useState(false);
  const current = useThemeTransition();
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  return (
    <div ref={rootRef} className="relative flex items-center gap-1">
      <ThemeSwitch />
      <button
        type="button"
        aria-label="Choose the theme transition"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-md px-1.5 py-1 text-muted transition-colors hover:bg-raised-2 hover:text-fg"
      >
        <TransitionIcon kind={current} />
        <ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open ? <TransitionMenu id={menuId} placement="down" onDone={close} /> : null}
    </div>
  );
}
