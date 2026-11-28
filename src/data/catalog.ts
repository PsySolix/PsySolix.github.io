/** The three kinds of thing PsySolix publishes. Drives the homepage grouping. */
export type ItemKind = 'tool' | 'skill' | 'mod';

export type ItemStatus = 'active' | 'paused' | 'archived';

// One shape for every kind today, because every row renders the same.
// When each kind gets its own row (an install command for skills, a repo and
// language for tools, a host app for mods), split this into a union on `kind`
// so an entry missing what its kind needs is a type error.
export interface CatalogItem {
  kind: ItemKind;
  name: string;
  description: string;
  status: ItemStatus;
  /** A page on this site, or the GitHub repo when the thing has no page. */
  href: string;
}

// Newest first within a kind. Add an entry here; give it a folder under
// src/pages only when it needs its own pages.
export const catalog: CatalogItem[] = [
  {
    kind: 'mod',
    name: 'YT Music for Herdr',
    description: 'Your YouTube Music library, playing inside the Herdr desktop app.',
    status: 'paused',
    href: '/herdr-yt-music/',
  },
];

/** Group order on the homepage. `id` names the section for `aria-labelledby`. */
const groups: { kind: ItemKind; id: string; label: string }[] = [
  { kind: 'tool', id: 'tools', label: 'Tools' },
  { kind: 'skill', id: 'skills', label: 'AI Skills' },
  { kind: 'mod', id: 'mods', label: 'Herdr Mods' },
];

/** The groups that have something in them, in order. Empty kinds are dropped. */
export const catalogGroups = groups
  .map((group) => ({ ...group, items: catalog.filter((item) => item.kind === group.kind) }))
  .filter((group) => group.items.length > 0);
