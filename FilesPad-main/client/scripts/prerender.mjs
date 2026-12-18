import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const distIndexPath = path.join(clientRoot, 'dist', 'index.html');

const vite = await createServer({
  root: clientRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});

try {
  const { renderHome } = await vite.ssrLoadModule('/src/entry-prerender.jsx');
  const appHtml = renderHome();
  const template = await fs.readFile(distIndexPath, 'utf-8');
  const marker = '<div id="root"></div>';

  if (!template.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }

  const prerenderedHtml = template.replace(
    marker,
    `<div id="root" data-prerendered="true">${appHtml}</div>`
  );

  await fs.writeFile(distIndexPath, prerenderedHtml, 'utf-8');
  console.log('Prerendered / into dist/index.html successfully.');
} finally {
  await vite.close();
}
