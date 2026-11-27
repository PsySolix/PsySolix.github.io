import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://psysolix.github.io',
  // Keep existing URLs: privacy.astro -> privacy.html, index.astro -> dir/index.html.
  // Google's OAuth consent screen links to /herdr-yt-music/privacy.html and terms.html.
  build: { format: 'preserve' },
  // Compression drops the line break between text and a following <a> ("inside<a>Herdr</a>").
  compressHTML: false,
});
