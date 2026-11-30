import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

// Multi-page build. 404.html lands at the publish root so the host serves it
// with a real HTTP 404 for every missing path. There is deliberately no SPA
// fallback: an unknown URL must never be rewritten to index.html.
export default defineConfig({
  base: '/',
  appType: 'mpa',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        programme: resolve(root, 'programme/index.html'),
        about: resolve(root, 'about/index.html'),
        credits: resolve(root, 'credits/index.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
