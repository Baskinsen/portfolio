import { CONCRETE_TRANSITIONS, REVEAL_DURATION_MS, REVEAL_EASING } from '@/constants/theme';
import type { ConcreteTransition, Point, RevealAnimation, ThemeTransition, Viewport } from '@/types/theme';

interface Rect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

const px = (n: number): string => `${Math.round(n * 10) / 10}px`;

/**
 * One clip-path polygon that draws several rectangles. Each rectangle is visited from the
 * top-left corner of the viewport and back again along the same line, so the connecting
 * strokes have no area and only the rectangles are shown.
 */
function rectsPolygon(rects: readonly Rect[]): string {
  const points: string[] = [];
  for (const r of rects) {
    points.push(
      '0px 0px',
      `${px(r.x)} ${px(r.y)}`,
      `${px(r.x + r.w)} ${px(r.y)}`,
      `${px(r.x + r.w)} ${px(r.y + r.h)}`,
      `${px(r.x)} ${px(r.y + r.h)}`,
      `${px(r.x)} ${px(r.y)}`,
      '0px 0px',
    );
  }
  return `polygon(${points.join(', ')})`;
}

const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (t: number): number => Math.min(1, Math.max(0, t));

/** Samples a progress function into evenly spaced clip-path keyframes. */
function sampled(steps: number, frame: (t: number) => string): Keyframe[] {
  return Array.from({ length: steps + 1 }, (_, i) => ({ clipPath: frame(i / steps) }));
}

function farthestCorner(origin: Point, vp: Viewport): number {
  return Math.hypot(Math.max(origin.x, vp.width - origin.x), Math.max(origin.y, vp.height - origin.y));
}

function checkered(vp: Viewport): Keyframe[] {
  const size = Math.max(64, Math.ceil(Math.min(vp.width, vp.height) / 9));
  const cols = Math.ceil(vp.width / size);
  const rows = Math.ceil(vp.height / size);
  return sampled(18, (t) => {
    const rects: Rect[] = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        // Black squares of the board fill first, the white ones follow.
        const start = (row + col) % 2 === 0 ? 0 : 0.42;
        const p = easeInOut(clamp01((t - start) / 0.58));
        const s = size * p;
        rects.push({ x: col * size + (size - s) / 2, y: row * size + (size - s) / 2, w: s, h: s });
      }
    }
    return rectsPolygon(rects);
  });
}

function blinds(vp: Viewport): Keyframe[] {
  const count = 9;
  const h = vp.height / count;
  return sampled(14, (t) =>
    rectsPolygon(
      Array.from({ length: count }, (_, i) => {
        // Each slat starts a little after the one above it.
        const p = easeInOut(clamp01((t - i * 0.05) / (1 - (count - 1) * 0.05)));
        return { x: 0, y: i * h, w: vp.width, h: h * p };
      }),
    ),
  );
}

function curtain(vp: Viewport): Keyframe[] {
  const half = vp.width / 2;
  return sampled(2, (t) => {
    const w = half * t;
    return rectsPolygon([
      { x: 0, y: 0, w, h: vp.height },
      { x: vp.width - w, y: 0, w, h: vp.height },
    ]);
  });
}

function diamond(origin: Point, vp: Viewport): Keyframe[] {
  const r = (Math.max(origin.x, vp.width - origin.x) + Math.max(origin.y, vp.height - origin.y)) * 1.02;
  const shape = (d: number): string =>
    `polygon(${px(origin.x)} ${px(origin.y - d)}, ${px(origin.x + d)} ${px(origin.y)}, ${px(origin.x)} ${px(origin.y + d)}, ${px(origin.x - d)} ${px(origin.y)})`;
  return [{ clipPath: shape(0) }, { clipPath: shape(r) }];
}

export function pickTransition(choice: ThemeTransition, random: () => number = Math.random): ConcreteTransition {
  if (choice !== 'surprise') return choice;
  const picked = CONCRETE_TRANSITIONS[Math.floor(random() * CONCRETE_TRANSITIONS.length)];
  return picked ?? 'circle';
}

/** The animation applied to the new page snapshot for each transition style. */
export function revealAnimation(kind: ConcreteTransition, origin: Point, vp: Viewport): RevealAnimation {
  const base = { duration: REVEAL_DURATION_MS, easing: REVEAL_EASING };
  switch (kind) {
    case 'circle': {
      const r = farthestCorner(origin, vp);
      return {
        ...base,
        keyframes: [
          { clipPath: `circle(0px at ${px(origin.x)} ${px(origin.y)})` },
          { clipPath: `circle(${px(r)} at ${px(origin.x)} ${px(origin.y)})` },
        ],
      };
    }
    case 'diamond':
      return { ...base, keyframes: diamond(origin, vp) };
    case 'wipe-left':
      return { ...base, keyframes: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }] };
    case 'wipe-right':
      return { ...base, keyframes: [{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)' }] };
    case 'wipe-down':
      return { ...base, keyframes: [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }] };
    case 'curtain':
      return { ...base, keyframes: curtain(vp) };
    case 'blinds':
      return { duration: 800, easing: 'linear', keyframes: blinds(vp) };
    case 'checkered':
      return { duration: 950, easing: 'linear', keyframes: checkered(vp) };
    case 'fade':
      return { duration: 450, easing: 'ease-out', keyframes: [{ opacity: 0 }, { opacity: 1 }] };
  }
}
