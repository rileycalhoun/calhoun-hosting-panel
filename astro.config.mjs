import { defineConfig } from 'astro/config';

// Static output: the whole client area + control panel builds to plain HTML.
export default defineConfig({
  output: 'static',
});
