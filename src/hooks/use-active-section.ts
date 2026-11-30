'use client';

import { useEffect, useState } from 'react';

/**
 * The id of the section crossing the top third of the screen, or undefined above the
 * first one. Only sections present on the current page count.
 */
export function useActiveSection(ids: readonly string[], pathname: string): string | undefined {
  const [active, setActive] = useState<string | undefined>(undefined);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | undefined;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [ids, pathname]);

  return active;
}
