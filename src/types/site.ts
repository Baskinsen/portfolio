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
