export type Theme = 'light' | 'dark';

export type ThemeTransition =
  | 'circle'
  | 'diamond'
  | 'wipe-left'
  | 'wipe-right'
  | 'wipe-down'
  | 'curtain'
  | 'blinds'
  | 'checkered'
  | 'fade'
  | 'surprise';

export type ConcreteTransition = Exclude<ThemeTransition, 'surprise'>;

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Viewport {
  readonly width: number;
  readonly height: number;
}

export interface TransitionOption {
  readonly id: ThemeTransition;
  readonly label: string;
}

/** Keyframes and timing for animating the new page snapshot. */
export interface RevealAnimation {
  readonly keyframes: Keyframe[];
  readonly duration: number;
  readonly easing: string;
}
