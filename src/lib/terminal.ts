import { SITE } from '@/constants/site';
import { PLAY_COMMANDS, TERMINAL_HELP } from '@/constants/terminal';
import type { CommandResult } from '@/types/terminal';

/** The footer prompt's tiny shell. Unknown commands get a friendly "not found". */
export function runCommand(raw: string): CommandResult {
  const input = raw.trim();
  const command = input.toLowerCase();
  if (!command || command === 'clear') return { kind: 'clear' };
  if (PLAY_COMMANDS.includes(command)) return { kind: 'navigate', href: '/play' };
  if (command === 'help' || command === 'ls') return { kind: 'print', text: TERMINAL_HELP };
  if (command === 'whoami') return { kind: 'print', text: `${SITE.name}, ${SITE.title.toLowerCase()} in Lagos` };
  if (command === 'contact') return { kind: 'print', text: SITE.email };
  if (command.startsWith('sudo')) return { kind: 'print', text: 'nice try.' };
  if (command.startsWith('echo ')) return { kind: 'print', text: input.slice(5).replace(/^["']|["']$/g, '') };
  return { kind: 'print', text: `command not found: ${input.split(/\s+/)[0] ?? input} (${TERMINAL_HELP})` };
}
