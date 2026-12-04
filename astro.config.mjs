import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://agussantinelli.github.io',
  base: '/Data-By-Frames-Showcase',
  integrations: [react()],
});
