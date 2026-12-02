import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import pug from 'pug';

const root = resolve(import.meta.dirname, 'src');

function pugPlugin() {
  return {
    name: 'landing-pug',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        const file = resolve(root, 'pug/index.pug');
        const data = JSON.parse(readFileSync(resolve(root, 'data/content.json'), 'utf8'));
        return pug.renderFile(file, { pretty: true, ...data });
      },
    },
    configureServer(server) {
      server.watcher.add([resolve(root, 'pug'), resolve(root, 'data')]);
      server.watcher.on('change', (f) => {
        if (f.endsWith('.pug') || f.endsWith('.json')) server.ws.send({ type: 'full-reload' });
      });
    },
  };
}

export default defineConfig({
  base: '/landing-bose/',
  plugins: [pugPlugin()],
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { cssMinify: true },
});
