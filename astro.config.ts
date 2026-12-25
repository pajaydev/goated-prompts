import { defineConfig } from 'astro/config';
import { SITE } from './app/lib/site';

export default defineConfig({
  site: SITE.url,
  base: SITE.base,
  srcDir: './app',
  outDir: './build',
  server: { host: '127.0.0.1', port: 5173 },
  devToolbar: { enabled: false },
});
