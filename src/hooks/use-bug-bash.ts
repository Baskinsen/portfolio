'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { KEY_DIRECTIONS, MAX_FRAME_SECONDS, MAX_WORLD_WIDTH, POINTER_GAIN, STEP_SECONDS } from '@/constants/game';
import { handlesOwnKeys, isTextEntry } from '@/lib/dom';
import { readBestScore, writeBestScore } from '@/lib/game/best-score';
import { createGame, resizeWorld, startGame, step, summarize, togglePause, worldWidthFor } from '@/lib/game/engine';
import { draw, readPalette } from '@/lib/game/render';
import type { GameInput, GameState, GameSummary, Viewport } from '@/types/game';

interface BugBash {
  readonly frame: RefObject<HTMLDivElement | null>;
  readonly canvas: RefObject<HTMLCanvasElement | null>;
  readonly summary: GameSummary;
  readonly start: () => void;
  readonly pauseOrResume: () => void;
}

const INITIAL_SUMMARY: GameSummary = { phase: 'title', score: 0, best: 0, newBest: false, squashed: 0, bossesBeaten: 0 };

/**
 * Runs Bug Bash on the returned canvas, sized to the returned frame: input, the fixed-step
 * loop and drawing.
 * React only hears about phase changes (title → playing → over), never individual frames.
 */
export function useBugBash(): BugBash {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<GameState | null>(null);
  const [summary, setSummary] = useState<GameSummary>(INITIAL_SUMMARY);

  const start = () => {
    if (!game.current) return;
    startGame(game.current);
    canvas.current?.focus({ preventScroll: true });
  };

  const pauseOrResume = () => {
    if (!game.current) return;
    togglePause(game.current);
    if (game.current.phase === 'playing') canvas.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const wrap = frame.current;
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!wrap || !el || !ctx) return;

    const root = document.documentElement;
    const state = createGame(MAX_WORLD_WIDTH, readBestScore());
    game.current = state;
    const input: GameInput = { up: false, down: false, left: false, right: false, pointerDx: 0, pointerDy: 0 };
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let palette = readPalette(root);
    let view: Viewport = { scale: 1, dpr: 1, offsetX: 0, offsetY: 0, reducedMotion: motion.matches };

    const fit = () => {
      const { width, height } = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      resizeWorld(state, worldWidthFor(width, height));
      const scale = Math.min(width / state.width, height / state.height);
      view = {
        scale,
        dpr,
        offsetX: (width - state.width * scale) / 2,
        offsetY: (height - state.height * scale) / 2,
        reducedMotion: motion.matches,
      };
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
    };
    const resizer = new ResizeObserver(fit);
    resizer.observe(wrap);
    fit();

    const themeWatcher = new MutationObserver(() => {
      palette = readPalette(root);
    });
    themeWatcher.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const onKeyDown = (e: KeyboardEvent) => {
      if (isTextEntry(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      const direction = KEY_DIRECTIONS[e.key];
      if (direction && !handlesOwnKeys(e.target)) {
        input[direction] = true;
        if (state.phase === 'playing') e.preventDefault();
        return;
      }
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (state.phase === 'playing' || state.phase === 'paused') togglePause(state);
        return;
      }
      if ((e.key === ' ' || e.key === 'Enter') && !handlesOwnKeys(e.target)) {
        if (state.phase === 'title' || state.phase === 'over') {
          e.preventDefault();
          startGame(state);
        } else if (state.phase === 'paused') {
          e.preventDefault();
          togglePause(state);
        } else {
          e.preventDefault();
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      const direction = KEY_DIRECTIONS[e.key];
      if (direction) input[direction] = false;
    };

    let last: { x: number; y: number } | null = null;
    const onPointerDown = (e: PointerEvent) => {
      if (state.phase !== 'playing') return;
      el.setPointerCapture(e.pointerId);
      last = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!last) return;
      input.pointerDx += ((e.clientX - last.x) / view.scale) * POINTER_GAIN;
      input.pointerDy += ((e.clientY - last.y) / view.scale) * POINTER_GAIN;
      last = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      last = null;
    };
    const pauseWhenAway = () => {
      input.up = input.down = input.left = input.right = false;
      if (state.phase === 'playing') togglePause(state);
    };
    const onVisibility = () => {
      if (document.hidden) pauseWhenAway();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', pauseWhenAway);
    document.addEventListener('visibilitychange', onVisibility);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);

    let raf = 0;
    let previous = performance.now();
    let pending = 0;
    let reported: GameSummary['phase'] | null = null;
    const tick = (now: number) => {
      pending += Math.min(MAX_FRAME_SECONDS, (now - previous) / 1000);
      previous = now;
      while (pending >= STEP_SECONDS) {
        step(state, input, STEP_SECONDS);
        pending -= STEP_SECONDS;
      }
      draw(ctx, state, palette, view);
      if (state.phase !== reported) {
        reported = state.phase;
        if (state.phase === 'over' && state.newBest) writeBestScore(state.best);
        setSummary(summarize(state));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      resizer.disconnect();
      themeWatcher.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', pauseWhenAway);
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      game.current = null;
    };
  }, []);

  return { frame, canvas, summary, start, pauseOrResume };
}
