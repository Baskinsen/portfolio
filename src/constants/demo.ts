export const DEMO_LIMITS = {
  titleMax: 60,
  authorMax: 30,
  /** Requests allowed per IP per window. */
  requestsPerWindow: 30,
  windowMs: 60_000,
  debounceMs: 450,
  siteAuthor: 'Ayooluwa Babalola',
} as const;

export const DEMO_DEFAULTS = {
  title: 'Design once, render anywhere',
  author: 'Ayooluwa Babalola',
} as const;
