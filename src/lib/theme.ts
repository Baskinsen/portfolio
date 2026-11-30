'use client';

import { flushSync } from 'react-dom';
import {
  DEFAULT_TRANSITION,
  THEME_CHANGE_EVENT,
  THEME_STORAGE_KEY,
  TRANSITION_CHANGE_EVENT,
  TRANSITION_OPTIONS,
  TRANSITION_STORAGE_KEY,
} from '@/constants/theme';
import { pickTransition, revealAnimation } from '@/lib/theme-transitions';
import type { Point, Theme, ThemeTransition } from '@/types/theme';

export function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function isTransition(value: string | null): value is ThemeTransition {
  return TRANSITION_OPTIONS.some((o) => o.id === value);
}

export function currentTransition(): ThemeTransition {
  try {
    const saved = localStorage.getItem(TRANSITION_STORAGE_KEY);
    return isTransition(saved) ? saved : DEFAULT_TRANSITION;
  } catch {
    return DEFAULT_TRANSITION;
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

let activeTransition: ViewTransition | null = null;

export function setTheme(theme: Theme, origin: Point): void {
  activeTransition?.skipTransition();
  activeTransition = null;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof document.startViewTransition !== 'function') {
    applyTheme(theme);
    return;
  }

  const kind = pickTransition(currentTransition());
  const animation = revealAnimation(kind, origin, { width: window.innerWidth, height: window.innerHeight });
  const transition = document.startViewTransition(() => {
    flushSync(() => applyTheme(theme));
  });
  activeTransition = transition;

  transition.finished
    .finally(() => {
      if (activeTransition === transition) activeTransition = null;
    })
    .catch(() => undefined);
  transition.ready
    .then(() => {
      document.documentElement.animate(animation.keyframes, {
        duration: animation.duration,
        easing: animation.easing,
        pseudoElement: '::view-transition-new(root)',
      });
    })
    .catch(() => undefined);
}

export function toggleTheme(origin: Point): void {
  setTheme(currentTheme() === 'dark' ? 'light' : 'dark', origin);
}

export function setThemeTransition(transition: ThemeTransition): void {
  try {
    localStorage.setItem(TRANSITION_STORAGE_KEY, transition);
  } catch {
    // Not persisted; the choice is lost on reload.
  }
  window.dispatchEvent(new Event(TRANSITION_CHANGE_EVENT));
}

