import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

export default defineConfig({
  site: 'https://crosswordanswer.dev',
  trailingSlash: 'never',
  output: 'static',
  integrations: [svelte()],
});
