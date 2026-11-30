'use client';

import { useSyncExternalStore } from 'react';
import { DEFAULT_TRANSITION, THEME_CHANGE_EVENT, TRANSITION_CHANGE_EVENT } from '@/constants/theme';
import { currentTheme, currentTransition } from '@/lib/theme';
import type { Theme, ThemeTransition } from '@/types/theme';

function subscribe(event: string) {
  return (onChange: () => void): (() => void) => {
    window.addEventListener(event, onChange);
    return () => window.removeEventListener(event, onChange);
  };
}

const subscribeTheme = subscribe(THEME_CHANGE_EVENT);
const subscribeTransition = subscribe(TRANSITION_CHANGE_EVENT);

/** The active theme, or null during server render and hydration. */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribeTheme, currentTheme, () => null);
}

export function useThemeTransition(): ThemeTransition {
  return useSyncExternalStore(subscribeTransition, currentTransition, () => DEFAULT_TRANSITION);
}
