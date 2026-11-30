interface KickerProps {
  readonly children: string;
}

/** Mono section label in the form "$ selected-work". */
export function Kicker({ children }: KickerProps) {
  return (
    <p className="font-mono text-[13px] text-muted">
      <span className="text-accent">$</span> {children}
      <span aria-hidden className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-muted/60" />
    </p>
  );
}

interface SectionTitleProps {
  readonly lead: string;
  readonly accent?: string;
}

/** Section title with an optional serif italic tail, e.g. "Things I've *shipped*". */
export function SectionTitle({ lead, accent }: SectionTitleProps) {
  return (
    <h2 className="reveal mt-3 text-3xl font-medium tracking-tight text-fg sm:text-4xl">
      {lead}
      {accent ? <span className="font-serif text-[1.15em] font-normal italic text-fg"> {accent}</span> : null}
    </h2>
  );
}
