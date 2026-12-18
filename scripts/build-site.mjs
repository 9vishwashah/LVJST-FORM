// Generates the static lvjst.org pages from site-src/ into the repo root.
// Run: node scripts/build-site.mjs   (no dependencies; Netlify serves the output as-is)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout, SITE } from '../site-src/lib.mjs';
import home from '../site-src/page-home.mjs';
import inner from '../site-src/pages-inner.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [home, ...inner];
const today = new Date().toISOString().slice(0, 10);

for (const p of pages) {
  const out = p.out || (p.path === '/' ? 'index.html' : join(p.path.replace(/^\//, ''), 'index.html'));
  const file = join(root, out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
  console.log('wrote', out);
}

// sitemap.xml: the new pages plus the existing form apps
const extra = ['/register', '/pre-survey/'];
const urls = pages.filter((p) => !p.noindex).map((p) => p.path).concat(extra);
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`);
console.log('wrote sitemap.xml with', urls.length, 'urls');
