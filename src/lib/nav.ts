import { SECTION_IDS } from '@/constants/nav';
import type { TabId } from '@/types/site';

function isSectionTab(value: string | undefined): value is TabId {
  return SECTION_IDS.some((id) => id === value);
}

/** Which tab to highlight: Work on case-study pages, otherwise the section in view. */
export function activeTabFor(pathname: string, section: string | undefined): TabId {
  if (pathname.startsWith('/work')) return 'work';
  return isSectionTab(section) ? section : 'home';
}
