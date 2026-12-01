'use client';

import type { ReactNode } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { SITE } from '@/constants/site';
import { useBugBash } from '@/hooks/use-bug-bash';
import type { GameSummary } from '@/types/game';

function Overlay({ children }: { readonly children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-bg/70 p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-[340px] animate-pop space-y-5 rounded-2xl border border-line bg-raised p-6 text-center shadow-float">
        {children}
      </div>
    </div>
  );
}

function PrimaryButton({ onClick, children }: { readonly onClick: () => void; readonly children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-[13px] font-medium text-accent-ink transition-[opacity,transform] hover:opacity-90 active:scale-[0.97]"
    >
      {children}
    </button>
  );
}

function Stat({ label, value }: { readonly label: string; readonly value: number }) {
  return (
    <div>
      <p className="font-mono text-xl text-fg">{value}</p>
      <p className="font-mono text-[11px] text-faint">{label}</p>
    </div>
  );
}

function GameOver({ summary, onRestart }: { readonly summary: GameSummary; readonly onRestart: () => void }) {
  return (
    <Overlay>
      <div className="space-y-1">
        <p className="font-mono text-xs text-danger">✕ build failed</p>
        <p className="text-2xl font-medium tracking-tight text-fg">{summary.newBest ? 'New best score!' : 'The bugs got through.'}</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="score" value={summary.score} />
        <Stat label="squashed" value={summary.squashed} />
        <Stat label="bosses" value={summary.bossesBeaten} />
      </div>
      <p className="font-mono text-xs text-faint">best {summary.best}</p>
      <PrimaryButton onClick={onRestart}>
        <RotateCcw className="size-3.5" aria-hidden /> Play again
      </PrimaryButton>
      <p className="text-[13px] text-muted">
        Real bugs to squash?{' '}
        <a href={SITE.bookingUrl} className="link-draw text-fg">
          Book a call
        </a>
      </p>
    </Overlay>
  );
}

/** Bug Bash: a small side-scrolling shooter drawn on a canvas, in the site's own colours. */
export function BugBash() {
  const { frame, canvas, summary, start, pauseOrResume } = useBugBash();
  const { phase } = summary;

  return (
    <div className="mx-auto w-full max-w-[960px] overflow-hidden rounded-2xl border border-line bg-raised shadow-float">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <p className="min-w-0 flex-1 truncate font-mono text-xs text-faint">~/src/bugs.ts</p>
        {phase === 'playing' || phase === 'paused' ? (
          <button
            type="button"
            onClick={pauseOrResume}
            aria-label={phase === 'paused' ? 'Resume' : 'Pause'}
            className="flex size-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-raised-2 hover:text-fg"
          >
            {phase === 'paused' ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          </button>
        ) : null}
      </div>

      <div ref={frame} className="relative aspect-[4/5] w-full sm:aspect-[16/9]">
        <canvas
          ref={canvas}
          tabIndex={0}
          aria-label="Bug Bash game. Move with the arrow keys, W A S D or by dragging; your ship fires on its own."
          className="absolute inset-0 size-full touch-none select-none outline-none"
        />

        {phase === 'title' ? (
          <Overlay>
            <div className="space-y-2">
              <p className="font-mono text-xs text-accent">$ ./bug-bash</p>
              <p className="text-3xl font-medium tracking-tight text-fg">Bug Bash</p>
              <p className="text-[15px] leading-relaxed text-muted">Squash the bugs before they ship. Your ship fires on its own.</p>
            </div>
            <ul className="space-y-1 font-mono text-xs text-faint">
              <li className="hidden sm:block">move: arrows or W A S D · pause: Esc</li>
              <li className="sm:hidden">move: drag anywhere on the screen</li>
              <li>
                <span className="text-live">{'{}'}</span> spread shot · <span className="text-live">+1</span> extra life
              </li>
            </ul>
            <PrimaryButton onClick={start}>
              <Play className="size-3.5" aria-hidden /> Start
            </PrimaryButton>
            {summary.best > 0 ? <p className="font-mono text-xs text-faint">best {summary.best}</p> : null}
          </Overlay>
        ) : null}

        {phase === 'paused' ? (
          <Overlay>
            <p className="text-2xl font-medium tracking-tight text-fg">Paused</p>
            <PrimaryButton onClick={pauseOrResume}>
              <Play className="size-3.5" aria-hidden /> Resume
            </PrimaryButton>
          </Overlay>
        ) : null}

        {phase === 'over' ? <GameOver summary={summary} onRestart={start} /> : null}
      </div>
    </div>
  );
}
