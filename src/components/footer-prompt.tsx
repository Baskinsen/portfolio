'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { runCommand } from '@/lib/terminal';

interface FooterPromptProps {
  readonly handle: string;
}

/** The footer's prompt line, typeable: "play" opens Bug Bash. */
export function FooterPrompt({ handle }: FooterPromptProps) {
  const router = useRouter();
  const [value, setValue] = useState('');
  const [output, setOutput] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = runCommand(value);
    setValue('');
    setOutput(result.kind === 'print' ? result.text : null);
    if (result.kind === 'navigate') router.push(result.href);
  };

  return (
    <form onSubmit={onSubmit} className="font-mono text-sm text-muted">
      <label className="flex items-center">
        <span className="shrink-0 text-accent">{handle}@lagos</span>
        <span className="shrink-0 text-faint">:~$&nbsp;</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={`echo "let's build"`}
          aria-label="Terminal. Type play for a game, or help."
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          enterKeyHint="go"
          className="w-full min-w-0 bg-transparent text-fg caret-accent outline-none placeholder:text-muted"
        />
      </label>
      <p aria-live="polite" className="mt-1 min-h-4 text-xs text-faint">
        {output ?? '# psst: type play'}
      </p>
    </form>
  );
}
