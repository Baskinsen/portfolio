import type { ConcreteTransition, Theme, ThemeTransition, TransitionOption } from '@/types/theme';

export const THEME_STORAGE_KEY = 'theme';
export const TRANSITION_STORAGE_KEY = 'theme-transition';
export const THEME_CHANGE_EVENT = 'themechange';
export const TRANSITION_CHANGE_EVENT = 'themetransitionchange';

export const DEFAULT_THEME: Theme = 'dark';
export const DEFAULT_TRANSITION: ThemeTransition = 'circle';

export const REVEAL_DURATION_MS = 700;
export const REVEAL_EASING = 'cubic-bezier(0.65, 0, 0.35, 1)';

export const TRANSITION_OPTIONS: readonly TransitionOption[] = [
  { id: 'circle', label: 'Circle' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'wipe-left', label: 'From left' },
  { id: 'wipe-right', label: 'From right' },
  { id: 'wipe-down', label: 'From top' },
  { id: 'curtain', label: 'Curtain' },
  { id: 'blinds', label: 'Blinds' },
  { id: 'checkered', label: 'Checkered' },
  { id: 'fade', label: 'Fade' },
  { id: 'surprise', label: 'Surprise me' },
];

export const CONCRETE_TRANSITIONS: readonly ConcreteTransition[] = [
  'circle',
  'diamond',
  'wipe-left',
  'wipe-right',
  'wipe-down',
  'curtain',
  'blinds',
  'checkered',
  'fade',
];

/**
 * Runs before first paint: applies the saved theme, or the system preference, so the page
 * never flashes the wrong colours.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
