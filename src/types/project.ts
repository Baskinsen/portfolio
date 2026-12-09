import type { ReactNode } from 'react';

export type ProjectSlug = 'cardboard' | 'codetrail' | 'tidyslot' | 'the-hamper-world' | 'dexterpro-academy' | 'ofast';

export type ProjectKind = 'web' | 'mobile' | 'package';

export interface ProjectGroup {
  readonly kind: ProjectKind;
  readonly id: string;
  readonly label: string;
  /** Eyebrow and call to action when a project in this group gets a full-width card. */
  readonly cardLabel: string;
  readonly cta: string;
}

/** One tab in the selected-work switcher; the panel is rendered on the server. */
export interface ProjectTab {
  readonly id: string;
  readonly label: string;
  readonly count: number;
  readonly panel: ReactNode;
}

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** How a project's screenshots are framed on cards and case pages. */
export type ProjectShowcase =
  | { readonly frame: 'browser'; readonly url: string; readonly image: ProjectImage }
  | { readonly frame: 'phones'; readonly images: readonly [ProjectImage, ProjectImage, ProjectImage] };

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface KeyDecision {
  readonly decision: string;
  readonly why: string;
  readonly tradeOff: string;
}

export interface CaseStudySection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface ScreenGroup {
  readonly caption: string;
  readonly showcase: ProjectShowcase;
}

export interface Project {
  readonly slug: ProjectSlug;
  readonly name: string;
  readonly logo: string;
  /** Every group the project shows under, e.g. a web app that also ships an npm package. */
  readonly kinds: readonly ProjectKind[];
  readonly oneLiner: string;
  /** One-line result headline at the top of the case page. */
  readonly headline: string;
  readonly platform: string;
  readonly year: string;
  readonly role: string;
  readonly client: string;
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly showcase: ProjectShowcase;
  readonly sections: readonly CaseStudySection[];
  readonly decisions: readonly KeyDecision[];
  readonly screens: readonly ScreenGroup[];
  readonly next: readonly string[];
}
