export type ItemKind = 'tool' | 'skill' | 'mod';
export type ItemStatus = 'active' | 'paused' | 'archived';

export interface CatalogItem {
  name: string;
  description: string;
  kind: ItemKind;
  status: ItemStatus;
  /** Page on this site, or the GitHub repo when it has no page. */
  href: string;
}

/** Order the groups appear in on the homepage, and the heading each one gets. */
export const kinds: { kind: ItemKind; heading: string }[] = [
  { kind: 'tool', heading: 'Tools' },
  { kind: 'skill', heading: 'AI Skills' },
  { kind: 'mod', heading: 'Herdr Mods' },
];

// Newest first within a kind. Add an entry here; give it a folder under
// src/pages only when it needs pages of its own.
export const items: CatalogItem[] = [
  {
    name: 'YT Music for Herdr',
    description: 'Your YouTube Music library, playing inside the Herdr desktop app.',
    kind: 'mod',
    status: 'paused',
    href: '/herdr-yt-music/',
  },
];

/** The groups that have something in them, in `kinds` order. */
export function groupedItems() {
  return kinds
    .map(({ kind, heading }) => ({ kind, heading, items: items.filter((i) => i.kind === kind) }))
    .filter((group) => group.items.length > 0);
}
