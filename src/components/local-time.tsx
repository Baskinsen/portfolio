'use client';

import { useLocalTime } from '@/hooks/use-local-time';

interface LocalTimeProps {
  readonly timeZone: string;
  readonly label: string;
}

export function LocalTime({ timeZone, label }: LocalTimeProps) {
  const time = useLocalTime(timeZone);
  return (
    <span className="font-mono text-xs uppercase tracking-wider text-faint">
      {label}
      {time ? ` · ${time} WAT` : ''}
    </span>
  );
}
