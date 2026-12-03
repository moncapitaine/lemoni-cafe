// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Pages the site lives under /<repo-name>/ unless a custom domain is set.
// The deploy workflow passes SITE and BASE_PATH; locally both default to the root.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
});
