import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
// Imported (not read from disk) so it counts as a config dependency: bumping the version restarts the dev server.
import pkg from './package.json' with { type: 'json' };

const BUILD_TIME = new Date().toISOString();

/** The offline worker (`src/sw.js`), written into the build with the list of everything the build made and the public files the game uses. */
const serviceWorker = (): Plugin => ({
  name: 'service-worker',
  apply: 'build',
  // After Vite's own plugins, so the pages it writes (index.html, music.html) are in the bundle too.
  enforce: 'post',
  generateBundle(_, bundle) {
    // A font's .woff copy is only for browsers that cannot read .woff2, and none of them runs a service worker.
    const built = Object.keys(bundle).filter((f) => !f.endsWith('.map') && !f.endsWith('.woff'));
    const pub = readdirSync('public').filter((f) => f !== 'og.png');
    const files = ['./', ...[...built, ...pub].map((f) => `./${f}`)];
    const source = readFileSync('src/sw.js', 'utf8')
      .replace("'__CACHE__'", JSON.stringify(`punchcard-${pkg.version}-${BUILD_TIME}`))
      .replace('= __FILES__', `= ${JSON.stringify(files)}`);
    this.emitFile({ type: 'asset', fileName: 'sw.js', source });
  },
});

export default defineConfig({
  base: './',
  build: { target: 'es2022', assetsInlineLimit: 0, rollupOptions: { input: { main: 'index.html', music: 'music.html' } } },
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __BUILD_TIME__: JSON.stringify(BUILD_TIME) },
  plugins: [serviceWorker()],
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
} as never);
