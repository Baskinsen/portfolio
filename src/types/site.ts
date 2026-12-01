export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export interface StackGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface Service {
  readonly title: string;
  readonly body: string;
}

export interface Job {
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly location: string;
  readonly points: readonly string[];
  readonly stack: readonly string[];
}

export interface Education {
  readonly school: string;
  readonly degree: string;
  readonly year: string;
}

export type TabId = 'home' | 'work' | 'experience' | 'about' | 'contact';

export interface TabItem {
  readonly id: TabId;
  readonly label: string;
  readonly href: string;
}

export type DemoCardResponse =
  | { readonly ok: true; readonly url: string }
  | { readonly ok: false; readonly error: 'not-configured' | 'rate-limited' | 'invalid' };

/** A share image: either a generated card with this text, or a static file under `public/`. */
export type ShareImage = { readonly cardTitle: string } | { readonly src: string };

export interface PageMetaInput {
  /** Page title; omit on the home page to use the layout's default title. */
  readonly title?: string;
  readonly description: string;
  /** Path from the site root, e.g. `/work/cardboard`. */
  readonly path: string;
  readonly image: ShareImage;
  readonly type?: 'website' | 'article';
}
