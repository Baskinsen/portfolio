'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, History, Mail, User } from 'lucide-react';
import { Mark } from '@/components/mark';
import { MobileThemeTab } from '@/components/mobile-theme-tab';
import { MOBILE_TABS, SECTION_IDS } from '@/constants/nav';
import { useActiveSection } from '@/hooks/use-active-section';
import { activeTabFor } from '@/lib/nav';
import type { TabId } from '@/types/site';

function TabIcon({ id, className }: { readonly id: TabId; readonly className: string }) {
  switch (id) {
    case 'home':
      return <Mark className={className} />;
    case 'work':
      return <Briefcase className={className} aria-hidden />;
    case 'experience':
      return <History className={className} aria-hidden />;
    case 'about':
      return <User className={className} aria-hidden />;
    case 'contact':
      return <Mail className={className} aria-hidden />;
  }
}

/** Phone navigation: a floating tab bar pinned to the bottom of the screen. */
export function MobileTabBar() {
  const pathname = usePathname();
  const section = useActiveSection(SECTION_IDS, pathname);
  const activeId = activeTabFor(pathname, section);

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <div className="mx-auto flex max-w-md items-stretch rounded-2xl border border-line bg-raised/85 p-1 shadow-float backdrop-blur-xl">
        {MOBILE_TABS.map((tab) => {
          const active = tab.id === activeId;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors duration-300 active:scale-95 ${
                active ? 'text-accent' : 'text-muted'
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-0 rounded-xl bg-accent/12 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  active ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
              />
              <TabIcon
                id={tab.id}
                className={`relative size-5 transition-transform duration-300 ${active ? '-translate-y-px scale-110' : ''}`}
              />
              <span className="relative text-[10px] font-medium">{tab.label}</span>
            </Link>
          );
        })}
        <MobileThemeTab />
      </div>
    </nav>
  );
}
