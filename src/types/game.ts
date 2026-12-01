export type GamePhase = 'title' | 'playing' | 'paused' | 'over';

export type BugKind = 'bug' | 'race' | 'leak' | 'mini';

export type PickupKind = 'patch' | 'coffee';

/** Palette keys, so game state never holds raw colours and follows the theme. */
export type GameColor = 'fg' | 'muted' | 'accent' | 'live' | 'danger' | 'warn';

export interface Circle {
  x: number;
  y: number;
  r: number;
}

export interface Body extends Circle {
  vx: number;
  vy: number;
  dead: boolean;
}

export interface Bug extends Body {
  readonly kind: BugKind;
  hp: number;
  age: number;
  flash: number;
  readonly seed: number;
}

export interface Boss extends Body {
  readonly name: string;
  readonly index: number;
  hp: number;
  readonly maxHp: number;
  age: number;
  flash: number;
  fireIn: number;
}

export interface Pickup extends Body {
  readonly kind: PickupKind;
  age: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  readonly maxLife: number;
  readonly size: number;
  readonly color: GameColor;
}

export interface FloatText {
  x: number;
  y: number;
  life: number;
  readonly text: string;
  readonly color: GameColor;
}

export interface Banner {
  readonly text: string;
  readonly color: GameColor;
  life: number;
}

export interface Player extends Circle {
  lives: number;
  invulnFor: number;
  fireIn: number;
  spreadFor: number;
}

export interface GameState {
  phase: GamePhase;
  width: number;
  readonly height: number;
  time: number;
  score: number;
  best: number;
  newBest: boolean;
  combo: number;
  comboFor: number;
  squashed: number;
  bossesBeaten: number;
  nextBossAt: number;
  spawnIn: number;
  scroll: number;
  shake: number;
  player: Player;
  bugs: Bug[];
  shots: Body[];
  enemyShots: Body[];
  pickups: Pickup[];
  particles: Particle[];
  texts: FloatText[];
  boss: Boss | null;
  banner: Banner | null;
}

/** Held keys plus pointer movement (world units) not yet applied. */
export interface GameInput {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  pointerDx: number;
  pointerDy: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Palette {
  readonly bg: string;
  readonly raised: string;
  readonly line: string;
  readonly fg: string;
  readonly muted: string;
  readonly faint: string;
  readonly accent: string;
  readonly live: string;
  readonly danger: string;
  readonly warn: string;
  readonly mono: string;
}

export interface Viewport {
  readonly scale: number;
  readonly dpr: number;
  readonly offsetX: number;
  readonly offsetY: number;
  readonly reducedMotion: boolean;
}

/** What the React overlay needs; updated only when the phase changes. */
export interface GameSummary {
  readonly phase: GamePhase;
  readonly score: number;
  readonly best: number;
  readonly newBest: boolean;
  readonly squashed: number;
  readonly bossesBeaten: number;
}

export interface BugSpec {
  readonly hp: number;
  readonly speed: number;
  readonly radius: number;
  readonly points: number;
  readonly scale: number;
  readonly color: GameColor;
}
