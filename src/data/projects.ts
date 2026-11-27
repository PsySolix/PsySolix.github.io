export type ProjectStatus = 'active' | 'paused' | 'archived';

export interface Project {
  name: string;
  description: string;
  status: ProjectStatus;
  /** Project page on this site, or the GitHub repo when it has no page. */
  href: string;
}

// Newest first. Add a project here; give it a folder under src/pages only when it needs its own pages.
export const projects: Project[] = [
  {
    name: 'YT Music for Herdr',
    description: 'Your YouTube Music library, playing inside the Herdr desktop app.',
    status: 'paused',
    href: '/herdr-yt-music/',
  },
];
