// The copy shape shared by the vessel, defence and PF pages (2026-12-28).
// Each of the three lines tells the same story in the same order: what it is,
// how a result is made, what it shows, where it reads from, the line it keeps
// and what is true today, then the ask. One interface keeps the three pages
// rendering through one body component without a field going missing.

import type { Locale } from './common';

export type LineLocale = Extract<Locale, 'en' | 'ko'>;
export interface Block { title: string; body: string }
export interface LineCopy {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
  flow: { heading: string; lead: string; steps: Block[] };
  signals: { heading: string; lead: string; blocks: Block[] };
  sources: { heading: string; lead: string; items: Block[] };
  rules: { heading: string; items: string[] };
  today: { heading: string; items: string[] };
  contact: { heading: string; lead: string; button: string };
}
