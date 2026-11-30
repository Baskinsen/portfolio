interface MarkProps {
  readonly className?: string;
  readonly title?: string;
}

/** Personal mark: a card with a folded corner, a nod to Cardboard. */
export function Mark({ className, title }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9.8L20 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z" fill="currentColor" />
      <path d="M15.3 4v3.2a1.5 1.5 0 0 0 1.5 1.5H20" fill="none" stroke="var(--color-bg)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
