import type { BugKind, BugSpec, Direction } from '@/types/game';

/** The world is always 360 units tall; its width follows the frame (portrait on phones). */
export const WORLD_HEIGHT = 360;
export const MIN_WORLD_WIDTH = 280;
export const MAX_WORLD_WIDTH = 640;

/** Fixed simulation step, so speed doesn't depend on the screen's refresh rate. */
export const STEP_SECONDS = 1 / 120;
export const MAX_FRAME_SECONDS = 0.1;

/** Top band reserved for the score and lives. */
export const HUD_HEIGHT = 30;
export const GUTTER_WIDTH = 30;
export const LINE_HEIGHT = 18;
export const SCROLL_SPEED = 14;

export const PLAYER = {
  speed: 230,
  radius: 9,
  lives: 3,
  fireEvery: 0.15,
  invulnFor: 1.6,
  minXFraction: 0.1,
  maxXFraction: 0.6,
} as const;

/** Finger and mouse drags move the ship a little further than the pointer travels. */
export const POINTER_GAIN = 1.35;

export const SHOT = { speed: 540, radius: 3 } as const;
export const SPREAD_ANGLES = [-0.17, 0, 0.17] as const;

export const BUGS: Record<BugKind, BugSpec> = {
  bug: { hp: 1, speed: 85, radius: 10, points: 10, scale: 2.5, color: 'danger' },
  race: { hp: 1, speed: 165, radius: 9, points: 20, scale: 2.25, color: 'warn' },
  leak: { hp: 4, speed: 52, radius: 15, points: 40, scale: 3.75, color: 'muted' },
  mini: { hp: 1, speed: 120, radius: 7, points: 5, scale: 1.75, color: 'danger' },
};

export const SPAWN = {
  firstIn: 0.8,
  startEvery: 1.05,
  minEvery: 0.3,
  rampPerSecond: 0.011,
  bossSlowdown: 2.6,
  raceFrom: 15,
  leakFrom: 30,
  speedRampPerSecond: 0.004,
  maxSpeedBoost: 0.7,
} as const;

export const BOSS = {
  firstAt: 600,
  every: 1400,
  baseHp: 36,
  hpPerBoss: 18,
  radius: 34,
  scale: 7,
  marginRight: 64,
  enterSpeed: 70,
  sway: 1.1,
  fireEvery: 1.5,
  minFireEvery: 0.65,
  fireSpeedUp: 0.15,
  shotSpeed: 165,
  shotSpeedUp: 15,
  shotRadius: 4,
  spreadStep: 0.24,
  reward: 400,
} as const;

/** Errors I have actually met, in order. */
export const BOSS_NAMES = [
  'undefined is not a function',
  'hydration mismatch',
  'CORS policy: blocked',
  'works on my machine',
  'Maximum update depth exceeded',
  'Cannot read properties of null',
] as const;

export const PICKUP = {
  chance: 0.06,
  coffeeChance: 0.45,
  speed: 70,
  radius: 9,
  spreadFor: 7,
} as const;

export const COMBO = { window: 1.6, max: 5 } as const;

export const SHAKE = { hit: 7, boss: 10, decay: 22 } as const;

export const MAX_PARTICLES = 320;

export const BEST_SCORE_KEY = 'bug-bash-best';

/** Typing this anywhere on the site (outside a text field) opens the game. */
export const SECRET_WORD = 'bugs';

export const KEY_DIRECTIONS: Readonly<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
  W: 'up',
  S: 'down',
  A: 'left',
  D: 'right',
};

/**
 * Pixel sprites: x is the body, o is an eye (drawn in the background colour), dots are empty.
 * Two frames so the legs scuttle.
 */
export const BUG_FRAMES: readonly (readonly string[])[] = [
  ['.x....x.', '..x..x..', '.xxxxxx.', 'xoxxxxox', 'xxxxxxxx', 'x.xxxx.x', '.x....x.'],
  ['.x....x.', '..x..x..', '.xxxxxx.', 'xoxxxxox', 'xxxxxxxx', '.xxxxxx.', 'x.x..x.x'],
];

/** The background: the file the bugs are crawling through. */
export const CODE_LINES: readonly string[] = [
  "import { createBooking } from 'tidyslot/server';",
  '',
  'export async function GET(request: Request) {',
  '  const slots = await booking.freeSlots(request);',
  '  return Response.json(slots);',
  '}',
  '',
  'function drawScene(ctx: Ctx, card: Card) {',
  '  for (const layer of card.layers) {',
  '    if (!layer.visible) continue;',
  '    paint(ctx, layer);',
  '  }',
  '}',
  '',
  'const total = items.reduce((sum, i) => sum + i.price, 0);',
  '',
  'useEffect(() => {',
  '  const id = requestAnimationFrame(tick);',
  '  return () => cancelAnimationFrame(id);',
  '}, [tick]);',
  '',
  'this.payments$.pipe(',
  '  debounceTime(300),',
  '  switchMap((q) => this.api.search(q)),',
  '  takeUntil(this.destroy$),',
  ');',
  '',
  '// TODO: remove before shipping',
  "console.log('here');",
  '',
];
