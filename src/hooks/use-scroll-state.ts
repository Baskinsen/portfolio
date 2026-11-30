'use client';

import { useEffect, useState } from 'react';

export interface ScrollState {
  /** Scrolled past the top of the page. */
  readonly scrolled: boolean;
  /** Scrolling down, far enough down the page that the header can step out of the way. */
  readonly hidden: boolean;
}

export function useScrollState(threshold = 16, hideAfter = 320): ScrollState {
  const [state, setState] = useState<ScrollState>({ scrolled: false, hidden: false });

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      setState((prev) => {
        const scrolled = y > threshold;
        // Ignore tiny jitters; only change direction on a real scroll.
        const hidden = Math.abs(delta) < 4 ? prev.hidden : delta > 0 && y > hideAfter;
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden };
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [threshold, hideAfter]);

  return state;
}
