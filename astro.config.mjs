import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

// Static output: the whole client area + control panel builds to plain HTML.
// Interactive pieces (the mobile drawer) are Svelte islands; everything
// else stays static.
export default defineConfig({
  output: 'static',
  integrations: [svelte()],
});
