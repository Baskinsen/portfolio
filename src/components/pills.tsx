
interface StackTagsProps {
  readonly items: readonly string[];
  readonly max?: number;
}

export function StackTags({ items, max }: StackTagsProps) {
  const shown = max ? items.slice(0, max) : items;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((item) => (
        <li key={item} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
