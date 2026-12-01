'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SECRET_WORD } from '@/constants/game';
import { isTextEntry } from '@/lib/dom';

/** Typing the secret word anywhere (outside a text field) opens Bug Bash. */
export function SecretShortcut() {
  const router = useRouter();

  useEffect(() => {
    let typed = '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (isTextEntry(e.target) || e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET_WORD.length);
      if (typed === SECRET_WORD && window.location.pathname !== '/play') {
        typed = '';
        router.push('/play');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [router]);

  return null;
}
