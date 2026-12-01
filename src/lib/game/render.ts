import { BOSS, BUG_FRAMES, BUGS, CODE_LINES, GUTTER_WIDTH, HUD_HEIGHT, LINE_HEIGHT, PLAYER } from '@/constants/game';
import type { Boss, Bug, GameColor, GameState, Palette, Pickup, Player, Viewport } from '@/types/game';

/** The site's folded-card mark (24-unit box), reused as the player's ship and the lives icons. */
const MARK_BODY = 'M4 5.5A1.5 1.5 0 0 1 5.5 4h9.8L20 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z';
const MARK_FOLD = 'M15.3 4v3.2a1.5 1.5 0 0 0 1.5 1.5H20';

let markPaths: { body: Path2D; fold: Path2D } | null = null;
function marks() {
  markPaths ??= { body: new Path2D(MARK_BODY), fold: new Path2D(MARK_FOLD) };
  return markPaths;
}

/** Reads the site's colour tokens, so the game follows light and dark mode. */
export function readPalette(root: HTMLElement): Palette {
  const styles = getComputedStyle(root);
  const token = (name: string) => styles.getPropertyValue(name).trim();
  const light = root.dataset.theme === 'light';
  return {
    bg: token('--bg'),
    raised: token('--raised'),
    line: token('--line'),
    fg: token('--fg'),
    muted: token('--muted'),
    faint: token('--faint'),
    accent: token('--accent'),
    live: token('--live'),
    danger: token('--danger'),
    warn: light ? '#d97706' : '#fbbf24',
    mono: token('--font-geist-mono') || 'ui-monospace, monospace',
  };
}

export function draw(ctx: CanvasRenderingContext2D, state: GameState, pal: Palette, view: Viewport): void {
  const { scale, dpr, offsetX, offsetY } = view;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  const shake = view.reducedMotion ? 0 : state.shake;
  const sx = shake ? (Math.random() - 0.5) * shake : 0;
  const sy = shake ? (Math.random() - 0.5) * shake : 0;
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * (offsetX + sx), dpr * (offsetY + sy));
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, state.width, state.height);
  ctx.clip();

  drawCode(ctx, state, pal);
  for (const pickup of state.pickups) drawPickup(ctx, pickup, pal);
  for (const bug of state.bugs) drawBug(ctx, bug, pal);
  if (state.boss) drawBoss(ctx, state.boss, pal);

  ctx.fillStyle = pal.accent;
  for (const shot of state.shots) ctx.fillRect(shot.x - 5, shot.y - 1.5, 10, 3);
  ctx.fillStyle = pal.danger;
  for (const shot of state.enemyShots) ctx.fillRect(shot.x - shot.r, shot.y - shot.r, shot.r * 2, shot.r * 2);

  if (state.phase !== 'over') drawPlayer(ctx, state.player, pal, state.phase === 'playing');

  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = color(pal, p.color);
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;

  ctx.font = `600 10px ${pal.mono}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const t of state.texts) {
    ctx.globalAlpha = Math.min(1, t.life * 2);
    ctx.fillStyle = color(pal, t.color);
    ctx.fillText(t.text, t.x, t.y);
  }
  ctx.globalAlpha = 1;

  if (state.phase !== 'title') drawHud(ctx, state, pal);
  ctx.restore();
}

function color(pal: Palette, key: GameColor): string {
  return pal[key];
}

function drawCode(ctx: CanvasRenderingContext2D, state: GameState, pal: Palette): void {
  const { height, scroll } = state;
  ctx.fillStyle = pal.raised;
  ctx.fillRect(0, 0, GUTTER_WIDTH, height);
  ctx.fillStyle = pal.line;
  ctx.fillRect(GUTTER_WIDTH, 0, 1, height);

  ctx.font = `10px ${pal.mono}`;
  ctx.textBaseline = 'middle';
  const first = Math.floor(scroll / LINE_HEIGHT);
  const shift = scroll % LINE_HEIGHT;
  for (let i = 0; i * LINE_HEIGHT - shift < height + LINE_HEIGHT; i++) {
    const line = first + i;
    const y = i * LINE_HEIGHT - shift + LINE_HEIGHT / 2;
    ctx.fillStyle = pal.faint;
    ctx.globalAlpha = 0.8;
    ctx.textAlign = 'right';
    ctx.fillText(String(line + 1), GUTTER_WIDTH - 6, y);
    ctx.globalAlpha = 0.32;
    ctx.textAlign = 'left';
    ctx.fillText(CODE_LINES[line % CODE_LINES.length] ?? '', GUTTER_WIDTH + 10, y);
  }
  ctx.globalAlpha = 1;
}

function drawSprite(ctx: CanvasRenderingContext2D, rows: readonly string[], cx: number, cy: number, px: number, body: string, eye: string): void {
  const width = (rows[0]?.length ?? 0) * px;
  const height = rows.length * px;
  const left = cx - width / 2;
  const top = cy - height / 2;
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const cell = row[c];
      if (cell === '.') continue;
      ctx.fillStyle = cell === 'o' ? eye : body;
      // Slight overlap hides hairline seams between scaled pixels.
      ctx.fillRect(left + c * px, top + r * px, px + 0.3, px + 0.3);
    }
  });
}

function bugFrame(age: number, speed: number): readonly string[] {
  return BUG_FRAMES[Math.floor(age * speed) % BUG_FRAMES.length] ?? [];
}

function drawBug(ctx: CanvasRenderingContext2D, bug: Bug, pal: Palette): void {
  const spec = BUGS[bug.kind];
  const body = bug.flash > 0 ? pal.fg : color(pal, spec.color);
  drawSprite(ctx, bugFrame(bug.age, bug.kind === 'race' ? 14 : 8), bug.x, bug.y, spec.scale, body, pal.bg);
}

function drawBoss(ctx: CanvasRenderingContext2D, boss: Boss, pal: Palette): void {
  drawSprite(ctx, bugFrame(boss.age, 5), boss.x, boss.y, BOSS.scale, boss.flash > 0 ? pal.fg : pal.danger, pal.bg);
}

function drawPickup(ctx: CanvasRenderingContext2D, pickup: Pickup, pal: Palette): void {
  const bob = Math.sin(pickup.age * 5) * 2;
  const size = pickup.r * 2;
  ctx.fillStyle = pal.raised;
  ctx.strokeStyle = pal.live;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(pickup.x - pickup.r, pickup.y - pickup.r + bob, size, size, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = pal.live;
  ctx.font = `700 9px ${pal.mono}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pickup.kind === 'coffee' ? '+1' : '{}', pickup.x, pickup.y + bob + 0.5);
}

function drawMark(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, fill: string, fold: string): void {
  const k = size / 16;
  ctx.save();
  ctx.translate(cx - 12 * k, cy - 12 * k);
  ctx.scale(k, k);
  ctx.fillStyle = fill;
  ctx.fill(marks().body);
  ctx.strokeStyle = fold;
  ctx.lineWidth = 1.4;
  ctx.lineJoin = 'round';
  ctx.stroke(marks().fold);
  ctx.restore();
}

function drawPlayer(ctx: CanvasRenderingContext2D, p: Player, pal: Palette, moving: boolean): void {
  if (p.invulnFor > 0 && Math.floor(p.invulnFor * 12) % 2 === 0) return;
  const size = PLAYER.radius * 2.2;
  if (moving) {
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = pal.accent;
    const flame = 4 + Math.random() * 6;
    ctx.fillRect(p.x - size / 2 - flame - 1, p.y - 2, flame, 4);
    ctx.globalAlpha = 1;
  }
  if (p.spreadFor > 0) {
    ctx.strokeStyle = pal.live;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size * 0.85, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  drawMark(ctx, p.x, p.y, size, pal.accent, pal.bg);
}

function drawHud(ctx: CanvasRenderingContext2D, state: GameState, pal: Palette): void {
  const { width } = state;
  ctx.fillStyle = pal.bg;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(0, 0, width, HUD_HEIGHT - 6);
  ctx.globalAlpha = 1;

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `600 11px ${pal.mono}`;
  ctx.fillStyle = pal.fg;
  const score = String(state.score).padStart(6, '0');
  ctx.fillText(score, GUTTER_WIDTH + 10, 13);
  if (state.combo > 1) {
    ctx.fillStyle = pal.accent;
    ctx.fillText(`×${state.combo}`, GUTTER_WIDTH + 10 + ctx.measureText(score).width + 8, 13);
  }

  for (let i = 0; i < PLAYER.lives; i++) {
    const alive = i < state.player.lives;
    drawMark(ctx, width - 14 - i * 18, 13, 12, alive ? pal.accent : pal.line, pal.bg);
  }

  const boss = state.boss;
  if (boss) {
    const barWidth = Math.min(220, width - GUTTER_WIDTH - 150);
    const left = (width + GUTTER_WIDTH) / 2 - barWidth / 2;
    ctx.fillStyle = pal.line;
    ctx.fillRect(left, 18, barWidth, 3);
    ctx.fillStyle = pal.danger;
    ctx.fillRect(left, 18, barWidth * Math.max(0, boss.hp / boss.maxHp), 3);
    ctx.font = `9px ${pal.mono}`;
    ctx.textAlign = 'center';
    ctx.fillText(boss.name, left + barWidth / 2, 9, barWidth);
  }

  const banner = state.banner;
  if (banner) {
    ctx.globalAlpha = Math.min(1, banner.life * 2);
    ctx.font = `600 13px ${pal.mono}`;
    ctx.textAlign = 'center';
    const x = (width + GUTTER_WIDTH) / 2;
    const y = state.height / 2;
    const w = Math.min(width - GUTTER_WIDTH - 16, ctx.measureText(banner.text).width + 24);
    ctx.fillStyle = pal.raised;
    ctx.strokeStyle = color(pal, banner.color);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - 14, w, 28, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color(pal, banner.color);
    ctx.fillText(banner.text, x, y + 0.5, w - 16);
    ctx.globalAlpha = 1;
  }
}
