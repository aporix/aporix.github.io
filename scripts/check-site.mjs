// Validate the actual routes emitted by Astro, including tag and archive pages.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = 'dist';
const errors = new Set();
let pages = 0;
for (const entry of readdirSync(root, { recursive: true })) {
  if (!entry.endsWith('.html')) continue;
  const file = join(root, entry);
  const route = '/' + relative(root, file).split(sep).join('/').replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  if (route !== '/404.html') {
    const other = route.startsWith('/zh-cn/') ? route.slice(6) : '/zh-cn' + route;
    if (!existsSync(join(root, other, 'index.html'))) errors.add('Missing translation ' + other);
    if (/^\/(zh-cn\/)?(posts|tags|archive)\//.test(route) && !html.includes('href="' + other + '"'))
      errors.add('Missing language switch on ' + route);
  }

  // Only follow local links and assets in generated HTML, never external sites.
  for (const [, href] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/gi)) {
    if (href.startsWith('#')) continue;
    const url = new URL(href, 'https://aporix.github.io' + route);
    if (url.origin !== 'https://aporix.github.io') continue;
    const dest = join(root, decodeURIComponent(url.pathname));
    if (!existsSync(dest)) errors.add(route + ' links to missing ' + href);
  }
  pages++;
}
if (!pages || errors.size) throw new Error([...errors].join('\n') || 'No pages found');
console.log('Checked links and bilingual routes in ' + pages + ' pages.');
