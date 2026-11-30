import type { TabId, TabItem } from '@/types/site';

export const MOBILE_TABS: readonly TabItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

/** Home-page section ids, in page order, used to highlight the current tab. */
export const SECTION_IDS: readonly TabId[] = ['work', 'experience', 'about', 'contact'];
