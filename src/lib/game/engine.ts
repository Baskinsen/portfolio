import {
  BOSS,
  BOSS_NAMES,
  BUGS,
  COMBO,
  HUD_HEIGHT,
  MAX_PARTICLES,
  MAX_WORLD_WIDTH,
  MIN_WORLD_WIDTH,
  PICKUP,
  PLAYER,
  SCROLL_SPEED,
  SHAKE,
  SHOT,
  SPAWN,
  SPREAD_ANGLES,
  WORLD_HEIGHT,
} from '@/constants/game';
import type { Body, Bug, BugKind, Circle, GameColor, GameInput, GameState, GameSummary, Player } from '@/types/game';

// The simulation mutates one state object in place: it runs 120 times a second and
// allocating a fresh state each step would churn the garbage collector.

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function overlaps(a: Circle, b: Circle): boolean {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const r = a.r + b.r;
  return dx * dx + dy * dy < r * r;
}

/** World width for a frame of this size: the world is always WORLD_HEIGHT tall. */
export function worldWidthFor(frameWidth: number, frameHeight: number): number {
  if (frameHeight <= 0) return MAX_WORLD_WIDTH;
  return clamp(Math.round((WORLD_HEIGHT * frameWidth) / frameHeight), MIN_WORLD_WIDTH, MAX_WORLD_WIDTH);
}

function newPlayer(width: number): Player {
  return { x: width * 0.18, y: (WORLD_HEIGHT + HUD_HEIGHT) / 2, r: PLAYER.radius, lives: PLAYER.lives, invulnFor: 0, fireIn: 0, spreadFor: 0 };
}

export function createGame(width: number, best: number): GameState {
  return {
    phase: 'title',
    width,
    height: WORLD_HEIGHT,
    time: 0,
    score: 0,
    best,
    newBest: false,
    combo: 0,
    comboFor: 0,
    squashed: 0,
    bossesBeaten: 0,
    nextBossAt: BOSS.firstAt,
    spawnIn: SPAWN.firstIn,
    scroll: 0,
    shake: 0,
    player: newPlayer(width),
    bugs: [],
    shots: [],
    enemyShots: [],
    pickups: [],
    particles: [],
    texts: [],
    boss: null,
    banner: null,
  };
}

export function startGame(state: GameState): void {
  Object.assign(state, createGame(state.width, state.best), { phase: 'playing', scroll: state.scroll });
}

export function togglePause(state: GameState): void {
  if (state.phase === 'playing') state.phase = 'paused';
  else if (state.phase === 'paused') state.phase = 'playing';
}

export function resizeWorld(state: GameState, width: number): void {
  state.width = width;
  clampPlayer(state);
}

export function summarize(state: GameState): GameSummary {
  return {
    phase: state.phase,
    score: state.score,
    best: state.best,
    newBest: state.newBest,
    squashed: state.squashed,
    bossesBeaten: state.bossesBeaten,
  };
}

/** Advance the game by dt seconds. Consumes the pointer movement in input. */
export function step(state: GameState, input: GameInput, dt: number): void {
  state.scroll += dt * SCROLL_SPEED;
  updateEffects(state, dt);
  if (state.phase !== 'playing') {
    input.pointerDx = 0;
    input.pointerDy = 0;
    return;
  }

  state.time += dt;
  state.shake = Math.max(0, state.shake - dt * SHAKE.decay);
  state.comboFor = Math.max(0, state.comboFor - dt);
  if (state.comboFor === 0) state.combo = 0;
  if (state.banner) {
    state.banner.life -= dt;
    if (state.banner.life <= 0) state.banner = null;
  }

  movePlayer(state, input, dt);
  fire(state, dt);
  spawn(state, dt);
  updateBugs(state, dt);
  updateBoss(state, dt);
  moveBodies(state.shots, dt);
  moveBodies(state.enemyShots, dt);
  for (const pickup of state.pickups) pickup.age += dt;
  moveBodies(state.pickups, dt);
  collide(state);
  cull(state);

  if (state.player.lives <= 0) endGame(state);
}

function movePlayer(state: GameState, input: GameInput, dt: number): void {
  const p = state.player;
  let dx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let dy = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  if (dx !== 0 && dy !== 0) {
    dx *= Math.SQRT1_2;
    dy *= Math.SQRT1_2;
  }
  p.x += dx * PLAYER.speed * dt + input.pointerDx;
  p.y += dy * PLAYER.speed * dt + input.pointerDy;
  input.pointerDx = 0;
  input.pointerDy = 0;
  clampPlayer(state);
  p.invulnFor = Math.max(0, p.invulnFor - dt);
  p.spreadFor = Math.max(0, p.spreadFor - dt);
}

function clampPlayer(state: GameState): void {
  const p = state.player;
  p.x = clamp(p.x, state.width * PLAYER.minXFraction, state.width * PLAYER.maxXFraction);
  p.y = clamp(p.y, HUD_HEIGHT + p.r, state.height - p.r - 4);
}

function fire(state: GameState, dt: number): void {
  const p = state.player;
  p.fireIn -= dt;
  if (p.fireIn > 0) return;
  p.fireIn = PLAYER.fireEvery;
  const angles = p.spreadFor > 0 ? SPREAD_ANGLES : [0];
  for (const angle of angles) {
    state.shots.push({
      x: p.x + p.r,
      y: p.y,
      vx: Math.cos(angle) * SHOT.speed,
      vy: Math.sin(angle) * SHOT.speed,
      r: SHOT.radius,
      dead: false,
    });
  }
}

function pickKind(time: number): BugKind {
  const roll = Math.random();
  if (time > SPAWN.leakFrom && roll < 0.16) return 'leak';
  if (time > SPAWN.raceFrom && roll < 0.42) return 'race';
  return 'bug';
}

function spawn(state: GameState, dt: number): void {
  state.spawnIn -= dt;
  if (state.spawnIn > 0) return;
  const every = Math.max(SPAWN.minEvery, SPAWN.startEvery - state.time * SPAWN.rampPerSecond);
  state.spawnIn = every * rand(0.7, 1.3) * (state.boss ? SPAWN.bossSlowdown : 1);
  const kind = pickKind(state.time);
  addBug(state, kind, state.width + BUGS[kind].radius + 4, rand(HUD_HEIGHT + 16, state.height - 16), 0);
}

function addBug(state: GameState, kind: BugKind, x: number, y: number, vy: number): void {
  const spec = BUGS[kind];
  const boost = 1 + Math.min(SPAWN.maxSpeedBoost, state.time * SPAWN.speedRampPerSecond);
  state.bugs.push({
    kind,
    x,
    y,
    vx: -spec.speed * boost,
    vy,
    r: spec.radius,
    hp: spec.hp,
    age: 0,
    flash: 0,
    seed: rand(0, Math.PI * 2),
    dead: false,
  });
}

function updateBugs(state: GameState, dt: number): void {
  const top = HUD_HEIGHT + 8;
  const bottom = state.height - 8;
  for (const bug of state.bugs) {
    bug.age += dt;
    bug.flash = Math.max(0, bug.flash - dt);
    if (bug.kind === 'bug') bug.vy = Math.cos(bug.age * 2.4 + bug.seed) * 40;
    else if (bug.kind === 'race') bug.vy = (Math.floor(bug.age / 0.45 + bug.seed) % 2 === 0 ? 1 : -1) * 130;
    else if (bug.kind === 'leak') bug.vy = clamp((state.player.y - bug.y) * 0.6, -45, 45);
    bug.x += bug.vx * dt;
    bug.y += bug.vy * dt;
    if (bug.y < top + bug.r || bug.y > bottom - bug.r) {
      bug.y = clamp(bug.y, top + bug.r, bottom - bug.r);
      bug.vy = -bug.vy;
    }
  }
}

function summonBoss(state: GameState): void {
  const index = state.bossesBeaten;
  const name = BOSS_NAMES[index % BOSS_NAMES.length] ?? BOSS_NAMES[0];
  const hp = BOSS.baseHp + index * BOSS.hpPerBoss;
  state.boss = {
    name,
    index,
    hp,
    maxHp: hp,
    x: state.width + BOSS.radius * 2,
    y: (state.height + HUD_HEIGHT) / 2,
    vx: 0,
    vy: 0,
    r: BOSS.radius,
    age: 0,
    flash: 0,
    fireIn: 1.4,
    dead: false,
  };
  state.banner = { text: `⚠ ${name}`, color: 'danger', life: 2.4 };
}

function updateBoss(state: GameState, dt: number): void {
  const boss = state.boss;
  if (!boss) {
    if (state.score >= state.nextBossAt) summonBoss(state);
    return;
  }
  boss.age += dt;
  boss.flash = Math.max(0, boss.flash - dt);
  const homeX = state.width - BOSS.marginRight;
  if (boss.x > homeX) {
    boss.x = Math.max(homeX, boss.x - BOSS.enterSpeed * dt);
    return;
  }
  const mid = (state.height + HUD_HEIGHT) / 2;
  const reach = (state.height - HUD_HEIGHT) / 2 - boss.r - 10;
  boss.y = mid + Math.sin(boss.age * BOSS.sway) * reach;

  boss.fireIn -= dt;
  if (boss.fireIn > 0) return;
  boss.fireIn = Math.max(BOSS.minFireEvery, BOSS.fireEvery - boss.index * BOSS.fireSpeedUp);
  const count = 3 + Math.min(2, boss.index);
  const aim = Math.atan2(state.player.y - boss.y, state.player.x - boss.x);
  const speed = BOSS.shotSpeed + boss.index * BOSS.shotSpeedUp;
  for (let i = 0; i < count; i++) {
    const angle = aim + (i - (count - 1) / 2) * BOSS.spreadStep;
    state.enemyShots.push({
      x: boss.x - boss.r * 0.6,
      y: boss.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: BOSS.shotRadius,
      dead: false,
    });
  }
}

function moveBodies(bodies: Body[], dt: number): void {
  for (const body of bodies) {
    body.x += body.vx * dt;
    body.y += body.vy * dt;
  }
}

function collide(state: GameState): void {
  const boss = state.boss;
  for (const shot of state.shots) {
    for (const bug of state.bugs) {
      if (bug.dead || !overlaps(shot, bug)) continue;
      shot.dead = true;
      damageBug(state, bug);
      break;
    }
    if (!shot.dead && boss && boss.x - boss.r < state.width && overlaps(shot, boss)) {
      shot.dead = true;
      damageBoss(state);
    }
  }

  const p = state.player;
  for (const pickup of state.pickups) {
    if (pickup.dead || !overlaps(p, pickup)) continue;
    pickup.dead = true;
    if (pickup.kind === 'coffee') {
      p.lives = Math.min(PLAYER.lives, p.lives + 1);
      addText(state, p.x, p.y - 14, '+1 life', 'live');
    } else {
      p.spreadFor = PICKUP.spreadFor;
      addText(state, p.x, p.y - 14, 'patch: spread', 'live');
    }
    burst(state, pickup.x, pickup.y, 'live', 10, 90);
  }

  if (p.invulnFor > 0) return;
  for (const bug of state.bugs) {
    if (bug.dead || !overlaps(p, bug)) continue;
    bug.dead = true;
    burst(state, bug.x, bug.y, BUGS[bug.kind].color, 10, 120);
    hurt(state);
    return;
  }
  for (const shot of state.enemyShots) {
    if (shot.dead || !overlaps(p, shot)) continue;
    shot.dead = true;
    hurt(state);
    return;
  }
  if (boss && overlaps(p, boss)) hurt(state);
}

function damageBug(state: GameState, bug: Bug): void {
  bug.hp -= 1;
  bug.flash = 0.08;
  const spec = BUGS[bug.kind];
  if (bug.hp > 0) {
    burst(state, bug.x, bug.y, spec.color, 3, 60);
    return;
  }
  bug.dead = true;
  state.squashed += 1;
  state.combo = state.comboFor > 0 ? Math.min(COMBO.max, state.combo + 1) : 1;
  state.comboFor = COMBO.window;
  const points = spec.points * state.combo;
  state.score += points;
  addText(state, bug.x, bug.y - 10, state.combo > 1 ? `+${points} ×${state.combo}` : `+${points}`, 'accent');
  burst(state, bug.x, bug.y, spec.color, 12, 140);
  if (bug.kind === 'leak') {
    addBug(state, 'mini', bug.x, bug.y - 8, -70);
    addBug(state, 'mini', bug.x, bug.y + 8, 70);
  }
  if (Math.random() < PICKUP.chance) {
    const kind = state.player.lives < PLAYER.lives && Math.random() < PICKUP.coffeeChance ? 'coffee' : 'patch';
    state.pickups.push({ kind, x: bug.x, y: bug.y, vx: -PICKUP.speed, vy: 0, r: PICKUP.radius, age: 0, dead: false });
  }
}

function damageBoss(state: GameState): void {
  const boss = state.boss;
  if (!boss) return;
  boss.hp -= 1;
  boss.flash = 0.06;
  burst(state, boss.x - boss.r * 0.5, boss.y + rand(-boss.r, boss.r) * 0.5, 'danger', 2, 80);
  if (boss.hp > 0) return;

  const reward = BOSS.reward * (boss.index + 1);
  state.score += reward;
  state.bossesBeaten += 1;
  state.nextBossAt = state.score + BOSS.every;
  state.enemyShots = [];
  state.shake = SHAKE.boss;
  burst(state, boss.x, boss.y, 'danger', 50, 260);
  burst(state, boss.x, boss.y, 'accent', 30, 200);
  addText(state, boss.x, boss.y - boss.r - 6, `+${reward}`, 'accent');
  state.banner = { text: `✓ fixed: ${boss.name}`, color: 'live', life: 2.2 };
  state.boss = null;
}

function hurt(state: GameState): void {
  const p = state.player;
  p.lives -= 1;
  p.invulnFor = PLAYER.invulnFor;
  state.combo = 0;
  state.comboFor = 0;
  state.shake = SHAKE.hit;
  burst(state, p.x, p.y, 'accent', 18, 160);
}

function cull(state: GameState): void {
  const { width, height } = state;
  const offscreen = (b: Body) => b.x < -40 || b.x > width + 40 || b.y < -40 || b.y > height + 40;
  state.shots = state.shots.filter((s) => !s.dead && !offscreen(s));
  state.enemyShots = state.enemyShots.filter((s) => !s.dead && !offscreen(s));
  state.pickups = state.pickups.filter((s) => !s.dead && s.x > -20);
  const escaped = state.bugs.some((b) => !b.dead && b.x < -b.r);
  if (escaped) {
    state.combo = 0;
    state.comboFor = 0;
  }
  state.bugs = state.bugs.filter((b) => !b.dead && b.x >= -b.r);
}

function endGame(state: GameState): void {
  state.phase = 'over';
  state.player.lives = 0;
  if (state.score > state.best) {
    state.best = state.score;
    state.newBest = true;
  }
}

function burst(state: GameState, x: number, y: number, color: GameColor, count: number, speed: number): void {
  const room = MAX_PARTICLES - state.particles.length;
  for (let i = 0; i < Math.min(count, room); i++) {
    const angle = rand(0, Math.PI * 2);
    const velocity = rand(speed * 0.3, speed);
    const life = rand(0.3, 0.7);
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      life,
      maxLife: life,
      size: rand(2, 4),
      color,
    });
  }
}

function addText(state: GameState, x: number, y: number, text: string, color: GameColor): void {
  state.texts.push({ x, y, text, color, life: 0.8 });
}

function updateEffects(state: GameState, dt: number): void {
  const drag = Math.pow(0.04, dt);
  for (const p of state.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= drag;
    p.vy *= drag;
    p.life -= dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const t of state.texts) {
    t.y -= 28 * dt;
    t.life -= dt;
  }
  state.texts = state.texts.filter((t) => t.life > 0);
}
