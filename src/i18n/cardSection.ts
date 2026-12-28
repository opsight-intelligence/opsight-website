// The copy shape of one card section added to an existing page (2026-12-28):
// an eyebrow heading, a lede, a row of cards and an optional closing note.
// The fraud, procurement, platform, console and manufacturing pages each carry
// their new capabilities in sections of this shape, rendered by
// components/site/CardSection.astro, so the older copy files stay untouched.
// Each locale's copy file fills one object of this shape per section.

export interface Block { title: string; body: string }
export interface CardSectionCopy {
  id: string;      // the in-page anchor of the section
  heading: string;
  lead: string;
  blocks: Block[];
  note?: string;   // a closing line under the cards; default none
}
