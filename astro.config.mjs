// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.pearltechhub.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
