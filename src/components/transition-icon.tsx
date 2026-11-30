import type { ThemeTransition } from '@/types/theme';

interface TransitionIconProps {
  readonly kind: ThemeTransition;
}

/** A 24×16 swatch: the shaded part is the new theme arriving. */
export function TransitionIcon({ kind }: TransitionIconProps) {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 shrink-0 overflow-hidden rounded-[3px] border border-line-strong" aria-hidden>
      <rect width="24" height="16" className="fill-raised-2" />
      <g className="fill-accent">
        <Shape kind={kind} />
      </g>
    </svg>
  );
}

function Shape({ kind }: TransitionIconProps) {
  switch (kind) {
    case 'circle':
      return <circle cx="20" cy="3" r="11" />;
    case 'diamond':
      return <polygon points="12,1 21,8 12,15 3,8" />;
    case 'wipe-left':
      return <rect width="13" height="16" />;
    case 'wipe-right':
      return <rect x="11" width="13" height="16" />;
    case 'wipe-down':
      return <rect width="24" height="9" />;
    case 'curtain':
      return (
        <>
          <rect width="8" height="16" />
          <rect x="16" width="8" height="16" />
        </>
      );
    case 'blinds':
      return (
        <>
          {[0, 4, 8, 12].map((y) => (
            <rect key={y} y={y} width="24" height="2.2" />
          ))}
        </>
      );
    case 'checkered':
      return (
        <>
          {[0, 1, 2, 3, 4, 5].flatMap((c) =>
            [0, 1, 2, 3].filter((r) => (r + c) % 2 === 0).map((r) => <rect key={`${c}-${r}`} x={c * 4} y={r * 4} width="4" height="4" />),
          )}
        </>
      );
    case 'fade':
      return <rect width="24" height="16" opacity="0.5" />;
    case 'surprise':
      return (
        <>
          <circle cx="6" cy="5" r="1.6" />
          <circle cx="12" cy="8" r="1.6" />
          <circle cx="18" cy="11" r="1.6" />
        </>
      );
  }
}
